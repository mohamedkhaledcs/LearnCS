namespace LearnCS.Application.Contracts.AI;

public enum AiIntentType
{
    ConceptExplanation = 0,
    Comparison = 1,
    CodeDebugAndComplexity = 2,
    PracticeAndQuiz = 3,
    ProjectGuidance = 4,
    StudyProgressCoach = 5,
    SocraticHint = 6
}

public sealed record CodeFinding(
    string Severity, // "critical" | "warning" | "info"
    string TitleEn,
    string TitleAr,
    string DetailEn,
    string DetailAr
);

public sealed record CodeAnalysisReport(
    bool HasCode,
    string DetectedLanguage,
    string EstimatedTimeComplexity,
    string EstimatedSpaceComplexity,
    int LoopDepth,
    bool HasRecursion,
    IReadOnlyList<CodeFinding> Findings,
    string? SuggestedUnitId = null
)
{
    public string BuildPromptSummary()
    {
        if (!HasCode) return string.Empty;
        var summary = $"[STATIC_CODE_ANALYZER] Language={DetectedLanguage}; EstimatedTime={EstimatedTimeComplexity}; LoopDepth={LoopDepth}; Recursion={HasRecursion}";
        if (Findings.Count == 0) return summary;
        var top = string.Join(" | ", Findings.Take(4).Select(f => $"{f.Severity.ToUpperInvariant()}: {f.TitleEn} ({f.DetailEn})"));
        return $"{summary}; Findings=[{top}]";
    }
}

public sealed record UnitProgressInsight(
    string UnitId,
    string TitleEn,
    string TitleAr,
    decimal MasteryScore
);

public sealed record LearnerDigitalTwinDto(
    string DisplayName,
    int CurrentStreakDays,
    int CompletedUnitsCount,
    int TotalPublishedUnits,
    IReadOnlyList<UnitProgressInsight> StrongUnits,
    IReadOnlyList<UnitProgressInsight> WeakUnits,
    UnitProgressInsight? RecommendedNextUnit
)
{
    public string BuildCompactPromptBlock()
    {
        var weakStr = WeakUnits.Count > 0
            ? string.Join(", ", WeakUnits.Take(3).Select(w => $"{w.TitleEn} ({w.MasteryScore:0}%)"))
            : "None detected yet";
        var nextStr = RecommendedNextUnit != null
            ? $"{RecommendedNextUnit.TitleEn} [/roadmap/unit/{RecommendedNextUnit.UnitId}]"
            : "Explore next unlocked path unit";
        return $"[LEARNER_DIGITAL_TWIN] Name={DisplayName}; Streak={CurrentStreakDays}d; CompletedUnits={CompletedUnitsCount}/{TotalPublishedUnits}; NeedsReinforcement=[{weakStr}]; NextRecommended={nextStr}";
    }
}

public sealed record QuestionOptionKnowledge(
    string OptionKey,
    string TextEn,
    string TextAr
);

public sealed record QuestionKnowledgeMatch(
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
    string? MatchedUnitId,
    double Score
);

public sealed record ProjectKnowledgeMatch(
    Guid ProjectId,
    string Slug,
    string Title,
    string Difficulty,
    int EstimatedHours,
    string Description,
    double Score
);

public interface ICodeIntelligenceService
{
    AiIntentType ClassifyIntent(string userMessage, string mentorMode, out CodeAnalysisReport codeReport, out (string TermA, string TermB)? comparisonPair);
    CodeAnalysisReport AnalyzeCode(string input);
}

public interface ILearnerTwinService
{
    Task<LearnerDigitalTwinDto?> BuildAsync(Guid userId, CancellationToken cancellationToken = default);
}

public sealed record OllamaModelInfoDto(
    string Name,
    long SizeBytes,
    string? Family,
    string? ParameterSize,
    string? QuantizationLevel,
    DateTime? ModifiedAt
);

public sealed record OllamaInspectionDto(
    bool IsReachable,
    string Endpoint,
    bool HasCustomLearnCsModel,
    string CustomModelName,
    string? ErrorMessage,
    IReadOnlyList<OllamaModelInfoDto> Models
);

public sealed record BuildCustomModelResultDto(
    bool Succeeded,
    string CustomModelName,
    string BaseModelUsed,
    string EndpointUsed,
    string ModelfilePreview,
    string StatusMessage
);

public sealed record SftDatasetStatsDto(
    int UnitSessionPairs,
    int QuizSocraticPairs,
    int CodeReviewPairs,
    int TotalTrainingExamples
);

public interface ILocalModelStudioService
{
    Task<OllamaInspectionDto> InspectOllamaAsync(string? endpoint = null, CancellationToken cancellationToken = default);

    Task<BuildCustomModelResultDto> BuildCustomLearnCsModelAsync(
        string baseModel,
        string customModelName = "learncs-mentor:latest",
        string? endpoint = null,
        CancellationToken cancellationToken = default);

    Task<(bool Succeeded, string Message)> PullBaseModelAsync(
        string modelName,
        string? endpoint = null,
        CancellationToken cancellationToken = default);
}

public interface ISftDatasetExporter
{
    Task<SftDatasetStatsDto> GetStatsAsync(CancellationToken cancellationToken = default);
    Task<string> ExportJsonlAsync(string format = "chatml", int maxExamples = 10000, CancellationToken cancellationToken = default);
}
