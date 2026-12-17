using System.Security.Claims;
using System.Text.Json;
using System.Text.Json.Serialization;
using LearnCS.Application.Contracts.Subscriptions;
using LearnCS.Domain.Curriculum;
using LearnCS.Domain.Gamification;
using LearnCS.Domain.Intelligence;
using LearnCS.Domain.Platform;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using LearnCS.Infrastructure.Seeding;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LearnCS.API.Controllers;

[ApiController]
[Route("api/curriculum")]
public class CurriculumController(
    AppDbContext db,
    ISubscriptionQuotaService? quotaService = null) : ApiControllerBase
{
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNameCaseInsensitive = true
    };

    private static T? TryDeserialize<T>(string? json) where T : class
    {
        if (string.IsNullOrWhiteSpace(json)) return null;
        try { return JsonSerializer.Deserialize<T>(json, JsonOpts); }
        catch { return null; }
    }

    private async Task<HashSet<string>> GetCompletedUnitSetAsync(Guid userId, CancellationToken cancellationToken)
    {
        if (userId == Guid.Empty) return [];

        var canonical = await db.UserUnitProgresses
            .AsNoTracking()
            .Where(p => p.UserId == userId && (p.Status == UnitProgressStatus.Completed || p.Status == UnitProgressStatus.Mastered))
            .Select(p => p.UnitId)
            .ToListAsync(cancellationToken);

        var legacy = await db.AuditLogs
            .AsNoTracking()
            .Where(a => a.UserId == userId && a.Action == "UnitCompleted" && a.NewValuesJson != null)
            .Select(a => a.NewValuesJson!)
            .ToListAsync(cancellationToken);

        var set = new HashSet<string>(canonical, StringComparer.OrdinalIgnoreCase);
        foreach (var l in legacy) set.Add(l.Trim().ToLowerInvariant());
        return set;
    }

    private bool HasElevatedPreviewRole() =>
        User.IsInRole("Admin") || User.IsInRole("SuperAdmin") || User.IsInRole("ContentManager");

    private async Task<SubscriptionEntitlementsDto> ResolveEntitlementsAsync(Guid userId, CancellationToken cancellationToken)
    {
        var isElevated = HasElevatedPreviewRole();
        if (quotaService != null)
        {
            return await quotaService.GetEntitlementsAsync(userId, isElevated, cancellationToken);
        }

        if (isElevated)
        {
            return new SubscriptionEntitlementsDto("plan-high", "High", "Active", true, true, -1, -1, -1, 1, true, true, true, true, false, null);
        }

        var hasPaid = await HasActivePaidSubscriptionAsync(userId, cancellationToken);
        return hasPaid
            ? new SubscriptionEntitlementsDto("plan-ready", "Ready", "Active", true, true, 14, 40, 120, 1, true, true, true, false, false, null)
            : new SubscriptionEntitlementsDto("plan-free", "Free", "Active", false, false, 2, 5, 5, 1, false, false, false, false, false, null);
    }

    private bool HasFastTrackOnPath(int pathDisplayOrder, SubscriptionEntitlementsDto entitlements) =>
        HasElevatedPreviewRole()
        || entitlements.FastTrackAllPaths
        || (entitlements.FastTrackCorePaths && pathDisplayOrder <= 6);

    private async Task<(bool IsSequentialLocked, string? RequiredUnitId, string? BlockCode)> CheckUnitProgressionLockAsync(
        string unitId,
        Guid userId,
        HashSet<string> completedUnits,
        SubscriptionEntitlementsDto entitlements,
        CancellationToken cancellationToken)
    {
        if (HasElevatedPreviewRole() || entitlements.FastTrackAllPaths)
            return (false, null, null);

        var placements = await db.ModuleUnitPlacements
            .AsNoTracking()
            .Where(pl => pl.UnitId == unitId)
            .Select(pl => new { pl.Module!.PathId })
            .Distinct()
            .ToListAsync(cancellationToken);

        if (placements.Count == 0)
            return (false, null, null);

        var candidatePathIds = placements.Select(x => x.PathId).Distinct().ToList();
        var paths = await db.CurriculumPaths
            .AsNoTracking()
            .Where(p => candidatePathIds.Contains(p.Id))
            .Include(p => p.Modules.OrderBy(m => m.DisplayOrder))
                .ThenInclude(m => m.Placements.OrderBy(pl => pl.DisplayOrder))
            .ToListAsync(cancellationToken);

        // Build path completion map when evaluating path-level hard locks
        var allPlacedPaths = paths.Count == 0
            ? []
            : await db.CurriculumPaths.AsNoTracking()
                .Include(p => p.Modules)
                    .ThenInclude(m => m.Placements)
                .ToListAsync(cancellationToken);
        var pathMap = allPlacedPaths.ToDictionary(
            p => p.Id,
            p => p.Modules.SelectMany(m => m.Placements).Select(pl => pl.UnitId).Distinct().ToList(),
            StringComparer.OrdinalIgnoreCase);

        string? firstBlockerUnitId = null;
        string? blockerCode = null;

        foreach (var path in paths)
        {
            if (HasFastTrackOnPath(path.DisplayOrder, entitlements))
                return (false, null, null);

            var pathPrereqs = TryDeserialize<List<PrereqRuleDto>>(path.PrerequisitesJson) ?? [];
            var pathPrereqsMet = pathPrereqs
                .Where(r => r.Enforcement == "hard_lock")
                .All(r => EvaluateRule(r, completedUnits, pathMap));

            if (!pathPrereqsMet)
            {
                blockerCode ??= "PATH_PREREQ_LOCKED";
                continue;
            }

            var orderedUnitIds = path.Modules
                .OrderBy(m => m.DisplayOrder)
                .SelectMany(m => m.Placements.OrderBy(pl => pl.DisplayOrder))
                .Select(pl => pl.UnitId)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();

            var idx = orderedUnitIds.FindIndex(id => string.Equals(id, unitId, StringComparison.OrdinalIgnoreCase));
            if (idx <= 0)
                return (false, null, null);

            var prevUnitId = orderedUnitIds[idx - 1];
            if (completedUnits.Contains(prevUnitId))
                return (false, null, null);

            firstBlockerUnitId ??= prevUnitId;
            blockerCode = "SEQUENTIAL_UNIT_LOCKED";
        }

        return (true, firstBlockerUnitId, blockerCode ?? "SEQUENTIAL_UNIT_LOCKED");
    }

    private async Task<bool> HasActivePaidSubscriptionAsync(Guid userId, CancellationToken cancellationToken)
    {
        if (userId == Guid.Empty) return false;
        var now = DateTime.UtcNow;
        return await db.UserSubscriptions.AsNoTracking()
            .AnyAsync(s => s.UserId == userId
                && s.PlanId != "plan-free"
                && s.Status == SubscriptionStatus.Active
                && (s.ExpiresAt == null || s.ExpiresAt > now),
                cancellationToken);
    }

    [HttpGet("concepts")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetCanonicalConcepts(CancellationToken cancellationToken)
    {
        var includeUnpublished = HasElevatedPreviewRole();
        var concepts = await db.CanonicalConcepts
            .AsNoTracking()
            .Where(c => includeUnpublished || c.PublishStatus == ContentPublishStatus.Published)
            .OrderBy(c => c.Domain)
            .ThenBy(c => c.Id)
            .Select(c => new
            {
                c.Id,
                Title = new { en = c.TitleEn, ar = c.TitleAr },
                Description = new { en = c.DescriptionEn, ar = c.DescriptionAr },
                c.Domain,
                PublishStatus = c.PublishStatus.ToString()
            })
            .ToListAsync(cancellationToken);

        return Ok(concepts);
    }

    [HttpGet("paths")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetPaths(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var isElevated = HasElevatedPreviewRole();
        var entitlements = await ResolveEntitlementsAsync(userId, cancellationToken);
        var completedUnits = await GetCompletedUnitSetAsync(userId, cancellationToken);
        var inProgressUnits = userId == Guid.Empty
            ? []
            : await db.UserUnitProgresses.AsNoTracking()
                .Where(p => p.UserId == userId && p.Status == UnitProgressStatus.InProgress)
                .Select(p => p.UnitId)
                .ToHashSetAsync(cancellationToken);

        var paths = await db.CurriculumPaths
            .Where(p => isElevated || p.PublishStatus == ContentPublishStatus.Published)
            .OrderBy(p => p.DisplayOrder)
            .Include(p => p.Modules.OrderBy(m => m.DisplayOrder))
                .ThenInclude(m => m.Placements.OrderBy(pl => pl.DisplayOrder))
                    .ThenInclude(pl => pl.Unit)
                        .ThenInclude(u => u!.Sections)
            .Include(p => p.Modules)
                .ThenInclude(m => m.Placements)
                    .ThenInclude(pl => pl.Unit)
                        .ThenInclude(u => u!.Sessions)
            .AsNoTracking()
            .ToListAsync(cancellationToken);

        var pathMap = paths.ToDictionary(
            p => p.Id,
            p => p.Modules.SelectMany(m => m.Placements).Select(pl => pl.UnitId).Distinct().ToList(),
            StringComparer.OrdinalIgnoreCase
        );

        var result = paths.Select(p =>
        {
            var fastTrackOnPath = HasFastTrackOnPath(p.DisplayOrder, entitlements);
            var orderedPathUnits = p.Modules.OrderBy(m => m.DisplayOrder)
                .SelectMany(m => m.Placements.OrderBy(pl => pl.DisplayOrder))
                .Where(pl => pl.Unit != null && (isElevated || pl.Unit.PublishStatus == ContentPublishStatus.Published))
                .Select(pl => pl.UnitId)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
            var unitOrderIndex = orderedPathUnits
                .Select((id, idx) => (id, idx))
                .ToDictionary(x => x.id, x => x.idx, StringComparer.OrdinalIgnoreCase);

            var allPathUnitIds = pathMap[p.Id];
            var completedInPath = allPathUnitIds.Count(id => completedUnits.Contains(id));
            var pathPrereqs = TryDeserialize<List<PrereqRuleDto>>(p.PrerequisitesJson) ?? [];
            var missingPathPrereqs = new List<string>();
            foreach (var rule in pathPrereqs)
            {
                if (rule.Enforcement == "hard_lock" && !EvaluateRule(rule, completedUnits, pathMap))
                {
                    missingPathPrereqs.AddRange(rule.RequiredIds);
                }
            }
            var pathUnlocked = fastTrackOnPath || missingPathPrereqs.Count == 0;

            return new
            {
                p.Id,
                Title = new { en = p.TitleEn, ar = p.TitleAr },
                Description = new { en = p.DescriptionEn, ar = p.DescriptionAr },
                TargetAudience = p.TargetAudienceEn != null ? new { en = p.TargetAudienceEn, ar = p.TargetAudienceAr ?? p.TargetAudienceEn } : null,
                p.Category,
                p.DisplayOrder,
                PublishStatus = p.PublishStatus.ToString(),
                Prerequisites = pathPrereqs,
                RecommendedNextPaths = TryDeserialize<List<string>>(p.RecommendedNextPathsJson) ?? [],
                TotalUnits = allPathUnitIds.Count,
                CompletedUnits = completedInPath,
                ProgressPercent = allPathUnitIds.Count > 0 ? Math.Round((decimal)completedInPath / allPathUnitIds.Count * 100m, 1) : 0m,
                IsUnlocked = pathUnlocked,
                HasFastTrackAccess = fastTrackOnPath,
                RequiresSequentialProgression = !fastTrackOnPath,
                MissingPrerequisitePaths = missingPathPrereqs.Distinct().ToList(),
                CurrentPlanId = entitlements.PlanId,
                Modules = p.Modules.OrderBy(m => m.DisplayOrder).Select(m => new
                {
                    m.Id,
                    Title = new { en = m.TitleEn, ar = m.TitleAr },
                    Description = new { en = m.DescriptionEn, ar = m.DescriptionAr },
                    m.DisplayOrder,
                    Units = m.Placements.OrderBy(pl => pl.DisplayOrder)
                        .Where(pl => pl.Unit != null && (isElevated || pl.Unit.PublishStatus == ContentPublishStatus.Published))
                        .Select(pl =>
                        {
                            var u = pl.Unit!;
                            var unitPrereqs = TryDeserialize<List<PrereqRuleDto>>(u.PrerequisitesJson) ?? [];
                            var prereqUnlocked = unitPrereqs.Where(r => r.Enforcement == "hard_lock").All(r => EvaluateRule(r, completedUnits, pathMap));

                            var idx = unitOrderIndex.GetValueOrDefault(u.Id, 0);
                            var prevUnitId = idx > 0 ? orderedPathUnits[idx - 1] : null;
                            var seqUnlocked = fastTrackOnPath || (pathUnlocked && (idx == 0 || (prevUnitId != null && completedUnits.Contains(prevUnitId))));
                            var unlocked = isElevated || (prereqUnlocked && seqUnlocked);

                            return new
                            {
                                u.Id,
                                u.ConceptId,
                                Title = new { en = u.TitleEn, ar = u.TitleAr },
                                Description = new { en = u.DescriptionEn, ar = u.DescriptionAr },
                                u.Difficulty,
                                u.EstimatedMinutes,
                                u.IsFreeTier,
                                HasSubscriptionAccess = true,
                                IsSubscriptionLocked = false,
                                IsSequentialLocked = !fastTrackOnPath && !unlocked,
                                RequiredPreviousUnitId = (!unlocked && prevUnitId != null && !completedUnits.Contains(prevUnitId)) ? prevUnitId : null,
                                Tags = TryDeserialize<List<string>>(u.TagsJson) ?? [],
                                InteractiveModuleIds = TryDeserialize<List<string>>(u.InteractiveModuleIdsJson) ?? [],
                                Prerequisites = unitPrereqs,
                                SessionsCount = u.Sessions.Count,
                                SectionsCount = u.Sections.Count,
                                Status = completedUnits.Contains(u.Id) ? "completed" : (inProgressUnits.Contains(u.Id) ? "in_progress" : "not_started"),
                                IsUnlocked = unlocked,
                                pl.IsOptional
                            };
                        })
                })
            };
        });

        return Ok(result);
    }

    [HttpGet("units/{unitId}")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetUnit(string unitId, CancellationToken cancellationToken)
    {
        var normalizedId = unitId.Trim().ToLowerInvariant();
        var unit = await db.ReusableUnits
            .Include(u => u.Concept)
            .Include(u => u.Sessions.OrderBy(ss => ss.DisplayOrder))
            .Include(u => u.Sections.OrderBy(s => s.DisplayOrder))
            .Include(u => u.Placements)
                .ThenInclude(pl => pl.Module)
                    .ThenInclude(m => m!.Path)
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Id == normalizedId, cancellationToken);

        var isElevated = HasElevatedPreviewRole();
        if (unit == null || (!isElevated && unit.PublishStatus != ContentPublishStatus.Published))
            return NotFound(new { message = $"Learning unit '{unitId}' was not found." });

        var userId = GetUserId();
        var entitlements = await ResolveEntitlementsAsync(userId, cancellationToken);
        var completedUnits = await GetCompletedUnitSetAsync(userId, cancellationToken);
        var (isSequentialLocked, requiredPrevUnitId, seqBlockCode) =
            await CheckUnitProgressionLockAsync(normalizedId, userId, completedUnits, entitlements, cancellationToken);
        var hasSubscriptionAccess = true;
        var sectionProgresses = userId == Guid.Empty
            ? new Dictionary<string, UserSectionProgress>()
            : await db.UserSectionProgresses.AsNoTracking()
                .Where(sp => sp.UserId == userId && sp.UnitId == normalizedId)
                .ToDictionaryAsync(sp => sp.SectionId, cancellationToken);
        var sessionProgresses = userId == Guid.Empty
            ? new Dictionary<string, UserSessionProgress>()
            : await db.UserSessionProgresses.AsNoTracking()
                .Where(sp => sp.UserId == userId && sp.UnitId == normalizedId)
                .ToDictionaryAsync(sp => sp.SessionId, cancellationToken);
        var unitProgress = userId == Guid.Empty
            ? null
            : await db.UserUnitProgresses.AsNoTracking()
                .FirstOrDefaultAsync(p => p.UserId == userId && p.UnitId == normalizedId, cancellationToken);
        var unitMappings = await db.UnitQuestionMappings
            .AsNoTracking()
            .Where(m => m.UnitId == normalizedId)
            .ToListAsync(cancellationToken);

        var anyMappedCount = unitMappings
            .Select(m => m.QuestionId)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Count();
        var sessionQuestionCounts = unitMappings
            .Where(m => !string.IsNullOrWhiteSpace(m.SessionId))
            .GroupBy(m => m.SessionId!, StringComparer.OrdinalIgnoreCase)
            .ToDictionary(
                g => g.Key,
                g => g.Select(x => x.QuestionId).Distinct(StringComparer.OrdinalIgnoreCase).Count(),
                StringComparer.OrdinalIgnoreCase);

        var mappedQIds = unitMappings
            .Select(m => m.QuestionId)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
        var mappedQBank = mappedQIds.Count == 0
            ? new Dictionary<string, QuestionBankItem>(StringComparer.OrdinalIgnoreCase)
            : await db.QuestionBankItems
                .AsNoTracking()
                .Include(q => q.Options.OrderBy(o => o.DisplayOrder))
                .Where(q => mappedQIds.Contains(q.Id) && (isElevated || q.PublishStatus == ContentPublishStatus.Published))
                .ToDictionaryAsync(q => q.Id, StringComparer.OrdinalIgnoreCase, cancellationToken);

        var recentAttempts = userId == Guid.Empty
            ? []
            : await db.UnitQuizAttempts.AsNoTracking()
                .Where(a => a.UserId == userId && a.Scope == "unit" && a.ScopeId == normalizedId && a.IsCompleted)
                .OrderByDescending(a => a.CompletedAt)
                .Take(5)
                .Select(a => new
                {
                    a.Id,
                    a.Score,
                    a.MaxScore,
                    a.Percentage,
                    a.Passed,
                    a.CompletedAt
                })
                .ToListAsync(cancellationToken);

        var appearsInPaths = unit.Placements
            .Where(pl => pl.Module?.Path != null)
            .Select(pl => new
            {
                PathId = pl.Module!.Path!.Id,
                Title = new { en = pl.Module.Path.TitleEn, ar = pl.Module.Path.TitleAr },
                ModuleId = pl.Module.Id,
                ModuleTitle = new { en = pl.Module.TitleEn, ar = pl.Module.TitleAr }
            })
            .DistinctBy(x => x.PathId)
            .ToList();

        var unitPrereqs = TryDeserialize<List<PrereqRuleDto>>(unit.PrerequisitesJson) ?? [];
        var missingUnitPrereqs = new List<string>();
        foreach (var rule in unitPrereqs.Where(r => r.Enforcement == "hard_lock"))
        {
            if (rule.TargetType == "unit")
            {
                var ok = rule.Operator == "any"
                    ? rule.RequiredIds.Any(id => completedUnits.Contains(id))
                    : rule.RequiredIds.All(id => completedUnits.Contains(id));
                if (!ok) missingUnitPrereqs.AddRange(rule.RequiredIds.Where(id => !completedUnits.Contains(id)));
            }
        }
        var unitUnlocked = isElevated || (!isSequentialLocked && missingUnitPrereqs.Count == 0);

        // Compute sequential unlock state per session
        var orderedSessions = unit.Sessions.OrderBy(ss => ss.DisplayOrder).ToList();
        var sessionUnlockMap = new Dictionary<string, bool>(StringComparer.OrdinalIgnoreCase);
        var prevPassedChain = unitUnlocked;
        foreach (var ss in orderedSessions)
        {
            var isSessUnlocked = isElevated || (unitUnlocked && prevPassedChain);
            sessionUnlockMap[ss.Id] = isSessUnlocked;
            sessionProgresses.TryGetValue(ss.Id, out var ssProg);
            var passedCurrent = isElevated || (ssProg != null && ssProg.IsCompleted && (!ss.RequiresAssessment || ssProg.AssessmentPassed));
            prevPassedChain = prevPassedChain && passedCurrent;
        }

        var rng = Random.Shared;
        Dictionary<string, List<object>> sessionCheckpointPools = new(StringComparer.OrdinalIgnoreCase);
        if (hasSubscriptionAccess || isElevated)
        {
            foreach (var grp in unitMappings
                .Where(m => !string.IsNullOrWhiteSpace(m.SessionId))
                .GroupBy(m => m.SessionId!, StringComparer.OrdinalIgnoreCase))
            {
                if (!sessionUnlockMap.GetValueOrDefault(grp.Key, false)) continue;

                var poolItems = grp
                    .Select(m => mappedQBank.GetValueOrDefault(m.QuestionId))
                    .Where(q => q != null && q.Options.Count >= 2)
                    .DistinctBy(q => q!.Id)
                    .OrderBy(_ => rng.Next())
                    .Select(q => (object)new
                    {
                        q!.Id,
                        Question = new { en = q.QuestionEn, ar = q.QuestionAr },
                        q.CodeSnippet,
                        q.CodeLanguage,
                        Options = q.Options.OrderBy(o => o.DisplayOrder).Select(o => new
                        {
                            Id = o.OptionKey,
                            Text = new { en = o.TextEn, ar = o.TextAr }
                        }).ToList()
                    })
                    .ToList();

                sessionCheckpointPools[grp.Key] = poolItems;
            }
        }

        object SanitizeSection(UnitSection s, bool unlocked)
        {
            sectionProgresses.TryGetValue(s.Id, out var sp);
            var rawInline = unlocked ? (TryDeserialize<List<InlineQuestionFullDto>>(s.InlineQuestionsJson) ?? []) : [];
            var publicQuestions = rawInline.Select(q => (object)new
            {
                q.Id,
                q.Question,
                CodeSnippet = (string?)null,
                CodeLanguage = (string?)null,
                Options = q.Options.Select(o => new { o.Id, o.Text }).ToList()
            }).ToList();

            var checkpointPool = new List<object>();
            var hasCheckpointTopicPool = unlocked &&
                (hasSubscriptionAccess || isElevated) &&
                !string.IsNullOrWhiteSpace(s.SessionId) &&
                sessionCheckpointPools.TryGetValue(s.SessionId, out var sessPool) &&
                sessPool.Count > 0;

            if (hasCheckpointTopicPool && sessionCheckpointPools.TryGetValue(s.SessionId!, out var topicPool))
            {
                var shouldAttachPool = publicQuestions.Count > 0 ||
                    string.Equals(s.Type, "theory", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(s.Type, "pitfalls", StringComparison.OrdinalIgnoreCase);

                if (shouldAttachPool)
                {
                    if (publicQuestions.Count == 0 && topicPool.Count > 0)
                    {
                        var seedIdx = Math.Abs(s.DisplayOrder) % topicPool.Count;
                        publicQuestions.Add(topicPool[seedIdx]);
                    }
                    checkpointPool.AddRange(publicQuestions);
                    checkpointPool.AddRange(topicPool);
                }
            }

            return new
            {
                s.Id,
                s.SessionId,
                s.Type,
                Title = new { en = s.TitleEn, ar = s.TitleAr },
                Content = unlocked ? new { en = s.ContentEn, ar = s.ContentAr } : new { en = "", ar = "" },
                s.DisplayOrder,
                s.IsRequired,
                CodeSnippet = unlocked ? s.CodeSnippet : null,
                CodeLanguage = unlocked ? s.CodeLanguage : null,
                CodeExplanation = unlocked && s.CodeExplanationEn != null
                    ? new { en = s.CodeExplanationEn, ar = s.CodeExplanationAr ?? s.CodeExplanationEn }
                    : null,
                ExpectedOutput = unlocked ? s.ExpectedOutput : null,
                s.InteractiveModuleId,
                InlineQuestions = publicQuestions,
                CheckpointPool = checkpointPool,
                IsLocked = !unlocked,
                IsCompleted = sp?.IsCompleted ?? false,
                CheckpointPassed = sp?.CheckpointPassed ?? false
            };
        }

        var sanitizedSections = unit.Sections
            .OrderBy(s => s.DisplayOrder)
            .Select(s =>
            {
                var unlocked = string.IsNullOrWhiteSpace(s.SessionId)
                    ? unitUnlocked
                    : sessionUnlockMap.GetValueOrDefault(s.SessionId, false);
                return SanitizeSection(s, unlocked);
            })
            .ToList();

        var sessionDtos = orderedSessions.Select(ss =>
        {
            sessionProgresses.TryGetValue(ss.Id, out var ssProg);
            sessionQuestionCounts.TryGetValue(ss.Id, out var qCount);
            var unlocked = sessionUnlockMap.GetValueOrDefault(ss.Id, false);
            var ssSections = unit.Sections
                .Where(s => string.Equals(s.SessionId, ss.Id, StringComparison.OrdinalIgnoreCase))
                .OrderBy(s => s.DisplayOrder)
                .Select(s => SanitizeSection(s, unlocked))
                .ToList();

            return new
            {
                ss.Id,
                ss.UnitId,
                Title = new { en = ss.TitleEn, ar = ss.TitleAr },
                Description = new { en = ss.DescriptionEn, ar = ss.DescriptionAr },
                Objectives = new
                {
                    en = TryDeserialize<List<string>>(ss.ObjectivesEnJson) ?? [],
                    ar = TryDeserialize<List<string>>(ss.ObjectivesArJson) ?? []
                },
                ss.DisplayOrder,
                ss.EstimatedMinutes,
                ss.RequiresAssessment,
                ss.AssessmentQuestionCount,
                ss.PassPercentage,
                MappedQuestionsCount = qCount,
                ExternalReferences = TryDeserialize<List<object>>(ss.ExternalReferencesJson) ?? [],
                IsUnlocked = unlocked,
                IsCompleted = ssProg?.IsCompleted ?? false,
                AssessmentPassed = ssProg?.AssessmentPassed ?? false,
                BestScorePercentage = ssProg?.BestScorePercentage ?? 0m,
                AttemptsCount = ssProg?.AttemptsCount ?? 0,
                LastSectionId = ssProg?.LastSectionId,
                Sections = ssSections
            };
        }).ToList();

        return Ok(new
        {
            unit.Id,
            unit.ConceptId,
            Concept = unit.Concept == null ? null : new
            {
                unit.Concept.Id,
                Title = new { en = unit.Concept.TitleEn, ar = unit.Concept.TitleAr },
                Description = new { en = unit.Concept.DescriptionEn, ar = unit.Concept.DescriptionAr },
                unit.Concept.Domain
            },
            Title = new { en = unit.TitleEn, ar = unit.TitleAr },
            Description = new { en = unit.DescriptionEn, ar = unit.DescriptionAr },
            unit.Difficulty,
            unit.EstimatedMinutes,
            unit.Version,
            unit.IsFreeTier,
            HasSubscriptionAccess = hasSubscriptionAccess,
            IsSubscriptionLocked = false,
            IsSequentialLocked = isSequentialLocked,
            RequiredPreviousUnitId = requiredPrevUnitId,
            SequentialBlockCode = seqBlockCode,
            CurrentPlanId = entitlements.PlanId,
            unit.QuizPassPercentage,
            unit.QuizQuestionCount,
            HasQuizPool = anyMappedCount > 0,
            MappedQuestionsCount = anyMappedCount,
            Tags = TryDeserialize<List<string>>(unit.TagsJson) ?? [],
            Prerequisites = unitPrereqs,
            InteractiveModuleIds = TryDeserialize<List<string>>(unit.InteractiveModuleIdsJson) ?? [],
            ExternalReferences = TryDeserialize<List<object>>(unit.ExternalReferencesJson) ?? [],
            Objectives = new
            {
                en = TryDeserialize<List<string>>(unit.ObjectivesEnJson) ?? [],
                ar = TryDeserialize<List<string>>(unit.ObjectivesArJson) ?? []
            },
            AppearsInPaths = appearsInPaths,
            IsCompleted = completedUnits.Contains(normalizedId),
            Status = completedUnits.Contains(normalizedId) ? "completed" : (unitProgress?.Status.ToString().ToLowerInvariant() ?? "not_started"),
            MasteryScore = unitProgress?.MasteryScore ?? (completedUnits.Contains(normalizedId) ? 100m : 0m),
            LastSectionId = unitProgress?.LastSectionId,
            IsUnlocked = unitUnlocked,
            MissingPrerequisites = missingUnitPrereqs.Distinct().ToList(),
            Sessions = sessionDtos,
            Sections = sanitizedSections,
            RecentQuizAttempts = recentAttempts
        });
    }

    private async Task<(bool Unlocked, string? BlockCode, string? RequiredSessionId)> CheckSessionAccessAsync(
        UnitSession session,
        Guid userId,
        CancellationToken cancellationToken)
    {
        if (HasElevatedPreviewRole()) return (true, null, null);

        var entitlements = await ResolveEntitlementsAsync(userId, cancellationToken);
        var completedUnits = await GetCompletedUnitSetAsync(userId, cancellationToken);
        var (seqLocked, _, seqCode) = await CheckUnitProgressionLockAsync(session.UnitId, userId, completedUnits, entitlements, cancellationToken);
        if (seqLocked)
        {
            return (false, seqCode ?? "SEQUENTIAL_UNIT_LOCKED", null);
        }

        var unit = await db.ReusableUnits.AsNoTracking()
            .FirstOrDefaultAsync(u => u.Id == session.UnitId, cancellationToken);
        if (unit != null)
        {
            var unitPrereqs = TryDeserialize<List<PrereqRuleDto>>(unit.PrerequisitesJson) ?? [];
            if (unitPrereqs.Any(r => r.Enforcement == "hard_lock"))
            {
                var missing = unitPrereqs.Where(r => r.Enforcement == "hard_lock" && r.TargetType == "unit")
                    .Any(r => !(r.Operator == "any"
                        ? r.RequiredIds.Any(completedUnits.Contains)
                        : r.RequiredIds.All(completedUnits.Contains)));
                if (missing) return (false, "UNIT_LOCKED", null);
            }
        }

        var priorSessions = await db.UnitSessions.AsNoTracking()
            .Where(s => s.UnitId == session.UnitId && s.DisplayOrder < session.DisplayOrder)
            .OrderBy(s => s.DisplayOrder)
            .ToListAsync(cancellationToken);

        if (priorSessions.Count == 0) return (true, null, null);

        if (userId == Guid.Empty)
        {
            return (false, "SESSION_LOCKED", priorSessions[^1].Id);
        }

        var priorProgress = await db.UserSessionProgresses.AsNoTracking()
            .Where(p => p.UserId == userId && p.UnitId == session.UnitId)
            .ToDictionaryAsync(p => p.SessionId, StringComparer.OrdinalIgnoreCase, cancellationToken);

        foreach (var prev in priorSessions)
        {
            priorProgress.TryGetValue(prev.Id, out var prog);
            var passed = prog != null && prog.IsCompleted && (!prev.RequiresAssessment || prog.AssessmentPassed);
            if (!passed)
            {
                return (false, "SESSION_LOCKED", prev.Id);
            }
        }

        return (true, null, null);
    }

    [HttpGet("sessions/{sessionId}")]
    [AllowAnonymous]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetSession(string sessionId, CancellationToken cancellationToken)
    {
        var normalizedSessionId = sessionId.Trim().ToLowerInvariant();
        var session = await db.UnitSessions
            .Include(s => s.Sections.OrderBy(sec => sec.DisplayOrder))
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.Id == normalizedSessionId, cancellationToken);
        if (session == null)
            return NotFound(new { message = $"Session '{sessionId}' was not found." });

        var userId = GetUserId();
        var (unlocked, blockCode, reqSessionId) = await CheckSessionAccessAsync(session, userId, cancellationToken);
        if (!unlocked)
        {
            return StatusCode(StatusCodes.Status403Forbidden, new
            {
                code = blockCode,
                sessionId = normalizedSessionId,
                unitId = session.UnitId,
                requiredSessionId = reqSessionId,
                message = blockCode == "SESSION_LOCKED"
                    ? "Complete and pass the previous session knowledge check before accessing this session."
                    : "Access to this session is restricted."
            });
        }

        var secProgress = userId == Guid.Empty
            ? new Dictionary<string, UserSectionProgress>()
            : await db.UserSectionProgresses.AsNoTracking()
                .Where(sp => sp.UserId == userId && sp.UnitId == session.UnitId)
                .ToDictionaryAsync(sp => sp.SectionId, cancellationToken);

        var sessProgress = userId == Guid.Empty
            ? null
            : await db.UserSessionProgresses.AsNoTracking()
                .FirstOrDefaultAsync(p => p.UserId == userId && p.SessionId == normalizedSessionId, cancellationToken);

        var mappedCount = await db.UnitQuestionMappings
            .Where(m => m.SessionId == normalizedSessionId)
            .Select(m => m.QuestionId)
            .Distinct()
            .CountAsync(cancellationToken);

        return Ok(new
        {
            session.Id,
            session.UnitId,
            Title = new { en = session.TitleEn, ar = session.TitleAr },
            Description = new { en = session.DescriptionEn, ar = session.DescriptionAr },
            Objectives = new
            {
                en = TryDeserialize<List<string>>(session.ObjectivesEnJson) ?? [],
                ar = TryDeserialize<List<string>>(session.ObjectivesArJson) ?? []
            },
            session.DisplayOrder,
            session.EstimatedMinutes,
            session.RequiresAssessment,
            session.AssessmentQuestionCount,
            session.PassPercentage,
            MappedQuestionsCount = mappedCount,
            ExternalReferences = TryDeserialize<List<object>>(session.ExternalReferencesJson) ?? [],
            IsUnlocked = true,
            IsCompleted = sessProgress?.IsCompleted ?? false,
            AssessmentPassed = sessProgress?.AssessmentPassed ?? false,
            BestScorePercentage = sessProgress?.BestScorePercentage ?? 0m,
            AttemptsCount = sessProgress?.AttemptsCount ?? 0,
            Sections = session.Sections.OrderBy(s => s.DisplayOrder).Select(s =>
            {
                secProgress.TryGetValue(s.Id, out var sp);
                var rawInline = TryDeserialize<List<InlineQuestionFullDto>>(s.InlineQuestionsJson) ?? [];
                return new
                {
                    s.Id,
                    s.SessionId,
                    s.Type,
                    Title = new { en = s.TitleEn, ar = s.TitleAr },
                    Content = new { en = s.ContentEn, ar = s.ContentAr },
                    s.DisplayOrder,
                    s.IsRequired,
                    s.CodeSnippet,
                    s.CodeLanguage,
                    CodeExplanation = s.CodeExplanationEn != null ? new { en = s.CodeExplanationEn, ar = s.CodeExplanationAr ?? s.CodeExplanationEn } : null,
                    s.ExpectedOutput,
                    s.InteractiveModuleId,
                    InlineQuestions = rawInline.Select(q => new { q.Id, q.Question, Options = q.Options.Select(o => new { o.Id, o.Text }).ToList() }).ToList(),
                    IsCompleted = sp?.IsCompleted ?? false,
                    CheckpointPassed = sp?.CheckpointPassed ?? false
                };
            })
        });
    }

    [HttpPost("units/{unitId}/visit")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> VisitUnitSection(
        string unitId,
        [FromBody] VisitUnitSectionRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        if (string.IsNullOrWhiteSpace(request?.SectionId))
            return BadRequest(new { message = "SectionId is required." });

        var normalizedUnitId = unitId.Trim().ToLowerInvariant();
        var sectionId = request.SectionId.Trim();

        var section = await db.UnitSections
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.Id == sectionId && s.UnitId == normalizedUnitId, cancellationToken);
        if (section == null)
            return NotFound(new { message = $"Section '{sectionId}' was not found in unit '{unitId}'." });

        if (!string.IsNullOrWhiteSpace(section.SessionId))
        {
            var session = await db.UnitSessions.AsNoTracking()
                .FirstOrDefaultAsync(ss => ss.Id == section.SessionId, cancellationToken);
            if (session != null)
            {
                var (unlocked, blockCode, reqSessionId) = await CheckSessionAccessAsync(session, userId, cancellationToken);
                if (!unlocked)
                {
                    return StatusCode(StatusCodes.Status403Forbidden, new
                    {
                        code = blockCode,
                        sessionId = session.Id,
                        unitId = normalizedUnitId,
                        requiredSessionId = reqSessionId,
                        message = "Complete and pass the previous session checkpoint before accessing this session."
                    });
                }

                var sessProg = await db.UserSessionProgresses
                    .FirstOrDefaultAsync(p => p.UserId == userId && p.SessionId == session.Id, cancellationToken);
                if (sessProg == null)
                {
                    sessProg = UserSessionProgress.Create(userId, normalizedUnitId, session.Id);
                    db.UserSessionProgresses.Add(sessProg);
                }
                sessProg.RecordVisit(sectionId);
            }
        }

        var unitProgress = await db.UserUnitProgresses
            .FirstOrDefaultAsync(p => p.UserId == userId && p.UnitId == normalizedUnitId, cancellationToken);
        if (unitProgress == null)
        {
            unitProgress = UserUnitProgress.Create(userId, normalizedUnitId);
            db.UserUnitProgresses.Add(unitProgress);
        }

        unitProgress.RecordActivity(0, sectionId);
        await db.SaveChangesAsync(cancellationToken);

        return Ok(new
        {
            UnitId = normalizedUnitId,
            SessionId = section.SessionId,
            LastSectionId = sectionId
        });
    }

    [HttpPost("sections/{sectionId}/complete")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> CompleteSection(
        string sectionId,
        [FromBody] CompleteSectionRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var section = await db.UnitSections
            .FirstOrDefaultAsync(s => s.Id == sectionId, cancellationToken);
        if (section == null)
            return NotFound(new { message = $"Section '{sectionId}' was not found." });

        UnitSession? parentSession = null;
        if (!string.IsNullOrWhiteSpace(section.SessionId))
        {
            parentSession = await db.UnitSessions.AsNoTracking()
                .FirstOrDefaultAsync(ss => ss.Id == section.SessionId, cancellationToken);
            if (parentSession != null)
            {
                var (unlocked, blockCode, reqSessionId) = await CheckSessionAccessAsync(parentSession, userId, cancellationToken);
                if (!unlocked)
                {
                    return StatusCode(StatusCodes.Status403Forbidden, new
                    {
                        code = blockCode,
                        sessionId = parentSession.Id,
                        unitId = section.UnitId,
                        requiredSessionId = reqSessionId,
                        message = blockCode == "SESSION_LOCKED"
                            ? "You must pass the previous session assessment before completing sections in this session."
                            : "Access to this session is restricted."
                    });
                }
            }
        }
        else if (!HasElevatedPreviewRole())
        {
            var entitlements = await ResolveEntitlementsAsync(userId, cancellationToken);
            var completedUnits = await GetCompletedUnitSetAsync(userId, cancellationToken);
            var (seqLocked, reqPrevUnitId, seqCode) = await CheckUnitProgressionLockAsync(section.UnitId, userId, completedUnits, entitlements, cancellationToken);
            if (seqLocked)
            {
                return StatusCode(StatusCodes.Status403Forbidden, new
                {
                    code = seqCode ?? "SEQUENTIAL_UNIT_LOCKED",
                    message = "Complete the previous learning unit first or upgrade to a Fast-Track plan to jump directly.",
                    unitId = section.UnitId,
                    requiredPreviousUnitId = reqPrevUnitId
                });
            }
        }

        var inlineQuestions = TryDeserialize<List<InlineQuestionFullDto>>(section.InlineQuestionsJson) ?? [];
        var inlineById = inlineQuestions.ToDictionary(q => q.Id, StringComparer.OrdinalIgnoreCase);
        var answers = request.Answers != null
            ? new Dictionary<string, string>(request.Answers, StringComparer.OrdinalIgnoreCase)
            : new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

        var feedback = new List<object>();
        var passedCheckpoint = true;
        decimal checkpointScore = 100m;

        var hasInlineQuestions = inlineQuestions.Count > 0;
        var hasSubmittedPoolAnswers = answers.Count > 0;

        if (hasInlineQuestions || hasSubmittedPoolAnswers)
        {
            if (hasInlineQuestions && answers.Count == 0)
            {
                foreach (var q in inlineQuestions)
                {
                    feedback.Add(new
                    {
                        QuestionId = q.Id,
                        SelectedOptionId = (string?)null,
                        CorrectOptionId = (string?)null,
                        IsCorrect = false,
                        q.Explanation
                    });
                }

                return Ok(new
                {
                    SectionId = section.Id,
                    section.UnitId,
                    Completed = false,
                    CheckpointPassed = false,
                    ScorePercentage = 0m,
                    Message = "Solve the checkpoint question correctly to complete this step and unlock Next Step.",
                    Feedback = feedback
                });
            }

            // Determine scoped QBank IDs allowed for this section
            var nonInlineKeys = answers.Keys.Where(k => !inlineById.ContainsKey(k)).ToList();
            Dictionary<string, QuestionBankItem> scopedQBankMap = new(StringComparer.OrdinalIgnoreCase);
            if (nonInlineKeys.Count > 0)
            {
                var allowedQIds = await db.UnitQuestionMappings.AsNoTracking()
                    .Where(m => m.UnitId == section.UnitId &&
                        (string.IsNullOrWhiteSpace(section.SessionId) || m.SessionId == section.SessionId) &&
                        nonInlineKeys.Contains(m.QuestionId))
                    .Select(m => m.QuestionId)
                    .Distinct()
                    .ToHashSetAsync(cancellationToken);

                foreach (var k in nonInlineKeys)
                {
                    if (!allowedQIds.Contains(k))
                    {
                        return BadRequest(new
                        {
                            code = "INVALID_QUESTION_SCOPE",
                            message = $"Checkpoint question '{k}' does not belong to this lesson session."
                        });
                    }
                }

                scopedQBankMap = await db.QuestionBankItems
                    .AsNoTracking()
                    .Include(q => q.Options)
                    .Where(q => allowedQIds.Contains(q.Id))
                    .ToDictionaryAsync(q => q.Id, StringComparer.OrdinalIgnoreCase, cancellationToken);
            }

            var useInlineSet = inlineQuestions.Count > 0 && inlineQuestions.All(q => answers.ContainsKey(q.Id));
            var targetIds = nonInlineKeys.Count > 0 && !useInlineSet
                ? answers.Keys.ToList()
                : inlineQuestions.Select(q => q.Id).ToList();

            var correctCount = 0;
            foreach (var qId in targetIds)
            {
                answers.TryGetValue(qId, out var selectedId);
                if (inlineById.TryGetValue(qId, out var iq))
                {
                    var expectedAnswerId = !string.IsNullOrWhiteSpace(iq.CorrectAnswerId)
                        ? iq.CorrectAnswerId
                        : iq.CorrectOptionId;
                    var isCorrect = !string.IsNullOrWhiteSpace(selectedId) &&
                        !string.IsNullOrWhiteSpace(expectedAnswerId) &&
                        string.Equals(selectedId.Trim(), expectedAnswerId.Trim(), StringComparison.OrdinalIgnoreCase);
                    if (isCorrect) correctCount++;

                    feedback.Add(new
                    {
                        QuestionId = qId,
                        SelectedOptionId = selectedId,
                        CorrectOptionId = isCorrect ? expectedAnswerId : null,
                        IsCorrect = isCorrect,
                        iq.Explanation
                    });
                }
                else if (scopedQBankMap.TryGetValue(qId, out var qb))
                {
                    var correctOpt = qb.Options.FirstOrDefault(o => o.IsCorrect);
                    var expectedAnswerId = correctOpt?.OptionKey ?? "";
                    var isCorrect = !string.IsNullOrWhiteSpace(selectedId) &&
                        !string.IsNullOrWhiteSpace(expectedAnswerId) &&
                        string.Equals(selectedId.Trim(), expectedAnswerId.Trim(), StringComparison.OrdinalIgnoreCase);
                    if (isCorrect) correctCount++;

                    feedback.Add(new
                    {
                        QuestionId = qId,
                        SelectedOptionId = selectedId,
                        CorrectOptionId = isCorrect ? expectedAnswerId : null,
                        IsCorrect = isCorrect,
                        Explanation = new { en = qb.ExplanationEn ?? "", ar = qb.ExplanationAr ?? qb.ExplanationEn ?? "" }
                    });
                }
            }

            var minRequired = nonInlineKeys.Count > 0 && !useInlineSet
                ? targetIds.Count
                : inlineQuestions.Count;
            checkpointScore = targetIds.Count > 0 ? Math.Round((decimal)correctCount / targetIds.Count * 100m, 1) : 0m;
            passedCheckpoint = targetIds.Count > 0 && correctCount >= minRequired && correctCount == targetIds.Count;

            if (!passedCheckpoint)
            {
                return Ok(new
                {
                    SectionId = section.Id,
                    section.UnitId,
                    Completed = false,
                    CheckpointPassed = false,
                    ScorePercentage = checkpointScore,
                    Message = "Incorrect choice. Review the hint or refresh to try another question on this topic.",
                    Feedback = feedback
                });
            }
        }

        var unitProgress = await db.UserUnitProgresses
            .FirstOrDefaultAsync(p => p.UserId == userId && p.UnitId == section.UnitId, cancellationToken);
        if (unitProgress == null)
        {
            unitProgress = UserUnitProgress.Create(userId, section.UnitId);
            db.UserUnitProgresses.Add(unitProgress);
        }
        unitProgress.RecordActivity(request.TimeSpentSeconds, section.Id);

        var sp = await db.UserSectionProgresses
            .FirstOrDefaultAsync(x => x.UserId == userId && x.SectionId == section.Id, cancellationToken);
        if (sp == null)
        {
            sp = UserSectionProgress.Create(userId, section.UnitId, section.Id);
            db.UserSectionProgresses.Add(sp);
        }
        sp.Complete(true, request.TimeSpentSeconds);

        var streak = await db.StudyStreaks.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
        if (streak == null)
        {
            streak = StudyStreak.Create(userId);
            db.StudyStreaks.Add(streak);
        }
        streak.RecordStudy(DateOnly.FromDateTime(DateTime.UtcNow));

        if (parentSession != null)
        {
            var sessProg = await db.UserSessionProgresses
                .FirstOrDefaultAsync(p => p.UserId == userId && p.SessionId == parentSession.Id, cancellationToken);
            if (sessProg == null)
            {
                sessProg = UserSessionProgress.Create(userId, section.UnitId, parentSession.Id);
                db.UserSessionProgresses.Add(sessProg);
            }
            sessProg.RecordVisit(section.Id);
            if (!parentSession.RequiresAssessment)
            {
                var sessRequiredIds = await db.UnitSections.AsNoTracking()
                    .Where(s => s.SessionId == parentSession.Id && s.IsRequired)
                    .Select(s => s.Id)
                    .ToListAsync(cancellationToken);
                var doneIds = await db.UserSectionProgresses.AsNoTracking()
                    .Where(x => x.UserId == userId && x.UnitId == section.UnitId && x.IsCompleted)
                    .Select(x => x.SectionId)
                    .ToHashSetAsync(cancellationToken);
                doneIds.Add(section.Id);
                if (sessRequiredIds.All(doneIds.Contains))
                {
                    sessProg.MarkCompletedWithoutAssessment();
                }
            }
        }

        await db.SaveChangesAsync(cancellationToken);

        return Ok(new
        {
            SectionId = section.Id,
            section.SessionId,
            section.UnitId,
            Completed = true,
            CheckpointPassed = true,
            ScorePercentage = checkpointScore,
            Feedback = feedback
        });
    }

    private (List<QuestionBankItem> Selected, int FreshUsed, bool PoolExhausted) PickAssessmentQuestions(
        List<QuestionBankItem> distinctPool,
        List<string> recentAttemptQIdsJson,
        int targetCount)
    {
        var mostRecentSet = new HashSet<string>(
            recentAttemptQIdsJson.Count > 0 ? (TryDeserialize<List<string>>(recentAttemptQIdsJson[0]) ?? []) : [],
            StringComparer.OrdinalIgnoreCase);
        var recentUsedSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var json in recentAttemptQIdsJson)
        {
            foreach (var qid in TryDeserialize<List<string>>(json) ?? [])
            {
                recentUsedSet.Add(qid);
            }
        }

        var freshCandidates = distinctPool.Where(q => !recentUsedSet.Contains(q.Id)).ToList();
        var olderRecentCandidates = distinctPool
            .Where(q => recentUsedSet.Contains(q.Id) && !mostRecentSet.Contains(q.Id))
            .ToList();
        var mostRecentCandidates = distinctPool.Where(q => mostRecentSet.Contains(q.Id)).ToList();

        var rng = Random.Shared;
        List<QuestionBankItem> PickStratified(List<QuestionBankItem> source, int needed)
        {
            var picked = new List<QuestionBankItem>();
            if (needed <= 0 || source.Count == 0) return picked;
            var byDiff = new[] { "easy", "medium", "hard" }
                .ToDictionary(d => d, d => source.Where(x => x.Difficulty == d).OrderBy(_ => rng.Next()).ToList());
            var madeProgress = true;
            while (picked.Count < needed && madeProgress)
            {
                madeProgress = false;
                foreach (var diff in new[] { "easy", "medium", "hard" })
                {
                    if (picked.Count >= needed) break;
                    if (byDiff[diff].Count > 0)
                    {
                        picked.Add(byDiff[diff][0]);
                        byDiff[diff].RemoveAt(0);
                        madeProgress = true;
                    }
                }
            }
            return picked;
        }

        var selected = PickStratified(freshCandidates, targetCount);
        var freshQuestionsUsed = selected.Count;
        if (selected.Count < targetCount)
        {
            selected.AddRange(PickStratified(olderRecentCandidates, targetCount - selected.Count));
        }
        if (selected.Count < targetCount)
        {
            selected.AddRange(PickStratified(mostRecentCandidates, targetCount - selected.Count));
        }
        selected = selected.OrderBy(_ => rng.Next()).ToList();

        return (selected, freshQuestionsUsed, freshCandidates.Count < targetCount);
    }

    [HttpPost("sessions/{sessionId}/assessment/start")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> StartSessionAssessment(
        string sessionId,
        [FromBody] StartSessionAssessmentRequest? request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var normalizedSessionId = sessionId.Trim().ToLowerInvariant();
        var session = await db.UnitSessions
            .Include(s => s.Sections)
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.Id == normalizedSessionId, cancellationToken);
        if (session == null)
            return NotFound(new { message = $"Session '{sessionId}' not found." });

        var (unlocked, blockCode, reqSessionId) = await CheckSessionAccessAsync(session, userId, cancellationToken);
        if (!unlocked)
        {
            return StatusCode(StatusCodes.Status403Forbidden, new
            {
                code = blockCode,
                sessionId = normalizedSessionId,
                unitId = session.UnitId,
                requiredSessionId = reqSessionId,
                message = blockCode == "SESSION_LOCKED"
                    ? "Complete and pass the preceding session before starting this knowledge check."
                    : "Access to this session assessment is restricted."
            });
        }

        var isAdminPreview = (request?.PreviewMode ?? false) && HasElevatedPreviewRole();
        if (!isAdminPreview)
        {
            var entitlements = await ResolveEntitlementsAsync(userId, cancellationToken);
            if (entitlements.DailyAssessmentLimit > 0)
            {
                var todayUtc = DateTime.UtcNow.Date;
                var usedToday = await db.UnitQuizAttempts.AsNoTracking()
                    .CountAsync(a => a.UserId == userId && a.StartedAt >= todayUtc, cancellationToken);
                if (usedToday >= entitlements.DailyAssessmentLimit)
                {
                    return StatusCode(StatusCodes.Status429TooManyRequests, new
                    {
                        code = "DAILY_ASSESSMENT_LIMIT_REACHED",
                        message = $"You reached your daily limit of {entitlements.DailyAssessmentLimit} assessments on the {entitlements.PlanName} plan.",
                        limit = entitlements.DailyAssessmentLimit,
                        used = usedToday,
                        planId = entitlements.PlanId,
                        nextResetUtc = todayUtc.AddDays(1)
                    });
                }
            }

            var requiredSectionIds = session.Sections.Where(s => s.IsRequired).Select(s => s.Id).ToList();
            if (requiredSectionIds.Count > 0)
            {
                var completedSectionIds = await db.UserSectionProgresses.AsNoTracking()
                    .Where(sp => sp.UserId == userId && sp.UnitId == session.UnitId && sp.IsCompleted)
                    .Select(sp => sp.SectionId)
                    .ToHashSetAsync(cancellationToken);

                var pendingSections = requiredSectionIds.Where(id => !completedSectionIds.Contains(id)).ToList();
                if (pendingSections.Count > 0)
                {
                    return BadRequest(new
                    {
                        code = "SECTIONS_INCOMPLETE",
                        message = "Complete all required lesson sections inside this session before attempting its knowledge check.",
                        pendingSectionIds = pendingSections
                    });
                }
            }
        }

        // Strict session-only mapping: NEVER fall back to unit-wide or global question bank
        var pool = await db.UnitQuestionMappings
            .Where(m => m.SessionId == normalizedSessionId)
            .Include(m => m.Question!)
                .ThenInclude(q => q.Options)
            .Where(m => m.Question != null && m.Question.PublishStatus == ContentPublishStatus.Published)
            .Select(m => m.Question!)
            .AsNoTracking()
            .ToListAsync(cancellationToken);

        var distinctPool = pool.GroupBy(q => q.Id).Select(g => g.First()).ToList();
        if (distinctPool.Count == 0)
        {
            return BadRequest(new
            {
                code = "NO_SESSION_QUESTIONS",
                message = "No mapped knowledge-check questions exist for this session."
            });
        }

        var targetCount = Math.Min(Math.Max(session.AssessmentQuestionCount, 1), distinctPool.Count);
        var recentAttemptQIdsJson = await db.UnitQuizAttempts.AsNoTracking()
            .Where(a => a.UserId == userId && a.Scope == "session" && a.ScopeId == normalizedSessionId)
            .OrderByDescending(a => a.StartedAt)
            .Take(3)
            .Select(a => a.QuestionIdsJson)
            .ToListAsync(cancellationToken);

        var (selected, freshUsed, poolExhausted) = PickAssessmentQuestions(distinctPool, recentAttemptQIdsJson, targetCount);
        var questionIds = selected.Select(q => q.Id).ToList();
        var passThreshold = session.PassPercentage > 0 ? session.PassPercentage : 60;

        var attempt = UnitQuizAttempt.Create(
            userId,
            "session",
            normalizedSessionId,
            JsonSerializer.Serialize(questionIds),
            passThreshold,
            request?.PathId
        );
        db.UnitQuizAttempts.Add(attempt);
        await db.SaveChangesAsync(cancellationToken);

        var rng = Random.Shared;
        var publicQuestions = selected.Select(q => new
        {
            q.Id,
            q.Domain,
            q.Topic,
            q.Subtopic,
            q.Difficulty,
            q.QuestionType,
            q.CodeSnippet,
            q.CodeLanguage,
            Question = new { en = q.QuestionEn, ar = q.QuestionAr },
            Options = q.Options
                .OrderBy(_ => rng.Next())
                .Select(o => new
                {
                    Key = o.OptionKey,
                    Text = new { en = o.TextEn, ar = o.TextAr }
                }).ToList()
        });

        return Ok(new
        {
            AttemptId = attempt.Id,
            SessionId = normalizedSessionId,
            session.UnitId,
            PassThreshold = attempt.PassThreshold,
            IsPreview = isAdminPreview,
            PoolSize = distinctPool.Count,
            FreshQuestionsUsed = freshUsed,
            PoolExhausted = poolExhausted,
            Questions = publicQuestions
        });
    }

    [HttpPost("sessions/{sessionId}/assessment/submit")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> SubmitSessionAssessment(
        string sessionId,
        [FromBody] SubmitUnitQuizRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var normalizedSessionId = sessionId.Trim().ToLowerInvariant();
        var session = await db.UnitSessions.AsNoTracking()
            .FirstOrDefaultAsync(s => s.Id == normalizedSessionId, cancellationToken);
        if (session == null)
            return NotFound(new { message = $"Session '{sessionId}' not found." });

        var attempt = await db.UnitQuizAttempts
            .Include(a => a.Answers)
            .FirstOrDefaultAsync(a => a.Id == request.AttemptId && a.UserId == userId && a.Scope == "session" && a.ScopeId == normalizedSessionId, cancellationToken);
        if (attempt == null)
            return NotFound(new { message = "Session assessment attempt not found." });
        if (attempt.IsCompleted)
            return BadRequest(new { message = "This session assessment attempt has already been submitted." });

        var attemptQuestionIds = TryDeserialize<List<string>>(attempt.QuestionIdsJson) ?? [];
        var attemptQSet = new HashSet<string>(attemptQuestionIds, StringComparer.OrdinalIgnoreCase);

        var scopedQuestionIds = await db.UnitQuestionMappings.AsNoTracking()
            .Where(m => m.SessionId == normalizedSessionId)
            .Select(m => m.QuestionId)
            .ToHashSetAsync(cancellationToken);

        var answersInput = request.Answers ?? [];
        var seenSubmitted = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var ans in answersInput)
        {
            if (string.IsNullOrWhiteSpace(ans.QuestionId) ||
                !attemptQSet.Contains(ans.QuestionId) ||
                !scopedQuestionIds.Contains(ans.QuestionId) ||
                !seenSubmitted.Add(ans.QuestionId))
            {
                return BadRequest(new
                {
                    code = "INVALID_QUESTION_SCOPE",
                    message = $"Question '{ans.QuestionId}' does not belong to this session assessment attempt."
                });
            }
        }

        var dbQuestions = await db.QuestionBankItems
            .Include(q => q.Options)
            .Where(q => attemptQuestionIds.Contains(q.Id))
            .AsNoTracking()
            .ToDictionaryAsync(q => q.Id, cancellationToken);

        var submittedMap = answersInput.ToDictionary(a => a.QuestionId, a => a.SelectedOptionKey ?? "", StringComparer.OrdinalIgnoreCase);
        var correctCount = 0;
        var feedbackList = new List<object>();

        foreach (var qId in attemptQuestionIds)
        {
            if (!dbQuestions.TryGetValue(qId, out var q)) continue;
            submittedMap.TryGetValue(qId, out var selectedKey);

            var correctOption = q.Options.FirstOrDefault(o => o.IsCorrect);
            var isCorrect = correctOption != null && !string.IsNullOrWhiteSpace(selectedKey) &&
                string.Equals(correctOption.OptionKey.Trim(), selectedKey.Trim(), StringComparison.OrdinalIgnoreCase);
            if (isCorrect) correctCount++;

            db.UnitQuizAttemptAnswers.Add(UnitQuizAttemptAnswer.Create(
                attempt.Id,
                qId,
                JsonSerializer.Serialize(string.IsNullOrWhiteSpace(selectedKey) ? Array.Empty<string>() : new[] { selectedKey }),
                isCorrect,
                isCorrect ? 1 : 0
            ));

            feedbackList.Add(new
            {
                QuestionId = qId,
                SelectedOptionKey = selectedKey,
                CorrectOptionKey = isCorrect ? (correctOption?.OptionKey ?? "") : (correctOption?.OptionKey ?? ""),
                IsCorrect = isCorrect,
                Explanation = new { en = q.ExplanationEn ?? "", ar = q.ExplanationAr ?? q.ExplanationEn ?? "" },
                Hint = isCorrect
                    ? null
                    : new
                    {
                        en = $"Review core rule in '{q.Subtopic}': focus on how the correct mechanism differs from common edge cases.",
                        ar = $"راجع القاعدة الأساسية في موضوع '{q.Subtopic}': ركز على آلية العمل الدقيقة والفرق عن الأخطاء الشائعة."
                    }
            });
        }

        attempt.Complete(correctCount, attemptQuestionIds.Count);

        var sessProgress = await db.UserSessionProgresses
            .FirstOrDefaultAsync(p => p.UserId == userId && p.SessionId == normalizedSessionId, cancellationToken);
        var wasAlreadyPassed = sessProgress?.AssessmentPassed == true;
        if (sessProgress == null)
        {
            sessProgress = UserSessionProgress.Create(userId, session.UnitId, normalizedSessionId);
            db.UserSessionProgresses.Add(sessProgress);
        }
        sessProgress.RecordAssessmentAttempt(attempt.Percentage, attempt.Passed);

        var xpAwarded = 0;
        string? unlockedNextSessionId = null;
        if (attempt.Passed)
        {
            if (!wasAlreadyPassed)
            {
                xpAwarded = 15;
                db.UserXpEvents.Add(UserXpEvent.Create(
                    userId, xpAwarded, "SessionAssessmentPassed", attempt.Id,
                    $"Passed session {normalizedSessionId} ({attempt.Percentage}%)"
                ));
            }

            var streak = await db.StudyStreaks.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
            if (streak == null)
            {
                streak = StudyStreak.Create(userId);
                db.StudyStreaks.Add(streak);
            }
            streak.RecordStudy(DateOnly.FromDateTime(DateTime.UtcNow));

            var nextSession = await db.UnitSessions.AsNoTracking()
                .Where(s => s.UnitId == session.UnitId && s.DisplayOrder > session.DisplayOrder)
                .OrderBy(s => s.DisplayOrder)
                .Select(s => s.Id)
                .FirstOrDefaultAsync(cancellationToken);
            unlockedNextSessionId = nextSession;
        }

        await UpdateConceptMasteryForUnitAsync(
            userId,
            session.UnitId,
            attempt.Percentage,
            new { unitId = session.UnitId, sessionId = normalizedSessionId, attemptId = attempt.Id },
            cancellationToken);

        await db.SaveChangesAsync(cancellationToken);

        return Ok(new
        {
            AttemptId = attempt.Id,
            SessionId = normalizedSessionId,
            session.UnitId,
            attempt.Score,
            attempt.MaxScore,
            attempt.Percentage,
            attempt.PassThreshold,
            attempt.Passed,
            NewlyPassed = attempt.Passed && !wasAlreadyPassed,
            UnlockedNextSessionId = unlockedNextSessionId,
            XpAwarded = xpAwarded,
            Feedback = feedbackList
        });
    }

    [HttpPost("units/{unitId}/quiz/start")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> StartUnitQuiz(
        string unitId,
        [FromBody] StartUnitQuizRequest? request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var normalizedUnitId = unitId.Trim().ToLowerInvariant();
        var unit = await db.ReusableUnits
            .Include(u => u.Sections)
            .Include(u => u.Sessions)
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Id == normalizedUnitId, cancellationToken);
        if (unit == null)
            return NotFound(new { message = $"Learning unit '{unitId}' not found." });

        var entitlements = await ResolveEntitlementsAsync(userId, cancellationToken);
        var completedUnits = await GetCompletedUnitSetAsync(userId, cancellationToken);
        var (seqLocked, reqPrevUnitId, seqCode) = await CheckUnitProgressionLockAsync(normalizedUnitId, userId, completedUnits, entitlements, cancellationToken);
        if (seqLocked)
        {
            return StatusCode(StatusCodes.Status403Forbidden, new
            {
                code = seqCode ?? "SEQUENTIAL_UNIT_LOCKED",
                message = "Complete the previous required learning unit or upgrade to a Fast-Track plan to unlock this unit directly.",
                unitId = normalizedUnitId,
                requiredPreviousUnitId = reqPrevUnitId
            });
        }

        // Enforce required sessions & section completion unless elevated admin preview
        var isAdminPreview = (request?.PreviewMode ?? false) && HasElevatedPreviewRole();
        if (!isAdminPreview)
        {
            if (entitlements.DailyAssessmentLimit > 0)
            {
                var todayUtc = DateTime.UtcNow.Date;
                var usedToday = await db.UnitQuizAttempts.AsNoTracking()
                    .CountAsync(a => a.UserId == userId && a.StartedAt >= todayUtc, cancellationToken);
                if (usedToday >= entitlements.DailyAssessmentLimit)
                {
                    return StatusCode(StatusCodes.Status429TooManyRequests, new
                    {
                        code = "DAILY_ASSESSMENT_LIMIT_REACHED",
                        message = $"You reached your daily limit of {entitlements.DailyAssessmentLimit} assessments on the {entitlements.PlanName} plan.",
                        limit = entitlements.DailyAssessmentLimit,
                        used = usedToday,
                        planId = entitlements.PlanId,
                        nextResetUtc = todayUtc.AddDays(1)
                    });
                }
            }

            var requiredSessions = unit.Sessions.Where(s => s.RequiresAssessment).OrderBy(s => s.DisplayOrder).ToList();
            if (requiredSessions.Count > 0)
            {
                var passedSessions = await db.UserSessionProgresses.AsNoTracking()
                    .Where(sp => sp.UserId == userId && sp.UnitId == normalizedUnitId && sp.IsCompleted && sp.AssessmentPassed)
                    .Select(sp => sp.SessionId)
                    .ToHashSetAsync(cancellationToken);

                var pendingSessions = requiredSessions.Where(s => !passedSessions.Contains(s.Id)).Select(s => s.Id).ToList();
                if (pendingSessions.Count > 0)
                {
                    return BadRequest(new
                    {
                        code = "SESSIONS_INCOMPLETE",
                        message = "Complete and pass every session knowledge check inside this unit before starting the final Unit Mastery Quiz.",
                        pendingSessionIds = pendingSessions
                    });
                }
            }

            var requiredSectionIds = unit.Sections.Where(s => s.IsRequired).Select(s => s.Id).ToList();
            if (requiredSectionIds.Count > 0)
            {
                var completedSectionIds = await db.UserSectionProgresses
                    .AsNoTracking()
                    .Where(sp => sp.UserId == userId && sp.UnitId == normalizedUnitId && sp.IsCompleted)
                    .Select(sp => sp.SectionId)
                    .ToHashSetAsync(cancellationToken);

                var pendingSections = requiredSectionIds.Where(id => !completedSectionIds.Contains(id)).ToList();
                if (pendingSections.Count > 0)
                {
                    return BadRequest(new
                    {
                        code = "SECTIONS_INCOMPLETE",
                        message = "Complete all required lesson sections and checkpoints before attempting the final mastery quiz.",
                        pendingSectionIds = pendingSections
                    });
                }
            }
        }

        // Gather mapped questions strictly scoped to this unit (never global fallback)
        var pool = await db.UnitQuestionMappings
            .Where(m => m.UnitId == normalizedUnitId)
            .Include(m => m.Question!)
                .ThenInclude(q => q.Options)
            .Where(m => m.Question != null && m.Question.PublishStatus == ContentPublishStatus.Published)
            .Select(m => m.Question!)
            .AsNoTracking()
            .ToListAsync(cancellationToken);

        var distinctPool = pool.GroupBy(q => q.Id).Select(g => g.First()).ToList();
        if (distinctPool.Count == 0)
        {
            return BadRequest(new
            {
                code = "NO_QUIZ_QUESTIONS",
                message = "No mapped quiz questions are currently configured for this learning unit."
            });
        }

        var targetCount = Math.Min(Math.Max(unit.QuizQuestionCount, 3), distinctPool.Count);

        // Exclude questions seen across the user's most recent 3 attempts when the pool allows variety
        var recentAttemptQIdsJson = await db.UnitQuizAttempts
            .AsNoTracking()
            .Where(a => a.UserId == userId && a.Scope == "unit" && a.ScopeId == normalizedUnitId)
            .OrderByDescending(a => a.StartedAt)
            .Take(3)
            .Select(a => a.QuestionIdsJson)
            .ToListAsync(cancellationToken);

        var (selected, freshQuestionsUsed, poolExhausted) = PickAssessmentQuestions(distinctPool, recentAttemptQIdsJson, targetCount);
        var rng = Random.Shared;

        var questionIds = selected.Select(q => q.Id).ToList();
        var attempt = UnitQuizAttempt.Create(
            userId,
            "unit",
            normalizedUnitId,
            JsonSerializer.Serialize(questionIds),
            unit.QuizPassPercentage > 0 ? unit.QuizPassPercentage : 60,
            request?.PathId
        );
        db.UnitQuizAttempts.Add(attempt);
        await db.SaveChangesAsync(cancellationToken);

        // NEVER return IsCorrect or Explanation before submission; shuffle displayed option order per attempt.
        var publicQuestions = selected.Select(q => new
        {
            q.Id,
            q.Domain,
            q.Topic,
            q.Subtopic,
            q.Difficulty,
            q.QuestionType,
            q.CodeSnippet,
            q.CodeLanguage,
            Question = new { en = q.QuestionEn, ar = q.QuestionAr },
            Options = q.Options
                .OrderBy(_ => rng.Next())
                .Select(o => new
                {
                    Key = o.OptionKey,
                    Text = new { en = o.TextEn, ar = o.TextAr }
                }).ToList()
        });

        return Ok(new
        {
            AttemptId = attempt.Id,
            UnitId = normalizedUnitId,
            PassThreshold = attempt.PassThreshold,
            IsPreview = isAdminPreview,
            PoolSize = distinctPool.Count,
            FreshQuestionsUsed = freshQuestionsUsed,
            PoolExhausted = poolExhausted,
            Questions = publicQuestions
        });
    }

    [HttpPost("units/{unitId}/quiz/submit")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> SubmitUnitQuiz(
        string unitId,
        [FromBody] SubmitUnitQuizRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty) return Unauthorized();

        var normalizedUnitId = unitId.Trim().ToLowerInvariant();
        var attempt = await db.UnitQuizAttempts
            .Include(a => a.Answers)
            .FirstOrDefaultAsync(a => a.Id == request.AttemptId && a.UserId == userId && a.Scope == "unit" && a.ScopeId == normalizedUnitId, cancellationToken);

        if (attempt == null)
            return NotFound(new { message = "Quiz attempt not found." });
        if (attempt.IsCompleted)
            return BadRequest(new { message = "This quiz attempt has already been submitted." });

        var attemptQuestionIds = TryDeserialize<List<string>>(attempt.QuestionIdsJson) ?? [];
        var attemptQSet = new HashSet<string>(attemptQuestionIds, StringComparer.OrdinalIgnoreCase);

        var scopedQuestionIds = await db.UnitQuestionMappings.AsNoTracking()
            .Where(m => m.UnitId == normalizedUnitId)
            .Select(m => m.QuestionId)
            .ToHashSetAsync(cancellationToken);

        var answersInput = request.Answers ?? [];
        var seenSubmitted = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var ans in answersInput)
        {
            if (string.IsNullOrWhiteSpace(ans.QuestionId) ||
                !attemptQSet.Contains(ans.QuestionId) ||
                !scopedQuestionIds.Contains(ans.QuestionId) ||
                !seenSubmitted.Add(ans.QuestionId))
            {
                return BadRequest(new
                {
                    code = "INVALID_QUESTION_SCOPE",
                    message = $"Submitted question '{ans.QuestionId}' does not belong to this unit assessment attempt."
                });
            }
        }

        var dbQuestions = await db.QuestionBankItems
            .Include(q => q.Options)
            .Where(q => attemptQuestionIds.Contains(q.Id))
            .AsNoTracking()
            .ToDictionaryAsync(q => q.Id, cancellationToken);

        var submittedMap = answersInput.ToDictionary(a => a.QuestionId, a => a.SelectedOptionKey ?? "", StringComparer.OrdinalIgnoreCase);

        var correctCount = 0;
        var feedbackList = new List<object>();

        foreach (var qId in attemptQuestionIds)
        {
            if (!dbQuestions.TryGetValue(qId, out var q)) continue;
            submittedMap.TryGetValue(qId, out var selectedKey);

            var correctOption = q.Options.FirstOrDefault(o => o.IsCorrect);
            var isCorrect = correctOption != null && !string.IsNullOrWhiteSpace(selectedKey) &&
                string.Equals(correctOption.OptionKey.Trim(), selectedKey.Trim(), StringComparison.OrdinalIgnoreCase);

            if (isCorrect) correctCount++;

            db.UnitQuizAttemptAnswers.Add(UnitQuizAttemptAnswer.Create(
                attempt.Id,
                qId,
                JsonSerializer.Serialize(string.IsNullOrWhiteSpace(selectedKey) ? Array.Empty<string>() : new[] { selectedKey }),
                isCorrect,
                isCorrect ? 1 : 0
            ));

            feedbackList.Add(new
            {
                QuestionId = qId,
                SelectedOptionKey = selectedKey,
                CorrectOptionKey = correctOption?.OptionKey ?? "",
                IsCorrect = isCorrect,
                Explanation = new { en = q.ExplanationEn ?? "", ar = q.ExplanationAr ?? q.ExplanationEn ?? "" }
            });
        }

        attempt.Complete(correctCount, attemptQuestionIds.Count);

        var xpAwarded = 0;
        var newlyCompleted = false;
        var streakDays = 0;

        if (attempt.Passed)
        {
            var progress = await db.UserUnitProgresses
                .FirstOrDefaultAsync(p => p.UserId == userId && p.UnitId == normalizedUnitId, cancellationToken);
            var wasAlreadyCompleted = progress != null &&
                (progress.Status == UnitProgressStatus.Completed || progress.Status == UnitProgressStatus.Mastered);

            if (progress == null)
            {
                progress = UserUnitProgress.Create(userId, normalizedUnitId);
                db.UserUnitProgresses.Add(progress);
            }
            progress.MarkCompleted(attempt.Percentage, request.TimeSpentSeconds);

            if (!wasAlreadyCompleted)
            {
                newlyCompleted = true;
                xpAwarded = attempt.Percentage >= 85m ? 75 : 50;
                db.UserXpEvents.Add(UserXpEvent.Create(
                    userId, xpAwarded, "UnitQuizPassed", attempt.Id, $"Mastered unit {normalizedUnitId} ({attempt.Percentage}%)"
                ));
            }

            // Record study streak
            var streak = await db.StudyStreaks.FirstOrDefaultAsync(s => s.UserId == userId, cancellationToken);
            if (streak == null)
            {
                streak = StudyStreak.Create(userId);
                db.StudyStreaks.Add(streak);
            }
            streak.RecordStudy(DateOnly.FromDateTime(DateTime.UtcNow));
            streakDays = streak.CurrentStreak;

            // Update matching ConceptMastery in knowledge schema when concept aligns
            await UpdateConceptMasteryForUnitAsync(
                userId,
                normalizedUnitId,
                attempt.Percentage,
                new { unitId = normalizedUnitId, attemptId = attempt.Id },
                cancellationToken);

            db.AuditLogs.Add(AuditLog.Create(
                "UnitCompleted", "ReusableUnit", userId, attempt.Id,
                newValues: normalizedUnitId, details: $"Passed quiz ({attempt.Percentage}%)"));
        }
        else
        {
            // Keep mastery scores honest when a learner struggles so Spaced Repetition prioritizes weak concepts
            await UpdateConceptMasteryForUnitAsync(
                userId,
                normalizedUnitId,
                attempt.Percentage,
                new { unitId = normalizedUnitId, attemptId = attempt.Id, passed = false },
                cancellationToken);
        }

        await db.SaveChangesAsync(cancellationToken);

        IReadOnlyList<EvaluatedAchievementDto> achievements = [];
        if (attempt.Passed)
        {
            achievements = await GamificationEvaluator.EvaluateAndSyncAsync(db, userId, cancellationToken);
        }

        return Ok(new
        {
            AttemptId = attempt.Id,
            UnitId = normalizedUnitId,
            attempt.Score,
            attempt.MaxScore,
            attempt.Percentage,
            attempt.PassThreshold,
            attempt.Passed,
            NewlyCompleted = newlyCompleted,
            XpAwarded = xpAwarded,
            StreakDays = streakDays,
            UnlockedAchievementsCount = achievements.Count(a => a.Unlocked),
            Feedback = feedbackList
        });
    }

    private async Task UpdateConceptMasteryForUnitAsync(
        Guid userId,
        string unitId,
        decimal percentage,
        object evidencePayload,
        CancellationToken cancellationToken)
    {
        var unit = await db.ReusableUnits.Include(u => u.Concept).AsNoTracking()
            .FirstOrDefaultAsync(u => u.Id == unitId, cancellationToken);
        if (unit?.Concept == null) return;

        var slugCandidate = ConceptMapping.ResolveSlug(unit.ConceptId);
        var knowledgeConcept = await db.Concepts.AsNoTracking()
            .FirstOrDefaultAsync(
                c => c.Slug == slugCandidate || c.Title.ToLower() == unit.Concept.TitleEn.ToLower(),
                cancellationToken);
        if (knowledgeConcept == null) return;

        var mastery = await db.ConceptMasteries.FirstOrDefaultAsync(
            m => m.UserId == userId && m.ConceptId == knowledgeConcept.Id,
            cancellationToken);
        if (mastery == null)
        {
            mastery = ConceptMastery.Create(userId, knowledgeConcept.Id);
            db.ConceptMasteries.Add(mastery);
        }
        mastery.UpdateFromEvidence(percentage, fromAssessment: true, JsonSerializer.Serialize(evidencePayload));
    }

    private static bool EvaluateRule(
        PrereqRuleDto rule,
        HashSet<string> completedUnits,
        Dictionary<string, List<string>> pathMap)
    {
        if (rule.RequiredIds.Count == 0) return true;
        if (string.Equals(rule.TargetType, "path", StringComparison.OrdinalIgnoreCase))
        {
            bool PathDone(string pathId) => pathMap.TryGetValue(pathId, out var ids) && ids.Count > 0 && ids.All(completedUnits.Contains);
            return rule.Operator == "any" ? rule.RequiredIds.Any(PathDone) : rule.RequiredIds.All(PathDone);
        }

        return rule.Operator == "any"
            ? rule.RequiredIds.Any(completedUnits.Contains)
            : rule.RequiredIds.All(completedUnits.Contains);
    }

    private sealed class PrereqRuleDto
    {
        public string TargetType { get; set; } = "unit";
        public string Operator { get; set; } = "all";
        public List<string> RequiredIds { get; set; } = [];
        public string Enforcement { get; set; } = "recommended";
    }

    private sealed class InlineQuestionFullDto
    {
        public string Id { get; set; } = "";
        public LocalizedDto Question { get; set; } = new();
        public List<InlineOptionDto> Options { get; set; } = [];
        [JsonPropertyName("correctOptionId")]
        public string CorrectOptionId { get; set; } = "";
        [JsonPropertyName("correctAnswerId")]
        public string CorrectAnswerId { get; set; } = "";
        public LocalizedDto? Explanation { get; set; }
    }

    private sealed class InlineOptionDto
    {
        public string Id { get; set; } = "";
        public LocalizedDto Text { get; set; } = new();
    }

    private sealed class LocalizedDto
    {
        public string En { get; set; } = "";
        public string Ar { get; set; } = "";
    }
}

public record VisitUnitSectionRequest(string SectionId);
public record CompleteSectionRequest(Dictionary<string, string>? Answers = null, int TimeSpentSeconds = 0);
public record StartSessionAssessmentRequest(string? PathId = null, bool PreviewMode = false);
public record StartUnitQuizRequest(string? PathId = null, bool PreviewMode = false);
public record QuizAnswerSubmissionDto(string QuestionId, string? SelectedOptionKey);
public record SubmitUnitQuizRequest(Guid AttemptId, List<QuizAnswerSubmissionDto> Answers, int TimeSpentSeconds = 0);
