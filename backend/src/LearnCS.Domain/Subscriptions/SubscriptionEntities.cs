using LearnCS.Domain.Common;

namespace LearnCS.Domain.Subscriptions;

public enum SubscriptionStatus
{
    Active = 0,
    PendingPayment = 1,
    PendingApproval = 2,
    Expired = 3,
    Cancelled = 4
}

public enum SubscriptionRequestStatus
{
    PendingApproval = 0,
    Approved = 1,
    Rejected = 2,
    Superseded = 3,
    Cancelled = 4
}

public class SubscriptionPlan
{
    public string Id { get; private set; } = string.Empty;
    public string Name { get; private set; } = string.Empty;
    public string? Badge { get; private set; }
    public string DescriptionEn { get; private set; } = string.Empty;
    public string DescriptionAr { get; private set; } = string.Empty;
    public decimal MonthlyPrice { get; private set; }
    public decimal? OriginalMonthlyPrice { get; private set; }
    public decimal AnnualPrice { get; private set; }
    public decimal? OriginalAnnualPrice { get; private set; }
    public string FeaturesEnJson { get; private set; } = "[]";
    public string FeaturesArJson { get; private set; } = "[]";
    public string EntitlementsJson { get; private set; } = "{}";
    public bool IsPopular { get; private set; }
    public bool IsActive { get; private set; } = true;
    public int DisplayOrder { get; private set; }
    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; private set; }

    private SubscriptionPlan() { }

    public static SubscriptionPlan Create(
        string id,
        string name,
        string descriptionEn,
        string descriptionAr,
        decimal monthlyPrice,
        decimal? originalMonthlyPrice,
        decimal annualPrice,
        decimal? originalAnnualPrice,
        string featuresEnJson,
        string featuresArJson,
        string entitlementsJson,
        int displayOrder,
        string? badge = null,
        bool isPopular = false)
    {
        return new SubscriptionPlan
        {
            Id = id.Trim().ToLowerInvariant(),
            Name = name,
            Badge = badge,
            DescriptionEn = descriptionEn,
            DescriptionAr = descriptionAr,
            MonthlyPrice = monthlyPrice,
            OriginalMonthlyPrice = originalMonthlyPrice,
            AnnualPrice = annualPrice,
            OriginalAnnualPrice = originalAnnualPrice,
            FeaturesEnJson = featuresEnJson,
            FeaturesArJson = featuresArJson,
            EntitlementsJson = entitlementsJson,
            DisplayOrder = displayOrder,
            IsPopular = isPopular
        };
    }

    public void Update(
        string name,
        string? badge,
        string descriptionEn,
        string descriptionAr,
        decimal monthlyPrice,
        decimal? originalMonthlyPrice,
        decimal annualPrice,
        decimal? originalAnnualPrice,
        string featuresEnJson,
        string featuresArJson,
        string entitlementsJson,
        bool isPopular,
        bool isActive,
        int displayOrder)
    {
        Name = name;
        Badge = badge;
        DescriptionEn = descriptionEn;
        DescriptionAr = descriptionAr;
        MonthlyPrice = monthlyPrice;
        OriginalMonthlyPrice = originalMonthlyPrice;
        AnnualPrice = annualPrice;
        OriginalAnnualPrice = originalAnnualPrice;
        FeaturesEnJson = featuresEnJson;
        FeaturesArJson = featuresArJson;
        EntitlementsJson = entitlementsJson;
        IsPopular = isPopular;
        IsActive = isActive;
        DisplayOrder = displayOrder;
        UpdatedAt = DateTime.UtcNow;
    }
}

public class UserSubscription : BaseEntity
{
    public Guid UserId { get; private set; }
    public string PlanId { get; private set; } = "plan-free";
    public SubscriptionStatus Status { get; private set; } = SubscriptionStatus.Active;
    public string BillingInterval { get; private set; } = "Monthly"; // Monthly | Annual | AdminAssigned | Free
    public DateTime StartedAt { get; private set; } = DateTime.UtcNow;
    public DateTime? ExpiresAt { get; private set; }
    public bool CancelAtPeriodEnd { get; private set; }
    public DateTime? CancelledAt { get; private set; }
    public Guid? AssignedByUserId { get; private set; }
    public string? PaymentStatus { get; private set; }
    public string? Notes { get; private set; }

    public SubscriptionPlan? Plan { get; private set; }

    private UserSubscription() { }

