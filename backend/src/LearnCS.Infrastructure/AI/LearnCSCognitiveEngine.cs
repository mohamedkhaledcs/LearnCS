using System.Text;
using LearnCS.Application.Contracts.AI;

namespace LearnCS.Infrastructure.AI;

internal sealed record CognitiveSynthesisResult(
    string Content,
    string ModelUsed,
    AiIntentType Intent,
    IReadOnlyList<AiGroundedSourceDto> Sources,
    IReadOnlyList<string> FollowUps
);

/// <summary>
/// Structured Pedagogical Reasoning Engine ("LearnCS Cognitive Brain - L4 Pro").
/// Generates multi-intent bilingual responses (Comparisons, Code Complexity & Bug Review,
/// Practice Quiz Problems, Project Coaching, Personal Weakness Plans, and Unit Explanations).
/// Also prepares follow-up study chips and grounded citations for ALL AI layers.
/// </summary>
internal static class LearnCSCognitiveEngine
{
    public static async Task<(IReadOnlyList<AiGroundedSourceDto> Sources, IReadOnlyList<string> FollowUps)> BuildGroundingArtifactsAsync(
        ICurriculumKnowledgeService? knowledge,
        LlmCompletionRequest request,
        CancellationToken cancellationToken)
    {
        var lastUserMsg = request.Messages.LastOrDefault(m => m.Role == LlmRole.User)?.Content?.Trim() ?? string.Empty;
        var isArabic = IsArabic(lastUserMsg);
        var sources = new List<AiGroundedSourceDto>();
        var followUps = new List<string>();

        if (knowledge != null)
        {
            var matches = await knowledge.SearchAsync(lastUserMsg, request.ActiveUnitId, request.ActiveSessionId, 2, cancellationToken)
                ?? Array.Empty<CurriculumKnowledgeMatch>();
            foreach (var m in matches)
            {
                sources.Add(new AiGroundedSourceDto(
                    Kind: "unit",
                    Id: m.UnitId,
                    TitleEn: m.UnitTitleEn,
                    TitleAr: m.UnitTitleAr,
                    Url: $"/roadmap/unit/{m.UnitId}"
                ));
            }

            var projects = await knowledge.SearchProjectsAsync(lastUserMsg, 1, cancellationToken)
                ?? Array.Empty<ProjectKnowledgeMatch>();
            foreach (var p in projects)
            {
                sources.Add(new AiGroundedSourceDto(
                    Kind: "project",
                    Id: p.Slug,
                    TitleEn: p.Title,
                    TitleAr: p.Title,
                    Url: "/projects"
                ));
            }

            if (matches.Count > 0)
            {
                var top = matches[0];
                if (isArabic)
                {
                    followUps.Add($"اختبرني بسؤال عملي في {top.UnitTitleAr}");
                    followUps.Add($"ما هي أشهر الأخطاء في {top.UnitTitleAr}؟");
                    followUps.Add($"كيف أطبق {top.UnitTitleAr} في مشروع عملي؟");
                }
                else
                {
                    followUps.Add($"Quiz me with a practice question on {top.UnitTitleEn}");
                    followUps.Add($"What pitfalls break people in {top.UnitTitleEn}?");
                    followUps.Add($"Suggest a portfolio project applying {top.UnitTitleEn}");
                }
            }
        }

        if (followUps.Count == 0)
        {
            if (isArabic)
            {
                followUps.AddRange([
                    "حلل نقاط ضعفي واقترح وحدتي القادمة",
                    "اختبرني بسؤال تطبيقي في الخوارزميات",
                    "قارن بين BFS و DFS مع مثال كود"
                ]);
            }
            else
            {
                followUps.AddRange([
                    "Analyze my study progress and recommend my next unit",
                    "Give me a medium practice MCQ to test my understanding",
                    "Compare Hash Table vs Balanced BST tradeoffs"
                ]);
            }
        }

        return (sources, followUps.Take(3).ToList());
    }

