namespace LearnCS.Application.Contracts.AI;

public sealed record AiGroundedSourceDto(
    string Kind, // "unit" | "project" | "question" | "lab"
    string Id,
    string TitleEn,
    string TitleAr,
    string Url
);

public sealed record LlmStreamChunk(
    string TextDelta,
    bool IsFinal = false,
    string? ModelUsed = null,
    int InputTokens = 0,
    int OutputTokens = 0,
    string? ErrorMessage = null,
    string? Intent = null,
    IReadOnlyList<AiGroundedSourceDto>? Sources = null,
    IReadOnlyList<string>? FollowUpSuggestions = null,
    CodeAnalysisReport? CodeAnalysis = null
);

/// <summary>
/// Optional real-time SSE streaming interface implemented alongside ILlmProvider.
/// </summary>
public interface IStreamingLlmProvider : ILlmProvider
{
    IAsyncEnumerable<LlmStreamChunk> StreamCompleteAsync(
        LlmCompletionRequest request,
        CancellationToken cancellationToken = default);
}
