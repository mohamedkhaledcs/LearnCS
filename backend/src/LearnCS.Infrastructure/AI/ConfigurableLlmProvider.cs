using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using LearnCS.Application.Contracts.AI;
using Microsoft.Extensions.Options;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Configurable LLM provider supporting Gemini and OpenAI-compatible HTTP endpoints.
/// Falls back transparently to curriculum-grounded study guidance when AI:Provider is "none" or no API key is set.
/// </summary>
internal sealed class ConfigurableLlmProvider(IOptions<AiOptions> options) : ILlmProvider
{
    private static readonly HttpClient SharedHttpClient = new() { Timeout = TimeSpan.FromSeconds(35) };

    public string ProviderName => ResolveEffectiveMode(options.Value) switch
    {
        "gemini" => "Gemini",
        "openai" => "OpenAI",
        _ => "GuidedFallback"
    };

    public async Task<LlmCompletionResponse> CompleteAsync(
        LlmCompletionRequest request,
        CancellationToken cancellationToken = default)
    {
        var cfg = options.Value;
        var mode = ResolveEffectiveMode(cfg);

        return mode switch
        {
            "gemini" => await CallGeminiAsync(cfg, request, cancellationToken),
            "openai" => await CallOpenAiCompatibleAsync(cfg, request, cancellationToken),
            _ => BuildGuidedFallback(request)
        };
    }

    private static string ResolveEffectiveMode(AiOptions cfg)
    {
        var provider = (cfg.Provider ?? "none").Trim().ToLowerInvariant();
        if (string.IsNullOrWhiteSpace(cfg.ApiKey) ||
            cfg.ApiKey.StartsWith("CHANGE_ME", StringComparison.OrdinalIgnoreCase) ||
            cfg.ApiKey.StartsWith("YOUR_", StringComparison.OrdinalIgnoreCase))
        {
            return "fallback";
        }

        return provider switch
        {
            "gemini" or "google" => "gemini",
            "openai" or "openai-compatible" or "openrouter" or "groq" => "openai",
            _ => "fallback"
        };
    }

