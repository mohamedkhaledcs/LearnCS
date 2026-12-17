using System.Data;
using System.Text.Json;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Domain.Platform;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/subscriptions")]
public class SubscriptionsController(
    AppDbContext db,
    ISubscriptionQuotaService? quotaService = null) : ApiControllerBase
{
    private bool IsElevatedRole() =>
        User.IsInRole("Admin") || User.IsInRole("SuperAdmin") || User.IsInRole("ContentManager");
    private static List<string> DeserializeList(string json)
    {
        try
        {
            return JsonSerializer.Deserialize<List<string>>(json) ?? [];
        }
        catch
        {
            return [];
        }
    }

    private static Dictionary<string, object> DeserializeDict(string json)
    {
        try
        {
            return JsonSerializer.Deserialize<Dictionary<string, object>>(json) ?? [];
        }
        catch
        {
            return [];
        }
    }

    [HttpGet("plans")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetPlans(CancellationToken cancellationToken)
    {
        var plans = await db.SubscriptionPlans
            .Where(p => p.IsActive)
            .OrderBy(p => p.DisplayOrder)
            .AsNoTracking()
            .ToListAsync(cancellationToken);

        return Ok(plans.Select(p => new
        {
            p.Id,
            p.Name,
            p.Badge,
            p.DescriptionEn,
            p.DescriptionAr,
            p.MonthlyPrice,
            p.OriginalMonthlyPrice,
            p.AnnualPrice,
            p.OriginalAnnualPrice,
            FeaturesEn = DeserializeList(p.FeaturesEnJson),
            FeaturesAr = DeserializeList(p.FeaturesArJson),
            Entitlements = DeserializeDict(p.EntitlementsJson),
            p.IsPopular,
            p.DisplayOrder
        }));
    }

    [HttpGet("payment-methods")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public IActionResult GetPaymentMethods()
    {
        var methods = new[]
        {
            new
            {
                Id = "Fawry",
                Title = new { en = "Fawry Pay", ar = "فوري باي (Fawry)" },
                Region = "Egypt (EGP)",
                AccountLabel = new { en = "Fawry Service Code", ar = "كود خدمة فوري" },
                AccountValue = "78421",
                Instructions = new
                {
                    en = "Visit any Fawry POS outlet or open myFawry app -> Service Code 78421 -> enter your unique Order Reference and submit the Fawry receipt reference below.",
                    ar = "توجه لأقرب ماكينة فوري أو تطبيق myFawry -> اختر كود الخدمة 78421 -> ادفع بالرقم المرجعي للطلب وأدخل رقم إيصال فوري للتأكيد."
                },
                RequiresProof = true
            },
            new
            {
                Id = "InstaPay",
                Title = new { en = "InstaPay", ar = "إنستا باي (InstaPay)" },
                Region = "Egypt (EGP Bank Transfer)",
                AccountLabel = new { en = "InstaPay Address (IPA)", ar = "عنوان الدفع (InstaPay IPA)" },
                AccountValue = "learncs@instapay",
                Instructions = new
                {
                    en = "Send the discounted total via InstaPay to learncs@instapay, include your Order Reference in the transfer note, and paste the InstaPay Reference Number.",
                    ar = "حوّل المبلغ النهائي عبر إنستا باي إلى learncs@instapay واكتب الرقم المرجعي للطلب في الملاحظات ثم أدخل رقم مرجع التحويل."
                },
                RequiresProof = true
            },
            new
            {
                Id = "VodafoneCash",
                Title = new { en = "Vodafone Cash", ar = "فودافون كاش" },
                Region = "Egypt (Mobile Wallet)",
                AccountLabel = new { en = "Wallet Number", ar = "رقم المحفظة" },
                AccountValue = "0100-000-0000",
                Instructions = new
                {
                    en = "Transfer via *9*7# or Ana Vodafone to 0100-000-0000, then enter your sender wallet number and transfer transaction ID.",
                    ar = "حوّل المبلغ عبر *9*7# أو تطبيق أنا فودافون إلى 0100-000-0000 ثم أدخل رقم محفظتك والرقم المرجعي للعملية."
                },
                RequiresProof = true
            },
            new
            {
                Id = "Airtm",
                Title = new { en = "Airtm (Global USD / MENA)", ar = "إيرتم (Airtm - تحويل دولي)" },
                Region = "International (USD)",
                AccountLabel = new { en = "Airtm Account", ar = "حساب Airtm" },
                AccountValue = "billing@learncs.dev",
                Instructions = new
                {
                    en = "Send USD equivalent via Airtm Peer/Direct Transfer to billing@learncs.dev and enter the Airtm Transaction Hash / ID for verification.",
                    ar = "أرسل القيمة بالدولار عبر Airtm إلى billing@learncs.dev وأدخل معرف العملية (Transaction ID) للتحقق والتفعيل."
                },
                RequiresProof = true
            },
            new
            {
                Id = "PayPal",
                Title = new { en = "PayPal (Global Cards & Balance)", ar = "باي بال (PayPal - دولي)" },
                Region = "International (USD)",
                AccountLabel = new { en = "PayPal Merchant Email", ar = "حساب PayPal التجاري" },
                AccountValue = "payments@learncs.dev",
                Instructions = new
                {
                    en = "Complete checkout via PayPal to payments@learncs.dev including your Order Reference in the invoice note, then enter the PayPal Transaction ID.",
                    ar = "ادفع عبر PayPal إلى payments@learncs.dev مع إضافة الرقم المرجعي للطلب في الوصف ثم أدخل رقم معاملة PayPal."
                },
                RequiresProof = true
            }
        };

        return Ok(methods);
    }

    [HttpGet("quotas")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetMyQuotas(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        if (quotaService != null)
        {
            var quota = await quotaService.GetQuotaStatusAsync(userId, IsElevatedRole(), cancellationToken);
            return Ok(quota);
        }

        var entitlements = IsElevatedRole()
            ? new SubscriptionEntitlementsDto("plan-high", "High", "Active", true, true, -1, -1, -1, 1, true, true, true, true, false, null)
            : new SubscriptionEntitlementsDto("plan-free", "Free", "Active", false, false, 2, 5, 5, 1, false, false, false, false, false, null);

        return Ok(new UserQuotaStatusDto(entitlements, 0, 0, 0, DateTime.UtcNow.Date.AddDays(1)));
    }

    [HttpPost("validate-promo")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> ValidatePromoCode(
        [FromBody] ValidatePromoRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request?.Code))
            return BadRequest(new { code = "PROMO_REQUIRED", message = "Enter a promo code." });

        var planId = string.IsNullOrWhiteSpace(request.PlanId) ? "plan-ready" : request.PlanId.Trim().ToLowerInvariant();
        var plan = await db.SubscriptionPlans.AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == planId && p.IsActive, cancellationToken);
        if (plan == null)
            return BadRequest(new { code = "PLAN_NOT_FOUND", message = $"Plan '{request.PlanId}' not found." });

        var normCode = request.Code.Trim().ToUpperInvariant();
        var promo = await db.PromoCodes.AsNoTracking()
            .FirstOrDefaultAsync(p => p.Code == normCode, cancellationToken);
        if (promo == null || !promo.IsValidFor(plan.Id, DateTime.UtcNow))
        {
            return BadRequest(new
            {
                code = "INVALID_PROMO_CODE",
                message = "Promo code is invalid, expired, exhausted, or not eligible for this plan."
            });
        }

        var isAnnual = string.Equals(request.BillingInterval, "Annual", StringComparison.OrdinalIgnoreCase);
        var originalPrice = isAnnual ? plan.AnnualPrice : plan.MonthlyPrice;
        var finalPrice = Math.Round(originalPrice * (100m - promo.DiscountPercent) / 100m, 2);
        var discountAmount = Math.Round(originalPrice - finalPrice, 2);
        var remaining = promo.MaxRedemptions <= 0 ? -1 : Math.Max(0, promo.MaxRedemptions - promo.CurrentRedemptions);

        return Ok(new
        {
            Valid = true,
            promo.Code,
            promo.InfluencerName,
            promo.TargetPlanId,
            promo.DiscountPercent,
            OriginalPrice = originalPrice,
            DiscountAmount = discountAmount,
            FinalPrice = finalPrice,
            RemainingRedemptions = remaining,
            Message = $"Promo {promo.Code} applied ({promo.DiscountPercent}% off)."
        });
    }

    [HttpGet("my")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetMySubscription(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        if (quotaService != null)
        {
            await quotaService.GetEntitlementsAsync(userId, IsElevatedRole(), cancellationToken);
        }

        var current = await db.UserSubscriptions
            .Include(s => s.Plan)
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);

        var activePending = await db.SubscriptionRequests
            .Include(r => r.RequestedPlan)
            .AsNoTracking()
            .FirstOrDefaultAsync(r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval, cancellationToken);

        var history = await db.SubscriptionHistories
            .Where(h => h.UserId == userId)
            .OrderByDescending(h => h.CreatedAt)
            .Take(25)
            .AsNoTracking()
            .Select(h => new
            {
                h.Id,
                h.PlanId,
                h.PreviousPlanId,
                h.Action,
                h.BillingInterval,
                h.Status,
                h.Notes,
                h.CreatedAt
            })
            .ToListAsync(cancellationToken);

        var freePlan = current == null
            ? await db.SubscriptionPlans.AsNoTracking().FirstOrDefaultAsync(p => p.Id == "plan-free", cancellationToken)
            : null;

        var pendingDto = activePending == null
            ? null
            : new
            {
                activePending.Id,
                activePending.RequestedPlanId,
                RequestedPlanName = activePending.RequestedPlan?.Name ?? activePending.RequestedPlanId,
                activePending.BillingInterval,
                Status = activePending.Status.ToString(),
                activePending.OrderReference,
                activePending.PromoCodeApplied,
                activePending.DiscountPercent,
                activePending.OriginalPrice,
                activePending.FinalPrice,
                activePending.PaymentMethod,
                activePending.PaymentReference,
                activePending.Notes,
                activePending.CreatedAt
            };

        return Ok(new
        {
            PlanId = current?.PlanId ?? "plan-free",
            PlanName = current?.Plan?.Name ?? freePlan?.Name ?? "Free",
            Status = current?.Status.ToString() ?? SubscriptionStatus.Active.ToString(),
            BillingInterval = current?.BillingInterval ?? "Free",
            PaymentStatus = current?.PaymentStatus ?? "FreeTier",
            StartedAt = current?.StartedAt ?? DateTime.UtcNow,
            ExpiresAt = current?.ExpiresAt,
            CancelAtPeriodEnd = current?.CancelAtPeriodEnd ?? false,
            CancelledAt = current?.CancelledAt,
            Notes = current?.Notes,
            PendingRequest = pendingDto,
            History = history
        });
    }

    [HttpPost("select")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> SelectPlan([FromBody] SelectPlanRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var planId = request.PlanId.Trim().ToLowerInvariant();
        var plan = await db.SubscriptionPlans.FirstOrDefaultAsync(p => p.Id == planId && p.IsActive, cancellationToken);
        if (plan == null)
        {
            return BadRequest(new { message = $"Subscription plan '{request.PlanId}' was not found or is inactive." });
        }

        var interval = string.Equals(request.BillingInterval, "Annual", StringComparison.OrdinalIgnoreCase)
            ? "Annual"
            : "Monthly";

        async Task<IActionResult> ExecuteAsync()
        {
            var isRelational = db.Database.IsRelational();
            await using var tx = isRelational
                ? await db.Database.BeginTransactionAsync(IsolationLevel.Serializable, cancellationToken)
                : null;

            try
            {
                var existingSub = await db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
                var existingPending = await db.SubscriptionRequests.FirstOrDefaultAsync(
                    r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval,
                    cancellationToken);
                var currentActivePlanId = existingSub?.PlanId ?? "plan-free";

                // Free tier activates legitimately without a payment gateway and clears any pending upgrade request
                if (plan.MonthlyPrice <= 0m)
                {
                    if (existingPending != null)
                    {
                        existingPending.MarkCancelled("Cancelled because learner switched back to the Free tier.");
                        db.SubscriptionHistories.Add(SubscriptionHistory.Create(
                            userId, existingPending.RequestedPlanId, currentActivePlanId,
                            "UpgradeRequestCancelled", existingPending.BillingInterval, "Cancelled", userId,
                            "Cancelled pending upgrade request while activating Free tier."));
                    }

                    if (existingSub == null)
                    {
                        existingSub = UserSubscription.Create(userId, plan.Id, SubscriptionStatus.Active, "Free", null, null, "FreeTier", request.Note);
                        db.UserSubscriptions.Add(existingSub);
                    }
                    else
                    {
                        existingSub.UpdateAssignment(plan.Id, SubscriptionStatus.Active, "Free", null, null, "FreeTier", request.Note);
                    }

                    db.SubscriptionHistories.Add(SubscriptionHistory.Create(
                        userId, plan.Id, currentActivePlanId, "ActivatedFree", "Free", "Active", userId, request.Note ?? "Selected Free plan."));
                    db.AuditLogs.Add(AuditLog.Create("SubscriptionActivatedFree", "UserSubscription", userId, oldValues: currentActivePlanId, newValues: plan.Id));
                    await db.SaveChangesAsync(cancellationToken);
                    if (tx != null) await tx.CommitAsync(cancellationToken);

                    return Ok(new
                    {
                        PlanId = plan.Id,
                        PlanName = plan.Name,
                        Status = SubscriptionStatus.Active.ToString(),
                        BillingInterval = "Free",
                        PaymentRequired = false,
                        PendingRequest = (object?)null,
                        Message = "Free plan activated."
                    });
                }

                // If user already holds this paid plan as Active, keep it intact without duplicate pending request
                if (existingSub != null &&
                    existingSub.PlanId == plan.Id &&
                    existingSub.Status == SubscriptionStatus.Active &&
                    string.Equals(existingSub.BillingInterval, interval, StringComparison.OrdinalIgnoreCase))
                {
                    if (existingPending != null)
                    {
                        existingPending.MarkCancelled("Superseded because target plan is already active.");
                        await db.SaveChangesAsync(cancellationToken);
                    }
                    if (tx != null) await tx.CommitAsync(cancellationToken);

                    return Ok(new
                    {
                        PlanId = plan.Id,
                        PlanName = plan.Name,
                        Status = SubscriptionStatus.Active.ToString(),
                        BillingInterval = existingSub.BillingInterval,
                        PaymentRequired = false,
                        AlreadyActive = true,
                        PendingRequest = (object?)null,
                        Message = $"{plan.Name} is already your active plan."
                    });
                }

                var originalPrice = interval == "Annual" ? plan.AnnualPrice : plan.MonthlyPrice;
                string? appliedPromoCode = null;
                var discountPercent = 0;
                if (!string.IsNullOrWhiteSpace(request.PromoCode))
                {
                    var normCode = request.PromoCode.Trim().ToUpperInvariant();
                    var promo = await db.PromoCodes.FirstOrDefaultAsync(p => p.Code == normCode, cancellationToken);
                    if (promo == null || !promo.IsValidFor(plan.Id, DateTime.UtcNow))
                    {
                        if (tx != null) await tx.RollbackAsync(cancellationToken);
                        return BadRequest(new
                        {
                            code = "INVALID_PROMO_CODE",
                            message = $"Promo code '{normCode}' is invalid, expired, exhausted, or not valid for {plan.Name}."
                        });
                    }
                    appliedPromoCode = promo.Code;
                    discountPercent = promo.DiscountPercent;
                }
                var finalPrice = Math.Round(originalPrice * (100m - discountPercent) / 100m, 2);

                // Guard against duplicate clicks or repeating the exact same pending plan + interval + promo
                if (existingPending != null &&
                    existingPending.RequestedPlanId == plan.Id &&
                    string.Equals(existingPending.BillingInterval, interval, StringComparison.OrdinalIgnoreCase) &&
                    string.Equals(existingPending.PromoCodeApplied ?? string.Empty, appliedPromoCode ?? string.Empty, StringComparison.OrdinalIgnoreCase))
                {
                    if (!string.IsNullOrWhiteSpace(request.PaymentMethod))
                    {
                        existingPending.UpdatePaymentSubmission(request.PaymentMethod, request.PaymentReference, request.Note);
                        await db.SaveChangesAsync(cancellationToken);
                    }
                    if (tx != null) await tx.CommitAsync(cancellationToken);
                    return Ok(new
                    {
                        RequestId = existingPending.Id,
                        existingPending.OrderReference,
                        PlanId = plan.Id,
                        PlanName = plan.Name,
                        ActivePlanId = currentActivePlanId,
                        Status = SubscriptionRequestStatus.PendingApproval.ToString(),
                        BillingInterval = interval,
                        existingPending.PromoCodeApplied,
                        existingPending.DiscountPercent,
                        existingPending.OriginalPrice,
                        existingPending.FinalPrice,
                        existingPending.PaymentMethod,
                        existingPending.PaymentReference,
                        PaymentRequired = true,
                        DuplicatePrevented = true,
                        Message = $"Your upgrade request ({existingPending.OrderReference}) for {plan.Name} ({interval}) is already pending verification."
                    });
                }

                // Replace previous pending request atomically before creating the latest request
                if (existingPending != null)
                {
                    var oldPendingPlan = existingPending.RequestedPlanId;
                    existingPending.MarkSuperseded(plan.Id);
                    db.SubscriptionHistories.Add(SubscriptionHistory.Create(
                        userId, oldPendingPlan, currentActivePlanId,
                        "UpgradeRequestSuperseded", existingPending.BillingInterval, "Superseded", userId,
                        $"Replaced by new request for {plan.Name} ({interval})."));
                    // Persist status transition first so DB filtered unique index (status = 0) allows inserting the replacement
                    await db.SaveChangesAsync(cancellationToken);
                }

                var pendingNote = string.IsNullOrWhiteSpace(request.Note)
                    ? $"Upgrade request submitted for {plan.Name} ({interval}).{(appliedPromoCode != null ? $" Promo: {appliedPromoCode} (-{discountPercent}%)." : "")} Awaiting payment verification."
                    : request.Note.Trim();

                var newRequest = SubscriptionRequest.Create(
                    userId,
                    plan.Id,
                    currentActivePlanId,
                    interval,
                    pendingNote,
                    promoCodeApplied: appliedPromoCode,
                    discountPercent: discountPercent,
                    originalPrice: originalPrice,
                    finalPrice: finalPrice,
                    paymentMethod: request.PaymentMethod,
                    paymentReference: request.PaymentReference);
                db.SubscriptionRequests.Add(newRequest);

                // Ensure user has at least an explicit Active UserSubscription row (preserving any existing active paid plan!)
                if (existingSub == null)
                {
                    existingSub = UserSubscription.Create(userId, "plan-free", SubscriptionStatus.Active, "Free", null, null, "FreeTier", "Active Free baseline while upgrade is reviewed.");
                    db.UserSubscriptions.Add(existingSub);
                }

                db.SubscriptionHistories.Add(SubscriptionHistory.Create(
                    userId, plan.Id, currentActivePlanId, "UpgradeRequested", interval, "PendingApproval", userId,
                    $"Order {newRequest.OrderReference} (${newRequest.FinalPrice}) via {request.PaymentMethod ?? "Checkout"}. {pendingNote}"));
                db.AuditLogs.Add(AuditLog.Create("SubscriptionUpgradeRequested", "SubscriptionRequest", userId, oldValues: currentActivePlanId, newValues: plan.Id, details: $"Order {newRequest.OrderReference} | Promo={appliedPromoCode ?? "None"} | Method={request.PaymentMethod ?? "Unselected"}"));

                await db.SaveChangesAsync(cancellationToken);
                if (tx != null) await tx.CommitAsync(cancellationToken);

                return Ok(new
                {
                    RequestId = newRequest.Id,
                    newRequest.OrderReference,
                    PlanId = plan.Id,
                    PlanName = plan.Name,
                    ActivePlanId = existingSub.PlanId,
                    Status = SubscriptionRequestStatus.PendingApproval.ToString(),
                    BillingInterval = interval,
                    newRequest.PromoCodeApplied,
                    newRequest.DiscountPercent,
                    newRequest.OriginalPrice,
                    newRequest.FinalPrice,
                    newRequest.PaymentMethod,
                    newRequest.PaymentReference,
                    PaymentRequired = true,
                    DuplicatePrevented = false,
                    Message = $"Order {newRequest.OrderReference} created for {plan.Name} ({interval}). Submit payment details or await admin verification; your current plan remains active."
                });
            }
            catch (DbUpdateException)
            {
                if (tx != null) await tx.RollbackAsync(cancellationToken);
                var latest = await db.SubscriptionRequests
                    .Include(r => r.RequestedPlan)
                    .AsNoTracking()
                    .FirstOrDefaultAsync(r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval, cancellationToken);
                if (latest != null)
                {
                    return Ok(new
                    {
                        RequestId = latest.Id,
                        PlanId = latest.RequestedPlanId,
                        PlanName = latest.RequestedPlan?.Name ?? latest.RequestedPlanId,
                        Status = SubscriptionRequestStatus.PendingApproval.ToString(),
                        BillingInterval = latest.BillingInterval,
                        PaymentRequired = true,
                        DuplicatePrevented = true,
                        Message = "An active pending upgrade request already exists for your account."
                    });
                }
                throw;
            }
        }

        if (db.Database.IsRelational())
        {
            var strategy = db.Database.CreateExecutionStrategy();
            return await strategy.ExecuteAsync(ExecuteAsync);
        }

        return await ExecuteAsync();
    }

    [HttpPost("cancel-request")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> CancelPendingRequest(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var existingPending = await db.SubscriptionRequests.FirstOrDefaultAsync(
            r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval,
            cancellationToken);

        if (existingPending == null)
        {
            return Ok(new { Cancelled = false, Message = "No pending plan request to cancel." });
        }

        var activeSub = await db.UserSubscriptions.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
        existingPending.MarkCancelled("Cancelled by user.");
        db.SubscriptionHistories.Add(SubscriptionHistory.Create(
            userId, existingPending.RequestedPlanId, activeSub?.PlanId ?? "plan-free",
            "UpgradeRequestCancelled", existingPending.BillingInterval, "Cancelled", userId,
            "User cancelled pending upgrade request; active plan preserved."));
        db.AuditLogs.Add(AuditLog.Create("SubscriptionRequestCancelled", "SubscriptionRequest", userId, oldValues: existingPending.RequestedPlanId, newValues: activeSub?.PlanId ?? "plan-free"));

        await db.SaveChangesAsync(cancellationToken);
        return Ok(new { Cancelled = true, ActivePlanId = activeSub?.PlanId ?? "plan-free", Message = "Pending upgrade request cancelled." });
    }

    [HttpPost("requests/{requestId:guid}/submit-payment")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> SubmitPaymentProof(
        Guid requestId,
        [FromBody] SubmitPaymentProofRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();
        if (string.IsNullOrWhiteSpace(request?.PaymentMethod))
            return BadRequest(new { message = "Payment method is required." });

        var req = await db.SubscriptionRequests.FirstOrDefaultAsync(
            r => r.Id == requestId && r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval,
            cancellationToken);
        if (req == null)
            return NotFound(new { message = "Pending subscription request not found." });

        req.UpdatePaymentSubmission(request.PaymentMethod, request.PaymentReference, request.Note);
        db.AuditLogs.Add(AuditLog.Create(
            "SubscriptionPaymentProofSubmitted", "SubscriptionRequest", userId, req.Id,
            newValues: JsonSerializer.Serialize(new { req.OrderReference, req.PaymentMethod, req.PaymentReference }),
            details: $"Submitted {req.PaymentMethod} proof for order {req.OrderReference}"));
        await db.SaveChangesAsync(cancellationToken);

        return Ok(new
        {
            req.Id,
            req.OrderReference,
            req.PaymentMethod,
            req.PaymentReference,
            Status = req.Status.ToString(),
            Message = "Payment proof recorded. An administrator will verify and activate your subscription shortly."
        });
    }

    [HttpPost("cancel")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> CancelPendingOrDowngrade(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var existing = await db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
        var existingPending = await db.SubscriptionRequests.FirstOrDefaultAsync(
            r => r.UserId == userId && r.Status == SubscriptionRequestStatus.PendingApproval,
            cancellationToken);
        var previousPlanId = existing?.PlanId;

        if (existingPending != null)
        {
            existingPending.MarkCancelled("Cancelled while requesting subscription cancellation.");
        }

        if (existing != null && existing.PlanId != "plan-free" && existing.Status == SubscriptionStatus.Active)
        {
            var effectiveUntil = existing.ExpiresAt ?? (
                string.Equals(existing.BillingInterval, "Annual", StringComparison.OrdinalIgnoreCase)
                    ? DateTime.UtcNow.AddYears(1)
                    : DateTime.UtcNow.AddMonths(1));

            existing.ScheduleCancellation(
                effectiveUntil,
                $"Cancellation scheduled; active {existing.PlanId} benefits continue until {effectiveUntil:yyyy-MM-dd}. Auto-reverts to Free afterwards.");

            db.SubscriptionHistories.Add(SubscriptionHistory.Create(
                userId, existing.PlanId, existing.PlanId, "CancellationScheduled", existing.BillingInterval, "Active", userId,
                $"Scheduled downgrade to Free after current period ends on {effectiveUntil:yyyy-MM-dd}."));
            db.AuditLogs.Add(AuditLog.Create(
                "SubscriptionCancellationScheduled", "UserSubscription", userId,
                oldValues: existing.PlanId, newValues: "CancelAtPeriodEnd",
                details: $"Remains active until {effectiveUntil:O}"));
            await db.SaveChangesAsync(cancellationToken);

            return Ok(new
            {
                PlanId = existing.PlanId,
                Status = existing.Status.ToString(),
                CancelAtPeriodEnd = true,
                EffectiveUntil = effectiveUntil,
                Message = $"Cancellation scheduled. Your paid benefits remain active until {effectiveUntil:yyyy-MM-dd}, unless replaced earlier by a new upgrade."
            });
        }

        if (existing == null)
        {
            existing = UserSubscription.Create(userId, "plan-free", SubscriptionStatus.Active, "Free", null, null, "FreeTier", "Returned to Free tier.");
            db.UserSubscriptions.Add(existing);
        }
        else
        {
            existing.UpdateAssignment("plan-free", SubscriptionStatus.Active, "Free", null, null, "FreeTier", "Cancelled subscription and reverted to Free tier.");
        }

        db.SubscriptionHistories.Add(SubscriptionHistory.Create(
            userId, "plan-free", previousPlanId, "RevertedToFree", "Free", "Active", userId, "User cancelled subscription and reverted to Free tier."));
        db.AuditLogs.Add(AuditLog.Create("SubscriptionRevertedToFree", "UserSubscription", userId, oldValues: previousPlanId, newValues: "plan-free"));
        await db.SaveChangesAsync(cancellationToken);

        return Ok(new { PlanId = "plan-free", Status = "Active", CancelAtPeriodEnd = false });
    }
}

public record SelectPlanRequest(
    string PlanId,
    string BillingInterval = "Monthly",
    string? Note = null,
    string? PromoCode = null,
    string? PaymentMethod = null,
    string? PaymentReference = null);
public record ValidatePromoRequest(string Code, string PlanId = "plan-ready", string BillingInterval = "Monthly");
public record SubmitPaymentProofRequest(string PaymentMethod, string? PaymentReference = null, string? Note = null);
