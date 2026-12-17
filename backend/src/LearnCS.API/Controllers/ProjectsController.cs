using LearnCS.Application.Common;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Application.Features.Projects.DTOs;
using LearnCS.Application.Features.Projects.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/projects")]
public class ProjectsController(
    IProjectService projectService,
    IProjectLinkValidatorService? linkValidator = null,
    ISubscriptionQuotaService? quotaService = null) : ApiControllerBase
{
    /// <summary>
    /// Retrieves all published practical projects for course catalogue discovery.
    /// </summary>
    [HttpGet]
    [AllowAnonymous]
    [ProducesResponseType(typeof(IReadOnlyList<ProjectSummaryDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetPublishedProjects(CancellationToken cancellationToken)
    {
        var result = await projectService.GetPublishedProjectsAsync(cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Retrieves all project submissions for the current authenticated learner across all practical projects.
    /// </summary>
    [HttpGet("my-submissions")]
    [Authorize]
    [ProducesResponseType(typeof(IReadOnlyList<ProjectSubmissionDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetMySubmissions(CancellationToken cancellationToken)
    {
        var result = await projectService.GetMySubmissionsAsync(GetUserId(), cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Retrieves full details, instructions, and required concepts for a specific practical project by slug.
    /// </summary>
    [HttpGet("{slug}")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(ProjectDetailsDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetProjectBySlug(
        [FromRoute] string slug,
        CancellationToken cancellationToken)
    {
        var result = await projectService.GetProjectBySlugAsync(slug, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Retrieves the current authenticated learner's submission status for a specific project.
    /// </summary>
    [HttpGet("{id:guid}/my-submission")]
    [Authorize]
    [ProducesResponseType(typeof(ProjectSubmissionDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetMySubmissionForProject(
        [FromRoute] Guid id,
        CancellationToken cancellationToken)
    {
        var result = await projectService.GetMySubmissionForProjectAsync(GetUserId(), id, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Validates a learner-provided repository or live URL using live metadata and AI semantic verification
    /// against the target project blueprint.
    /// </summary>
    [HttpPost("{id:guid}/validate-link")]
    [Authorize]
    [ProducesResponseType(typeof(ProjectLinkValidationResultDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> ValidateProjectLink(
        [FromRoute] Guid id,
        [FromBody] ValidateProjectLinkRequest request,
        CancellationToken cancellationToken)
    {
        if (GetUserId() == Guid.Empty)
        {
            return HandleResult(Result<ProjectLinkValidationResultDto>.Failure("Invalid user identifier context.", "UNAUTHORIZED"));
        }

        if (linkValidator == null)
        {
            return BadRequest(new ProblemDetails { Title = "Project link validator service is unavailable.", Status = 400 });
        }

        var result = await linkValidator.ValidateProjectLinkAsync(id, request, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Submits or updates a practical project repository/demo submission for the current authenticated learner.
    /// Blocks confirmed 404 or mismatched project links when AI/repository verification runs.
    /// </summary>
    [HttpPost("{id:guid}/submit")]
    [Authorize]
    [ProducesResponseType(typeof(ProjectSubmissionDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> SubmitProject(
        [FromRoute] Guid id,
        [FromBody] SubmitProjectRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var isElevated = User.IsInRole("Admin") || User.IsInRole("SuperAdmin") || User.IsInRole("ContentManager");
        if (userId != Guid.Empty && !isElevated && quotaService != null)
        {
            var projectLookup = await projectService.GetProjectByIdAsync(id, cancellationToken);
            if (projectLookup.IsSuccess && projectLookup.Value != null)
            {
                var entitlements = await quotaService.GetEntitlementsAsync(userId, false, cancellationToken);
                var diff = projectLookup.Value.Difficulty;
                if (string.Equals(diff, "Intermediate", StringComparison.OrdinalIgnoreCase) && !entitlements.AllowIntermediateProjects)
                {
                    return StatusCode(StatusCodes.Status403Forbidden, new
                    {
                        code = "SUBSCRIPTION_TIER_REQUIRED",
                        requiredPlan = "plan-mini",
                        message = "Intermediate practical projects require Mini, Ready, or High plan."
                    });
                }
                if (string.Equals(diff, "Advanced", StringComparison.OrdinalIgnoreCase) && !entitlements.AllowAdvancedProjects)
                {
                    return StatusCode(StatusCodes.Status403Forbidden, new
                    {
                        code = "SUBSCRIPTION_TIER_REQUIRED",
                        requiredPlan = "plan-ready",
                        message = "Advanced practical projects require Ready or High plan."
                    });
                }
            }
        }

        if (userId != Guid.Empty && linkValidator != null && (!string.IsNullOrWhiteSpace(request.RepositoryUrl) || !string.IsNullOrWhiteSpace(request.LiveUrl)))
        {
            var check = await linkValidator.ValidateProjectLinkAsync(
                id,
                new ValidateProjectLinkRequest(request.RepositoryUrl, request.LiveUrl, request.Notes),
                cancellationToken);

            if (check.IsSuccess && check.Value != null)
            {
                var v = check.Value;
                if (!v.IsValidUrl)
                {
                    return HandleResult(Result<ProjectSubmissionDto>.Failure(v.ExplanationEn, "INVALID_INPUT"));
                }

                if (string.Equals(v.Verdict, "mismatch", StringComparison.OrdinalIgnoreCase) ||
                    (string.Equals(v.Verdict, "unreachable", StringComparison.OrdinalIgnoreCase) &&
                     v.ExplanationEn.Contains("404", StringComparison.OrdinalIgnoreCase)))
                {
                    return HandleResult(Result<ProjectSubmissionDto>.Failure(
                        $"{v.ExplanationEn} | {v.ExplanationAr}",
                        "PROJECT_LINK_MISMATCH"));
                }
            }
        }

        var result = await projectService.SubmitProjectAsync(userId, id, request, cancellationToken);
        return HandleResult(result);
    }
}
