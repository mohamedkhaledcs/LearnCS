using System.Text;
using LearnCS.Application.Common;
using LearnCS.Application.Contracts.AI;
using LearnCS.Application.Contracts.Persistence;
using LearnCS.Application.Features.AI.DTOs;
using LearnCS.Domain.Platform;

namespace LearnCS.Application.Features.AI.Services;

public class AiConversationService(
    IAiConversationRepository aiConversationRepository,
    IUserRepository userRepository,
    ILlmProvider llmProvider,
    IUnitOfWork unitOfWork,
    ICurriculumKnowledgeService? curriculumKnowledge = null,
    ICodeIntelligenceService? codeIntelligence = null,
    ILearnerTwinService? learnerTwinService = null) : IAiConversationService
{
    private const int MaxMessageLength = 4000;

    private static bool IsGenericSessionTitle(string? title)
    {
        if (string.IsNullOrWhiteSpace(title)) return true;
        var t = title.Trim();
        return t.EndsWith(" Session", StringComparison.OrdinalIgnoreCase)
            || t.StartsWith("جلسة ", StringComparison.Ordinal);
    }

    private static string BuildSmartTitle(string message)
    {
        var singleLine = message.Replace('\r', ' ').Replace('\n', ' ').Trim();
        if (singleLine.Length <= 52) return singleLine;
        var cut = singleLine.LastIndexOf(' ', 52);
        if (cut < 20) cut = 52;
        return singleLine[..cut].TrimEnd() + "...";
    }

    public async Task<Result<AiConversationDetailsDto>> StartConversationAsync(
        Guid userId,
        StartAiConversationRequest request,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<AiConversationDetailsDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var user = await userRepository.FindByIdAsync(userId, cancellationToken);
        if (user == null)
        {
            return Result<AiConversationDetailsDto>.Failure("User account not found.", "USER_NOT_FOUND");
        }

        var initialContent = request.InitialMessage?.Trim();
        if (!string.IsNullOrWhiteSpace(initialContent) && initialContent.Length > MaxMessageLength)
        {
            return Result<AiConversationDetailsDto>.Failure(
                $"Initial message exceeds maximum allowed length of {MaxMessageLength} characters.",
                "INVALID_INPUT"
            );
        }

        var title = !string.IsNullOrWhiteSpace(initialContent) && IsGenericSessionTitle(request.Title)
            ? BuildSmartTitle(initialContent)
            : string.IsNullOrWhiteSpace(request.Title)
                ? $"{request.Mode} Session"
                : request.Title.Trim();

        var conversation = AiConversation.Create(
            userId,
            request.Mode,
            title,
            request.ConceptId,
            request.LessonId,
            request.LearningPathId
        );

        aiConversationRepository.AddConversation(conversation);

        var contextNote = BuildContextNote(request.UnitId, request.SessionId, request.UnitContext);
        if (!string.IsNullOrWhiteSpace(contextNote))
        {
            var sysMsg = AiMessage.Create(conversation.Id, AiMessageRole.System, contextNote);
            aiConversationRepository.AddMessage(sysMsg);
            conversation.Messages.Add(sysMsg);
        }

        // Process optional initial prompt if supplied
        if (!string.IsNullOrWhiteSpace(initialContent))
        {
            var userMsg = AiMessage.Create(conversation.Id, AiMessageRole.User, initialContent);
            aiConversationRepository.AddMessage(userMsg);
            conversation.Messages.Add(userMsg);

            var llmReq = await BuildEnrichedCompletionRequestAsync(
                userId,
                conversation.Mode,
                initialContent,
                [new(LlmRole.User, initialContent)],
                contextNote,
                request.UnitId,
                request.SessionId,
                cancellationToken);

            try
            {
                var completion = await llmProvider.CompleteAsync(llmReq, cancellationToken);

                if (completion.IsSuccess)
                {
                    var assistantMsg = AiMessage.Create(
                        conversation.Id,
                        AiMessageRole.Assistant,
                        completion.Content,
                        completion.InputTokens,
                        completion.OutputTokens,
                        completion.ModelUsed
                    );

                    aiConversationRepository.AddMessage(assistantMsg);
                    conversation.Messages.Add(assistantMsg);
                }
            }
            catch
            {
                // Provider failure fallback, conversation is created safely, user can retry sending message
            }
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<AiConversationDetailsDto>.Success(MapToDetailsDto(conversation));
    }

    public async Task<Result<AiMessageDto>> SendMessageAsync(
        Guid userId,
        Guid conversationId,
        SendAiMessageRequest request,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<AiMessageDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        if (string.IsNullOrWhiteSpace(request?.Content))
        {
            return Result<AiMessageDto>.Failure("Message content cannot be empty.", "INVALID_INPUT");
        }

        var content = request.Content.Trim();
        if (content.Length > MaxMessageLength)
        {
            return Result<AiMessageDto>.Failure(
                $"Message content exceeds maximum allowed length of {MaxMessageLength} characters.",
                "INVALID_INPUT"
            );
        }

        var conversation = await aiConversationRepository.FindByIdWithMessagesAsync(conversationId, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<AiMessageDto>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        if (!conversation.IsActive)
        {
            return Result<AiMessageDto>.Failure("AI conversation is closed.", "CONVERSATION_CLOSED");
        }

        // Upgrade default generic title automatically on the first real user prompt
        if (IsGenericSessionTitle(conversation.Title) && conversation.Messages.All(m => m.Role != AiMessageRole.User))
        {
            conversation.UpdateTitle(BuildSmartTitle(content));
        }

        // Extract persisted curriculum context from System messages and keep sliding window of recent conversation turns
        var orderedMsgs = conversation.Messages.OrderBy(m => m.CreatedAt).ToList();
        var contextNotes = string.Join("\n", orderedMsgs.Where(m => m.Role == AiMessageRole.System).Select(m => m.Content));
        var (unitId, sessionId) = ExtractUnitAndSessionIds(contextNotes);

        var llmMessages = orderedMsgs
            .Where(m => m.Role != AiMessageRole.System)
            .TakeLast(16)
            .Select(m => new LlmChatMessage(MapToLlmRole(m.Role), m.Content))
            .ToList();

        llmMessages.Add(new LlmChatMessage(LlmRole.User, content));

        var llmRequest = await BuildEnrichedCompletionRequestAsync(
            userId,
            conversation.Mode,
            content,
            llmMessages,
            contextNotes,
            unitId,
            sessionId,
            cancellationToken);

        LlmCompletionResponse completion;
        try
        {
            completion = await llmProvider.CompleteAsync(llmRequest, cancellationToken);
        }
        catch (Exception ex)
        {
            return Result<AiMessageDto>.Failure($"AI provider service error: {ex.Message}", "AI_PROVIDER_ERROR");
        }

        if (!completion.IsSuccess)
        {
            return Result<AiMessageDto>.Failure(completion.ErrorMessage ?? "AI completion failed.", "AI_PROVIDER_ERROR");
        }

        // Persist User Message & Assistant Message
        var userMsg = AiMessage.Create(conversation.Id, AiMessageRole.User, content);
        var assistantMsg = AiMessage.Create(
            conversation.Id,
            AiMessageRole.Assistant,
            completion.Content,
            completion.InputTokens,
            completion.OutputTokens,
            completion.ModelUsed
        );

        aiConversationRepository.AddMessage(userMsg);
        aiConversationRepository.AddMessage(assistantMsg);

        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<AiMessageDto>.Success(MapToMessageDto(assistantMsg));
    }

    public async Task<Result<AiStreamCompletionDto>> StreamMessageAsync(
        Guid userId,
        Guid conversationId,
        SendAiMessageRequest request,
        Func<LlmStreamChunk, Task> onChunk,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<AiStreamCompletionDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        if (string.IsNullOrWhiteSpace(request?.Content))
        {
            return Result<AiStreamCompletionDto>.Failure("Message content cannot be empty.", "INVALID_INPUT");
        }

        var content = request.Content.Trim();
        if (content.Length > MaxMessageLength)
        {
            return Result<AiStreamCompletionDto>.Failure(
                $"Message content exceeds maximum allowed length of {MaxMessageLength} characters.",
                "INVALID_INPUT"
            );
        }

        var conversation = await aiConversationRepository.FindByIdWithMessagesAsync(conversationId, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<AiStreamCompletionDto>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        if (!conversation.IsActive)
        {
            return Result<AiStreamCompletionDto>.Failure("AI conversation is closed.", "CONVERSATION_CLOSED");
        }

        if (IsGenericSessionTitle(conversation.Title) && conversation.Messages.All(m => m.Role != AiMessageRole.User))
        {
            conversation.UpdateTitle(BuildSmartTitle(content));
        }

        var orderedMsgs = conversation.Messages.OrderBy(m => m.CreatedAt).ToList();
        var contextNotes = string.Join("\n", orderedMsgs.Where(m => m.Role == AiMessageRole.System).Select(m => m.Content));
        var (unitId, sessionId) = ExtractUnitAndSessionIds(contextNotes);

        var llmMessages = orderedMsgs
            .Where(m => m.Role != AiMessageRole.System)
            .TakeLast(16)
            .Select(m => new LlmChatMessage(MapToLlmRole(m.Role), m.Content))
            .ToList();
        llmMessages.Add(new LlmChatMessage(LlmRole.User, content));

        var llmRequest = await BuildEnrichedCompletionRequestAsync(
            userId,
            conversation.Mode,
            content,
            llmMessages,
            contextNotes,
            unitId,
            sessionId,
            cancellationToken);

        var fullContent = new StringBuilder();
        var finalModel = llmProvider.ProviderName;
        var inTok = 0;
        var outTok = 0;
        var intent = (llmRequest.DetectedIntent ?? AiIntentType.ConceptExplanation).ToString();
        IReadOnlyList<AiGroundedSourceDto> sources = Array.Empty<AiGroundedSourceDto>();
        IReadOnlyList<string> followUps = Array.Empty<string>();
        CodeAnalysisReport? codeAnalysis = llmRequest.CodeAnalysis;

        if (llmProvider is IStreamingLlmProvider streamingProvider)
        {
            await foreach (var chunk in streamingProvider.StreamCompleteAsync(llmRequest, cancellationToken))
            {
                if (!string.IsNullOrEmpty(chunk.ErrorMessage) && fullContent.Length == 0)
                {
                    return Result<AiStreamCompletionDto>.Failure(chunk.ErrorMessage, "AI_PROVIDER_ERROR");
                }

                if (!string.IsNullOrEmpty(chunk.Intent)) intent = chunk.Intent;
                if (chunk.Sources != null) sources = chunk.Sources;
                if (chunk.FollowUpSuggestions != null) followUps = chunk.FollowUpSuggestions;
                if (chunk.CodeAnalysis != null) codeAnalysis = chunk.CodeAnalysis;
                if (!string.IsNullOrWhiteSpace(chunk.ModelUsed)) finalModel = chunk.ModelUsed!;
                if (chunk.InputTokens > 0) inTok = chunk.InputTokens;
                if (chunk.OutputTokens > 0) outTok = chunk.OutputTokens;

                if (!string.IsNullOrEmpty(chunk.TextDelta))
                {
                    fullContent.Append(chunk.TextDelta);
                }

                await onChunk(chunk);
            }
        }
        else
        {
            var completion = await llmProvider.CompleteAsync(llmRequest, cancellationToken);
            if (!completion.IsSuccess)
            {
                return Result<AiStreamCompletionDto>.Failure(completion.ErrorMessage ?? "AI completion failed.", "AI_PROVIDER_ERROR");
            }
            fullContent.Append(completion.Content);
            finalModel = completion.ModelUsed;
            inTok = completion.InputTokens;
            outTok = completion.OutputTokens;
            await onChunk(new LlmStreamChunk(completion.Content, IsFinal: true, ModelUsed: finalModel, InputTokens: inTok, OutputTokens: outTok, Intent: intent, CodeAnalysis: codeAnalysis));
        }

        var userMsg = AiMessage.Create(conversation.Id, AiMessageRole.User, content);
        var assistantMsg = AiMessage.Create(
            conversation.Id,
            AiMessageRole.Assistant,
            fullContent.ToString().Trim(),
            inTok,
            outTok,
            finalModel
        );

        aiConversationRepository.AddMessage(userMsg);
        aiConversationRepository.AddMessage(assistantMsg);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<AiStreamCompletionDto>.Success(new AiStreamCompletionDto(
            Message: MapToMessageDto(assistantMsg),
            Intent: intent,
            Sources: sources,
            FollowUpSuggestions: followUps,
            CodeAnalysis: codeAnalysis
        ));
    }

    public async Task<Result<IReadOnlyList<AiConversationSummaryDto>>> GetMyConversationsAsync(
        Guid userId,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<IReadOnlyList<AiConversationSummaryDto>>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var user = await userRepository.FindByIdAsync(userId, cancellationToken);
        if (user == null)
        {
            return Result<IReadOnlyList<AiConversationSummaryDto>>.Failure("User account not found.", "USER_NOT_FOUND");
        }

        var conversations = await aiConversationRepository.GetActiveConversationsForUserAsync(userId, cancellationToken);
        var dtos = conversations.Select(MapToSummaryDto).ToList();

        return Result<IReadOnlyList<AiConversationSummaryDto>>.Success(dtos);
    }

    public async Task<Result<AiConversationDetailsDto>> GetConversationByIdAsync(
        Guid userId,
        Guid conversationId,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<AiConversationDetailsDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var conversation = await aiConversationRepository.FindByIdWithMessagesAsync(conversationId, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<AiConversationDetailsDto>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        return Result<AiConversationDetailsDto>.Success(MapToDetailsDto(conversation));
    }

    public async Task<Result<bool>> CloseConversationAsync(
        Guid userId,
        Guid conversationId,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<bool>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var conversation = await aiConversationRepository.FindByIdAsync(conversationId, trackForUpdate: true, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<bool>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        conversation.Close();
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<bool>.Success(true);
    }

    public async Task<Result<bool>> DeleteConversationAsync(
        Guid userId,
        Guid conversationId,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<bool>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var conversation = await aiConversationRepository.FindByIdAsync(conversationId, trackForUpdate: true, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<bool>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        aiConversationRepository.RemoveConversation(conversation);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<bool>.Success(true);
    }

    public async Task<Result<AiConversationSummaryDto>> RenameConversationAsync(
        Guid userId,
        Guid conversationId,
        string title,
        CancellationToken cancellationToken = default,
        AiMentorMode? mode = null)
    {
        if (userId == Guid.Empty)
        {
            return Result<AiConversationSummaryDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var hasTitle = !string.IsNullOrWhiteSpace(title);
        if (!hasTitle && !mode.HasValue)
        {
            return Result<AiConversationSummaryDto>.Failure("Conversation title or mode must be provided.", "INVALID_INPUT");
        }

        var conversation = await aiConversationRepository.FindByIdWithMessagesAsync(conversationId, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<AiConversationSummaryDto>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        if (hasTitle)
        {
            conversation.UpdateTitle(title.Trim().Length > 120 ? title.Trim()[..120] : title.Trim());
        }
        if (mode.HasValue)
        {
            conversation.UpdateMode(mode.Value);
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<AiConversationSummaryDto>.Success(MapToSummaryDto(conversation));
    }

    public async Task<Result<AiMessageDto>> RegenerateLastResponseAsync(
        Guid userId,
        Guid conversationId,
        AiMentorMode? modeOverride = null,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty)
        {
            return Result<AiMessageDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED");
        }

        var conversation = await aiConversationRepository.FindByIdWithMessagesAsync(conversationId, cancellationToken);
        if (conversation == null || conversation.UserId != userId)
        {
            return Result<AiMessageDto>.Failure("AI conversation not found or access denied.", "NOT_FOUND");
        }

        if (!conversation.IsActive)
        {
            return Result<AiMessageDto>.Failure("AI conversation is closed.", "CONVERSATION_CLOSED");
        }

        var orderedMsgs = conversation.Messages.OrderBy(m => m.CreatedAt).ToList();
        var lastUserMsg = orderedMsgs.LastOrDefault(m => m.Role == AiMessageRole.User);
        if (lastUserMsg == null)
        {
            return Result<AiMessageDto>.Failure("No user prompt exists in this conversation to regenerate.", "INVALID_INPUT");
        }

        if (modeOverride.HasValue)
        {
            conversation.UpdateMode(modeOverride.Value);
        }

        // Remove trailing assistant replies after the last user message cleanly
        var trailingAssistant = orderedMsgs
            .Where(m => m.Role == AiMessageRole.Assistant && m.CreatedAt >= lastUserMsg.CreatedAt)
            .ToList();
        foreach (var oldReply in trailingAssistant)
        {
            aiConversationRepository.RemoveMessage(oldReply);
            conversation.Messages.Remove(oldReply);
        }

        var remaining = conversation.Messages.OrderBy(m => m.CreatedAt).ToList();
        var contextNotes = string.Join("\n", remaining.Where(m => m.Role == AiMessageRole.System).Select(m => m.Content));
        var (unitId, sessionId) = ExtractUnitAndSessionIds(contextNotes);

        var llmMessages = remaining
            .Where(m => m.Role != AiMessageRole.System)
            .TakeLast(16)
            .Select(m => new LlmChatMessage(MapToLlmRole(m.Role), m.Content))
            .ToList();

        var llmRequest = await BuildEnrichedCompletionRequestAsync(
            userId,
            conversation.Mode,
            lastUserMsg.Content,
            llmMessages,
            contextNotes,
            unitId,
            sessionId,
            cancellationToken);

        LlmCompletionResponse completion;
        try
        {
            completion = await llmProvider.CompleteAsync(llmRequest, cancellationToken);
        }
        catch (Exception ex)
        {
            return Result<AiMessageDto>.Failure($"AI provider service error: {ex.Message}", "AI_PROVIDER_ERROR");
        }

        if (!completion.IsSuccess)
        {
            return Result<AiMessageDto>.Failure(completion.ErrorMessage ?? "AI completion failed.", "AI_PROVIDER_ERROR");
        }

        var newAssistantMsg = AiMessage.Create(
            conversation.Id,
            AiMessageRole.Assistant,
            completion.Content,
            completion.InputTokens,
            completion.OutputTokens,
            completion.ModelUsed
        );

        aiConversationRepository.AddMessage(newAssistantMsg);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<AiMessageDto>.Success(MapToMessageDto(newAssistantMsg));
    }

    private static (string? UnitId, string? SessionId) ExtractUnitAndSessionIds(string? contextNotes)
    {
        if (string.IsNullOrWhiteSpace(contextNotes)) return (null, null);
        string? unitId = null;
        string? sessionId = null;
        foreach (var token in contextNotes.Split(['|', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            var trimmed = token.Trim();
            if (trimmed.StartsWith("UnitId:", StringComparison.OrdinalIgnoreCase))
            {
                unitId = trimmed["UnitId:".Length..].Trim();
            }
            else if (trimmed.StartsWith("SessionId:", StringComparison.OrdinalIgnoreCase))
            {
                sessionId = trimmed["SessionId:".Length..].Trim();
            }
        }
        return (unitId, sessionId);
    }

    private async Task<LlmCompletionRequest> BuildEnrichedCompletionRequestAsync(
        Guid userId,
        AiMentorMode mode,
        string userQuery,
        IReadOnlyList<LlmChatMessage> messages,
        string? contextNote,
        string? unitId,
        string? sessionId,
        CancellationToken cancellationToken)
    {
        CodeAnalysisReport? codeReport = null;
        (string TermA, string TermB)? compPair = null;
        AiIntentType? detectedIntent = null;

        if (codeIntelligence != null)
        {
            detectedIntent = codeIntelligence.ClassifyIntent(userQuery, mode.ToString(), out codeReport, out compPair);
        }

        LearnerDigitalTwinDto? twin = null;
        if (learnerTwinService != null && userId != Guid.Empty)
        {
            try
            {
                twin = await learnerTwinService.BuildAsync(userId, cancellationToken);
            }
            catch
            {
                twin = null;
            }
        }

        var promptSb = new StringBuilder(BuildSystemPrompt(mode, contextNote));

        if (twin != null)
        {
            promptSb.AppendLine().AppendLine().Append(twin.BuildCompactPromptBlock());
        }

        if (codeReport is { HasCode: true })
        {
            promptSb.AppendLine().AppendLine().Append(codeReport.BuildPromptSummary());
        }

        if (curriculumKnowledge != null)
        {
            try
            {
                var ragContext = await curriculumKnowledge.BuildGroundedContextAsync(userQuery, unitId, sessionId, cancellationToken);
                if (!string.IsNullOrWhiteSpace(ragContext))
                {
                    promptSb.AppendLine().AppendLine().Append(ragContext);
                }
            }
            catch
            {
                // Ignore transient RAG errors so completion still proceeds cleanly
            }
        }

        promptSb.AppendLine().Append("Always respond cleanly in the student's language (Arabic or English), align terminology with LearnCS units, and include practical examples.");

        return new LlmCompletionRequest(
            Messages: messages,
            SystemPrompt: promptSb.ToString(),
            MentorMode: mode.ToString(),
            ActiveUnitId: unitId ?? codeReport?.SuggestedUnitId,
            ActiveSessionId: sessionId,
            LearnerUserId: userId,
            CodeAnalysis: codeReport,
            LearnerTwin: twin,
            DetectedIntent: detectedIntent,
            ComparisonTermA: compPair?.TermA,
            ComparisonTermB: compPair?.TermB
        );
    }

    private static string? BuildContextNote(string? unitId, string? sessionId, string? unitContext)
    {
        var parts = new List<string>();
        if (!string.IsNullOrWhiteSpace(unitId)) parts.Add($"UnitId: {unitId.Trim()}");
        if (!string.IsNullOrWhiteSpace(sessionId)) parts.Add($"SessionId: {sessionId.Trim()}");
        if (!string.IsNullOrWhiteSpace(unitContext)) parts.Add(unitContext.Trim());
        if (parts.Count == 0) return null;

        var combined = string.Join(" | ", parts);
        return combined.Length > 2400 ? combined[..2400] : combined;
    }

    private static string BuildSystemPrompt(AiMentorMode mode, string? contextNote = null)
    {
        var basePrompt = mode switch
        {
            AiMentorMode.Study => "You are LearnCS AI Mentor. Help the student study computer science concepts clearly with simple explanations and practical examples.",
            AiMentorMode.Explain => "You are LearnCS AI Mentor. Explain computer science topics step-by-step with practical code snippets.",
            AiMentorMode.Hint => "You are LearnCS AI Mentor. Give helpful Socratic guidance and progressive hints without revealing full quiz answers or complete code solutions upfront.",
            AiMentorMode.Revision => "You are LearnCS AI Mentor. Guide the student in revising key computer science topics through concise active-recall prompts.",
            AiMentorMode.Quiz => "You are LearnCS AI Mentor. Quiz the student on computer science concepts and evaluate their answers.",
            AiMentorMode.CareerMentor => "You are LearnCS AI Career Mentor. Provide guidance on Computer Science career paths, skills, and industry specializations.",
            _ => "You are LearnCS AI Mentor. Assist the student in learning computer science."
        };

        if (string.IsNullOrWhiteSpace(contextNote))
        {
            return basePrompt;
        }

        return $"{basePrompt}\n\n[ACTIVE_UNIT_CONTEXT]\n{contextNote}";
    }

    private static LlmRole MapToLlmRole(AiMessageRole role)
    {
        return role switch
        {
            AiMessageRole.User => LlmRole.User,
            AiMessageRole.Assistant => LlmRole.Assistant,
            AiMessageRole.System => LlmRole.System,
            _ => LlmRole.User
        };
    }

    private static AiConversationSummaryDto MapToSummaryDto(AiConversation c)
    {
        var messages = c.Messages ?? [];
        var count = messages.Count;
        var lastMsgAt = messages.OrderByDescending(m => m.CreatedAt).FirstOrDefault()?.CreatedAt;

        return new AiConversationSummaryDto(
            c.Id,
            c.UserId,
            c.Mode.ToString(),
            c.Title,
            c.ConceptId,
            c.LessonId,
            c.LearningPathId,
            c.IsActive,
            c.CreatedAt,
            count,
            lastMsgAt
        );
    }

    private static AiConversationDetailsDto MapToDetailsDto(AiConversation c)
    {
        var msgDtos = (c.Messages ?? [])
            .OrderBy(m => m.CreatedAt)
            .Select(MapToMessageDto)
            .ToList();

        return new AiConversationDetailsDto(
            c.Id,
            c.UserId,
            c.Mode.ToString(),
            c.Title,
            c.ConceptId,
            c.LessonId,
            c.LearningPathId,
            c.IsActive,
            c.CreatedAt,
            msgDtos
        );
    }

    private static AiMessageDto MapToMessageDto(AiMessage m)
    {
        return new AiMessageDto(
            m.Id,
            m.ConversationId,
            m.Role.ToString(),
            m.Content,
            m.CreatedAt,
            m.InputTokens,
            m.OutputTokens,
            m.ModelUsed
        );
    }
}
