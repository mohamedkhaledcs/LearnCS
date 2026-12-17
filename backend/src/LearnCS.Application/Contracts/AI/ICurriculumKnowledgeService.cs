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
    string? CodeSnippet,
    string? CodeLanguage,
    IReadOnlyList<string> InteractiveModules,
    double RelevanceScore
);

/// <summary>
/// Curriculum-aware knowledge retrieval engine grounding AI Mentor prompts and powering
/// zero-downtime Layer 4 responses from the 80-unit / 247-session CS curriculum.
/// </summary>
public interface ICurriculumKnowledgeService
{
    Task<IReadOnlyList<CurriculumKnowledgeMatch>> SearchAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        int maxResults = 3,
        CancellationToken cancellationToken = default);

    Task<string> BuildGroundedContextAsync(
        string query,
        string? unitId = null,
        string? sessionId = null,
        CancellationToken cancellationToken = default);
}