    public static async Task<CognitiveSynthesisResult> SynthesizeAsync(
        LlmCompletionRequest request,
        ICurriculumKnowledgeService? knowledge,
        string? upstreamReason,
        CancellationToken cancellationToken)
    {
        var lastUserMsg = request.Messages.LastOrDefault(m => m.Role == LlmRole.User)?.Content?.Trim() ?? string.Empty;
        var isArabic = IsArabic(lastUserMsg);
        var intent = request.DetectedIntent ?? AiIntentType.ConceptExplanation;
        var mode = (request.MentorMode ?? "Study").Trim();

        var matches = (knowledge != null
            ? await knowledge.SearchAsync(lastUserMsg, request.ActiveUnitId, request.ActiveSessionId, 3, cancellationToken)
            : null) ?? Array.Empty<CurriculumKnowledgeMatch>();

        var (sources, followUps) = await BuildGroundingArtifactsAsync(knowledge, request, cancellationToken);

        var sb = new StringBuilder();
        if (!string.IsNullOrWhiteSpace(upstreamReason))
        {
            sb.AppendLine(isArabic
                ? "> **ملاحظة الموثوقية:** تم التحويل الفوري إلى **محرك المعرفة الذكي LearnCS (الطبقة 4)** لاستمرار جلستك دون انقطاع."
                : "> **Resilience Note:** Seamless automatic failover engaged **LearnCS Cognitive Brain (Layer 4)** with zero interruption.");
            sb.AppendLine();
        }

        switch (intent)
        {
            case AiIntentType.CodeDebugAndComplexity when request.CodeAnalysis is { HasCode: true }:
                RenderCodeAnalysisReply(sb, request.CodeAnalysis, matches, isArabic);
                break;

            case AiIntentType.Comparison when !string.IsNullOrWhiteSpace(request.ComparisonTermA) && !string.IsNullOrWhiteSpace(request.ComparisonTermB):
                var pair = knowledge != null
                    ? await knowledge.SearchComparisonPairAsync(request.ComparisonTermA!, request.ComparisonTermB!, cancellationToken)
                    : (Array.Empty<CurriculumKnowledgeMatch>(), Array.Empty<CurriculumKnowledgeMatch>());
                RenderComparisonReply(
                    sb,
                    request.ComparisonTermA!,
                    request.ComparisonTermB!,
                    pair.Item1 ?? Array.Empty<CurriculumKnowledgeMatch>(),
                    pair.Item2 ?? Array.Empty<CurriculumKnowledgeMatch>(),
                    isArabic);
                break;

            case AiIntentType.PracticeAndQuiz:
                var targetUnitForQuiz = request.ActiveUnitId ?? matches.FirstOrDefault()?.UnitId;
                var qs = (knowledge != null
                    ? await knowledge.SearchQuestionsAsync(lastUserMsg, targetUnitForQuiz, 1, cancellationToken)
                    : null) ?? Array.Empty<QuestionKnowledgeMatch>();
                RenderPracticeQuestionReply(sb, qs.FirstOrDefault(), matches.FirstOrDefault(), isArabic);
                break;

            case AiIntentType.ProjectGuidance:
                var projects = (knowledge != null
                    ? await knowledge.SearchProjectsAsync(lastUserMsg, 3, cancellationToken)
                    : null) ?? Array.Empty<ProjectKnowledgeMatch>();
                RenderProjectGuidanceReply(sb, projects, matches.FirstOrDefault(), isArabic);
                break;

            case AiIntentType.StudyProgressCoach when request.LearnerTwin != null:
                RenderStudyCoachReply(sb, request.LearnerTwin, matches.FirstOrDefault(), isArabic);
                break;

            case AiIntentType.SocraticHint:
                RenderSocraticHintReply(sb, lastUserMsg, matches, request.CodeAnalysis, isArabic);
                break;

            default:
                RenderDeepConceptReply(sb, lastUserMsg, mode, matches, isArabic);
                break;
        }

        var tag = string.IsNullOrWhiteSpace(upstreamReason)
            ? "L4:learncs-cognitive-brain"
            : "L4:learncs-cognitive-brain (failover)";

        return new CognitiveSynthesisResult(
            Content: sb.ToString().Trim(),
            ModelUsed: tag,
            Intent: intent,
            Sources: sources,
            FollowUps: followUps
        );
    }

