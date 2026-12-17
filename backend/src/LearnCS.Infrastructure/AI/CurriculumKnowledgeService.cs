using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using LearnCS.Application.Contracts.AI;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Bilingual CS curriculum search and RAG grounding service over LearnCS's 80 units, 247 sessions, and 815 sections.
/// </summary>
internal sealed class CurriculumKnowledgeService(AppDbContext db) : ICurriculumKnowledgeService
{
    private static readonly SemaphoreSlim CacheLock = new(1, 1);
    private static List<IndexedSessionKnowledge>? _cachedEntries;
    private static DateTime _cacheExpiresAtUtc = DateTime.MinValue;

    private static readonly IReadOnlyDictionary<string, string[]> BilingualSynonyms =
        new Dictionary<string, string[]>(StringComparer.OrdinalIgnoreCase)
        {
            ["تعقيد"] = ["complexity", "big-o", "logarithmic", "asymptotic"],
            ["خوارزمية"] = ["algorithm", "sorting", "search", "dp"],
            ["خوارزميات"] = ["algorithms", "complexity", "sorting", "graph"],
            ["بحث"] = ["search", "binary", "linear", "monotonic"],
            ["ثنائي"] = ["binary", "bit", "two's complement"],
            ["شجرة"] = ["tree", "bst", "heap", "trie"],
            ["أشجار"] = ["trees", "bst", "balancing", "traversal"],
            ["رسوم"] = ["graph", "bfs", "dfs", "dijkstra"],
            ["جراف"] = ["graph", "bfs", "dfs", "shortest path"],
            ["قاعدة"] = ["database", "sql", "btree", "acid", "index"],
            ["فهرس"] = ["index", "btree", "composite", "covering"],
            ["فهارس"] = ["indexing", "btree", "lookup"],
            ["معاملة"] = ["transaction", "acid", "isolation", "deadlock"],
            ["نظام"] = ["system", "os", "process", "design", "distributed"],
            ["تشغيل"] = ["os", "kernel", "scheduler", "thread", "memory"],
            ["قفل"] = ["deadlock", "mutex", "lock", "semaphore"],
            ["ذاكرة"] = ["memory", "virtual", "paging", "heap", "stack", "cache"],
            ["كاش"] = ["cache", "redis", "ttl", "lru", "stampede"],
            ["شبكة"] = ["network", "tcp", "udp", "http", "dns", "tls"],
            ["شبكات"] = ["networking", "tcp", "ip", "cidr", "routing"],
            ["توزيع"] = ["distributed", "cap", "sharding", "replication", "outbox"],
            ["تصميم"] = ["design", "architecture", "solid", "cap", "load balancer"],
            ["معمارية"] = ["architecture", "hexagonal", "clean", "monolith"],
            ["اختبار"] = ["testing", "qa", "unit", "mock", "boundary", "pyramid"],
            ["جودة"] = ["qa", "quality", "slo", "ci"],
            ["مشروع"] = ["pm", "wbs", "pert", "cpm", "kanban", "risk", "raci"],
            ["إدارة"] = ["management", "wbs", "kanban", "wip", "emv", "charter"],
            ["تجزئة"] = ["hash", "hashing", "collision", "consistent"],
            ["مكدس"] = ["stack", "lifo"],
            ["طابور"] = ["queue", "fifo", "bfs"],
            ["كائنية"] = ["oop", "encapsulation", "polymorphism", "interface"],
            ["وراثة"] = ["inheritance", "polymorphism", "dispatch", "vtable"],
            ["بوابة"] = ["logic", "truth", "gate", "boolean"],
            ["مؤشرات"] = ["pointers", "two-pointers", "sliding window"],
            ["ديناميكية"] = ["dp", "dynamic programming", "memoization"],
            ["استدعاء"] = ["recursion", "backtracking", "call stack"],
            ["جيت"] = ["git", "merge", "rebase", "reflog", "bisect"]
        };

