using System.Text.Json;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Domain.Platform;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.Infrastructure.Subscriptions;

public sealed class SubscriptionQuotaService(AppDbContext db) : ISubscriptionQuotaService
{
    private static Dictionary<string, JsonElement> ParseJsonDict(string? json)
    {
        if (string.IsNullOrWhiteSpace(json)) return [];
        try
        {
            return JsonSerializer.Deserialize<Dictionary<string, JsonElement>>(json) ?? [];
        }
        catch
        {
            return [];
        }
    }

    private static int ReadInt(Dictionary<string, JsonElement> dict, string key, int fallback)
    {
        if (dict.TryGetValue(key, out var el) && el.ValueKind == JsonValueKind.Number && el.TryGetInt32(out var v))
        {
            return v;
        }
        return fallback;
    }

    private static bool ReadBool(Dictionary<string, JsonElement> dict, string key, bool fallback)
    {
        if (dict.TryGetValue(key, out var el))
        {
            if (el.ValueKind == JsonValueKind.True) return true;
            if (el.ValueKind == JsonValueKind.False) return false;
        }
        return fallback;
    }

    public async Task<SubscriptionEntitlementsDto> GetEntitlementsAsync(
        Guid userId,
        bool isElevatedRole = false,
        CancellationToken cancellationToken = default)
    {
        if (isElevatedRole)
        {
            return new SubscriptionEntitlementsDto(
                PlanId: "plan-high",
                PlanName: "High",
                Status: "Active",
                FastTrackCorePaths: true,
                FastTrackAllPaths: true,
                MaxFastTrackPaths: -1,
                DailyAssessmentLimit: -1,
                DailyAiMessageLimit: -1,
                DailyRevisionLimit: 1,
                AllowIntermediateProjects: true,
                AllowAdvancedProjects: true,
                CertificatesEnabled: true,
                PriorityReview: true,
                CancelAtPeriodEnd: false,
                ExpiresAt: null
            );
        }

        var now = DateTime.UtcNow;
        var sub = userId == Guid.Empty
            ? null
            : await db.UserSubscriptions
                .FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);

        // Auto-expire paid subscriptions cleanly at period end (or when ExpiresAt has passed)
        if (sub != null && sub.PlanId != "plan-free" && sub.ExpiresAt.HasValue && sub.ExpiresAt.Value <= now)
        {
            var expiredPlanId = sub.PlanId;
            sub.UpdateAssignment(
                "plan-free",
                SubscriptionStatus.Active,
                "Free",
                null,
                null,
                "FreeTier",
                $"Previous {expiredPlanId} subscription ended on {sub.ExpiresAt:yyyy-MM-dd}; transitioned to Free tier."
            );
            db.SubscriptionHistories.Add(SubscriptionHistory.Create(
                userId,
                "plan-free",
                expiredPlanId,
                "SubscriptionPeriodEnded",
                "Free",
                "Active",
                userId,
                "Subscription expired at period end; reverted to Free plan."
            ));
            await db.SaveChangesAsync(cancellationToken);
            sub = await db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
        }

        var effectivePlanId = (sub != null && sub.Status == SubscriptionStatus.Active)
            ? sub.PlanId.Trim().ToLowerInvariant()
            : "plan-free";

