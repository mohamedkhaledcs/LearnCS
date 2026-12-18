using LearnCS.Application.Contracts.AI;
using LearnCS.Domain.Curriculum;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Builds a live snapshot of a learner's strengths, weak mastery units, streak, and recommended next study target.
/// </summary>
internal sealed class LearnerTwinService(AppDbContext db) : ILearnerTwinService
{
    public async Task<LearnerDigitalTwinDto?> BuildAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        if (userId == Guid.Empty) return null;

        var user = await db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == userId, cancellationToken);
        if (user == null) return null;

        var profile = await db.UserProfiles.AsNoTracking().FirstOrDefaultAsync(p => p.UserId == userId, cancellationToken);
        var streak = await db.StudyStreaks.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);

        var progresses = await db.UserUnitProgresses
            .AsNoTracking()
            .Where(p => p.UserId == userId)
            .ToListAsync(cancellationToken);

        var units = await db.ReusableUnits
            .AsNoTracking()
            .Where(u => u.PublishStatus == ContentPublishStatus.Published)
            .Select(u => new
            {
                u.Id,
                u.TitleEn,
                u.TitleAr,
                u.Difficulty
            })
            .ToListAsync(cancellationToken);

        var unitMap = units.ToDictionary(u => u.Id, StringComparer.OrdinalIgnoreCase);

        var completedCount = progresses.Count(p =>
            p.Status == UnitProgressStatus.Completed || p.Status == UnitProgressStatus.Mastered);

        var strong = progresses
            .Where(p => p.MasteryScore >= 85 || p.Status == UnitProgressStatus.Mastered)
            .OrderByDescending(p => p.MasteryScore)
            .Take(4)
            .Select(p =>
            {
                unitMap.TryGetValue(p.UnitId, out var u);
                return new UnitProgressInsight(p.UnitId, u?.TitleEn ?? p.UnitId, u?.TitleAr ?? p.UnitId, p.MasteryScore);
            })
            .ToList();

        var weak = progresses
            .Where(p => p.MasteryScore > 0 && p.MasteryScore < 75 || (p.Status == UnitProgressStatus.InProgress && p.MasteryScore < 65))
            .OrderBy(p => p.MasteryScore)
            .Take(4)
            .Select(p =>
            {
                unitMap.TryGetValue(p.UnitId, out var u);
                return new UnitProgressInsight(p.UnitId, u?.TitleEn ?? p.UnitId, u?.TitleAr ?? p.UnitId, p.MasteryScore);
            })
            .ToList();

        var touchedIds = progresses.Select(p => p.UnitId).ToHashSet(StringComparer.OrdinalIgnoreCase);

        UnitProgressInsight? nextRecommended = null;
        if (weak.Count > 0)
        {
            nextRecommended = weak[0];
        }
        else
        {
            var firstUnstarted = await db.ModuleUnitPlacements
                .AsNoTracking()
                .Include(p => p.Module)
                .ThenInclude(m => m!.Path)
                .Where(p => p.Module != null && p.Module.Path != null)
                .OrderBy(p => p.Module!.Path!.DisplayOrder)
                .ThenBy(p => p.Module!.DisplayOrder)
                .ThenBy(p => p.DisplayOrder)
                .Select(p => p.UnitId)
                .FirstOrDefaultAsync(id => !touchedIds.Contains(id), cancellationToken);

            if (!string.IsNullOrWhiteSpace(firstUnstarted) && unitMap.TryGetValue(firstUnstarted, out var nextU))
            {
                nextRecommended = new UnitProgressInsight(nextU.Id, nextU.TitleEn, nextU.TitleAr, 0);
            }
        }

        var displayName = !string.IsNullOrWhiteSpace(profile?.DisplayName)
            ? profile!.DisplayName!
            : !string.IsNullOrWhiteSpace(profile?.FirstName)
                ? profile!.FullName
                : user.Username;

        return new LearnerDigitalTwinDto(
            DisplayName: displayName,
            CurrentStreakDays: streak?.CurrentStreak ?? 0,
            CompletedUnitsCount: completedCount,
            TotalPublishedUnits: units.Count,
            StrongUnits: strong,
            WeakUnits: weak,
            RecommendedNextUnit: nextRecommended
        );
    }
}
