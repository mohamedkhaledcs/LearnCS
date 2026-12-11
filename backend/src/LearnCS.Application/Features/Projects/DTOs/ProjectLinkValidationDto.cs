namespace LearnCS.Application.Features.Projects.DTOs;

/// <summary>
/// Request payload for validating a submitted project repository or demo URL against the project requirements.
/// </summary>
public record ValidateProjectLinkRequest(
    string? RepositoryUrl = null,
    string? LiveUrl = null,
    string? Notes = null
);

/// <summary>
/// Structured AI + live-repository verification verdict returned for learner project links.
/// </summary>
public record ProjectLinkValidationResultDto(
    bool IsValidUrl,
    bool IsReachable,
    bool MatchesTargetProject,
    int MatchScore,
    string Verdict,
    string? RepoFullName,
    string? DetectedLanguage,
    string? DetectedDescription,
    string ExplanationEn,
    string ExplanationAr,
    bool UsedLiveAi,
    IReadOnlyList<string> MatchedSignals,
    IReadOnlyList<string> MissingSignals
);