    private static void RenderCodeAnalysisReply(
        StringBuilder sb,
        CodeAnalysisReport report,
        IReadOnlyList<CurriculumKnowledgeMatch> matches,
        bool isArabic)
    {
        if (isArabic)
        {
            sb.AppendLine($"### تحليل الكود والتعقيد (`{report.DetectedLanguage.ToUpperInvariant()}`)");
            sb.AppendLine($"- **التعقيد الزمني التقديري:** `{report.EstimatedTimeComplexity}`");
            sb.AppendLine($"- **التعقيد المكاني التقديري:** `{report.EstimatedSpaceComplexity}`");
            sb.AppendLine($"- **عمق الحلقات المتداخلة:** `{report.LoopDepth}` | **استدعاء ذاتي (Recursion):** `{(report.HasRecursion ? "نعم" : "لا")}`");
            sb.AppendLine();

            if (report.Findings.Count > 0)
            {
                sb.AppendLine("**ملاحظات وتشخيصات الفاحص الذكي:**");
                foreach (var f in report.Findings)
                {
                    var badge = f.Severity == "critical" ? "CRITICAL" : f.Severity == "warning" ? "WARNING" : "TIP";
                    sb.AppendLine($"- **[{badge}] {f.TitleAr}:** {f.DetailAr}");
                }
            }
            else
            {
                sb.AppendLine("**الفحص الثابت المبدئي:** لم تظهر أخطاء هيكلية ظاهرة في الحلقات أو شروط التوقف؛ ركّز الآن على اختبار الحالات الحدية (`N=0`, `N=1`, القيم السالبة والتكرار).");
            }

            if (matches.Count > 0)
            {
                var u = matches[0];
                sb.AppendLine();
                sb.AppendLine($"**الدرس المرتبط لتحسين الحل:** [{u.UnitTitleAr}](/roadmap/unit/{u.UnitId})");
                if (!string.IsNullOrWhiteSpace(u.PitfallAr)) sb.AppendLine($"> {u.PitfallAr}");
            }
        }
        else
        {
            sb.AppendLine($"### Static Code & Complexity Analysis (`{report.DetectedLanguage.ToUpperInvariant()}`)");
            sb.AppendLine($"- **Estimated Time Complexity:** `{report.EstimatedTimeComplexity}`");
            sb.AppendLine($"- **Estimated Space Complexity:** `{report.EstimatedSpaceComplexity}`");
            sb.AppendLine($"- **Nested Loop Depth:** `{report.LoopDepth}` | **Recursion Detected:** `{report.HasRecursion}`");
            sb.AppendLine();

            if (report.Findings.Count > 0)
            {
                sb.AppendLine("**Diagnostic Findings:**");
                foreach (var f in report.Findings)
                {
                    var badge = f.Severity.ToUpperInvariant();
                    sb.AppendLine($"- **[{badge}] {f.TitleEn}:** {f.DetailEn}");
                }
            }
            else
            {
                sb.AppendLine("**Static Check:** No obvious syntactic loop/boundary traps detected; verify behavior systematically with edge inputs (`empty`, `N = 1`, duplicates, and max constraint stress tests).");
            }

            if (matches.Count > 0)
            {
                var u = matches[0];
                sb.AppendLine();
                sb.AppendLine($"**Recommended Unit for Optimization:** [{u.UnitTitleEn}](/roadmap/unit/{u.UnitId})");
                if (!string.IsNullOrWhiteSpace(u.PitfallEn)) sb.AppendLine($"> {u.PitfallEn}");
            }
        }
    }