        var plan = await db.SubscriptionPlans.AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == effectivePlanId, cancellationToken);

        var dict = ParseJsonDict(plan?.EntitlementsJson);

        return effectivePlanId switch
        {
            "plan-high" => new SubscriptionEntitlementsDto(
                PlanId: "plan-high",
                PlanName: plan?.Name ?? "High",
                Status: sub?.Status.ToString() ?? "Active",
                FastTrackCorePaths: true,
                FastTrackAllPaths: true,
                MaxFastTrackPaths: ReadInt(dict, "maxPaths", -1),
                DailyAssessmentLimit: ReadInt(dict, "dailyAssessments", -1),
                DailyAiMessageLimit: ReadInt(dict, "aiMessagesPerDay", -1),
                DailyRevisionLimit: 1,
                AllowIntermediateProjects: true,
                AllowAdvancedProjects: true,
                CertificatesEnabled: ReadBool(dict, "certificates", true),
                PriorityReview: ReadBool(dict, "priorityReview", true),
                CancelAtPeriodEnd: sub?.CancelAtPeriodEnd ?? false,
                ExpiresAt: sub?.ExpiresAt
            ),
            "plan-ready" => new SubscriptionEntitlementsDto(
                PlanId: "plan-ready",
                PlanName: plan?.Name ?? "Ready",
                Status: sub?.Status.ToString() ?? "Active",
                FastTrackCorePaths: true,
                FastTrackAllPaths: true,
                MaxFastTrackPaths: ReadInt(dict, "maxPaths", 14),
                DailyAssessmentLimit: ReadInt(dict, "dailyAssessments", 40),
                DailyAiMessageLimit: ReadInt(dict, "aiMessagesPerDay", 120),
                DailyRevisionLimit: 1,
                AllowIntermediateProjects: true,
                AllowAdvancedProjects: true,
                CertificatesEnabled: ReadBool(dict, "certificates", true),
                PriorityReview: ReadBool(dict, "priorityReview", false),
                CancelAtPeriodEnd: sub?.CancelAtPeriodEnd ?? false,
                ExpiresAt: sub?.ExpiresAt
            ),
            "plan-mini" => new SubscriptionEntitlementsDto(
                PlanId: "plan-mini",
                PlanName: plan?.Name ?? "Mini",
                Status: sub?.Status.ToString() ?? "Active",
                FastTrackCorePaths: true,
                FastTrackAllPaths: false,
                MaxFastTrackPaths: ReadInt(dict, "maxPaths", 6),
                DailyAssessmentLimit: ReadInt(dict, "dailyAssessments", 15),
                DailyAiMessageLimit: ReadInt(dict, "aiMessagesPerDay", 30),
                DailyRevisionLimit: 1,
                AllowIntermediateProjects: true,
                AllowAdvancedProjects: false,
                CertificatesEnabled: ReadBool(dict, "certificates", false),
                PriorityReview: false,
                CancelAtPeriodEnd: sub?.CancelAtPeriodEnd ?? false,
                ExpiresAt: sub?.ExpiresAt
            ),
            _ => new SubscriptionEntitlementsDto(
                PlanId: "plan-free",
                PlanName: plan?.Name ?? "Free",
                Status: sub?.Status.ToString() ?? "Active",
                FastTrackCorePaths: false,
                FastTrackAllPaths: false,
                MaxFastTrackPaths: ReadInt(dict, "maxPaths", 2),
                DailyAssessmentLimit: ReadInt(dict, "dailyAssessments", 5),
                DailyAiMessageLimit: ReadInt(dict, "aiMessagesPerDay", 5),
                DailyRevisionLimit: 1,
                AllowIntermediateProjects: false,
                AllowAdvancedProjects: false,
                CertificatesEnabled: false,
                PriorityReview: false,
                CancelAtPeriodEnd: sub?.CancelAtPeriodEnd ?? false,
                ExpiresAt: sub?.ExpiresAt
            )
        };
    }

    public async Task<UserQuotaStatusDto> GetQuotaStatusAsync(
        Guid userId,
        bool isElevatedRole = false,
        CancellationToken cancellationToken = default)
    {
        var entitlements = await GetEntitlementsAsync(userId, isElevatedRole, cancellationToken);
        var todayUtc = DateTime.UtcNow.Date;
        var nextReset = todayUtc.AddDays(1);

        if (userId == Guid.Empty)
        {
            return new UserQuotaStatusDto(entitlements, 0, 0, 0, nextReset);
        }

        var assessmentsToday = await db.UnitQuizAttempts.AsNoTracking()
            .CountAsync(a => a.UserId == userId && a.StartedAt >= todayUtc, cancellationToken);

        var aiMessagesToday = await db.AiMessages.AsNoTracking()
            .CountAsync(m =>
                m.Role == AiMessageRole.User &&
                m.CreatedAt >= todayUtc &&
                m.Conversation != null &&
                m.Conversation.UserId == userId,
                cancellationToken);

        var revisionsToday = await db.UserXpEvents.AsNoTracking()
            .CountAsync(x => x.UserId == userId && (x.Source == "DailyRevision" || x.Source == "DailyRevisionAttempt") && x.CreatedAt >= todayUtc, cancellationToken);

        return new UserQuotaStatusDto(
            Entitlements: entitlements,
            AssessmentsUsedToday: assessmentsToday,
            AiMessagesUsedToday: aiMessagesToday,
            RevisionsCompletedToday: revisionsToday,
            NextResetUtc: nextReset
        );
    }
}
