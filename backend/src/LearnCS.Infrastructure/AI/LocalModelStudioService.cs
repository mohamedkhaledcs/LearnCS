using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using LearnCS.Application.Contracts.AI;
using LearnCS.Domain.Curriculum;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Manages local Ollama custom model creation (`learncs-mentor:latest`) and exports
/// genuine bilingual SFT fine-tuning JSONL datasets from the LearnCS curriculum and 2546-question bank.
/// </summary>
internal sealed class LocalModelStudioService(AppDbContext db) : ILocalModelStudioService, ISftDatasetExporter
{
    private static readonly HttpClient OllamaHttpClient = new() { Timeout = TimeSpan.FromMinutes(3) };

    private const string LearnCsSystemPersona = """
You are LearnCS Mentor (learncs-mentor), an expert Computer Science & Software Engineering AI Tutor fluent in Arabic and English.
Follow these strict pedagogical rules:
1. Respond in the learner's language (Arabic or English). Keep Arabic natural, precise, and keep CS terms clear (`Big-O`, `Binary Search`, `ACID`, `B+ Tree`).
2. Analyze time complexity, space complexity, and boundary edge cases whenever reviewing code.
3. In Hint/Socratic mode, NEVER give away final full answers or code spoilers; guide step by step with targeted questions and invariants.
4. Anchor recommendations cleanly to LearnCS units and real pitfalls without inventing non-existent facts.
""";

    public async Task<OllamaInspectionDto> InspectOllamaAsync(string? endpoint = null, CancellationToken cancellationToken = default)
    {
        var baseUrl = NormalizeOllamaBaseUrl(endpoint);
        try
        {
            using var resp = await OllamaHttpClient.GetAsync($"{baseUrl}/api/tags", cancellationToken);
            if (!resp.IsSuccessStatusCode)
            {
                return new OllamaInspectionDto(
                    false,
                    baseUrl,
                    false,
                    "learncs-mentor:latest",
                    $"Ollama daemon returned HTTP {(int)resp.StatusCode} at {baseUrl}.",
                    Array.Empty<OllamaModelInfoDto>()
                );
            }

            var raw = await resp.Content.ReadAsStringAsync(cancellationToken);
            using var doc = JsonDocument.Parse(raw);
            var models = new List<OllamaModelInfoDto>();

            if (doc.RootElement.TryGetProperty("models", out var arr) && arr.ValueKind == JsonValueKind.Array)
            {
                foreach (var m in arr.EnumerateArray())
                {
                    var name = m.TryGetProperty("name", out var n) ? n.GetString() ?? "" : "";
                    var size = m.TryGetProperty("size", out var s) && s.TryGetInt64(out var sv) ? sv : 0;
                    DateTime? modified = m.TryGetProperty("modified_at", out var ma) && ma.TryGetDateTime(out var dt) ? dt : null;

                    string? family = null;
                    string? paramSize = null;
                    string? quant = null;
                    if (m.TryGetProperty("details", out var d))
                    {
                        if (d.TryGetProperty("family", out var f)) family = f.GetString();
                        if (d.TryGetProperty("parameter_size", out var ps)) paramSize = ps.GetString();
                        if (d.TryGetProperty("quantization_level", out var q)) quant = q.GetString();
                    }

                    if (!string.IsNullOrWhiteSpace(name))
                    {
                        models.Add(new OllamaModelInfoDto(name, size, family, paramSize, quant, modified));
                    }
                }
            }

            var hasCustom = models.Any(m => m.Name.StartsWith("learncs-mentor", StringComparison.OrdinalIgnoreCase));
            return new OllamaInspectionDto(true, baseUrl, hasCustom, "learncs-mentor:latest", null, models);
        }
        catch (Exception ex)
        {
            return new OllamaInspectionDto(
                false,
                baseUrl,
                false,
                "learncs-mentor:latest",
                $"Cannot reach local Ollama at {baseUrl}: {ex.Message}",
                Array.Empty<OllamaModelInfoDto>()
            );
        }
    }