    private static void RenderComparisonReply(
        StringBuilder sb,
        string termA,
        string termB,
        IReadOnlyList<CurriculumKnowledgeMatch> matchesA,
        IReadOnlyList<CurriculumKnowledgeMatch> matchesB,
        bool isArabic)
    {
        var a = matchesA.FirstOrDefault();
        var b = matchesB.FirstOrDefault();

        if (isArabic)
        {
            sb.AppendLine($"### مقارنة تحليلية: **{termA}** مقابل **{termB}**");
            sb.AppendLine();
            sb.AppendLine($"| المعيار | {termA} | {termB} |");
            sb.AppendLine("| :--- | :--- | :--- |");
            sb.AppendLine($"| **الوحدة المنهجية** | {(a != null ? $"[{a.UnitTitleAr}](/roadmap/unit/{a.UnitId})" : termA)} | {(b != null ? $"[{b.UnitTitleAr}](/roadmap/unit/{b.UnitId})" : termB)} |");
            sb.AppendLine($"| **الفكرة الجوهرية** | {(a != null ? FirstSentence(a.ExcerptAr) : "راجع الخصائص الأساسية")} | {(b != null ? FirstSentence(b.ExcerptAr) : "راجع الخصائص الأساسية")} |");
            sb.AppendLine($"| **أبرز محظور/عيب** | {(a?.PitfallAr != null ? FirstSentence(a.PitfallAr) : "الانتباه للقيود والحدود")} | {(b?.PitfallAr != null ? FirstSentence(b.PitfallAr) : "الانتباه للقيود والحدود")} |");
            sb.AppendLine();
            if (a != null) sb.AppendLine($"- **تفصيل {termA}:** {a.ExcerptAr}");
            if (b != null) sb.AppendLine($"- **تفصيل {termB}:** {b.ExcerptAr}");
        }
        else
        {
            sb.AppendLine($"### Architectural & Algorithmic Comparison: **{termA}** vs **{termB}**");
            sb.AppendLine();
            sb.AppendLine($"| Dimension | {termA} | {termB} |");
            sb.AppendLine("| :--- | :--- | :--- |");
            sb.AppendLine($"| **Curriculum Unit** | {(a != null ? $"[{a.UnitTitleEn}](/roadmap/unit/{a.UnitId})" : termA)} | {(b != null ? $"[{b.UnitTitleEn}](/roadmap/unit/{b.UnitId})" : termB)} |");
            sb.AppendLine($"| **Core Strength** | {(a != null ? FirstSentence(a.ExcerptEn) : "Core invariant")} | {(b != null ? FirstSentence(b.ExcerptEn) : "Core invariant")} |");
            sb.AppendLine($"| **Classic Pitfall** | {(a?.PitfallEn != null ? FirstSentence(a.PitfallEn) : "Watch constraints")} | {(b?.PitfallEn != null ? FirstSentence(b.PitfallEn) : "Watch constraints")} |");
            sb.AppendLine();
            if (a != null) sb.AppendLine($"- **{termA} Breakdown:** {a.ExcerptEn}");
            if (b != null) sb.AppendLine($"- **{termB} Breakdown:** {b.ExcerptEn}");
        }
    }

