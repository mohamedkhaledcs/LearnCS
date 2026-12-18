using LearnCS.Application.Common;
using LearnCS.Application.Features.Auth.DTOs;

namespace LearnCS.Application.Features.Auth.Services;

/// <summary>
/// Server-backed OAuth 2.0 Authorization Code flow service supporting Google & GitHub.
/// </summary>
public interface IOAuthService
{
    Task<IReadOnlyList<OAuthProviderPublicDto>> GetPublicProvidersAsync(CancellationToken cancellationToken = default);

    Task<Result<OAuthAuthorizationUrlDto>> BuildAuthorizationUrlAsync(
        string provider,
        string redirectUri,
        string? returnUrl = null,
        CancellationToken cancellationToken = default);

    Task<Result<OAuthLoginResultDto>> ExchangeCodeAndSignInAsync(
        string provider,
        OAuthCallbackRequest request,
        CancellationToken cancellationToken = default);

    Task<OAuthAdminConfigDto> GetAdminConfigAsync(CancellationToken cancellationToken = default);

    Task<OAuthAdminConfigDto> UpdateAdminConfigAsync(
        UpdateOAuthAdminConfigRequest request,
        Guid actorUserId,
        CancellationToken cancellationToken = default);
}