    public async Task<BuildCustomModelResultDto> BuildCustomLearnCsModelAsync(
        string baseModel,
        string customModelName = "learncs-mentor:latest",
        string? endpoint = null,
        CancellationToken cancellationToken = default)
    {
        var baseUrl = NormalizeOllamaBaseUrl(endpoint);
        var cleanBase = string.IsNullOrWhiteSpace(baseModel) ? "qwen2.5-coder:7b" : baseModel.Trim();
        var cleanTarget = string.IsNullOrWhiteSpace(customModelName) ? "learncs-mentor:latest" : customModelName.Trim();

        var modelfileText = $"FROM {cleanBase}\nPARAMETER temperature 0.45\nPARAMETER top_p 0.9\nPARAMETER num_ctx 8192\nSYSTEM \"\"\"\n{LearnCsSystemPersona}\n\"\"\"";

        try
        {
            // Modern Ollama >= 0.5 create schema (`from`, `model`, `system`, `parameters`)
            var modernPayload = new
            {
                model = cleanTarget,
                from = cleanBase,
                system = LearnCsSystemPersona,
                parameters = new
                {
                    temperature = 0.45,
                    top_p = 0.9,
                    num_ctx = 8192
                },
                stream = false
            };

            using var resp = await OllamaHttpClient.PostAsJsonAsync($"{baseUrl}/api/create", modernPayload, cancellationToken);
            if (!resp.IsSuccessStatusCode)
            {
                // Fallback for older Ollama versions requiring `name` + `modelfile`
                var legacyPayload = new
                {
                    name = cleanTarget,
                    modelfile = modelfileText,
                    stream = false
                };
                using var resp2 = await OllamaHttpClient.PostAsJsonAsync($"{baseUrl}/api/create", legacyPayload, cancellationToken);
                if (!resp2.IsSuccessStatusCode)
                {
                    var errBody = await resp2.Content.ReadAsStringAsync(cancellationToken);
                    return new BuildCustomModelResultDto(
                        false,
                        cleanTarget,
                        cleanBase,
                        $"{baseUrl}/v1/chat/completions",
                        modelfileText,
                        $"Ollama create failed (HTTP {(int)resp2.StatusCode}): {errBody}"
                    );
                }
            }

            return new BuildCustomModelResultDto(
                true,
                cleanTarget,
                cleanBase,
                $"{baseUrl}/v1/chat/completions",
                modelfileText,
                $"Built custom local AI model '{cleanTarget}' from '{cleanBase}' cleanly!"
            );
        }
        catch (Exception ex)
        {
            return new BuildCustomModelResultDto(
                false,
                cleanTarget,
                cleanBase,
                $"{baseUrl}/v1/chat/completions",
                modelfileText,
                $"Could not build Ollama model at {baseUrl}: {ex.Message}"
            );
        }
    }

    public async Task<(bool Succeeded, string Message)> PullBaseModelAsync(
        string modelName,
        string? endpoint = null,
        CancellationToken cancellationToken = default)
    {
        var baseUrl = NormalizeOllamaBaseUrl(endpoint);
        if (string.IsNullOrWhiteSpace(modelName))
        {
            return (false, "Model name is required.");
        }

        try
        {
            var payload = new { model = modelName.Trim(), name = modelName.Trim(), stream = false };
            using var resp = await OllamaHttpClient.PostAsJsonAsync($"{baseUrl}/api/pull", payload, cancellationToken);
            var body = await resp.Content.ReadAsStringAsync(cancellationToken);
            if (!resp.IsSuccessStatusCode)
            {
                return (false, $"Ollama pull returned HTTP {(int)resp.StatusCode}: {body}");
            }

            return (true, $"Successfully pulled '{modelName.Trim()}' into local Ollama at {baseUrl}.");
        }
        catch (Exception ex)
        {
            return (false, $"Failed to pull '{modelName.Trim()}' from {baseUrl}: {ex.Message}");
        }
    }

    public async Task<SftDatasetStatsDto> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var units = await db.ReusableUnits
            .AsNoTracking()
            .Include(u => u.Sessions)
            .Include(u => u.Sections)
            .Where(u => u.PublishStatus == ContentPublishStatus.Published)
            .ToListAsync(cancellationToken);

        var sessionPairs = units.Sum(u => Math.Max(1, u.Sessions.Count)) * 2; // EN + AR session study pairs
        var codePairs = units.SelectMany(u => u.Sections).Count(s => !string.IsNullOrWhiteSpace(s.CodeSnippet)) * 2;
        var qCount = await db.QuestionBankItems
            .AsNoTracking()
            .CountAsync(q => q.PublishStatus == ContentPublishStatus.Published, cancellationToken);
        var quizPairs = qCount * 2; // EN + AR reasoning pairs

