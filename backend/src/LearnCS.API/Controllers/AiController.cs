using LearnCS.Application.Contracts.AI;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Application.Features.AI.DTOs;
using LearnCS.Application.Features.AI.Services;
using LearnCS.Domain.Platform;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/ai")]
[Authorize]
public class AiController(
    IAiConversationService aiConversationService,
    ILlmProvider? llmProvider = null,
    ISubscriptionQuotaService? quotaService = null,
    IAiRuntimeManager? aiRuntimeManager = null) : ApiControllerBase
{
    private bool IsElevated() =>
        User.IsInRole("Admin") || User.IsInRole("SuperAdmin") || User.IsInRole("ContentManager");

    /// <summary>
    /// Returns the active AI provider mode and non-secret layer resilience diagnostics.
    /// </summary>
    [HttpGet("status")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetProviderStatus(CancellationToken cancellationToken)
    {
        if (aiRuntimeManager != null)
        {
            var snap = await aiRuntimeManager.GetSnapshotAsync(cancellationToken);
            return Ok(new
            {
                Provider = snap.IsAnyExternalLayerConfigured ? snap.ActivePipelineSummary : "LearnCS-Knowledge-RAG",
                IsLiveConfigured = snap.IsAnyExternalLayerConfigured,
                snap.ActivePipelineSummary,
                snap.EnableGuidedFallback,
                Layers = snap.Layers.Select(l => new
                {
                    l.LayerNumber,
                    l.LayerName,
                    l.Provider,
                    l.ModelName,
                    l.Enabled,
                    l.IsConfigured,
                    l.Status,
                    l.CooldownRemainingSeconds,
                    l.LastLatencyMs
                })
            });
        }

        var provider = llmProvider?.ProviderName ?? "GuidedFallback";
        var isLiveConfigured =
            !string.Equals(provider, "NoOp", StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(provider, "GuidedFallback", StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(provider, "LearnCS-Knowledge-RAG", StringComparison.OrdinalIgnoreCase);

        return Ok(new
        {
            Provider = provider,
            IsLiveConfigured = isLiveConfigured,
            ActivePipelineSummary = provider,
            EnableGuidedFallback = true,
            Layers = Array.Empty<object>()
        });
    }

    /// <summary>
    /// Returns daily AI Mentor message quota consumption for the authenticated learner.
    /// </summary>
    [HttpGet("quota")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAiQuota(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        if (quotaService == null)
        {
            return Ok(new
            {
                PlanId = IsElevated() ? "plan-high" : "plan-free",
                DailyLimit = IsElevated() ? -1 : 5,
                UsedToday = 0,
                RemainingToday = IsElevated() ? -1 : 5,
                NextResetUtc = DateTime.UtcNow.Date.AddDays(1)
            });
        }

        var quota = await quotaService.GetQuotaStatusAsync(userId, IsElevated(), cancellationToken);
        var limit = quota.Entitlements.DailyAiMessageLimit;
        var remaining = limit < 0 ? -1 : Math.Max(0, limit - quota.AiMessagesUsedToday);

        return Ok(new
        {
            quota.Entitlements.PlanId,
            quota.Entitlements.PlanName,
            DailyLimit = limit,
            UsedToday = quota.AiMessagesUsedToday,
            RemainingToday = remaining,
            quota.NextResetUtc
        });
    }

    /// <summary>
    /// Starts a new AI mentor conversation session for the current authenticated learner.
    /// </summary>
    [HttpPost("conversations")]
    [ProducesResponseType(typeof(AiConversationDetailsDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    public async Task<IActionResult> StartConversation(
        [FromBody] StartAiConversationRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId != Guid.Empty && quotaService != null && !string.IsNullOrWhiteSpace(request?.InitialMessage))
        {
            var quota = await quotaService.GetQuotaStatusAsync(userId, IsElevated(), cancellationToken);
            var limit = quota.Entitlements.DailyAiMessageLimit;
            if (limit > 0 && quota.AiMessagesUsedToday >= limit)
            {
                return StatusCode(StatusCodes.Status429TooManyRequests, new
                {
                    code = "DAILY_AI_QUOTA_REACHED",
                    message = $"You reached your daily limit of {limit} AI Mentor messages on the {quota.Entitlements.PlanName} plan.",
                    limit,
                    used = quota.AiMessagesUsedToday,
                    planId = quota.Entitlements.PlanId,
                    nextResetUtc = quota.NextResetUtc
                });
            }
        }

        var result = await aiConversationService.StartConversationAsync(userId, request!, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Retrieves active AI conversation sessions for the current authenticated learner.
    /// </summary>
    [HttpGet("conversations")]
    [ProducesResponseType(typeof(IReadOnlyList<AiConversationSummaryDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetMyConversations(CancellationToken cancellationToken)
    {
        var result = await aiConversationService.GetMyConversationsAsync(GetUserId(), cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Retrieves full details and message history for an AI conversation belonging to the current authenticated learner.
    /// </summary>
    [HttpGet("conversations/{conversationId:guid}")]
    [ProducesResponseType(typeof(AiConversationDetailsDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status403Forbidden)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetConversationById(
        [FromRoute] Guid conversationId,
        CancellationToken cancellationToken)
    {
        var result = await aiConversationService.GetConversationByIdAsync(GetUserId(), conversationId, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Sends a prompt to an active AI conversation, generates an AI completion, and returns the response message.
    /// </summary>
    [HttpPost("conversations/{conversationId:guid}/messages")]
    [ProducesResponseType(typeof(AiMessageDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status403Forbidden)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    public async Task<IActionResult> SendMessage(
        [FromRoute] Guid conversationId,
        [FromBody] SendAiMessageRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId != Guid.Empty && quotaService != null)
        {
            var quota = await quotaService.GetQuotaStatusAsync(userId, IsElevated(), cancellationToken);
            var limit = quota.Entitlements.DailyAiMessageLimit;
            if (limit > 0 && quota.AiMessagesUsedToday >= limit)
            {
                return StatusCode(StatusCodes.Status429TooManyRequests, new
                {
                    code = "DAILY_AI_QUOTA_REACHED",
                    message = $"You reached your daily limit of {limit} AI Mentor messages on the {quota.Entitlements.PlanName} plan. Upgrade to increase your daily allowance.",
                    limit,
                    used = quota.AiMessagesUsedToday,
                    planId = quota.Entitlements.PlanId,
                    nextResetUtc = quota.NextResetUtc
                });
            }
        }

        var result = await aiConversationService.SendMessageAsync(userId, conversationId, request, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Closes an active AI conversation session for the current authenticated learner.
    /// </summary>
    [HttpPost("conversations/{conversationId:guid}/close")]
    [ProducesResponseType(typeof(bool), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status403Forbidden)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> CloseConversation(
        [FromRoute] Guid conversationId,
        CancellationToken cancellationToken)
    {
        var result = await aiConversationService.CloseConversationAsync(GetUserId(), conversationId, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Deletes an AI conversation and all of its persisted messages for the authenticated learner.
    /// </summary>
    [HttpDelete("conversations/{conversationId:guid}")]
    [ProducesResponseType(typeof(bool), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> DeleteConversation(
        [FromRoute] Guid conversationId,
        CancellationToken cancellationToken)
    {
        var result = await aiConversationService.DeleteConversationAsync(GetUserId(), conversationId, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Renames or switches mode on an AI conversation belonging to the authenticated learner.
    /// </summary>
    [HttpPatch("conversations/{conversationId:guid}")]
    [ProducesResponseType(typeof(AiConversationSummaryDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> RenameConversation(
        [FromRoute] Guid conversationId,
        [FromBody] RenameAiConversationRequest request,
        CancellationToken cancellationToken)
    {
        var result = await aiConversationService.RenameConversationAsync(
            GetUserId(),
            conversationId,
            request?.Title ?? string.Empty,
            cancellationToken,
            request?.Mode
        );
        return HandleResult(result);
    }

    /// <summary>
    /// Regenerates the assistant's latest reply cleanly in an active AI conversation.
    /// </summary>
    [HttpPost("conversations/{conversationId:guid}/regenerate")]
    [ProducesResponseType(typeof(AiMessageDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    public async Task<IActionResult> RegenerateLastResponse(
        [FromRoute] Guid conversationId,
        [FromBody] RegenerateAiMessageRequest? request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId != Guid.Empty && quotaService != null)
        {
            var quota = await quotaService.GetQuotaStatusAsync(userId, IsElevated(), cancellationToken);
            var limit = quota.Entitlements.DailyAiMessageLimit;
            if (limit > 0 && quota.AiMessagesUsedToday >= limit)
            {
                return StatusCode(StatusCodes.Status429TooManyRequests, new
                {
                    code = "DAILY_AI_QUOTA_REACHED",
                    message = $"You reached your daily limit of {limit} AI Mentor messages on the {quota.Entitlements.PlanName} plan.",
                    limit,
                    used = quota.AiMessagesUsedToday,
                    planId = quota.Entitlements.PlanId,
                    nextResetUtc = quota.NextResetUtc
                });
            }
        }

        var result = await aiConversationService.RegenerateLastResponseAsync(userId, conversationId, request?.Mode, cancellationToken);
        return HandleResult(result);
    }
}

public record RenameAiConversationRequest(string? Title, AiMentorMode? Mode = null);
public record RegenerateAiMessageRequest(AiMentorMode? Mode = null);
