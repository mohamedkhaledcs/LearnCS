using System.Security.Claims;
using LearnCS.API.Controllers;
using LearnCS.Domain.Identity;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace LearnCS.Application.Tests.Controllers;

public class SubscriptionsControllerTests : IDisposable
{
    private readonly AppDbContext _db;
    private readonly SubscriptionsController _subsController;
    private readonly AdminController _adminController;

    public SubscriptionsControllerTests()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase($"SubTests_{Guid.NewGuid()}")
            .Options;
        _db = new AppDbContext(options);

        SeedPlans(_db);
        _subsController = new SubscriptionsController(_db);
        _adminController = new AdminController(_db);
    }

    public void Dispose() => _db.Dispose();

    private static void SeedPlans(AppDbContext db)
    {
        db.SubscriptionPlans.AddRange(
            SubscriptionPlan.Create("plan-free", "Free", "Free", "مجاني", 0m, null, 0m, null, "[]", "[]", "{}", 1),
            SubscriptionPlan.Create("plan-mini", "Mini", "Mini", "مصغرة", 9m, 12m, 86m, 108m, "[]", "[]", "{}", 2),
            SubscriptionPlan.Create("plan-ready", "Ready", "Ready", "جاهز", 19m, 25m, 180m, 228m, "[]", "[]", "{}", 3, isPopular: true),
            SubscriptionPlan.Create("plan-high", "High", "High", "احترافية", 39m, 49m, 360m, 468m, "[]", "[]", "{}", 4)
        );
        db.SaveChanges();
    }

    private static void SetUser(ControllerBase controller, Guid userId, string role = "User")
    {
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, userId.ToString()),
            new(ClaimTypes.Role, role)
        };
        controller.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext
            {
                User = new ClaimsPrincipal(new ClaimsIdentity(claims, "Test"))
            }
        };
    }

    [Fact]
    public async Task SelectPlan_SwitchingMultiplePaidPlans_AllowsAtMostOneActivePendingRequest()
    {
        var userId = Guid.NewGuid();
        SetUser(_subsController, userId);

        // 1. User selects Mini
        await _subsController.SelectPlan(new SelectPlanRequest("plan-mini", "Monthly"), CancellationToken.None);
        // 2. User switches to Ready
        await _subsController.SelectPlan(new SelectPlanRequest("plan-ready", "Monthly"), CancellationToken.None);
        // 3. User switches to High
        await _subsController.SelectPlan(new SelectPlanRequest("plan-high", "Annual"), CancellationToken.None);

        var allReqs = await _db.SubscriptionRequests.Where(r => r.UserId == userId).ToListAsync();
        var pendingReqs = allReqs.Where(r => r.Status == SubscriptionRequestStatus.PendingApproval).ToList();
        var supersededReqs = allReqs.Where(r => r.Status == SubscriptionRequestStatus.Superseded).ToList();

        Assert.Equal(3, allReqs.Count);
        Assert.Single(pendingReqs);
        Assert.Equal("plan-high", pendingReqs[0].RequestedPlanId);
        Assert.Equal("Annual", pendingReqs[0].BillingInterval);
        Assert.Equal(2, supersededReqs.Count);
    }

    [Fact]
    public async Task SelectPlan_RepeatingSamePlan_IsIdempotentAndDoesNotCreateDuplicates()
    {
        var userId = Guid.NewGuid();
        SetUser(_subsController, userId);

        await _subsController.SelectPlan(new SelectPlanRequest("plan-ready", "Monthly"), CancellationToken.None);
        await _subsController.SelectPlan(new SelectPlanRequest("plan-ready", "Monthly"), CancellationToken.None);
        await _subsController.SelectPlan(new SelectPlanRequest("plan-ready", "Monthly"), CancellationToken.None);

        var allReqs = await _db.SubscriptionRequests.Where(r => r.UserId == userId).ToListAsync();
        Assert.Single(allReqs);
        Assert.Equal(SubscriptionRequestStatus.PendingApproval, allReqs[0].Status);

        var histories = await _db.SubscriptionHistories.Where(h => h.UserId == userId && h.Action == "UpgradeRequested").ToListAsync();
        Assert.Single(histories);
    }

    [Fact]
    public async Task RejectAndApprove_PreserveActivePlanAndUpdateStateCorrectly()
    {
        var user = User.Create("student_sub", "subtest@example.com", "hash");
        _db.Users.Add(user);
        _db.UserSubscriptions.Add(UserSubscription.Create(user.Id, "plan-mini", SubscriptionStatus.Active, "Monthly"));
        await _db.SaveChangesAsync();

        SetUser(_subsController, user.Id);
        SetUser(_adminController, Guid.NewGuid(), "Admin");

        // User requests upgrade from active Mini -> High
        await _subsController.SelectPlan(new SelectPlanRequest("plan-high", "Monthly"), CancellationToken.None);

        // Existing active plan MUST stay plan-mini (Active) while request is pending!
        var activeSubBeforeReject = await _db.UserSubscriptions.AsNoTracking().FirstAsync(s => s.UserId == user.Id);
        Assert.Equal("plan-mini", activeSubBeforeReject.PlanId);
        Assert.Equal(SubscriptionStatus.Active, activeSubBeforeReject.Status);

        var pending = await _db.SubscriptionRequests.FirstAsync(r => r.UserId == user.Id && r.Status == SubscriptionRequestStatus.PendingApproval);
        await _adminController.RejectSubscriptionRequest(pending.Id, new ReviewSubscriptionRequestBody("Payment incomplete"), CancellationToken.None);

        // Rejecting must NOT overwrite or cancel existing active Mini plan!
        var activeSubAfterReject = await _db.UserSubscriptions.AsNoTracking().FirstAsync(s => s.UserId == user.Id);
        Assert.Equal("plan-mini", activeSubAfterReject.PlanId);
        Assert.Equal(SubscriptionStatus.Active, activeSubAfterReject.Status);

        var rejectedReq = await _db.SubscriptionRequests.AsNoTracking().FirstAsync(r => r.Id == pending.Id);
        Assert.Equal(SubscriptionRequestStatus.Rejected, rejectedReq.Status);

        // Submit new request to Ready and Approve
        await _subsController.SelectPlan(new SelectPlanRequest("plan-ready", "Annual"), CancellationToken.None);
        var nextPending = await _db.SubscriptionRequests.FirstAsync(r => r.UserId == user.Id && r.Status == SubscriptionRequestStatus.PendingApproval);
        await _adminController.ApproveSubscriptionRequest(nextPending.Id, new ReviewSubscriptionRequestBody("Verified"), CancellationToken.None);

        var activeSubAfterApprove = await _db.UserSubscriptions.AsNoTracking().FirstAsync(s => s.UserId == user.Id);
        Assert.Equal("plan-ready", activeSubAfterApprove.PlanId);
        Assert.Equal(SubscriptionStatus.Active, activeSubAfterApprove.Status);
        Assert.Equal("Annual", activeSubAfterApprove.BillingInterval);
    }

    [Fact]
    public async Task CancelPendingRequest_ClearsPendingWithoutCancellingActiveSubscription()
    {
        var userId = Guid.NewGuid();
        _db.UserSubscriptions.Add(UserSubscription.Create(userId, "plan-mini", SubscriptionStatus.Active, "Monthly"));
        await _db.SaveChangesAsync();

        SetUser(_subsController, userId);
        await _subsController.SelectPlan(new SelectPlanRequest("plan-high", "Monthly"), CancellationToken.None);

        await _subsController.CancelPendingRequest(CancellationToken.None);

        var pendingCount = await _db.SubscriptionRequests.CountAsync(r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval);
        var sub = await _db.UserSubscriptions.FirstAsync(s => s.UserId == userId);

        Assert.Equal(0, pendingCount);
        Assert.Equal("plan-mini", sub.PlanId);
        Assert.Equal(SubscriptionStatus.Active, sub.Status);
    }

    [Fact]
    public async Task CancelPaidPlan_SchedulesAtPeriodEnd_PreservesAccessUntilExpiryThenAutoReverts()
    {
        var user = User.Create("cancel_tester", "cancel@example.com", "hash");
        _db.Users.Add(user);
        var expiresAt = DateTime.UtcNow.AddDays(15);
        _db.UserSubscriptions.Add(UserSubscription.Create(user.Id, "plan-ready", SubscriptionStatus.Active, "Monthly", expiresAt));
        await _db.SaveChangesAsync();

        var quotaSvc = new LearnCS.Infrastructure.Subscriptions.SubscriptionQuotaService(_db);
        var subsWithQuota = new SubscriptionsController(_db, quotaSvc);
        SetUser(subsWithQuota, user.Id);

        var cancelRes = await subsWithQuota.CancelPendingOrDowngrade(CancellationToken.None);
        var ok = Assert.IsType<OkObjectResult>(cancelRes);
        var json = System.Text.Json.JsonSerializer.Serialize(ok.Value);
        var doc = System.Text.Json.JsonDocument.Parse(json).RootElement;

        Assert.Equal("plan-ready", doc.GetProperty("PlanId").GetString());
        Assert.True(doc.GetProperty("CancelAtPeriodEnd").GetBoolean());

        var entActive = await quotaSvc.GetEntitlementsAsync(user.Id);
        Assert.Equal("plan-ready", entActive.PlanId);
        Assert.True(entActive.CancelAtPeriodEnd);

        // Simulate period ending now
        var subRow = await _db.UserSubscriptions.FirstAsync(s => s.UserId == user.Id);
        subRow.ScheduleCancellation(DateTime.UtcNow.AddMinutes(-5), "Expired");
        await _db.SaveChangesAsync();

        var entAfterExpiry = await quotaSvc.GetEntitlementsAsync(user.Id);
        Assert.Equal("plan-free", entAfterExpiry.PlanId);
        Assert.False(entAfterExpiry.CancelAtPeriodEnd);
    }

    [Fact]
    public async Task PromoCode_CheckoutOrderReference_AndMaxRedemptionsEnforced()
    {
        var learner1 = User.Create("promo_u1", "pu1@example.com", "hash");
        var learner2 = User.Create("promo_u2", "pu2@example.com", "hash");
        _db.Users.AddRange(learner1, learner2);
        await _db.SaveChangesAsync();

        SetUser(_adminController, Guid.NewGuid(), "Admin");
        var createRes = await _adminController.CreatePromoCode(
            new CreatePromoCodeRequest("CREATOR50", 50, "InfluencerTest", "plan-ready", MaxRedemptions: 1),
            CancellationToken.None);
        Assert.IsType<CreatedResult>(createRes);

        // Learner 1 checks out Ready ($19) with 50% promo via InstaPay
        SetUser(_subsController, learner1.Id);
        var selectRes = await _subsController.SelectPlan(
            new SelectPlanRequest("plan-ready", "Monthly", "Paid via InstaPay", "creator50", "InstaPay", "IP-998811"),
            CancellationToken.None);
        var selectOk = Assert.IsType<OkObjectResult>(selectRes);
        var selectJson = System.Text.Json.JsonDocument.Parse(System.Text.Json.JsonSerializer.Serialize(selectOk.Value)).RootElement;

        Assert.StartsWith("LCS-", selectJson.GetProperty("OrderReference").GetString());
        Assert.Equal("CREATOR50", selectJson.GetProperty("PromoCodeApplied").GetString());
        Assert.Equal(50, selectJson.GetProperty("DiscountPercent").GetInt32());
        Assert.Equal(19m, selectJson.GetProperty("OriginalPrice").GetDecimal());
        Assert.Equal(9.5m, selectJson.GetProperty("FinalPrice").GetDecimal());

        var reqId = selectJson.GetProperty("RequestId").GetGuid();
        await _adminController.ApproveSubscriptionRequest(reqId, new ReviewSubscriptionRequestBody("InstaPay verified"), CancellationToken.None);

        var promoRow = await _db.PromoCodes.FirstAsync(p => p.Code == "CREATOR50");
        Assert.Equal(1, promoRow.CurrentRedemptions);

        // Learner 2 attempts to use exhausted promo (maxRedemptions = 1) -> rejected
        SetUser(_subsController, learner2.Id);
        var exhaustedRes = await _subsController.SelectPlan(
            new SelectPlanRequest("plan-ready", "Monthly", null, "CREATOR50"),
            CancellationToken.None);
        Assert.IsType<BadRequestObjectResult>(exhaustedRes);
    }
}
