using LearnCS.Application.Contracts.AI;
using LearnCS.Domain.Platform;
using LearnCS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/admin/ai")]
[Authorize(Roles = "Admin,SuperAdmin")]
public class AdminAiController(
    IAiRuntimeManager aiRuntimeManager,
    AppDbContext db) : ApiControllerBase
{
    [HttpGet("config")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAiConfigAndTelemetry(CancellationToken cancellationToken)
    {
        var snapshot = await aiRuntimeManager.GetSnapshotAsync(cancellationToken);

        var totalConversations = await db.AiConversations.AsNoTracking().CountAsync(cancellationToken);
        var assistantMsgs = await db.AiMessages
            .AsNoTracking()
            .Where(m => m.Role == AiMessageRole.Assistant)
            .Select(m => new
            {
                m.ModelUsed,
                m.InputTokens,
                m.OutputTokens,
                m.CreatedAt
            })
            .ToListAsync(cancellationToken);

        var cutoff24h = DateTime.UtcNow.AddHours(-24);
        var totalReplies = assistantMsgs.Count;
        var replies24h = assistantMsgs.Count(m => m.CreatedAt >= cutoff24h);
        var totalTokens = assistantMsgs.Sum(m => (long)(m.InputTokens ?? 0) + (m.OutputTokens ?? 0));

        var modelBreakdown = assistantMsgs
            .GroupBy(m => string.IsNullOrWhiteSpace(m.ModelUsed) ? "unknown" : m.ModelUsed!)
            .Select(g => new
            {
                Model = g.Key,
                Count = g.Count(),
                Tokens = g.Sum(x => (long)(x.InputTokens ?? 0) + (x.OutputTokens ?? 0))
            })
            .OrderByDescending(x => x.Count)
            .Take(8)
            .ToList();

        return Ok(new
        {
            Snapshot = snapshot,
            Usage = new
            {
                TotalConversations = totalConversations,
                TotalAssistantReplies = totalReplies,
                RepliesLast24Hours = replies24h,
                TotalTokensUsed = totalTokens,
                ModelBreakdown = modelBreakdown
            }
        });
    }

    [HttpPut("config")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> UpdateAiConfig(
        [FromBody] UpdateAiRuntimeConfigRequest request,
        CancellationToken cancellationToken)
    {
        var actorId = GetUserId();
        var updated = await aiRuntimeManager.SaveConfigAsync(
            request,
            actorId == Guid.Empty ? null : actorId,
            cancellationToken);

        return Ok(updated);
    }

    [HttpPost("reset-breakers")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> ResetCircuitBreakers(CancellationToken cancellationToken)
    {
        await aiRuntimeManager.ResetCircuitBreakersAsync();
        var updated = await aiRuntimeManager.GetSnapshotAsync(cancellationToken);
        return Ok(updated);
    }

    [HttpPost("test")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> TestAiPipeline(
        [FromQuery] int? layer = null,
        CancellationToken cancellationToken = default)
    {
        var results = await aiRuntimeManager.TestPipelineAsync(layer, cancellationToken);
        var updated = await aiRuntimeManager.GetSnapshotAsync(cancellationToken);
        return Ok(new
        {
            Results = results,
            Snapshot = updated
        });
    }
}
