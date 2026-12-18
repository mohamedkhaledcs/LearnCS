using System.Diagnostics;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Runtime.CompilerServices;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using LearnCS.Application.Contracts.AI;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Multi-layer resilient LLM orchestrator supporting real-time SSE token streaming:
/// Layer 1 (Primary Cloud) -> Layer 2 (Secondary Failover) -> Layer 3 (Tertiary / Local Ollama `learncs-mentor`) -> Layer 4 (LearnCS Cognitive Brain).
/// </summary>
internal sealed class ConfigurableLlmProvider(
    AiPipelineStateService pipelineState,
    ICurriculumKnowledgeService? curriculumKnowledge = null) : IStreamingLlmProvider, IAiRuntimeManager
{
    private static readonly HttpClient CloudHttpClient = new() { Timeout = TimeSpan.FromSeconds(75) };
    private static readonly HttpClient LocalHttpClient = new() { Timeout = TimeSpan.FromSeconds(90) };

    public string ProviderName
    {
        get
        {
            var snapshot = pipelineState.GetEffectiveConfigAsync().GetAwaiter().GetResult();
            var dto = pipelineState.BuildSnapshotDto(snapshot);
            return dto.IsAnyExternalLayerConfigured
                ? dto.ActivePipelineSummary
                : "LearnCS-Cognitive-Brain";
        }
    }

    public async Task<LlmCompletionResponse> CompleteAsync(
        LlmCompletionRequest request,
        CancellationToken cancellationToken = default)
    {
        var cfg = await pipelineState.GetEffectiveConfigAsync(cancellationToken);
        var layers = new[] { cfg.Layer1, cfg.Layer2, cfg.Layer3 };
        string? lastError = null;
        var hadUpstreamAttempt = false;

        foreach (var layer in layers)
        {
            if (!pipelineState.IsLayerConfigured(layer))
            {
                continue;
            }

            if (pipelineState.IsInCooldown(layer.LayerNumber, out var remSecs))
            {
                lastError = $"{layer.LayerName} in circuit-breaker cooldown ({remSecs}s left).";
                continue;
            }

            hadUpstreamAttempt = true;
            var sw = Stopwatch.StartNew();
            try
            {
                var result = await ExecuteLayerAsync(layer, cfg, request, cancellationToken);
                sw.Stop();

                if (result.IsSuccess)
                {
                    pipelineState.RecordAttempt(layer.LayerNumber, true, sw.ElapsedMilliseconds);
                    var stampedModel = $"L{layer.LayerNumber}:{layer.Provider}/{result.ModelUsed}";
                    return result with { ModelUsed = stampedModel };
                }

                var rateLimited = result.ErrorMessage?.Contains("429", StringComparison.Ordinal) == true;
                pipelineState.RecordAttempt(layer.LayerNumber, false, sw.ElapsedMilliseconds, result.ErrorMessage, rateLimited);
                lastError = result.ErrorMessage;
            }
            catch (Exception ex) when (ex is not OperationCanceledException || !cancellationToken.IsCancellationRequested)
            {
                sw.Stop();
                pipelineState.RecordAttempt(layer.LayerNumber, false, sw.ElapsedMilliseconds, ex.Message);
                lastError = ex.Message;
            }
        }

        if (cfg.EnableGuidedFallback)
        {
            var l4Sw = Stopwatch.StartNew();
            var synthesis = await LearnCSCognitiveEngine.SynthesizeAsync(
                request,
                curriculumKnowledge,
                hadUpstreamAttempt ? lastError : null,
                cancellationToken);
            l4Sw.Stop();
            pipelineState.RecordAttempt(4, true, l4Sw.ElapsedMilliseconds);
            return new LlmCompletionResponse(synthesis.Content, synthesis.ModelUsed, 0, 0, true);
        }

        return new LlmCompletionResponse(
            Content: string.Empty,
            ModelUsed: cfg.Layer1.ModelName,
            InputTokens: 0,
            OutputTokens: 0,
            IsSuccess: false,
            ErrorMessage: lastError ?? "All configured AI layers failed."
        );
    }

    public async IAsyncEnumerable<LlmStreamChunk> StreamCompleteAsync(
        LlmCompletionRequest request,
        [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        var cfg = await pipelineState.GetEffectiveConfigAsync(cancellationToken);
        var (sources, followUps) = await LearnCSCognitiveEngine.BuildGroundingArtifactsAsync(
            curriculumKnowledge,
            request,
            cancellationToken);

        var intentStr = (request.DetectedIntent ?? AiIntentType.ConceptExplanation).ToString();

        // Emit immediate grounding & static analysis metadata first so UI renders progress cleanly
        yield return new LlmStreamChunk(
            TextDelta: string.Empty,
            IsFinal: false,
            Intent: intentStr,
            Sources: sources,
            FollowUpSuggestions: followUps,
            CodeAnalysis: request.CodeAnalysis
        );

        var layers = new[] { cfg.Layer1, cfg.Layer2, cfg.Layer3 };
        string? lastError = null;
        var hadUpstreamAttempt = false;
        var streamedSuccess = false;

        foreach (var layer in layers)
        {
            if (!pipelineState.IsLayerConfigured(layer))
                continue;

            if (pipelineState.IsInCooldown(layer.LayerNumber, out var remSecs))
            {
                lastError = $"{layer.LayerName} in circuit-breaker cooldown ({remSecs}s left).";
                continue;
            }

            hadUpstreamAttempt = true;
            var sw = Stopwatch.StartNew();
            var emittedTokens = 0;
            var layerFailed = false;
            var collectedContent = new StringBuilder();
            var usedModel = layer.ModelName;
            var inputToks = 0;
            var outputToks = 0;

            await foreach (var piece in StreamLayerWithCaptureAsync(layer, cfg, request, cancellationToken))
            {
                if (piece.Error != null)
                {
                    lastError = piece.Error;
                    layerFailed = true;
                    break;
                }

                if (!string.IsNullOrEmpty(piece.ModelName)) usedModel = piece.ModelName;
                if (piece.InputTokens > 0) inputToks = piece.InputTokens;
                if (piece.OutputTokens > 0) outputToks = piece.OutputTokens;

                if (!string.IsNullOrEmpty(piece.Delta))
                {
                    emittedTokens++;
                    collectedContent.Append(piece.Delta);
                    yield return new LlmStreamChunk(TextDelta: piece.Delta);
                }
            }

            sw.Stop();
            if (!layerFailed && collectedContent.Length > 0)
            {
                pipelineState.RecordAttempt(layer.LayerNumber, true, sw.ElapsedMilliseconds);
                var stampedModel = $"L{layer.LayerNumber}:{layer.Provider}/{usedModel}";
                yield return new LlmStreamChunk(
                    TextDelta: string.Empty,
                    IsFinal: true,
                    ModelUsed: stampedModel,
                    InputTokens: inputToks,
                    OutputTokens: outputToks > 0 ? outputToks : Math.Max(1, emittedTokens),
                    Intent: intentStr,
                    Sources: sources,
                    FollowUpSuggestions: followUps,
                    CodeAnalysis: request.CodeAnalysis
                );
                streamedSuccess = true;
                break;
            }

            var rateLimited = lastError?.Contains("429", StringComparison.Ordinal) == true;
            pipelineState.RecordAttempt(layer.LayerNumber, false, sw.ElapsedMilliseconds, lastError, rateLimited);
        }

        if (!streamedSuccess)
        {
            if (cfg.EnableGuidedFallback)
            {
                var l4Sw = Stopwatch.StartNew();
                var synthesis = await LearnCSCognitiveEngine.SynthesizeAsync(
                    request,
                    curriculumKnowledge,
                    hadUpstreamAttempt ? lastError : null,
                    cancellationToken);

                // Stream synthesized response in crisp natural word groups for genuine real-time UX
                var chunks = ChunkMarkdownForStream(synthesis.Content);
                foreach (var c in chunks)
                {
                    cancellationToken.ThrowIfCancellationRequested();
                    yield return new LlmStreamChunk(TextDelta: c);
                    await Task.Delay(12, cancellationToken);
                }

                l4Sw.Stop();
                pipelineState.RecordAttempt(4, true, l4Sw.ElapsedMilliseconds);

                yield return new LlmStreamChunk(
                    TextDelta: string.Empty,
                    IsFinal: true,
                    ModelUsed: synthesis.ModelUsed,
                    InputTokens: 0,
                    OutputTokens: 0,
                    Intent: synthesis.Intent.ToString(),
                    Sources: synthesis.Sources,
                    FollowUpSuggestions: synthesis.FollowUps,
                    CodeAnalysis: request.CodeAnalysis
                );
            }
            else
            {
                yield return new LlmStreamChunk(
                    TextDelta: string.Empty,
                    IsFinal: true,
                    ModelUsed: cfg.Layer1.ModelName,
                    ErrorMessage: lastError ?? "All configured AI layers failed."
                );
            }
        }
    }

    public async Task<AiRuntimeConfigSnapshotDto> GetSnapshotAsync(CancellationToken cancellationToken = default)
    {
        var cfg = await pipelineState.GetEffectiveConfigAsync(cancellationToken);
        return pipelineState.BuildSnapshotDto(cfg);
    }

    public async Task<AiRuntimeConfigSnapshotDto> SaveConfigAsync(
        UpdateAiRuntimeConfigRequest request,
        Guid? actorUserId,
        CancellationToken cancellationToken = default)
    {
        var updated = await pipelineState.SaveConfigAsync(request, actorUserId, cancellationToken);
        return pipelineState.BuildSnapshotDto(updated);
    }

    public Task ResetCircuitBreakersAsync()
    {
        pipelineState.ResetCircuitBreakers();
        return Task.CompletedTask;
    }

    public async Task<IReadOnlyList<AiLayerTestResultDto>> TestPipelineAsync(
        int? specificLayer = null,
        CancellationToken cancellationToken = default)
    {
        var cfg = await pipelineState.GetEffectiveConfigAsync(cancellationToken);
        var results = new List<AiLayerTestResultDto>();
        var probeRequest = new LlmCompletionRequest(
            Messages: [new LlmChatMessage(LlmRole.User, "Reply concisely in 1 short sentence: what is 2+2 and binary search Big-O?")],
            SystemPrompt: "You are a helpful CS health check responder.",
            Temperature: 0.2,
            MaxTokens: 80
        );

        var layers = new[] { cfg.Layer1, cfg.Layer2, cfg.Layer3 };
        foreach (var layer in layers)
        {
            if (specificLayer.HasValue && specificLayer.Value != layer.LayerNumber)
                continue;

            if (!pipelineState.IsLayerConfigured(layer))
            {
                results.Add(new AiLayerTestResultDto(
                    layer.LayerNumber,
                    layer.LayerName,
                    layer.Provider,
                    layer.ModelName,
                    IsConfigured: false,
                    Succeeded: false,
                    LatencyMs: 0,
                    SampleOutput: null,
                    ErrorMessage: layer.Enabled ? "Not configured (missing provider/key)." : "Disabled in settings."
                ));
                continue;
            }

            var sw = Stopwatch.StartNew();
            try
            {
                var res = await ExecuteLayerAsync(layer, cfg, probeRequest, cancellationToken);
                sw.Stop();
                pipelineState.RecordAttempt(layer.LayerNumber, res.IsSuccess, sw.ElapsedMilliseconds, res.ErrorMessage);
                results.Add(new AiLayerTestResultDto(
                    layer.LayerNumber,
                    layer.LayerName,
                    layer.Provider,
                    res.ModelUsed,
                    IsConfigured: true,
                    Succeeded: res.IsSuccess,
                    LatencyMs: sw.ElapsedMilliseconds,
                    SampleOutput: res.IsSuccess ? (res.Content.Length > 180 ? res.Content[..180] + "..." : res.Content) : null,
                    ErrorMessage: res.ErrorMessage
                ));
            }
            catch (Exception ex)
            {
                sw.Stop();
                pipelineState.RecordAttempt(layer.LayerNumber, false, sw.ElapsedMilliseconds, ex.Message);
                results.Add(new AiLayerTestResultDto(
                    layer.LayerNumber,
                    layer.LayerName,
                    layer.Provider,
                    layer.ModelName,
                    IsConfigured: true,
                    Succeeded: false,
                    LatencyMs: sw.ElapsedMilliseconds,
                    SampleOutput: null,
                    ErrorMessage: ex.Message
                ));
            }
        }

        if (!specificLayer.HasValue || specificLayer.Value == 4)
        {
            var l4Sw = Stopwatch.StartNew();
            var ragProbe = new LlmCompletionRequest(
                [new LlmChatMessage(LlmRole.User, "Explain Binary Search Big-O complexity")],
                MentorMode: "Explain",
                DetectedIntent: AiIntentType.ConceptExplanation
            );
            var synthesis = await LearnCSCognitiveEngine.SynthesizeAsync(ragProbe, curriculumKnowledge, null, cancellationToken);
            l4Sw.Stop();
            pipelineState.RecordAttempt(4, true, l4Sw.ElapsedMilliseconds);
            results.Add(new AiLayerTestResultDto(
                4,
                "Layer 4 (Curriculum RAG Knowledge Engine)",
                "learncs-rag",
                synthesis.ModelUsed,
                IsConfigured: cfg.EnableGuidedFallback,
                Succeeded: true,
                LatencyMs: l4Sw.ElapsedMilliseconds,
                SampleOutput: synthesis.Content.Length > 180 ? synthesis.Content[..180] + "..." : synthesis.Content,
                ErrorMessage: null
            ));
        }

        return results;
    }

    private sealed record InternalStreamPiece(string Delta, string? ModelName = null, int InputTokens = 0, int OutputTokens = 0, string? Error = null);

    private static async IAsyncEnumerable<InternalStreamPiece> StreamLayerWithCaptureAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        [EnumeratorCancellation] CancellationToken cancellationToken)
    {
        var mode = AiPipelineStateService.NormalizeMode(layer.Provider);

        if (mode == "gemini")
        {
            var enumerator = StreamGeminiAsync(layer, cfg, request, cancellationToken).GetAsyncEnumerator(cancellationToken);
            while (true)
            {
                bool moved;
                InternalStreamPiece? errPiece = null;
                try { moved = await enumerator.MoveNextAsync(); }
                catch (Exception ex) { errPiece = new InternalStreamPiece("", Error: ex.Message); moved = false; }
                if (errPiece != null) { yield return errPiece; yield break; }
                if (!moved) yield break;
                yield return enumerator.Current;
            }
        }
        else if (mode == "claude")
        {
            var enumerator = StreamAnthropicAsync(layer, cfg, request, cancellationToken).GetAsyncEnumerator(cancellationToken);
            while (true)
            {
                bool moved;
                InternalStreamPiece? errPiece = null;
                try { moved = await enumerator.MoveNextAsync(); }
                catch (Exception ex) { errPiece = new InternalStreamPiece("", Error: ex.Message); moved = false; }
                if (errPiece != null) { yield return errPiece; yield break; }
                if (!moved) yield break;
                yield return enumerator.Current;
            }
        }
        else if (mode is "openai" or "local")
        {
            var enumerator = StreamOpenAiCompatibleAsync(layer, cfg, request, isLocal: mode == "local", cancellationToken).GetAsyncEnumerator(cancellationToken);
            while (true)
            {
                bool moved;
                InternalStreamPiece? errPiece = null;
                try { moved = await enumerator.MoveNextAsync(); }
                catch (Exception ex) { errPiece = new InternalStreamPiece("", Error: ex.Message); moved = false; }
                if (errPiece != null) { yield return errPiece; yield break; }
                if (!moved) yield break;
                yield return enumerator.Current;
            }
        }
        else
        {
            yield return new InternalStreamPiece("", Error: $"Unsupported provider '{layer.Provider}'.");
        }
    }

    private static async IAsyncEnumerable<InternalStreamPiece> StreamGeminiAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        [EnumeratorCancellation] CancellationToken cancellationToken)
    {
        var model = ResolveGeminiModel(layer, request);
        var baseEndpoint = NormalizeGeminiEndpoint(layer.Endpoint, model, stream: true);

        var payload = BuildGeminiPayload(cfg, request);
        using var httpReq = new HttpRequestMessage(HttpMethod.Post, baseEndpoint);
        httpReq.Headers.TryAddWithoutValidation("x-goog-api-key", layer.ApiKey);
        httpReq.Content = JsonContent.Create(payload);

        using var resp = await CloudHttpClient.SendAsync(httpReq, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            yield return new InternalStreamPiece("", model, Error: $"Gemini stream returned HTTP {(int)resp.StatusCode}.");
            yield break;
        }

        await using var stream = await resp.Content.ReadAsStreamAsync(cancellationToken);
        using var reader = new StreamReader(stream);
        while (await reader.ReadLineAsync(cancellationToken) is { } line)
        {
            if (string.IsNullOrWhiteSpace(line) || !line.StartsWith("data:", StringComparison.Ordinal)) continue;
            var json = line["data:".Length..].Trim();
            if (string.IsNullOrWhiteSpace(json) || json == "[DONE]") continue;

            using var doc = JsonDocument.Parse(json);
            var delta = ExtractGeminiText(doc.RootElement);
            var inTok = 0;
            var outTok = 0;
            if (doc.RootElement.TryGetProperty("usageMetadata", out var usage))
            {
                if (usage.TryGetProperty("promptTokenCount", out var pt)) inTok = pt.GetInt32();
                if (usage.TryGetProperty("candidatesTokenCount", out var ct)) outTok = ct.GetInt32();
            }

            if (!string.IsNullOrEmpty(delta) || inTok > 0 || outTok > 0)
            {
                yield return new InternalStreamPiece(delta, model, inTok, outTok);
            }
        }
    }

    private static async IAsyncEnumerable<InternalStreamPiece> StreamOpenAiCompatibleAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        bool isLocal,
        [EnumeratorCancellation] CancellationToken cancellationToken)
    {
        var model = ResolveOpenAiModel(layer, request);
        var endpoint = NormalizeOpenAiEndpoint(layer.Endpoint, layer.Provider);

        var payload = BuildOpenAiPayload(model, cfg, request, stream: true);
        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        if (!string.IsNullOrWhiteSpace(layer.ApiKey))
        {
            httpReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", layer.ApiKey);
        }
        httpReq.Content = JsonContent.Create(payload);

        var client = isLocal ? LocalHttpClient : CloudHttpClient;
        using var resp = await client.SendAsync(httpReq, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            yield return new InternalStreamPiece("", model, Error: $"{layer.Provider} stream returned HTTP {(int)resp.StatusCode}.");
            yield break;
        }

        await using var stream = await resp.Content.ReadAsStreamAsync(cancellationToken);
        using var reader = new StreamReader(stream);
        while (await reader.ReadLineAsync(cancellationToken) is { } line)
        {
            if (string.IsNullOrWhiteSpace(line) || !line.StartsWith("data:", StringComparison.Ordinal)) continue;
            var json = line["data:".Length..].Trim();
            if (string.IsNullOrWhiteSpace(json)) continue;
            if (json == "[DONE]") break;

            using var doc = JsonDocument.Parse(json);
            var delta = string.Empty;
            if (doc.RootElement.TryGetProperty("choices", out var choices) && choices.GetArrayLength() > 0)
            {
                if (choices[0].TryGetProperty("delta", out var dObj) && dObj.TryGetProperty("content", out var cProp))
                {
                    delta = cProp.GetString() ?? string.Empty;
                }
            }

            var inTok = 0;
            var outTok = 0;
            if (doc.RootElement.TryGetProperty("usage", out var usage) && usage.ValueKind == JsonValueKind.Object)
            {
                if (usage.TryGetProperty("prompt_tokens", out var pt)) inTok = pt.GetInt32();
                if (usage.TryGetProperty("completion_tokens", out var ct)) outTok = ct.GetInt32();
            }

            if (!string.IsNullOrEmpty(delta) || inTok > 0 || outTok > 0)
            {
                yield return new InternalStreamPiece(delta, model, inTok, outTok);
            }
        }
    }

    private static async IAsyncEnumerable<InternalStreamPiece> StreamAnthropicAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        [EnumeratorCancellation] CancellationToken cancellationToken)
    {
        var model = ResolveClaudeModel(layer, request);
        var endpoint = string.IsNullOrWhiteSpace(layer.Endpoint) ? "https://api.anthropic.com/v1/messages" : layer.Endpoint;
        var payload = BuildClaudePayload(model, cfg, request, stream: true);

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        httpReq.Headers.TryAddWithoutValidation("x-api-key", layer.ApiKey);
        httpReq.Headers.TryAddWithoutValidation("anthropic-version", "2023-06-01");
        httpReq.Content = JsonContent.Create(payload);

        using var resp = await CloudHttpClient.SendAsync(httpReq, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            yield return new InternalStreamPiece("", model, Error: $"Claude stream returned HTTP {(int)resp.StatusCode}.");
            yield break;
        }

        await using var stream = await resp.Content.ReadAsStreamAsync(cancellationToken);
        using var reader = new StreamReader(stream);
        while (await reader.ReadLineAsync(cancellationToken) is { } line)
        {
            if (string.IsNullOrWhiteSpace(line) || !line.StartsWith("data:", StringComparison.Ordinal)) continue;
            var json = line["data:".Length..].Trim();
            if (string.IsNullOrWhiteSpace(json)) continue;

            using var doc = JsonDocument.Parse(json);
            var type = doc.RootElement.TryGetProperty("type", out var tProp) ? tProp.GetString() : null;
            if (type == "content_block_delta" &&
                doc.RootElement.TryGetProperty("delta", out var dObj) &&
                dObj.TryGetProperty("text", out var txt))
            {
                var delta = txt.GetString() ?? string.Empty;
                if (!string.IsNullOrEmpty(delta))
                {
                    yield return new InternalStreamPiece(delta, model);
                }
            }
            else if (type == "message_delta" && doc.RootElement.TryGetProperty("usage", out var usage))
            {
                var outTok = usage.TryGetProperty("output_tokens", out var ct) ? ct.GetInt32() : 0;
                if (outTok > 0) yield return new InternalStreamPiece("", model, OutputTokens: outTok);
            }
        }
    }

    private static Task<LlmCompletionResponse> ExecuteLayerAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        CancellationToken cancellationToken)
    {
        var mode = AiPipelineStateService.NormalizeMode(layer.Provider);
        return mode switch
        {
            "gemini" => CallGeminiAsync(layer, cfg, request, cancellationToken),
            "claude" => CallAnthropicClaudeAsync(layer, cfg, request, cancellationToken),
            "local" => CallOpenAiCompatibleAsync(layer, cfg, request, isLocal: true, cancellationToken),
            "openai" => CallOpenAiCompatibleAsync(layer, cfg, request, isLocal: false, cancellationToken),
            _ => Task.FromResult(new LlmCompletionResponse(string.Empty, layer.ModelName, 0, 0, false, $"Unsupported provider '{layer.Provider}'."))
        };
    }

    private static async Task<LlmCompletionResponse> CallGeminiAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        CancellationToken cancellationToken)
    {
        var model = ResolveGeminiModel(layer, request);
        var endpoint = NormalizeGeminiEndpoint(layer.Endpoint, model, stream: false);

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        httpReq.Headers.TryAddWithoutValidation("x-goog-api-key", layer.ApiKey);
        httpReq.Content = JsonContent.Create(BuildGeminiPayload(cfg, request));

        using var resp = await CloudHttpClient.SendAsync(httpReq, cancellationToken);
        var raw = await resp.Content.ReadAsStringAsync(cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            return new LlmCompletionResponse(string.Empty, model, 0, 0, false, $"Gemini returned HTTP {(int)resp.StatusCode}.");
        }

        using var doc = JsonDocument.Parse(raw);
        var text = ExtractGeminiText(doc.RootElement);
        var inputTokens = 0;
        var outputTokens = 0;
        if (doc.RootElement.TryGetProperty("usageMetadata", out var usage))
        {
            if (usage.TryGetProperty("promptTokenCount", out var pTok)) inputTokens = pTok.GetInt32();
            if (usage.TryGetProperty("candidatesTokenCount", out var cTok)) outputTokens = cTok.GetInt32();
        }

        return string.IsNullOrWhiteSpace(text)
            ? new LlmCompletionResponse(string.Empty, model, inputTokens, outputTokens, false, "Empty candidate text from Gemini.")
            : new LlmCompletionResponse(text, model, inputTokens, outputTokens, true);
    }

    private static async Task<LlmCompletionResponse> CallAnthropicClaudeAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        CancellationToken cancellationToken)
    {
        var model = ResolveClaudeModel(layer, request);
        var endpoint = string.IsNullOrWhiteSpace(layer.Endpoint)
            ? "https://api.anthropic.com/v1/messages"
            : layer.Endpoint;

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        httpReq.Headers.TryAddWithoutValidation("x-api-key", layer.ApiKey);
        httpReq.Headers.TryAddWithoutValidation("anthropic-version", "2023-06-01");
        httpReq.Content = JsonContent.Create(BuildClaudePayload(model, cfg, request, stream: false));

        using var resp = await CloudHttpClient.SendAsync(httpReq, cancellationToken);
        var raw = await resp.Content.ReadAsStringAsync(cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            return new LlmCompletionResponse(string.Empty, model, 0, 0, false, $"Anthropic Claude returned HTTP {(int)resp.StatusCode}.");
        }

        using var doc = JsonDocument.Parse(raw);
        var sb = new StringBuilder();
        if (doc.RootElement.TryGetProperty("content", out var blocks) && blocks.ValueKind == JsonValueKind.Array)
        {
            foreach (var b in blocks.EnumerateArray())
            {
                if (b.TryGetProperty("text", out var txt)) sb.Append(txt.GetString());
            }
        }

        var inputTokens = 0;
        var outputTokens = 0;
        if (doc.RootElement.TryGetProperty("usage", out var usage))
        {
            if (usage.TryGetProperty("input_tokens", out var pTok)) inputTokens = pTok.GetInt32();
            if (usage.TryGetProperty("output_tokens", out var cTok)) outputTokens = cTok.GetInt32();
        }

        var text = sb.ToString().Trim();
        return string.IsNullOrWhiteSpace(text)
            ? new LlmCompletionResponse(string.Empty, model, inputTokens, outputTokens, false, "Empty response from Anthropic Claude.")
            : new LlmCompletionResponse(text, model, inputTokens, outputTokens, true);
    }

    private static async Task<LlmCompletionResponse> CallOpenAiCompatibleAsync(
        EffectiveAiLayerSpec layer,
        EffectiveAiPipelineConfig cfg,
        LlmCompletionRequest request,
        bool isLocal,
        CancellationToken cancellationToken)
    {
        var model = ResolveOpenAiModel(layer, request);
        var endpoint = NormalizeOpenAiEndpoint(layer.Endpoint, layer.Provider);

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        if (!string.IsNullOrWhiteSpace(layer.ApiKey))
        {
            httpReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", layer.ApiKey);
        }
        httpReq.Content = JsonContent.Create(BuildOpenAiPayload(model, cfg, request, stream: false));

        var client = isLocal ? LocalHttpClient : CloudHttpClient;
        using var resp = await client.SendAsync(httpReq, cancellationToken);
        var raw = await resp.Content.ReadAsStringAsync(cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            return new LlmCompletionResponse(string.Empty, model, 0, 0, false, $"{layer.Provider} returned HTTP {(int)resp.StatusCode}.");
        }

        using var doc = JsonDocument.Parse(raw);
        var text = string.Empty;
        if (doc.RootElement.TryGetProperty("choices", out var choices) && choices.GetArrayLength() > 0)
        {
            if (choices[0].TryGetProperty("message", out var msg) && msg.TryGetProperty("content", out var c))
            {
                text = c.GetString()?.Trim() ?? string.Empty;
            }
        }

        var inputTokens = 0;
        var outputTokens = 0;
        if (doc.RootElement.TryGetProperty("usage", out var usage))
        {
            if (usage.TryGetProperty("prompt_tokens", out var pTok)) inputTokens = pTok.GetInt32();
            if (usage.TryGetProperty("completion_tokens", out var cTok)) outputTokens = cTok.GetInt32();
        }

        return string.IsNullOrWhiteSpace(text)
            ? new LlmCompletionResponse(string.Empty, model, inputTokens, outputTokens, false, $"Empty response from {layer.Provider}.")
            : new LlmCompletionResponse(text, model, inputTokens, outputTokens, true);
    }

    private static string ResolveGeminiModel(EffectiveAiLayerSpec layer, LlmCompletionRequest request)
    {
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? layer.ModelName : request.ModelOverride;
        return string.IsNullOrWhiteSpace(model) || model.StartsWith("gpt-", StringComparison.OrdinalIgnoreCase) || model.StartsWith("claude-", StringComparison.OrdinalIgnoreCase)
            ? "gemini-2.5-flash"
            : model;
    }

    private static string ResolveClaudeModel(EffectiveAiLayerSpec layer, LlmCompletionRequest request)
    {
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? layer.ModelName : request.ModelOverride;
        return string.IsNullOrWhiteSpace(model) || !model.StartsWith("claude", StringComparison.OrdinalIgnoreCase)
            ? "claude-3-5-haiku-latest"
            : model;
    }

    private static string ResolveOpenAiModel(EffectiveAiLayerSpec layer, LlmCompletionRequest request)
    {
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? layer.ModelName : request.ModelOverride;
        return string.IsNullOrWhiteSpace(model) ? ResolveDefaultModelForVendor(layer.Provider) : model;
    }

    private static object BuildGeminiPayload(EffectiveAiPipelineConfig cfg, LlmCompletionRequest request)
    {
        var contents = request.Messages
            .Where(m => m.Role != LlmRole.System && !string.IsNullOrWhiteSpace(m.Content))
            .Select(m => new
            {
                role = m.Role == LlmRole.Assistant ? "model" : "user",
                parts = new[] { new { text = m.Content } }
            })
            .ToList();

        if (contents.Count == 0)
        {
            contents.Add(new { role = "user", parts = new[] { new { text = "Hello" } } });
        }

        return new
        {
            systemInstruction = string.IsNullOrWhiteSpace(request.SystemPrompt)
                ? null
                : new { parts = new[] { new { text = request.SystemPrompt } } },
            contents,
            generationConfig = new
            {
                temperature = request.Temperature > 0 ? request.Temperature : cfg.Temperature,
                maxOutputTokens = request.MaxTokens > 0 ? request.MaxTokens : cfg.MaxTokens
            }
        };
    }

    private static object BuildOpenAiPayload(string model, EffectiveAiPipelineConfig cfg, LlmCompletionRequest request, bool stream)
    {
        var messages = new List<object>();
        if (!string.IsNullOrWhiteSpace(request.SystemPrompt))
        {
            messages.Add(new { role = "system", content = request.SystemPrompt });
        }
        foreach (var m in request.Messages.Where(x => x.Role != LlmRole.System))
        {
            messages.Add(new
            {
                role = m.Role == LlmRole.Assistant ? "assistant" : "user",
                content = m.Content
            });
        }

        return new
        {
            model,
            messages,
            temperature = request.Temperature > 0 ? request.Temperature : cfg.Temperature,
            max_tokens = request.MaxTokens > 0 ? request.MaxTokens : cfg.MaxTokens,
            stream
        };
    }

    private static object BuildClaudePayload(string model, EffectiveAiPipelineConfig cfg, LlmCompletionRequest request, bool stream)
    {
        var messages = request.Messages
            .Where(x => x.Role != LlmRole.System && !string.IsNullOrWhiteSpace(x.Content))
            .Select(x => new
            {
                role = x.Role == LlmRole.Assistant ? "assistant" : "user",
                content = x.Content
            })
            .ToList();

        if (messages.Count == 0)
        {
            messages.Add(new { role = "user", content = "Hello" });
        }

        return new
        {
            model,
            max_tokens = request.MaxTokens > 0 ? request.MaxTokens : cfg.MaxTokens,
            temperature = request.Temperature > 0 ? request.Temperature : cfg.Temperature,
            system = request.SystemPrompt ?? string.Empty,
            messages,
            stream
        };
    }

    internal static string NormalizeOpenAiEndpoint(string? rawEndpoint, string provider)
    {
        if (string.IsNullOrWhiteSpace(rawEndpoint))
        {
            return ResolveDefaultEndpointForVendor(provider);
        }

        var trimmed = rawEndpoint.Trim().TrimEnd('/');
        if (trimmed.EndsWith("/chat/completions", StringComparison.OrdinalIgnoreCase))
        {
            return trimmed;
        }
        if (trimmed.EndsWith("/v1", StringComparison.OrdinalIgnoreCase) ||
            trimmed.EndsWith("/openai/v1", StringComparison.OrdinalIgnoreCase))
        {
            return $"{trimmed}/chat/completions";
        }
        return $"{trimmed}/v1/chat/completions";
    }

    internal static string NormalizeGeminiEndpoint(string? rawEndpoint, string model, bool stream)
    {
        var methodSuffix = stream ? ":streamGenerateContent?alt=sse" : ":generateContent";
        if (string.IsNullOrWhiteSpace(rawEndpoint))
        {
            return $"https://generativelanguage.googleapis.com/v1beta/models/{Uri.EscapeDataString(model)}{methodSuffix}";
        }

        var trimmed = rawEndpoint.Trim().TrimEnd('/');
        if (trimmed.Contains(":streamGenerateContent", StringComparison.OrdinalIgnoreCase))
        {
            return stream ? trimmed : trimmed.Replace(":streamGenerateContent?alt=sse", ":generateContent", StringComparison.OrdinalIgnoreCase).Replace(":streamGenerateContent", ":generateContent", StringComparison.OrdinalIgnoreCase);
        }
        if (trimmed.Contains(":generateContent", StringComparison.OrdinalIgnoreCase))
        {
            return stream ? trimmed.Replace(":generateContent", ":streamGenerateContent?alt=sse", StringComparison.OrdinalIgnoreCase) : trimmed;
        }
        if (trimmed.Contains("/models/", StringComparison.OrdinalIgnoreCase))
        {
            return $"{trimmed}{methodSuffix}";
        }
        if (trimmed.EndsWith("/v1beta", StringComparison.OrdinalIgnoreCase) || trimmed.EndsWith("/v1", StringComparison.OrdinalIgnoreCase))
        {
            return $"{trimmed}/models/{Uri.EscapeDataString(model)}{methodSuffix}";
        }
        return $"{trimmed}/v1beta/models/{Uri.EscapeDataString(model)}{methodSuffix}";
    }

    private static string ResolveDefaultEndpointForVendor(string providerRaw) => providerRaw.Trim().ToLowerInvariant() switch
    {
        "groq" => "https://api.groq.com/openai/v1/chat/completions",
        "openrouter" => "https://openrouter.ai/api/v1/chat/completions",
        "deepseek" => "https://api.deepseek.com/chat/completions",
        "together" => "https://api.together.xyz/v1/chat/completions",
        "ollama" => "http://localhost:11434/v1/chat/completions",
        "lmstudio" or "local" => "http://localhost:1234/v1/chat/completions",
        _ => "https://api.openai.com/v1/chat/completions"
    };

    private static string ResolveDefaultModelForVendor(string providerRaw) => providerRaw.Trim().ToLowerInvariant() switch
    {
        "groq" => "llama-3.3-70b-versatile",
        "openrouter" => "meta-llama/llama-3.3-70b-instruct:free",
        "deepseek" => "deepseek-chat",
        "ollama" or "local" => "qwen2.5-coder:7b",
        _ => "gpt-4o-mini"
    };

    private static string ExtractGeminiText(JsonElement root)
    {
        if (!root.TryGetProperty("candidates", out var candidates) || candidates.GetArrayLength() == 0)
            return string.Empty;

        var first = candidates[0];
        if (!first.TryGetProperty("content", out var content) || !content.TryGetProperty("parts", out var parts))
            return string.Empty;

        var sb = new StringBuilder();
        foreach (var part in parts.EnumerateArray())
        {
            if (part.TryGetProperty("text", out var t)) sb.Append(t.GetString());
        }
        return sb.ToString();
    }

    private static List<string> ChunkMarkdownForStream(string content)
    {
        var tokens = Regex.Matches(content, @"\S+\s*|\n+");
        var outChunks = new List<string>();
        var batch = new StringBuilder();
        var count = 0;

        foreach (Match m in tokens)
        {
            batch.Append(m.Value);
            count++;
            if (count >= 4 || m.Value.Contains('\n'))
            {
                outChunks.Add(batch.ToString());
                batch.Clear();
                count = 0;
            }
        }
        if (batch.Length > 0) outChunks.Add(batch.ToString());
        return outChunks;
    }
}
