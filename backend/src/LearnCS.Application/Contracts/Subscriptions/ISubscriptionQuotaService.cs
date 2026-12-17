namespace LearnCS.Application.Contracts.Subscriptions;

public record SubscriptionEntitlementsDto(
    string PlanId,
    string PlanName,
    string Status,
    bool FastTrackCorePaths,
    bool FastTrackAllPaths,
    int MaxFastTrackPaths,
    int DailyAssessmentLimit, // -1 = unlimited
    int DailyAiMessageLimit,  // -1 = unlimited
    int DailyRevisionLimit,   // always 1 for fair XP accumulation
    bool AllowIntermediateProjects,
    bool AllowAdvancedProjects,
    bool CertificatesEnabled,
    bool PriorityReview,
    bool CancelAtPeriodEnd,
    DateTime? ExpiresAt
);

public record UserQuotaStatusDto(
    SubscriptionEntitlementsDto Entitlements,
    int AssessmentsUsedToday,
    int AiMessagesUsedToday,
    int RevisionsCompletedToday,
    DateTime NextResetUtc
);

public interface ISubscriptionQuotaService
{
    Task<SubscriptionEntitlementsDto> GetEntitlementsAsync(Guid userId, bool isElevatedRole = false, CancellationToken cancellationToken = default);
    Task<UserQuotaStatusDto> GetQuotaStatusAsync(Guid userId, bool isElevatedRole = false, CancellationToken cancellationToken = default);
}