    private static void RenderPracticeQuestionReply(
        StringBuilder sb,
        QuestionKnowledgeMatch? q,
        CurriculumKnowledgeMatch? topUnit,
        bool isArabic)
    {
        if (q == null)
        {
            RenderDeepConceptReply(sb, "Practice challenge", "Quiz", topUnit != null ? [topUnit] : [], isArabic);
            return;
        }

        if (isArabic)
        {
            sb.AppendLine($"### تحدي تفاعلي من بنك الأسئلة (`{q.Difficulty}` - {q.Topic})");
            sb.AppendLine();
            sb.AppendLine(q.QuestionAr);
            if (!string.IsNullOrWhiteSpace(q.CodeSnippet))
            {
                sb.AppendLine();
                sb.AppendLine($"```{q.CodeLanguage ?? "text"}\n{q.CodeSnippet}\n```");
            }
            sb.AppendLine();
            foreach (var opt in q.Options)
            {
                sb.AppendLine($"- **{opt.OptionKey})** {opt.TextAr}");
            }
            sb.AppendLine();
            sb.AppendLine("اكتب اختيارك والسبب في سطر واحد وسأناقشك فيه! (الإجابة النموذجية للمراجعة الذاتية: **" + q.CorrectKey + "**)");
            if (!string.IsNullOrWhiteSpace(q.ExplanationAr))
            {
                sb.AppendLine($"> **التفسير العلمي:** {q.ExplanationAr}");
            }
            if (!string.IsNullOrWhiteSpace(q.MatchedUnitId))
            {
                sb.AppendLine($"\nراجع الدرس المرتبط من هنا: [{q.Topic}](/roadmap/unit/{q.MatchedUnitId})");
            }
        }
        else
        {
            sb.AppendLine($"### Interactive QBank Challenge (`{q.Difficulty}` - {q.Topic})");
            sb.AppendLine();
            sb.AppendLine(q.QuestionEn);
            if (!string.IsNullOrWhiteSpace(q.CodeSnippet))
            {
                sb.AppendLine();
                sb.AppendLine($"```{q.CodeLanguage ?? "text"}\n{q.CodeSnippet}\n```");
            }
            sb.AppendLine();
            foreach (var opt in q.Options)
            {
                sb.AppendLine($"- **{opt.OptionKey})** {opt.TextEn}");
            }
            sb.AppendLine();
            sb.AppendLine($"Reply with your answer choice (`A/B/C/D`) + reasoning! (Self-check Answer Key: **{q.CorrectKey}**)");
            if (!string.IsNullOrWhiteSpace(q.ExplanationEn))
            {
                sb.AppendLine($"> **Reasoning:** {q.ExplanationEn}");
            }
            if (!string.IsNullOrWhiteSpace(q.MatchedUnitId))
            {
                sb.AppendLine($"\nStudy related unit: [{q.Topic}](/roadmap/unit/{q.MatchedUnitId})");
            }
        }
    }

    private static void RenderProjectGuidanceReply(
        StringBuilder sb,
        IReadOnlyList<ProjectKnowledgeMatch> projects,
        CurriculumKnowledgeMatch? topUnit,
        bool isArabic)
    {
        if (isArabic)
        {
            sb.AppendLine("### تطبيق عملي ومشاريع مقترحة لبناء الـ Portfolio");
            if (projects.Count > 0)
            {
                foreach (var p in projects)
                {
                    sb.AppendLine($"- **[{p.Title}](/projects)** (`{p.Difficulty}` - {p.EstimatedHours} ساعة): {p.Description}");
                }
            }
            if (topUnit != null)
            {
                sb.AppendLine();
                sb.AppendLine($"**الأساس النظري قبل البدء:** [{topUnit.UnitTitleAr}](/roadmap/unit/{topUnit.UnitId})");
            }
            sb.AppendLine();
            sb.AppendLine("**خطوات التسليم الاحترافية:**");
            sb.AppendLine("1. ابدأ بنواة شغالة بسيطة (`MVP`) مع اختبارات وحدة للحالات الحدية.");
            sb.AppendLine("2. أضف ملف `README.md` يشرح القرارات المعمارية والتعقيد الزمني والمكاني.");
            sb.AppendLine("3. ارفع رابط المستودع في [مركز المشاريع](/projects) للتقييم التلقائي.");
        }
        else
        {
            sb.AppendLine("### Practical Portfolio Projects Matched to Your Topic");
            if (projects.Count > 0)
            {
                foreach (var p in projects)
                {
                    sb.AppendLine($"- **[{p.Title}](/projects)** (`{p.Difficulty}`, {p.EstimatedHours}h): {p.Description}");
                }
            }
            if (topUnit != null)
            {
                sb.AppendLine();
                sb.AppendLine($"**Core Theory Prerequisite:** [{topUnit.UnitTitleEn}](/roadmap/unit/{topUnit.UnitId})");
            }
            sb.AppendLine();
            sb.AppendLine("**Execution Blueprint:**");
            sb.AppendLine("1. Build a clean working core first with automated unit tests covering boundary inputs.");
            sb.AppendLine("2. Document architectural tradeoffs and latency/memory complexity in `README.md`.");
            sb.AppendLine("3. Submit your GitHub repository in the [Projects Hub](/projects) for verification.");
        }
    }

