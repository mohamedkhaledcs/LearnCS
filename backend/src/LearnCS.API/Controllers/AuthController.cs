using LearnCS.Application.Features.Auth.DTOs;
using LearnCS.Application.Features.Auth.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(IAuthService authService, IOAuthService? oauthService = null) : ApiControllerBase
{
    /// <summary>
    /// Self-registers a new learner account with default User (Learner) role.
    /// </summary>
    [HttpPost("register")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(AuthResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request, CancellationToken cancellationToken)
    {
        var result = await authService.RegisterAsync(request, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Authenticates user credentials and issues access & refresh tokens.
    /// </summary>
    [HttpPost("login")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(AuthResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Login([FromBody] LoginRequest request, CancellationToken cancellationToken)
    {
        var result = await authService.LoginAsync(request, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Renews an expired access token using a valid refresh token.
    /// </summary>
    [HttpPost("refresh-token")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(AuthResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> RefreshToken([FromBody] RefreshTokenRequest request, CancellationToken cancellationToken)
    {
        var result = await authService.RefreshTokenAsync(request, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Lists public OAuth 2.0 providers (Google, GitHub) and whether each is currently configured & enabled.
    /// </summary>
    [HttpGet("oauth/providers")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(IReadOnlyList<OAuthProviderPublicDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetOAuthProviders(CancellationToken cancellationToken)
    {
        if (oauthService == null)
        {
            return Ok(Array.Empty<OAuthProviderPublicDto>());
        }

        var providers = await oauthService.GetPublicProvidersAsync(cancellationToken);
        return Ok(providers);
    }

    /// <summary>
    /// Builds a signed, CSRF-protected OAuth 2.0 authorization URL for Google or GitHub.
    /// </summary>
    [HttpGet("oauth/{provider}/url")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(OAuthAuthorizationUrlDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> GetOAuthAuthorizeUrl(
        string provider,
        [FromQuery] string redirectUri,
        [FromQuery] string? returnUrl,
        CancellationToken cancellationToken)
    {
        if (oauthService == null)
        {
            return StatusCode(503, new ProblemDetails
            {
                Title = "Service Unavailable",
                Detail = "OAuth service is not registered.",
                Status = 503
            });
        }

        var result = await oauthService.BuildAuthorizationUrlAsync(provider, redirectUri, returnUrl, cancellationToken);
        return HandleResult(result);
    }

    /// <summary>
    /// Exchanges an OAuth authorization code + verified state token and issues LearnCS JWT credentials.
    /// </summary>
    [HttpPost("oauth/{provider}/callback")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(OAuthLoginResultDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> HandleOAuthCallback(
        string provider,
        [FromBody] OAuthCallbackRequest request,
        CancellationToken cancellationToken)
    {
        if (oauthService == null)
        {
            return StatusCode(503, new ProblemDetails
            {
                Title = "Service Unavailable",
                Detail = "OAuth service is not registered.",
                Status = 503
            });
        }

        var result = await oauthService.ExchangeCodeAndSignInAsync(provider, request, cancellationToken);
        return HandleResult(result);
    }
}
