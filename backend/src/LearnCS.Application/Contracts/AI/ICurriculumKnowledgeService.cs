namespace LearnCS.Application.Contracts.AI;

public sealed record CurriculumKnowledgeMatch(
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
    double RelevanceScore
);

/// <summary>
/// Hybrid BM25 + bilingual transliteration RAG engine over LearnCS's
/// 80 units, 247 sessions, 815 sections, 2546 questions, and practical projects.
/// </summary>
public interface ICurriculumKnowledgeService
{
    Task<IReadOnlyList<CurriculumKnowledgeMatch>> SearchAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        int maxResults = 3,
        CancellationToken cancellationToken = default);

    Task<(IReadOnlyList<CurriculumKnowledgeMatch> MatchesA, IReadOnlyList<CurriculumKnowledgeMatch> MatchesB)> SearchComparisonPairAsync(
        string termA,
        string termB,
        CancellationToken cancellationToken = default);

    Task<IReadOnlyList<QuestionKnowledgeMatch>> SearchQuestionsAsync(
        string query,
        string? unitId = null,
        int maxResults = 3,
        CancellationToken cancellationToken = default);

    Task<IReadOnlyList<ProjectKnowledgeMatch>> SearchProjectsAsync(
        string query,
        int maxResults = 3,
        CancellationToken cancellationToken = default);

    Task<string> BuildGroundedContextAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        CancellationToken cancellationToken = default);
}
