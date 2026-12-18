using LearnCS.Application.Common;

namespace LearnCS.Application.Contracts.Subscriptions;

public record LocalizedLabel(string En, string Ar);

public record PaymentMethodPublicDto(
    string Id,
    LocalizedLabel Title,
    string Region,
    LocalizedLabel AccountLabel,
    string AccountValue,
    LocalizedLabel Instructions,
    bool RequiresProof,
    bool IsConfigured,
    bool AutomatedAvailable,
    string GatewayKind,
    bool SandboxMode,
    decimal EgpExchangeRate
);

public record ManualPayoutChannelDto(
    bool Enabled,
    string AccountValue,
    string? CustomInstructionsEn = null,
    string? CustomInstructionsAr = null
);

public record PayPalGatewayAdminDto(
    bool Enabled,
    bool SandboxMode,
    string MerchantEmail,
    string ClientId,
    bool HasClientSecret,
    string? ClientSecretMasked,
    string Source
);

public record PaymobGatewayAdminDto(
    bool Enabled,
    string ApiBaseUrl,
    bool HasApiKey,
    string? ApiKeyMasked,
    bool HasHmacSecret,
    string? HmacSecretMasked,
    string CardIntegrationId,
    string WalletIntegrationId,
    string KioskIntegrationId,
    string IframeId,
    decimal EgpExchangeRate,
    string Source
);

public record PaymentAdminConfigDto(
    ManualPayoutChannelDto Fawry,
    ManualPayoutChannelDto InstaPay,
    ManualPayoutChannelDto VodafoneCash,
    ManualPayoutChannelDto Airtm,
    PayPalGatewayAdminDto PayPal,
    PaymobGatewayAdminDto Paymob,
    DateTime? UpdatedAtUtc
);

public record UpdateManualChannelRequest(
    bool Enabled,
    string? AccountValue,
    string? CustomInstructionsEn = null,
    string? CustomInstructionsAr = null
);

public record UpdatePayPalGatewayRequest(
    bool Enabled,
    bool SandboxMode,
    string? MerchantEmail,
    string? ClientId,
    string? ClientSecret,
    bool ClearClientSecret = false
);

public record UpdatePaymobGatewayRequest(
    bool Enabled,
    string? ApiBaseUrl = null,
    string? ApiKey = null,
    string? HmacSecret = null,
    string? CardIntegrationId = null,
    string? WalletIntegrationId = null,
    string? KioskIntegrationId = null,
    string? IframeId = null,
    decimal? EgpExchangeRate = null,
    bool ClearApiKey = false,
    bool ClearHmacSecret = false
);

public record UpdatePaymentAdminConfigRequest(
    UpdateManualChannelRequest? Fawry,
    UpdateManualChannelRequest? InstaPay,
    UpdateManualChannelRequest? VodafoneCash,
    UpdateManualChannelRequest? Airtm,
    UpdatePayPalGatewayRequest? PayPal,
    UpdatePaymobGatewayRequest? Paymob
);

public record CreatePayPalOrderRequest(
    string PlanId,
    string BillingInterval = "Monthly",
    string? PromoCode = null,
    string ReturnUrl = "",
    string CancelUrl = ""
);

public record PayPalOrderCreatedDto(
    Guid RequestId,
    string OrderReference,
    string PayPalOrderId,
    string ApprovalUrl,
    decimal FinalPriceUsd,
    bool SandboxMode
);

public record CapturePayPalOrderRequest(
    string PayPalOrderId
);

public record PayPalCaptureResultDto(
    Guid RequestId,
    string OrderReference,
    string PayPalOrderId,
    string CaptureId,
    string PlanId,
    string Status,
    string Message
);

public record InitiatePaymobCheckoutRequest(
    string PlanId,
    string BillingInterval = "Monthly",
    string Channel = "Card",
    string? PromoCode = null,
    string? WalletPhoneNumber = null,
    string? RedirectionUrl = null
);

public record PaymobCheckoutResultDto(
    Guid RequestId,
    string OrderReference,
    long PaymobOrderId,
    string Channel,
    decimal AmountEgp,
    string? IframeUrl,
    string? WalletRedirectUrl,
    string? KioskBillReference,
    string Message
);

public interface IBillingGatewayService
{
    Task<IReadOnlyList<PaymentMethodPublicDto>> GetPublicPaymentMethodsAsync(CancellationToken cancellationToken = default);

    Task<PaymentAdminConfigDto> GetAdminConfigAsync(CancellationToken cancellationToken = default);

    Task<PaymentAdminConfigDto> UpdateAdminConfigAsync(
        UpdatePaymentAdminConfigRequest request,
        Guid actorUserId,
        CancellationToken cancellationToken = default);

    Task<Result<PayPalOrderCreatedDto>> CreatePayPalOrderAsync(
        Guid userId,
        CreatePayPalOrderRequest request,
        CancellationToken cancellationToken = default);

    Task<Result<PayPalCaptureResultDto>> CapturePayPalOrderAsync(
        Guid userId,
        string payPalOrderId,
        CancellationToken cancellationToken = default);

    Task<Result<PaymobCheckoutResultDto>> InitiatePaymobCheckoutAsync(
        Guid userId,
        InitiatePaymobCheckoutRequest request,
        CancellationToken cancellationToken = default);

    Task<Result<bool>> ProcessPaymobWebhookAsync(
        string rawBodyJson,
        string? hmacQueryParam,
        CancellationToken cancellationToken = default);
}