    private static void RenderStudyCoachReply(
        StringBuilder sb,
        LearnerDigitalTwinDto twin,
        CurriculumKnowledgeMatch? topUnit,
        bool isArabic)
    {
        if (isArabic)
        {
            sb.AppendLine($"### خطة المذاكرة المخصصة لك يا {twin.DisplayName}");
            sb.AppendLine($"- **الوحدات المنجزة:** `{twin.CompletedUnitsCount} / {twin.TotalPublishedUnits}` | **سلسلة التعلم الحالية:** `{twin.CurrentStreakDays} أيام`");

            if (twin.WeakUnits.Count > 0)
            {
                sb.AppendLine();
                sb.AppendLine("**وحدات تحتاج تثبيت ومراجعة حالياً:**");
                foreach (var w in twin.WeakUnits)
                {
                    sb.AppendLine($"- [{w.TitleAr}](/roadmap/unit/{w.UnitId}) (مستوى الإتقان الحالي: `{w.MasteryScore:0}%`)");
                }
            }

            if (twin.RecommendedNextUnit != null)
            {
                sb.AppendLine();
                sb.AppendLine($"**الخطوة المثالية الآن:** افتح وحدة [{twin.RecommendedNextUnit.TitleAr}](/roadmap/unit/{twin.RecommendedNextUnit.UnitId}) وأنهِ اختبار السيشن والمختبر التفاعلي، وخصص 10 دقائق في [المراجعة اليومية](/revision) لتثبيت المعلومات.");
            }
            else if (topUnit != null)
            {
                sb.AppendLine($"\n**وحدة مقترحة:** [{topUnit.UnitTitleAr}](/roadmap/unit/{topUnit.UnitId})");
            }
        }
        else
        {
            sb.AppendLine($"### Personalized Study Plan for {twin.DisplayName}");
            sb.AppendLine($"- **Units Completed:** `{twin.CompletedUnitsCount} / {twin.TotalPublishedUnits}` | **Active Streak:** `{twin.CurrentStreakDays} days`");

            if (twin.WeakUnits.Count > 0)
            {
                sb.AppendLine();
                sb.AppendLine("**Priority Areas Needing Reinforcement:**");
                foreach (var w in twin.WeakUnits)
                {
                    sb.AppendLine($"- [{w.TitleEn}](/roadmap/unit/{w.UnitId}) (Current Mastery: `{w.MasteryScore:0}%`)");
                }
            }

            if (twin.RecommendedNextUnit != null)
            {
                sb.AppendLine();
                sb.AppendLine($"**Recommended Next Move:** Continue with [{twin.RecommendedNextUnit.TitleEn}](/roadmap/unit/{twin.RecommendedNextUnit.UnitId}), run the interactive visualizer lab, and clear today's [Daily Revision](/revision) queue.");
            }
            else if (topUnit != null)
            {
                sb.AppendLine($"\n**Suggested Unit:** [{topUnit.UnitTitleEn}](/roadmap/unit/{topUnit.UnitId})");
            }
        }
    }

