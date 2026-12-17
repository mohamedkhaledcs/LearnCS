using System.Collections.Concurrent;
using System.Text.Json;
using LearnCS.Application.Contracts.AI;
using LearnCS.Domain.Platform;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace LearnCS.Infrastructure.AI;

internal sealed record EffectiveAiLayerSpec(
    int LayerNumber,
    string LayerName,
    string Provider,
    string ModelName,
    string? ApiKey,
    string? Endpoint,
    bool Enabled
);

internal sealed record EffectiveAiPipelineConfig(
    EffectiveAiLayerSpec Layer1,
    EffectiveAiLayerSpec Layer2,
    EffectiveAiLayerSpec Layer3,
    bool EnableGuidedFallback,
    double Temperature,
    int MaxTokens
);

/// <summary>
/// Thread-safe singleton managing runtime AI layer configuration (DB persisted over appsettings defaults),
/// per-layer circuit breakers, telemetry counters, and masked status views.
/// </summary>
internal sealed class AiPipelineStateService(
    IServiceScopeFactory scopeFactory,
    IOptions<AiOptions> baseOptions)
{
    public const string RuntimeSettingKey = "ai.runtime.config";

    private sealed class StoredLayerConfig
    {
        public string Provider { get; set; } = "none";
        public string ModelName { get; set; } = string.Empty;
        public string? ApiKey { get; set; }
        public string? Endpoint { get; set; }
        public bool Enabled { get; set; } = true;
    }

    private sealed class StoredPipelineConfig
    {
        public StoredLayerConfig? Primary { get; set; }
        public StoredLayerConfig? Secondary { get; set; }
        public StoredLayerConfig? Tertiary { get; set; }
        public bool EnableGuidedFallback { get; set; } = true;
        public double Temperature { get; set; } = 0.7;
        public int MaxTokens { get; set; } = 1200;
    }

    internal sealed class LayerRuntimeTelemetry
    {
        public long TotalRequests;
        public long SuccessCount;
        public long FailureCount;
        public int ConsecutiveFailures;
        public DateTime? CooldownUntilUtc;
        public long? LastLatencyMs;
        public string? LastError;
        public DateTime? LastSuccessAtUtc;
    }

    private readonly SemaphoreSlim _configLock = new(1, 1);
    private StoredPipelineConfig? _cachedDbConfig;
    private bool _dbConfigLoaded;
    private DateTime _cacheExpiresAtUtc = DateTime.MinValue;

    private readonly ConcurrentDictionary<int, LayerRuntimeTelemetry> _telemetry = new();

    public async Task<EffectiveAiPipelineConfig> GetEffectiveConfigAsync(CancellationToken cancellationToken = default)
    {
        var dbCfg = await LoadStoredConfigAsync(cancellationToken);
        var opts = baseOptions.Value;

        var layer1 = MergeLayer(
            layerNumber: 1,
            layerName: "Layer 1 (Primary Cloud)",
            stored: dbCfg?.Primary,
            fallbackProvider: opts.Provider,
            fallbackModel: opts.ModelName,
            fallbackKey: opts.ApiKey,
            fallbackEndpoint: opts.Endpoint
        );

        var layer2 = MergeLayer(
            layerNumber: 2,
            layerName: "Layer 2 (Secondary Failover)",
            stored: dbCfg?.Secondary,
            fallbackProvider: opts.FallbackProvider,
            fallbackModel: opts.FallbackModelName ?? "gpt-4o-mini",
            fallbackKey: opts.FallbackApiKey,
            fallbackEndpoint: opts.FallbackEndpoint
        );

        var layer3 = MergeLayer(
            layerNumber: 3,
            layerName: "Layer 3 (Tertiary / Local Ollama)",
            stored: dbCfg?.Tertiary,
            fallbackProvider: opts.TertiaryProvider,
            fallbackModel: opts.TertiaryModelName ?? "qwen2.5-coder:7b",
            fallbackKey: opts.TertiaryApiKey,
            fallbackEndpoint: opts.TertiaryEndpoint
        );

        return new EffectiveAiPipelineConfig(
            Layer1: layer1,
            Layer2: layer2,
            Layer3: layer3,
            EnableGuidedFallback: dbCfg?.EnableGuidedFallback ?? opts.EnableGuidedFallback,
            Temperature: dbCfg != null && dbCfg.Temperature > 0 ? dbCfg.Temperature : (opts.Temperature > 0 ? opts.Temperature : 0.7),
            MaxTokens: dbCfg != null && dbCfg.MaxTokens > 0 ? dbCfg.MaxTokens : (opts.MaxTokens > 0 ? opts.MaxTokens : 1200)
        );
    }

    public async Task<EffectiveAiPipelineConfig> SaveConfigAsync(
        UpdateAiRuntimeConfigRequest request,
        Guid? actorUserId,
        CancellationToken cancellationToken = default)
    {
        await _configLock.WaitAsync(cancellationToken);
        try
        {
            var current = await GetEffectiveConfigUnsafeAsync(cancellationToken);

            var nextStored = new StoredPipelineConfig
            {
                Primary = BuildNextStored(request.Primary, current.Layer1),
                Secondary = BuildNextStored(request.Secondary, current.Layer2),
                Tertiary = BuildNextStored(request.Tertiary, current.Layer3),
                EnableGuidedFallback = request.EnableGuidedFallback,
                Temperature = Math.Clamp(request.Temperature, 0.0, 1.5),
                MaxTokens = Math.Clamp(request.MaxTokens, 150, 8192)
            };

            var json = JsonSerializer.Serialize(nextStored);

            using var scope = scopeFactory.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var existing = await db.PlatformSettings
                .FirstOrDefaultAsync(s => s.SettingKey == RuntimeSettingKey, cancellationToken);

            if (existing == null)
            {
                db.PlatformSettings.Add(PlatformSetting.Create(RuntimeSettingKey, json, actorUserId));
            }
            else
            {
                existing.UpdateValue(json, actorUserId);
            }

            db.AuditLogs.Add(AuditLog.Create(
                action: "AI_PIPELINE_UPDATED",
                entityType: "PlatformSetting",
                userId: actorUserId,
                actorUserId: actorUserId,
                details: $"Updated AI layers: L1={nextStored.Primary.Provider}, L2={nextStored.Secondary.Provider}, L3={nextStored.Tertiary.Provider}"
            ));

            await db.SaveChangesAsync(cancellationToken);

            _cachedDbConfig = nextStored;
            _dbConfigLoaded = true;
            _cacheExpiresAtUtc = DateTime.UtcNow.AddMinutes(5);

            // Reset circuit breakers cleanly so newly saved keys take effect immediately
            ResetCircuitBreakers();
        }
        finally
        {
            _configLock.Release();
        }

        return await GetEffectiveConfigAsync(cancellationToken);
    }

    public bool IsLayerConfigured(EffectiveAiLayerSpec layer)
    {
        if (!layer.Enabled) return false;
        var mode = NormalizeMode(layer.Provider);
        if (mode == "none") return false;
        if (mode == "local") return true; // Local Ollama / LM Studio requires no API key

        return !string.IsNullOrWhiteSpace(layer.ApiKey) &&
               !layer.ApiKey.StartsWith("CHANGE_ME", StringComparison.OrdinalIgnoreCase) &&
               !layer.ApiKey.StartsWith("YOUR_", StringComparison.OrdinalIgnoreCase);
    }

    public bool IsInCooldown(int layerNumber, out int remainingSeconds)
    {
        remainingSeconds = 0;
        if (!_telemetry.TryGetValue(layerNumber, out var stats) || stats.CooldownUntilUtc == null)
            return false;

        var diff = stats.CooldownUntilUtc.Value - DateTime.UtcNow;
        if (diff <= TimeSpan.Zero)
        {
            stats.CooldownUntilUtc = null;
            return false;
        }

        remainingSeconds = (int)Math.Ceiling(diff.TotalSeconds);
        return true;
    }

    public void RecordAttempt(int layerNumber, bool success, long latencyMs, string? errorMessage = null, bool immediateCooldown = false)
    {
        var stats = _telemetry.GetOrAdd(layerNumber, _ => new LayerRuntimeTelemetry());
        Interlocked.Increment(ref stats.TotalRequests);
        stats.LastLatencyMs = latencyMs;

        if (success)
        {
            Interlocked.Increment(ref stats.SuccessCount);
            stats.ConsecutiveFailures = 0;
            stats.CooldownUntilUtc = null;
            stats.LastError = null;
            stats.LastSuccessAtUtc = DateTime.UtcNow;
        }
        else
        {
            Interlocked.Increment(ref stats.FailureCount);
            stats.LastError = errorMessage;
            stats.ConsecutiveFailures++;

            // Open circuit breaker for 45s on rate-limit (429) or repeated failures
            if (immediateCooldown || stats.ConsecutiveFailures >= 2)
            {
                stats.CooldownUntilUtc = DateTime.UtcNow.AddSeconds(45);
            }
        }
    }

    public void ResetCircuitBreakers()
    {
        foreach (var kv in _telemetry.Values)
        {
            kv.ConsecutiveFailures = 0;
            kv.CooldownUntilUtc = null;
        }
    }

    public AiRuntimeConfigSnapshotDto BuildSnapshotDto(EffectiveAiPipelineConfig cfg)
    {
        var layers = new List<AiLayerSnapshotDto>
        {
            ToLayerSnapshot(cfg.Layer1),
            ToLayerSnapshot(cfg.Layer2),
            ToLayerSnapshot(cfg.Layer3),
            BuildLayer4Snapshot(cfg.EnableGuidedFallback)
        };

        var activeNames = layers
            .Where(l => l.Status is "ready" or "local" or "always_on")
            .Select(l => l.Provider)
            .ToList();

        var isExternal = layers.Any(l => l.LayerNumber is >= 1 and <= 3 && l.IsConfigured);

        return new AiRuntimeConfigSnapshotDto(
            ActivePipelineSummary: string.Join(" -> ", activeNames),
            IsAnyExternalLayerConfigured: isExternal,
            EnableGuidedFallback: cfg.EnableGuidedFallback,
            Temperature: cfg.Temperature,
            MaxTokens: cfg.MaxTokens,
            Layers: layers
        );
    }

    private AiLayerSnapshotDto ToLayerSnapshot(EffectiveAiLayerSpec spec)
    {
        var stats = _telemetry.GetOrAdd(spec.LayerNumber, _ => new LayerRuntimeTelemetry());
        var configured = IsLayerConfigured(spec);
        var inCooldown = IsInCooldown(spec.LayerNumber, out var cooldownSecs);
        var mode = NormalizeMode(spec.Provider);

        var status = !spec.Enabled
            ? "disabled"
            : !configured
                ? "unconfigured"
                : inCooldown
                    ? "cooldown"
                    : mode == "local"
                        ? "local"
                        : "ready";

        return new AiLayerSnapshotDto(
            LayerNumber: spec.LayerNumber,
            LayerName: spec.LayerName,
            Provider: spec.Provider,
            ModelName: spec.ModelName,
            Endpoint: spec.Endpoint,
            Enabled: spec.Enabled,
            IsConfigured: configured,
            HasApiKey: !string.IsNullOrWhiteSpace(spec.ApiKey),
            ApiKeyPreview: MaskKey(spec.ApiKey),
            Status: status,
            CooldownRemainingSeconds: cooldownSecs,
            TotalRequests: stats.TotalRequests,
            SuccessCount: stats.SuccessCount,
            FailureCount: stats.FailureCount,
            LastLatencyMs: stats.LastLatencyMs,
            LastError: stats.LastError,
            LastSuccessAtUtc: stats.LastSuccessAtUtc
        );
    }

    private AiLayerSnapshotDto BuildLayer4Snapshot(bool enabled)
    {
        var stats = _telemetry.GetOrAdd(4, _ => new LayerRuntimeTelemetry());
        return new AiLayerSnapshotDto(
            LayerNumber: 4,
            LayerName: "Layer 4 (Curriculum RAG Knowledge Engine)",
            Provider: "learncs-rag",
            ModelName: "learncs-knowledge-rag",
            Endpoint: "internal://curriculum-index",
            Enabled: enabled,
            IsConfigured: true,
            HasApiKey: false,
            ApiKeyPreview: null,
            Status: enabled ? "always_on" : "disabled",
            CooldownRemainingSeconds: 0,
            TotalRequests: stats.TotalRequests,
            SuccessCount: stats.SuccessCount,
            FailureCount: stats.FailureCount,
            LastLatencyMs: stats.LastLatencyMs,
            LastError: null,
            LastSuccessAtUtc: stats.LastSuccessAtUtc
        );
    }

    public static string NormalizeMode(string? providerRaw)
    {
        var p = (providerRaw ?? "none").Trim().ToLowerInvariant();
        return p switch
        {
            "gemini" or "google" => "gemini",
            "claude" or "anthropic" => "claude",
            "ollama" or "lmstudio" or "local" => "local",
            "openai" or "openai-compatible" or "openrouter" or "groq" or "deepseek" or "together" => "openai",
            _ => "none"
        };
    }

    private static string? MaskKey(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw)) return null;
        var t = raw.Trim();
        if (t.Length <= 8) return "••••••••";
        return $"{t[..4]}••••{t[^4..]}";
    }

    private static EffectiveAiLayerSpec MergeLayer(
        int layerNumber,
        string layerName,
        StoredLayerConfig? stored,
        string? fallbackProvider,
        string? fallbackModel,
        string? fallbackKey,
        string? fallbackEndpoint)
    {
        if (stored != null)
        {
            return new EffectiveAiLayerSpec(
                layerNumber,
                layerName,
                string.IsNullOrWhiteSpace(stored.Provider) ? "none" : stored.Provider.Trim(),
                stored.ModelName?.Trim() ?? string.Empty,
                stored.ApiKey,
                stored.Endpoint,
                stored.Enabled
            );
        }

        return new EffectiveAiLayerSpec(
            layerNumber,
            layerName,
            string.IsNullOrWhiteSpace(fallbackProvider) ? "none" : fallbackProvider.Trim(),
            fallbackModel?.Trim() ?? string.Empty,
            fallbackKey,
            fallbackEndpoint,
            true
        );
    }

    private static StoredLayerConfig BuildNextStored(UpdateAiLayerConfigDto? incoming, EffectiveAiLayerSpec current)
    {
        if (incoming == null)
        {
            return new StoredLayerConfig
            {
                Provider = current.Provider,
                ModelName = current.ModelName,
                ApiKey = current.ApiKey,
                Endpoint = current.Endpoint,
                Enabled = current.Enabled
            };
        }

        var nextKey = current.ApiKey;
        if (incoming.ClearApiKey)
        {
            nextKey = null;
        }
        else if (!string.IsNullOrWhiteSpace(incoming.ApiKey) && !incoming.ApiKey.Contains("••••"))
        {
            nextKey = incoming.ApiKey.Trim();
        }

        return new StoredLayerConfig
        {
            Provider = string.IsNullOrWhiteSpace(incoming.Provider) ? "none" : incoming.Provider.Trim().ToLowerInvariant(),
            ModelName = incoming.ModelName?.Trim() ?? string.Empty,
            ApiKey = nextKey,
            Endpoint = string.IsNullOrWhiteSpace(incoming.Endpoint) ? null : incoming.Endpoint.Trim(),
            Enabled = incoming.Enabled
        };
    }

    private async Task<StoredPipelineConfig?> LoadStoredConfigAsync(CancellationToken cancellationToken)
    {
        if (_dbConfigLoaded && DateTime.UtcNow < _cacheExpiresAtUtc)
        {
            return _cachedDbConfig;
        }

        await _configLock.WaitAsync(cancellationToken);
        try
        {
            if (_dbConfigLoaded && DateTime.UtcNow < _cacheExpiresAtUtc)
            {
                return _cachedDbConfig;
            }

            var loaded = await GetStoredFromDbOnlyAsync(cancellationToken);
            _cachedDbConfig = loaded;
            _dbConfigLoaded = true;
            _cacheExpiresAtUtc = DateTime.UtcNow.AddMinutes(5);
            return loaded;
        }
        catch
        {
            return null;
        }
        finally
        {
            _configLock.Release();
        }
    }

    private async Task<EffectiveAiPipelineConfig> GetEffectiveConfigUnsafeAsync(CancellationToken cancellationToken)
    {
        var dbCfg = await GetStoredFromDbOnlyAsync(cancellationToken);
        var opts = baseOptions.Value;

        return new EffectiveAiPipelineConfig(
            MergeLayer(1, "Layer 1 (Primary Cloud)", dbCfg?.Primary, opts.Provider, opts.ModelName, opts.ApiKey, opts.Endpoint),
            MergeLayer(2, "Layer 2 (Secondary Failover)", dbCfg?.Secondary, opts.FallbackProvider, opts.FallbackModelName ?? "gpt-4o-mini", opts.FallbackApiKey, opts.FallbackEndpoint),
            MergeLayer(3, "Layer 3 (Tertiary / Local Ollama)", dbCfg?.Tertiary, opts.TertiaryProvider, opts.TertiaryModelName ?? "qwen2.5-coder:7b", opts.TertiaryApiKey, opts.TertiaryEndpoint),
            dbCfg?.EnableGuidedFallback ?? opts.EnableGuidedFallback,
            dbCfg?.Temperature ?? opts.Temperature,
            dbCfg?.MaxTokens ?? opts.MaxTokens
        );
    }

    private async Task<StoredPipelineConfig?> GetStoredFromDbOnlyAsync(CancellationToken cancellationToken)
    {
        using var scope = scopeFactory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        var row = await db.PlatformSettings
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.SettingKey == RuntimeSettingKey, cancellationToken);

        if (row == null || string.IsNullOrWhiteSpace(row.ValueJson)) return null;
        return JsonSerializer.Deserialize<StoredPipelineConfig>(row.ValueJson);
    }
}
