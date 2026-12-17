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
    ICurriculumKnowledgeService? curriculumKnowledge = null) : IAiConversationService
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

            var systemPrompt = await BuildGroundedSystemPromptAsync(
                conversation.Mode,
                initialContent,
                contextNote,
                request.UnitId,
                request.SessionId,
                cancellationToken);

            var llmMessages = new List<LlmChatMessage>
            {
                new(LlmRole.User, initialContent)
            };

            try
            {
                var completion = await llmProvider.CompleteAsync(
                    new LlmCompletionRequest(
                        llmMessages,
                        SystemPrompt: systemPrompt,
                        MentorMode: conversation.Mode.ToString(),
                        ActiveUnitId: request.UnitId,
                        ActiveSessionId: request.SessionId),
                    cancellationToken
                );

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

        var systemPrompt = await BuildGroundedSystemPromptAsync(
            conversation.Mode,
            content,
            contextNotes,
            unitId,
            sessionId,
            cancellationToken);

        var llmRequest = new LlmCompletionRequest(
            llmMessages,
            SystemPrompt: systemPrompt,
            MentorMode: conversation.Mode.ToString(),
            ActiveUnitId: unitId,
            ActiveSessionId: sessionId);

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

        var systemPrompt = await BuildGroundedSystemPromptAsync(
            conversation.Mode,
            lastUserMsg.Content,
            contextNotes,
            unitId,
            sessionId,
            cancellationToken);

        LlmCompletionResponse completion;
        try
        {
            completion = await llmProvider.CompleteAsync(
                new LlmCompletionRequest(
                    llmMessages,
                    SystemPrompt: systemPrompt,
                    MentorMode: conversation.Mode.ToString(),
                    ActiveUnitId: unitId,
                    ActiveSessionId: sessionId),
                cancellationToken
            );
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

    private async Task<string> BuildGroundedSystemPromptAsync(
        AiMentorMode mode,
        string userQuery,
        string? contextNote,
        string? unitId,
        string? sessionId,
        CancellationToken cancellationToken)
    {
        var basePrompt = BuildSystemPrompt(mode, contextNote);
        if (curriculumKnowledge == null) return basePrompt;

        try
        {
            var ragContext = await curriculumKnowledge.BuildGroundedContextAsync(userQuery, unitId, sessionId, cancellationToken);
            if (!string.IsNullOrWhiteSpace(ragContext))
            {
                return $"{basePrompt}\n\n{ragContext}\nAlways align terminology with LearnCS curriculum units when relevant, and respond in the student's language (Arabic or English).";
            }
        }
        catch
        {
            // Keep base prompt intact if RAG lookup hits a transient issue
        }

        return basePrompt;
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
