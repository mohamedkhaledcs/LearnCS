using System.Security.Claims;
using System.Text.Json;
using LearnCS.API.Controllers;
using LearnCS.Domain.Curriculum;
using LearnCS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace LearnCS.Application.Tests.Controllers;

public class CurriculumQuizRetryTests : IDisposable
{
    private readonly AppDbContext _db;
    private readonly CurriculumController _controller;

    public CurriculumQuizRetryTests()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase($"CurriculumRetryTests_{Guid.NewGuid()}")
            .Options;
        _db = new AppDbContext(options);

        SeedUnitWithQuestionPool(_db);
        _controller = new CurriculumController(_db);
    }

    public void Dispose() => _db.Dispose();

    private static void SeedUnitWithQuestionPool(AppDbContext db)
    {
        var path = CurriculumPath.Create(
            "path-algo",
            "Algorithms",
            "الخوارزميات",
            "Algorithms path",
            "مسار الخوارزميات",
            "Algorithms & Complexity",
            1);
        db.CurriculumPaths.Add(path);

        var mod = CurriculumModule.Create(
            "mod-algo-1",
            "path-algo",
            "Module 1",
            "الوحدة الأولى",
            "Desc",
            "وصف",
            1);
        db.CurriculumModules.Add(mod);

        var concept = CanonicalConceptRecord.Create(
            "concept-test",
            "Binary Search",
            "البحث الثنائي",
            "Desc",
            "وصف",
            "Algorithms");
        db.CanonicalConcepts.Add(concept);

        var unit = ReusableUnit.Create(
            "unit-test",
            "concept-test",
            "Binary Search Foundations",
            "أساسيات البحث الثنائي",
            "Desc",
            "وصف",
            "beginner",
            30,
            "[]",
            quizPassPercentage: 60,
            quizQuestionCount: 4);
        db.ReusableUnits.Add(unit);

        db.ModuleUnitPlacements.Add(ModuleUnitPlacement.Create("mod-algo-1", "unit-test", 1));

        db.UnitSections.AddRange(
            UnitSection.Create("sec-1", "unit-test", "theory", "Sec 1", "القسم 1", "Body 1", "محتوى 1", 1, isRequired: true),
            UnitSection.Create("sec-2", "unit-test", "example", "Sec 2", "القسم 2", "Body 2", "محتوى 2", 2, isRequired: true),
            UnitSection.Create("sec-3", "unit-test", "summary", "Sec 3", "القسم 3", "Body 3", "محتوى 3", 3, isRequired: false)
        );

        var diffs = new[] { "easy", "medium", "hard" };
        for (int i = 1; i <= 12; i++)
        {
            var qId = $"Q-TEST-{i:000}";
            var q = QuestionBankItem.Create(
                qId,
                "Algorithms",
                "Searching",
                "Binary Search",
                diffs[(i - 1) % 3],
                "concept",
                $"Question prompt {i}?",
                $"سؤال تجريبي {i}؟",
                $"Secret explanation {i}",
                $"شرح سري {i}");
            db.QuestionBankItems.Add(q);

            db.QuestionBankOptions.AddRange(
                QuestionBankOption.Create(qId, "a", "Option A", "خيار أ", isCorrect: true, 0),
                QuestionBankOption.Create(qId, "b", "Option B", "خيار ب", isCorrect: false, 1),
                QuestionBankOption.Create(qId, "c", "Option C", "خيار ج", isCorrect: false, 2),
                QuestionBankOption.Create(qId, "d", "Option D", "خيار د", isCorrect: false, 3)
            );

            db.UnitQuestionMappings.Add(UnitQuestionMapping.Create("unit-test", qId, null, i));
        }

        db.SaveChanges();
    }

    private void SetUser(Guid userId, string role = "User")
    {
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, userId.ToString()),
            new(ClaimTypes.Role, role)
        };
        _controller.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext
            {
                User = new ClaimsPrincipal(new ClaimsIdentity(claims, "Test"))
            }
        };
    }

    private static JsonElement ToJsonElement(IActionResult result)
    {
        var ok = Assert.IsType<OkObjectResult>(result);
        var json = JsonSerializer.Serialize(ok.Value);
        return JsonDocument.Parse(json).RootElement;
    }

    [Fact]
    public async Task StartUnitQuiz_AcrossMultipleAttempts_ExcludesLastThreeAttemptsAndHidesAnswers()
    {
        var userId = Guid.NewGuid();
        SetUser(userId);

        await _controller.CompleteSection("sec-1", new CompleteSectionRequest(null, 5), CancellationToken.None);
        await _controller.CompleteSection("sec-2", new CompleteSectionRequest(null, 5), CancellationToken.None);

        // Attempt 1 draws 4 fresh questions from 12
        var r1 = ToJsonElement(await _controller.StartUnitQuiz("unit-test", new StartUnitQuizRequest(), CancellationToken.None));
        // Space out timestamps slightly so OrderByDescending(StartedAt) captures strict recency even fast in-memory
        await Task.Delay(5);
        var r2 = ToJsonElement(await _controller.StartUnitQuiz("unit-test", new StartUnitQuizRequest(), CancellationToken.None));
        await Task.Delay(5);
        var r3 = ToJsonElement(await _controller.StartUnitQuiz("unit-test", new StartUnitQuizRequest(), CancellationToken.None));
        await Task.Delay(5);
        var r4 = ToJsonElement(await _controller.StartUnitQuiz("unit-test", new StartUnitQuizRequest(), CancellationToken.None));

        List<string> ExtractIds(JsonElement payload) =>
            payload.GetProperty("Questions").EnumerateArray().Select(q => q.GetProperty("Id").GetString()!).ToList();

        var ids1 = ExtractIds(r1);
        var ids2 = ExtractIds(r2);
        var ids3 = ExtractIds(r3);
        var ids4 = ExtractIds(r4);

        Assert.Equal(4, ids1.Count);
        Assert.Equal(4, ids2.Count);
        Assert.Equal(4, ids3.Count);
        Assert.Equal(4, ids4.Count);

        // Attempts 1, 2, 3 must be completely pairwise disjoint (all 12 distinct questions used!)
        Assert.Empty(ids1.Intersect(ids2));
        Assert.Empty(ids1.Intersect(ids3));
        Assert.Empty(ids2.Intersect(ids3));
        Assert.Equal(12, ids1.Concat(ids2).Concat(ids3).Distinct().Count());
        Assert.False(r1.GetProperty("PoolExhausted").GetBoolean());
        Assert.False(r3.GetProperty("PoolExhausted").GetBoolean());

        // Attempt 4 exhausts the 12-question pool but still avoids most recent attempt 3
        Assert.True(r4.GetProperty("PoolExhausted").GetBoolean());
        Assert.Empty(ids4.Intersect(ids3));

        // Verify sensitive fields (IsCorrect / CorrectAnswer / Explanation) are never leaked before submission
        var rawSerialized = r1.GetRawText();
        Assert.DoesNotContain("IsCorrect", rawSerialized, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("Secret explanation", rawSerialized, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("CorrectAnswer", rawSerialized, StringComparison.OrdinalIgnoreCase);

        // Verify option display keys get shuffled rather than locking 'a' first on all attempts
        var firstOptionOrders = r1.GetProperty("Questions").EnumerateArray()
            .Concat(r2.GetProperty("Questions").EnumerateArray())
            .Concat(r3.GetProperty("Questions").EnumerateArray())
            .Select(q => q.GetProperty("Options").EnumerateArray().Select(o => o.GetProperty("Key").GetString()!).First())
            .Distinct()
            .ToList();
        Assert.True(firstOptionOrders.Count >= 2, "Expected randomized option ordering across questions rather than fixed 'a' first.");
    }

    [Fact]
    public async Task VisitUnitSection_PersistsLastSectionId_WithoutMarkingSectionCompleted()
    {
        var userId = Guid.NewGuid();
        SetUser(userId);

        var visitRes = ToJsonElement(
            await _controller.VisitUnitSection("unit-test", new VisitUnitSectionRequest("sec-2"), CancellationToken.None));
        Assert.Equal("sec-2", visitRes.GetProperty("LastSectionId").GetString());

        var unitPayload = ToJsonElement(await _controller.GetUnit("unit-test", CancellationToken.None));
        Assert.Equal("sec-2", unitPayload.GetProperty("LastSectionId").GetString());

        // Ensure sec-2 was NOT falsely marked completed just by visiting
        var sec2 = unitPayload.GetProperty("Sections").EnumerateArray()
            .First(s => s.GetProperty("Id").GetString() == "sec-2");
        Assert.False(sec2.GetProperty("IsCompleted").GetBoolean());
    }

    [Fact]
    public async Task SessionUnlockAndScopedAssessments_EnforcesSequentialOrderAndStrictQuestionScope()
    {
        var userId = Guid.NewGuid();
        SetUser(userId);

        // Seed multi-session unit + unrelated unit to verify strict isolation
        var sessUnit = ReusableUnit.Create("unit-sess", "concept-test", "Sessions Unit", "وحدة الجلسات", "Desc", "وصف", "beginner", 60, "[]", quizPassPercentage: 60, quizQuestionCount: 4);
        var foreignUnit = ReusableUnit.Create("unit-foreign", "concept-test", "Foreign Unit", "وحدة أخرى", "Desc", "وصف", "beginner", 30, "[]", quizPassPercentage: 60, quizQuestionCount: 3);
        _db.ReusableUnits.AddRange(sessUnit, foreignUnit);

        var s1 = UnitSession.Create("sess-1", "unit-sess", "Session 1", "الجلسة 1", "D1", "و1", 1, 20, true, 2, 100);
        var s2 = UnitSession.Create("sess-2", "unit-sess", "Session 2", "الجلسة 2", "D2", "و2", 2, 20, true, 2, 100);
        _db.UnitSessions.AddRange(s1, s2);

        _db.UnitSections.AddRange(
            UnitSection.Create("s1-sec1", "unit-sess", "theory", "S1 Sec1", "ج1 ق1", "Body", "محتوى", 1, true, sessionId: "sess-1"),
            UnitSection.Create("s2-sec1", "unit-sess", "theory", "S2 Sec1", "ج2 ق1", "Secret S2 Content", "محتوى 2", 1, true, sessionId: "sess-2")
        );

        foreach (var (qid, targetSess, targetUnit) in new[]
        {
            ("Q-S1-1", (string?)"sess-1", "unit-sess"),
            ("Q-S1-2", (string?)"sess-1", "unit-sess"),
            ("Q-S2-1", (string?)"sess-2", "unit-sess"),
            ("Q-S2-2", (string?)"sess-2", "unit-sess"),
            ("Q-FOR-1", (string?)null, "unit-foreign")
        })
        {
            _db.QuestionBankItems.Add(QuestionBankItem.Create(qid, "Algorithms", "T", "Sub", "easy", "concept", qid, qid, "Exp", "شرح"));
            _db.QuestionBankOptions.AddRange(
                QuestionBankOption.Create(qid, "a", "A", "أ", true, 0),
                QuestionBankOption.Create(qid, "b", "B", "ب", false, 1)
            );
            _db.UnitQuestionMappings.Add(UnitQuestionMapping.Create(targetUnit, qid, null, 1, targetSess));
        }
        await _db.SaveChangesAsync();

        // 1. Session 2 cannot be accessed or started directly before passing Session 1
        var s2GetBlocked = await _controller.GetSession("sess-2", CancellationToken.None);
        Assert.Equal(403, Assert.IsType<ObjectResult>(s2GetBlocked).StatusCode);

        var s2StartBlocked = await _controller.StartSessionAssessment("sess-2", new StartSessionAssessmentRequest(), CancellationToken.None);
        Assert.Equal(403, Assert.IsType<ObjectResult>(s2StartBlocked).StatusCode);

        var s2SecCompleteBlocked = await _controller.CompleteSection("s2-sec1", new CompleteSectionRequest(), CancellationToken.None);
        Assert.Equal(403, Assert.IsType<ObjectResult>(s2SecCompleteBlocked).StatusCode);

        // 2. GetUnit masks locked Session 2 section content
        var initialUnit = ToJsonElement(await _controller.GetUnit("unit-sess", CancellationToken.None));
        var sessionsArr = initialUnit.GetProperty("Sessions").EnumerateArray().ToList();
        Assert.True(sessionsArr[0].GetProperty("IsUnlocked").GetBoolean());
        Assert.False(sessionsArr[1].GetProperty("IsUnlocked").GetBoolean());
        Assert.Equal("", sessionsArr[1].GetProperty("Sections")[0].GetProperty("Content").GetProperty("en").GetString());

        // 3. Cannot start Session 1 assessment before completing its required section
        var s1BeforeSec = await _controller.StartSessionAssessment("sess-1", new StartSessionAssessmentRequest(), CancellationToken.None);
        Assert.IsType<BadRequestObjectResult>(s1BeforeSec);

        // 4. Complete Session 1 required section, then start Session 1 assessment (must only contain Q-S1-* questions)
        await _controller.CompleteSection("s1-sec1", new CompleteSectionRequest(), CancellationToken.None);
        var s1Start = ToJsonElement(await _controller.StartSessionAssessment("sess-1", new StartSessionAssessmentRequest(), CancellationToken.None));
        var s1AttemptId = s1Start.GetProperty("AttemptId").GetGuid();
        var s1QIds = s1Start.GetProperty("Questions").EnumerateArray().Select(q => q.GetProperty("Id").GetString()!).ToList();
        Assert.All(s1QIds, id => Assert.StartsWith("Q-S1-", id));

        // 5. Reject foreign question ID on submission
        var tamperedRes = await _controller.SubmitSessionAssessment(
            "sess-1",
            new SubmitUnitQuizRequest(s1AttemptId, new() { new("Q-FOR-1", "a") }, 10),
            CancellationToken.None);
        Assert.IsType<BadRequestObjectResult>(tamperedRes);

        // 6. Fail Session 1 assessment -> Session 2 stays locked
        var failRes = ToJsonElement(await _controller.SubmitSessionAssessment(
            "sess-1",
            new SubmitUnitQuizRequest(s1AttemptId, s1QIds.Select(id => new QuizAnswerSubmissionDto(id, "b")).ToList(), 15),
            CancellationToken.None));
        Assert.False(failRes.GetProperty("Passed").GetBoolean());
        Assert.Equal(403, Assert.IsType<ObjectResult>(await _controller.GetSession("sess-2", CancellationToken.None)).StatusCode);

        // 7. Pass Session 1 retry -> Session 2 unlocks immediately & only 1 progress row exists
        var s1StartRetry = ToJsonElement(await _controller.StartSessionAssessment("sess-1", new StartSessionAssessmentRequest(), CancellationToken.None));
        var s1RetryId = s1StartRetry.GetProperty("AttemptId").GetGuid();
        var s1RetryQs = s1StartRetry.GetProperty("Questions").EnumerateArray().Select(q => q.GetProperty("Id").GetString()!).ToList();
        var passRes = ToJsonElement(await _controller.SubmitSessionAssessment(
            "sess-1",
            new SubmitUnitQuizRequest(s1RetryId, s1RetryQs.Select(id => new QuizAnswerSubmissionDto(id, "a")).ToList(), 20),
            CancellationToken.None));
        Assert.True(passRes.GetProperty("Passed").GetBoolean());
        Assert.Equal("sess-2", passRes.GetProperty("UnlockedNextSessionId").GetString());
        Assert.Equal(1, await _db.UserSessionProgresses.CountAsync(p => p.UserId == userId && p.SessionId == "sess-1"));

        // 8. Session 2 is now accessible, while Unit Quiz stays blocked until Session 2 passes
        Assert.IsType<OkObjectResult>(await _controller.GetSession("sess-2", CancellationToken.None));
        Assert.IsType<BadRequestObjectResult>(await _controller.StartUnitQuiz("unit-sess", new StartUnitQuizRequest(), CancellationToken.None));

        // Pass Session 2 -> Unit Quiz unlocks and draws ONLY from unit-sess questions
        await _controller.CompleteSection("s2-sec1", new CompleteSectionRequest(), CancellationToken.None);
        var s2Start = ToJsonElement(await _controller.StartSessionAssessment("sess-2", new StartSessionAssessmentRequest(), CancellationToken.None));
        var s2AttemptId = s2Start.GetProperty("AttemptId").GetGuid();
        var s2Qs = s2Start.GetProperty("Questions").EnumerateArray().Select(q => q.GetProperty("Id").GetString()!).ToList();
        Assert.All(s2Qs, id => Assert.StartsWith("Q-S2-", id));
        await _controller.SubmitSessionAssessment("sess-2", new SubmitUnitQuizRequest(s2AttemptId, s2Qs.Select(id => new QuizAnswerSubmissionDto(id, "a")).ToList(), 20), CancellationToken.None);

        var unitQuizStart = ToJsonElement(await _controller.StartUnitQuiz("unit-sess", new StartUnitQuizRequest(), CancellationToken.None));
        var unitQuizIds = unitQuizStart.GetProperty("Questions").EnumerateArray().Select(q => q.GetProperty("Id").GetString()!).ToList();
        Assert.DoesNotContain("Q-FOR-1", unitQuizIds);
        Assert.Equal(4, unitQuizIds.Count);
    }

    [Fact]
    public async Task CheckpointPool_GetUnitExposesSessionPool_AndCompleteSectionValidatesWithoutSpoiler()
    {
        var userId = Guid.NewGuid();
        SetUser(userId);

        var unit = ReusableUnit.Create("unit-cp", "concept-test", "Checkpoint Unit", "وحدة تحقق", "Desc", "وصف", "beginner", 30, "[]");
        _db.ReusableUnits.Add(unit);
        var sess = UnitSession.Create("sess-cp", "unit-cp", "CP Session", "جلسة تحقق", "D", "و", 1, 20, true, 1, 60);
        _db.UnitSessions.Add(sess);
        var sec = UnitSection.Create("sec-cp-1", "unit-cp", "theory", "Theory Step", "شرح", "Body", "محتوى", 1, true, sessionId: "sess-cp");
        _db.UnitSections.Add(sec);

        _db.QuestionBankItems.Add(QuestionBankItem.Create("Q-CP-1", "Algorithms", "T", "S", "easy", "concept", "Q1?", "س1؟", "Because X", "لأن X"));
        _db.QuestionBankOptions.AddRange(
            QuestionBankOption.Create("Q-CP-1", "a", "Right", "صحيح", true, 0),
            QuestionBankOption.Create("Q-CP-1", "b", "Wrong", "خطأ", false, 1)
        );
        _db.UnitQuestionMappings.Add(UnitQuestionMapping.Create("unit-cp", "Q-CP-1", null, 1, "sess-cp"));
        await _db.SaveChangesAsync();

        var unitPayload = ToJsonElement(await _controller.GetUnit("unit-cp", CancellationToken.None));
        var secDto = unitPayload.GetProperty("Sessions")[0].GetProperty("Sections")[0];
        var pool = secDto.GetProperty("CheckpointPool").EnumerateArray().ToList();
        Assert.NotEmpty(pool);
        Assert.Equal("Q-CP-1", pool[0].GetProperty("Id").GetString());

        // Wrong QBank submission must NOT complete section and must hide CorrectOptionId
        var wrongRes = ToJsonElement(await _controller.CompleteSection(
            "sec-cp-1",
            new CompleteSectionRequest(new Dictionary<string, string> { ["Q-CP-1"] = "b" }, 10),
            CancellationToken.None));
        Assert.False(wrongRes.GetProperty("Completed").GetBoolean());
        Assert.False(wrongRes.GetProperty("CheckpointPassed").GetBoolean());
        var wrongFb = wrongRes.GetProperty("Feedback")[0];
        Assert.False(wrongFb.GetProperty("IsCorrect").GetBoolean());
        Assert.Equal(JsonValueKind.Null, wrongFb.GetProperty("CorrectOptionId").ValueKind);

        // Right QBank submission passes checkpoint & completes section
        var rightRes = ToJsonElement(await _controller.CompleteSection(
            "sec-cp-1",
            new CompleteSectionRequest(new Dictionary<string, string> { ["Q-CP-1"] = "a" }, 15),
            CancellationToken.None));
        Assert.True(rightRes.GetProperty("Completed").GetBoolean());
        Assert.True(rightRes.GetProperty("CheckpointPassed").GetBoolean());
    }

    [Fact]
    public async Task FreeTier_SequentialUnitProgressionAndDailyAssessmentQuota_Enforced()
    {
        var userId = Guid.NewGuid();
        var unit2 = ReusableUnit.Create("unit-test-2", "concept-test", "Second Unit", "الوحدة الثانية", "Desc", "وصف", "beginner", 30, "[]", quizPassPercentage: 60, quizQuestionCount: 1);
        _db.ReusableUnits.Add(unit2);
        _db.ModuleUnitPlacements.Add(ModuleUnitPlacement.Create("mod-algo-1", "unit-test-2", 2));
        _db.UnitSections.Add(UnitSection.Create("sec-u2-1", "unit-test-2", "theory", "S", "س", "B", "م", 1, true));
        _db.UnitQuestionMappings.Add(UnitQuestionMapping.Create("unit-test-2", "Q-TEST-001", null, 1));
        await _db.SaveChangesAsync();

        var quotaSvc = new LearnCS.Infrastructure.Subscriptions.SubscriptionQuotaService(_db);
        var ctrl = new CurriculumController(_db, quotaSvc);
        var claims = new List<Claim> { new(ClaimTypes.NameIdentifier, userId.ToString()), new(ClaimTypes.Role, "User") };
        ctrl.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext { User = new ClaimsPrincipal(new ClaimsIdentity(claims, "Test")) }
        };

        // Free tier sees Unit 2 locked sequentially before Unit 1 completes
        var lockedUnit2 = ToJsonElement(await ctrl.GetUnit("unit-test-2", CancellationToken.None));
        Assert.True(lockedUnit2.GetProperty("IsSequentialLocked").GetBoolean());
        Assert.Equal("unit-test", lockedUnit2.GetProperty("RequiredPreviousUnitId").GetString());

        var blockedQuiz = await ctrl.StartUnitQuiz("unit-test-2", new StartUnitQuizRequest(), CancellationToken.None);
        Assert.Equal(403, Assert.IsType<ObjectResult>(blockedQuiz).StatusCode);

        // Complete 5 assessments on Unit 1 (daily limit = 5 for Free), 6th hits 429
        await ctrl.CompleteSection("sec-1", new CompleteSectionRequest(), CancellationToken.None);
        await ctrl.CompleteSection("sec-2", new CompleteSectionRequest(), CancellationToken.None);
        for (var i = 0; i < 5; i++)
        {
            var attempt = await ctrl.StartUnitQuiz("unit-test", new StartUnitQuizRequest(), CancellationToken.None);
            Assert.IsType<OkObjectResult>(attempt);
        }
        var sixth = await ctrl.StartUnitQuiz("unit-test", new StartUnitQuizRequest(), CancellationToken.None);
        Assert.Equal(429, Assert.IsType<ObjectResult>(sixth).StatusCode);

        // Upgrade user to Ready plan -> sequential lock lifts on Unit 2 & daily cap raises to 40
        _db.UserSubscriptions.Add(LearnCS.Domain.Subscriptions.UserSubscription.Create(userId, "plan-ready", LearnCS.Domain.Subscriptions.SubscriptionStatus.Active, "Monthly"));
        await _db.SaveChangesAsync();

        var unlockedUnit2 = ToJsonElement(await ctrl.GetUnit("unit-test-2", CancellationToken.None));
        Assert.False(unlockedUnit2.GetProperty("IsSequentialLocked").GetBoolean());
        await ctrl.CompleteSection("sec-u2-1", new CompleteSectionRequest(), CancellationToken.None);
        Assert.IsType<OkObjectResult>(await ctrl.StartUnitQuiz("unit-test-2", new StartUnitQuizRequest(), CancellationToken.None));
    }
}