    public static UserSubscription Create(
        Guid userId,
        string planId,
        SubscriptionStatus status,
        string billingInterval,
        DateTime? expiresAt = null,
        Guid? assignedByUserId = null,
        string? paymentStatus = null,
        string? notes = null)
    {
        return new UserSubscription
        {
            UserId = userId,
            PlanId = planId.Trim().ToLowerInvariant(),
            Status = status,
            BillingInterval = billingInterval,
            StartedAt = DateTime.UtcNow,
            ExpiresAt = expiresAt,
            CancelAtPeriodEnd = false,
            CancelledAt = null,
            AssignedByUserId = assignedByUserId,
            PaymentStatus = paymentStatus,
            Notes = notes
        };
    }

    public void UpdateAssignment(
        string planId,
        SubscriptionStatus status,
        string billingInterval,
        DateTime? expiresAt,
        Guid? assignedByUserId,
        string? paymentStatus,
        string? notes)
    {
        PlanId = planId.Trim().ToLowerInvariant();
        Status = status;
        BillingInterval = billingInterval;
        StartedAt = DateTime.UtcNow;
        ExpiresAt = expiresAt;
        CancelAtPeriodEnd = false;
        CancelledAt = null;
        AssignedByUserId = assignedByUserId;
        PaymentStatus = paymentStatus;
        Notes = notes;
        SetUpdated();
    }

    public void ScheduleCancellation(DateTime effectiveUntil, string? notes = null)
    {
        CancelAtPeriodEnd = true;
        CancelledAt = DateTime.UtcNow;
        ExpiresAt = effectiveUntil;
        if (!string.IsNullOrWhiteSpace(notes))
        {
            Notes = notes;
        }
        SetUpdated();
    }
}

public class SubscriptionHistory : BaseEntity
{
    public Guid UserId { get; private set; }
    public string PlanId { get; private set; } = string.Empty;
    public string? PreviousPlanId { get; private set; }
    public string Action { get; private set; } = string.Empty;
    public string BillingInterval { get; private set; } = "Monthly";
    public string Status { get; private set; } = "Active";
    public Guid? PerformedByUserId { get; private set; }
    public string? Notes { get; private set; }

    private SubscriptionHistory() { }

    public static SubscriptionHistory Create(
        Guid userId,
        string planId,
        string? previousPlanId,
        string action,
        string billingInterval,
        string status,
        Guid? performedByUserId = null,
        string? notes = null)
    {
        return new SubscriptionHistory
        {
            UserId = userId,
            PlanId = planId,
            PreviousPlanId = previousPlanId,
            Action = action,
            BillingInterval = billingInterval,
            Status = status,
            PerformedByUserId = performedByUserId,
            Notes = notes
        };
    }
}

public class SubscriptionRequest : BaseEntity
{
    public Guid UserId { get; private set; }
    public string RequestedPlanId { get; private set; } = string.Empty;
    public string? PreviousActivePlanId { get; private set; }
    public string BillingInterval { get; private set; } = "Monthly";
    public SubscriptionRequestStatus Status { get; private set; } = SubscriptionRequestStatus.PendingApproval;
    public string OrderReference { get; private set; } = string.Empty;
    public string? PromoCodeApplied { get; private set; }
    public int DiscountPercent { get; private set; }
    public decimal OriginalPrice { get; private set; }
    public decimal FinalPrice { get; private set; }
    public string? PaymentMethod { get; private set; }
    public string? PaymentReference { get; private set; }
    public string? Notes { get; private set; }
    public Guid? ReviewedByUserId { get; private set; }
    public DateTime? ReviewedAt { get; private set; }

    public SubscriptionPlan? RequestedPlan { get; private set; }

    private SubscriptionRequest() { }

    public static SubscriptionRequest Create(
        Guid userId,
        string requestedPlanId,
        string? previousActivePlanId,
        string billingInterval,
        string? notes = null,
        string? orderReference = null,
        string? promoCodeApplied = null,
        int discountPercent = 0,
        decimal originalPrice = 0m,
        decimal finalPrice = 0m,
        string? paymentMethod = null,
        string? paymentReference = null)
    {
        var generatedRef = string.IsNullOrWhiteSpace(orderReference)
            ? $"LCS-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString("N")[..6].ToUpperInvariant()}"
            : orderReference.Trim().ToUpperInvariant();

        return new SubscriptionRequest
        {
            UserId = userId,
            RequestedPlanId = requestedPlanId.Trim().ToLowerInvariant(),
            PreviousActivePlanId = previousActivePlanId?.Trim().ToLowerInvariant(),
            BillingInterval = billingInterval,
            Status = SubscriptionRequestStatus.PendingApproval,
            OrderReference = generatedRef,
            PromoCodeApplied = string.IsNullOrWhiteSpace(promoCodeApplied) ? null : promoCodeApplied.Trim().ToUpperInvariant(),
            DiscountPercent = Math.Clamp(discountPercent, 0, 100),
            OriginalPrice = originalPrice,
            FinalPrice = finalPrice,
            PaymentMethod = string.IsNullOrWhiteSpace(paymentMethod) ? null : paymentMethod.Trim(),
            PaymentReference = string.IsNullOrWhiteSpace(paymentReference) ? null : paymentReference.Trim(),
            Notes = notes
        };
    }

