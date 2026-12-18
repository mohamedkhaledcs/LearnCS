using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using LearnCS.Application.Contracts.AI;
using LearnCS.Domain.Curriculum;
using LearnCS.Domain.Learning;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Hybrid BM25 + bilingual transliteration + character 3-gram similarity RAG engine
/// indexing all 80 units, 247 sessions, 815 sections, 2546 questions, and practical projects.
/// </summary>
internal sealed class CurriculumKnowledgeService(AppDbContext db) : ICurriculumKnowledgeService
{
    private static readonly SemaphoreSlim CacheLock = new(1, 1);
    private static KnowledgeCorpus? _corpus;
    private static DateTime _cacheExpiresAtUtc = DateTime.MinValue;

    private static readonly IReadOnlyDictionary<string, string[]> BilingualSynonyms =
        new Dictionary<string, string[]>(StringComparer.OrdinalIgnoreCase)
        {
            ["تعقيد"] = ["complexity", "big-o", "logarithmic", "asymptotic", "time", "space"],
            ["بيج"] = ["big-o", "complexity"],
            ["خوارزمية"] = ["algorithm", "sorting", "search", "dp", "greedy"],
            ["خوارزميات"] = ["algorithms", "complexity", "sorting", "graph", "greedy"],
            ["بحث"] = ["search", "binary", "linear", "monotonic", "midpoint"],
            ["باينري"] = ["binary", "search", "tree", "bst"],
            ["ثنائي"] = ["binary", "bit", "two's complement", "tree"],
            ["شجرة"] = ["tree", "bst", "heap", "trie", "btree"],
            ["تري"] = ["tree", "bst", "trie", "btree"],
            ["أشجار"] = ["trees", "bst", "balancing", "traversal", "heap"],
            ["رسوم"] = ["graph", "bfs", "dfs", "dijkstra", "mst"],
            ["جراف"] = ["graph", "bfs", "dfs", "shortest path", "topological"],
            ["قاعدة"] = ["database", "sql", "btree", "acid", "index", "normalization"],
            ["قواعد"] = ["database", "sql", "acid", "sharding", "normalization"],
            ["سكيول"] = ["sql", "join", "index", "query", "acid"],
            ["فهرس"] = ["index", "btree", "composite", "covering", "hash"],
            ["فهارس"] = ["indexing", "btree", "lookup", "composite"],
            ["معاملة"] = ["transaction", "acid", "isolation", "deadlock", "mvcc"],
            ["نظام"] = ["system", "os", "process", "design", "distributed", "requirements"],
            ["تشغيل"] = ["os", "kernel", "scheduler", "thread", "memory", "virtual"],
            ["قفل"] = ["deadlock", "mutex", "lock", "semaphore", "coffman"],
            ["ديدلوك"] = ["deadlock", "coffman", "banker", "mutex"],
            ["مزامنة"] = ["synchronization", "mutex", "semaphore", "race", "critical"],
            ["ذاكرة"] = ["memory", "virtual", "paging", "heap", "stack", "cache", "tlb"],
            ["كاش"] = ["cache", "redis", "ttl", "lru", "stampede", "penetration"],
            ["شبكة"] = ["network", "tcp", "udp", "http", "dns", "tls", "socket"],
            ["شبكات"] = ["networking", "tcp", "ip", "cidr", "routing", "vlan", "arp"],
            ["توزيع"] = ["distributed", "cap", "sharding", "replication", "outbox", "quorum"],
            ["تصميم"] = ["design", "architecture", "solid", "cap", "load balancer", "consistent"],
            ["معمارية"] = ["architecture", "hexagonal", "clean", "monolith", "microservices"],
            ["اختبار"] = ["testing", "qa", "unit", "mock", "boundary", "pyramid"],
            ["جودة"] = ["qa", "quality", "slo", "ci", "flaky"],
            ["مشروع"] = ["pm", "wbs", "pert", "cpm", "kanban", "risk", "raci", "project"],
            ["إدارة"] = ["management", "wbs", "kanban", "wip", "emv", "charter"],
            ["تجزئة"] = ["hash", "hashing", "collision", "consistent", "bucket"],
            ["مكدس"] = ["stack", "lifo", "call stack"],
            ["ستاك"] = ["stack", "lifo"],
            ["طابور"] = ["queue", "fifo", "bfs", "async"],
            ["كيو"] = ["queue", "fifo", "priority"],
            ["مصفوفة"] = ["array", "arrays", "contiguous", "sliding"],
            ["قائمة"] = ["linked list", "pointer", "node"],
            ["كائنية"] = ["oop", "encapsulation", "polymorphism", "interface", "inheritance"],
            ["وراثة"] = ["inheritance", "polymorphism", "dispatch", "vtable", "composition"],
            ["بوابة"] = ["logic", "truth", "gate", "boolean", "de morgan"],
            ["مؤشرات"] = ["pointers", "two-pointers", "sliding window"],
            ["ديناميكية"] = ["dp", "dynamic programming", "memoization", "tabulation"],
            ["استدعاء"] = ["recursion", "backtracking", "call stack", "base case"],
            ["جيت"] = ["git", "merge", "rebase", "reflog", "bisect"],
            ["جشع"] = ["greedy", "interval", "exchange"]
        };

