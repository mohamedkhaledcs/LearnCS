using LearnCS.Application.Common;
using LearnCS.Application.Features.Projects.DTOs;

namespace LearnCS.Application.Features.Projects.Services;

/// <summary>
/// Inspects a learner-submitted repository or live demo link using live GitHub/Web metadata and AI semantic evaluation
/// to verify whether the link corresponds to the target project specification.
/// </summary>
public interface IProjectLinkValidatorService
{
    Task<Result<ProjectLinkValidationResultDto>> ValidateProjectLinkAsync(
        Guid projectId,
        ValidateProjectLinkRequest request,
        CancellationToken cancellationToken = default);
}