    public async Task<IReadOnlyList<CurriculumKnowledgeMatch>> SearchAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        int maxResults = 3,
        CancellationToken cancellationToken = default)
    {
        var entries = await GetOrLoadIndexAsync(cancellationToken);
        if (entries.Count == 0) return Array.Empty<CurriculumKnowledgeMatch>();

        var tokens = TokenizeAndExpand(query);
        var cleanUnitId = unitId?.Trim().ToLowerInvariant();
        var cleanSessionId = sessionId?.Trim().ToLowerInvariant();

        var scored = new List<(IndexedSessionKnowledge Entry, double Score)>(entries.Count);
        foreach (var entry in entries)
        {
            var score = ScoreEntry(entry, tokens, cleanUnitId, cleanSessionId);
            if (score > 0 || !string.IsNullOrWhiteSpace(cleanUnitId) && entry.UnitId == cleanUnitId)
            {
                scored.Add((entry, score));
            }
        }

        if (scored.Count == 0)
        {
            return Array.Empty<CurriculumKnowledgeMatch>();
        }

        return scored
            .OrderByDescending(x => x.Score)
            .Take(Math.Clamp(maxResults, 1, 5))
            .Select(x => x.Entry.ToMatch(x.Score))
            .ToList();
    }

    public async Task<string> BuildGroundedContextAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        CancellationToken cancellationToken = default)
    {
        var matches = await SearchAsync(query, unitId, sessionId, maxResults: 3, cancellationToken);
        if (matches.Count == 0) return string.Empty;

        var sb = new StringBuilder();
        sb.AppendLine("[CURRICULUM_KNOWLEDGE_BASE]");
        foreach (var m in matches)
        {
            sb.Append($"- Unit: {m.UnitTitleEn} ({m.UnitTitleAr}) [/roadmap/unit/{m.UnitId}]");
            if (!string.IsNullOrWhiteSpace(m.SessionTitleEn))
            {
                sb.Append($" | Session: {m.SessionTitleEn}");
            }
            sb.AppendLine();

            if (!string.IsNullOrWhiteSpace(m.ExcerptEn))
            {
                sb.AppendLine($"  Theory Summary (EN): {TruncateClean(m.ExcerptEn, 320)}");
            }
            if (!string.IsNullOrWhiteSpace(m.ExcerptAr))
            {
                sb.AppendLine($"  ملخص المفهوم (AR): {TruncateClean(m.ExcerptAr, 300)}");
            }
            if (!string.IsNullOrWhiteSpace(m.PitfallEn))
            {
                sb.AppendLine($"  Key Pitfall: {TruncateClean(m.PitfallEn, 200)}");
            }
        }

        return sb.ToString().Trim();
    }

    private async Task<List<IndexedSessionKnowledge>> GetOrLoadIndexAsync(CancellationToken cancellationToken)
    {
        if (_cachedEntries != null && DateTime.UtcNow < _cacheExpiresAtUtc)
        {
            return _cachedEntries;
        }

        await CacheLock.WaitAsync(cancellationToken);
        try
        {
            if (_cachedEntries != null && DateTime.UtcNow < _cacheExpiresAtUtc)
            {
                return _cachedEntries;
            }

            var units = await db.ReusableUnits
                .AsNoTracking()
                .Include(u => u.Sessions)
                .Include(u => u.Sections)
                .ToListAsync(cancellationToken);

            var index = new List<IndexedSessionKnowledge>();
            foreach (var unit in units)
            {
                var modules = ParseJsonArray(unit.InteractiveModuleIdsJson);
                var tags = ParseJsonArray(unit.TagsJson);
                var unitKeywords = $"{unit.Id} {unit.TitleEn} {unit.TitleAr} {unit.DescriptionEn} {unit.DescriptionAr} {string.Join(' ', tags)}".ToLowerInvariant();

                if (unit.Sessions.Count == 0)
                {
                    var unitSections = unit.Sections.OrderBy(s => s.DisplayOrder).ToList();
                    index.Add(BuildEntry(unit, null, unitSections, modules, unitKeywords));
                    continue;
                }

                foreach (var session in unit.Sessions.OrderBy(s => s.DisplayOrder))
                {
                    var sessionSections = unit.Sections
                        .Where(sec => string.Equals(sec.SessionId, session.Id, StringComparison.OrdinalIgnoreCase))
                        .OrderBy(sec => sec.DisplayOrder)
                        .ToList();

                    index.Add(BuildEntry(unit, session, sessionSections, modules, unitKeywords));
                }
            }

            _cachedEntries = index;
            _cacheExpiresAtUtc = DateTime.UtcNow.AddMinutes(5);
            return index;
        }
        finally
        {
            CacheLock.Release();
        }
    }

    private static IndexedSessionKnowledge BuildEntry(
        Domain.Curriculum.ReusableUnit unit,
        Domain.Curriculum.UnitSession? session,
        IReadOnlyList<Domain.Curriculum.UnitSection> sections,
        IReadOnlyList<string> interactiveModules,
        string unitKeywords)
    {
        var theory = sections.FirstOrDefault(s => s.Type == "theory") ?? sections.FirstOrDefault();
        var pitfall = sections.FirstOrDefault(s => s.Type == "pitfalls");
        var summary = sections.FirstOrDefault(s => s.Type == "summary");
        var codeSec = sections.FirstOrDefault(s => !string.IsNullOrWhiteSpace(s.CodeSnippet));

        var titleText = session != null
            ? $"{unit.TitleEn} {unit.TitleAr} {session.TitleEn} {session.TitleAr}"
            : $"{unit.TitleEn} {unit.TitleAr}";

        var bodyText = new StringBuilder();
        bodyText.Append(' ').Append(unitKeywords);
        if (session != null)
        {
            bodyText.Append(' ').Append(session.TitleEn).Append(' ').Append(session.TitleAr)
                .Append(' ').Append(session.DescriptionEn).Append(' ').Append(session.DescriptionAr);
        }
        foreach (var sec in sections)
        {
            bodyText.Append(' ').Append(sec.TitleEn).Append(' ').Append(sec.TitleAr)
                .Append(' ').Append(TruncateClean(sec.ContentEn, 400))
                .Append(' ').Append(TruncateClean(sec.ContentAr, 400));
        }

        var excerptEn = !string.IsNullOrWhiteSpace(theory?.ContentEn)
            ? theory!.ContentEn
            : summary?.ContentEn ?? unit.DescriptionEn;
        var excerptAr = !string.IsNullOrWhiteSpace(theory?.ContentAr)
            ? theory!.ContentAr
            : summary?.ContentAr ?? unit.DescriptionAr;

        return new IndexedSessionKnowledge(
            UnitId: unit.Id,
            UnitTitleEn: unit.TitleEn,
            UnitTitleAr: unit.TitleAr,
            SessionId: session?.Id,
            SessionTitleEn: session?.TitleEn,
            SessionTitleAr: session?.TitleAr,
            Difficulty: unit.Difficulty,
            ExcerptEn: StripMarkdownForExcerpt(excerptEn),
            ExcerptAr: StripMarkdownForExcerpt(excerptAr),
            PitfallEn: pitfall != null ? StripMarkdownForExcerpt(pitfall.ContentEn) : null,
            PitfallAr: pitfall != null ? StripMarkdownForExcerpt(pitfall.ContentAr) : null,
            CodeSnippet: codeSec?.CodeSnippet,
            CodeLanguage: codeSec?.CodeLanguage,
            InteractiveModules: interactiveModules,
            SearchTitleLower: titleText.ToLowerInvariant(),
            SearchBodyLower: bodyText.ToString().ToLowerInvariant()
        );
    }

    private static double ScoreEntry(
        IndexedSessionKnowledge entry,
        IReadOnlyList<string> tokens,
        string? cleanUnitId,
        string? cleanSessionId)
    {
        double score = 0;

        if (!string.IsNullOrWhiteSpace(cleanSessionId) && string.Equals(entry.SessionId, cleanSessionId, StringComparison.OrdinalIgnoreCase))
        {
            score += 2000;
        }
        else if (!string.IsNullOrWhiteSpace(cleanUnitId) && string.Equals(entry.UnitId, cleanUnitId, StringComparison.OrdinalIgnoreCase))
        {
            score += 1000;
        }

        foreach (var token in tokens)
        {
            if (entry.SearchTitleLower.Contains(token, StringComparison.Ordinal))
            {
                score += token.Length >= 4 ? 14 : 7;
            }
            else if (entry.SearchBodyLower.Contains(token, StringComparison.Ordinal))
            {
                score += token.Length >= 4 ? 4.5 : 2;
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
                foreach (var syn in synonyms)
                {
                    expanded.Add(syn.ToLowerInvariant());
                }
            }
        }

        return expanded.ToList();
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

    private static string StripMarkdownForExcerpt(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw)) return string.Empty;
        var cleaned = raw.Replace("\r\n", "\n");
        cleaned = Regex.Replace(cleaned, @"```[\s\S]*?```", " ");
        cleaned = Regex.Replace(cleaned, @"^#{1,6}\s+", "", RegexOptions.Multiline);
        cleaned = cleaned.Replace("**", "").Replace("`", "");
        cleaned = Regex.Replace(cleaned, @"\n{2,}", " | ");
        cleaned = Regex.Replace(cleaned, @"\s+", " ").Trim();
        return TruncateClean(cleaned, 480);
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

    private sealed record IndexedSessionKnowledge(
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
        string? CodeSnippet,
        string? CodeLanguage,
        IReadOnlyList<string> InteractiveModules,
        string SearchTitleLower,
        string SearchBodyLower
    )
    {
        public CurriculumKnowledgeMatch ToMatch(double score) => new(
            UnitId,
            UnitTitleEn,
            UnitTitleAr,
            SessionId,
            SessionTitleEn,
            SessionTitleAr,
            Difficulty,
            ExcerptEn,
            ExcerptAr,
            PitfallEn,
            PitfallAr,
            CodeSnippet,
            CodeLanguage,
            InteractiveModules,
            score
        );
    }
}
