using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using LearnCS.Infrastructure.Subscriptions;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Xunit;

namespace LearnCS.Application.Tests.Features.Subscriptions;

public class BillingGatewayServiceTests : IDisposable
{
    private readonly AppDbContext _db;
    private readonly BillingGatewayService _sut;

    public BillingGatewayServiceTests()
    {
        var dbOpts = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase($"BillingGatewayTests_{Guid.NewGuid()}")
            .Options;
        _db = new AppDbContext(dbOpts);

        var config = new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>()).Build();
        _sut = new BillingGatewayService(_db, config);
    }

    public void Dispose() => _db.Dispose();

    [Fact]
    public async Task AdminConfig_SavesManualAccountsAndReflectsInPublicMethods()
    {
        var actorId = Guid.NewGuid();
        var updated = await _sut.UpdateAdminConfigAsync(
            new UpdatePaymentAdminConfigRequest(
                Fawry: new UpdateManualChannelRequest(true, "88124"),
                InstaPay: new UpdateManualChannelRequest(true, "founder@instapay"),
                VodafoneCash: new UpdateManualChannelRequest(true, "01012345678"),
                Airtm: new UpdateManualChannelRequest(true, "pay@learncs.org"),
                PayPal: new UpdatePayPalGatewayRequest(
                    Enabled: true,
                    SandboxMode: true,
                    MerchantEmail: "merchant@learncs.org",
                    ClientId: "pp-client-999",
                    ClientSecret: "pp-secret-super-secret-7777"),
                Paymob: new UpdatePaymobGatewayRequest(
                    Enabled: true,
                    ApiBaseUrl: "https://accept.paymob.com",
                    ApiKey: "pm-api-key-12345678",
                    HmacSecret: "ABCDEF123456",
                    CardIntegrationId: "445566",
                    WalletIntegrationId: "445567",
                    KioskIntegrationId: "445568",
                    IframeId: "998877",
                    EgpExchangeRate: 50.5m)
            ),
            actorId);

        Assert.Equal("88124", updated.Fawry.AccountValue);
        Assert.Equal("founder@instapay", updated.InstaPay.AccountValue);
        Assert.True(updated.PayPal.HasClientSecret);
        Assert.Contains("7777", updated.PayPal.ClientSecretMasked);
        Assert.True(updated.Paymob.HasHmacSecret);

        var publicMethods = await _sut.GetPublicPaymentMethodsAsync();
        var insta = Assert.Single(publicMethods, m => m.Id == "InstaPay");
        Assert.Equal("founder@instapay", insta.AccountValue);
        Assert.True(insta.IsConfigured);

        var pp = Assert.Single(publicMethods, m => m.Id == "PayPal");
        Assert.True(pp.AutomatedAvailable);
        Assert.Equal("paypal", pp.GatewayKind);

        var pmCard = Assert.Single(publicMethods, m => m.Id == "PaymobCard");
        Assert.True(pmCard.AutomatedAvailable);
        Assert.Equal("paymob_card", pmCard.GatewayKind);
        Assert.Equal(50.5m, pmCard.EgpExchangeRate);
    }

    [Fact]
    public async Task PaymobWebhook_VerifiesHmacSha512ActivatesPlanAndIncrementsPromoIdempotently()
    {
        var userId = Guid.NewGuid();
        var hmacSecret = "MY_PAYMOB_HMAC_SECRET_KEY_2026";

        await _sut.UpdateAdminConfigAsync(
            new UpdatePaymentAdminConfigRequest(
                Fawry: null,
                InstaPay: null,
                VodafoneCash: null,
                Airtm: null,
                PayPal: null,
                Paymob: new UpdatePaymobGatewayRequest(
                    Enabled: true,
                    ApiKey: "pm-key",
                    HmacSecret: hmacSecret,
                    CardIntegrationId: "111",
                    IframeId: "222")),
            Guid.NewGuid());

        var promo = PromoCode.Create("CREATOR25", 25, maxRedemptions: 10, influencerName: "TechCreator");
        var pendingReq = SubscriptionRequest.Create(
            userId,
            requestedPlanId: "plan-ready",
            previousActivePlanId: "plan-free",
            billingInterval: "Monthly",
            notes: "Pending Paymob Card order",
            orderReference: "LCS-20261218-TEST01",
            promoCodeApplied: "CREATOR25",
            discountPercent: 25,
            originalPrice: 19m,
            finalPrice: 14.25m,
            paymentMethod: "PaymobCard",
            paymentReference: "PAYMOB:555001");

        var readyPlan = SubscriptionPlan.Create(
            "plan-ready", "Ready", "Ready", "جاهز",
            19m, 25m, 180m, 228m, "[]", "[]", "{}", 3, isPopular: true);
        _db.SubscriptionPlans.Add(readyPlan);
        _db.PromoCodes.Add(promo);
        _db.SubscriptionRequests.Add(pendingReq);
        await _db.SaveChangesAsync();

        var objPayload = new
        {
            id = 987654,
            pending = false,
            amount_cents = 71250,
            success = true,
            is_auth = false,
            is_capture = false,
            is_standalone_payment = true,
            is_voided = false,
            is_refunded = false,
            is_3d_secure = true,
            integration_id = 111,
            created_at = "2026-12-18T10:15:00.000000",
            currency = "EGP",
            has_parent_transaction = false,
            error_occured = false,
            owner = 42,
            order = new { id = 555001, merchant_order_id = "LCS-20261218-TEST01" },
            source_data = new { pan = "2346", sub_type = "MasterCard", type = "card" }
        };

        // Compute authentic lexicographical HMAC-SHA512 over the 20 Paymob fields
        var concat = "71250" + "2026-12-18T10:15:00.000000" + "EGP" + "false" + "false"
            + "987654" + "111" + "true" + "false" + "false" + "false" + "true" + "false"
            + "555001" + "42" + "false" + "2346" + "MasterCard" + "card" + "true";
        using var sha512 = new HMACSHA512(Encoding.UTF8.GetBytes(hmacSecret));
        var validHmac = Convert.ToHexString(sha512.ComputeHash(Encoding.UTF8.GetBytes(concat))).ToLowerInvariant();

        var bodyJson = JsonSerializer.Serialize(new { type = "TRANSACTION", obj = objPayload });

        // 1. Tampered HMAC must be rejected without touching subscription
        var tamperedRes = await _sut.ProcessPaymobWebhookAsync(bodyJson, validHmac[..^2] + "00");
        Assert.False(tamperedRes.IsSuccess);
        Assert.Equal("UNAUTHORIZED", tamperedRes.ErrorCode);

        // 2. Valid HMAC activates plan and increments promo redemptions
        var okRes = await _sut.ProcessPaymobWebhookAsync(bodyJson, validHmac);
        Assert.True(okRes.IsSuccess);

        var activeSub = await _db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == userId);
        Assert.NotNull(activeSub);
        Assert.Equal("plan-ready", activeSub!.PlanId);
        Assert.Equal(SubscriptionStatus.Active, activeSub.Status);

        var updatedReq = await _db.SubscriptionRequests.FirstAsync(r => r.Id == pendingReq.Id);
        Assert.Equal(SubscriptionRequestStatus.Approved, updatedReq.Status);

        var updatedPromo = await _db.PromoCodes.FirstAsync(p => p.Code == "CREATOR25");
        Assert.Equal(1, updatedPromo.CurrentRedemptions);

        // 3. Replaying the exact webhook must stay idempotent (promo count remains 1!)
        var replayRes = await _sut.ProcessPaymobWebhookAsync(bodyJson, validHmac);
        Assert.True(replayRes.IsSuccess);
        Assert.Equal(1, (await _db.PromoCodes.FirstAsync(p => p.Code == "CREATOR25")).CurrentRedemptions);
    }
}