    private static void RenderSocraticHintReply(
        StringBuilder sb,
        string userMsg,
        IReadOnlyList<CurriculumKnowledgeMatch> matches,
        CodeAnalysisReport? codeReport,
        bool isArabic)
    {
        var top = matches.FirstOrDefault();
        if (isArabic)
        {
            sb.AppendLine("### تلميح سقراطي موجه (دون حرق الحل الكامل)");
            if (top != null)
            {
                sb.AppendLine($"**سياق الدرس:** [{top.UnitTitleAr}](/roadmap/unit/{top.UnitId})");
            }
            sb.AppendLine();
            sb.AppendLine("1. **حدد الثابت الرياضي (Invariant):** ما الشرط الذي يجب أن يظل صحيحاً بعد كل خطوة أو دورة؟");
            if (codeReport?.Findings.Count > 0)
            {
                sb.AppendLine($"2. **أقرب خيط في كودك الآن:** راجع نقطة `{codeReport.Findings[0].TitleAr}` ({codeReport.Findings[0].DetailAr}).");
            }
            else if (!string.IsNullOrWhiteSpace(top?.PitfallAr))
            {
                sb.AppendLine($"2. **احذر هذه المصيدة الشائعة:** {FirstSentence(top.PitfallAr)}");
            }
            sb.AppendLine($"3. **جرب التتبع اليدوي:** اختبر منطقك على مدخل من 3 عناصر على ورقة واكتب لي ماذا تتوقع أن يحدث حول سؤالك: *\"{FirstSentence(userMsg)}\"*");
        }
        else
        {
            sb.AppendLine("### Progressive Socratic Hint (No Spoilers)");
            if (top != null)
            {
                sb.AppendLine($"**Unit Anchor:** [{top.UnitTitleEn}](/roadmap/unit/{top.UnitId})");
            }
            sb.AppendLine();
            sb.AppendLine("1. **Pin Down Your Loop/State Invariant:** What exact property MUST stay true before and after every step?");
            if (codeReport?.Findings.Count > 0)
            {
                sb.AppendLine($"2. **Closest Clue in Your Code:** Inspect `{codeReport.Findings[0].TitleEn}` - {codeReport.Findings[0].DetailEn}");
            }
            else if (!string.IsNullOrWhiteSpace(top?.PitfallEn))
            {
                sb.AppendLine($"2. **Avoid This Classic Trap:** {FirstSentence(top.PitfallEn)}");
            }
            sb.AppendLine($"3. **Small Dry Run:** Trace your idea manually on a 3-element boundary case and share your reasoning on *\"{FirstSentence(userMsg)}\"*!");
        }
    }