        return new SftDatasetStatsDto(
            UnitSessionPairs: sessionPairs,
            QuizSocraticPairs: quizPairs,
            CodeReviewPairs: codePairs,
            TotalTrainingExamples: sessionPairs + quizPairs + codePairs
        );
    }

    public async Task<string> ExportJsonlAsync(string format = "chatml", int maxExamples = 10000, CancellationToken cancellationToken = default)
    {
        var useShareGpt = string.Equals(format, "sharegpt", StringComparison.OrdinalIgnoreCase);
        var sb = new StringBuilder();
        var emitted = 0;

        var units = await db.ReusableUnits
            .AsNoTracking()
            .Include(u => u.Sessions)
            .Include(u => u.Sections)
            .Where(u => u.PublishStatus == ContentPublishStatus.Published)
            .ToListAsync(cancellationToken);

        foreach (var unit in units)
        {
            foreach (var session in unit.Sessions.OrderBy(s => s.DisplayOrder))
            {
                if (emitted >= maxExamples) break;

                var secs = unit.Sections.Where(s => s.SessionId == session.Id).OrderBy(s => s.DisplayOrder).ToList();
                var theory = secs.FirstOrDefault(s => s.Type == "theory") ?? secs.FirstOrDefault();
                var pitfall = secs.FirstOrDefault(s => s.Type == "pitfalls");
                var codeSec = secs.FirstOrDefault(s => !string.IsNullOrWhiteSpace(s.CodeSnippet));

                if (theory != null && !string.IsNullOrWhiteSpace(theory.ContentEn))
                {
                    var answerEn = BuildDocPair(theory.ContentEn, pitfall?.ContentEn);
                    AppendRow(sb, useShareGpt,
                        "You are LearnCS Mentor, a concise Computer Science and Software Engineering AI tutor.",
                        $"Explain '{session.TitleEn}' inside '{unit.TitleEn}' and mention key pitfalls.",
                        answerEn);
                    emitted++;
                }

                if (emitted < maxExamples && theory != null && !string.IsNullOrWhiteSpace(theory.ContentAr))
                {
                    var answerAr = BuildDocPair(theory.ContentAr, pitfall?.ContentAr);
                    AppendRow(sb, useShareGpt,
                        "أنت المساعد الذكي لمنصة LearnCS المتخصص في شرح علوم الحاسوب والبرمجة بدقة ووضوح.",
                        $"اشرح درس '{session.TitleAr}' ضمن وحدة '{unit.TitleAr}' مع أشهر الأخطاء الشائعة.",
                        answerAr);
                    emitted++;
                }

                if (emitted < maxExamples && codeSec != null && !string.IsNullOrWhiteSpace(codeSec.CodeSnippet))
                {
                    var lang = codeSec.CodeLanguage ?? "text";
                    AppendRow(sb, useShareGpt,
                        "You are LearnCS Mentor reviewing CS implementation snippets cleanly.",
                        $"Walk through this {lang} snippet from {session.TitleEn}:\n```{lang}\n{codeSec.CodeSnippet}\n```",
                        string.IsNullOrWhiteSpace(codeSec.ContentEn) ? codeSec.TitleEn : codeSec.ContentEn);
                    emitted++;
                }
            }
        }

        if (emitted < maxExamples)
        {
            var questions = await db.QuestionBankItems
                .AsNoTracking()
                .Include(q => q.Options)
                .Where(q => q.PublishStatus == ContentPublishStatus.Published)
                .ToListAsync(cancellationToken);

            foreach (var q in questions)
            {
                if (emitted >= maxExamples) break;
                var opts = q.Options.OrderBy(o => o.DisplayOrder).ToList();
                var correct = opts.FirstOrDefault(o => o.IsCorrect);
                if (correct == null) continue;

                var optListEn = string.Join("\n", opts.Select(o => $"{o.OptionKey}) {o.TextEn}"));
                AppendRow(sb, useShareGpt,
                    "You are LearnCS Mentor guiding CS learners with clear step-by-step reasoning.",
                    $"Topic: {q.Topic} ({q.Difficulty})\n{q.QuestionEn}\n{optListEn}",
                    $"Correct Answer: **{correct.OptionKey}) {correct.TextEn}**\n\nReasoning: {q.ExplanationEn ?? "Matches the core CS invariant."}");
                emitted++;

                if (emitted >= maxExamples) break;
                var optListAr = string.Join("\n", opts.Select(o => $"{o.OptionKey}) {o.TextAr}"));
                AppendRow(sb, useShareGpt,
                    "أنت المساعد الذكي لمنصة LearnCS تشرح سبب صحة الإجابة وأخطاء البدائل بأسلوب تعليمي واضح.",
                    $"الموضوع: {q.Topic}\n{q.QuestionAr}\n{optListAr}",
                    $"الإجابة الصحيحة: **{correct.OptionKey}) {correct.TextAr}**\n\nالتفسير: {q.ExplanationAr ?? "تطابق القاعدة الأساسية للمفهوم."}");
                emitted++;
            }
        }

        return sb.ToString();
    }

    private static string BuildDocPair(string theory, string? pitfall)
        => string.IsNullOrWhiteSpace(pitfall)
            ? theory.Trim()
            : $"{theory.Trim()}\n\n### Pitfalls\n{pitfall.Trim()}";

    private static void AppendRow(StringBuilder sb, bool shareGpt, string sys, string user, string assistant)
    {
        object row = shareGpt
            ? new
            {
                conversations = new[]
                {
                    new { from = "system", value = sys },
                    new { from = "human", value = user },
                    new { from = "gpt", value = assistant }
                }
            }
            : new
            {
                messages = new[]
                {
                    new { role = "system", content = sys },
                    new { role = "user", content = user },
                    new { role = "assistant", content = assistant }
                }
            };

        sb.AppendLine(JsonSerializer.Serialize(row));
    }

    private static string NormalizeOllamaBaseUrl(string? rawEndpoint)
    {
        if (string.IsNullOrWhiteSpace(rawEndpoint))
            return "http://localhost:11434";

        var trimmed = rawEndpoint.Trim().TrimEnd('/');
        foreach (var suffix in new[] { "/v1/chat/completions", "/api/chat", "/api/generate", "/api/tags" })
        {
            if (trimmed.EndsWith(suffix, StringComparison.OrdinalIgnoreCase))
            {
                trimmed = trimmed[..^suffix.Length];
                break;
            }
        }
        return string.IsNullOrWhiteSpace(trimmed) ? "http://localhost:11434" : trimmed;
    }
}