    public void UpdatePaymentSubmission(string paymentMethod, string? paymentReference, string? note = null)
    {
        PaymentMethod = paymentMethod.Trim();
        PaymentReference = string.IsNullOrWhiteSpace(paymentReference) ? null : paymentReference.Trim();
        if (!string.IsNullOrWhiteSpace(note))
        {
            Notes = note.Trim();
        }
        SetUpdated();
    }

    public void MarkSuperseded(string replacedByPlanId)
    {
        Status = SubscriptionRequestStatus.Superseded;
        ReviewedAt = DateTime.UtcNow;
        Notes = $"Superseded by new plan selection ({replacedByPlanId}).";
        SetUpdated();
    }

    public void MarkCancelled(string? reason = null)
    {
        Status = SubscriptionRequestStatus.Cancelled;
        ReviewedAt = DateTime.UtcNow;
        Notes = string.IsNullOrWhiteSpace(reason) ? "Cancelled by learner." : reason;
        SetUpdated();
    }

    public void Approve(Guid reviewerId, string? note = null)
    {
        Status = SubscriptionRequestStatus.Approved;
        ReviewedByUserId = reviewerId;
        ReviewedAt = DateTime.UtcNow;
        if (!string.IsNullOrWhiteSpace(note)) Notes = note;
        SetUpdated();
    }

    public void Reject(Guid reviewerId, string? note = null)
    {
        Status = SubscriptionRequestStatus.Rejected;
        ReviewedByUserId = reviewerId;
        ReviewedAt = DateTime.UtcNow;
        Notes = string.IsNullOrWhiteSpace(note) ? "Rejected by administrator." : note;
        SetUpdated();
    }
}

public class PromoCode : BaseEntity
{
    public string Code { get; private set; } = string.Empty;
    public string? InfluencerName { get; private set; }
    public string? TargetPlanId { get; private set; } // Null means applies to all paid plans
    public int DiscountPercent { get; private set; } // 1..100
    public int MaxRedemptions { get; private set; } // <=0 means unlimited
    public int CurrentRedemptions { get; private set; }
    public DateTime? ExpiresAt { get; private set; }
    public bool IsActive { get; private set; } = true;
    public Guid? CreatedByUserId { get; private set; }

    private PromoCode() { }

    public static PromoCode Create(
        string code,
        int discountPercent,
        string? influencerName = null,
        string? targetPlanId = null,
        int maxRedemptions = 0,
        DateTime? expiresAt = null,
        Guid? createdByUserId = null)
    {
        return new PromoCode
        {
            Code = code.Trim().ToUpperInvariant(),
            InfluencerName = string.IsNullOrWhiteSpace(influencerName) ? null : influencerName.Trim(),
            TargetPlanId = string.IsNullOrWhiteSpace(targetPlanId) ? null : targetPlanId.Trim().ToLowerInvariant(),
            DiscountPercent = Math.Clamp(discountPercent, 1, 100),
            MaxRedemptions = Math.Max(0, maxRedemptions),
            CurrentRedemptions = 0,
            ExpiresAt = expiresAt,
            IsActive = true,
            CreatedByUserId = createdByUserId
        };
    }

    public bool IsValidFor(string planId, DateTime nowUtc)
    {
        if (!IsActive) return false;
        if (ExpiresAt.HasValue && ExpiresAt.Value <= nowUtc) return false;
        if (MaxRedemptions > 0 && CurrentRedemptions >= MaxRedemptions) return false;
        if (!string.IsNullOrWhiteSpace(TargetPlanId) &&
            !string.Equals(TargetPlanId, planId.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }
        return true;
    }

    public void IncrementRedemption()
    {
        CurrentRedemptions++;
        SetUpdated();
    }

    public void SetActive(bool active)
    {
        IsActive = active;
        SetUpdated();
    }
}
