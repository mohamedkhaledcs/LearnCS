namespace LearnCS.Application.Contracts.AI;

public sealed record AiLayerSnapshotDto(
    int LayerNumber,
    string LayerName,
    string Provider,
    string ModelName,
    string? Endpoint,
    bool Enabled,
    bool IsConfigured,
    bool HasApiKey,
    string? ApiKeyPreview,
    string Status,
    int CooldownRemainingSeconds,
    long TotalRequests,
    long SuccessCount,
    long FailureCount,
    long? LastLatencyMs,
    string? LastError,
    DateTime? LastSuccessAtUtc
);

public sealed record AiRuntimeConfigSnapshotDto(
    string ActivePipelineSummary,
    bool IsAnyExternalLayerConfigured,
    bool EnableGuidedFallback,
    double Temperature,
    int MaxTokens,
    IReadOnlyList<AiLayerSnapshotDto> Layers
);

public sealed record UpdateAiLayerConfigDto(
    string? Provider,
    string? ModelName,
    string? ApiKey,
    string? Endpoint,
    bool Enabled = true,
    bool ClearApiKey = false
);

public sealed record UpdateAiRuntimeConfigRequest(
    UpdateAiLayerConfigDto? Primary,
    UpdateAiLayerConfigDto? Secondary,
    UpdateAiLayerConfigDto? Tertiary,
    bool EnableGuidedFallback = true,
    double Temperature = 0.7,
    int MaxTokens = 1200
);

public sealed record AiLayerTestResultDto(
    int LayerNumber,
    string LayerName,
    string Provider,
    string ModelName,
    bool IsConfigured,
    bool Succeeded,
    long LatencyMs,
    string? SampleOutput,
    string? ErrorMessage
);

/// <summary>
/// Runtime configuration, failover telemetry, circuit-breaker controls, and probe tests
/// for LearnCS's 4-layer AI resilience pipeline.
/// </summary>
public interface IAiRuntimeManager
{
    Task<AiRuntimeConfigSnapshotDto> GetSnapshotAsync(CancellationToken cancellationToken = default);

    Task<AiRuntimeConfigSnapshotDto> SaveConfigAsync(
        UpdateAiRuntimeConfigRequest request,
        Guid? actorUserId,
        CancellationToken cancellationToken = default);

    Task ResetCircuitBreakersAsync();

    Task<IReadOnlyList<AiLayerTestResultDto>> TestPipelineAsync(
        int? specificLayer = null,
        CancellationToken cancellationToken = default);
}