    private static void RenderDeepConceptReply(
        StringBuilder sb,
        string userMsg,
        string mode,
        IReadOnlyList<CurriculumKnowledgeMatch> matches,
        bool isArabic)
    {
        if (matches.Count == 0)
        {
            if (isArabic)
            {
                sb.AppendLine("### محرك LearnCS المعرفي (الطبقة الرابعة)");
                sb.AppendLine($"لتحليل سؤالك **\"{userMsg}\"** بدقة هندسية:");
                sb.AppendLine("1. **تحديد القيود:** وضح المدخلات وحدود الحجم (هل نتحدث عن مصفوفة، شجرة، قاعدة بيانات، أم شبكة؟).");
                sb.AppendLine("2. **موازنة الأداء:** قارن بين التعقيد الزمني والمكاني وحالات الحافة قبل التطبيق.");
                sb.AppendLine("3. **اختر موضوعاً من [خريطة التعلم](/roadmap)** أو الصق أي كود مباشرة وسأحلل تعقيده وأخطاءه خطوة بخطوة.");
            }
            else
            {
                sb.AppendLine("### LearnCS Curriculum Cognitive Engine (Layer 4)");
                sb.AppendLine($"To analyze **\"{userMsg}\"** rigorously:");
                sb.AppendLine("1. **Scope Constraints:** Clarify data size bounds, invariants, and target access patterns.");
                sb.AppendLine("2. **Evaluate Tradeoffs:** Compare latency/time complexity vs memory/throughput costs.");
                sb.AppendLine("3. **Explore [Learning Roadmap](/roadmap)** or paste code here anytime for static complexity & bug diagnostics.");
            }
            return;
        }

        var top = matches[0];
        if (isArabic)
        {
            sb.AppendLine($"### شرح معمّق: [{top.UnitTitleAr}](/roadmap/unit/{top.UnitId})");
            if (!string.IsNullOrWhiteSpace(top.SessionTitleAr))
            {
                sb.AppendLine($"**الجلسة المنهجية:** `{top.SessionTitleAr}` | **المستوى:** `{top.Difficulty}`");
            }
            sb.AppendLine();
            sb.AppendLine(top.ExcerptAr);

            if (!string.IsNullOrWhiteSpace(top.CodeSnippet) &&
                (mode.Equals("Explain", StringComparison.OrdinalIgnoreCase) || mode.Equals("Study", StringComparison.OrdinalIgnoreCase)))
            {
                var lang = string.IsNullOrWhiteSpace(top.CodeLanguage) ? "text" : top.CodeLanguage;
                var code = top.CodeSnippet.Length > 600 ? top.CodeSnippet[..600] + "\n// ..." : top.CodeSnippet;
                sb.AppendLine();
                sb.AppendLine($"```{lang}\n{code}\n```");
            }

            if (!string.IsNullOrWhiteSpace(top.PitfallAr))
            {
                sb.AppendLine();
                sb.AppendLine($"**أشهر الأخطاء لتتجنبها:**\n{top.PitfallAr}");
            }

            if (!string.IsNullOrWhiteSpace(top.SummaryAr) && mode.Equals("Revision", StringComparison.OrdinalIgnoreCase))
            {
                sb.AppendLine();
                sb.AppendLine($"**خلاصة المراجعة السريعة:**\n{top.SummaryAr}");
            }

            if (matches.Count > 1)
            {
                sb.AppendLine();
                sb.AppendLine($"**موضوعات ذات صلة:** [{matches[1].UnitTitleAr}](/roadmap/unit/{matches[1].UnitId})");
            }
        }
        else
        {
            sb.AppendLine($"### Deep Concept Guide: [{top.UnitTitleEn}](/roadmap/unit/{top.UnitId})");
            if (!string.IsNullOrWhiteSpace(top.SessionTitleEn))
            {
                sb.AppendLine($"**Session:** `{top.SessionTitleEn}` | **Difficulty:** `{top.Difficulty}`");
            }
            sb.AppendLine();
            sb.AppendLine(top.ExcerptEn);

            if (!string.IsNullOrWhiteSpace(top.CodeSnippet) &&
                (mode.Equals("Explain", StringComparison.OrdinalIgnoreCase) || mode.Equals("Study", StringComparison.OrdinalIgnoreCase)))
            {
                var lang = string.IsNullOrWhiteSpace(top.CodeLanguage) ? "text" : top.CodeLanguage;
                var code = top.CodeSnippet.Length > 600 ? top.CodeSnippet[..600] + "\n// ..." : top.CodeSnippet;
                sb.AppendLine();
                sb.AppendLine($"```{lang}\n{code}\n```");
            }

            if (!string.IsNullOrWhiteSpace(top.PitfallEn))
            {
                sb.AppendLine();
                sb.AppendLine($"**Common Pitfalls to Watch:**\n{top.PitfallEn}");
            }

            if (!string.IsNullOrWhiteSpace(top.SummaryEn) && mode.Equals("Revision", StringComparison.OrdinalIgnoreCase))
            {
                sb.AppendLine();
                sb.AppendLine($"**Active Revision Recap:**\n{top.SummaryEn}");
            }

            if (matches.Count > 1)
            {
                sb.AppendLine();
                sb.AppendLine($"**Related Next Unit:** [{matches[1].UnitTitleEn}](/roadmap/unit/{matches[1].UnitId})");
            }
        }
    }

    private static string FirstSentence(string text)
    {
        if (string.IsNullOrWhiteSpace(text)) return string.Empty;
        var clean = text.Replace('\n', ' ').Trim();
        var dot = clean.IndexOfAny(['.', '!', '؟', '\n']);
        if (dot > 15 && dot < 140) return clean[..(dot + 1)];
        return clean.Length <= 130 ? clean : clean[..127] + "...";
    }

    private static bool IsArabic(string text) => text.Any(ch => ch >= '\u0600' && ch <= '\u06FF');
}
