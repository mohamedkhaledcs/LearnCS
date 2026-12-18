using System.Globalization;
using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using LearnCS.Application.Common;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Domain.Identity;
using LearnCS.Domain.Platform;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace LearnCS.Infrastructure.Subscriptions;

internal sealed class BillingGatewayService(
    AppDbContext db,
    IConfiguration configuration) : IBillingGatewayService
{
    public const string RuntimeSettingKey = "billing.payment.config";
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromSeconds(25) };

    private sealed class StoredManualChannel
    {
        public bool Enabled { get; set; } = true;
        public string AccountValue { get; set; } = string.Empty;
        public string? CustomInstructionsEn { get; set; }
        public string? CustomInstructionsAr { get; set; }
    }

    private sealed class StoredPayPalConfig
    {
        public bool Enabled { get; set; } = true;
        public bool SandboxMode { get; set; } = true;
        public string MerchantEmail { get; set; } = string.Empty;
        public string ClientId { get; set; } = string.Empty;
        public string? ClientSecret { get; set; }
    }

    private sealed class StoredPaymobConfig
    {
        public bool Enabled { get; set; }
        public string ApiBaseUrl { get; set; } = "https://accept.paymob.com";
        public string? ApiKey { get; set; }
        public string? HmacSecret { get; set; }
        public string CardIntegrationId { get; set; } = string.Empty;
        public string WalletIntegrationId { get; set; } = string.Empty;
        public string KioskIntegrationId { get; set; } = string.Empty;
        public string IframeId { get; set; } = string.Empty;
        public decimal EgpExchangeRate { get; set; } = 50m;
    }

    private sealed class StoredBillingConfig
    {
        public StoredManualChannel? Fawry { get; set; }
        public StoredManualChannel? InstaPay { get; set; }
        public StoredManualChannel? VodafoneCash { get; set; }
        public StoredManualChannel? Airtm { get; set; }
        public StoredPayPalConfig? PayPal { get; set; }
        public StoredPaymobConfig? Paymob { get; set; }
    }

    private sealed record EffectiveBillingSpec(
        StoredManualChannel Fawry,
        StoredManualChannel InstaPay,
        StoredManualChannel VodafoneCash,
        StoredManualChannel Airtm,
        StoredPayPalConfig PayPal,
        StoredPaymobConfig Paymob,
        string PayPalSource,
        string PaymobSource,
        DateTime? UpdatedAtUtc
    );

    public async Task<IReadOnlyList<PaymentMethodPublicDto>> GetPublicPaymentMethodsAsync(
        CancellationToken cancellationToken = default)
    {
        var spec = await LoadEffectiveConfigAsync(cancellationToken);

        var payPalAutomated = spec.PayPal.Enabled
            && !string.IsNullOrWhiteSpace(spec.PayPal.ClientId)
            && !string.IsNullOrWhiteSpace(spec.PayPal.ClientSecret);

        var paymobBaseReady = spec.Paymob.Enabled
            && !string.IsNullOrWhiteSpace(spec.Paymob.ApiKey)
            && !string.IsNullOrWhiteSpace(spec.Paymob.HmacSecret);

        var paymobCardReady = paymobBaseReady
            && !string.IsNullOrWhiteSpace(spec.Paymob.CardIntegrationId)
            && !string.IsNullOrWhiteSpace(spec.Paymob.IframeId);

        var paymobWalletReady = paymobBaseReady && !string.IsNullOrWhiteSpace(spec.Paymob.WalletIntegrationId);
        var paymobKioskReady = paymobBaseReady && !string.IsNullOrWhiteSpace(spec.Paymob.KioskIntegrationId);

        var list = new List<PaymentMethodPublicDto>();

        if (spec.Fawry.Enabled || paymobKioskReady)
        {
            var code = spec.Fawry.AccountValue.Trim();
            var hasCode = !string.IsNullOrWhiteSpace(code);
            list.Add(new PaymentMethodPublicDto(
                Id: "Fawry",
                Title: new("Fawry Pay", "فوري باي (Fawry)"),
                Region: "Egypt (EGP)",
                AccountLabel: new("Fawry Service Code", "كود خدمة فوري"),
                AccountValue: hasCode ? code : (paymobKioskReady ? "Auto Kiosk Ref (Paymob)" : string.Empty),
                Instructions: new(
                    !string.IsNullOrWhiteSpace(spec.Fawry.CustomInstructionsEn)
                        ? spec.Fawry.CustomInstructionsEn!
                        : paymobKioskReady
                            ? "Generate an instant Fawry Kiosk bill reference via Paymob and pay at any Fawry POS outlet, or submit a manual Fawry receipt reference."
                            : hasCode
                                ? $"Visit any Fawry POS outlet or myFawry app -> Service Code {code} -> pay using your Order Reference and submit the receipt number below."
                                : "Fawry merchant code is not set yet. Configure it in Admin Portal -> Integrations.",
                    !string.IsNullOrWhiteSpace(spec.Fawry.CustomInstructionsAr)
                        ? spec.Fawry.CustomInstructionsAr!
                        : paymobKioskReady
                            ? "أنشئ رقم مرجع فوري فوري تلقائي عبر Paymob وادفع في أي ماكينة فوري للتفعيل الفوري، أو أرسل رقم الإيصال يدوياً."
                            : hasCode
                                ? $"توجه لأقرب ماكينة فوري أو تطبيق myFawry -> كود الخدمة {code} -> ادفع بالرقم المرجعي للطلب وأدخل رقم الإيصال بالأسفل."
                                : "كود خدمة فوري غير مُعدّ بعد. يمكن إضافته من لوحة الإدارة -> الربط والبوابات."
                ),
                RequiresProof: !paymobKioskReady || hasCode,
                IsConfigured: hasCode || paymobKioskReady,
                AutomatedAvailable: paymobKioskReady,
                GatewayKind: paymobKioskReady ? "paymob_kiosk" : "manual",
                SandboxMode: false,
                EgpExchangeRate: spec.Paymob.EgpExchangeRate
            ));
        }

        if (spec.InstaPay.Enabled)
        {
            var ipa = spec.InstaPay.AccountValue.Trim();
            var hasIpa = !string.IsNullOrWhiteSpace(ipa);
            list.Add(new PaymentMethodPublicDto(
                Id: "InstaPay",
                Title: new("InstaPay", "إنستا باي (InstaPay)"),
                Region: "Egypt (EGP Bank Transfer)",
                AccountLabel: new("InstaPay Address (IPA)", "عنوان الدفع (InstaPay IPA)"),
                AccountValue: ipa,
                Instructions: new(
                    !string.IsNullOrWhiteSpace(spec.InstaPay.CustomInstructionsEn)
                        ? spec.InstaPay.CustomInstructionsEn!
                        : hasIpa
                            ? $"Send the discounted total via InstaPay to {ipa}, include your Order Reference in notes, and paste the InstaPay Reference Number."
                            : "InstaPay receiving address is not set yet. Configure it in Admin Portal -> Integrations.",
                    !string.IsNullOrWhiteSpace(spec.InstaPay.CustomInstructionsAr)
                        ? spec.InstaPay.CustomInstructionsAr!
                        : hasIpa
                            ? $"حوّل المبلغ النهائي عبر إنستا باي إلى {ipa} مع كتابة الرقم المرجعي للطلب في الملاحظات ثم أدخل رقم مرجع التحويل."
                            : "عنوان إنستا باي غير مُعدّ بعد. يمكن إضافته من لوحة الإدارة -> الربط والبوابات."
                ),
                RequiresProof: true,
                IsConfigured: hasIpa,
                AutomatedAvailable: false,
                GatewayKind: "manual",
                SandboxMode: false,
                EgpExchangeRate: spec.Paymob.EgpExchangeRate
            ));
        }

        if (spec.VodafoneCash.Enabled || paymobWalletReady)
        {
            var wallet = spec.VodafoneCash.AccountValue.Trim();
            var hasWallet = !string.IsNullOrWhiteSpace(wallet);
            list.Add(new PaymentMethodPublicDto(
                Id: "VodafoneCash",
                Title: new("Vodafone / Mobile Cash", "فودافون كاش والمحافظ"),
                Region: "Egypt (Mobile Wallet)",
                AccountLabel: new("Wallet Number", "رقم المحفظة"),
                AccountValue: hasWallet ? wallet : (paymobWalletReady ? "Automated Wallet (Paymob)" : string.Empty),
                Instructions: new(
                    !string.IsNullOrWhiteSpace(spec.VodafoneCash.CustomInstructionsEn)
                        ? spec.VodafoneCash.CustomInstructionsEn!
                        : paymobWalletReady
                            ? "Pay directly with your Egyptian mobile wallet via Paymob Wallet Gateway, or send manually and paste your transaction reference."
                            : hasWallet
                                ? $"Transfer via *9*7# or Ana Vodafone to {wallet}, then enter your sender wallet number and transaction ID."
                                : "Vodafone Cash wallet number is not set yet. Configure it in Admin Portal -> Integrations.",
                    !string.IsNullOrWhiteSpace(spec.VodafoneCash.CustomInstructionsAr)
                        ? spec.VodafoneCash.CustomInstructionsAr!
                        : paymobWalletReady
                            ? "ادفع مباشرة بمحفظة الهاتف عبر بوابة Paymob للتفعيل الفوري، أو حوّل يدوياً وأدخل مرجع العملية."
                            : hasWallet
                                ? $"حوّل المبلغ عبر *9*7# أو تطبيق أنا فودافون إلى {wallet} ثم أدخل رقم محفظتك ورقم العملية."
                                : "رقم محفظة فودافون كاش غير مُعدّ بعد. يمكن إضافته من لوحة الإدارة -> الربط والبوابات."
                ),
                RequiresProof: !paymobWalletReady || hasWallet,
                IsConfigured: hasWallet || paymobWalletReady,
                AutomatedAvailable: paymobWalletReady,
                GatewayKind: paymobWalletReady ? "paymob_wallet" : "manual",
                SandboxMode: false,
                EgpExchangeRate: spec.Paymob.EgpExchangeRate
            ));
        }

        if (paymobCardReady)
        {
            list.Add(new PaymentMethodPublicDto(
                Id: "PaymobCard",
                Title: new("Visa / Mastercard (Egypt)", "بطاقة بنكية Visa / Mastercard"),
                Region: "Egypt Cards (EGP via Paymob)",
                AccountLabel: new("Gateway", "بوابة الدفع"),
                AccountValue: "Paymob Accept Secure Checkout",
                Instructions: new(
                    "Pay immediately by Visa or Mastercard via encrypted Paymob Accept checkout; subscription unlocks automatically upon confirmation.",
                    "ادفع فوراً ببطاقة فيزا أو ماستركارد عبر بوابة Paymob المشفرة ليتم تفعيل اشتراكك تلقائياً فور التأكيد."
                ),
                RequiresProof: false,
                IsConfigured: true,
                AutomatedAvailable: true,
                GatewayKind: "paymob_card",
                SandboxMode: false,
                EgpExchangeRate: spec.Paymob.EgpExchangeRate
            ));
        }

        if (spec.Airtm.Enabled)
        {
            var airtm = spec.Airtm.AccountValue.Trim();
            var hasAirtm = !string.IsNullOrWhiteSpace(airtm);
            list.Add(new PaymentMethodPublicDto(
                Id: "Airtm",
                Title: new("Airtm (Global USD / MENA)", "إيرتم (Airtm - تحويل دولي)"),
                Region: "International (USD)",
                AccountLabel: new("Airtm Account", "حساب Airtm"),
                AccountValue: airtm,
                Instructions: new(
                    !string.IsNullOrWhiteSpace(spec.Airtm.CustomInstructionsEn)
                        ? spec.Airtm.CustomInstructionsEn!
                        : hasAirtm
                            ? $"Send USD equivalent via Airtm Peer/Direct Transfer to {airtm} and enter the Airtm Transaction ID below."
                            : "Airtm account is not set yet. Configure it in Admin Portal -> Integrations.",
                    !string.IsNullOrWhiteSpace(spec.Airtm.CustomInstructionsAr)
                        ? spec.Airtm.CustomInstructionsAr!
                        : hasAirtm
                            ? $"أرسل القيمة بالدولار عبر Airtm إلى {airtm} وأدخل معرف العملية (Transaction ID) بالأسفل."
                            : "حساب Airtm غير مُعدّ بعد. يمكن إضافته من لوحة الإدارة -> الربط والبوابات."
                ),
                RequiresProof: true,
                IsConfigured: hasAirtm,
                AutomatedAvailable: false,
                GatewayKind: "manual",
                SandboxMode: false,
                EgpExchangeRate: spec.Paymob.EgpExchangeRate
            ));
        }

        if (spec.PayPal.Enabled)
        {
            var merchantEmail = spec.PayPal.MerchantEmail.Trim();
            var hasManualPayPal = !string.IsNullOrWhiteSpace(merchantEmail);
            list.Add(new PaymentMethodPublicDto(
                Id: "PayPal",
                Title: new("PayPal (Global Cards & Balance)", "باي بال (PayPal - دولي)"),
                Region: "International (USD)",
                AccountLabel: new(
                    payPalAutomated ? "PayPal Express Checkout" : "PayPal Merchant Email",
                    payPalAutomated ? "دفع فوري عبر PayPal" : "حساب PayPal التجاري"
                ),
                AccountValue: payPalAutomated
                    ? (spec.PayPal.SandboxMode ? "PayPal Sandbox Checkout" : "PayPal Live Checkout")
                    : merchantEmail,
                Instructions: new(
                    payPalAutomated
                        ? "Proceed to PayPal's encrypted checkout to verify and activate your subscription immediately."
                        : hasManualPayPal
                            ? $"Complete PayPal payment to {merchantEmail} with your Order Reference in notes, then enter the PayPal Transaction ID."
                            : "PayPal credentials/email are not configured yet. Configure them in Admin Portal -> Integrations.",
                    payPalAutomated
                        ? "انتقل إلى صفحة PayPal الآمنة للدفع والتفعيل الفوري التلقائي لاشتراكك."
                        : hasManualPayPal
                            ? $"أتمم الدفع عبر PayPal إلى {merchantEmail} مع كتابة الرقم المرجعي للطلب ثم أدخل رقم المعاملة بالأسفل."
                            : "بيانات PayPal غير مُعدّة بعد. يمكن إضافتها من لوحة الإدارة -> الربط والبوابات."
                ),
                RequiresProof: !payPalAutomated,
                IsConfigured: payPalAutomated || hasManualPayPal,
                AutomatedAvailable: payPalAutomated,
                GatewayKind: payPalAutomated ? "paypal" : "manual",
                SandboxMode: spec.PayPal.SandboxMode,
                EgpExchangeRate: spec.Paymob.EgpExchangeRate
            ));
        }

        return list;
    }

    public async Task<PaymentAdminConfigDto> GetAdminConfigAsync(CancellationToken cancellationToken = default)
    {
        var spec = await LoadEffectiveConfigAsync(cancellationToken);
        return ToAdminDto(spec);
    }

    public async Task<PaymentAdminConfigDto> UpdateAdminConfigAsync(
        UpdatePaymentAdminConfigRequest request,
        Guid actorUserId,
        CancellationToken cancellationToken = default)
    {
        var (current, _) = await PlatformSettingStore.GetAsync<StoredBillingConfig>(db, RuntimeSettingKey, cancellationToken);
        current ??= new StoredBillingConfig();

        if (request.Fawry != null) current.Fawry = MergeManual(current.Fawry, request.Fawry);
        if (request.InstaPay != null) current.InstaPay = MergeManual(current.InstaPay, request.InstaPay);
        if (request.VodafoneCash != null) current.VodafoneCash = MergeManual(current.VodafoneCash, request.VodafoneCash);
        if (request.Airtm != null) current.Airtm = MergeManual(current.Airtm, request.Airtm);

        if (request.PayPal != null)
        {
            var prev = current.PayPal ?? new StoredPayPalConfig();
            string? nextSecret = request.PayPal.ClearClientSecret
                ? null
                : (!string.IsNullOrWhiteSpace(request.PayPal.ClientSecret)
                    ? request.PayPal.ClientSecret.Trim()
                    : prev.ClientSecret);

            current.PayPal = new StoredPayPalConfig
            {
                Enabled = request.PayPal.Enabled,
                SandboxMode = request.PayPal.SandboxMode,
                MerchantEmail = request.PayPal.MerchantEmail != null ? request.PayPal.MerchantEmail.Trim() : prev.MerchantEmail,
                ClientId = request.PayPal.ClientId != null ? request.PayPal.ClientId.Trim() : prev.ClientId,
                ClientSecret = nextSecret
            };
        }

        if (request.Paymob != null)
        {
            var prev = current.Paymob ?? new StoredPaymobConfig();
            string? nextApiKey = request.Paymob.ClearApiKey
                ? null
                : (!string.IsNullOrWhiteSpace(request.Paymob.ApiKey)
                    ? request.Paymob.ApiKey.Trim()
                    : prev.ApiKey);

            string? nextHmac = request.Paymob.ClearHmacSecret
                ? null
                : (!string.IsNullOrWhiteSpace(request.Paymob.HmacSecret)
                    ? request.Paymob.HmacSecret.Trim()
                    : prev.HmacSecret);

            current.Paymob = new StoredPaymobConfig
            {
                Enabled = request.Paymob.Enabled,
                ApiBaseUrl = string.IsNullOrWhiteSpace(request.Paymob.ApiBaseUrl)
                    ? (string.IsNullOrWhiteSpace(prev.ApiBaseUrl) ? "https://accept.paymob.com" : prev.ApiBaseUrl)
                    : request.Paymob.ApiBaseUrl.Trim().TrimEnd('/'),
                ApiKey = nextApiKey,
                HmacSecret = nextHmac,
                CardIntegrationId = request.Paymob.CardIntegrationId != null ? request.Paymob.CardIntegrationId.Trim() : prev.CardIntegrationId,
                WalletIntegrationId = request.Paymob.WalletIntegrationId != null ? request.Paymob.WalletIntegrationId.Trim() : prev.WalletIntegrationId,
                KioskIntegrationId = request.Paymob.KioskIntegrationId != null ? request.Paymob.KioskIntegrationId.Trim() : prev.KioskIntegrationId,
                IframeId = request.Paymob.IframeId != null ? request.Paymob.IframeId.Trim() : prev.IframeId,
                EgpExchangeRate = request.Paymob.EgpExchangeRate is > 1m and <= 500m
                    ? request.Paymob.EgpExchangeRate.Value
                    : (prev.EgpExchangeRate > 0m ? prev.EgpExchangeRate : 50m)
            };
        }

        await PlatformSettingStore.UpsertAsync(db, RuntimeSettingKey, current, actorUserId, cancellationToken);
        db.AuditLogs.Add(AuditLog.Create(
            "BillingConfigUpdated",
            "PlatformSetting",
            actorUserId,
            actorUserId: actorUserId,
            details: "Updated billing accounts and payment gateway settings."));
        await db.SaveChangesAsync(cancellationToken);

        return await GetAdminConfigAsync(cancellationToken);
    }

    public async Task<Result<PayPalOrderCreatedDto>> CreatePayPalOrderAsync(
        Guid userId,
        CreatePayPalOrderRequest request,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty) return Result<PayPalOrderCreatedDto>.Failure("Unauthorized.", "UNAUTHORIZED");

        var spec = await LoadEffectiveConfigAsync(cancellationToken);
        if (!spec.PayPal.Enabled || string.IsNullOrWhiteSpace(spec.PayPal.ClientId) || string.IsNullOrWhiteSpace(spec.PayPal.ClientSecret))
        {
            return Result<PayPalOrderCreatedDto>.Failure(
                "Automated PayPal Checkout is not configured yet. Configure Client ID & Secret in Admin Portal -> Integrations.",
                "GATEWAY_NOT_CONFIGURED");
        }

        var prep = await PreparePendingCheckoutRequestAsync(
            userId, request.PlanId, request.BillingInterval, request.PromoCode, "PayPal", cancellationToken);
        if (!prep.IsSuccess)
        {
            return Result<PayPalOrderCreatedDto>.Failure(prep.ErrorMessage!, prep.ErrorCode ?? "INVALID_INPUT");
        }

        var (subReq, plan) = prep.Value;
        var baseUrl = GetPayPalBaseUrl(spec.PayPal.SandboxMode);

        try
        {
            var accessToken = await GetPayPalAccessTokenAsync(baseUrl, spec.PayPal.ClientId, spec.PayPal.ClientSecret!, cancellationToken);
            var returnUrl = string.IsNullOrWhiteSpace(request.ReturnUrl) ? "http://localhost:3000/plans" : request.ReturnUrl.Trim();
            var cancelUrl = string.IsNullOrWhiteSpace(request.CancelUrl) ? "http://localhost:3000/plans?cancelled=true" : request.CancelUrl.Trim();

            var orderBody = new
            {
                intent = "CAPTURE",
                purchase_units = new[]
                {
                    new
                    {
                        reference_id = subReq.OrderReference,
                        custom_id = subReq.OrderReference,
                        description = $"LearnCS {plan.Name} ({subReq.BillingInterval})",
                        amount = new
                        {
                            currency_code = "USD",
                            value = subReq.FinalPrice.ToString("0.00", CultureInfo.InvariantCulture)
                        }
                    }
                },
                payment_source = new
                {
                    paypal = new
                    {
                        experience_context = new
                        {
                            brand_name = "LearnCS",
                            user_action = "PAY_NOW",
                            return_url = returnUrl,
                            cancel_url = cancelUrl
                        }
                    }
                }
            };

            using var reqMsg = new HttpRequestMessage(HttpMethod.Post, $"{baseUrl}/v2/checkout/orders")
            {
                Content = new StringContent(JsonSerializer.Serialize(orderBody), Encoding.UTF8, "application/json")
            };
            reqMsg.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
            reqMsg.Headers.Add("PayPal-Request-Id", subReq.OrderReference);

            using var res = await Http.SendAsync(reqMsg, cancellationToken);
            var resJson = await res.Content.ReadAsStringAsync(cancellationToken);
            if (!res.IsSuccessStatusCode)
            {
                return Result<PayPalOrderCreatedDto>.Failure(
                    $"PayPal order creation failed (HTTP {(int)res.StatusCode}).",
                    "GATEWAY_ERROR");
            }

            using var doc = JsonDocument.Parse(resJson);
            var ppOrderId = doc.RootElement.TryGetProperty("id", out var idEl) ? idEl.GetString() : null;
            string? approveUrl = null;
            if (doc.RootElement.TryGetProperty("links", out var linksEl) && linksEl.ValueKind == JsonValueKind.Array)
            {
                foreach (var link in linksEl.EnumerateArray())
                {
                    var rel = link.TryGetProperty("rel", out var relEl) ? relEl.GetString() : null;
                    if (rel is "payer-action" or "approve")
                    {
                        approveUrl = link.TryGetProperty("href", out var hrefEl) ? hrefEl.GetString() : null;
                        if (approveUrl != null) break;
                    }
                }
            }

            if (string.IsNullOrWhiteSpace(ppOrderId) || string.IsNullOrWhiteSpace(approveUrl))
            {
                return Result<PayPalOrderCreatedDto>.Failure("PayPal did not return an approval link.", "GATEWAY_ERROR");
            }

            subReq.UpdatePaymentSubmission("PayPal", $"PP_ORDER:{ppOrderId}", $"Initiated automated PayPal Checkout ({ppOrderId}).");
            await db.SaveChangesAsync(cancellationToken);

            return Result<PayPalOrderCreatedDto>.Success(new PayPalOrderCreatedDto(
                subReq.Id,
                subReq.OrderReference,
                ppOrderId,
                approveUrl,
                subReq.FinalPrice,
                spec.PayPal.SandboxMode));
        }
        catch (Exception ex)
        {
            return Result<PayPalOrderCreatedDto>.Failure($"PayPal checkout error: {ex.Message}", "GATEWAY_ERROR");
        }
    }

    public async Task<Result<PayPalCaptureResultDto>> CapturePayPalOrderAsync(
        Guid userId,
        string payPalOrderId,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty) return Result<PayPalCaptureResultDto>.Failure("Unauthorized.", "UNAUTHORIZED");
        if (string.IsNullOrWhiteSpace(payPalOrderId))
            return Result<PayPalCaptureResultDto>.Failure("PayPal order ID is required.", "INVALID_INPUT");

        var spec = await LoadEffectiveConfigAsync(cancellationToken);
        if (!spec.PayPal.Enabled || string.IsNullOrWhiteSpace(spec.PayPal.ClientId) || string.IsNullOrWhiteSpace(spec.PayPal.ClientSecret))
        {
            return Result<PayPalCaptureResultDto>.Failure("PayPal gateway is not configured.", "GATEWAY_NOT_CONFIGURED");
        }

        var cleanOrderId = payPalOrderId.Trim();
        var pendingReq = await db.SubscriptionRequests
            .FirstOrDefaultAsync(
                r => r.UserId == userId
                     && r.Status == SubscriptionRequestStatus.PendingApproval
                     && r.PaymentReference == $"PP_ORDER:{cleanOrderId}",
                cancellationToken);

        if (pendingReq == null)
        {
            return Result<PayPalCaptureResultDto>.Failure(
                "No pending PayPal checkout order was found for your account.",
                "NOT_FOUND");
        }

        var baseUrl = GetPayPalBaseUrl(spec.PayPal.SandboxMode);

        try
        {
            var accessToken = await GetPayPalAccessTokenAsync(baseUrl, spec.PayPal.ClientId, spec.PayPal.ClientSecret!, cancellationToken);
            using var reqMsg = new HttpRequestMessage(HttpMethod.Post, $"{baseUrl}/v2/checkout/orders/{Uri.EscapeDataString(cleanOrderId)}/capture")
            {
                Content = new StringContent("{}", Encoding.UTF8, "application/json")
            };
            reqMsg.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);

            using var res = await Http.SendAsync(reqMsg, cancellationToken);
            var resJson = await res.Content.ReadAsStringAsync(cancellationToken);
            if (!res.IsSuccessStatusCode)
            {
                return Result<PayPalCaptureResultDto>.Failure(
                    $"PayPal capture returned HTTP {(int)res.StatusCode}.",
                    "GATEWAY_ERROR");
            }

            using var doc = JsonDocument.Parse(resJson);
            var status = doc.RootElement.TryGetProperty("status", out var stEl) ? stEl.GetString() : null;
            if (!string.Equals(status, "COMPLETED", StringComparison.OrdinalIgnoreCase))
            {
                return Result<PayPalCaptureResultDto>.Failure(
                    $"PayPal payment status is '{status ?? "UNKNOWN"}', not COMPLETED.",
                    "PAYMENT_NOT_COMPLETED");
            }

            string captureId = cleanOrderId;
            if (doc.RootElement.TryGetProperty("purchase_units", out var unitsEl) && unitsEl.ValueKind == JsonValueKind.Array)
            {
                foreach (var unit in unitsEl.EnumerateArray())
                {
                    if (unit.TryGetProperty("payments", out var payEl) &&
                        payEl.TryGetProperty("captures", out var capsEl) &&
                        capsEl.ValueKind == JsonValueKind.Array)
                    {
                        foreach (var cap in capsEl.EnumerateArray())
                        {
                            var capId = cap.TryGetProperty("id", out var cidEl) ? cidEl.GetString() : null;
                            if (!string.IsNullOrWhiteSpace(capId))
                            {
                                captureId = capId!;
                                break;
                            }
                        }
                    }
                }
            }

            pendingReq.UpdatePaymentSubmission("PayPal", captureId, $"Verified PayPal capture {captureId} for {pendingReq.OrderReference}.");
            await ActivatePaidSubscriptionRequestAsync(pendingReq, actorUserId: userId, gatewayLabel: "PayPal", externalTxRef: captureId, cancellationToken);

            return Result<PayPalCaptureResultDto>.Success(new PayPalCaptureResultDto(
                pendingReq.Id,
                pendingReq.OrderReference,
                cleanOrderId,
                captureId,
                pendingReq.RequestedPlanId,
                SubscriptionStatus.Active.ToString(),
                $"PayPal payment captured ({captureId}). Your subscription is now Active!"));
        }
        catch (Exception ex)
        {
            return Result<PayPalCaptureResultDto>.Failure($"PayPal capture error: {ex.Message}", "GATEWAY_ERROR");
        }
    }

    public async Task<Result<PaymobCheckoutResultDto>> InitiatePaymobCheckoutAsync(
        Guid userId,
        InitiatePaymobCheckoutRequest request,
        CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty) return Result<PaymobCheckoutResultDto>.Failure("Unauthorized.", "UNAUTHORIZED");

        var spec = await LoadEffectiveConfigAsync(cancellationToken);
        if (!spec.Paymob.Enabled || string.IsNullOrWhiteSpace(spec.Paymob.ApiKey) || string.IsNullOrWhiteSpace(spec.Paymob.HmacSecret))
        {
            return Result<PaymobCheckoutResultDto>.Failure(
                "Paymob gateway is not configured yet. Configure API Key & HMAC Secret in Admin Portal -> Integrations.",
                "GATEWAY_NOT_CONFIGURED");
        }

        var channel = (request.Channel ?? "Card").Trim().ToLowerInvariant();
        var (integrationId, methodLabel) = channel switch
        {
            "card" => (spec.Paymob.CardIntegrationId, "PaymobCard"),
            "wallet" => (spec.Paymob.WalletIntegrationId, "VodafoneCash"),
            "kiosk" => (spec.Paymob.KioskIntegrationId, "Fawry"),
            _ => (string.Empty, string.Empty)
        };

        if (string.IsNullOrWhiteSpace(integrationId) || !int.TryParse(integrationId, out var integrationIdNum))
        {
            return Result<PaymobCheckoutResultDto>.Failure(
                $"Paymob integration ID for channel '{request.Channel}' is missing or invalid.",
                "GATEWAY_NOT_CONFIGURED");
        }

        if (channel == "card" && string.IsNullOrWhiteSpace(spec.Paymob.IframeId))
        {
            return Result<PaymobCheckoutResultDto>.Failure(
                "Paymob Card iFrame ID is required for card checkout.",
                "GATEWAY_NOT_CONFIGURED");
        }

        if (channel == "wallet" && string.IsNullOrWhiteSpace(request.WalletPhoneNumber))
        {
            return Result<PaymobCheckoutResultDto>.Failure(
                "Egyptian mobile wallet number (e.g. 010xxxxxxxx) is required for Paymob wallet checkout.",
                "INVALID_INPUT");
        }

        var prep = await PreparePendingCheckoutRequestAsync(
            userId, request.PlanId, request.BillingInterval, request.PromoCode, methodLabel, cancellationToken);
        if (!prep.IsSuccess)
        {
            return Result<PaymobCheckoutResultDto>.Failure(prep.ErrorMessage!, prep.ErrorCode ?? "INVALID_INPUT");
        }

        var (subReq, plan) = prep.Value;
        var baseUrl = string.IsNullOrWhiteSpace(spec.Paymob.ApiBaseUrl) ? "https://accept.paymob.com" : spec.Paymob.ApiBaseUrl;
        var rate = spec.Paymob.EgpExchangeRate > 0m ? spec.Paymob.EgpExchangeRate : 50m;
        var amountEgp = Math.Round(subReq.FinalPrice * rate, 2);
        var amountCents = Math.Max(100L, (long)Math.Round(amountEgp * 100m));

        var user = await db.Users.Include(u => u.Profile).AsNoTracking().FirstOrDefaultAsync(u => u.Id == userId, cancellationToken);
        var firstName = string.IsNullOrWhiteSpace(user?.Profile?.FirstName) ? "LearnCS" : user.Profile!.FirstName;
        var lastName = string.IsNullOrWhiteSpace(user?.Profile?.LastName) ? "Learner" : user.Profile!.LastName;
        var email = string.IsNullOrWhiteSpace(user?.Email) ? "learner@learncs.dev" : user!.Email;
        var phone = string.IsNullOrWhiteSpace(request.WalletPhoneNumber) ? "+201000000000" : request.WalletPhoneNumber.Trim();

        try
        {
            // Step 1: Auth token
            var authRes = await PostPaymobJsonAsync($"{baseUrl}/api/auth/tokens", new { api_key = spec.Paymob.ApiKey }, cancellationToken);
            if (!authRes.RootElement.TryGetProperty("token", out var authTokenEl) || string.IsNullOrWhiteSpace(authTokenEl.GetString()))
            {
                return Result<PaymobCheckoutResultDto>.Failure("Paymob authentication failed.", "GATEWAY_ERROR");
            }
            var authToken = authTokenEl.GetString()!;
            authRes.Dispose();

            // Step 2: Register Order with merchant_order_id = OrderReference (idempotent correlation key)
            var orderRes = await PostPaymobJsonAsync($"{baseUrl}/api/ecommerce/orders", new
            {
                auth_token = authToken,
                delivery_needed = "false",
                amount_cents = amountCents.ToString(CultureInfo.InvariantCulture),
                currency = "EGP",
                merchant_order_id = subReq.OrderReference,
                items = new[]
                {
                    new
                    {
                        name = $"LearnCS {plan.Name} ({subReq.BillingInterval})",
                        amount_cents = amountCents.ToString(CultureInfo.InvariantCulture),
                        description = subReq.OrderReference,
                        quantity = "1"
                    }
                }
            }, cancellationToken);

            var paymobOrderId = orderRes.RootElement.TryGetProperty("id", out var orderIdEl) ? orderIdEl.GetInt64() : 0L;
            orderRes.Dispose();
            if (paymobOrderId <= 0)
            {
                return Result<PaymobCheckoutResultDto>.Failure("Paymob order registration failed.", "GATEWAY_ERROR");
            }

            // Step 3: Request Payment Key
            var payKeyRes = await PostPaymobJsonAsync($"{baseUrl}/api/acceptance/payment_keys", new
            {
                auth_token = authToken,
                amount_cents = amountCents.ToString(CultureInfo.InvariantCulture),
                expiration = 3600,
                order_id = paymobOrderId.ToString(CultureInfo.InvariantCulture),
                currency = "EGP",
                integration_id = integrationIdNum,
                lock_order_when_paid = true,
                billing_data = new
                {
                    apartment = "NA",
                    email,
                    floor = "NA",
                    first_name = firstName,
                    street = "NA",
                    building = "NA",
                    phone_number = phone,
                    shipping_method = "NA",
                    postal_code = "NA",
                    city = user?.Profile?.City ?? "Cairo",
                    country = user?.Profile?.Country ?? "EG",
                    last_name = lastName,
                    state = "NA"
                }
            }, cancellationToken);

            var paymentToken = payKeyRes.RootElement.TryGetProperty("token", out var pkEl) ? pkEl.GetString() : null;
            payKeyRes.Dispose();
            if (string.IsNullOrWhiteSpace(paymentToken))
            {
                return Result<PaymobCheckoutResultDto>.Failure("Paymob payment key issuance failed.", "GATEWAY_ERROR");
            }

            string? iframeUrl = null;
            string? walletRedirectUrl = null;
            string? kioskBillRef = null;

            if (channel == "card")
            {
                iframeUrl = $"{baseUrl}/api/acceptance/iframes/{Uri.EscapeDataString(spec.Paymob.IframeId)}?payment_token={Uri.EscapeDataString(paymentToken)}";
            }
            else if (channel == "wallet")
            {
                var payRes = await PostPaymobJsonAsync($"{baseUrl}/api/acceptance/payments/pay", new
                {
                    source = new { identifier = phone, subtype = "WALLET" },
                    payment_token = paymentToken
                }, cancellationToken);
                walletRedirectUrl = payRes.RootElement.TryGetProperty("redirect_url", out var redEl) ? redEl.GetString() : null;
                if (string.IsNullOrWhiteSpace(walletRedirectUrl) &&
                    payRes.RootElement.TryGetProperty("iframe_redirection_url", out var irEl))
                {
                    walletRedirectUrl = irEl.GetString();
                }
                payRes.Dispose();
            }
            else if (channel == "kiosk")
            {
                var payRes = await PostPaymobJsonAsync($"{baseUrl}/api/acceptance/payments/pay", new
                {
                    source = new { identifier = "AGGREGATOR", subtype = "AGGREGATOR" },
                    payment_token = paymentToken
                }, cancellationToken);
                if (payRes.RootElement.TryGetProperty("data", out var dataEl) &&
                    dataEl.TryGetProperty("bill_reference", out var brEl))
                {
                    kioskBillRef = brEl.ToString();
                }
                payRes.Dispose();
            }

            subReq.UpdatePaymentSubmission(
                methodLabel,
                kioskBillRef != null ? $"PAYMOB:{paymobOrderId}:KIOSK:{kioskBillRef}" : $"PAYMOB:{paymobOrderId}",
                $"Initiated Paymob ({channel}) checkout | Order #{paymobOrderId} ({amountEgp:0.00} EGP).");
            await db.SaveChangesAsync(cancellationToken);

            var msg = channel switch
            {
                "card" => "Paymob Card checkout ready. Complete payment in the secure Paymob window.",
                "kiosk" => $"Paymob Fawry Kiosk reference generated ({kioskBillRef ?? paymobOrderId.ToString()}). Pay at any Fawry POS for auto-activation.",
                _ => "Mobile Wallet payment prompt initiated."
            };

            return Result<PaymobCheckoutResultDto>.Success(new PaymobCheckoutResultDto(
                subReq.Id,
                subReq.OrderReference,
                paymobOrderId,
                channel,
                amountEgp,
                iframeUrl,
                walletRedirectUrl,
                kioskBillRef,
                msg));
        }
        catch (Exception ex)
        {
            return Result<PaymobCheckoutResultDto>.Failure($"Paymob checkout error: {ex.Message}", "GATEWAY_ERROR");
        }
    }

    public async Task<Result<bool>> ProcessPaymobWebhookAsync(
        string rawBodyJson,
        string? hmacQueryParam,
        CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(rawBodyJson))
            return Result<bool>.Failure("Empty webhook payload.", "INVALID_INPUT");

        var spec = await LoadEffectiveConfigAsync(cancellationToken);
        if (string.IsNullOrWhiteSpace(spec.Paymob.HmacSecret))
        {
            return Result<bool>.Failure("Paymob HMAC secret is not configured.", "GATEWAY_NOT_CONFIGURED");
        }

        try
        {
            using var doc = JsonDocument.Parse(rawBodyJson);
            var root = doc.RootElement;
            var objEl = root.TryGetProperty("obj", out var nestedObj) ? nestedObj : root;

            var hmac = !string.IsNullOrWhiteSpace(hmacQueryParam)
                ? hmacQueryParam.Trim()
                : (root.TryGetProperty("hmac", out var rootHmac) ? rootHmac.GetString() : null);

            if (!VerifyPaymobHmacSha512(objEl, spec.Paymob.HmacSecret!, hmac))
            {
                return Result<bool>.Failure("Invalid Paymob HMAC signature.", "UNAUTHORIZED");
            }

            var isSuccess = ReadJsonBool(objEl, "success");
            var isPending = ReadJsonBool(objEl, "pending");
            if (!isSuccess || isPending)
            {
                return Result<bool>.Success(true);
            }

            var txId = ReadJsonScalar(objEl, "id");
            var paymobOrderId = ReadJsonNestedScalar(objEl, "order", "id");
            var merchantOrderId = ReadJsonNestedScalar(objEl, "order", "merchant_order_id");

            SubscriptionRequest? pendingReq = null;
            if (!string.IsNullOrWhiteSpace(merchantOrderId))
            {
                var normRef = merchantOrderId.Trim().ToUpperInvariant();
                pendingReq = await db.SubscriptionRequests
                    .FirstOrDefaultAsync(r => r.OrderReference == normRef, cancellationToken);
            }

            if (pendingReq == null && !string.IsNullOrWhiteSpace(paymobOrderId))
            {
                var prefix = $"PAYMOB:{paymobOrderId}";
                pendingReq = await db.SubscriptionRequests
                    .FirstOrDefaultAsync(
                        r => r.PaymentReference != null && r.PaymentReference.StartsWith(prefix),
                        cancellationToken);
            }

            if (pendingReq == null || pendingReq.Status == SubscriptionRequestStatus.Approved)
            {
                return Result<bool>.Success(true);
            }

            await ActivatePaidSubscriptionRequestAsync(
                pendingReq,
                actorUserId: pendingReq.UserId,
                gatewayLabel: "Paymob",
                externalTxRef: $"TX:{txId}",
                cancellationToken);

            return Result<bool>.Success(true);
        }
        catch (Exception ex)
        {
            return Result<bool>.Failure($"Webhook processing failed: {ex.Message}", "INVALID_INPUT");
        }
    }

    internal static bool VerifyPaymobHmacSha512(JsonElement obj, string hmacSecret, string? providedHmacHex)
    {
        if (string.IsNullOrWhiteSpace(hmacSecret) || string.IsNullOrWhiteSpace(providedHmacHex))
            return false;

        // Official Paymob Transaction Processed HMAC lexicographical concatenation (20 fields)
        var concatenated = string.Concat(
            ReadJsonScalar(obj, "amount_cents"),
            ReadJsonScalar(obj, "created_at"),
            ReadJsonScalar(obj, "currency"),
            ReadJsonBoolString(obj, "error_occured"),
            ReadJsonBoolString(obj, "has_parent_transaction"),
            ReadJsonScalar(obj, "id"),
            ReadJsonScalar(obj, "integration_id"),
            ReadJsonBoolString(obj, "is_3d_secure"),
            ReadJsonBoolString(obj, "is_auth"),
            ReadJsonBoolString(obj, "is_capture"),
            ReadJsonBoolString(obj, "is_refunded"),
            ReadJsonBoolString(obj, "is_standalone_payment"),
            ReadJsonBoolString(obj, "is_voided"),
            ReadJsonNestedScalar(obj, "order", "id"),
            ReadJsonScalar(obj, "owner"),
            ReadJsonBoolString(obj, "pending"),
            ReadJsonNestedScalar(obj, "source_data", "pan"),
            ReadJsonNestedScalar(obj, "source_data", "sub_type"),
            ReadJsonNestedScalar(obj, "source_data", "type"),
            ReadJsonBoolString(obj, "success")
        );

        using var hmac = new HMACSHA512(Encoding.UTF8.GetBytes(hmacSecret));
        var computed = hmac.ComputeHash(Encoding.UTF8.GetBytes(concatenated));
        var computedHex = Convert.ToHexString(computed).ToLowerInvariant();
        var incomingHex = providedHmacHex.Trim().ToLowerInvariant();

        var a = Encoding.UTF8.GetBytes(computedHex);
        var b = Encoding.UTF8.GetBytes(incomingHex);
        return a.Length == b.Length && CryptographicOperations.FixedTimeEquals(a, b);
    }

    private async Task<Result<(SubscriptionRequest Request, SubscriptionPlan Plan)>> PreparePendingCheckoutRequestAsync(
        Guid userId,
        string planId,
        string? billingInterval,
        string? promoCode,
        string paymentMethod,
        CancellationToken cancellationToken)
    {
        var normalizedPlanId = (planId ?? string.Empty).Trim().ToLowerInvariant();
        var plan = await db.SubscriptionPlans.FirstOrDefaultAsync(p => p.Id == normalizedPlanId && p.IsActive, cancellationToken);
        if (plan == null || plan.MonthlyPrice <= 0m)
        {
            return Result<(SubscriptionRequest, SubscriptionPlan)>.Failure("Paid subscription plan not found.", "NOT_FOUND");
        }

        var interval = string.Equals(billingInterval?.Trim(), "Annual", StringComparison.OrdinalIgnoreCase)
            ? "Annual"
            : "Monthly";

        var originalPrice = interval == "Annual" ? plan.AnnualPrice : plan.MonthlyPrice;
        string? appliedPromoCode = null;
        var discountPercent = 0;

        if (!string.IsNullOrWhiteSpace(promoCode))
        {
            var normCode = promoCode.Trim().ToUpperInvariant();
            var promo = await db.PromoCodes.FirstOrDefaultAsync(p => p.Code == normCode, cancellationToken);
            if (promo == null || !promo.IsValidFor(plan.Id, DateTime.UtcNow))
            {
                return Result<(SubscriptionRequest, SubscriptionPlan)>.Failure(
                    $"Promo code '{normCode}' is invalid, expired, exhausted, or not valid for {plan.Name}.",
                    "INVALID_PROMO_CODE");
            }
            appliedPromoCode = promo.Code;
            discountPercent = promo.DiscountPercent;
        }

        var finalPrice = Math.Round(originalPrice * (100m - discountPercent) / 100m, 2);
        var existingSub = await db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
        var currentActivePlanId = existingSub?.PlanId ?? "plan-free";

        var existingPending = await db.SubscriptionRequests.FirstOrDefaultAsync(
            r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval,
            cancellationToken);

        if (existingPending != null &&
            existingPending.RequestedPlanId == plan.Id &&
            string.Equals(existingPending.BillingInterval, interval, StringComparison.OrdinalIgnoreCase) &&
            string.Equals(existingPending.PromoCodeApplied ?? string.Empty, appliedPromoCode ?? string.Empty, StringComparison.OrdinalIgnoreCase))
        {
            existingPending.UpdatePaymentSubmission(paymentMethod, existingPending.PaymentReference, $"Gateway checkout selected: {paymentMethod}.");
            await db.SaveChangesAsync(cancellationToken);
            return Result<(SubscriptionRequest, SubscriptionPlan)>.Success((existingPending, plan));
        }

        if (existingPending != null)
        {
            existingPending.MarkSuperseded(plan.Id);
            await db.SaveChangesAsync(cancellationToken);
        }

        var newReq = SubscriptionRequest.Create(
            userId,
            plan.Id,
            currentActivePlanId,
            interval,
            notes: $"Automated {paymentMethod} checkout for {plan.Name} ({interval}).",
            promoCodeApplied: appliedPromoCode,
            discountPercent: discountPercent,
            originalPrice: originalPrice,
            finalPrice: finalPrice,
            paymentMethod: paymentMethod);

        db.SubscriptionRequests.Add(newReq);
        if (existingSub == null)
        {
            db.UserSubscriptions.Add(UserSubscription.Create(userId, "plan-free", SubscriptionStatus.Active, "Free", null, null, "FreeTier", "Free baseline while gateway checkout is in progress."));
        }

        db.SubscriptionHistories.Add(SubscriptionHistory.Create(
            userId, plan.Id, currentActivePlanId, "UpgradeRequested", interval, "PendingApproval", userId,
            $"Order {newReq.OrderReference} (${finalPrice:0.00}) via {paymentMethod}."));

        await db.SaveChangesAsync(cancellationToken);
        return Result<(SubscriptionRequest, SubscriptionPlan)>.Success((newReq, plan));
    }

    private async Task ActivatePaidSubscriptionRequestAsync(
        SubscriptionRequest req,
        Guid actorUserId,
        string gatewayLabel,
        string externalTxRef,
        CancellationToken cancellationToken)
    {
        var existingSub = await db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == req.UserId, cancellationToken);
        var prevPlan = existingSub?.PlanId ?? "plan-free";
        var expiresAt = string.Equals(req.BillingInterval, "Annual", StringComparison.OrdinalIgnoreCase)
            ? DateTime.UtcNow.AddYears(1)
            : DateTime.UtcNow.AddMonths(1);

        var note = $"Verified automatically via {gatewayLabel} ({externalTxRef}) for order {req.OrderReference}.";

        if (existingSub == null)
        {
            existingSub = UserSubscription.Create(
                req.UserId, req.RequestedPlanId, SubscriptionStatus.Active, req.BillingInterval,
                expiresAt, actorUserId, $"Paid ({gatewayLabel})", note);
            db.UserSubscriptions.Add(existingSub);
        }
        else
        {
            existingSub.UpdateAssignment(
                req.RequestedPlanId, SubscriptionStatus.Active, req.BillingInterval,
                expiresAt, actorUserId, $"Paid ({gatewayLabel})", note);
        }

        req.Approve(actorUserId, note);

        if (!string.IsNullOrWhiteSpace(req.PromoCodeApplied))
        {
            var promo = await db.PromoCodes.FirstOrDefaultAsync(p => p.Code == req.PromoCodeApplied, cancellationToken);
            promo?.IncrementRedemption();
        }

        db.SubscriptionHistories.Add(SubscriptionHistory.Create(
            req.UserId, req.RequestedPlanId, prevPlan, "GatewayPaymentVerified",
            req.BillingInterval, "Active", actorUserId, note));

        db.AuditLogs.Add(AuditLog.Create(
            "SubscriptionActivatedAutomated", "SubscriptionRequest", req.UserId, req.Id,
            oldValues: prevPlan, newValues: req.RequestedPlanId, actorUserId: actorUserId, details: note));

        await db.SaveChangesAsync(cancellationToken);
    }

    private static string GetPayPalBaseUrl(bool sandboxMode)
        => sandboxMode ? "https://api-m.sandbox.paypal.com" : "https://api-m.paypal.com";

    private static async Task<string> GetPayPalAccessTokenAsync(
        string baseUrl,
        string clientId,
        string clientSecret,
        CancellationToken cancellationToken)
    {
        var basicCreds = Convert.ToBase64String(Encoding.UTF8.GetBytes($"{clientId}:{clientSecret}"));
        using var req = new HttpRequestMessage(HttpMethod.Post, $"{baseUrl}/v1/oauth2/token")
        {
            Content = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["grant_type"] = "client_credentials"
            })
        };
        req.Headers.Authorization = new AuthenticationHeaderValue("Basic", basicCreds);
        req.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        using var res = await Http.SendAsync(req, cancellationToken);
        var body = await res.Content.ReadAsStringAsync(cancellationToken);
        if (!res.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"PayPal OAuth returned HTTP {(int)res.StatusCode}.");
        }

        using var doc = JsonDocument.Parse(body);
        if (!doc.RootElement.TryGetProperty("access_token", out var el) || string.IsNullOrWhiteSpace(el.GetString()))
        {
            throw new InvalidOperationException("PayPal did not return an OAuth token.");
        }

        return el.GetString()!;
    }

    private static async Task<JsonDocument> PostPaymobJsonAsync(string url, object payload, CancellationToken cancellationToken)
    {
        using var req = new HttpRequestMessage(HttpMethod.Post, url)
        {
            Content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json")
        };
        using var res = await Http.SendAsync(req, cancellationToken);
        var body = await res.Content.ReadAsStringAsync(cancellationToken);
        if (!res.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"Paymob API '{url}' returned HTTP {(int)res.StatusCode}.");
        }
        return JsonDocument.Parse(body);
    }

    private async Task<EffectiveBillingSpec> LoadEffectiveConfigAsync(CancellationToken cancellationToken)
    {
        var (stored, updatedAt) = await PlatformSettingStore.GetAsync<StoredBillingConfig>(db, RuntimeSettingKey, cancellationToken);

        var fawry = ResolveManual(stored?.Fawry, configuration["Billing:Fawry:ServiceCode"]);
        var instaPay = ResolveManual(stored?.InstaPay, configuration["Billing:InstaPay:Address"]);
        var vodafone = ResolveManual(stored?.VodafoneCash, configuration["Billing:VodafoneCash:Wallet"]);
        var airtm = ResolveManual(stored?.Airtm, configuration["Billing:Airtm:Email"]);

        var ppCfgClientId = configuration["Billing:PayPal:ClientId"] ?? string.Empty;
        var ppCfgSecret = configuration["Billing:PayPal:ClientSecret"] ?? string.Empty;
        var ppCfgEmail = configuration["Billing:PayPal:MerchantEmail"] ?? string.Empty;
        var ppHasDb = stored?.PayPal != null && (!string.IsNullOrWhiteSpace(stored.PayPal.ClientId) || !string.IsNullOrWhiteSpace(stored.PayPal.MerchantEmail) || !string.IsNullOrWhiteSpace(stored.PayPal.ClientSecret));

        var payPal = new StoredPayPalConfig
        {
            Enabled = stored?.PayPal?.Enabled ?? true,
            SandboxMode = stored?.PayPal?.SandboxMode ?? !string.Equals(configuration["Billing:PayPal:SandboxMode"], "false", StringComparison.OrdinalIgnoreCase),
            MerchantEmail = !string.IsNullOrWhiteSpace(stored?.PayPal?.MerchantEmail) ? stored!.PayPal!.MerchantEmail : ppCfgEmail,
            ClientId = !string.IsNullOrWhiteSpace(stored?.PayPal?.ClientId) ? stored!.PayPal!.ClientId : ppCfgClientId,
            ClientSecret = !string.IsNullOrWhiteSpace(stored?.PayPal?.ClientSecret) ? stored!.PayPal!.ClientSecret : ppCfgSecret
        };

        var pmCfgApiKey = configuration["Billing:Paymob:ApiKey"] ?? string.Empty;
        var pmCfgHmac = configuration["Billing:Paymob:HmacSecret"] ?? string.Empty;
        var pmHasDb = stored?.Paymob != null && (!string.IsNullOrWhiteSpace(stored.Paymob.ApiKey) || !string.IsNullOrWhiteSpace(stored.Paymob.HmacSecret) || !string.IsNullOrWhiteSpace(stored.Paymob.CardIntegrationId));

        var paymob = new StoredPaymobConfig
        {
            Enabled = stored?.Paymob?.Enabled ?? !string.IsNullOrWhiteSpace(pmCfgApiKey),
            ApiBaseUrl = !string.IsNullOrWhiteSpace(stored?.Paymob?.ApiBaseUrl) ? stored!.Paymob!.ApiBaseUrl : (configuration["Billing:Paymob:ApiBaseUrl"] ?? "https://accept.paymob.com"),
            ApiKey = !string.IsNullOrWhiteSpace(stored?.Paymob?.ApiKey) ? stored!.Paymob!.ApiKey : pmCfgApiKey,
            HmacSecret = !string.IsNullOrWhiteSpace(stored?.Paymob?.HmacSecret) ? stored!.Paymob!.HmacSecret : pmCfgHmac,
            CardIntegrationId = !string.IsNullOrWhiteSpace(stored?.Paymob?.CardIntegrationId) ? stored!.Paymob!.CardIntegrationId : (configuration["Billing:Paymob:CardIntegrationId"] ?? string.Empty),
            WalletIntegrationId = !string.IsNullOrWhiteSpace(stored?.Paymob?.WalletIntegrationId) ? stored!.Paymob!.WalletIntegrationId : (configuration["Billing:Paymob:WalletIntegrationId"] ?? string.Empty),
            KioskIntegrationId = !string.IsNullOrWhiteSpace(stored?.Paymob?.KioskIntegrationId) ? stored!.Paymob!.KioskIntegrationId : (configuration["Billing:Paymob:KioskIntegrationId"] ?? string.Empty),
            IframeId = !string.IsNullOrWhiteSpace(stored?.Paymob?.IframeId) ? stored!.Paymob!.IframeId : (configuration["Billing:Paymob:IframeId"] ?? string.Empty),
            EgpExchangeRate = stored?.Paymob?.EgpExchangeRate > 0m ? stored!.Paymob!.EgpExchangeRate : 50m
        };

        var ppSource = ppHasDb ? "database" : (!string.IsNullOrWhiteSpace(ppCfgClientId) || !string.IsNullOrWhiteSpace(ppCfgEmail) ? "appsettings" : "none");
        var pmSource = pmHasDb ? "database" : (!string.IsNullOrWhiteSpace(pmCfgApiKey) ? "appsettings" : "none");

        return new EffectiveBillingSpec(fawry, instaPay, vodafone, airtm, payPal, paymob, ppSource, pmSource, updatedAt);
    }

    private static StoredManualChannel ResolveManual(StoredManualChannel? stored, string? cfgValue)
        => new()
        {
            Enabled = stored?.Enabled ?? true,
            AccountValue = !string.IsNullOrWhiteSpace(stored?.AccountValue) ? stored!.AccountValue.Trim() : (cfgValue?.Trim() ?? string.Empty),
            CustomInstructionsEn = stored?.CustomInstructionsEn,
            CustomInstructionsAr = stored?.CustomInstructionsAr
        };

    private static StoredManualChannel MergeManual(StoredManualChannel? prev, UpdateManualChannelRequest patch)
        => new()
        {
            Enabled = patch.Enabled,
            AccountValue = patch.AccountValue != null ? patch.AccountValue.Trim() : (prev?.AccountValue ?? string.Empty),
            CustomInstructionsEn = patch.CustomInstructionsEn ?? prev?.CustomInstructionsEn,
            CustomInstructionsAr = patch.CustomInstructionsAr ?? prev?.CustomInstructionsAr
        };

    private static PaymentAdminConfigDto ToAdminDto(EffectiveBillingSpec spec)
        => new(
            Fawry: new(spec.Fawry.Enabled, spec.Fawry.AccountValue, spec.Fawry.CustomInstructionsEn, spec.Fawry.CustomInstructionsAr),
            InstaPay: new(spec.InstaPay.Enabled, spec.InstaPay.AccountValue, spec.InstaPay.CustomInstructionsEn, spec.InstaPay.CustomInstructionsAr),
            VodafoneCash: new(spec.VodafoneCash.Enabled, spec.VodafoneCash.AccountValue, spec.VodafoneCash.CustomInstructionsEn, spec.VodafoneCash.CustomInstructionsAr),
            Airtm: new(spec.Airtm.Enabled, spec.Airtm.AccountValue, spec.Airtm.CustomInstructionsEn, spec.Airtm.CustomInstructionsAr),
            PayPal: new(
                spec.PayPal.Enabled,
                spec.PayPal.SandboxMode,
                spec.PayPal.MerchantEmail,
                spec.PayPal.ClientId,
                !string.IsNullOrWhiteSpace(spec.PayPal.ClientSecret),
                PlatformSettingStore.MaskSecret(spec.PayPal.ClientSecret),
                spec.PayPalSource),
            Paymob: new(
                spec.Paymob.Enabled,
                spec.Paymob.ApiBaseUrl,
                !string.IsNullOrWhiteSpace(spec.Paymob.ApiKey),
                PlatformSettingStore.MaskSecret(spec.Paymob.ApiKey),
                !string.IsNullOrWhiteSpace(spec.Paymob.HmacSecret),
                PlatformSettingStore.MaskSecret(spec.Paymob.HmacSecret),
                spec.Paymob.CardIntegrationId,
                spec.Paymob.WalletIntegrationId,
                spec.Paymob.KioskIntegrationId,
                spec.Paymob.IframeId,
                spec.Paymob.EgpExchangeRate,
                spec.PaymobSource),
            UpdatedAtUtc: spec.UpdatedAtUtc);

    private static bool ReadJsonBool(JsonElement el, string prop)
        => el.TryGetProperty(prop, out var val) && val.ValueKind == JsonValueKind.True;

    private static string ReadJsonBoolString(JsonElement el, string prop)
        => el.TryGetProperty(prop, out var val)
            ? (val.ValueKind == JsonValueKind.True ? "true" : (val.ValueKind == JsonValueKind.False ? "false" : val.ToString()))
            : "false";

    private static string ReadJsonScalar(JsonElement el, string prop)
    {
        if (!el.TryGetProperty(prop, out var val) || val.ValueKind is JsonValueKind.Null or JsonValueKind.Undefined)
            return string.Empty;
        return val.ValueKind == JsonValueKind.String ? (val.GetString() ?? string.Empty) : val.ToString();
    }

    private static string ReadJsonNestedScalar(JsonElement el, string objProp, string childProp)
    {
        if (!el.TryGetProperty(objProp, out var sub) || sub.ValueKind != JsonValueKind.Object)
            return string.Empty;
        return ReadJsonScalar(sub, childProp);
    }
}
