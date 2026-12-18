using System.Text.RegularExpressions;
using LearnCS.Application.Contracts.AI;

namespace LearnCS.Infrastructure.AI;

/// <summary>
/// Deterministic pedagogical intent classifier + multi-language static code complexity & bug analyzer.
/// </summary>
internal sealed class CodeIntelligenceAnalyzer : ICodeIntelligenceService
{
    private static readonly Regex FencedCodeRegex = new(@"```([a-zA-Z0-9+#_-]*)\s*\r?\n([\s\S]*?)```", RegexOptions.Compiled);
    private static readonly Regex ComparisonEnRegex = new(
        @"(?:difference\s+between|compare|contrast)\s+(.+?)\s+(?:and|with|to|versus|vs\.?)\s+(.+?)(?:[?.!]|$)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);
    private static readonly Regex InlineVsRegex = new(
        @"([a-zA-Z0-9\u0600-\u06FF_+\-#./\s]{2,45})\s+(?:vs\.?|versus|مقابل|أم|ضد)\s+([a-zA-Z0-9\u0600-\u06FF_+\-#./\s]{2,45})(?:[?.!]|$)",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);
    private static readonly Regex ComparisonArRegex = new(
        @"(?:الفرق\s+بين|قارن\s+بين|مقارنة\s+بين|ما\s+الفرق\s+بين)\s+([^\?\.\!\n]+?)\s+(?:و|مع|أم)\s+([^\?\.\!\n]+)",
        RegexOptions.Compiled);

    public AiIntentType ClassifyIntent(
        string userMessage,
        string mentorMode,
        out CodeAnalysisReport codeReport,
        out (string TermA, string TermB)? comparisonPair)
    {
        comparisonPair = null;
        codeReport = AnalyzeCode(userMessage);

        var msg = (userMessage ?? string.Empty).Trim();
        var lower = msg.ToLowerInvariant();

        if (codeReport.HasCode ||
            ContainsAny(lower, "time complexity", "space complexity", "big o", "big-o", "tle", "time limit exceeded",
                "segmentation fault", "stack overflow", "nullreference", "syntax error", "debug", "fix my code",
                "صحح الكود", "حلل الكود", "التعقيد الزمني", "خطأ في الكود", "ليه الكود", "كودي"))
        {
            return AiIntentType.CodeDebugAndComplexity;
        }

        if (TryExtractComparisonPair(msg, out var pair))
        {
            comparisonPair = pair;
            return AiIntentType.Comparison;
        }

        if (string.Equals(mentorMode, "Hint", StringComparison.OrdinalIgnoreCase) ||
            ContainsAny(lower, "hint", "clue", "nudge", "without spoiler", "تلميح", "بدون حرق", "ساعدني افكر"))
        {
            return AiIntentType.SocraticHint;
        }

        if (string.Equals(mentorMode, "Quiz", StringComparison.OrdinalIgnoreCase) ||
            ContainsAny(lower, "quiz me", "test me", "practice question", "mock question", "mcq", "اختبرني", "سؤال تدريبي", "تمرين", "امتحان", "كويز"))
        {
            return AiIntentType.PracticeAndQuiz;
        }

        if (ContainsAny(lower, "project", "portfolio", "build something", "capstone", "real app", "مشروع", "مشاريع", "بورتفوليو", "تطبيق عملي"))
        {
            return AiIntentType.ProjectGuidance;
        }

        if (string.Equals(mentorMode, "CareerMentor", StringComparison.OrdinalIgnoreCase) ||
            ContainsAny(lower, "my weakness", "weakness", "my progress", "what should i study", "next unit", "roadmap for me", "recommend next",
                "مستواي", "مستوايا", "نقاط ضعفي", "اذاكر ايه", "ابدا منين", "أذاكر إيه", "خطتي", "تقدمي"))
        {
            return AiIntentType.StudyProgressCoach;
        }

        return AiIntentType.ConceptExplanation;
    }

    public CodeAnalysisReport AnalyzeCode(string input)
    {
        if (string.IsNullOrWhiteSpace(input))
        {
            return new CodeAnalysisReport(false, "unknown", "N/A", "N/A", 0, false, Array.Empty<CodeFinding>());
        }

        var fence = FencedCodeRegex.Match(input);
        var explicitLang = fence.Success ? fence.Groups[1].Value.Trim().ToLowerInvariant() : string.Empty;
        var code = fence.Success ? fence.Groups[2].Value : input;

        var looksLikeCode = fence.Success || LooksLikeInlineCode(code);
        if (!looksLikeCode)
        {
            return new CodeAnalysisReport(false, "unknown", "N/A", "N/A", 0, false, Array.Empty<CodeFinding>());
        }

        var lang = DetectLanguage(explicitLang, code);
        var lines = code.Split('\n');
        var (loopDepth, hasLogarithmicLoop, hasLinearSort) = EstimateLoopAndComplexity(code, lines, lang);
        var hasRecursion = DetectRecursion(code, lang);
        var findings = new List<CodeFinding>();
        string? suggestedUnitId = null;

        // 1. Midpoint Integer Overflow check in Binary Search
        if (Regex.IsMatch(code, @"\(\s*\w+\s*\+\s*\w+\s*\)\s*(?:/|>>)\s*2") &&
            ContainsAny(code.ToLowerInvariant(), "mid", "lo", "low", "left", "right", "high"))
        {
            suggestedUnitId ??= "unit-binary-search-foundations";
            findings.Add(new CodeFinding(
                "warning",
                "Potential Midpoint Integer Overflow",
                "احتمال تجاوز سعة العدد الصحيح في حساب المنتصف",
                "In C++/Java/C#, `(low + high) / 2` can overflow signed 32-bit `int` when arrays grow large. Prefer `low + (high - low) / 2`.",
                "في لغات مثل C++/Java قد يسبب جمع `low + high` تجاوزاً للحد الأقصى لـ `int`؛ الأفضل كتابة `low + (high - low) / 2`."
            ));
        }

        // 2. C++ endl flushing inside loops (classic CP TLE!)
        if ((lang == "cpp" || code.Contains("cout")) && loopDepth >= 1 && code.Contains("endl", StringComparison.Ordinal))
        {
            suggestedUnitId ??= "unit-cp-introduction";
            findings.Add(new CodeFinding(
                "warning",
                "Slow Stream Flush via `endl` Inside Loop",
                "استخدام `endl` داخل الحلقة يبطئ الإخراج جداً",
                "`std::endl` triggers an OS flush syscall on every iteration and often causes TLE at 10^5 outputs. Replace with `'\\n'` + `ios::sync_with_stdio(false)`.",
                "استخدام `endl` يفرّغ مخزن الإخراج في كل دورة مما قد يسبب انتهاء المهلة (TLE)؛ استبدله بـ `'\\n'`."
            ));
        }

        // 3. Unsigned size() subtraction underflow in C++
        if (Regex.IsMatch(code, @"\.\s*size\s*\(\s*\)\s*-\s*1"))
        {
            suggestedUnitId ??= "unit-cp-introduction";
            findings.Add(new CodeFinding(
                "critical",
                "Unsigned `.size() - 1` Underflow Risk",
                "خطر الالتفاف العكسي مع `.size() - 1`",
                "When `.size()` returns unsigned `size_t` equal to `0`, `0 - 1` wraps around to `18446744073709551615`, turning loops into out-of-bounds segfaults! Write `i + 1 < (int)v.size()`.",
                "عندما تكون المصفوفة فارغة (`0`) يصبح ناتج طرح `1` من النوع غير الموقع رقماً هائلاً ويسبب انهيار الذاكرة؛ اكتب `i + 1 < (int)v.size()`."
            ));
        }

        // 4. Off-by-one `<= .length` / `.size()` loop bounds
        if (Regex.IsMatch(code, @"<=\s*\w+\.(?:length|Length|size\(\)|Count)\b"))
        {
            suggestedUnitId ??= "unit-arrays-foundations";
            findings.Add(new CodeFinding(
                "critical",
                "Off-by-One Loop Bound (`<= length`)",
                "تجاوز حد المصفوفة بمقارنة `<= length`",
                "Zero-indexed arrays span indices `0 .. length - 1`. Using `<= length` reads past the end of the array (`IndexOutOfRange` / `undefined`).",
                "المصفوفات تبدأ من الفهرس `0` وتنتهي عند `length - 1`؛ المقارنة بـ `<=` تتجاوز آخر عنصر."
            ));
        }

        // 5. Hidden O(N^2) JS/Python operations inside loops
        if (loopDepth >= 1 && Regex.IsMatch(code, @"\.(?:shift|unshift|splice)\s*\("))
        {
            suggestedUnitId ??= "unit-loops-foundations";
            findings.Add(new CodeFinding(
                "warning",
                "Hidden O(N) Array Re-Indexing Inside Loop -> O(N^2)",
                "عملية مكلفة `O(N)` مخفية داخل الحلقة ترفع التعقيد إلى `O(N^2)`",
                "`arr.shift()` / `unshift()` shifts every element in memory. Repeated inside an `O(N)` loop, total complexity silently becomes `O(N^2)`. Use head/tail pointer indices or a deque.",
                "إزالة أول عنصر أو الإدخال بالبداية ينقل عناصر المصفوفة كلها؛ تكراره داخل حلقة يرفع التعقيد لـ `O(N^2)`."
            ));
        }

        // 6. Floating point exact equality trap
        if (Regex.IsMatch(code, @"(?:===|==)\s*0\.[0-9]+"))
        {
            suggestedUnitId ??= "unit-variables-foundations";
            findings.Add(new CodeFinding(
                "warning",
                "Floating-Point Exact Equality (`== 0.x`)",
                "مقارنة الأعداد العشرية بـ `==` مباشرة",
                "IEEE-754 binary floats accumulate small rounding drift (e.g., `0.1 + 0.2 !== 0.3`). Compare `Math.abs(a - b) < 1e-9` or use integer cents for money.",
                "الأعداد العائمة تخضع لأخطاء تقريب ثنائية مثل `0.1 + 0.2`؛ قارن بهامش `EPS` أو استخدم الأعداد الصحيحة للمبالغ المالية."
            ));
        }

        // 7. SQL Hazards
        if (lang == "sql")
        {
            suggestedUnitId ??= "unit-sql-fundamentals";
            if (Regex.IsMatch(code, @"\bSELECT\s+\*", RegexOptions.IgnoreCase))
            {
                findings.Add(new CodeFinding(
                    "info",
                    "Avoid `SELECT *` in Production Queries",
                    "تجنب `SELECT *` في استعلامات الإنتاج",
                    "Selecting explicit columns avoids pulling oversized columns over the wire and allows Index-Only Covering Scans.",
                    "تحديد الأعمدة المطلوبة فقط يقلل نقل البيانات ويسمح للمفهرس بتغطية الاستعلام (`Covering Index`)."
                ));
            }
            if (Regex.IsMatch(code, @"\b(UPDATE|DELETE)\b", RegexOptions.IgnoreCase) &&
                !Regex.IsMatch(code, @"\bWHERE\b", RegexOptions.IgnoreCase))
            {
                findings.Add(new CodeFinding(
                    "critical",
                    "`UPDATE/DELETE` Missing `WHERE` Clause",
                    "أمر `UPDATE` أو `DELETE` بدون شرط `WHERE`!",
                    "Executing `UPDATE` or `DELETE` without `WHERE` mutates or wipes every single row in the table!",
                    "تنفيذ التعديل أو الحذف بدون `WHERE` سيعدل أو يمسح جميع صفوف الجدول بالكامل!"
                ));
            }
        }

        // 8. Recursion safety check
        if (hasRecursion && !Regex.IsMatch(code, @"\bif\s*\(|\bif\b.*:", RegexOptions.Singleline))
        {
            suggestedUnitId ??= "unit-recursion-foundations";
            findings.Add(new CodeFinding(
                "critical",
                "Recursive Function Possibly Missing Base Case",
                "دالة تكرارية قد تفتقر إلى شرط التوقف (Base Case)",
                "No branching `if` guard was detected before self-recursion, risking unbounded stack frames (`StackOverflowError`).",
                "لم يظهر شرط توقف واضح (`if`) قبل الاستدعاء الذاتي مما قد يسبب استنفاد المكدس."
            ));
        }

        // 9. Loop Depth warning for large constraints
        if (loopDepth >= 2)
        {
            suggestedUnitId ??= "unit-complexity-foundations";
            findings.Add(new CodeFinding(
                "info",
                $"Nested Loop Depth Detected ({loopDepth} levels)",
                $"رصد تداخل حلقات بعمق {loopDepth} مستويات",
                $"Nesting {loopDepth} full scans gives ~O(N^{loopDepth}), which exceeds 1s time limits when N >= 10,000. Consider hash maps, prefix sums, or sliding windows.",
                $"الحلقات المتداخلة تعطي غالباً تعقيداً بمرتبة O(N^{loopDepth})؛ إذا كان N كبيراً ففكر في HashMap أو Sliding Window أو Two Pointers."
            ));
        }

        var estTime = EstimateTimeComplexityString(loopDepth, hasLogarithmicLoop, hasLinearSort, hasRecursion, lang);
        var estSpace = hasRecursion ? "O(H) call stack" : Regex.IsMatch(code, @"\b(new\s+\w+\[|vector<|list\(|dict\(|Map\(|Set\()", RegexOptions.IgnoreCase) ? "O(N)" : "O(1) auxiliary";

        return new CodeAnalysisReport(
            HasCode: true,
            DetectedLanguage: lang,
            EstimatedTimeComplexity: estTime,
            EstimatedSpaceComplexity: estSpace,
            LoopDepth: loopDepth,
            HasRecursion: hasRecursion,
            Findings: findings,
            SuggestedUnitId: suggestedUnitId
        );
    }

    private static bool TryExtractComparisonPair(string msg, out (string TermA, string TermB) pair)
    {
        var mEn = ComparisonEnRegex.Match(msg);
        if (mEn.Success)
        {
            pair = (CleanCompTerm(mEn.Groups[1].Value), CleanCompTerm(mEn.Groups[2].Value));
            if (pair.TermA.Length >= 2 && pair.TermB.Length >= 2) return true;
        }

        var mAr = ComparisonArRegex.Match(msg);
        if (mAr.Success)
        {
            pair = (CleanCompTerm(mAr.Groups[1].Value), CleanCompTerm(mAr.Groups[2].Value));
            if (pair.TermA.Length >= 2 && pair.TermB.Length >= 2) return true;
        }

        var mVs = InlineVsRegex.Match(msg);
        if (mVs.Success)
        {
            pair = (CleanCompTerm(mVs.Groups[1].Value), CleanCompTerm(mVs.Groups[2].Value));
            if (pair.TermA.Length >= 2 && pair.TermB.Length >= 2) return true;
        }

        pair = default;
        return false;
    }

    private static string CleanCompTerm(string raw)
    {
        var trimmed = Regex.Replace(raw.Trim(), @"^(compare|between|about|explain|قارن|الفرق|بين|ما|هو)\s+", "", RegexOptions.IgnoreCase);
        return trimmed.Trim(' ', '.', ',', '?', '!', '،', '؟', '"', '\'');
    }

    private static bool LooksLikeInlineCode(string text)
    {
        var signals = 0;
        if (text.Contains(';') && (text.Contains('{') || text.Contains('('))) signals++;
        if (Regex.IsMatch(text, @"\b(for|while)\s*\(", RegexOptions.IgnoreCase)) signals++;
        if (Regex.IsMatch(text, @"\b(def\s+\w+\s*\(|function\s+\w+\s*\(|class\s+\w+|#include\s*<)", RegexOptions.IgnoreCase)) signals++;
        if (Regex.IsMatch(text, @"\bSELECT\b.+\bFROM\b|\bUPDATE\b.+\bSET\b|\bDELETE\s+FROM\b", RegexOptions.IgnoreCase | RegexOptions.Singleline)) signals++;
        if (Regex.IsMatch(text, @"\b(int\s+main\s*\(|vector<|console\.log|std::|System\.out|Console\.WriteLine)", RegexOptions.IgnoreCase)) signals++;
        if (text.Split('\n').Length >= 3 && (text.Contains("=>") || text.Contains("return ") || text.Contains("if ("))) signals++;
        return signals >= 1;
    }

    private static string DetectLanguage(string hint, string code)
    {
        if (!string.IsNullOrWhiteSpace(hint)) return hint;
        if (Regex.IsMatch(code, @"#include\s*<|std::|cout\s*<<|vector<", RegexOptions.IgnoreCase)) return "cpp";
        if (Regex.IsMatch(code, @"\bSELECT\b.+\bFROM\b|\bCREATE\s+(?:TABLE|INDEX)\b|\bINSERT\s+INTO\b", RegexOptions.IgnoreCase | RegexOptions.Singleline)) return "sql";
        if (Regex.IsMatch(code, @"^\s*def\s+\w+|:\s*#\s*|elif\b|print\(", RegexOptions.Multiline)) return "python";
        if (Regex.IsMatch(code, @"\bconst\s+|\blet\s+|=>|console\.log|interface\s+\w+", RegexOptions.IgnoreCase)) return "typescript";
        if (Regex.IsMatch(code, @"\bpublic\s+static|\bSystem\.|\bConsole\.Write", RegexOptions.IgnoreCase)) return "csharp";
        return "code";
    }

    private static (int MaxLoopDepth, bool HasLogLoop, bool HasSort) EstimateLoopAndComplexity(string code, string[] lines, string lang)
    {
        var maxDepth = 0;
        var currentBraceDepth = 0;
        var loopBraceDepths = new Stack<int>();
        var indentLoopLevels = new Stack<int>();
        var hasLog = Regex.IsMatch(code, @"(?:\*=\s*2|\/=\s*2|>>=\s*1|\blo\s*<\s*=?\s*hi)", RegexOptions.IgnoreCase);
        var hasSort = Regex.IsMatch(code, @"\.(?:sort|OrderBy)\(|\b(?:Arrays|Collections)\.sort|\bstd::sort|\bsorted\(", RegexOptions.IgnoreCase);

        foreach (var rawLine in lines)
        {
            var line = rawLine.Trim();
            if (string.IsNullOrEmpty(line) || line.StartsWith("//") || line.StartsWith("#")) continue;

            if (lang == "python")
            {
                var indent = rawLine.Length - rawLine.TrimStart(' ', '\t').Length;
                while (indentLoopLevels.Count > 0 && indent <= indentLoopLevels.Peek())
                {
                    indentLoopLevels.Pop();
                }
                if (Regex.IsMatch(line, @"^(for|while)\b.*:\s*$"))
                {
                    indentLoopLevels.Push(indent);
                    maxDepth = Math.Max(maxDepth, indentLoopLevels.Count);
                }
            }
            else
            {
                // Scan character/token-by-token so single-line nested loops like
                // `for(...){ for(...){ ... } }` track exact brace nesting depth.
                var loopMatches = Regex.Matches(
                    line,
                    @"\b(?:for|while)\s*\(|\.(?:forEach|map|filter)\s*\(",
                    RegexOptions.IgnoreCase);
                var loopCursor = 0;

                for (int ci = 0; ci < line.Length; ci++)
                {
                    while (loopCursor < loopMatches.Count && ci == loopMatches[loopCursor].Index)
                    {
                        loopBraceDepths.Push(currentBraceDepth);
                        maxDepth = Math.Max(maxDepth, loopBraceDepths.Count);
                        loopCursor++;
                    }

                    var ch = line[ci];
                    if (ch == '{')
                    {
                        currentBraceDepth++;
                    }
                    else if (ch == '}')
                    {
                        currentBraceDepth = Math.Max(0, currentBraceDepth - 1);
                        while (loopBraceDepths.Count > 0 && currentBraceDepth <= loopBraceDepths.Peek())
                        {
                            loopBraceDepths.Pop();
                        }
                    }
                }
            }
        }

        if (maxDepth == 0 && Regex.IsMatch(code, @"\b(for|while)\b", RegexOptions.IgnoreCase))
        {
            maxDepth = 1;
        }

        return (maxDepth, hasLog, hasSort);
    }

    private static bool DetectRecursion(string code, string lang)
    {
        var matches = lang == "python"
            ? Regex.Matches(code, @"def\s+([a-zA-Z_]\w*)\s*\(")
            : Regex.Matches(code, @"(?:function\s+|void\s+|int\s+|long\s+|bool\s+|string\s+)([a-zA-Z_]\w*)\s*\(");

        foreach (Match m in matches)
        {
            var fnName = m.Groups[1].Value;
            if (fnName is "main" or "for" or "if" or "while") continue;
            var callMatches = Regex.Matches(code, $@"\b{Regex.Escape(fnName)}\s*\(");
            if (callMatches.Count >= 2) return true;
        }
        return false;
    }

    private static string EstimateTimeComplexityString(int depth, bool hasLog, bool hasSort, bool hasRecursion, string lang)
    {
        if (lang == "sql") return "Depends on Index (O(log N) indexed vs O(N) full scan)";
        if (depth >= 3) return $"O(N^{depth}) (cubic nested loops)";
        if (depth == 2) return hasLog ? "O(N^2 log N)" : "O(N^2) (quadratic nested loops)";
        if (depth == 1)
        {
            if (hasLog) return hasSort ? "O(N log N)" : "O(log N) (logarithmic convergence)";
            return hasSort ? "O(N log N)" : "O(N) (linear pass)";
        }
        if (hasRecursion) return "Depends on branching factor & memoization (O(N) to O(2^N))";
        return hasSort ? "O(N log N)" : "O(1) constant steps";
    }

    private static bool ContainsAny(string haystack, params string[] needles)
        => needles.Any(n => haystack.Contains(n, StringComparison.Ordinal));
}
