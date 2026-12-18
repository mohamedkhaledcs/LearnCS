using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Application.Features.Auth.DTOs;
using LearnCS.Application.Features.Auth.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/admin/integrations")]
[Authorize(Roles = "Admin,SuperAdmin")]
public class AdminIntegrationsController(
    IOAuthService oauthService,
    IBillingGatewayService billingGatewayService) : ApiControllerBase
{
    [HttpGet("oauth")]
    [ProducesResponseType(typeof(OAuthAdminConfigDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetOAuthConfig(CancellationToken cancellationToken)
    {
        var dto = await oauthService.GetAdminConfigAsync(cancellationToken);
        return Ok(dto);
    }

    [HttpPut("oauth")]
    [ProducesResponseType(typeof(OAuthAdminConfigDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> UpdateOAuthConfig(
        [FromBody] UpdateOAuthAdminConfigRequest request,
        CancellationToken cancellationToken)
    {
        var dto = await oauthService.UpdateAdminConfigAsync(request, GetUserId(), cancellationToken);
        return Ok(dto);
    }

    [HttpGet("payments")]
    [ProducesResponseType(typeof(PaymentAdminConfigDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetPaymentConfig(CancellationToken cancellationToken)
    {
        var dto = await billingGatewayService.GetAdminConfigAsync(cancellationToken);
        return Ok(dto);
    }

    [HttpPut("payments")]
    [ProducesResponseType(typeof(PaymentAdminConfigDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> UpdatePaymentConfig(
        [FromBody] UpdatePaymentAdminConfigRequest request,
        CancellationToken cancellationToken)
    {
        var dto = await billingGatewayService.UpdateAdminConfigAsync(request, GetUserId(), cancellationToken);
        return Ok(dto);
    }
}
