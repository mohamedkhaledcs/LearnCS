using System.Text;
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
    AppDbContext db,
    ILocalModelStudioService? localModelStudio = null,
    ISftDatasetExporter? sftExporter = null) : ApiControllerBase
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

    [HttpGet("ollama/inspect")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> InspectOllama(
        [FromQuery] string? endpoint = null,
        CancellationToken cancellationToken = default)
    {
        if (localModelStudio == null)
        {
            return Ok(new OllamaInspectionDto(false, endpoint ?? "http://localhost:11434", false, "learncs-mentor:latest", "Local model studio service unavailable.", Array.Empty<OllamaModelInfoDto>()));
        }

        var res = await localModelStudio.InspectOllamaAsync(endpoint, cancellationToken);
        return Ok(res);
    }

    [HttpPost("ollama/build-model")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> BuildCustomLearnCsModel(
        [FromBody] BuildOllamaModelRequest request,
        CancellationToken cancellationToken)
    {
        if (localModelStudio == null)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new { message = "Local model studio service unavailable." });
        }

        var result = await localModelStudio.BuildCustomLearnCsModelAsync(
            request?.BaseModel ?? "qwen2.5-coder:7b",
            string.IsNullOrWhiteSpace(request?.CustomModelName) ? "learncs-mentor:latest" : request!.CustomModelName!,
            request?.Endpoint,
            cancellationToken);

        return Ok(result);
    }

    [HttpPost("ollama/pull-model")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> PullOllamaModel(
        [FromBody] PullOllamaModelRequest request,
        CancellationToken cancellationToken)
    {
        if (localModelStudio == null)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new { message = "Local model studio service unavailable." });
        }

        var (ok, message) = await localModelStudio.PullBaseModelAsync(request?.ModelName ?? "", request?.Endpoint, cancellationToken);
        return Ok(new { Succeeded = ok, Message = message });
    }

    [HttpGet("dataset/stats")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetDatasetStats(CancellationToken cancellationToken)
    {
        if (sftExporter == null)
        {
            return Ok(new SftDatasetStatsDto(0, 0, 0, 0));
        }

        var stats = await sftExporter.GetStatsAsync(cancellationToken);
        return Ok(stats);
    }

    [HttpGet("dataset/export")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> ExportFineTuningDataset(
        [FromQuery] string format = "chatml",
        [FromQuery] int maxExamples = 10000,
        CancellationToken cancellationToken = default)
    {
        if (sftExporter == null)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new { message = "Dataset exporter service unavailable." });
        }

        var jsonl = await sftExporter.ExportJsonlAsync(format, Math.Clamp(maxExamples, 10, 20000), cancellationToken);
        var bytes = Encoding.UTF8.GetBytes(jsonl);
        var cleanFormat = string.Equals(format, "sharegpt", StringComparison.OrdinalIgnoreCase) ? "sharegpt" : "chatml";
        return File(bytes, "application/x-ndjson", $"learncs_sft_{cleanFormat}.jsonl");
    }
}

public record BuildOllamaModelRequest(string BaseModel, string? CustomModelName = null, string? Endpoint = null);
public record PullOllamaModelRequest(string ModelName, string? Endpoint = null);
