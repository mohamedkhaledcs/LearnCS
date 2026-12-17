import type { LearningSession } from "../../schema/concept";

export const SESSION3_EXTENSIONS_PART2: Record<string, LearningSession[]> = {
  "unit-linear-search-foundations": [
    {
      id: "sess-ls-simd-hybrid-tradeoffs",
      title: {
        en: "Cache Prefetching, Move-to-Front & When Linear Beats Binary",
        ar: "الجلب المسبق من الكاش، التقديم للأمام، ومتى يتفوق البحث الخطي على الثنائي"
      },
      description: {
        en: "Discover hardware reasons small contiguous linear scans crush binary search on tiny arrays, explore self-organizing Move-to-Front lists, and verify hybrid threshold cutoffs.",
        ar: "اكتشف الأسباب العتادية التي تجعل البحث الخطي المتجاور يتفوق على الثنائي في المصفوفات الصغيرة، واستكشف التنظيم الذاتي Move-to-Front وحدود القطع الهجينة."
      },
      objectives: {
        en: [
          "Explain why CPU cache lines (64 bytes) and branch predictors favor linear scan for N <= 32",
          "Evaluate single-query vs multi-query break-even points against O(N log N) sorting cost",
          "Implement Move-to-Front / Transpose self-organizing linear search for skewed Zipf workloads"
        ],
        ar: [
          "تفسير كيف تدعم سطور الكاش 64 بايت وتنبؤ التفرع البحث الخطي عندما N <= 32",
          "حساب نقطة التعادل بين البحث الخطي مباشرة مقابل تكلفة الفرز O(N log N)",
          "تطبيق استراتيجية Move-to-Front لتحسين البحث المتكرر على المفاتيح الشائعة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 25,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "VisuAlgo: Linear vs Binary Searching Visualization",
          url: "https://visualgo.net/en/list",
          type: "article",
          source: "VisuAlgo",
          category: "Searching",
          language: "bilingual",
          description: {
            en: "Interactive node and array traversal animations illustrating O(N) vs O(log N) tradeoffs.",
            ar: "رسوم تفاعلية لتوضيح الفارق العملي بين البحث المتسلسل واللوغاريتمي."
          }
        },
        {
          title: "cppreference: std::find Linear Scan Specification",
          url: "https://en.cppreference.com/w/cpp/algorithm/find",
          type: "documentation",
          source: "cppreference",
          category: "STL Algorithms",
          language: "bilingual",
          description: {
            en: "Standard linear sequential element lookup across forward iterators with early break.",
            ar: "توثيق خوارزمية البحث التسلسلي القياسية في C++."
          }
        }
      ],
      sections: [
        {
          id: "sec-ls-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Hardware Reality: Why Linear Scan Sometimes Beats Binary Search",
            ar: "حقيقة العتاد: متى يتفوق البحث الخطي على البحث الثنائي؟"
          },
          content: {
            en: `Big-O notation hides constant factors, but real processors execute instructions on **64-byte Cache Lines** and **Branch Predictors**:

1. **Tiny Contiguous Arrays (\`N <= 32\` integers)**: Checking 16 integers fits inside **two contiguous 64-byte cache lines**, allowing the CPU prefetcher and SIMD comparisons to scan them in predictable straight-line loops. Binary search jumps randomly across midpoint indexes, causing branch mispredictions (~15 cycles penalty per wrong guess) and non-linear cache misses!
2. **One-Shot Unsorted Query**: If an array arrives **unsorted** and you only query it **k = 1 or 2 times**, sorting first takes \`O(N log N)\`, which is strictly slower than a single \`O(N)\` linear scan. Only once \`k >= log N\` queries accumulate does pre-sorting pay off.
3. **Self-Organizing Access**: When 5% of keys receive 90% of lookups (Zipf skew), swapping a found key to the front (**Move-to-Front**) drops frequent lookups to **\`O(1)\`** without building any hash table.`,
            ar: `يُخفي رمز Big-O الثوابت الخفية، بينما تعتمد المعالجات الحديثة على **سطور الكاش (64 بايت)** و**وحدة التنبؤ بالتفرع (Branch Predictor)**:

1. **المصفوفات المتجاورة الصغيرة (\`N <= 32\`)**: تتسع 16 قيمة صحيحة داخل سطرَي كاش متجاورين يقرؤهما المعالج بتدفق خطي متوقع، بينما يقفز البحث الثنائي عشوائياً بين الفهارس فيُربك التنبؤ بالتفرع ويكلف دورات انتظار إضافية.
2. **استعلام وحيد على بيانات غير مرتبة**: إذا وردتك مصفوفة عشوائية لبحث **واحد أو اثنين فقط**، فإن فرزها أولاً بكلفة \`O(N log N)\` أبطأ من مسحها خطياً مرة واحدة \`O(N)\`.
3. **التنظيم الذاتي (Move-to-Front)**: عند تكرار البحث عن عناصر محددة بكثافة، تقديم العنصر المُكتَشف نحو الأمام يجعل الوصول التالي قريباً من \`O(1)\` دون ذاكرة إضافية.`
          }
        },
        {
          id: "sec-ls-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Self-Organizing Transpose Search & Multi-Query Cost Model",
            ar: "البحث بالتبديل التدريجي Transpose وتحليل نقطة التعادل"
          },
          codeLanguage: "python",
          codeSnippet: `def transpose_search(arr: list[int], target: int) -> int:
    for i, val in enumerate(arr):
        if val == target:
            # Gradually bubble hot items one step closer to front
            if i > 0:
                arr[i], arr[i - 1] = arr[i - 1], arr[i]
                return i - 1
            return 0
    return -1

items = [12, 40, 8, 99, 51]
print("1st lookup of 99 -> index:", transpose_search(items, 99), items)
print("2nd lookup of 99 -> index:", transpose_search(items, 99), items)`,
          expectedOutput: `1st lookup of 99 -> index: 2 [12, 40, 99, 8, 51]\n2nd lookup of 99 -> index: 1 [12, 99, 40, 8, 51]`,
          content: {
            en: `Compare **Transpose** (move 1 step forward per hit, shown above) vs **Move-to-Front** (swap straight to index 0):
- **Move-to-Front** adapts fastest when hot keys change suddenly, but one accidental rare query can pollute index 0 temporarily.
- **Transpose** swaps slowly (\`arr[i]\` with \`arr[i - 1]\`) so truly frequent keys climb steadily toward index 0 and resist one-off fluke outliers.`,
            ar: `قارن بين **التبديل التدريجي Transpose** (تقديم خطوة واحدة للأمام) و**التقديم للواجهة Move-to-Front** (إلى الفهرس 0 مباشرة):
- أسلوب الواجهة يستجيب فوراً لأي عنصر رائج لكنه يتأثر بالاستعلامات الشاذة العابرة.
- أما **Transpose** فيُصعّد العناصر المطلوبة باستمرار تدريجياً نحو المقدمة ليمنع إفساد الترتيب باستعلام عابر.`
          },
          questions: [
            {
              id: "chk-ls-s3-a",
              question: {
                en: "You receive an unsorted array of N = 1,000,000 items and need to find the position of a single target key once. Which strategy does the fewest total operations?",
                ar: "لديك مصفوفة غير مرتبة من مليون عنصر وتريد البحث عن مفتاح واحد لمرة واحدة فقط. أي نهج ينفذ أقل عمل إجمالي؟"
              },
              options: [
                { id: "a", text: { en: "Sort with Merge Sort O(N log N) first, then run Binary Search", ar: "الفرز أولاً بـ Merge Sort ثم البحث الثنائي" } },
                { id: "b", text: { en: "Run one direct O(N) linear scan with early exit", ar: "تنفيذ مسح خطي مباشر O(N) مع التوقف عند الإيجاد" } },
                { id: "c", text: { en: "Run Bubble Sort O(N^2) so the target lands at index zero", ar: "فرز المصفوفة بـ Bubble Sort ليصل العنصر للمقدمة" } },
                { id: "d", text: { en: "Construct two full balanced AVL search trees simultaneously", ar: "بناء شجرتين متوازنتين من نوع AVL بالتوازي" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Pre-sorting pays O(N log N) upfront (~20 million comparisons for N=10^6), whereas a single linear scan completes in at most N (<= 1 million) operations.",
                ar: "الفرز المسبق يكلف `O(N log N)` أي نحو 20 ضعف المسح الخطي المفرد `O(N)` الذي ينهي البحث الواحد فوراً."
              }
            }
          ]
        },
        {
          id: "sec-ls-s3-lab",
          type: "interactive",
          interactiveModuleId: "array-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Measuring Contiguous Traversal & Step Cost",
            ar: "المختبر التفاعلي: قياس تكلفة المسح المتسلسل في المصفوفة"
          },
          content: {
            en: `Open the Array Visualizer above to benchmark linear lookups firsthand:
- **Test 1 (Best vs Worst Case)**: Place target at index \`0\` vs the last element, and compare total inspected boxes (\`1\` vs \`N\`).
- **Test 2 (Unsorted Reality)**: Search an unsorted list and confirm Binary Search would silently fail here unless pre-sorted or hashed first.`,
            ar: `استخدم محاكي المصفوفات لاختبار البحث الخطي عملياً:
- **التجربة 1**: قارن البحث عن أول عنصر (خطوة واحدة \`O(1)\`) بالبحث عن عنصر غير موجود (مسح كامل \`O(N)\`).
- **التجربة 2**: اختبر عناصر غير مرتبة وتأكد لماذا يظل البحث الخطي هو الخيار الصحيح دون فرز.`
          }
        },
        {
          id: "sec-ls-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Linear Search Trade-off Mastery Summary",
            ar: "خلاصة موازنات البحث الخطي"
          },
          content: {
            en: `- **Never blindly assume O(log N) wins for N < 32**: Cache locality & zero branch unpredictability give linear scans a surprising real-world edge on tiny arrays.
- **Amortize Sorting Only Across Many Queries**: For \`Q = 1\` unsorted lookup, \`O(N)\` linear beats \`O(N log N + log N)\` sort+binary cleanly.
- **Use Sentinels & Early Break**: Stop immediately once found; avoid overwriting the answer later in the loop.`,
            ar: `- **لا تفترض فوز \`O(log N)\` على المصفوفات الصغيرة جداً**: محلية الكاش تعطي المسح الخطي أفضلية سرعة فعلية حتى \`N ~ 32\`.
- **برّر تكلفة الفرز بعدد الاستعلامات**: لاستعلام وحيد على مصفوفة عشوائية، البحث الخطي هو الأمثل.
- **التوقف المبكر**: اخرج من الحلقة فور المطابقة دون استكمال بقية العناصر.`
          },
          questions: [
            {
              id: "chk-ls-s3-b",
              question: {
                en: "Why can linear search outperform binary search inside an inner cache-hot loop over 12 elements?",
                ar: "لماذا قد يتفوق البحث الخطي على البحث الثنائي على مصفوفة صغيرة من 12 عنصراً؟"
              },
              options: [
                { id: "a", text: { en: "Linear scan disables all RAM modules permanently during lookup", ar: "يلغي المسح الخطي الحاجة لذاكرة RAM نهائياً في المعالج" } },
                { id: "b", text: { en: "Sequential reads fit single cache lines cleanly with predictable branches", ar: "يقرأ عناصر متلاصقة في سطر كاش واحد مع تنبؤ مستقر للتفرع" } },
                { id: "c", text: { en: "Binary search always runs in O(N^2) worst-case time complexity", ar: "لأن تعقيد البحث الثنائي في أسوأ حالاته هو O(N^2) دائماً" } },
                { id: "d", text: { en: "Linear scan reverses the CPU clock speed cleanly above 10 GHz", ar: "يرفع المسح الخطي تردد المعالج الفيزيائي فوق 10 غيغاهرتز" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "12 elements fit within 1-2 L1 cache lines and advance predictably without irregular midpoint pointer hops or branch mispredictions.",
                ar: "12 عنصراً تتسع داخل سطر كاش واحد أو اثنين، فيتفادى المعالج قفزات التنبؤ المكلفة للبحث الثنائي."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-binary-search-on-answer": [
    {
      id: "sess-boa-prefix-kth-precision",
      title: {
        en: "Kth-Smallest Binary Search, Real-Value Iterations & Check Budgets",
        ar: "البحث الثنائي عن الترتيب K، البحث العشري بعدد تكرارات ثابت، وميزانية دالة التحقق"
      },
      description: {
        en: "Master advanced Binary Search on Answer variants: locate the Kth element in implicit sorted matrices, run exact fixed-iteration floating search without eps hangs, and analyze check(mid) cost.",
        ar: "أتقن تطبيقات البحث الثنائي المتقدمة: إيجاد العنصر رقم K في فضاءات ضمنية، والبحث العشري الدقيق بعدد لفات ثابت لمنع الحلقات اللانهائية، وحساب تعقيد دالة الفحص."
      },
      objectives: {
        en: [
          "Solve Kth-Smallest Value problems by counting `elements <= mid` monotonically via `check(x)`",
          "Replace fragile `while (hi - lo > eps)` loops with fixed `for (int iter = 0; iter < 80; iter++)` continuous binary search",
          "Budget total runtime as O(check_cost * log(Range / precision)) before coding any parametric solution"
        ],
        ar: [
          "حل مسائل العنصر ذي الترتيب K عبر عدّ العناصر `<= mid` بدالة تحقق رتيبة",
          "استبدال حلقة `hi - lo > eps` الخطرة بحلقة تكرار ثابتة من 80 لفة لضمان الدقة والتوقف",
          "تقدير التعقيد الإجمالي بالصيغة `O(T_check * log(Range))` قبل كتابة الشيفرة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 35,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "CP-Algorithms: Ternary & Parametric Binary Search",
          url: "https://cp-algorithms.com/num_methods/ternary_search.html",
          type: "cp_platform",
          source: "CP-Algorithms",
          category: "Binary Search on Answer",
          language: "bilingual",
          description: {
            en: "Precision termination guarantees (fixed iteration count vs eps) for real-valued search spaces.",
            ar: "ضمانات الدقة والتوقف في البحث العشري على الفضاءات المستمرة."
          }
        },
        {
          title: "CSES: Array Division & Multiplication Table Benchmarks",
          url: "https://cses.fi/problemset/task/1085",
          type: "practice_problem",
          source: "CSES",
          category: "Practice",
          language: "bilingual",
          description: {
            en: "Canonical parametric min-max and Kth smallest multiplication table problems.",
            ar: "مسائل قياسية للتدريب على البحث الثنائي على الإجابة وترتيب K."
          }
        }
      ],
      sections: [
        {
          id: "sec-boa-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Kth-Smallest Counting Predicates & Continuous Iteration Loops",
            ar: "حساب الترتيب K بالعد الرتيب وضمان توقف البحث العشري"
          },
          content: {
            en: `Two subtle patterns frequently trip up even experienced contestants when solving **Binary Search on Answer**:

### 1. Finding the Kth Smallest Value Without Materializing All Values
Suppose an \`N x N\` multiplication table (\`N = 10^5\`) holds \`10^{10}\` products - far too huge to sort! Instead, guess candidate answer \`x\` via binary search across \`[1, N*N]\` and ask in \`O(N)\`:
> **\`count_le(x)\`**: How many products in row \`i\` are \`<= x\`? Exactly \`min(N, floor(x / i))\`.
Because \`count_le(x)\` increases monotonically with \`x\`, the **smallest \`x\` satisfying \`count_le(x) >= K\`** is guaranteed to lie inside the table and equal the exact Kth smallest element!

### 2. Fixed Iterations for Real-Valued Answers (\`10^{-9}\` Precision)
Writing \`while (hi - lo > 1e-9)\` can **Time Limit Exceed (TLE)** when \`hi ~ 10^{12}\`, because IEEE-754 doubles only hold 53 bits of precision (\`10^{12} * 2^{-53} ~ 1e-4 > 1e-9\`), leaving \`(hi + lo) / 2\` stuck equal to \`lo\` forever! Using a fixed \`for (int it = 0; it < 80; it++)\` loop always divides the interval by \`2^{80} ~ 1.2 * 10^{24}\` and finishes in predictable constant time.`,
            ar: `يواجه المبرمجون نمطين دقيقين غالباً ما يسببان أخطاء خفية في مسائل **البحث الثنائي على الإجابة**:

### 1. إيجاد القيمة ذات الترتيب K دون بناء الجدول
تخيل جدول ضرب بحجم \`10^5 x 10^5\` يضم \`10^10\` عنصراً يستحيل فرزها. بدلاً من بنائه، نبحث ثنائياً على الإجابة \`x\` في النطاق \`[1, N*N]\` ونحسب في زمن \`O(N)\`:
> كم عنصراً في الصف \`i\` قيمته \`<= x\`؟ الإجابة هي \`min(N, floor(x / i))\`.
ولأن دالة العدّ متزايدة رتيباً مع \`x\`، فإن أصغر \`x\` يحقق \`count_le(x) >= K\` مضمون أن يكون فعلياً داخل الجدول وهو العنصر المطلوب!

### 2. عدد لفات ثابت للبحث على الأعداد الحقيقية (Real Binary Search)
كتابة \`while (hi - lo > 1e-9)\` قد تدخل في **حلقة لا نهائية TLE** عند الأرقام الكبيرة مثل \`10^12\` لأن دقة \`double\` لا تكفي لتمييز \`1e-9\` فيتساوى \`mid\` مع \`lo\` إلى الأبد! الحل الاحترافي: حلقة ثابتة من **80 لفة** تقسّم النطاق بمعامل \`2^80\` وتنتهي حتماً بأعلى دقة ممكنة.`
          }
        },
        {
          id: "sec-boa-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Kth Smallest in Multiplication Table & Safe 80-Iter Continuous BS",
            ar: "تطبيق الترتيب K في جدول الضرب والبحث العشري بـ 80 تكراراً"
          },
          codeLanguage: "cpp",
          codeSnippet: `#include <iostream>
#include <algorithm>
using namespace std;

long long kthInMultTable(long long n, long long k) {
    long long lo = 1, hi = n * n, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = 0;
        for (long long i = 1; i <= n; i++) {
            cnt += min(n, mid / i);
        }
        if (cnt >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

double ropeCutMaxLength(double lo, double hi) {
    for (int it = 0; it < 80; it++) {
        double mid = (lo + hi) * 0.5;
        if (mid * mid <= 2.0) lo = mid; else hi = mid;
    }
    return lo;
}`,
          expectedOutput: `kthInMultTable(3, 5) returns 3 cleanly in O(N log(N^2)).`,
          content: {
            en: `Walk carefully through why \`kthInMultTable\` NEVER returns a phantom integer missing from the matrix:
- Suppose integer \`x\` satisfies \`count_le(x) >= k\` while \`count_le(x - 1) < k\`.
- Because crossing from \`x - 1\` to \`x\` increased the strict count \`count_le\`, at least one cell \`(i, j)\` in the multiplication table MUST equal \`x\` cleanly!
- Total complexity: \`O(N * log(N^2)) = O(N log N)\`, easily handling \`N = 10^5\` in under 0.1 seconds!`,
            ar: `تأمّل السبب الرياضي الذي يمنع \`kthInMultTable\` من إرجاع رقم غير موجود داخل الجدول:
- أصغر عدد صحيح \`x\` يحقق \`count_le(x) >= k\` معناه أن \`count_le(x - 1) < k\`.
- زيادة العداد عند القيمة \`x\` مباشرة تثبت وجود خلية فعلية \`i * j = x\` داخل الجدول!
- التعقيد الكلي \`O(N log N)\`، مما يحل حالة \`N = 100,000\` بأقل من عشر ثانية.`
          },
          questions: [
            {
              id: "chk-boa-s3-a",
              question: {
                en: "Why should real-valued Binary Search use a fixed iteration loop like `for (int i = 0; i < 80; i++)` rather than `while (hi - lo > 1e-12)` when `hi` is 10^10?",
                ar: "لماذا يُفضّل في البحث الثنائي العشري استخدام حلقة ثابتة من 80 لفة بدلاً من `while (hi - lo > 1e-12)` عندما تصل `hi` إلى 10^10؟"
              },
              options: [
                { id: "a", text: { en: "Fixed loops eliminate the IEEE-754 infinite hang when hi - lo < ULP precision", ar: "الحلقة الثابتة تمنع التوقف اللانهائي عندما تقف دقة double دون التفريق بين mid وlo" } },
                { id: "b", text: { en: "C++ compilers forbid `while` conditions with double literals completely", ar: "لأن مترجمات C++ تمنع استخدام القيم العشرية داخل جمل while نهائياً" } },
                { id: "c", text: { en: "It compresses 64-bit numbers into exact 8-bit integer registers", ar: "لأنها تضغط الأعداد ذات 64 بت تلقائياً في مسجلات 8 بت" } },
                { id: "d", text: { en: "80 iterations execute in O(N^2) instead of O(1) wall-clock cycles", ar: "لأن 80 لفة تعمل بتعقيد تربيعي O(N^2) بدلاً من الثابت" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "At scale 10^10, IEEE-754 double ULP spacing (~1.9e-6) exceeds 1e-12, causing `(lo+hi)/2` to equal `lo` or `hi` and stall forever in a `while` tolerance check.",
                ar: "عند قيمة 10^10 تصبح أصغر خطوة قابلة للتمثيل في `double` أكبر من `1e-12`؛ فتدور الحلقة للأبد بينما تتوقف الحلقة الثابتة بأقصى دقة في 80 خطوة."
              }
            }
          ]
        },
        {
          id: "sec-boa-s3-lab",
          type: "interactive",
          interactiveModuleId: "binary-search-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Tracing Leftmost Valid Boundary Convergence",
            ar: "المختبر التفاعلي: تتبع انكماش المجال نحو أصغر إجابة صالحة"
          },
          content: {
            en: `Load a sorted representation of predicate truth values in the Binary Search Visualizer (think of low numbers as \`FALSE\` and high indices as \`TRUE\`):
- Trace how moving \`hi = mid - 1\` when \`check(mid)\` succeeds keeps narrowing strictly toward the **leftmost \`TRUE\`** boundary.
- Count total steps on a range vs \`log2(hi - lo)\`: verify why even a gigantic \`[0, 10^{18}]\` search space collapses in **<= 60 checks**.`,
            ar: `استخدم محاكي البحث الثنائي لتمثيل تقلص نطاق الإجابة خطوة بخطوة:
- راقب تحريك \`hi = mid - 1\` مع حفظ المرشح \`ans = mid\` كلما نجح الفحص؛ وهو ما يلتقط أصغر قيمة صالحة بدقة.
- قارن عدد الخطوات بحجم الفضاء: حتى مجال \`[0, 10^18]\` لا يحتاج أكثر من 60 استدعاءً لدالة \`check\`.`
          }
        },
        {
          id: "sec-boa-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Parametric Search & Check-Function Mastery Checklist",
            ar: "خلاصة البحث الثنائي على الإجابة وميزانية الفحص"
          },
          content: {
            en: `- **Verify Monotonicity Before Coding**: Test manually: if \`x\` is feasible, MUST \`x + 1\` (minimization) or \`x - 1\` (maximization) always be feasible?
- **Use 64-bit \`long long\` on \`lo\`, \`hi\`, and accumulators inside \`check\`**: Mid-point overflow or intermediate sum overflow triggers silent WA!
- **Fixed-iter continuous loops**: 80 iterations safely solves any \`double\` binary search problem.`,
            ar: `- **تحقق من الرتابة قبل البرمجة**: تأكد من انقسام المجال لجزأين متجاورين فقط (\`FFFFTTTT\` أو \`TTTTFFFF\`).
- **استخدم 64-بت (\`long long\`) للحدود والمجاميع**: لتجنب تجاوز السعة عند منتصف المدى أو أثناء العد في دالة \`check\`.
- **البحث المستمر**: اعتمد عداداً ثابتاً (مثل 80 لفة) لإنهاء البحث العشري بأمان.`
          },
          questions: [
            {
              id: "chk-boa-s3-b",
              question: {
                en: "If searching over [1, 10^12] takes 40 calls to check(mid) and each check(mid) scans N = 2*10^5 elements linearly, what is total time complexity?",
                ar: "إذا تطلّب البحث في النطاق [1, 10^12] نحو 40 استدعاءً لدالة check(mid)، وكانت كل دالة تفحص N = 2*10^5 عنصر، فما التعقيد الإجمالي؟"
              },
              options: [
                { id: "a", text: { en: "O(N * log(MaxAns)) (~8*10^6 fast operations)", ar: "O(N * log(MaxAns)) أي نحو 8 ملايين عملية سريعة" } },
                { id: "b", text: { en: "O(N^2 * MaxAns) requiring terabytes of disk", ar: "O(N^2 * MaxAns) وتحتاج تيرابايتات من التخزين" } },
                { id: "c", text: { en: "Strict O(1) independent of both N and answer size", ar: "ثابت O(1) لا يعتمد لا على N ولا على مدى الإجابة" } },
                { id: "d", text: { en: "Exponential O(2^N) backtracking recursion", ar: "أسي O(2^N) عبر العودية الكاملة" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "The outer binary search executes log2(10^12) ~ 40 steps, multiplying check(mid)'s O(N) pass to ~8 million trivial ops - easily clearing 1-second judge limits.",
                ar: "ينفذ البحث الخارجي نحو 40 خطوة مضروبة في مسح خطي `O(N)`، أي نحو 8 ملايين عملية فقط تُنفذ في أقل من 0.05 ثانية."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-cp-introduction": [
    {
      id: "sess-cpi-stress-testing-stl",
      title: {
        en: "Randomized Stress Testing, Precision Formatting & Safe C++ STL Habits",
        ar: "الاختبار العشوائي المكثف، تنسيق المخرجات العشرية، وعادات STL الآمنة"
      },
      description: {
        en: "Catch subtle edge bugs before submitting by pairing an O(2^N) brute-force oracle with random test generators, master floating formatting (`setprecision`), and avoid undefined STL bugs.",
        ar: "اكتشف أخطاء الحدود الخفية قبل التسليم بمقارنة الحل السريع بحل بسيط مضمون عبر مولد حالات عشوائي، وأتقن تنسيق الفواصل العشرية وتفادي أخطاء STL الصامتة."
      },
      objectives: {
        en: [
          "Write a 20-line stress test script pairing a brute-force reference oracle against an optimal candidate",
          "Format floating outputs safely (`fixed << setprecision(10)`) and avoid scientific-notation judge WA",
          "Avoid common STL bugs: signed `size()` underflow on empty containers and `endl` TLE flushing"
        ],
        ar: [
          "كتابة اختبار مقارن (Stress Test) يجمع بين حل بسيط مضمون وحل سريع مع مولد مدخلات عشوائي",
          "طباعة الأعداد العشرية بدقة ثابتة (`fixed << setprecision(10)`) لتجنب الرفض بالخطأ العلمي",
          "تفادي فخاخ C++ STL: الطرح غير الموقع من `.size() - 1` وبطء تفريغ المخزن عبر `endl`"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "USACO Guide: Debugging & Stress Testing in C++",
          url: "https://usaco.guide/general/debugging-cpp",
          type: "article",
          source: "USACO Guide",
          category: "Competitive Programming",
          language: "bilingual",
          description: {
            en: "Hands-on walkthrough of writing random generators and running brute vs optimal diff loops.",
            ar: "دليل عملي لكتابة مولدات الاختبار العشوائية وكشف الحالات الفاشلة."
          }
        },
        {
          title: "Codeforces: Common Contest Mistakes & Undefined Behavior",
          url: "https://codeforces.com/blog/entry/15547",
          type: "cp_platform",
          source: "Codeforces",
          category: "CP Hygiene",
          language: "bilingual",
          description: {
            en: "Classic pitfall list covering unsigned size() subtraction, integer overflow, and fast I/O mistakes.",
            ar: "قائمة الأخطاء المتكررة في مسابقات البرمجة وكيفية الوقاية منها."
          }
        }
      ],
      sections: [
        {
          id: "sec-cpi-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Finding Edge-Case WA Locally: Stress Testing & Hidden C++ Traps",
            ar: "اصطياد الأخطاء محلياً: الاختبار العشوائي وفخاخ C++ الخفية"
          },
          content: {
            en: `Passing sample test cases gives false confidence because hidden tests hammer **N = 1, duplicates, all-zeroes, or unsigned underflow**. Top contestants verify tricky algorithms offline using **Randomized Stress Testing**:

1. **Brute-Force Oracle (\`slow\`)**: A blatantly correct 10-line solution (even \`O(N^2)\` or exponential) tested only on small \`N <= 10\`.
2. **Candidate Fast Solver (\`fast\`)**: Your intended \`O(N log N)\` submission.
3. **Generator + Loop**: Generate random tiny arrays/trees thousands of times per second; the first mismatch hands you the **tiny human-readable counterexample** instantly!

### Three Classic C++ Contest Traps
- **Unsigned \`.size()\` Subtraction**: On an empty \`vector<int> v\`, \`v.size()\` is unsigned \`0ULL\`. Writing \`for (int i = 0; i < (int)v.size() - 1; i++)\` works cleanly, whereas \`v.size() - 1\` overflows to \`18446744073709551615\` and segfaults!
- **\`endl\` vs \`'\\n'\`**: Printing \`endl\` flushes the kernel stdout buffer on EVERY line - turning fast \`O(N)\` output into \`TLE\` when writing 200,000 lines! Always print \`'\\n'\`.
- **Missing \`fixed\` on floats**: \`cout << setprecision(9)\` prints \`1.23e+08\` without \`fixed\`, violating strict decimal judge checkers.`,
            ar: `اجتياز الأمثلة الثلاثة الظاهرة في المسألة لا يضمن صحة الحل؛ فالحالات السرية تختبر **\`N = 1\` والقيم المتكررة والحدود القصوى**. يستخدم المتسابقون **الاختبار المقارن العشوائي (Stress Testing)** لصيد الأخطاء خلال ثوانٍ:

1. تكتب حلاً بسيطاً مضموناً (\`Brute-Force\`) حتى لو كان بطيئاً لأننا نشغله على مدخلات صغيرة جداً \`N <= 8\`.
2. تشغّل حلقة آلاف المرات بمولد أرقام عشوائي تقارن ناتج الحل البسيط بالحل السريع حتى يظهر أول اختلاف بمثال صغير سهل التتبع.

### ثلاثة فخاخ شائعة في مسابقات C++
- **الطرح من \`.size()\` الفارغة**: تعيد \`.size()\` نوعاً غير موقع؛ لذا \`0 - 1\` عند فراغ المصفوفة يقفز إلى \`1.8 * 10^19\` ويسبب انهياراً فورياً ما لم تحوّلها إلى \`(int)v.size()\`.
- **استخدام \`endl\` في الطباعة الكثيفة**: يجبر \`endl\` النظام على تفريغ المخزن في كل سطر؛ استبدله دوماً بـ \`'\\n'\`.
- **نسيان \`fixed\` مع الأعداد العشرية**: يطبع الأرقام الكبيرة بصيغة علمية غير مقبولة ما لم يُقترن بـ \`fixed << setprecision(10)\`.`
          }
        },
        {
          id: "sec-cpi-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Minimal Stress-Test Harness & Unsigned `.size()` Safety Guard",
            ar: "هيكل اختبار عشوائي مصغّر وحماية الطرح من حجم المصفوفة"
          },
          codeLanguage: "cpp",
          codeSnippet: `#include <iostream>
#include <vector>
#include <iomanip>
#include <random>
using namespace std;

int main() {
    vector<int> emptyVec;
    // SAFE: cast size() to signed before subtracting 1!
    for (int i = 0; i + 1 < (int)emptyVec.size(); i++) {
        cout << emptyVec[i] << '\n';
    }

    // Stress testing tiny random instances
    mt19937 rng(42);
    for (int tc = 1; tc <= 1000; tc++) {
        int n = rng() % 8 + 1;
        vector<int> a(n);
        for (int &x : a) x = (int)(rng() % 20) - 10;
        // Compare slow(a) vs fast(a) here and print vector a on mismatch!
    }
    cout << fixed << setprecision(6) << 123456.5 << '\n';
}`,
          expectedOutput: `123456.500000`,
          content: {
            en: `Notice two defensive coding habits illustrated cleanly:
1. Writing \`i + 1 < (int)v.size()\` avoids subtraction on size entirely - impossible to underflow even on empty vectors!
2. Using \`mt19937 rng(42)\` (fixed seed) guarantees every generated counterexample is **reproducible** across test runs, rather than relying on tiny 15-bit \`rand()\`.`,
            ar: `لاحظ العادتين الدفاعيتين في الشيفرة أعلاه:
1. صيغة \`i + 1 < (int)v.size()\` تتجنب عملية الطرح أصلاً وتمنع الانهيار تماماً مع المصفوفات الفارغة.
2. اعتماد \`mt19937 rng(42)\` يعطي أرقاماً عشوائية قوية قابلة لإعادة التكرار بدلاً من ضعف \`rand()\` القديم.`
          },
          questions: [
            {
              id: "chk-cpi-s3-a",
              question: {
                en: "Why can writing `cout << endl;` inside a loop printing 200,000 integers cause a Time Limit Exceeded (TLE) verdict even with fast I/O?",
                ar: "لماذا قد يتسبب استخدام `cout << endl;` داخل حلقة تطبع 200,000 رقم في انتهاء المهلة TLE حتى مع تفعيل الإدخال السريع؟"
              },
              options: [
                { id: "a", text: { en: "endl forces an OS buffer flush syscall on every single line", ar: "تجبر endl النظام على تفريغ مخزن الإخراج في كل سطر مما يضاعف الكلفة" } },
                { id: "b", text: { en: "endl sorts all printed integers in memory on each newline", ar: "تقوم endl بفرز الأرقام المطبوعة في الذاكرة عند كل سطر جديد" } },
                { id: "c", text: { en: "endl converts 64-bit signed numbers into strings lazily via HTTP", ar: "تحول endl الأعداد إلى نصوص عبر بروتوكول HTTP خارجي" } },
                { id: "d", text: { en: "endl disables CPU L1 caching during integer additions", ar: "تعطل endl ذاكرة الكاش L1 أثناء عمليات الجمع الصحيحة" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "`endl` emits a newline AND flushes the output stream via an OS write syscall every time; `'\\n'` buffers thousands of lines cleanly into few syscalls.",
                ar: "تطبع `endl` سطراً جديداً وتستدعي نواة النظام لتفريغ المخزن فوراً في كل مرة، بينما تجمع `'\\n'` الأسطر في دفعات قليلة فائقة السرعة."
              }
            }
          ]
        },
        {
          id: "sec-cpi-s3-lab",
          type: "interactive",
          interactiveModuleId: "array-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Simulating Boundary Inputs (Empty, 1-Element, Duplicates)",
            ar: "المختبر التفاعلي: اختبار الحالات الحدية (عنصر وحيد وقيم مكررة)"
          },
          content: {
            en: `Open the Array Visualizer above and test edge inputs systematically before assuming an algorithm passes:
- Enter a **1-element array** (\`42\`) and verify index access + boundary stop conditions don't go out of bounds.
- Enter **duplicate numbers** (\`5, 5, 5, 5\`) and **strictly decreasing negative numbers** to witness edge patterns that break optimistic off-by-one code.`,
            ar: `استخدم محاكي المصفوفات لمحاكاة المدخلات الحدية قبل اعتماد أي حل:
- اختبر مصفوفة **بعنصر واحد فقط** (\`42\`) للتأكد من سلامة حدود الحلقات.
- جرب قيماً **مكررة بالكامل أو مرتبة عكسياً** لاكتشاف الثغرات قبل التسليم.`
          }
        },
        {
          id: "sec-cpi-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Competitive Hygiene & Stress-Testing Checklist",
            ar: "قائمة فحص الأمان وسرعة التنفيذ قبل التسليم"
          },
          content: {
            en: `- **Never trust sample cases alone**: Always check \`N = 1\`, maximum \`N\`, negative inputs, and duplicate keys.
- **Keep brute-force stress tests ready**: A 15-line randomized stress script catches hidden greedy or boundary flaws in seconds.
- **Fast output**: Always print \`'\\n'\`, avoid \`endl\`, and include \`fixed << setprecision(10)\` whenever decimal precision matters.`,
            ar: `- **لا تثق بالأمثلة الظاهرة وحدها**: اختبر دائماً \`N = 1\` وأقصى قيمة لـ \`N\` والقيم المكررة والسالبة.
- **الاختبار العشوائي المقارن**: يكشف عيوب الخوارزميات الجشعة والحدود خلال ثوانٍ عبر مثال صغير.
- **سرعة ودقة الإخراج**: استبدل \`endl\` بـ \`'\\n'\` واضبط \`fixed << setprecision\` للمسائل العشرية.`
          },
          questions: [
            {
              id: "chk-cpi-s3-b",
              question: {
                en: "In an empty std::vector<int> v (v.size() == 0), why does `for (int i = 0; i <= v.size() - 1; i++)` crash or overrun?",
                ar: "في متجه فارغ `std::vector<int> v` حيث `v.size() == 0`، لماذا ينهار التكرار `for (int i = 0; i <= v.size() - 1; i++)`؟"
              },
              options: [
                { id: "a", text: { en: "Because unsigned subtraction wraps `0 - 1` into ~1.84 * 10^19", ar: "لأن طرح 1 من القيمة غير الموقعة 0 يلتف إلى ~1.84 * 10^19" } },
                { id: "b", text: { en: "Because empty std::vector objects allocate 4 GB on disk", ar: "لأن المتجه الفارغ يحجز 4 غيغابايت على القرص الصلب" } },
                { id: "c", text: { en: "Because `<=` always flips loop counters into negative infinity", ar: "لأن المعامل <= يقلب العدادات إلى ما لا نهاية سالب دوماً" } },
                { id: "d", text: { en: "Because vector.size() locks operating system kernel mode", ar: "لأن دالة size() تقفل وضع النواة في نظام التشغيل" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "`v.size()` returns unsigned `size_t`, so `0 - 1` wraps modulo 2^64 to `SIZE_MAX`, triggering an out-of-bounds crash on `v[0]`!",
                ar: "تعيد `v.size()` نوعاً غير موقع (`size_t`)؛ فعندما تكون صفراً يلتف `0 - 1` إلى أكبر عدد موجب `SIZE_MAX` فتقرا الحلقة خارج الحدود وتنهار."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-se-fundamentals": [
    {
      id: "sess-se-fund-tradeoffs-adr",
      title: {
        en: "Cost-of-Change Curves, Chesterton's Fence & Architecture Rigor",
        ar: "منحنى تكلفة التغيير، سياج تشيسترتون، والانضباط المعماري"
      },
      description: {
        en: "Master how early architectural clarity governs long-term development velocity, respect legacy context before deleting code (Chesterton's Fence), and document explicit engineering trade-offs cleanly.",
        ar: "أتقن كيف تحكم القرارات المعمارية المبكرة سرعة التطوير لاحقاً، واحترم سياق الشيفرة القديمة قبل حذفها (Chesterton's Fence)، وتعلّم توثيق الموازنات الهندسية بوضوح."
      },
      objectives: {
        en: [
          "Compare Lehman/Boehm cost-of-change vs sustainable clean-architecture velocity curves",
          "Apply Chesterton's Fence before deleting unfamiliar legacy checks or workarounds",
          "Evaluate concrete 3rd-party dependency trade-offs (maintenance, security, bundle lock-in) before adding packages"
        ],
        ar: [
          "مقارنة منحنى تكلفة التغيير العشوائي مقابل التطور المستدام في الأنظمة المهيكلة",
          "تطبيق مبدأ Chesterton's Fence قبل إزالة أي قيود أو معالجات قديمة تبدو غريبة",
          "تقييم كلفة إضافة المكتبات الخارجية (الأمان، الصيانة، الاعتمادية) قبل تثبيتها"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Martin Fowler: Is High Quality Software Worth the Cost?",
          url: "https://martinfowler.com/articles/is-quality-worth-cost.html",
          type: "article",
          source: "Martin Fowler",
          category: "Software Craftsmanship",
          language: "bilingual",
          description: {
            en: "Classic analysis proving why internal design quality accelerates feature velocity rather than slowing teams down.",
            ar: "تحليل يثبت أن جودة التصميم الداخلي تسرّع وتيرة الإنجاز بعد الأسابيع الأولى بدلاً من إبطائها."
          }
        },
        {
          title: "Google: Software Engineering at Google (Laws of Trade-offs)",
          url: "https://abseil.io/resources/swe-book",
          type: "documentation",
          source: "Google Engineering",
          category: "Engineering Discipline",
          language: "bilingual",
          description: {
            en: "Why software engineering is programming integrated over time, team scale, and intentional trade-offs.",
            ar: "مرجع جوجل لهندسة البرمجيات وإدارة الزمن والفرق والموازنات."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-fund-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Time Scaling, Chesterton's Fence & Evaluating Trade-Offs",
            ar: "تأثير الزمن، سياج تشيسترتون، وثقافة الموازنات"
          },
          content: {
            en: `Titus Winters famously defined Software Engineering as **"programming integrated over time"**: code written today must survive requirements shifts, team handoffs, and dependency upgrades years from now.

### 1. The Internal Quality Crux
Teams that skip tests and modular boundaries move faster for roughly **the first 3 to 6 weeks**. Beyond that crossing point, tangled coupling slows every minor feature to a crawl because changing module A silently breaks D and F. Clean architecture is NOT luxury perfectionism - it is how teams stay fast in month 12!

### 2. Chesterton's Fence Rule for Legacy Systems
Never delete a strange-looking fallback, sleep, or validation rule merely because *you don't understand why it exists*. **First investigate git blame, PR logs, or edge-case behavior** until you can explain what hazard it guarded against. Only then decide cleanly whether the hazard is gone or needs a cleaner replacement.

### 3. Every Dependency Is a Liability Too
Before pulling a heavy library to solve a 15-line utility problem, weigh bundle bloat, supply-chain CVEs, breaking major upgrades, and team familiarity.`,
            ar: `تُعرّف هندسة البرمجيات بأنها **"البرمجة الممتدة عبر الزمن"**: فالشيفرة التي تكتبها اليوم يجب أن تصمد أمام تغير المتطلبات وتبدل المهندسين وترقيات المكتبات لسنوات قادمة.

### 1. مفارقة السرعة مقابل الجودة
الفرق التي تهمل الفواصل المعمارية والاختبارات تتحرك أسرع في **أول 3 إلى 6 أسابيع فقط**، وبعدها تتضاعف كلفة كل تعديل بسيط لأن التشابك الخفي يكسر وحدات أخرى عند أي لمسة. التصميم النظيف هو وقود السرعة على المدى المتوسط والطويل.

### 2. قاعدة سياج تشيسترتون (Chesterton's Fence)
لا تحذف فحصاً أو شرطاً غريباً في شيفرة قديمة لمجرد أنك لا تفهم سبب وجوده حالياً! **ابحث أولاً في سجل \`git blame\` والاختبارات** حتى تفهم الخطر الذي كان يحميه؛ حينها فقط قرر إزالته أو استبداله بشكل أنظف.

### 3. كل مكتبة خارجية هي التزام صيانة
قبل تثبيت حزمة كاملة من أجل دالة بسيطة، قِس تكلفة حجم التطبيق وثغرات الأمان وكلفة الترقيات المستقبلية.`
          }
        },
        {
          id: "sec-se-fund-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Writing Lightweight Engineering Trade-off Decisions",
            ar: "توثيق الموازنات الهندسية والحدود البرمجية الواضحة"
          },
          codeLanguage: "typescript",
          codeSnippet: `// Explicit module interface boundary: callers remain insulated if storage swaps later
export interface AuditLogger {
  recordAction(actorId: string, action: string, outcome: "ok" | "denied"): Promise<void>;
}

// Guard clause capturing non-obvious domain context (respecting Chesterton's Fence)
export function normalizeLegacyAccountCode(rawCode: string): string {
  const trimmed = rawCode.trim().toUpperCase();
  // Note: Legacy billing ERP (pre-2023) omitted leading zeros on 6-digit branch IDs;
  // do not remove padStart until ERP v4 migration finishes (Ticket ENG-412).
  return /^\d{1,5}$/.test(trimmed) ? trimmed.padStart(6, "0") : trimmed;
}

console.log(normalizeLegacyAccountCode("  482 "));`,
          expectedOutput: `000482`,
          content: {
            en: `Notice two engineering habits captured right inside production code:
1. **Explain WHY, not WHAT**: Rather than commenting "pads zeros", the comment documents *which external legacy constraint requires keeping it* and links the removal condition (\`Ticket ENG-412\`)!
2. **Cohesive Contract (\`AuditLogger\`)**: Business services call an interface rather than coupling directly to PostgreSQL SQL strings or third-party logging SDKs.`,
            ar: `تأمل العادتين الهندسيتين داخل المثال:
1. **اشرح "لماذا" لا "ماذا"**: التعليق المرفق بجانب \`padStart\` يوثق السبب التاريخي (نظام فواتير قديم) والشرط المحدد لإزالته مستقبلاً، ما يحمي الفريق من كسر الإنتاج سهواً.
2. **حدود الواجهات (\`AuditLogger\`)**: يعزل التعاقد الواضح منطق العمل عن تفاصيل قاعدة البيانات أو مزود السجلات.`
          },
          questions: [
            {
              id: "chk-se-fund-s3-a",
              question: {
                en: "What does the Chesterton's Fence engineering principle advise when encountering an unusual safeguard in legacy code?",
                ar: "بماذا ينصح مبدأ Chesterton's Fence عندما تصادف قيداً أو معالجة غير معتادة في شيفرة قديمة؟"
              },
              options: [
                { id: "a", text: { en: "Delete the condition immediately because cleaner files contain fewer lines", ar: "احذف الشرط فوراً لأن تقليل عدد الأسطر هو الهدف الأسمى دوماً" } },
                { id: "b", text: { en: "Disable unit tests around the module until deployment ends", ar: "عطّل اختبارات الوحدة المحيطة به حتى ينتهي النشر" } },
                { id: "c", text: { en: "Understand why the check was originally placed before changing or removing it", ar: "افهم السبب والمشكلة التي وُضع لأجلها أصلاً قبل تعديله أو حذفه" } },
                { id: "d", text: { en: "Rewrite the entire programming language toolchain from scratch", ar: "أعد كتابة مترجم اللغة من الصفر قبل تعديل الدالة" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "Unexplained workarounds often guard against real production quirks; tracing history first prevents reintroducing once-solved regressions.",
                ar: "المعالجات القديمة تحمي غالباً من حالات إنتاج حقيقية؛ فهم التاريخ أولاً يمنع إعادة إنتاج أخطاء تم إصلاحها سابقاً."
              }
            }
          ]
        },
        {
          id: "sec-se-fund-s3-lab",
          type: "interactive",
          interactiveModuleId: "oop-dispatch-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Swapping Concrete Implementations Behind a Boundary",
            ar: "المختبر التفاعلي: تبديل التنفيذات خلف واجهة معمارية ثابتة"
          },
          content: {
            en: `Open the Polymorphic Dispatch Visualizer to connect modularity theory cleanly to code mechanics:
- Observe how callers hold an abstract contract type cleanly without hardcoding subclass internals.
- Swap between distinct concrete implementations cleanly - mirroring how clean boundaries absorb database, cache, or logger migrations with zero business-logic rewrites!`,
            ar: `استخدم محاكي التوجيه المتعدد لترسيخ مبدأ العزل المعياري عملياً:
- شاهد كيف يتعامل المستدعي مع عقد مجرد دون معرفة التفاصيل الداخلية لكل فئة.
- بدّل التنفيذ الفعلي مع بقاء منطق الاستدعاء ثابتاً دون أي كسر.`
          }
        },
        {
          id: "sec-se-fund-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Software Engineering Mindset Recap",
            ar: "ملخص عقلية مهندس البرمجيات المحترف"
          },
          content: {
            en: `- **Sustainable Speed**: Clean modules & tests beat quick-and-dirty hacks decisively past week 6.
- **No Blind Deletions**: Apply \`git log\` / \`git blame\` (Chesterton's Fence) before pruning legacy behavior.
- **Intentional Technical Debt**: Shortcuts are acceptable ONLY when tracked deliberately with a payoff trigger and localized behind clean interfaces.`,
            ar: `- **السرعة المستدامة**: النظافة الهندسية والاختبارات تهزمان الترقيع العشوائي بوضوح مع نمو المشروع.
- **احترام السياق القديم**: راجع سجل التغييرات قبل حذف أي قيد غير مألوف.
- **إدارة الديون التقنية**: الاختصار المؤقت يُقبل فقط عندما يُحصر خلف واجهة نظيفة ويُسجّل موعد سداده.`
          },
          questions: [
            {
              id: "chk-se-fund-s3-b",
              question: {
                en: "Why does investing in modular boundaries and automated tests slow down ONLY the first few weeks yet speed up every subsequent month?",
                ar: "لماذا يبدو الاستثمار في الحدود المعمارية والاختبارات أبطأ قليلاً في الأسابيع الأولى فقط ثم يسرّع العمل في جميع الأشهر التالية؟"
              },
              options: [
                { id: "a", text: { en: "Because compilers skip type checking once modularity reaches level five", ar: "لأن المترجمات تتوقف عن فحص الأنواع بعد الأسبوع الخامس" } },
                { id: "b", text: { en: "Because isolated changes avoid cascading bugs and manual regression testing", ar: "لأن عزل المكونات يمنع انتشار الأعطال ويوفر إعادة الاختبار اليدوي المتكرر" } },
                { id: "c", text: { en: "Because tests execute solely in browser CSS stylesheets", ar: "لأن الاختبارات تعمل تلقائياً داخل ملفات تنسيق CSS فقط" } },
                { id: "d", text: { en: "Because Git repositories automatically erase old branches weekly", ar: "لأن مستودعات Git تحذف الفروع القديمة تلقائياً كل أسبوع" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Without modularity and tests, cumulative accidental complexity slows every edit as fear of silent regressions grows.",
                ar: "مع غياب الاختبارات والتماسك، يتراكم التعقيد الخفي ويُبطئ كل إضافة جديدة خوفاً من كسر أجزاء أخرى."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-oop-abstraction-interfaces": [
    {
      id: "sess-oop-dip-composition-ports",
      title: {
        en: "Dependency Inversion, Composition vs Inheritance & Ports/Adapters",
        ar: "عكس الاعتمادية، التركيب مقابل الوراثة، وبناء المنافذ والمحولات"
      },
      description: {
        en: "Graduate from rigid inheritance hierarchies to flexible composition over interfaces, invert high-level policy dependencies safely, and design swappable Ports & Adapters.",
        ar: "انتقل من هياكل الوراثة الصلبة إلى التركيب المرن عبر الواجهات، واعكس اتجاه الاعتمادية لحماية سياسات العمل، وصمّم منافذ ومحولات قابلة للتبديل بسهولة."
      },
      objectives: {
        en: [
          "Explain why Composition ('has-a') scales better than deep Inheritance ('is-a') when behaviors combine",
          "Apply Dependency Inversion (DIP) so domain logic depends on role interfaces rather than concrete SDKs",
          "Refactor tight concrete vendor imports into lightweight Port interfaces and Adapter classes"
        ],
        ar: [
          "تفسير لماذا يتفوق التركيب ('has-a') على الوراثة العميقة ('is-a') عند تعدد السمات",
          "تطبيق مبدأ عكس الاعتمادية DIP بحيث تعتمد قواعد العمل على الواجهات لا التنفيذات المحسوسة",
          "إعادة هيكلة الاعتماديات الخارجية الصلبة إلى منافذ Interfaces ومحولات قابلة للاستبدال"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Refactoring Guru: Favor Composition Over Inheritance",
          url: "https://refactoring.guru/design-patterns/bridge",
          type: "article",
          source: "Refactoring Guru",
          category: "OOP Design",
          language: "bilingual",
          description: {
            en: "Avoiding combinatorial class explosion by composing independent interface strategies.",
            ar: "تفادي انفجار عدد الفئات المشتقة باستخدام التركيب عبر الواجهات."
          }
        },
        {
          title: "Microsoft Learn: Dependency Inversion & Interfaces in OOP",
          url: "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles#dependency-inversion",
          type: "documentation",
          source: "Microsoft Learn",
          category: "Architecture",
          language: "bilingual",
          description: {
            en: "Practical architectural guidance on inverting infrastructure dependencies with C#/.NET interfaces.",
            ar: "إرشادات عملية لتطبيق مبدأ عكس الاعتمادية وعزل البنية التحتية."
          }
        }
      ],
      sections: [
        {
          id: "sec-oop-abs-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Why Deep Inheritance Fragilely Explodes & How Composition Wins",
            ar: "لماذا تنهار الوراثة العميقة وكيف يحقق التركيب المرونة؟"
          },
          content: {
            en: `Inheritance works smoothly for tiny 2-level models, yet mixing orthogonal behaviors creates a **Cartesian Class Explosion**: imagine combining \`3 payment types * 3 receipt formats * 2 audit modes = 18 subclasses\`!

### 1. Composition + Interface Injection
Instead of subclassing every combination, hold **small focused interfaces as constructor dependencies** inside the service:
\`\`\`text
CheckoutService ---> IPaymentGateway  <--- StripeAdapter / PayPalAdapter
                ---> IReceiptSender   <--- EmailSender / SmsSender
\`\`\`
Look at the arrows: both \`CheckoutService\` (high-level domain logic) and \`StripeAdapter\` (low-level HTTP glue) depend on the **abstraction \`IPaymentGateway\`**, never vice versa! That flips dependency coupling (**Dependency Inversion Principle**).

### 2. Zero-Touch Vendor Replacement
When legal/finance asks to support PayMob or Fawry next quarter, you write **zero edits inside \`CheckoutService\`** - simply register a new adapter implementing \`IPaymentGateway\` and pass unit tests via an in-memory \`FakeGateway\`.`,
            ar: `تنجح الوراثة في الأشجار البسيطة، لكنها تنفجر عددياً عند دمج صفات مستقلة: تخيّل الحاجة إلى \`3 طرق دفع * 3 أنواع فواتير * 2 وضع تدقيق = 18 فئة فرعية\`!

### 1. التركيب وحقن الواجهات (Composition & DIP)
بدلاً من وراثة كل توليفة، تحقن الخدمة **واجهات صغيرة محددة** عبر المُنشئ:
- تعتمد خدمة الدفع \`CheckoutService\` على واجهة \`IPaymentGateway\` وليس على مكتبة Stripe مباشرة.
- بينما تنفّذ الفئة الخارجية \`StripeAdapter\` نفس الواجهة \`IPaymentGateway\`.
هكذا ينعكس سهم الاعتمادية (Dependency Inversion)، وتبقى قواعد العمل محمية بالكامل!

### 2. استبدال المزوّد دون مساس بجوهر التطبيق
عند إضافة بوابة دفع جديدة مثل Fawry أو PayMob لاحقاً، تكتب محولاً جديداً ينفذ نفس الواجهة فقط دون لمس سطر واحد داخل \`CheckoutService\`, مع اختبارها فوريًا عبر \`FakeGateway\` سريع في الذاكرة.`
          }
        },
        {
          id: "sec-oop-abs-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Inverting Payment Dependencies Using Constructor Ports & Adapters",
            ar: "تطبيق عكس الاعتمادية عبر المنافذ والمحولات في الكود"
          },
          codeLanguage: "typescript",
          codeSnippet: `export interface PaymentPort {
  charge(customerId: string, cents: number): Promise<{ txId: string }>;
}

export class OrderProcessor {
  // High-level policy depends ONLY on the abstract Port contract
  constructor(private readonly payments: PaymentPort) {}

  async placeOrder(customerId: string, totalCents: number): Promise<string> {
    if (totalCents <= 0) throw new Error("Amount must be positive");
    const receipt = await this.payments.charge(customerId, totalCents);
    return receipt.txId;
  }
}

// Fast unit-test Double (zero network, instant run)
class InMemoryPaymentFake implements PaymentPort {
  async charge(customerId: string, cents: number) {
    return { txId: \`fake-\${customerId}-\${cents}\` };
  }
}

new OrderProcessor(new InMemoryPaymentFake()).placeOrder("u1", 2500).then(console.log);`,
          expectedOutput: `fake-u1-2500`,
          content: {
            en: `See why this design passes senior architecture reviews immediately:
1. \`OrderProcessor\` imports ZERO vendor HTTP clients, ZERO SQL drivers, and ZERO secrets - keeping its domain invariants pure and tiny.
2. Testing \`OrderProcessor\` takes sub-millisecond memory execution using \`InMemoryPaymentFake\` cleanly implementing \`PaymentPort\` without spinning up Stripe sandboxes.`,
            ar: `لاحظ قوة هذا التصميم المعماري:
1. الفئة \`OrderProcessor\` لا تستورد أي عميل HTTP ولا أي مزوّد خارجي؛ فهي مختصرة وبسيطة وقابلة للقراءة.
2. يمكنك اختبارها في جزء من الثانية داخل اختبارات الوحدة عبر \`InMemoryPaymentFake\` الذي ينفّذ عقد \`PaymentPort\` دون اتصال شبكة حقيقي.`
          },
          questions: [
            {
              id: "chk-oop-abs-s3-a",
              question: {
                en: "Which dependency layout strictly follows the Dependency Inversion Principle (DIP)?",
                ar: "أي بنية اعتمادية تطبق مبدأ عكس الاعتمادية (DIP) بشكل صحيح؟"
              },
              options: [
                { id: "a", text: { en: "Both OrderService and StripeAdapter depend on IPaymentPort interface", ar: "اعتماد كل من OrderService وStripeAdapter على واجهة IPaymentPort" } },
                { id: "b", text: { en: "OrderService calls static StripeHttpSdk.post() directly inside domain math", ar: "استدعاء StripeHttpSdk.post() الساكن مباشرة داخل منطق التسعير" } },
                { id: "c", text: { en: "IPaymentPort holds hardcoded SQL connection strings in public fields", ar: "احتواء واجهة IPaymentPort على نصوص اتصال SQL داخل خصائصها" } },
                { id: "d", text: { en: "Subclasses duplicate OrderService math via multiple inheritance chains", ar: "نسخ منطق OrderService في كل فئة فرعية عبر وراثة متعددة" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "DIP places the interface contract in the core domain so both domain policy and low-level vendor adapters conform to the abstract contract.",
                ar: "يضع مبدأ DIP عقد الواجهة في الطبقة الأساسية فتعتمد عليه السياسة العليا والمحول الخارجي دون ارتباط متبادل مباشر."
              }
            }
          ]
        },
        {
          id: "sec-oop-abs-s3-lab",
          type: "interactive",
          interactiveModuleId: "oop-dispatch-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Tracing Interface Polymorphism Across Port Adapters",
            ar: "المختبر التفاعلي: تتبّع التوجيه المتعدد عبر المحولات المختلفة"
          },
          content: {
            en: `Inspect the OOP Dispatch Visualizer above:
- Switch between concrete adapter subclasses held behind a shared base interface reference.
- Observe how caller code issues the identical abstract method call while dynamic \`vtable\` lookup dispatches directly to the injected adapter implementation!`,
            ar: `تفاعل مع محاكي التوجيه المتعدد أعلاه:
- بدّل بين المحولات المشتقة المختلفة المخزنة خلف مرجع الواجهة الواحدة.
- شاهد كيف يستدعي المكون الأعلى نفس التوقيع بينما يوجّه \`vtable\` التنفيذ تلقائياً نحو المحول المحقون.`
          }
        },
        {
          id: "sec-oop-abs-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Abstraction & Interface Architecture Summary",
            ar: "خلاصة التجريد وعزل الاعتماديات"
          },
          content: {
            en: `- **Composition over Inheritance**: Assemble behaviors dynamically via small injected role interfaces rather than rigid multi-level trees.
- **No Leaky Interfaces**: Never leak vendor SQL exceptions or internal HTTP status names out through clean domain Port signatures.
- **Testability Bonus**: Ports & Adapters let every unit test inject deterministic in-memory fakes.`,
            ar: `- **التركيب قبل الوراثة**: اجمع القدرات المرنة عبر حقن واجهات صغيرة بدلاً من سلاسل وراثة عميقة.
- **منع التسرب المعماري**: لا تمرّر استثناءات SQL أو رموز HTTP الخاصة بمزود معين خارج واجهة المنفذ.
- **سهولة الاختبار**: توفر المنافذ إمكانية تمرير بدائل ذاكرية سريعة في الاختبارات.`
          },
          questions: [
            {
              id: "chk-oop-abs-s3-b",
              question: {
                en: "Why can designing a 4-level class inheritance hierarchy for Notification types (Email, SMS, Push) x Urgency x Encryption trigger maintenance pain?",
                ar: "لماذا يسبب بناء شجرة وراثة من 4 مستويات لدمج (نوع التنبيه × الأولوية × التشفير) أزمة في الصيانة؟"
              },
              options: [
                { id: "a", text: { en: "Because combining independent axes causes exponential subclass explosion", ar: "لأن دمج المحاور المستقلة بالوراثة يسبّب انفجاراً أسياً في عدد الفئات" } },
                { id: "b", text: { en: "Because TypeScript prohibits classes from declaring more than one field", ar: "لأن TypeScript تمنع الفئات من امتلاك أكثر من حقل واحد" } },
                { id: "c", text: { en: "Because composition cannot invoke constructors cleanly at runtime", ar: "لأن أسلوب التركيب يعجز عن استدعاء المُنشئات وقت التشغيل" } },
                { id: "d", text: { en: "Because vtable dispatch deletes interface implementations on each edit", ar: "لأن جدول vtable يحذف تنفيذات الواجهات عند كل تعديل" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Multiplying axes in an inheritance tree forces distinct subclasses like UrgentEncryptedEmailNotification instead of composing Channel + Formatter + Encryptor roles cleanly.",
                ar: "تضرب الوراثة المحاور ببعضها فتظهر عشرات الفئات المتشابهة، بينما يفصل التركيب كل دور في واجهة مستقلة تُجمع بمرونة."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-os-io-management": [
    {
      id: "sess-os-io-nvme-zerocopy-epoll",
      title: {
        en: "Zero-Copy (`sendfile`), NVMe Queues, Async `io_uring` & RAID",
        ar: "النقل الصفري `sendfile`، طوابير NVMe المتوازية، `io_uring`، ومصفوفات RAID"
      },
      description: {
        en: "Scale I/O subsystems beyond classic DMA: eliminate redundant kernel-to-user RAM copies with sendfile(), exploit deep parallel NVMe submission queues and Linux io_uring, and balance RAID redundancy.",
        ar: "وسّع فهم أنظمة الإدخال والإخراج لما بعد DMA: ألغِ النسخ المتكرر بين النواة والمستخدم عبر sendfile()، واستفد من طوابير NVMe المتوازية وio_uring ومستويات RAID."
      },
      objectives: {
        en: [
          "Count user/kernel copy eliminations when comparing standard `read()+write()` vs zero-copy `sendfile()`",
          "Explain why NVMe replaces single legacy SATA queues with 64K multi-core lock-free submission queues",
          "Contrast RAID 0 (striping speed), RAID 1 (mirror redundancy), and RAID 5/6 (distributed parity)"
        ],
        ar: [
          "مقارنة عدد عمليات النسخ بين النواة والمستخدم في `read()+write()` مقابل النقل الصفري `sendfile()`",
          "شرح تفوق NVMe عبر آلاف طوابير الإرسال المتوازية مقارنة بطابور SATA الأحادي",
          "التمييز بين مستويات RAID 0 للسرعة وRAID 1 للنسخ المتطابق وRAID 5 للتكافؤ الموزع"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Linux Man Pages: sendfile(2) Zero-Copy Transfer",
          url: "https://man7.org/linux/man-pages/man2/sendfile.2.html",
          type: "documentation",
          source: "Linux man7",
          category: "OS I/O",
          language: "bilingual",
          description: {
            en: "Kernel documentation explaining direct page-cache-to-socket DMA transfers.",
            ar: "توثيق نواة لينكس لآلية النقل الصفري من مخزن الصفحات للمقبس مباشرة."
          }
        },
        {
          title: "Kernel.org: Efficient IO with io_uring",
          url: "https://kernel.dk/io_uring.pdf",
          type: "documentation",
          source: "Kernel.org",
          category: "Async Kernel I/O",
          language: "bilingual",
          description: {
            en: "Design paper on shared ring buffers eliminating per-operation syscall traps.",
            ar: "ورقة تصميم الحلقات المشتركة في io_uring لتقليص نداءات النظام."
          }
        }
      ],
      sections: [
        {
          id: "sec-os-io-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "High-Throughput Kernel I/O: Zero-Copy, `io_uring`, NVMe & RAID",
            ar: "الأداء الفائق في الإدخال والإخراج: النقل الصفري وNVMe وRAID"
          },
          content: {
            en: `Serving gigabits per second of video or static files breaks down if the CPU spends every clock cycle **shuffling identical bytes back and forth between Kernel Space and User Space**.

### 1. Traditional \`read() + write()\` vs Zero-Copy \`sendfile()\`
- **Traditional path**: \`4\` context switches + \`4\` data transfers (Disk -> Kernel Page Cache via DMA -> **CPU copies to User buffer** -> **CPU copies back to Kernel Socket Buffer** -> NIC via DMA). If you don't mutate the video bytes in user space, both CPU copies are pure waste!
- **Zero-Copy (\`sendfile()\` / \`splice\`)**: Tells the kernel to point the NIC DMA engine straight at the Page Cache descriptor! CPU byte copies drop to **zero**.

### 2. NVMe Parallel Queues & Shared Ring Buffers (\`io_uring\`)
Legacy SATA disks exposed **1 queue of 32 commands**, creating heavy spinlock contention across 64-core servers. **NVMe** sits directly on PCIe lanes supporting **up to 64K independent queues per controller** (one private lockless Submission + Completion pair per CPU core). Modern Linux **\`io_uring\`** shares circular ring buffers between user space and kernel, letting apps submit 100 disk/network requests in a single batched check!

### 3. Essential RAID Trade-offs
| Level | Mechanism | Fault Tolerance |
| :--- | :--- | :--- |
| **RAID 0** | Striping blocks across disks | **Zero** (1 disk failure destroys entire array) |
| **RAID 1** | 100% Mirroring across disks | Survives 1 failure (50% capacity efficiency) |
| **RAID 5** | Striping + single distributed Parity | Survives 1 failure (N - 1 usable capacity) |`,
            ar: `عند بث آلاف الملفات بسرعة غيغابت في الثانية، ينهار الخادم إذا انشغل المعالج بنسخ نفس البايتات ذهاباً وإياباً بين ذاكرة النواة وذاكرة المستخدم.

### 1. القراءة التقليدية مقابل النقل الصفري \`sendfile()\`
- **المسار التقليدي**: يتطلب **4 تبديلات وضع** ونسخاً مزدوجاً عبر المعالج من مخزن النواة إلى المستخدم ثم إعادته لمقبس الشبكة، رغم أن الخادم لم يعدل محتوى الملف!
- **النقل الصفري (\`sendfile\`)**: ينقل وصف صفحات الملف في الكاش مباشرة إلى متحكم كرت الشبكة عبر DMA؛ فينخفض نسخ المعالج إلى **صفر**.

### 2. طوابير NVMe وحلقات \`io_uring\` المشتركة
دعمت أقراص SATA القديمة طابوراً واحداً بـ 32 أمراً يسبّب تزاحماً بين الأنوية، أما **NVMe** عبر PCIe فتوفر عشرات الآلاف من الطوابير المستقلة (طابور خاص لكل نواة). وبالمثل تتيح آلية **\`io_uring\`** إيداع عشرات الطلبات في حلقة ذاكرة مشتركة دون الحاجة لمقاطعة \`syscall\` لكل طلب منفرد.

### 3. مقارنة مستويات RAID
- **RAID 0**: تقسيم شرائح للسرعة القصوى بدون أي حماية (تعطل قرص يضيع الكل).
- **RAID 1**: نسخ مرآتي متطابق بنصف السعة مع حماية كاملة.
- **RAID 5**: توزيع التكافؤ على الأقراص لتحمّل فشل قرص واحد بسعة \`N - 1\`.`
          }
        },
        {
          id: "sec-os-io-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Modeling Transfer Copy Cycles & RAID Parity Recovery Math",
            ar: "نمذجة كلفة النسخ الصفري وحساب تكافؤ XOR في RAID 5"
          },
          codeLanguage: "python",
          codeSnippet: `# RAID 5 XOR Parity Recovery Simulation (4-disk stripe: D1, D2, D3, Parity)
d1, d2, d3 = 0b10101100, 0b01010011, 0b11110000
parity = d1 ^ d2 ^ d3

# Suppose Disk 2 dies completely! Reconstruct D2 purely from D1, D3, Parity:
reconstructed_d2 = d1 ^ d3 ^ parity
print("Original D2:", bin(d2), "Rebuilt D2:", bin(reconstructed_d2), "Exact match?", d2 == reconstructed_d2)`,
          expectedOutput: `Original D2: 0b1010011 Rebuilt D2: 0b1010011 Exact match? True`,
          content: {
            en: `Notice the mathematical beauty powering **RAID 5 parity recovery**:
- Because \`X XOR X = 0\` and \`X XOR 0 = X\`, storing \`P = D1 XOR D2 XOR D3\` lets you drop **ANY single drive** (\`D1\`, \`D2\`, \`D3\`, or \`P\` itself!) and recompute exact missing bits cleanly via XOR of surviving drives.
- However, if a **second drive fails during multi-terabyte RAID 5 rebuild**, unrecoverable data loss occurs - why production clusters favor RAID 6 (dual parity) or RAID 10!`,
            ar: `تأمّل بساطة الرياضيات التي يقوم عليها تعافي **RAID 5**:
- لأن \`X XOR X = 0\`، فإن تخزين بت التكافؤ \`P = D1 XOR D2 XOR D3\` يسمح بتعطل **أي قرص واحد** وإعادة بناء كامل بياناته بدقة متناهية من الأقراص الباقية.
- لكن تعطل قرص ثانٍ أثناء إعادة البناء يسبب فقداناً كاملاً للبيانات؛ لذا تُفضّل مراكز البيانات اليوم RAID 6 أو RAID 10.`
          },
          questions: [
            {
              id: "chk-os-io-s3-a",
              question: {
                en: "Why does `sendfile()` significantly drop CPU utilization compared to `read()` + `write()` on a static file server?",
                ar: "لماذا يخفض نداء `sendfile()` استهلاك المعالج بشكل واضح مقارنة بـ `read() + write()` في خادم ملفات ثابتة؟"
              },
              options: [
                { id: "a", text: { en: "It compresses TLS certificates directly inside L1 instruction registers", ar: "يضغط شهادات التشفير مباشرة داخل سجلات تعليمات L1" } },
                { id: "b", text: { en: "It bypasses OS file permissions checks across all root directories", ar: "يتجاوز فحوصات صلاحيات الملفات عبر مجلدات الجذر" } },
                { id: "c", text: { en: "It skips copying file bytes into user space and back to kernel buffers", ar: "يلغي نسخ بايتات الملف إلى ذاكرة المستخدم ثم إعادتها لمخازن النواة" } },
                { id: "d", text: { en: "It permanently pins files inside CPU ALU arithmetic latches", ar: "يثبّت الملفات دائماً داخل بوابات ALU الحسابية" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "`sendfile()` routes kernel page-cache buffers directly to NIC DMA descriptors in kernel space, avoiding redundant user/kernel RAM copies and halving context switches.",
                ar: "يرسل `sendfile()` مؤشرات صفحات الكاش مباشرة لبطاقة الشبكة عبر DMA في مساحة النواة دون تحميل البيانات لفضاء المستخدم."
              }
            }
          ]
        },
        {
          id: "sec-os-io-s3-lab",
          type: "interactive",
          interactiveModuleId: "cpu-cycle-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Bus Cycles, DMA Transfers & Trap Overhead",
            ar: "المختبر التفاعلي: تكلفة نداءات النظام وتبديل الوضع في الإدخال والإخراج"
          },
          content: {
            en: `Use the CPU Cycle Visualizer to verify kernel trap costs:
- Notice how **each individual \`read()\` syscall** must stall user execution, transition CPU privilege mode, and reload register contexts.
- Contrast this with **DMA + ring batching (\`io_uring\`)**: hardware engines move large buffers directly in DRAM without CPU byte-by-byte work!`,
            ar: `استخدم محاكي دورات المعالج لمراقبة تكلفة الانتقال بين الأوضاع:
- لاحظ أن كل نداء \`read()\` منفرد يتطلب تعليق الشيفرة والانتقال لوضع النواة واستعادة السجلات.
- قارن ذلك بالوصول المباشر **DMA** والدفعات المجمعة في الحلقات المشتركة التي تحرّر المعالج تماماً.`
          }
        },
        {
          id: "sec-os-io-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Modern I/O Scaling & Storage Reliability Checklist",
            ar: "خلاصة أداء الإدخال والإخراج وموثوقية التخزين"
          },
          content: {
            en: `- **Minimize Mode Traps & Copies**: Prefer zero-copy (\`sendfile\`) and batched shared-ring I/O (\`io_uring\`) for high-throughput servers.
- **NVMe Concurrency**: Multi-queue PCIe controllers scale cleanly across 64+ CPU cores without single-queue locks.
- **RAID != Backup**: RAID protects availability against single hardware disk failure; it NEVER protects against accidental \`DELETE\` or ransomware - keep offline immutable backups.`,
            ar: `- **تقليل النسخ والنداءات**: اعتمد النقل الصفري (\`sendfile\`) والدفعات المشتركة (\`io_uring\`) عند الأحمال الشبكية الكبيرة.
- **توازي NVMe**: تتوسع طوابير NVMe مع عدد أنوية المعالج دون قفل مركزي واحد.
- **RAID ليس نسخة احتياطية**: يحمي RAID من تعطل القرص المادي فقط، ولا يحمي من الحذف العرضي أو الفدية.`
          },
          questions: [
            {
              id: "chk-os-io-s3-b",
              question: {
                en: "Which RAID level gives striped read throughput with zero redundancy, causing full volume loss if just 1 disk dies?",
                ar: "أي مستوى من مستويات RAID يوفر سرعة تقسيم قصوى دون أي تكرار، فيؤدي تعطل قرص واحد لفقدان المصفوفة كلها؟"
              },
              options: [
                { id: "a", text: { en: "RAID 0", ar: "RAID 0" } },
                { id: "b", text: { en: "RAID 1", ar: "RAID 1" } },
                { id: "c", text: { en: "RAID 5", ar: "RAID 5" } },
                { id: "d", text: { en: "RAID 6", ar: "RAID 6" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "RAID 0 stripes data blocks purely for aggregate throughput with zero parity or mirroring overhead, sacrificing all drive fault tolerance.",
                ar: "يقسّم RAID 0 البيانات دون أي نسخ احتياطي أو بت تكافؤ؛ لذا تعطل أي قرص يفقد كل البيانات."
              }
            }
          ]
        }
      ]
    }
  ]
};