    public async Task<IReadOnlyList<CurriculumKnowledgeMatch>> SearchAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        int maxResults = 3,
        CancellationToken cancellationToken = default)
    {
        var corpus = await GetOrLoadCorpusAsync(cancellationToken);
        if (corpus.Sessions.Count == 0) return Array.Empty<CurriculumKnowledgeMatch>();

        var tokens = TokenizeAndExpand(query);
        var queryTrigrams = ExtractTrigrams(query);
        var cleanUnitId = unitId?.Trim().ToLowerInvariant();
        var cleanSessionId = sessionId?.Trim().ToLowerInvariant();

        var scored = new List<(IndexedSession Entry, double Score)>(corpus.Sessions.Count);
        foreach (var entry in corpus.Sessions)
        {
            var score = ComputeSessionBm25Score(entry, corpus.DocFreq, corpus.AvgDocLen, corpus.Sessions.Count, tokens, queryTrigrams, cleanUnitId, cleanSessionId);
            if (score > 0.1 || (!string.IsNullOrWhiteSpace(cleanUnitId) && entry.UnitId == cleanUnitId))
            {
                scored.Add((entry, score));
            }
        }

        if (scored.Count == 0) return Array.Empty<CurriculumKnowledgeMatch>();

        return scored
            .OrderByDescending(x => x.Score)
            .Take(Math.Clamp(maxResults, 1, 6))
            .Select(x => x.Entry.ToMatch(x.Score))
            .ToList();
    }

    public async Task<(IReadOnlyList<CurriculumKnowledgeMatch> MatchesA, IReadOnlyList<CurriculumKnowledgeMatch> MatchesB)> SearchComparisonPairAsync(
        string termA,
        string termB,
        CancellationToken cancellationToken = default)
    {
        var aMatches = await SearchAsync(termA, null, null, maxResults: 2, cancellationToken);
        var bMatches = await SearchAsync(termB, null, null, maxResults: 2, cancellationToken);
        return (aMatches, bMatches);
    }

    public async Task<IReadOnlyList<QuestionKnowledgeMatch>> SearchQuestionsAsync(
        string query,
        string? unitId = null,
        int maxResults = 3,
        CancellationToken cancellationToken = default)
    {
        var corpus = await GetOrLoadCorpusAsync(cancellationToken);
        if (corpus.Questions.Count == 0) return Array.Empty<QuestionKnowledgeMatch>();

        var tokens = TokenizeAndExpand(query);
        var cleanUnitId = unitId?.Trim().ToLowerInvariant();

        var scored = new List<(IndexedQuestion Q, double Score)>();
        foreach (var q in corpus.Questions)
        {
            double score = 0;
            if (!string.IsNullOrWhiteSpace(cleanUnitId) && q.UnitIds.Contains(cleanUnitId))
            {
                score += 60;
            }

            foreach (var t in tokens)
            {
                if (q.SearchTopicLower.Contains(t, StringComparison.Ordinal))
                    score += t.Length >= 4 ? 12 : 6;
                else if (q.SearchBodyLower.Contains(t, StringComparison.Ordinal))
                    score += t.Length >= 4 ? 5 : 2;
            }

            if (score > 0 || (!string.IsNullOrWhiteSpace(cleanUnitId) && q.UnitIds.Contains(cleanUnitId)))
            {
                scored.Add((q, score));
            }
        }

        if (scored.Count == 0 && corpus.Questions.Count > 0)
        {
            return corpus.Questions
                .Take(Math.Clamp(maxResults, 1, 5))
                .Select(q => q.ToMatch(1))
                .ToList();
        }

        return scored
            .OrderByDescending(x => x.Score)
            .Take(Math.Clamp(maxResults, 1, 5))
            .Select(x => x.Q.ToMatch(x.Score))
            .ToList();
    }

    public async Task<IReadOnlyList<ProjectKnowledgeMatch>> SearchProjectsAsync(
        string query,
        int maxResults = 3,
        CancellationToken cancellationToken = default)
    {
        var corpus = await GetOrLoadCorpusAsync(cancellationToken);
        if (corpus.Projects.Count == 0) return Array.Empty<ProjectKnowledgeMatch>();

        var tokens = TokenizeAndExpand(query);
        var scored = new List<(IndexedProject P, double Score)>();
        foreach (var p in corpus.Projects)
        {
            double score = 0;
            foreach (var t in tokens)
            {
                if (p.SearchTextLower.Contains(t, StringComparison.Ordinal))
                {
                    score += t.Length >= 4 ? 10 : 4;
                }
            }
            if (score > 0 || tokens.Count == 0)
            {
                scored.Add((p, score + 1));
            }
        }

        return scored
            .OrderByDescending(x => x.Score)
            .Take(Math.Clamp(maxResults, 1, 5))
            .Select(x => new ProjectKnowledgeMatch(x.P.Id, x.P.Slug, x.P.Title, x.P.Difficulty, x.P.EstimatedHours, x.P.Description, x.Score))
            .ToList();
    }

    public async Task<string> BuildGroundedContextAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        CancellationToken cancellationToken = default)
    {
        var sessions = await SearchAsync(query, unitId, sessionId, maxResults: 3, cancellationToken);
        var questions = await SearchQuestionsAsync(query, unitId, maxResults: 2, cancellationToken);
        var projects = await SearchProjectsAsync(query, maxResults: 1, cancellationToken);

        if (sessions.Count == 0 && questions.Count == 0 && projects.Count == 0)
        {
            return string.Empty;
        }

        var sb = new StringBuilder();
        if (sessions.Count > 0)
        {
            sb.AppendLine("[CURRICULUM_KNOWLEDGE_BASE]");
            foreach (var m in sessions)
            {
                sb.Append($"- Unit: {m.UnitTitleEn} ({m.UnitTitleAr}) [/roadmap/unit/{m.UnitId}]");
                if (!string.IsNullOrWhiteSpace(m.SessionTitleEn))
                {
                    sb.Append($" | Session: {m.SessionTitleEn}");
                }
                sb.AppendLine();

                if (!string.IsNullOrWhiteSpace(m.ExcerptEn))
                    sb.AppendLine($"  Theory (EN): {TruncateClean(m.ExcerptEn, 320)}");
                if (!string.IsNullOrWhiteSpace(m.ExcerptAr))
                    sb.AppendLine($"  الملخص (AR): {TruncateClean(m.ExcerptAr, 280)}");
                if (!string.IsNullOrWhiteSpace(m.PitfallEn))
                    sb.AppendLine($"  Pitfall: {TruncateClean(m.PitfallEn, 180)}");
            }
        }

        if (questions.Count > 0)
        {
            sb.AppendLine("[RELEVANT_QBANK_EXAMPLES]");
            foreach (var q in questions)
            {
                sb.AppendLine($"- [{q.Difficulty}] {q.Topic}: {TruncateClean(q.QuestionEn, 160)}");
            }
        }

        if (projects.Count > 0)
        {
            sb.AppendLine("[RELATED_HANDSON_PROJECTS]");
            foreach (var p in projects)
            {
                sb.AppendLine($"- {p.Title} ({p.Difficulty}, {p.EstimatedHours}h) [/projects]");
            }
        }

        return sb.ToString().Trim();
    }

    private async Task<KnowledgeCorpus> GetOrLoadCorpusAsync(CancellationToken cancellationToken)
    {
        if (_corpus != null && DateTime.UtcNow < _cacheExpiresAtUtc)
        {
            return _corpus;
        }

        await CacheLock.WaitAsync(cancellationToken);
        try
        {
            if (_corpus != null && DateTime.UtcNow < _cacheExpiresAtUtc)
            {
                return _corpus;
            }

            var units = await db.ReusableUnits
                .AsNoTracking()
                .Include(u => u.Sessions)
                .Include(u => u.Sections)
                .ToListAsync(cancellationToken);

            var qItems = await db.QuestionBankItems
                .AsNoTracking()
                .Include(q => q.Options)
                .Include(q => q.UnitMappings)
                .Where(q => q.PublishStatus == ContentPublishStatus.Published)
                .ToListAsync(cancellationToken);

            var projects = await db.Projects
                .AsNoTracking()
                .Where(p => p.Status == ProjectStatus.Published)
                .ToListAsync(cancellationToken);

            var sessionsList = new List<IndexedSession>();
            foreach (var unit in units)
            {
                var modules = ParseJsonArray(unit.InteractiveModuleIdsJson);
                var tags = ParseJsonArray(unit.TagsJson);
                var unitKeywords = $"{unit.Id} {unit.TitleEn} {unit.TitleAr} {unit.DescriptionEn} {unit.DescriptionAr} {string.Join(' ', tags)}".ToLowerInvariant();

                if (unit.Sessions.Count == 0)
                {
                    var unitSections = unit.Sections.OrderBy(s => s.DisplayOrder).ToList();
                    sessionsList.Add(BuildSessionEntry(unit, null, unitSections, modules, unitKeywords));
                    continue;
                }

                foreach (var session in unit.Sessions.OrderBy(s => s.DisplayOrder))
                {
                    var sessionSections = unit.Sections
                        .Where(sec => string.Equals(sec.SessionId, session.Id, StringComparison.OrdinalIgnoreCase))
                        .OrderBy(sec => sec.DisplayOrder)
                        .ToList();

                    sessionsList.Add(BuildSessionEntry(unit, session, sessionSections, modules, unitKeywords));
                }
            }

            // Compute BM25 document frequencies across all indexed sessions
            var df = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
            double totalTokens = 0;
            foreach (var s in sessionsList)
            {
                totalTokens += s.TermFreqs.Values.Sum();
                foreach (var term in s.TermFreqs.Keys)
                {
                    df[term] = df.TryGetValue(term, out var c) ? c + 1 : 1;
                }
            }
            var avgLen = sessionsList.Count > 0 ? Math.Max(10.0, totalTokens / sessionsList.Count) : 50.0;

            var questionList = qItems.Select(q =>
            {
                var opts = q.Options.OrderBy(o => o.DisplayOrder).ToList();
                var normalizedOpts = opts
                    .Select((o, idx) => new QuestionOptionKnowledge(
                        OptionKey: ((char)('A' + Math.Min(idx, 25))).ToString(),
                        TextEn: o.TextEn,
                        TextAr: o.TextAr))
                    .ToList();
                var correctIdx = opts.FindIndex(o => o.IsCorrect);
                var correctLetter = correctIdx >= 0 ? ((char)('A' + Math.Min(correctIdx, 25))).ToString() : "A";
                var unitIds = q.UnitMappings.Select(m => m.UnitId.ToLowerInvariant()).ToHashSet(StringComparer.OrdinalIgnoreCase);
                return new IndexedQuestion(
                    QuestionId: q.Id,
                    Domain: q.Domain,
                    Topic: q.Topic,
                    Subtopic: q.Subtopic,
                    Difficulty: q.Difficulty,
                    QuestionEn: q.QuestionEn,
                    QuestionAr: q.QuestionAr,
                    Options: normalizedOpts,
                    CorrectKey: correctLetter,
                    ExplanationEn: q.ExplanationEn,
                    ExplanationAr: q.ExplanationAr,
                    CodeSnippet: q.CodeSnippet,
                    CodeLanguage: q.CodeLanguage,
                    UnitIds: unitIds,
                    SearchTopicLower: $"{q.Domain} {q.Topic} {q.Subtopic}".ToLowerInvariant(),
                    SearchBodyLower: $"{q.QuestionEn} {q.QuestionAr} {q.ExplanationEn} {q.ExplanationAr} {q.TagsJson}".ToLowerInvariant()
                );
            }).ToList();

            var projectList = projects.Select(p => new IndexedProject(
                Id: p.Id,
                Slug: p.Slug,
                Title: p.Title,
                Difficulty: p.Difficulty.ToString(),
                EstimatedHours: p.EstimatedHours,
                Description: p.Description ?? string.Empty,
                SearchTextLower: $"{p.Title} {p.Slug} {p.Description} {p.RequiredSkillsJson} {p.Instructions}".ToLowerInvariant()
            )).ToList();

            _corpus = new KnowledgeCorpus(sessionsList, df, avgLen, questionList, projectList);
            _cacheExpiresAtUtc = DateTime.UtcNow.AddMinutes(5);
            return _corpus;
        }
        finally
        {
            CacheLock.Release();
        }
    }

    private static IndexedSession BuildSessionEntry(
        ReusableUnit unit,
        UnitSession? session,
        IReadOnlyList<UnitSection> sections,
        IReadOnlyList<string> interactiveModules,
        string unitKeywords)
    {
        var theories = sections.Where(s => s.Type == "theory").ToList();
        var primaryTheory = theories.FirstOrDefault() ?? sections.FirstOrDefault();
        var deepTheory = theories.Count > 1 ? theories.Last() : null;
        var pitfall = sections.FirstOrDefault(s => s.Type == "pitfalls");
        var summary = sections.FirstOrDefault(s => s.Type == "summary");
        var codeSec = sections.FirstOrDefault(s => !string.IsNullOrWhiteSpace(s.CodeSnippet));

        var titleText = session != null
            ? $"{unit.TitleEn} {unit.TitleAr} {session.TitleEn} {session.TitleAr}"
            : $"{unit.TitleEn} {unit.TitleAr}";

        var bodyBuilder = new StringBuilder();
        bodyBuilder.Append(' ').Append(titleText).Append(' ').Append(unitKeywords);
        if (session != null)
        {
            bodyBuilder.Append(' ').Append(session.DescriptionEn).Append(' ').Append(session.DescriptionAr);
        }
        foreach (var sec in sections)
        {
            bodyBuilder.Append(' ').Append(sec.TitleEn).Append(' ').Append(sec.TitleAr)
                .Append(' ').Append(sec.ContentEn)
                .Append(' ').Append(sec.ContentAr);
        }

        var rawBody = bodyBuilder.ToString().ToLowerInvariant();
        var termFreqs = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        foreach (var w in Regex.Split(rawBody, @"[\s\p{P}\p{S}]+"))
        {
            if (w.Length < 2) continue;
            termFreqs[w] = termFreqs.TryGetValue(w, out var c) ? c + 1 : 1;
        }

        var excerptEn = MergeExcerpts(primaryTheory?.ContentEn, deepTheory?.ContentEn, unit.DescriptionEn);
        var excerptAr = MergeExcerpts(primaryTheory?.ContentAr, deepTheory?.ContentAr, unit.DescriptionAr);

        return new IndexedSession(
            UnitId: unit.Id,
            UnitTitleEn: unit.TitleEn,
            UnitTitleAr: unit.TitleAr,
            SessionId: session?.Id,
            SessionTitleEn: session?.TitleEn,
            SessionTitleAr: session?.TitleAr,
            Difficulty: unit.Difficulty,
            ExcerptEn: excerptEn,
            ExcerptAr: excerptAr,
            PitfallEn: pitfall != null ? StripMarkdownForExcerpt(pitfall.ContentEn, 360) : null,
            PitfallAr: pitfall != null ? StripMarkdownForExcerpt(pitfall.ContentAr, 360) : null,
            SummaryEn: summary != null ? StripMarkdownForExcerpt(summary.ContentEn, 360) : null,
            SummaryAr: summary != null ? StripMarkdownForExcerpt(summary.ContentAr, 360) : null,
            CodeSnippet: codeSec?.CodeSnippet,
            CodeLanguage: codeSec?.CodeLanguage,
            InteractiveModules: interactiveModules,
            SearchTitleLower: titleText.ToLowerInvariant(),
            TitleTrigrams: ExtractTrigrams(titleText),
            TermFreqs: termFreqs,
            DocLength: Math.Max(1, termFreqs.Values.Sum())
        );
    }

    private static string MergeExcerpts(string? main, string? deep, string fallback)
    {
        var first = StripMarkdownForExcerpt(main, 380);
        var extra = StripMarkdownForExcerpt(deep, 260);
        if (!string.IsNullOrWhiteSpace(first) && !string.IsNullOrWhiteSpace(extra) && extra != first)
            return $"{first}\n\n{extra}";
        return !string.IsNullOrWhiteSpace(first) ? first : TruncateClean(fallback, 400);
    }

    private static double ComputeSessionBm25Score(
        IndexedSession doc,
        IReadOnlyDictionary<string, int> df,
        double avgDocLen,
        int totalDocs,
        IReadOnlyList<string> tokens,
        HashSet<string> queryTrigrams,
        string? cleanUnitId,
        string? cleanSessionId)
    {
        double score = 0;

        if (!string.IsNullOrWhiteSpace(cleanSessionId) && string.Equals(doc.SessionId, cleanSessionId, StringComparison.OrdinalIgnoreCase))
            score += 200;
        else if (!string.IsNullOrWhiteSpace(cleanUnitId) && string.Equals(doc.UnitId, cleanUnitId, StringComparison.OrdinalIgnoreCase))
            score += 100;

        const double k1 = 1.5;
        const double b = 0.75;

        foreach (var token in tokens)
        {
            if (doc.SearchTitleLower.Contains(token, StringComparison.Ordinal))
            {
                score += token.Length >= 4 ? 14.0 : 6.0;
            }

            if (doc.TermFreqs.TryGetValue(token, out var tf) && tf > 0)
            {
                var docFreq = df.TryGetValue(token, out var cnt) ? cnt : 1;
                var idf = Math.Log(1.0 + (totalDocs - docFreq + 0.5) / (docFreq + 0.5));
                var norm = tf * (k1 + 1.0) / (tf + k1 * (1.0 - b + b * (doc.DocLength / avgDocLen)));
                score += idf * norm;
            }
        }

        // Character 3-gram similarity bonus for typos & cross-spelling
        if (queryTrigrams.Count > 0 && doc.TitleTrigrams.Count > 0)
        {
            var intersect = queryTrigrams.Count(tg => doc.TitleTrigrams.Contains(tg));
            var jaccard = (double)intersect / Math.Max(1, queryTrigrams.Count + doc.TitleTrigrams.Count - intersect);
            if (jaccard > 0.08)
            {
                score += jaccard * 35.0;
            }
        }

        return score;
    }

    private static List<string> TokenizeAndExpand(string? query)
    {
        if (string.IsNullOrWhiteSpace(query)) return new List<string>();

        var rawTokens = Regex.Split(query.ToLowerInvariant(), @"[\s\p{P}\p{S}]+")
            .Where(t => t.Length >= 2)
            .Distinct()
            .ToList();

        var expanded = new HashSet<string>(rawTokens, StringComparer.OrdinalIgnoreCase);
        foreach (var tok in rawTokens)
        {
            if (BilingualSynonyms.TryGetValue(tok, out var synonyms))
            {
                foreach (var syn in synonyms) expanded.Add(syn.ToLowerInvariant());
            }
            // Also strip Arabic definite prefix "ال" automatically for root matching
            if (tok.StartsWith("ال", StringComparison.Ordinal) && tok.Length >= 4)
            {
                var noAl = tok[2..];
                expanded.Add(noAl);
                if (BilingualSynonyms.TryGetValue(noAl, out var synNoAl))
                {
                    foreach (var s in synNoAl) expanded.Add(s.ToLowerInvariant());
                }
            }
        }

        return expanded.ToList();
    }

    private static HashSet<string> ExtractTrigrams(string? text)
    {
        var set = new HashSet<string>(StringComparer.Ordinal);
        if (string.IsNullOrWhiteSpace(text)) return set;
        var clean = Regex.Replace(text.ToLowerInvariant(), @"[^\p{L}\p{N}]+", "");
        if (clean.Length < 3) return set;
        for (int i = 0; i <= clean.Length - 3; i++)
        {
            set.Add(clean.Substring(i, 3));
        }
        return set;
    }

    private static IReadOnlyList<string> ParseJsonArray(string? json)
    {
        if (string.IsNullOrWhiteSpace(json)) return Array.Empty<string>();
        try
        {
            return JsonSerializer.Deserialize<List<string>>(json) ?? new List<string>();
        }
        catch
        {
            return Array.Empty<string>();
        }
    }

    private static string StripMarkdownForExcerpt(string? raw, int maxLen = 420)
    {
        if (string.IsNullOrWhiteSpace(raw)) return string.Empty;
        var cleaned = raw.Replace("\r\n", "\n");
        cleaned = Regex.Replace(cleaned, @"```[\s\S]*?```", " ");
        cleaned = Regex.Replace(cleaned, @"^#{1,6}\s+", "", RegexOptions.Multiline);
        cleaned = cleaned.Replace("**", "").Replace("`", "");
        cleaned = Regex.Replace(cleaned, @"\n{2,}", " | ");
        cleaned = Regex.Replace(cleaned, @"\s+", " ").Trim();
        return TruncateClean(cleaned, maxLen);
    }

    private static string TruncateClean(string text, int maxLen)
    {
        if (string.IsNullOrWhiteSpace(text)) return string.Empty;
        var trimmed = text.Trim();
        if (trimmed.Length <= maxLen) return trimmed;
        var cut = trimmed.LastIndexOf(' ', maxLen - 3);
        if (cut < maxLen / 2) cut = maxLen - 3;
        return trimmed[..cut].TrimEnd() + "...";
    }

    private sealed record IndexedSession(
        string UnitId,
        string UnitTitleEn,
        string UnitTitleAr,
        string? SessionId,
        string? SessionTitleEn,
        string? SessionTitleAr,
        string Difficulty,
        string ExcerptEn,
        string ExcerptAr,
        string? PitfallEn,
        string? PitfallAr,
        string? SummaryEn,
        string? SummaryAr,
        string? CodeSnippet,
        string? CodeLanguage,
        IReadOnlyList<string> InteractiveModules,
        string SearchTitleLower,
        HashSet<string> TitleTrigrams,
        Dictionary<string, int> TermFreqs,
        int DocLength
    )
    {
        public CurriculumKnowledgeMatch ToMatch(double score) => new(
            UnitId, UnitTitleEn, UnitTitleAr, SessionId, SessionTitleEn, SessionTitleAr,
            Difficulty, ExcerptEn, ExcerptAr, PitfallEn, PitfallAr, SummaryEn, SummaryAr,
            CodeSnippet, CodeLanguage, InteractiveModules, score
        );
    }

    private sealed record IndexedQuestion(
        string QuestionId,
        string Domain,
        string Topic,
        string Subtopic,
        string Difficulty,
        string QuestionEn,
        string QuestionAr,
        IReadOnlyList<QuestionOptionKnowledge> Options,
        string CorrectKey,
        string? ExplanationEn,
        string? ExplanationAr,
        string? CodeSnippet,
        string? CodeLanguage,
        HashSet<string> UnitIds,
        string SearchTopicLower,
        string SearchBodyLower
    )
    {
        public QuestionKnowledgeMatch ToMatch(double score) => new(
            QuestionId, Domain, Topic, Subtopic, Difficulty, QuestionEn, QuestionAr,
            Options, CorrectKey, ExplanationEn, ExplanationAr, CodeSnippet, CodeLanguage,
            UnitIds.FirstOrDefault(), score
        );
    }

    private sealed record IndexedProject(
        Guid Id,
        string Slug,
        string Title,
        string Difficulty,
        int EstimatedHours,
        string Description,
        string SearchTextLower
    );

    private sealed record KnowledgeCorpus(
        List<IndexedSession> Sessions,
        Dictionary<string, int> DocFreq,
        double AvgDocLen,
        List<IndexedQuestion> Questions,
        List<IndexedProject> Projects
    );
}
