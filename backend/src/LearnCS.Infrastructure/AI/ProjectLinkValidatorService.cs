using System.Net;
using System.Net.Http.Headers;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using LearnCS.Application.Common;
using LearnCS.Application.Contracts.AI;
using LearnCS.Application.Contracts.Persistence;
using LearnCS.Application.Features.Projects.DTOs;
using LearnCS.Application.Features.Projects.Services;
using LearnCS.Domain.Learning;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Fetches public repository / web page evidence and uses the configured LLM provider (plus deterministic semantic fallback)
/// to verify whether a learner-submitted URL genuinely matches the target practical project.
/// </summary>
internal sealed class ProjectLinkValidatorService(
    IProjectRepository projectRepository,
    ILlmProvider llmProvider) : IProjectLinkValidatorService
{
    private static readonly HttpClient ProbeHttpClient = CreateProbeClient();

    private static readonly Regex GithubRepoRegex = new(
        @"^https?://(?:www\.)?github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+?)(?:\.git)?(?:/.*)?$",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private static readonly Regex HtmlTitleRegex = new(
        @"<title[^>]*>(.*?)</title>",
        RegexOptions.IgnoreCase | RegexOptions.Singleline | RegexOptions.Compiled);

    private static readonly Regex HtmlMetaDescRegex = new(
        @"<meta[^>]+name\s*=\s*[""']description[""'][^>]+content\s*=\s*[""'](.*?)[""']|<meta[^>]+content\s*=\s*[""'](.*?)[""'][^>]+name\s*=\s*[""']description[""']",
        RegexOptions.IgnoreCase | RegexOptions.Singleline | RegexOptions.Compiled);

    private static readonly Dictionary<string, string[]> DomainSynonymsBySlug = new(StringComparer.OrdinalIgnoreCase)
    {
        ["simple-calculator"] = ["calc", "calculator", "arithmetic", "expression", "precedence", "math", "eval", "parentheses", "shunting"],
        ["todo-list"] = ["todo", "task", "checklist", "kanban", "priority", "manager", "tasks", "crud"],
        ["sorting-visualizer"] = ["sort", "sorting", "visualizer", "bubble", "merge", "quicksort", "insertion", "animation", "algorithm"],
        ["process-scheduler-sim"] = ["scheduler", "scheduling", "fcfs", "sjf", "srtf", "round-robin", "roundrobin", "gantt", "cpu", "os", "process"],
        ["srs-requirements-blueprint"] = ["srs", "requirements", "ieee", "telos", "dfd", "rtm", "traceability", "analysis", "usecase", "decision-table"],
        ["concurrent-kv-cache"] = ["lru", "cache", "ttl", "mutex", "thread", "concurrent", "eviction", "hashmap", "linkedlist", "kv"],
        ["mini-database"] = ["database", "db", "sql", "btree", "b-tree", "wal", "storage", "engine", "parser", "query", "sqlite", "index"],
        ["distributed-url-shortener"] = ["url", "shortener", "tinyurl", "shortlink", "base62", "redis", "ratelimit", "redirect", "shard"],
        ["graph-pathfinder-studio"] = ["graph", "dijkstra", "bfs", "dfs", "astar", "pathfinder", "maze", "shortest", "path", "visualizer"],
        ["regex-expression-ast-evaluator"] = ["parser", "ast", "tokenizer", "lexer", "expression", "regex", "recursive-descent", "interpreter", "compiler"],
        ["http-reverse-proxy-rate-limiter"] = ["proxy", "reverse-proxy", "http", "gateway", "rate-limit", "ratelimiter", "token-bucket", "loadbalancer", "cache"],
        ["sql-ecommerce-analytics-schema"] = ["ecommerce", "schema", "postgres", "postgresql", "sql", "normalization", "3nf", "analytics", "window", "index"],
        ["clean-arch-task-api"] = ["clean-architecture", "cleanarchitecture", "hexagonal", "solid", "repository", "api", "unit-test", "backend", "rest"],
        ["agile-sprint-cpm-planner"] = ["cpm", "critical-path", "pert", "gantt", "agile", "sprint", "scrum", "kanban", "wbs", "planner"]
    };

    private static readonly HashSet<string> StopWords = new(StringComparer.OrdinalIgnoreCase)
    {
        "build", "implement", "create", "design", "mini", "simple", "system", "with", "from", "that", "this",
        "using", "clean", "project", "engine", "manager", "app", "application", "complete", "code", "git",
        "github", "readme", "main", "master", "src", "test", "tests", "docs", "architecture", "and", "the", "for",
        "variables", "control", "flow", "functions", "unit", "testing", "arrays", "state", "management",
        "persistence", "crud", "big", "recursion", "heaps", "queues", "trees", "graphs", "api", "rest", "solid"
    };

    private static HttpClient CreateProbeClient()
    {
        var handler = new HttpClientHandler { AllowAutoRedirect = true, MaxAutomaticRedirections = 3 };
        var client = new HttpClient(handler) { Timeout = TimeSpan.FromSeconds(6) };
        client.DefaultRequestHeaders.UserAgent.ParseAdd("LearnCS-ProjectVerifier/1.0");
        return client;
    }

    public async Task<Result<ProjectLinkValidationResultDto>> ValidateProjectLinkAsync(
        Guid projectId,
        ValidateProjectLinkRequest request,
        CancellationToken cancellationToken = default)
    {
        if (projectId == Guid.Empty)
        {
            return Result<ProjectLinkValidationResultDto>.Failure("Invalid project identifier.", "INVALID_INPUT");
        }

        var project = await projectRepository.FindByIdAsync(projectId, cancellationToken);
        if (project == null || project.Status != ProjectStatus.Published)
        {
            return Result<ProjectLinkValidationResultDto>.Failure("Project not found.", "NOT_FOUND");
        }

        var repoUrl = request.RepositoryUrl?.Trim();
        var liveUrl = request.LiveUrl?.Trim();
        var notes = request.Notes?.Trim() ?? string.Empty;

        var primaryUrl = !string.IsNullOrWhiteSpace(repoUrl) ? repoUrl : liveUrl;
        if (string.IsNullOrWhiteSpace(primaryUrl))
        {
            return Result<ProjectLinkValidationResultDto>.Success(new ProjectLinkValidationResultDto(
                IsValidUrl: false,
                IsReachable: false,
                MatchesTargetProject: false,
                MatchScore: 0,
                Verdict: "invalid_url",
                RepoFullName: null,
                DetectedLanguage: null,
                DetectedDescription: null,
                ExplanationEn: "Please enter a Repository URL or Live Demo URL before running verification.",
                ExplanationAr: "يرجى إدخال رابط مستودع الكود أو المعاينة الحية قبل تشغيل التحقق.",
                UsedLiveAi: false,
                MatchedSignals: [],
                MissingSignals: []
            ));
        }

        if ((!string.IsNullOrWhiteSpace(repoUrl) && !await IsSafePublicHttpUrlAsync(repoUrl, cancellationToken)) ||
            (!string.IsNullOrWhiteSpace(liveUrl) && !await IsSafePublicHttpUrlAsync(liveUrl, cancellationToken)))
        {
            return Result<ProjectLinkValidationResultDto>.Success(new ProjectLinkValidationResultDto(
                IsValidUrl: false,
                IsReachable: false,
                MatchesTargetProject: false,
                MatchScore: 0,
                Verdict: "invalid_url",
                RepoFullName: null,
                DetectedLanguage: null,
                DetectedDescription: null,
                ExplanationEn: "Only public http:// or https:// repository/demo URLs are accepted (local/private network addresses are blocked).",
                ExplanationAr: "يُقبل فقط روابط http/https العامة الصالحة (تُمنع الروابط المحلية أو الخاصة).",
                UsedLiveAi: false,
                MatchedSignals: [],
                MissingSignals: []
            ));
        }

        var evidence = await CollectEvidenceAsync(repoUrl, liveUrl, cancellationToken);

        // If GitHub explicitly responded 404, report clearly right away
        if (evidence.ExplicitNotFound)
        {
            return Result<ProjectLinkValidationResultDto>.Success(new ProjectLinkValidationResultDto(
                IsValidUrl: true,
                IsReachable: false,
                MatchesTargetProject: false,
                MatchScore: 0,
                Verdict: "unreachable",
                RepoFullName: evidence.RepoFullName,
                DetectedLanguage: null,
                DetectedDescription: null,
                ExplanationEn: $"GitHub returned 404 for '{evidence.RepoFullName}'. Verify the repository URL exists and is set to Public.",
                ExplanationAr: $"أرجع GitHub الخطأ 404 للمستودع '{evidence.RepoFullName}'. تأكد من صحة الرابط وأن المستودع عام (Public).",
                UsedLiveAi: false,
                MatchedSignals: [],
                MissingSignals: []
            ));
        }

        // Try live LLM grading first when configured; fall back cleanly to deterministic semantic matcher
        var llmVerdict = await TryEvaluateWithLlmAsync(project, evidence, repoUrl, liveUrl, notes, cancellationToken);
        if (llmVerdict != null)
        {
            return Result<ProjectLinkValidationResultDto>.Success(llmVerdict);
        }

        var semanticResult = EvaluateSemantically(project, evidence, repoUrl, liveUrl, notes);
        return Result<ProjectLinkValidationResultDto>.Success(semanticResult);
    }

    private sealed class RepoEvidence
    {
        public bool IsReachable { get; set; }
        public bool ExplicitNotFound { get; set; }
        public string? RepoFullName { get; set; }
        public string? RepoName { get; set; }
        public string? Description { get; set; }
        public string? Language { get; set; }
        public List<string> Topics { get; set; } = new();
        public List<string> RootFiles { get; set; } = new();
        public string? ReadmeExcerpt { get; set; }
        public string? WebTitle { get; set; }
        public string? WebExcerpt { get; set; }
    }

    private static async Task<RepoEvidence> CollectEvidenceAsync(string? repoUrl, string? liveUrl, CancellationToken ct)
    {
        var ev = new RepoEvidence();

        if (!string.IsNullOrWhiteSpace(repoUrl))
        {
            var match = GithubRepoRegex.Match(repoUrl);
            if (match.Success)
            {
                var owner = match.Groups[1].Value;
                var repo = match.Groups[2].Value;
                ev.RepoFullName = $"{owner}/{repo}";
                ev.RepoName = repo;

                try
                {
                    using var metaReq = new HttpRequestMessage(HttpMethod.Get, $"https://api.github.com/repos/{Uri.EscapeDataString(owner)}/{Uri.EscapeDataString(repo)}");
                    metaReq.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/vnd.github+json"));
                    using var metaResp = await ProbeHttpClient.SendAsync(metaReq, ct);

                    if (metaResp.StatusCode == HttpStatusCode.NotFound)
                    {
                        ev.ExplicitNotFound = true;
                        return ev;
                    }

                    if (metaResp.IsSuccessStatusCode)
                    {
                        ev.IsReachable = true;
                        var json = await metaResp.Content.ReadAsStringAsync(ct);
                        using var doc = JsonDocument.Parse(json);
                        var root = doc.RootElement;
                        ev.Description = root.TryGetProperty("description", out var d) && d.ValueKind == JsonValueKind.String ? d.GetString() : null;
                        ev.Language = root.TryGetProperty("language", out var l) && l.ValueKind == JsonValueKind.String ? l.GetString() : null;
                        if (root.TryGetProperty("topics", out var t) && t.ValueKind == JsonValueKind.Array)
                        {
                            foreach (var item in t.EnumerateArray())
                            {
                                var s = item.GetString();
                                if (!string.IsNullOrWhiteSpace(s)) ev.Topics.Add(s);
                            }
                        }

                        // Fetch README preview (best-effort)
                        await TryFetchGithubReadmeAsync(owner, repo, ev, ct);
                        await TryFetchGithubRootContentsAsync(owner, repo, ev, ct);
                    }
                }
                catch
                {
                    // Network failure or API rate limit; handled gracefully below
                }
            }
            else
            {
                await TryFetchWebSnippetAsync(repoUrl, ev, ct);
            }
        }

        if (!string.IsNullOrWhiteSpace(liveUrl))
        {
            await TryFetchWebSnippetAsync(liveUrl, ev, ct);
        }

        return ev;
    }

    private static async Task TryFetchGithubReadmeAsync(string owner, string repo, RepoEvidence ev, CancellationToken ct)
    {
        try
        {
            using var req = new HttpRequestMessage(HttpMethod.Get, $"https://api.github.com/repos/{Uri.EscapeDataString(owner)}/{Uri.EscapeDataString(repo)}/readme");
            req.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/vnd.github+json"));
            using var resp = await ProbeHttpClient.SendAsync(req, ct);
            if (!resp.IsSuccessStatusCode) return;

            var json = await resp.Content.ReadAsStringAsync(ct);
            using var doc = JsonDocument.Parse(json);
            if (doc.RootElement.TryGetProperty("content", out var contentProp) && contentProp.ValueKind == JsonValueKind.String)
            {
                var b64 = contentProp.GetString()?.Replace("\n", "").Replace("\r", "");
                if (!string.IsNullOrWhiteSpace(b64))
                {
                    var decoded = Encoding.UTF8.GetString(Convert.FromBase64String(b64));
                    ev.ReadmeExcerpt = decoded.Length > 2400 ? decoded[..2400] : decoded;
                }
            }
        }
        catch
        {
            // README might be absent; non-fatal
        }
    }

    private static async Task TryFetchGithubRootContentsAsync(string owner, string repo, RepoEvidence ev, CancellationToken ct)
    {
        try
        {
            using var req = new HttpRequestMessage(HttpMethod.Get, $"https://api.github.com/repos/{Uri.EscapeDataString(owner)}/{Uri.EscapeDataString(repo)}/contents");
            req.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/vnd.github+json"));
            using var resp = await ProbeHttpClient.SendAsync(req, ct);
            if (!resp.IsSuccessStatusCode) return;

            var json = await resp.Content.ReadAsStringAsync(ct);
            using var doc = JsonDocument.Parse(json);
            if (doc.RootElement.ValueKind == JsonValueKind.Array)
            {
                foreach (var entry in doc.RootElement.EnumerateArray().Take(30))
                {
                    if (entry.TryGetProperty("name", out var n) && n.ValueKind == JsonValueKind.String)
                    {
                        var file = n.GetString();
                        if (!string.IsNullOrWhiteSpace(file)) ev.RootFiles.Add(file);
                    }
                }
            }
        }
        catch
        {
            // Non-fatal
        }
    }

    private static async Task TryFetchWebSnippetAsync(string url, RepoEvidence ev, CancellationToken ct)
    {
        try
        {
            using var resp = await ProbeHttpClient.GetAsync(url, ct);
            if (resp.StatusCode == HttpStatusCode.NotFound && string.IsNullOrWhiteSpace(ev.RepoFullName))
            {
                ev.ExplicitNotFound = true;
                return;
            }
            if (!resp.IsSuccessStatusCode) return;

            ev.IsReachable = true;
            var html = await resp.Content.ReadAsStringAsync(ct);
            if (html.Length > 8000) html = html[..8000];

            var titleMatch = HtmlTitleRegex.Match(html);
            if (titleMatch.Success)
            {
                ev.WebTitle = WebUtility.HtmlDecode(Regex.Replace(titleMatch.Groups[1].Value, @"\s+", " ").Trim());
            }

            var descMatch = HtmlMetaDescRegex.Match(html);
            if (descMatch.Success)
            {
                var rawDesc = !string.IsNullOrWhiteSpace(descMatch.Groups[1].Value)
                    ? descMatch.Groups[1].Value
                    : descMatch.Groups[2].Value;
                if (string.IsNullOrWhiteSpace(ev.Description))
                {
                    ev.Description = WebUtility.HtmlDecode(rawDesc.Trim());
                }
            }

            var stripped = Regex.Replace(html, @"<script[\s\S]*?</script>|<style[\s\S]*?</style>|<[^>]+>", " ");
            stripped = WebUtility.HtmlDecode(Regex.Replace(stripped, @"\s+", " ").Trim());
            ev.WebExcerpt = stripped.Length > 1500 ? stripped[..1500] : stripped;
        }
        catch
        {
            // Ignore timeout / TLS / offline
        }
    }

    private async Task<ProjectLinkValidationResultDto?> TryEvaluateWithLlmAsync(
        Project project,
        RepoEvidence ev,
        string? repoUrl,
        string? liveUrl,
        string notes,
        CancellationToken ct)
    {
        if (string.Equals(llmProvider.ProviderName, "GuidedFallback", StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        if (!ev.IsReachable)
        {
            // Without fetched remote evidence, local semantic check handles unreachable gracefully without wasting tokens
            return null;
        }

        var prompt = $$"""
            Compare a student's submitted link evidence against the required LearnCS project blueprint and reply ONLY in valid JSON.

            REQUIRED PROJECT:
            - Slug: {{project.Slug}}
            - Title: {{project.Title}}
            - Difficulty: {{project.Difficulty}}
            - Description: {{project.Description}}
            - Required Skills: {{project.RequiredSkillsJson}}
            - Core Instructions: {{(project.Instructions?.Length > 1000 ? project.Instructions[..1000] : project.Instructions)}}

            SUBMITTED EVIDENCE:
            - Repo URL: {{repoUrl ?? "none"}}
            - Live URL: {{liveUrl ?? "none"}}
            - Repo Full Name: {{ev.RepoFullName ?? "unknown"}}
            - Repo Description: {{ev.Description ?? "none"}}
            - Detected Language: {{ev.Language ?? "unknown"}}
            - Topics: {{string.Join(", ", ev.Topics)}}
            - Root Files: {{string.Join(", ", ev.RootFiles)}}
            - README Excerpt: {{(ev.ReadmeExcerpt?.Length > 1200 ? ev.ReadmeExcerpt[..1200] : ev.ReadmeExcerpt ?? "none")}}
            - Web Title / Snippet: {{ev.WebTitle ?? ""}} | {{(ev.WebExcerpt?.Length > 600 ? ev.WebExcerpt[..600] : ev.WebExcerpt ?? "")}}
            - Student Notes: {{notes}}

            Return STRICT JSON with keys:
            {
              "matchesTargetProject": boolean,
              "matchScore": integer 0..100,
              "verdict": "verified" | "partial" | "mismatch",
              "explanationEn": "short concise 1-2 sentence explanation",
              "explanationAr": "شرح عربي مختصر من جملتين يوضح النتيجة",
              "matchedSignals": ["..."],
              "missingSignals": ["..."]
            }
            """;

        try
        {
            var resp = await llmProvider.CompleteAsync(new LlmCompletionRequest(
                SystemPrompt: "You are a strict Computer Science code reviewer verifying if a repository matches a project assignment. Respond only with JSON.",
                Messages: [new LlmChatMessage(LlmRole.User, prompt)],
                MaxTokens: 450,
                Temperature: 0.2
            ), ct);

            if (!resp.IsSuccess || string.IsNullOrWhiteSpace(resp.Content))
            {
                return null;
            }

            var rawJson = ExtractJsonBlock(resp.Content);
            using var doc = JsonDocument.Parse(rawJson);
            var root = doc.RootElement;

            var matches = root.TryGetProperty("matchesTargetProject", out var mProp) && mProp.ValueKind == JsonValueKind.True;
            var score = root.TryGetProperty("matchScore", out var sProp) && sProp.TryGetInt32(out var sVal)
                ? Math.Clamp(sVal, 0, 100)
                : (matches ? 80 : 15);
            var verdict = root.TryGetProperty("verdict", out var vProp) && vProp.ValueKind == JsonValueKind.String
                ? vProp.GetString() ?? (matches ? "verified" : "mismatch")
                : (matches ? "verified" : "mismatch");

            var expEn = root.TryGetProperty("explanationEn", out var eEn) ? eEn.GetString() ?? "" : "";
            var expAr = root.TryGetProperty("explanationAr", out var eAr) ? eAr.GetString() ?? "" : "";

            var matchedSignals = ReadStringArray(root, "matchedSignals");
            var missingSignals = ReadStringArray(root, "missingSignals");

            return new ProjectLinkValidationResultDto(
                IsValidUrl: true,
                IsReachable: true,
                MatchesTargetProject: matches,
                MatchScore: score,
                Verdict: verdict,
                RepoFullName: ev.RepoFullName,
                DetectedLanguage: ev.Language,
                DetectedDescription: ev.Description,
                ExplanationEn: string.IsNullOrWhiteSpace(expEn)
                    ? (matches ? "AI verified repository alignment with this project." : "Repository content appears unrelated to this project.")
                    : expEn,
                ExplanationAr: string.IsNullOrWhiteSpace(expAr)
                    ? (matches ? "تحقق الذكاء الاصطناعي من مطابقة المستودع للمشروع المطلوب." : "محتوى المستودع يبدو مختلفاً عن متطلبات هذا المشروع.")
                    : expAr,
                UsedLiveAi: true,
                MatchedSignals: matchedSignals,
                MissingSignals: missingSignals
            );
        }
        catch
        {
            return null;
        }
    }

    private static ProjectLinkValidationResultDto EvaluateSemantically(
        Project project,
        RepoEvidence ev,
        string? repoUrl,
        string? liveUrl,
        string notes)
    {
        var coreKeywords = BuildCoreKeywords(project);
        var expectedTokens = BuildExpectedKeywords(project);

        var urlAndRepoHeader = string.Join(" ", new[]
        {
            repoUrl ?? "",
            liveUrl ?? "",
            ev.RepoFullName ?? "",
            ev.Description ?? "",
            string.Join(" ", ev.Topics),
            ev.WebTitle ?? ""
        }).ToLowerInvariant();

        var evidenceCorpus = string.Join(" ", new[]
        {
            urlAndRepoHeader,
            ev.Language ?? "",
            string.Join(" ", ev.RootFiles),
            ev.ReadmeExcerpt ?? "",
            ev.WebExcerpt ?? "",
            notes
        }).ToLowerInvariant();

        var matched = new List<string>();
        var missing = new List<string>();
        var coreMatches = 0;
        var coreHeaderMatches = 0;
        var score = 0;

        foreach (var kw in expectedTokens)
        {
            var inHeader = Regex.IsMatch(urlAndRepoHeader, $@"\b{Regex.Escape(kw)}\b");
            var inBody = inHeader || Regex.IsMatch(evidenceCorpus, $@"\b{Regex.Escape(kw)}\b");
            var isCore = coreKeywords.Contains(kw);

            if (inHeader)
            {
                matched.Add(kw);
                score += isCore ? 26 : 10;
                if (isCore)
                {
                    coreMatches++;
                    coreHeaderMatches++;
                }
            }
            else if (inBody)
            {
                matched.Add(kw);
                score += isCore ? 15 : 5;
                if (isCore) coreMatches++;
            }
            else
            {
                missing.Add(kw);
            }
        }

        // Only award structure bonus if at least one core domain keyword matched
        if (coreMatches > 0)
        {
            if (ev.RootFiles.Any(f => f.StartsWith("README", StringComparison.OrdinalIgnoreCase))) score += 6;
            if (ev.RootFiles.Count >= 3) score += 6;
        }

        // Anti-False-Positive mismatch detection when repo is reachable yet lacks core topic alignment
        string? conflictingSlug = null;
        if (coreHeaderMatches == 0 && ev.IsReachable)
        {
            foreach (var kv in DomainSynonymsBySlug)
            {
                if (string.Equals(kv.Key, project.Slug, StringComparison.OrdinalIgnoreCase)) continue;
                var otherHits = kv.Value.Count(k => Regex.IsMatch(urlAndRepoHeader, $@"\b{Regex.Escape(k)}\b"));
                if (otherHits >= 1 && coreMatches == 0)
                {
                    conflictingSlug = kv.Key;
                    break;
                }
            }
        }

        score = Math.Clamp(score, 0, 100);

        if (!ev.IsReachable)
        {
            var urlMatches = coreHeaderMatches >= 1 || matched.Count >= 2;
            var bounded = urlMatches ? Math.Max(score, 45) : 15;
            return new ProjectLinkValidationResultDto(
                IsValidUrl: true,
                IsReachable: false,
                MatchesTargetProject: urlMatches,
                MatchScore: bounded,
                Verdict: urlMatches ? "partial" : "unreachable",
                RepoFullName: ev.RepoFullName,
                DetectedLanguage: ev.Language,
                DetectedDescription: ev.Description,
                ExplanationEn: urlMatches
                    ? $"Could not fetch live metadata (private repo or offline), yet repository name aligns with '{project.Title}'."
                    : $"Could not inspect live contents (private repo or network unavailable) and URL name shows no keywords matching '{project.Title}'. Make repo public or clarify architecture notes.",
                ExplanationAr: urlMatches
                    ? $"تعذر جلب بيانات المستودع حياً (مستودع خاص أو اتصال مقطوع)، لكن اسم الرابط يتطابق مع '{project.Title}'."
                    : $"تعذر قراءة محتوى الرابط حياً ولا يحمل اسم المستودع مؤشرات واضحة لمشروع '{project.Title}'. اجعل المستودع عاماً أو وضّح تفاصيل البناء في الملاحظات.",
                UsedLiveAi: false,
                MatchedSignals: matched.Take(8).ToList(),
                MissingSignals: missing.Take(5).ToList()
            );
        }

        if (conflictingSlug != null || coreMatches == 0 || score < 25)
        {
            var detectedLabel = ev.RepoFullName ?? ev.WebTitle ?? repoUrl ?? "submitted URL";
            var conflictHintEn = conflictingSlug != null
                ? $" It aligns closer to a '{conflictingSlug}' build instead of '{project.Title}'."
                : "";
            var conflictHintAr = conflictingSlug != null
                ? $" يبدو أقرب لمشروع '{conflictingSlug}' وليس للمشروع المطلوب."
                : "";

            return new ProjectLinkValidationResultDto(
                IsValidUrl: true,
                IsReachable: true,
                MatchesTargetProject: false,
                MatchScore: Math.Min(score, 22),
                Verdict: "mismatch",
                RepoFullName: ev.RepoFullName,
                DetectedLanguage: ev.Language,
                DetectedDescription: ev.Description,
                ExplanationEn: $"Link inspection on '{detectedLabel}' did not find core project signals matching '{project.Title}'.{conflictHintEn} Please submit the repository built specifically for this blueprint.",
                ExplanationAr: $"فحص الرابط '{detectedLabel}' لم يجد مفاهيم جوهرية تطابق متطلبات '{project.Title}'.{conflictHintAr} تأكد من إرسال مستودع المشروع المطلوب مع README واضح.",
                UsedLiveAi: false,
                MatchedSignals: matched.Take(8).ToList(),
                MissingSignals: missing.Take(5).ToList()
            );
        }

        var isVerified = (coreHeaderMatches >= 1 && score >= 45) || coreMatches >= 2;
        return new ProjectLinkValidationResultDto(
            IsValidUrl: true,
            IsReachable: true,
            MatchesTargetProject: true,
            MatchScore: Math.Max(score, isVerified ? 72 : 42),
            Verdict: isVerified ? "verified" : "partial",
            RepoFullName: ev.RepoFullName,
            DetectedLanguage: ev.Language,
            DetectedDescription: ev.Description,
            ExplanationEn: isVerified
                ? $"Verified repository '{ev.RepoFullName ?? project.Title}' matches target core concepts ({string.Join(", ", matched.Take(4))})."
                : $"Partial match detected on '{ev.RepoFullName ?? repoUrl}' ({string.Join(", ", matched.Take(3))}). Expand README coverage of core requirements for higher confidence.",
            ExplanationAr: isVerified
                ? $"تم التحقق من المستودع '{ev.RepoFullName ?? project.Title}' وتطابقت مفاهيمه الأساسية مع المشروع ({string.Join("، ", matched.Take(4))})."
                : $"تطابق جزئي في '{ev.RepoFullName ?? repoUrl}'. يُنصح بتوضيح كافة متطلبات البناء داخل ملف README.",
            UsedLiveAi: false,
            MatchedSignals: matched.Take(8).ToList(),
            MissingSignals: missing.Take(5).ToList()
        );
    }

    private static HashSet<string> BuildCoreKeywords(Project project)
    {
        var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        if (DomainSynonymsBySlug.TryGetValue(project.Slug, out var synonyms))
        {
            foreach (var s in synonyms) set.Add(s.ToLowerInvariant());
        }
        foreach (var token in Tokenize($"{project.Title} {project.Slug}"))
        {
            if (token.Length >= 3 && !StopWords.Contains(token)) set.Add(token);
        }
        return set;
    }

    private static List<string> BuildExpectedKeywords(Project project)
    {
        var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        if (DomainSynonymsBySlug.TryGetValue(project.Slug, out var synonyms))
        {
            foreach (var s in synonyms) set.Add(s.ToLowerInvariant());
        }

        if (!string.IsNullOrWhiteSpace(project.RequiredSkillsJson))
        {
            try
            {
                var skills = JsonSerializer.Deserialize<List<string>>(project.RequiredSkillsJson);
                if (skills != null)
                {
                    foreach (var s in skills)
                    {
                        foreach (var token in Tokenize(s)) set.Add(token);
                    }
                }
            }
            catch
            {
                // Ignore malformed JSON
            }
        }

        foreach (var token in Tokenize($"{project.Title} {project.Slug} {project.Description}"))
        {
            if (token.Length >= 3 && !StopWords.Contains(token)) set.Add(token);
        }

        return set.Take(18).ToList();
    }

    private static IEnumerable<string> Tokenize(string text)
        => Regex.Matches(text.ToLowerInvariant(), @"[a-z0-9]+")
            .Select(m => m.Value)
            .Where(v => v.Length >= 2 && !StopWords.Contains(v));

    private static string ExtractJsonBlock(string raw)
    {
        var start = raw.IndexOf('{');
        var end = raw.LastIndexOf('}');
        if (start >= 0 && end > start)
        {
            return raw[start..(end + 1)];
        }
        return raw;
    }

    private static List<string> ReadStringArray(JsonElement root, string propName)
    {
        var list = new List<string>();
        if (root.TryGetProperty(propName, out var arr) && arr.ValueKind == JsonValueKind.Array)
        {
            foreach (var item in arr.EnumerateArray().Take(8))
            {
                var s = item.GetString();
                if (!string.IsNullOrWhiteSpace(s)) list.Add(s);
            }
        }
        return list;
    }

    private static async Task<bool> IsSafePublicHttpUrlAsync(string rawUrl, CancellationToken ct)
    {
        if (rawUrl.Length > 500) return false;
        if (!Uri.TryCreate(rawUrl, UriKind.Absolute, out var uri)) return false;
        if (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps) return false;
        if (string.IsNullOrWhiteSpace(uri.Host)) return false;
        if (uri.IsLoopback || string.Equals(uri.Host, "localhost", StringComparison.OrdinalIgnoreCase)) return false;

        if (IPAddress.TryParse(uri.Host, out var ip))
        {
            return !IsPrivateOrLoopbackIp(ip);
        }

        try
        {
            var addrs = await Dns.GetHostAddressesAsync(uri.Host, ct);
            if (addrs.Any(IsPrivateOrLoopbackIp)) return false;
        }
        catch
        {
            // DNS might fail in isolated unit/offline tests; allow domain URL syntax while skipping loopback/IP literals
        }

        return true;
    }

    private static bool IsPrivateOrLoopbackIp(IPAddress ip)
    {
        if (IPAddress.IsLoopback(ip)) return true;
        if (ip.AddressFamily == AddressFamily.InterNetworkV6)
        {
            return ip.IsIPv6LinkLocal || ip.IsIPv6SiteLocal || ip.IsIPv6Multicast || ip.IsIPv6UniqueLocal;
        }

        var b = ip.GetAddressBytes();
        return b[0] == 10
            || b[0] == 127
            || b[0] == 0
            || (b[0] == 172 && b[1] >= 16 && b[1] <= 31)
            || (b[0] == 192 && b[1] == 168)
            || (b[0] == 169 && b[1] == 254);
    }
}
