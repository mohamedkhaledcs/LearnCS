using System.Diagnostics;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using LearnCS.Application.Contracts.AI;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Multi-layer resilient LLM orchestrator implementing:
/// Layer 1 (Primary Cloud) -> Layer 2 (Secondary Failover) -> Layer 3 (Tertiary / Local Ollama) -> Layer 4 (Curriculum RAG Engine).
/// Supports Google Gemini, Anthropic Claude, OpenAI/Groq/OpenRouter/DeepSeek/Together, and Ollama/LM Studio.
/// </summary>
internal sealed class ConfigurableLlmProvider(
    AiPipelineStateService pipelineState,
    ICurriculumKnowledgeService? curriculumKnowledge = null) : ILlmProvider, IAiRuntimeManager
{
    private static readonly HttpClient CloudHttpClient = new() { Timeout = TimeSpan.FromSeconds(30) };
    private static readonly HttpClient LocalHttpClient = new() { Timeout = TimeSpan.FromSeconds(12) };

    public string ProviderName
    {
        get
        {
            var snapshot = pipelineState.GetEffectiveConfigAsync().GetAwaiter().GetResult();
            var dto = pipelineState.BuildSnapshotDto(snapshot);
            return dto.IsAnyExternalLayerConfigured
                ? dto.ActivePipelineSummary
                : "LearnCS-Knowledge-RAG";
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
                pipelineState.RecordAttempt(
                    layer.LayerNumber,
                    success: false,
                    latencyMs: sw.ElapsedMilliseconds,
                    errorMessage: result.ErrorMessage,
                    immediateCooldown: rateLimited);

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
            var fallback = await BuildRichKnowledgeFallbackAsync(request, hadUpstreamAttempt ? lastError : null, cancellationToken);
            l4Sw.Stop();
            pipelineState.RecordAttempt(4, true, l4Sw.ElapsedMilliseconds);
            return fallback;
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
                MentorMode: "Explain"
            );
            var ragResult = await BuildRichKnowledgeFallbackAsync(ragProbe, null, cancellationToken);
            l4Sw.Stop();
            pipelineState.RecordAttempt(4, ragResult.IsSuccess, l4Sw.ElapsedMilliseconds);
            results.Add(new AiLayerTestResultDto(
                4,
                "Layer 4 (Curriculum RAG Knowledge Engine)",
                "learncs-rag",
                ragResult.ModelUsed,
                IsConfigured: cfg.EnableGuidedFallback,
                Succeeded: ragResult.IsSuccess,
                LatencyMs: l4Sw.ElapsedMilliseconds,
                SampleOutput: ragResult.Content.Length > 180 ? ragResult.Content[..180] + "..." : ragResult.Content,
                ErrorMessage: null
            ));
        }

        return results;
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
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? layer.ModelName : request.ModelOverride;
        if (string.IsNullOrWhiteSpace(model) || model.StartsWith("gpt-", StringComparison.OrdinalIgnoreCase) || model.StartsWith("claude-", StringComparison.OrdinalIgnoreCase))
        {
            model = "gemini-2.5-flash";
        }

        var endpoint = string.IsNullOrWhiteSpace(layer.Endpoint)
            ? $"https://generativelanguage.googleapis.com/v1beta/models/{Uri.EscapeDataString(model)}:generateContent"
            : layer.Endpoint;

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

        var payload = new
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

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        httpReq.Headers.TryAddWithoutValidation("x-goog-api-key", layer.ApiKey);
        httpReq.Content = JsonContent.Create(payload);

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
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? layer.ModelName : request.ModelOverride;
        if (string.IsNullOrWhiteSpace(model) || !model.StartsWith("claude", StringComparison.OrdinalIgnoreCase))
        {
            model = "claude-3-5-haiku-latest";
        }

        var endpoint = string.IsNullOrWhiteSpace(layer.Endpoint)
            ? "https://api.anthropic.com/v1/messages"
            : layer.Endpoint;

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

        var payload = new
        {
            model,
            max_tokens = request.MaxTokens > 0 ? request.MaxTokens : cfg.MaxTokens,
            temperature = request.Temperature > 0 ? request.Temperature : cfg.Temperature,
            system = request.SystemPrompt ?? string.Empty,
            messages
        };

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        httpReq.Headers.TryAddWithoutValidation("x-api-key", layer.ApiKey);
        httpReq.Headers.TryAddWithoutValidation("anthropic-version", "2023-06-01");
        httpReq.Content = JsonContent.Create(payload);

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
                if (b.TryGetProperty("text", out var txt))
                {
                    sb.Append(txt.GetString());
                }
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
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? layer.ModelName : request.ModelOverride;
        if (string.IsNullOrWhiteSpace(model))
        {
            model = ResolveDefaultModelForVendor(layer.Provider);
        }

        var endpoint = string.IsNullOrWhiteSpace(layer.Endpoint)
            ? ResolveDefaultEndpointForVendor(layer.Provider)
            : layer.Endpoint;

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

        var payload = new
        {
            model,
            messages,
            temperature = request.Temperature > 0 ? request.Temperature : cfg.Temperature,
            max_tokens = request.MaxTokens > 0 ? request.MaxTokens : cfg.MaxTokens
        };

        using var httpReq = new HttpRequestMessage(HttpMethod.Post, endpoint);
        if (!string.IsNullOrWhiteSpace(layer.ApiKey))
        {
            httpReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", layer.ApiKey);
        }
        httpReq.Content = JsonContent.Create(payload);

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
            if (part.TryGetProperty("text", out var t))
            {
                sb.Append(t.GetString());
            }
        }
        return sb.ToString().Trim();
    }

    private async Task<LlmCompletionResponse> BuildRichKnowledgeFallbackAsync(
        LlmCompletionRequest request,
        string? upstreamReason,
        CancellationToken cancellationToken)
    {
        var lastUserMsg = request.Messages.LastOrDefault(m => m.Role == LlmRole.User)?.Content?.Trim() ?? string.Empty;
        var isArabic = lastUserMsg.Any(ch => ch >= '\u0600' && ch <= '\u06FF');
        var mode = (request.MentorMode ?? "Study").Trim();

        IReadOnlyList<CurriculumKnowledgeMatch> matches = Array.Empty<CurriculumKnowledgeMatch>();
        if (curriculumKnowledge != null)
        {
            try
            {
                matches = await curriculumKnowledge.SearchAsync(
                    lastUserMsg,
                    request.ActiveUnitId,
                    request.ActiveSessionId,
                    maxResults: 2,
                    cancellationToken);
            }
            catch
            {
                matches = Array.Empty<CurriculumKnowledgeMatch>();
            }
        }

        var sb = new StringBuilder();
        if (isArabic)
        {
            sb.AppendLine(string.IsNullOrWhiteSpace(upstreamReason)
                ? "### المساعد المنهجي الذكي (LearnCS Knowledge Engine - الطبقة 4)"
                : "### تم التبديل التلقائي للطبقة الاحتياطية (استمرارية بدون انقطاع)");

            if (matches.Count > 0)
            {
                var top = matches[0];
                sb.AppendLine();
                sb.AppendLine($"**الوحدة المطابقة لسؤالك:** [{top.UnitTitleAr}](/roadmap/unit/{top.UnitId}) (`{top.Difficulty}`)");
                if (!string.IsNullOrWhiteSpace(top.SessionTitleAr))
                {
                    sb.AppendLine($"**الجلسة ذات الصلة:** {top.SessionTitleAr}");
                }

                if (string.Equals(mode, "Hint", StringComparison.OrdinalIgnoreCase))
                {
                    sb.AppendLine();
                    sb.AppendLine("**تلميح سقراطي تدريجي (دون حرق الحل):**");
                    sb.AppendLine("1. حدد المدخلات والحالات الحدية أولاً (مثلاً مصفوفة فارغة، عنصر واحد، أو قيم متكررة).");
                    if (!string.IsNullOrWhiteSpace(top.PitfallAr))
                    {
                        sb.AppendLine($"2. انتبه لهذه المصيدة الشائعة في هذا الدرس: {top.PitfallAr}");
                    }
                    sb.AppendLine("3. جرب تتبع مثال يدوي صغير على ورقة ثم اختبر فرضيتك في المختبر التفاعلي للوحدة.");
                }
                else
                {
                    sb.AppendLine();
                    sb.AppendLine($"**الخلاصة المنهجية من الدرس:**\n{top.ExcerptAr}");
                    if (!string.IsNullOrWhiteSpace(top.PitfallAr))
                    {
                        sb.AppendLine();
                        sb.AppendLine($"**أشهر الأخطاء لتتجنبها:** {top.PitfallAr}");
                    }
                    if (!string.IsNullOrWhiteSpace(top.CodeSnippet) &&
                        (string.Equals(mode, "Explain", StringComparison.OrdinalIgnoreCase) || string.Equals(mode, "Study", StringComparison.OrdinalIgnoreCase)))
                    {
                        var lang = string.IsNullOrWhiteSpace(top.CodeLanguage) ? "text" : top.CodeLanguage;
                        var previewCode = top.CodeSnippet.Length > 550 ? top.CodeSnippet[..550] + "\n// ..." : top.CodeSnippet;
                        sb.AppendLine();
                        sb.AppendLine($"```{lang}\n{previewCode}\n```");
                    }
                }

                if (string.Equals(mode, "Revision", StringComparison.OrdinalIgnoreCase))
                {
                    sb.AppendLine();
                    sb.AppendLine("**سؤال استرجاع نشط لك الآن:** حاول صياغة القاعدة الأساسية في جملتين واذكر التعقيد الزمني/المكاني أو الخطر الأبرز إن طُبقت بشكل خاطئ، ثم أرسل إجابتك لأناقشك فيها!");
                }
                else if (string.Equals(mode, "CareerMentor", StringComparison.OrdinalIgnoreCase))
                {
                    sb.AppendLine();
                    sb.AppendLine("**ربط بالمسار العملي:** أتقن هذه الوحدة ثم طبّقها بمشروع عملي في [مركز المشاريع](/projects) لإضافته لمعرض أعمالك (Portfolio).");
                }

                if (matches.Count > 1)
                {
                    sb.AppendLine();
                    sb.AppendLine($"**موضوع مرتبط للمتابعة:** [{matches[1].UnitTitleAr}](/roadmap/unit/{matches[1].UnitId})");
                }
            }
            else
            {
                sb.AppendLine();
                sb.AppendLine($"لتحليل سؤالك **\"{lastUserMsg}\"** بأسلوب هندسي دقيق:");
                sb.AppendLine("1. **عرّف القيود والحالات الحدية:** ما أصغر وأكبر حجم متوقع للمدخلات، وهل يوجد تكرار أو قيم سلبية؟");
                sb.AppendLine("2. **قارن البنية المناسبة:** راجع مصفوفة الموازنة بين التعقيد الزمني والمكاني قبل كتابة الكود.");
                sb.AppendLine("3. **تصفح الوحدات ذات الصلة من [خريطة التعلم](/roadmap)** أو اذكر اسم المفهوم (مثل Binary Search، B-Tree، Deadlock، CAP Theorem) وسأجلب لك ملخصه من المنهج فوراً.");
            }
        }
        else
        {
            sb.AppendLine(string.IsNullOrWhiteSpace(upstreamReason)
                ? "### LearnCS Curriculum Knowledge Engine (Layer 4 - Always On)"
                : "### Seamless Failover to Layer 4 Knowledge Engine");

            if (matches.Count > 0)
            {
                var top = matches[0];
                sb.AppendLine();
                sb.AppendLine($"**Matched Curriculum Unit:** [{top.UnitTitleEn}](/roadmap/unit/{top.UnitId}) (`{top.Difficulty}`)");
                if (!string.IsNullOrWhiteSpace(top.SessionTitleEn))
                {
                    sb.AppendLine($"**Relevant Session:** {top.SessionTitleEn}");
                }

                if (string.Equals(mode, "Hint", StringComparison.OrdinalIgnoreCase))
                {
                    sb.AppendLine();
                    sb.AppendLine("**Progressive Socratic Hints (Zero Spoilers):**");
                    sb.AppendLine("1. Pin down invariants and extreme inputs first (`empty`, `1-element`, duplicates, boundary bounds).");
                    if (!string.IsNullOrWhiteSpace(top.PitfallEn))
                    {
                        sb.AppendLine($"2. Watch carefully for this classic misconception: {top.PitfallEn}");
                    }
                    sb.AppendLine("3. Trace one concrete 4-element dry run by hand, then verify inside the unit's Interactive Lab.");
                }
                else
                {
                    sb.AppendLine();
                    sb.AppendLine($"**Core Explanation from LearnCS Curriculum:**\n{top.ExcerptEn}");
                    if (!string.IsNullOrWhiteSpace(top.PitfallEn))
                    {
                        sb.AppendLine();
                        sb.AppendLine($"**Watch Out For:** {top.PitfallEn}");
                    }
                    if (!string.IsNullOrWhiteSpace(top.CodeSnippet) &&
                        (string.Equals(mode, "Explain", StringComparison.OrdinalIgnoreCase) || string.Equals(mode, "Study", StringComparison.OrdinalIgnoreCase)))
                    {
                        var lang = string.IsNullOrWhiteSpace(top.CodeLanguage) ? "text" : top.CodeLanguage;
                        var previewCode = top.CodeSnippet.Length > 550 ? top.CodeSnippet[..550] + "\n// ..." : top.CodeSnippet;
                        sb.AppendLine();
                        sb.AppendLine($"```{lang}\n{previewCode}\n```");
                    }
                }

                if (string.Equals(mode, "Revision", StringComparison.OrdinalIgnoreCase))
                {
                    sb.AppendLine();
                    sb.AppendLine("**Active Recall Check:** Summarize the core invariant and time/space complexity in 2 sentences, then reply so I can verify your understanding!");
                }
                else if (string.Equals(mode, "CareerMentor", StringComparison.OrdinalIgnoreCase))
                {
                    sb.AppendLine();
                    sb.AppendLine("**Career Application:** Solidify this topic by shipping one matching portfolio task in the [Projects Hub](/projects).");
                }

                if (matches.Count > 1)
                {
                    sb.AppendLine();
                    sb.AppendLine($"**Related Next Unit:** [{matches[1].UnitTitleEn}](/roadmap/unit/{matches[1].UnitId})");
                }
            }
            else
            {
                sb.AppendLine();
                sb.AppendLine($"To break down **\"{lastUserMsg}\"** methodically:");
                sb.AppendLine("1. **Define constraints & edge cases** before touching code (`N=0/1`, max bounds, invariants).");
                sb.AppendLine("2. **Analyze time vs memory tradeoffs** cleanly on a small trace example.");
                sb.AppendLine("3. **Ask about any CS unit or topic** (e.g., `Binary Search`, `B-Tree Indexes`, `CAP Theorem`, `Deadlocks`, `WBS`) and I will pull grounded theory, pitfalls, and lab guidance from LearnCS.");
            }
        }

        var modelTag = string.IsNullOrWhiteSpace(upstreamReason)
            ? "L4:learncs-knowledge-rag"
            : "L4:learncs-knowledge-rag (failover)";

        return new LlmCompletionResponse(
            Content: sb.ToString().Trim(),
            ModelUsed: modelTag,
            InputTokens: 0,
            OutputTokens: 0,
            IsSuccess: true
        );
    }
}