    private static async Task<LlmCompletionResponse> CallGeminiAsync(
        AiOptions cfg,
        LlmCompletionRequest request,
        CancellationToken cancellationToken)
    {
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? cfg.ModelName : request.ModelOverride;
        if (string.IsNullOrWhiteSpace(model) || model.StartsWith("gpt-", StringComparison.OrdinalIgnoreCase))
        {
            model = "gemini-2.5-flash";
        }

        var endpoint = string.IsNullOrWhiteSpace(cfg.Endpoint)
            ? $"https://generativelanguage.googleapis.com/v1beta/models/{Uri.EscapeDataString(model)}:generateContent"
            : cfg.Endpoint;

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
        httpReq.Headers.TryAddWithoutValidation("x-goog-api-key", cfg.ApiKey);
        httpReq.Content = JsonContent.Create(payload);

        using var resp = await SharedHttpClient.SendAsync(httpReq, cancellationToken);
        var raw = await resp.Content.ReadAsStringAsync(cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            return new LlmCompletionResponse(
                Content: string.Empty,
                ModelUsed: model,
                InputTokens: 0,
                OutputTokens: 0,
                IsSuccess: false,
                ErrorMessage: $"Gemini API returned {(int)resp.StatusCode}."
            );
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

        if (string.IsNullOrWhiteSpace(text))
        {
            return new LlmCompletionResponse(string.Empty, model, inputTokens, outputTokens, false, "Empty response from Gemini API.");
        }

        return new LlmCompletionResponse(text, model, inputTokens, outputTokens, true);
    }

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

    private static async Task<LlmCompletionResponse> CallOpenAiCompatibleAsync(
        AiOptions cfg,
        LlmCompletionRequest request,
        CancellationToken cancellationToken)
    {
        var model = string.IsNullOrWhiteSpace(request.ModelOverride) ? cfg.ModelName : request.ModelOverride;
        if (string.IsNullOrWhiteSpace(model)) model = "gpt-4o-mini";

        var endpoint = string.IsNullOrWhiteSpace(cfg.Endpoint)
            ? "https://api.openai.com/v1/chat/completions"
            : cfg.Endpoint;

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
        httpReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", cfg.ApiKey);
        httpReq.Content = JsonContent.Create(payload);

        using var resp = await SharedHttpClient.SendAsync(httpReq, cancellationToken);
        var raw = await resp.Content.ReadAsStringAsync(cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            return new LlmCompletionResponse(
                Content: string.Empty,
                ModelUsed: model,
                InputTokens: 0,
                OutputTokens: 0,
                IsSuccess: false,
                ErrorMessage: $"LLM API returned {(int)resp.StatusCode}."
            );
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

        if (string.IsNullOrWhiteSpace(text))
        {
            return new LlmCompletionResponse(string.Empty, model, inputTokens, outputTokens, false, "Empty response from LLM provider.");
        }

        return new LlmCompletionResponse(text, model, inputTokens, outputTokens, true);
    }

    private static LlmCompletionResponse BuildGuidedFallback(LlmCompletionRequest request)
    {
        var lastUserMsg = request.Messages.LastOrDefault(m => m.Role == LlmRole.User)?.Content?.Trim() ?? "";
        var contextSnippet = "";
        if (!string.IsNullOrWhiteSpace(request.SystemPrompt))
        {
            var markerIdx = request.SystemPrompt.IndexOf("[ACTIVE_UNIT_CONTEXT]", StringComparison.Ordinal);
            if (markerIdx >= 0)
            {
                contextSnippet = request.SystemPrompt[markerIdx..].Replace("[ACTIVE_UNIT_CONTEXT]", "").Trim();
            }
        }

        var isArabic = lastUserMsg.Any(ch => ch >= '\u0600' && ch <= '\u06FF');
        var sb = new StringBuilder();
        if (isArabic)
        {
            sb.AppendLine("**[وضع الدراسة الموجه | مزوّد الذكاء الاصطناعي الحي غير مضبوط بعد]**");
            if (!string.IsNullOrWhiteSpace(contextSnippet))
            {
                sb.AppendLine();
                sb.AppendLine($"**سياق وحدتك الحالية:** {contextSnippet}");
            }
            sb.AppendLine();
            sb.AppendLine($"بالنسبة لسؤالك: *\"{lastUserMsg}\"*");
            sb.AppendLine("1. **قسّم المشكلة:** حدّد المدخلات والمخرجات والشروط الحدية (Edge Cases) أولاً.");
            sb.AppendLine("2. **تتبّع القاعدة الأساسية:** راجع قسم **Theory** والمختبر التفاعلي في هذه الجلسة وطبق مثالاً صغيراً يدوياً.");
            sb.AppendLine("3. **لتفعيل الإجابات الحية:** أضف `AI:Provider` (`Gemini` أو `OpenAI`) و`AI:ApiKey` في إعدادات الخادم.");
        }
        else
        {
            sb.AppendLine("**[Guided Study Mode | Live LLM API Key Not Configured]**");
            if (!string.IsNullOrWhiteSpace(contextSnippet))
            {
                sb.AppendLine();
                sb.AppendLine($"**Your active unit context:** {contextSnippet}");
            }
            sb.AppendLine();
            sb.AppendLine($"To work through *\"{lastUserMsg}\"*: ");
            sb.AppendLine("1. **Identify invariants & edge cases first** (empty input, boundaries, time/space limits).");
            sb.AppendLine("2. **Trace one small example by hand** alongside this session's Theory and Interactive Lab.");
            sb.AppendLine("3. **To enable live LLM tutoring:** set `AI:Provider` (`Gemini` or `OpenAI`) and `AI:ApiKey` in backend configuration.");
        }

        return new LlmCompletionResponse(
            Content: sb.ToString().Trim(),
            ModelUsed: "guided-fallback",
            InputTokens: 0,
            OutputTokens: 0,
            IsSuccess: true
        );
    }
}
