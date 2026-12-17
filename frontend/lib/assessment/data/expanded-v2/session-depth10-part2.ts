import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 01. sess-boa-monotonic-predicate (need 1)
  {
    id: "V2-D10B-001",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-monotonic-predicate",
    domain: "Algorithms",
    topic: "Binary Search on Answer",
    subtopic: "Infeasible Sentinel Initialization",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 0,
    codeSnippet: "int lo = 1, hi = maxCap, ans = hi;\nwhile (lo <= hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (ok(mid)) { ans = mid; hi = mid - 1; }\n  else { lo = mid + 1; }\n}\nreturn ans;",
    codeLanguage: "cpp",
    question: {
      en: "In this minimization Binary Search on Answer, what silent bug occurs if NO candidate in `[1, maxCap]` actually satisfies `ok(mid)`?",
      ar: "في هذا البحث الثنائي على الإجابة لإيجاد القيمة الصغرى، ما الخطأ الصامت الذي يحدث إذا لم يحقق أي مرشح في `[1, maxCap]` الشرط `ok(mid)`؟"
    },
    correct: {
      en: "It returns maxCap even though ok(maxCap) is actually false",
      ar: "تُرجع الدالة maxCap رغم أن ok(maxCap) تعطي false فعليا"
    },
    distractors: [
      {
        en: "The while loop enters an infinite stall because lo equals hi before updating",
        ar: "تدخل حلقة while في توقف لا نهائي لأن lo يساوي hi قبل تحديث المتغير"
      },
      {
        en: "Integer division truncates mid below 1 and triggers out-of-bounds array reads",
        ar: "يقتطع القسمة الصحيحة قيمة mid دون 1 مما يسبب قراءة خارج حدود المصفوفة"
      },
      {
        en: "Setting hi = mid - 1 reverses monotonicity and returns the largest invalid cap",
        ar: "يعكس تعيين hi = mid - 1 الرتابة ويعيد أكبر قيمة غير صالحة بدلا من الصغرى"
      }
    ],
    explanation: {
      en: "Initializing `ans = hi` assumes `hi` is guaranteed feasible; if `ok(mid)` never triggers, `ans` stays `hi` instead of returning a sentinel like `-1`.",
      ar: "تهيئة `ans = hi` تفترض صلاحية `hi` مسبقا، وإلا سيعود `maxCap` كإجابة صحيحة زائفة بدلا من `-1`."
    }
  },

  // 02. sess-boa-minimax (need 2)
  {
    id: "V2-D10B-002",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Algorithms",
    topic: "Minimax & Ternary Search",
    subtopic: "Plateau Failure in Ternary Search",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why can standard Ternary Search (`if f(m1) < f(m2) hi = m2; else lo = m1`) fail to find the global minimum on a function containing flat horizontal plateaus?",
      ar: "لماذا قد يفشل البحث الثلاثي القياسي (`if f(m1) < f(m2) hi = m2; else lo = m1`) في إيجاد القيمة الصغرى العامة لدالة تحوي أجزاء مسطحة ثابتة؟"
    },
    correct: {
      en: "Equal values f(m1) == f(m2) give no hint which side holds the true valley",
      ar: "تساوي f(m1) == f(m2) لا يكشف في أي جانب تقع القيمة الصغرى"
    },
    distractors: [
      {
        en: "Floating-point thirds always overshoot integer coordinates when slope equals zero",
        ar: "تتجاوز الأثلاث العائمة الإحداثيات الصحيحة دائما عندما يساوي الميل صفرا"
      },
      {
        en: "Flat segments reverse concavity so m1 and m2 diverge outside the original interval",
        ar: "تعكس المقاطع المسطحة التقعر فتبتعد m1 و m2 خارج حدود المجال الأصلي"
      },
      {
        en: "Comparing m1 against m2 requires computing exact derivatives on every iteration step",
        ar: "تتطلب مقارنة m1 مع m2 حساب المشتقات الدقيقة في كل خطوة تكرار"
      }
    ],
    explanation: {
      en: "Ternary Search requires strict unimodality (strictly decreasing then strictly increasing, or at most a single point/minimum plateau) because `f(m1) == f(m2)` across a wider flat step could eliminate the true minimum.",
      ar: "يشترط البحث الثلاثي رتابة صارمة قبل القاع وبعده، لأن تساوي القيمتين على سطح مستو قد يحذف النطاق الحاوي للقاع الحقيقي."
    }
  },
  {
    id: "V2-D10B-003",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Algorithms",
    topic: "Minimax & Ternary Search",
    subtopic: "Maximum Average Subarray Check",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "To maximize the average value across any contiguous subarray of length at least `K`, how does `ok(X)` verify a candidate average `X` in `O(N)` time?",
      ar: "لتعظيم المتوسط الحسابي لأي مصفوفة فرعية متصلة بطول لا يقل عن `K`، كيف تتحقق `ok(X)` من صلاحية المتوسط المرشح `X` في زمن `O(N)`؟"
    },
    correct: {
      en: "Subtract X from each item and check for a length >= K subarray with sum >= 0",
      ar: "طرح X من كل عنصر وفحص وجود مصفوفة فرعية بطول >= K ومجموعها >= 0"
    },
    distractors: [
      {
        en: "Run sliding window of exact fixed size K while tracking the global maximum element",
        ar: "تشغيل نافذة منزلقة بحجم ثابت K مع تتبع أكبر عنصر عام داخل المصفوفة"
      },
      {
        en: "Sort prefix averages and binary search the K-th smallest difference between endpoints",
        ar: "فرز متوسطات البادئات والبحث الثنائي عن أصغر فرق من الرتبة K بين الأطراف"
      },
      {
        en: "Partition the array greedily whenever the running element falls strictly below X",
        ar: "تقسيم المصفوفة جشعيا كلما هبط العنصر الجاري دون قيمة X مباشرة"
      }
    ],
    explanation: {
      en: "Since `(a[l] + ... + a[r]) / (r - l + 1) >= X` iff `sum(a[i] - X) >= 0`, prefix sums plus a running minimum prefix `minPref` up to `r - K` check feasibility in `O(N)`.",
      ar: "تتحول المتباينة إلى فحص وجود مجموع جزئي غير سالب بعد طرح `X` من العناصر، وهو ما يُحسم بمجاميع البادئات وأدنى بادئة سابقة بزمن `O(N)`."
    }
  },

  // 03. sess-srt-quadratic (need 2)
  {
    id: "V2-D10B-004",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-quadratic",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Insertion Sort & Inversion Count",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "For an array of `N` elements containing `I` inversions (`i < j` with `A[i] > A[j]`), what exact work does standard Insertion Sort perform?",
      ar: "لمصفوفة طولها `N` وتحوي `I` انقلابا (`i < j` مع `A[i] > A[j]`)، ما مقدار العمل الدقيق لخوارزمية الفرز بالإدراج Insertion Sort؟"
    },
    correct: {
      en: "Exactly I element shifts, yielding O(N + I) total time",
      ar: "إزاحة I عنصرا بالضبط، بزمن كلي قدره O(N + I)"
    },
    distractors: [
      {
        en: "At most N - 1 element shifts regardless of how many inversions exist initially",
        ar: "إزاحة N - 1 عنصرا على الأكثر بصرف النظر عن عدد الانقلابات الأولية"
      },
      {
        en: "Exactly N * log2(I + 1) comparisons because binary shifts reduce inner loop passes",
        ar: "إجراء N * log2(I + 1) مقارنة لأن الإزاحة الثنائية تقلص دورات الحلقة الداخلية"
      },
      {
        en: "Always O(I^2) operations because fixing one inversion creates new inverted pairs",
        ar: "زمن O(I^2) دائما لأن إصلاح انقلاب واحد يولد أزواجا معكوسة جديدة"
      }
    ],
    explanation: {
      en: "Each inner-loop shift swaps an out-of-order adjacent pair and removes exactly one inversion, so total shifts equal `I` and runtime is `Theta(N + I)`.",
      ar: "كل خطوة إزاحة داخلية تصلح زوجا متجاورا معكوسا وتزيل انقلابا واحدا، لذا يطابق عدد الإزاحات عدد الانقلابات `I`."
    }
  },
  {
    id: "V2-D10B-005",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-quadratic",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Write Cost: Selection vs Insertion",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "You must sort `N = 2,000` large structs stored on flash/EEPROM memory where writes wear out hardware fast while reads are cheap. Why pick Selection Sort over Insertion Sort?",
      ar: "تحتاج لفرز `N = 2,000` سجل كبير على ذاكرة Flash/EEPROM حيث الكتابة مكلفة وتستهلك العتاد بينما القراءة رخيصة. لماذا تفضل Selection Sort على Insertion Sort؟"
    },
    correct: {
      en: "Selection Sort performs at most O(N) writes versus O(N^2) in Insertion Sort",
      ar: "ينفذ Selection Sort كتابات O(N) كحد أقصى مقابل O(N^2) في Insertion Sort"
    },
    distractors: [
      {
        en: "Selection Sort skips comparisons entirely whenever consecutive elements are sorted",
        ar: "يتخطى Selection Sort المقارنات كليا متى كانت العناصر المتجاورة مرتبة"
      },
      {
        en: "Selection Sort preserves relative order of duplicate structs without extra buffers",
        ar: "يحافظ Selection Sort على الترتيب النسبي للسجلات المكررة دون ذاكرة إضافية"
      },
      {
        en: "Insertion Sort allocates an auxiliary heap array that doubles flash write counts",
        ar: "يحجز Insertion Sort مصفوفة مساعدة تضاعف عدد عمليات الكتابة على الذاكرة"
      }
    ],
    explanation: {
      en: "Selection Sort scans in read-only fashion to find each minimum and writes at most once per pass (`<= N - 1` swaps), whereas Insertion Sort may shift `O(N^2)` elements.",
      ar: "يبحث الفرز بالاختيار قراءة فقط ولا يبدل إلا مرة واحدة كل دورة (`<= N - 1` تبديلات)، بينما يزيح الإدراج حتى `O(N^2)`."
    }
  },

  // 04. sess-srt-merge-quick (need 1)
  {
    id: "V2-D10B-006",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-merge-quick",
    domain: "Algorithms",
    topic: "Merge & Quicksort",
    subtopic: "Quicksort Tail-Call Stack Bound",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does production Quicksort guarantee `O(log N)` worst-case recursion stack space even if unlucky pivots produce `1` vs `N - 1` splits?",
      ar: "كيف يضمن Quicksort الإنتاجي مساحة مكدس استدعاء `O(log N)` في أسوأ الحالات حتى لو قسمت المحاور المصفوفة إلى `1` مقابل `N - 1`؟"
    },
    correct: {
      en: "Recurse only on the smaller partition and iterate over the larger one",
      ar: "الاستدعاء العودي للقسم الأصغر فقط وتكرار الحلقة للقسم الأكبر"
    },
    distractors: [
      {
        en: "Switch to Lomuto partitioning whenever recursion depth exceeds 16 stack frames",
        ar: "التبديل إلى تقسيم Lomuto متى تجاوز عمق الاستدعاء 16 إطارا في المكدس"
      },
      {
        en: "Allocate subarrays on the heap so recursive calls never consume stack frames",
        ar: "حجز المصفوفات الفرعية في الكومة Heap حتى لا تستهلك الاستدعاءات إطارات المكدس"
      },
      {
        en: "Choose the middle index element as pivot so both halves stay strictly balanced",
        ar: "اختيار العنصر الأوسط كمحور لضمان توازن النصفين تماما في كل مستوى"
      }
    ],
    explanation: {
      en: "Recursing on the smaller half guarantees partition size drops by at least half per stack frame (`<= log2(N)` frames), while a `while` loop handles the larger half in place.",
      ar: "بما أن القسم الأصغر لا يتجاوز نصف الحجم الحالي، فإن عمق المكدس لا يتعدى `log2(N)` بينما تُعالج الجهة الكبرى تكراريا."
    }
  },

  // 05. sess-srt-linear-stability (need 2)
  {
    id: "V2-D10B-007",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-linear-stability",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Counting Sort Sparse Range Trap",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "You need to sort `N = 500` integer user IDs whose values lie anywhere between `0` and `1,000,000,000`. Why is plain Counting Sort a poor choice here?",
      ar: "تحتاج لفرز `N = 500` معرف رقمي للمستخدمين تتراوح قيمها بين `0` و `1,000,000,000`. لماذا يُعد Counting Sort المباشر خيارا سيئا هنا؟"
    },
    correct: {
      en: "Its O(N + K) time and memory blow up with K = 10^9 buckets",
      ar: "يتضخم زمنه وذاكرته O(N + K) لاحتياجه إلى K = 10^9 خانة"
    },
    distractors: [
      {
        en: "Counting Sort becomes unstable whenever duplicate IDs exceed 100 entries",
        ar: "يفقد Counting Sort استقراره متى تجاوزت المعرفات المكررة 100 مدخل"
      },
      {
        en: "Prefix-sum accumulation overflows 64-bit integers once keys cross one million",
        ar: "يفيض تراكم مجاميع البادئات للأعداد 64-بت فور تجاوز المفاتيح حاجز المليون"
      },
      {
        en: "Counting Sort requires keys to be evenly spaced multiples of the input size",
        ar: "يشترط Counting Sort أن تكون المفاتيح مضاعفات منتظمة التباعد لحجم الدخل"
      }
    ],
    explanation: {
      en: "Counting Sort's `O(N + K)` complexity scales with the value universe `K = 10^9`, wasting gigabytes of memory and time compared to `O(N log N)` comparison sort (`~4,500` ops) or Radix Sort.",
      ar: "يعتمد تعقيد الفرز بالعد `O(N + K)` على مدى القيم `K` لا على `N` وحدها، مما يهدر الذاكرة والوقت عند `K = 10^9`."
    }
  },
  {
    id: "V2-D10B-008",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-linear-stability",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Signed Integers in LSD Radix Sort",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "A student runs unsigned byte-wise LSD Radix Sort directly on signed 32-bit two's-complement integers `[-5, 3, -1, 0]` and gets `[0, 3, -5, -1]`. What caused this bug?",
      ar: "طبق طالب فرز الجذور LSD بالبايت غير المؤشر مباشرة على أعداد صحيحة 32-بت بمتمم الاثنين `[-5, 3, -1, 0]` فحصل على `[0, 3, -5, -1]`. ما سبب الخلل؟"
    },
    correct: {
      en: "Negative numbers have MSB = 1 so unsigned sorting places them after positives",
      ar: "الأعداد السالبة تملك بت إشارة 1 فيضعها الفرز غير المؤشر بعد الموجبة"
    },
    distractors: [
      {
        en: "LSD Radix Sort flips relative order whenever the input size is a power of two",
        ar: "يعكس فرز الجذور LSD الترتيب النسبي كلما كان حجم المصفوفة من قوى الاثنين"
      },
      {
        en: "Two's-complement zero uses bit pattern 0xFFFFFFFF which sorts after every integer",
        ar: "يمثل الصفر في متمم الاثنين بالبتات 0xFFFFFFFF فيأتي بعد كل الأعداد الأخرى"
      },
      {
        en: "Processing least-significant bytes first discards carry bits from negative integers",
        ar: "معالجة البايتات الأقل أهمية أولا تهمل بتات الحمل من الأعداد السالبة"
      }
    ],
    explanation: {
      en: "In two's complement, negative values start with sign bit `1`, making them look larger than positives (`0...`) when treated as unsigned bytes; flipping the sign bit (`x ^ 0x80000000`) restores exact signed order.",
      ar: "في تمثيل متمم الاثنين يبدأ السالب ببت إشارة `1` فيبدو أكبر من الموجب كقيمة ثنائية خام، وعكس بت الإشارة (`x ^ 0x80000000`) يعيد الترتيب الصحيح."
    }
  },

  // 06. sess-grd-choice-exchange (need 2)
  {
    id: "V2-D10B-009",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-choice-exchange",
    domain: "Algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Weighted Completion Time Exchange",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Each job has processing time `p_i` and priority weight `w_i`. To minimize total weighted completion time `sum(w_i * C_i)`, what ordering does an Exchange Argument prove optimal?",
      ar: "لكل مهمة زمن تنفيذ `p_i` ووزن أهمية `w_i`. لتقليل مجموع أزمنة الإتمام الموزونة `sum(w_i * C_i)`، أي ترتيب يثبته برهان التبديل كحل أمثل؟"
    },
    correct: {
      en: "Sort descending by ratio w_i / p_i (equivalently w_A * p_B > w_B * p_A)",
      ar: "الفرز تنازليا حسب النسبة w_i / p_i (أي w_A * p_B > w_B * p_A)"
    },
    distractors: [
      {
        en: "Sort descending by difference w_i - p_i to balance weight gain against duration cost",
        ar: "الفرز تنازليا حسب الفرق w_i - p_i لموازنة مكسب الوزن مع كلفة المدة"
      },
      {
        en: "Sort ascending by product w_i * p_i so small low-impact jobs clear the queue early",
        ar: "الفرز تصاعديا حسب الجداء w_i * p_i لإخلاء الطابور من المهام الخفيفة مبكرا"
      },
      {
        en: "Sort descending strictly by w_i and break ties using larger processing duration p_i",
        ar: "الفرز تنازليا حسب الوزن w_i فقط وكسر التعادل باختيار المدة الأطول p_i"
      }
    ],
    explanation: {
      en: "Swapping adjacent jobs `A` and `B` changes total cost by `w_A * p_B - w_B * p_A`, proving `A` belongs before `B` iff `w_A / p_A > w_B / p_B`.",
      ar: "تبديل مهمتين متجاورتين `A` و `B` يغير التكلفة بمقدار `w_A * p_B - w_B * p_A`، مما يثبت أفضلية الترتيب حسب أعلى نسبة `w_i / p_i`."
    }
  },
  {
    id: "V2-D10B-010",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-choice-exchange",
    domain: "Algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Minimizing Lateness Counterexample",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "To minimize Maximum Lateness `max(finish_i - deadline_i)` across jobs, why does sorting by Shortest Duration (`p_i`) fail as a counterexample against Earliest Deadline First?",
      ar: "لتقليل أقصى تأخير `max(finish_i - deadline_i)` للمهام، لماذا يفشل الفرز حسب أقصر مدة (`p_i`) كمثال مضاد أمام الفرز حسب أبكر موعد تسليم؟"
    },
    correct: {
      en: "A short job with a loose deadline delays an urgent longer job past its due date",
      ar: "مهمة قصيرة بموعد مرن تؤخر مهمة أطول وأكثر إلحاحا فتتجاوز موعدها"
    },
    distractors: [
      {
        en: "Shortest Duration increases total idle CPU gaps whenever two jobs share deadlines",
        ar: "يزيد الفرز بأقصر مدة فجوات الخمول بين المهام متى تساوت مواعيد التسليم"
      },
      {
        en: "Processing shorter jobs first doubles the sum of completion times across all tasks",
        ar: "تنفيذ المهام الأقصر أولا يضاعف مجموع أزمنة الإتمام لكل المهام مجتمعة"
      },
      {
        en: "Shortest Duration violates Optimal Substructure whenever job durations exceed zero",
        ar: "ينتهك الفرز بأقصر مدة خاصية البنية المثلى متى تجاوزت مدد المهام الصفر"
      }
    ],
    explanation: {
      en: "For `(p=1, d=100)` and `(p=10, d=10)`, Shortest Duration runs `(1, 100)` first so `(10, 10)` finishes at `11` (`lateness = 1`), whereas Earliest Deadline First gets `lateness = 0`.",
      ar: "في المثال `(p=1, d=100)` و `(p=10, d=10)` يسبب تشغيل الأقصر أولا تأخيرا قدره `1` للمهمة المستعجلة، بينما يعطي أبكر موعد تسليم تأخيرا صفريا."
    }
  },

  // 07. sess-grd-scheduling-knapsack (need 2)
  {
    id: "V2-D10B-011",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-scheduling-knapsack",
    domain: "Algorithms",
    topic: "Greedy & Intervals",
    subtopic: "Interval Covering vs Activity Selection",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Unlike Activity Selection (maximize non-overlapping intervals by sorting end times), how does Greedy solve Minimum Interval Covering of target range `[0, T]`?",
      ar: "بخلاف اختيار الأنشطة (تعظيم الفترات غير المتداخلة بالفرز حسب النهاية)، كيف يحل الجشع مسألة تغطية النطاق `[0, T]` بأقل عدد من الفترات؟"
    },
    correct: {
      en: "Sort by start time and pick the interval reaching the furthest right <= curEnd",
      ar: "الفرز بالبداية واختيار الفترة الأبعد نهاية ضمن ما يبدأ <= curEnd"
    },
    distractors: [
      {
        en: "Sort by earliest end time and skip any interval whose start overlaps curEnd",
        ar: "الفرز بأبكر نهاية وتجاهل أي فترة تتقاطع بدايتها مع النهاية الحالية curEnd"
      },
      {
        en: "Always pick the single longest remaining interval regardless of uncovered gaps",
        ar: "اختيار أطول فترة متبقية دائما بغض النظر عن الفجوات غير المغطاة في النطاق"
      },
      {
        en: "Sort by shortest interval length first so boundary endpoints align cleanly",
        ar: "الفرز حسب أقصر طول فترة أولا لضمان تطابق نقاط الحدود دون فائض"
      }
    ],
    explanation: {
      en: "To cover `[0, T]` with minimal intervals, among all intervals starting at or before the current covered frontier `curEnd`, extending as far right as possible (`max end`) strictly dominates shorter choices.",
      ar: "لتغطية `[0, T]` بأقل عدد فترات، نأخذ من بين الفترات التي تغطي النقطة الحالية `curEnd` تلك التي تمد التغطية إلى أبعد نهاية يمينا."
    }
  },
  {
    id: "V2-D10B-012",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-scheduling-knapsack",
    domain: "Algorithms",
    topic: "Greedy & Intervals",
    subtopic: "Sweep-Line Tie-Breaking at Endpoints",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "When finding minimum conference rooms via a sweep line (`+1` at `start`, `-1` at `end`) where one meeting ends at `t = 5` and another starts at `t = 5` (can reuse room), what tie-breaking order is required?",
      ar: "عند حساب أقل عدد قاعات اجتماعات بمسح الأحداث (`+1` عند `start` و `-1` عند `end`) إذا انتهى اجتماع عند `t = 5` وبدأ آخر عند `t = 5` (يمكن إعادة استخدام القاعة)، ما ترتيب الأولوية الصحيح؟"
    },
    correct: {
      en: "Process end (-1) events strictly before start (+1) events at equal t",
      ar: "معالجة أحداث الانتهاء (-1) قبل أحداث البدء (+1) عند تساوي الزمن t"
    },
    distractors: [
      {
        en: "Process start (+1) events before end (-1) events so room counts stay conservative",
        ar: "معالجة أحداث البدء (+1) قبل الانتهاء (-1) لإبقاء تقدير القاعات متحفظا"
      },
      {
        en: "Sort tied timestamp events by meeting ID so arrival order determines peak rooms",
        ar: "فرز الأحداث المتساوية حسب رقم الاجتماع ليحدد ترتيب الوصول الذروة"
      },
      {
        en: "Merge any +1 and -1 pair at the same t into +1 to buffer transition cleanup time",
        ar: "دمج كل زوج +1 و -1 عند الزمن نفسه إلى +1 لحجز وقت تهيئة القاعة"
      }
    ],
    explanation: {
      en: "Freeing the finished meeting (`-1`) before seating the new meeting (`+1`) at `t = 5` lets the counter drop and reuse the same room without falsely inflating the peak.",
      ar: "تحرير القاعة (`-1`) قبل إشغالها (`+1`) عند اللحظة `5` يمنع احتساب قاعة إضافية وهمية للاجتماعين المتعاقبين."
    }
  },

  // 08. sess-grd-huffman (need 2)
  {
    id: "V2-D10B-013",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "Algorithms",
    topic: "Greedy & Huffman Coding",
    subtopic: "O(N) Two-Queue Huffman Construction",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 0,
    question: {
      en: "If the `N` symbol frequencies are ALREADY sorted ascending, how can Huffman's optimal tree be constructed in strict `O(N)` time without an `O(N log N)` min-heap?",
      ar: "إذا كانت تكرارات الرموز الـ `N` مرتبة تصاعديا مسبقا، كيف يمكن بناء شجرة هوفمان المثلى في زمن `O(N)` صارم دون استخدام كومة صغرى `O(N log N)`؟"
    },
    correct: {
      en: "Use two FIFO queues (leaves and merged nodes) picking the smaller front twice",
      ar: "استخدام طابورين (للأوراق وللعقد المدمجة) واختيار الأصغر من مقدمتيهما مرتين"
    },
    distractors: [
      {
        en: "Pair adjacent elements level by level in a bottom-up tournament bracket array",
        ar: "مزاوجة العناصر المتجاورة مستوى بمستوى داخل مصفوفة إقصائيات تصاعدية"
      },
      {
        en: "Maintain a monotonic stack popping items whenever a merged frequency drops below top",
        ar: "استخدام مكدس رتيب يسحب العناصر كلما قل التكرار المدمج عن قمة المكدس"
      },
      {
        en: "Assign fixed floor(log2(N)) bit widths first and rebalance only leaf siblings",
        ar: "تعيين أطوال ثابتة floor(log2(N)) أولا ثم موازنة الأوراق المتجاورة فقط"
      }
    ],
    explanation: {
      en: "Merged sums strictly increase over time, so internal nodes queued into `Q2` remain sorted; taking the minimum between `Q1.front()` and `Q2.front()` runs in `O(1)` per merge.",
      ar: "تتزايد مجاميع الدمج رتيبا، لذا يبقى طابور العقد المدمجة مرتبا دوما مما يتيح سحب أصغر عنصرين في `O(1)` لكل خطوة."
    }
  },
  {
    id: "V2-D10B-014",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "Algorithms",
    topic: "Greedy & Huffman Coding",
    subtopic: "Worst-Case Codeword Length Bound",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "For an alphabet of `N` distinct symbols, what is the tight worst-case maximum bit length of a single Huffman codeword (e.g., under Fibonacci-like frequencies)?",
      ar: "لأبجدية تحوي `N` رمزا مختلفا، ما الحد الأقصى الدقيق لطول شيفرة هوفمان واحدة بالبتات في أسوأ الحالات (كما في تكرارات فيبوناتشي)؟"
    },
    correct: {
      en: "N - 1 bits, forming a completely skewed linear chain tree",
      ar: "N - 1 بت، حيث تتشكل شجرة منحرفة كليا على هيئة سلسلة خطية"
    },
    distractors: [
      {
        en: "Always ceil(log2(N)) bits because greedy merges force balanced subtrees",
        ar: "دائما ceil(log2(N)) بت لأن الدمج الجشع يفرض توازن الأشجار الفرعية"
      },
      {
        en: "At most 2 * log2(N) bits since every heavy branch splits equally at root level",
        ar: "بحد أقصى 2 * log2(N) بت لأن كل فرع ثقيل ينقسم بالتساوي عند مستوى الجذر"
      },
      {
        en: "Exactly N bits whenever two symbols share the same highest frequency count",
        ar: "يساوي N بت بالضبط متى تساوى رمزان في أعلى تكرار داخل الملف"
      }
    ],
    explanation: {
      en: "When frequencies grow like Fibonacci numbers (`1, 1, 2, 3, 5, ...`), each merge pairs the next single leaf with the accumulated subtree, producing depth `N - 1`.",
      ar: "عند نمو التكرارات كمتسلسلة فيبوناتشي تندمج الورقة التالية دوما مع الشجرة المتراكمة فينتج عمق خطي يساوي `N - 1`."
    }
  },

  // 09. sess-dp-memo-subproblems (need 2)
  {
    id: "V2-D10B-015",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Divide & Conquer vs Memoization",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Merge Sort uses Optimal Substructure by sorting left and right halves recursively. Why does adding a Memoization cache NOT speed up Merge Sort?",
      ar: "تعتمد خوارزمية Merge Sort على البنية المثلى بفرز النصفين عوديا. لماذا لا تُسرّع إضافة ذاكرة تخزين Memoization أداءها؟"
    },
    correct: {
      en: "Its subproblem array ranges are completely disjoint and never overlap",
      ar: "نطاقات مسائلها الفرعية منفصلة تماما ولا تتداخل أو تتكرر"
    },
    distractors: [
      {
        en: "Memoization caches cannot store sorted array slices inside recursive stack frames",
        ar: "لا تستطيع ذاكرة الحفظ تخزين شرائح المصفوفات المرتبة داخل إطارات المكدس"
      },
      {
        en: "Merge Sort runs bottom-up while memoization only accelerates iterative while loops",
        ar: "يعمل Merge Sort تصاعديا بينما الحفظ العودي يسرع حلقات while التكرارية فقط"
      },
      {
        en: "Comparing subarray pointers takes O(N) time which exceeds standard merging cost",
        ar: "مقارنة مؤشرات المصفوفات الفرعية تستغرق O(N) وهو ما يفوق كلفة الدمج نفسه"
      }
    ],
    explanation: {
      en: "Memoization eliminates redundant recomputation only when subproblems overlap; Merge Sort partitions indices into disjoint slices solved once each.",
      ar: "يفيد الحفظ العودي فقط عند تكرر المسائل الفرعية نفسها، بينما تقسم خوارزمية الدمج المصفوفة إلى نطاقات غير متداخلة."
    }
  },
  {
    id: "V2-D10B-016",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Incomplete Memoization State Keys",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "A grid shortest-path DP allows breaking up to `K` walls. A developer defines `memo[r][c]` instead of `memo[r][c][remK]`. Why does the memoized recursion give Wrong Answer?",
      ar: "برمجة ديناميكية لأقصر مسار على شبكة تسمح بكسر حتى `K` جدار، فحفظ المطور النتيجة في `memo[r][c]` بدل `memo[r][c][remK]`. لماذا تعطي الدالة نتائج خاطئة؟"
    },
    correct: {
      en: "Paths reaching (r, c) with different remaining skips collide on one cache slot",
      ar: "تتصادم المسارات الواصلة إلى (r, c) بعدد اختراقات متبقية مختلف في الخانة نفسها"
    },
    distractors: [
      {
        en: "Omitting the third dimension doubles recursion depth and causes immediate stack overflow",
        ar: "حذف البعد الثالث يضاعف عمق العودية ويؤدي فورا إلى طفح مكدس الاستدعاء"
      },
      {
        en: "Grid coordinates (r, c) become non-deterministic whenever diagonal walls are skipped",
        ar: "تصبح الإحداثيات (r, c) غير حتمية كلما تم تجاوز جدران قطرية في الشبكة"
      },
      {
        en: "Two-dimensional memo tables automatically clear entries after each recursive return",
        ar: "تمسح جداول الحفظ ثنائية الأبعاد قيمها تلقائيا بعد كل عودة من استدعاء عودي"
      }
    ],
    explanation: {
      en: "Future transitions from `(r, c)` depend critically on `remK` (how many wall breaks remain); omitting `remK` from the state key breaks the Markov/subproblem uniqueness property.",
      ar: "مستقبل المسار من `(r, c)` يعتمد على `remK` المتبقي؛ وإغفاله من مفتاح الحالة يجعل الدالة تعيد نتيجة صالحة لميزانية مختلفة."
    }
  },

  // 10. sess-dp-tabulation-states (need 2)
  {
    id: "V2-D10B-017",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-tabulation-states",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Rolling 1D Array on 2D Grid DP",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeSnippet: "for (int r = 0; r < R; r++) {\n  for (int c = 0; c < C; c++) {\n    if (r > 0 && c > 0) dp[c] = min(dp[c], dp[c - 1]) + grid[r][c];\n  }\n}",
    codeLanguage: "cpp",
    question: {
      en: "When compressing 2D Grid Min-Path-Sum (`Right` or `Down` moves) into a 1D array `dp[c]`, why MUST `c` iterate forward (`0` to `C - 1`) unlike 0/1 Knapsack?",
      ar: "عند ضغط جدول البرمجة الديناميكية لمسار الشبكة (يمين أو أسفل) إلى مصفوفة `dp[c]` أحادية، لماذا يجب أن يسير المؤشر `c` تصاعديا (`0` إلى `C - 1`) بعكس حقيبة 0/1؟"
    },
    correct: {
      en: "dp[c - 1] must hold the current row while dp[c] holds the previous row",
      ar: "لأن dp[c - 1] يجب أن يحمل الصف الحالي بينما يحمل dp[c] الصف السابق"
    },
    distractors: [
      {
        en: "Iterating c backwards reads negative out-of-bounds memory whenever c equals C - 1",
        ar: "التكرار التنازلي للمؤشر c يقرأ ذاكرة سالبة خارج النطاق عندما يساوي C - 1"
      },
      {
        en: "Forward column iteration reduces time complexity from O(R * C) down to O(R + C)",
        ar: "يقلص تكرار الأعمدة تصاعديا التعقيد الزمني من O(R * C) إلى O(R + C)"
      },
      {
        en: "Backwards c loops prevent adding grid[r][c] when moving vertically down columns",
        ar: "تمنع حلقات c التنازلية جمع قيمة grid[r][c] عند التحرك عموديا نحو الأسفل"
      }
    ],
    explanation: {
      en: "Before overwriting `dp[c]`, it still stores `(r - 1, c)` (above), while `dp[c - 1]` has already been updated to `(r, c - 1)` (left), giving the exact two predecessors.",
      ar: "قبل تحديث `dp[c]` يحتفظ بقيمة الصف الأعلى، بينما يكون `dp[c - 1]` قد حُدّث للتو بقيمة الخلية اليسرى في الصف الحالي."
    }
  },
  {
    id: "V2-D10B-018",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-tabulation-states",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Interval DP Evaluation Order",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "In bottom-up Interval DP where `dp[l][r]` depends on `dp[l+1][r]`, `dp[l][r-1]`, and `dp[l][k] + dp[k+1][r]`, why does `for (l = 0..n-1) for (r = l..n-1)` produce wrong answers?",
      ar: "في البرمجة الديناميكية للفترات تصاعديا حيث تعتمد `dp[l][r]` على `dp[l+1][r]` و `dp[l][r-1]` و `dp[l][k] + dp[k+1][r]`، لماذا تعطي الحلقة `for (l = 0..n-1) for (r = l..n-1)` إجابات خاطئة؟"
    },
    correct: {
      en: "dp[l + 1][r] resides in a higher row not yet computed when processing row l",
      ar: "تقع dp[l + 1][r] في صف لاحق لم يُحسب بعد عند معالجة الصف l"
    },
    distractors: [
      {
        en: "Split index k cannot lie strictly between l and r when l starts at zero",
        ar: "لا يمكن أن يقع مؤشر التقسيم k حصرا بين l و r عندما يبدأ l من الصفر"
      },
      {
        en: "Outer loop l ascending allocates twice as much stack memory as bottom-up length loops",
        ar: "يستهلك التكرار التصاعدي للمؤشر l ضعفي ذاكرة المكدس مقارنة بحلقات الطول"
      },
      {
        en: "Subintervals of length 1 overwrite base cases unless r starts strictly from n - 1",
        ar: "تستبدل الفترات الفرعية ذات الطول 1 الحالات الأساسية ما لم يبدأ r من n - 1"
      }
    ],
    explanation: {
      en: "Bottom-up Interval DP must evaluate smaller subintervals before larger ones, either by iterating `len = 1..n` in the outer loop or `l` descending from `n - 1` down to `0`.",
      ar: "يجب حساب الفترات الأقصر قبل الأطول، إما بجعل الطول `len` في الحلقة الخارجية أو بتقليص `l` تنازليا من `n - 1` إلى `0`."
    }
  },

  // 11. sess-dp-knapsack-lcs (need 2)
  {
    id: "V2-D10B-019",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-knapsack-lcs",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Value-Indexed 0/1 Knapsack",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "In 0/1 Knapsack, constraints are `N <= 100`, huge capacity `W <= 10^9`, and small item values `v_i <= 1,000`. Standard `O(N * W)` fails. How do you invert the DP state?",
      ar: "في مسألة حقيبة 0/1 القيود هي `N <= 100` وسعة ضخمة `W <= 10^9` وقيم صغيرة `v_i <= 1,000`. يفشل الحل القياسي `O(N * W)`، فكيف تعكس حالة البرمجة الديناميكية؟"
    },
    correct: {
      en: "Let dp[val] store minimum weight needed to reach exact value val",
      ar: "نجعل dp[val] تخزن أقل وزن لازم لتحقيق القيمة الدقيقة val"
    },
    distractors: [
      {
        en: "Divide all item weights by gcd(w_1..w_n) so W compresses below 100,000",
        ar: "قسمة جميع الأوزان على gcd(w_1..w_n) لتقليص السعة W إلى ما دون 100,000"
      },
      {
        en: "Sort items by value-to-weight ratio and take greedily until W fills completely",
        ar: "فرز العناصر حسب نسبة القيمة للوزن واختيارها جشعيا حتى تمتلئ السعة W"
      },
      {
        en: "Store weights in a 2D hash map indexed only by powers of two up to log2(W)",
        ar: "تخزين الأوزان في خريطة تجزئة مفهرسة بقوى الاثنين فقط حتى log2(W)"
      }
    ],
    explanation: {
      en: "Total possible value is at most `100 * 1,000 = 100,000`. Computing `dp[val] = min(dp[val], dp[val - v_i] + w_i)` solves the problem in `O(N * sum(v_i))` and answers with the largest `val` having `dp[val] <= W`.",
      ar: "بما أن أقصى قيمة كلية هي `100,000`، فإن عكس الحالة إلى `dp[val]` (أقل وزن لتحقيق قيمة `val`) يحل المسألة في زمن `O(N * sum(v_i))`."
    }
  },
  {
    id: "V2-D10B-020",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-knapsack-lcs",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "LCS Sequence Reconstruction",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "After filling the 2D `dp[n+1][m+1]` Longest Common Subsequence table for strings `A` and `B`, how do you reconstruct an actual LCS string from `(n, m)` back to `(0, 0)`?",
      ar: "بعد ملء الجدول ثنائي الأبعاد `dp[n+1][m+1]` لأطول سلسلة مشتركة بين `A` و `B`، كيف تسترجع السلسلة الفعلية بالرجوع من `(n, m)` إلى `(0, 0)`؟"
    },
    correct: {
      en: "Emit A[i-1] and go diagonal on match; else step to larger neighbor",
      ar: "تضيف A[i-1] وتتحرك قطريا عند التطابق، وإلا تتجه للجار الأكبر قيمة"
    },
    distractors: [
      {
        en: "Always move left whenever dp[i][j] equals dp[i][j-1] even when A[i-1] matches B[j-1]",
        ar: "التحرك يسارا دائما كلما تساوت dp[i][j] مع dp[i][j-1] حتى عند تطابق الحرفين"
      },
      {
        en: "Collect characters along row n wherever dp[n][j] strictly exceeds dp[n][j-1]",
        ar: "جمع الأحرف على طول الصف n أينما فاقت dp[n][j] قيمة dp[n][j-1] بصرامة"
      },
      {
        en: "Use the same 1D rolling array alone since 1D states retain full character choices",
        ar: "الاعتماد على المصفوفة الأحادية نفسها لأن الحالات الأحادية تحفظ كل اختيارات الأحرف"
      }
    ],
    explanation: {
      en: "At `(i, j)`, if `A[i-1] == B[j-1]`, that character belongs to the LCS so record it and step to `(i-1, j-1)`; otherwise follow `max(dp[i-1][j], dp[i][j-1])`.",
      ar: "عند التطابق نأخذ الحرف ونتجه قطريا إلى `(i-1, j-1)`، وإلا نتبع الخانة ذات القيمة الأكبر بين `(i-1, j)` و `(i, j-1)`."
    }
  },

  // 12. sess-ga-bfs-shortest (need 2)
  {
    id: "V2-D10B-021",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-bfs-shortest",
    domain: "Algorithms",
    topic: "Graph Traversal",
    subtopic: "Why BFS Fails Unequal Weights",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "In a road graph with edges `S -> A (weight 10)`, `S -> B (weight 1)`, and `B -> A (weight 1)`, why does standard BFS pick the wrong path to `A`?",
      ar: "في رسم بياني للطرق يحوي الحواف `S -> A (وزن 10)` و `S -> B (وزن 1)` و `B -> A (وزن 1)`، لماذا يختار BFS القياسي مسارا خاطئا إلى `A`؟"
    },
    correct: {
      en: "It locks A in 1 hop (cost 10) before exploring S -> B -> A (cost 2)",
      ar: "يثبت A بعد قفزة واحدة (كلفة 10) قبل استكشاف S -> B -> A (كلفة 2)"
    },
    distractors: [
      {
        en: "A standard FIFO queue rejects weighted edges whose value exceeds vertex count V",
        ar: "يرفض طابور FIFO القياسي الحواف الموزونة التي يتجاوز وزنها عدد العقد V"
      },
      {
        en: "BFS loops infinitely between A and B unless edge weights are sorted descending first",
        ar: "يدور BFS بلا نهاية بين A و B ما لم تُفرز أوزان الحواف تنازليا أولا"
      },
      {
        en: "Unweighted queues always expand higher-weight neighbors earlier to maximize distance",
        ar: "توسع الطوابير غير الموزونة الجيران ذوي الوزن الأكبر أولا لتعظيم المسافة"
      }
    ],
    explanation: {
      en: "Standard BFS expands vertices in strictly increasing edge-hop count, marking `A` visited at hop 1 (`cost 10`) before ever inspecting `B -> A` at hop 2 (`cost 2`).",
      ar: "يوسع BFS العقد حسب عدد القفزات لا الوزن، فيسم `A` عند القفزة الأولى بكلفة 10 قبل وصول المسار الأرخص عبر `B`."
    }
  },
  {
    id: "V2-D10B-022",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-bfs-shortest",
    domain: "Algorithms",
    topic: "Graph Traversal",
    subtopic: "Bidirectional BFS Search Reduction",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 1,
    question: {
      en: "When searching for the shortest unweighted path from one `start` node to one known `target` in a graph with branching factor `b` and distance `d`, how does Bidirectional BFS reduce visited states?",
      ar: "عند البحث عن أقصر مسار غير موزون بين نقطة `start` ونقطة `target` معلومة في رسم بمعامل تفرع `b` ومسافة `d`، كيف يقلص البحث الثنائي الاتجاه Bidirectional BFS عدد العقد المزارة؟"
    },
    correct: {
      en: "Two half-depth frontiers meet mid-way, dropping states from O(b^d) to O(b^(d/2))",
      ar: "تلتقي جبهتا البحث في المنتصف فينخفض الاستكشاف من O(b^d) إلى O(b^(d/2))"
    },
    distractors: [
      {
        en: "Reversing edges merges start and target into a single node running in strict O(d) time",
        ar: "يدمج عكس الحواف البداية والنهاية في عقدة واحدة فيصبح الزمن O(d) صارما"
      },
      {
        en: "Expanding both ends simultaneously cuts memory in half while still visiting O(b^d) nodes",
        ar: "توسيع الطرفين معا يقلص الذاكرة للنصف مع استمرار زيارة O(b^d) عقدة"
      },
      {
        en: "Stopping whenever one queue reaches depth d guarantees optimality without intersection checks",
        ar: "التوقف متى بلغ أحد الطابورين العمق d يضمن المثالية دون فحص تقاطع الجبهتين"
      }
    ],
    explanation: {
      en: "Standard BFS explores a ball of size `~b^d`; expanding level-by-level from both `start` and `target` stops around depth `d/2` each, exploring only `~2 * b^(d/2)` states.",
      ar: "يستكشف BFS أحادي الاتجاه نحو `b^d` عقدة، بينما تلتقي الجبهتان عند عمق `d/2` بتكلفة إجمالية تقارب `b^(d/2)`."
    }
  },

  // 13. sess-ga-dfs-topo (need 2)
  {
    id: "V2-D10B-023",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "Undirected DFS Cycle Parent Check",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 2,
    question: {
      en: "During DFS on an UNDIRECTED graph, why does checking `if (visited[v]) return CYCLE;` immediately report a false cycle on every single edge, and how is it fixed?",
      ar: "أثناء DFS على رسم غير موجه، لماذا يعطي الشرط `if (visited[v]) return CYCLE;` دورة زائفة عند كل حافة، وكيف نصلحه؟"
    },
    correct: {
      en: "Every edge lists both ends, so skip neighbor v when v == parent",
      ar: "كل حافة مسجلة في الطرفين، لذا نتجاهل الجار v إذا كان v == parent"
    },
    distractors: [
      {
        en: "Undirected DFS requires 3-color GRAY/BLACK states instead of passing a parent pointer",
        ar: "يتطلب DFS غير الموجه ثلاث حالات رمادي وأسود بدلا من تمرير مؤشر العقدة الأب"
      },
      {
        en: "Visited flags must be reset back to false after returning from each DFS subtree call",
        ar: "يجب إعادة تعيين أعلام الزيارة إلى false بعد الرجوع من كل استدعاء فرعي لـ DFS"
      },
      {
        en: "Sort adjacency lists ascending and only examine neighbors whose ID exceeds current node",
        ar: "فرز قوائم الجوار تصاعديا وفحص الجيران ذوي المعرفات الأكبر من العقدة الحالية فقط"
      }
    ],
    explanation: {
      en: "Because undirected edge `(u, v)` appears in both `adj[u]` and `adj[v]`, stepping `u -> v` immediately sees visited `u`; checking `v != parent` identifies genuine cycle back-edges.",
      ar: "تظهر الحافة غير الموجهة في قائمتي `u` و `v` معا، لذا نستثني العقدة الأب `parent` لنكتشف الدورات الحقيقية فقط."
    }
  },
  {
    id: "V2-D10B-024",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "Longest Path on a Weighted DAG",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Finding the Longest Simple Path in general graphs is NP-hard, yet it takes `O(V + E)` in a weighted DAG. How does Topological Sort enable this?",
      ar: "إيجاد أطول مسار بسيط في الرسوم العامة مسألة NP-hard، لكنه يستغرق `O(V + E)` في DAG الموزون. كيف يمكّن الفرز الطوبولوجي ذلك؟"
    },
    correct: {
      en: "Processing nodes in topological order finalizes all predecessors before relaxing",
      ar: "معالجة العقد بالترتيب الطوبولوجي تضمن إتمام كل الأسلاف قبل الاسترخاء"
    },
    distractors: [
      {
        en: "Negating edge weights lets standard unweighted BFS compute maximum paths directly",
        ar: "عكس إشارة الأوزان يتيح لـ BFS غير الموزون حساب أطول المسارات مباشرة"
      },
      {
        en: "Topological order sorts edges by descending weight so greedy always picks the longest",
        ar: "يرتب الفرز الطوبولوجي الحواف تنازليا بالوزن فيختار الجشع أطولها دائما"
      },
      {
        en: "Removing edges with indegree zero converts the DAG into a single shortest spanning tree",
        ar: "حذف الحواف ذات درجة الدخول الصفرية يحول الرسم إلى شجرة ممتدة دنيا وحيدة"
      }
    ],
    explanation: {
      en: "Since a DAG has no cycles, relaxing outgoing edges `dp[v] = max(dp[v], dp[u] + w)` in topological order guarantees `dp[u]` already holds the final longest distance into `u`.",
      ar: "خلو الـ DAG من الدورات يعني أن كل مسار إلى `v` يمر بعقد سابقة في الترتيب الطوبولوجي، فتكتمل قيم `dp[u]` قبل استخدامها."
    }
  },

  // 14. sess-cpi-overflow-compression (need 2)
  {
    id: "V2-D10B-025",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "Coordinate Compression Pipeline",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeSnippet: "vector<int> vals = a;\nsort(vals.begin(), vals.end());\nvals.erase(unique(vals.begin(), vals.end()), vals.end());\nfor (int &x : a) x = lower_bound(vals.begin(), vals.end(), x) - vals.begin();",
    codeLanguage: "cpp",
    question: {
      en: "If `a = [500, -10, 500, 42]`, what compressed array does this coordinate-compression snippet produce, and why is `unique` critical?",
      ar: "إذا كانت `a = [500, -10, 500, 42]`، ما المصفوفة المضغوطة الناتجة عن هذا الكود، ولماذا تعد دالة `unique` أساسية؟"
    },
    correct: {
      en: "Produces [2, 0, 2, 1]; unique keeps equal values at identical dense ranks",
      ar: "ينتج [2, 0, 2, 1]؛ وتضمن unique إعطاء القيم المتساوية الرتبة المتلاصقة نفسها"
    },
    distractors: [
      {
        en: "Produces [3, 0, 3, 1]; unique sorts negative coordinates before positive ones",
        ar: "ينتج [3, 0, 3, 1]؛ وتقوم unique بترتيب الإحداثيات السالبة قبل الموجبة"
      },
      {
        en: "Produces [2, 0, 3, 1]; unique prevents lower_bound from crashing on duplicates",
        ar: "ينتج [2, 0, 3, 1]؛ وتمنع unique انهيار lower_bound عند وجود قيم مكررة"
      },
      {
        en: "Produces [1, 0, 1, 2]; unique discards negative entries before binary searching",
        ar: "ينتج [1, 0, 1, 2]؛ وتحذف unique القيم السالبة قبل تنفيذ البحث الثنائي"
      }
    ],
    explanation: {
      en: "Sorted unique values are `[-10, 42, 500]` at indices `[0, 1, 2]`. Without deduplicating via `unique`, duplicate elements create gaps in dense compressed indices.",
      ar: "القيم الفريدة المرتبة هي `[-10, 42, 500]` بفهارس `[0, 1, 2]`، وإزالة التكرار تمنع ظهور فجوات في الفهارس المضغوطة."
    }
  },
  {
    id: "V2-D10B-026",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "32-bit Bit-Shift Overflow UB",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 1,
    codeSnippet: "long long mask = 1 << 40;\nif (mask & state) ans++;",
    codeLanguage: "cpp",
    question: {
      en: "Even though `mask` is declared `long long`, why does `long long mask = 1 << 40;` fail or trigger Undefined Behavior in C++?",
      ar: "رغم أن المتغير `mask` معرف من نوع `long long`، لماذا يفشل التعبير `long long mask = 1 << 40;` أو يسبب سلوكا غير معرف في C++؟"
    },
    correct: {
      en: "Literal 1 is a 32-bit int, so shifting left by 40 overflows before assignment",
      ar: "القيمة 1 من نوع int ذي 32 بت، فتفيض الإزاحة بمقدار 40 قبل الإسناد"
    },
    distractors: [
      {
        en: "Bitwise AND cannot operate on 64-bit long long operands unless cast to unsigned",
        ar: "لا يعمل معامل AND البتي على long long 64-بت ما لم يُحوّل إلى unsigned"
      },
      {
        en: "C++ reserves bit 40 inside signed 64-bit masks exclusively for negative parity",
        ar: "تحجز C++ البت رقم 40 في الأقنعة المؤشرة 64-بت حصرا لتحديد إشارة التكافؤ"
      },
      {
        en: "Left shifts greater than 31 automatically convert long long masks into zero bytes",
        ar: "تحوّل الإزاحات اليسرى الأكبر من 31 قناع long long تلقائيا إلى أصفار كاملة"
      }
    ],
    explanation: {
      en: "The expression `1 << 40` evaluates as `int << int` before widening to `long long`. Writing `1LL << 40` promotes the left operand to 64-bit first.",
      ar: "يُقيَّم `1 << 40` كعملية `int` قبل التوسيع إلى `long long`؛ والصواب كتابة `1LL << 40`."
    }
  },

  // 15. sess-twp-opposite-ends (need 2)
  {
    id: "V2-D10B-027",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-opposite-ends",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Trapping Rain Water Invariant",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In O(1)-space Two-Pointer Trapping Rain Water, if `height[L] <= height[R]`, why can we finalize trapped water at `L` using only `leftMax - height[L]` without scanning `[L+1..R-1]`?",
      ar: "في مسألة احتجاز مياه المطر بمؤشرين بمساحة `O(1)`، إذا كان `height[L] <= height[R]` فلماذا يمكن حسم الماء عند `L` باستخدام `leftMax - height[L]` فقط دون فحص `[L+1..R-1]`؟"
    },
    correct: {
      en: "height[R] guarantees a right wall at least as tall as leftMax",
      ar: "يضمن height[R] وجود جدار أيمن بارتفاع لا يقل عن leftMax"
    },
    distractors: [
      {
        en: "Any interior bar taller than leftMax automatically drains water toward index zero",
        ar: "أي عمود داخلي أطول من leftMax يصرف الماء تلقائيا نحو الفهرس صفر"
      },
      {
        en: "The taller side height[R] determines exact water level for both endpoints equally",
        ar: "يحدد الطرف الأطول height[R] منسوب الماء الدقيق لكلا الطرفين بالتساوي"
      },
      {
        en: "Advancing L++ keeps leftMax strictly greater than rightMax on all subsequent steps",
        ar: "تحريك L++ يبقي leftMax أكبر بصرامة من rightMax في كل الخطوات اللاحقة"
      }
    ],
    explanation: {
      en: "Since `leftMax` was updated only from sides where `height[L] <= height[R]` (or `rightMax` bound held), `height[R] >= leftMax` holds, so `min(leftMax, trueRightMax) == leftMax`.",
      ar: "لأننا نتقدم دوما من الجانب الأقصر، يوجد عند `R` (أو ما بعده) حاجز بارتفاع يبلغ على الأقل `leftMax`، فيتحكم `leftMax` وحده بمنسوب الماء عند `L`."
    }
  },
  {
    id: "V2-D10B-028",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-opposite-ends",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Squares of Sorted Array with Negatives",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Given a sorted array containing negatives like `[-7, -3, 0, 2, 5]`, how do opposite-end pointers produce the sorted array of squares in `O(N)` without calling `sort`?",
      ar: "بمعلومية مصفوفة مرتبة تحوي قيما سالبة مثل `[-7, -3, 0, 2, 5]`، كيف ينتج المؤشران المتقابلان مصفوفة المربعات مرتبة في `O(N)` دون استدعاء `sort`؟"
    },
    correct: {
      en: "Compare |a[L]| vs |a[R]| and fill output from largest index down to 0",
      ar: "مقارنة |a[L]| مع |a[R]| وتعبئة الناتج من آخر فهرس نزولا إلى 0"
    },
    distractors: [
      {
        en: "Square adjacent elements from index 0 forward while swapping smaller neighbors",
        ar: "تربيع العناصر المتجاورة من الفهرس 0 للأمام مع تبديل الجيران الأصغر"
      },
      {
        en: "Compare |a[L]| vs |a[R]| and append the smaller square starting from index 0 upward",
        ar: "مقارنة |a[L]| مع |a[R]| وإضافة المربع الأصغر بدءا من الفهرس 0 تصاعديا"
      },
      {
        en: "Split into two pointers at 0 and merge outward assuming negatives stay smaller",
        ar: "البدء بمؤشرين عند الصفر والدمج للخارج بافتراض أن القيم السالبة تبقى أصغر"
      }
    ],
    explanation: {
      en: "Squaring turns the sorted array into a U-shape (largest squares at the outer ends `L = 0` and `R = N - 1`), so picking the larger `|a[L]|` or `|a[R]|` populates the result back-to-front.",
      ar: "تتركز أكبر المربعات عند الطرفين الخارجيين للمصفوفة المرتبة، لذا يؤدي اختيار الأكبر قيمة مطلقة إلى ملء الناتج من الخلف إلى الأمام مرتبا."
    }
  },

  // 16. sess-twp-sliding-window (need 2)
  {
    id: "V2-D10B-029",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-sliding-window",
    domain: "Competitive Programming",
    topic: "Two Pointers & Sliding Window",
    subtopic: "Monotonic Deque Window Maximum",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In O(N) Sliding Window Maximum of fixed width `K`, why does the Monotonic Decreasing Deque pop elements from the BACK whenever `a[back] <= a[R]`?",
      ar: "في مسألة إيجاد أكبر عنصر لكل نافذة منزلقة بعرض ثابت `K` في `O(N)`، لماذا يحذف الـ Deque المتناقص العناصر من الخلف كلما كان `a[back] <= a[R]`؟"
    },
    correct: {
      en: "Older smaller elements can never become max once a[R] enters",
      ar: "العناصر الأقدم والأصغر لن تصبح عظمى أبدا بعد دخول a[R]"
    },
    distractors: [
      {
        en: "Popping from the back prevents indices outside [R - K + 1, R] from overflowing",
        ar: "الحذف من الخلف يمنع الفهارس الواقعة خارج النطاق [R - K + 1, R] من التراكم"
      },
      {
        en: "Keeping duplicates in the deque reverses sliding order when window width equals K",
        ar: "إبقاء القيم المكررة في الـ Deque يعكس ترتيب الانزلاق متى ساوى العرض K"
      },
      {
        en: "Evicting smaller trailing items turns the deque into a min-heap for fast lookups",
        ar: "إخراج العناصر الأصغر من الخلف يحول الـ Deque إلى كومة صغرى للاستعلام السريع"
      }
    ],
    explanation: {
      en: "`a[R]` is both larger/equal and expires later than any older item at the back, strictly dominating them for the current and all future windows.",
      ar: "العنصر الجديد `a[R]` أكبر ويبقى في النافذة مدة أطول من العناصر الأقدم والأصغر خلفه، فلا فرصة لتلك العناصر في تصدر أي نافذة قادمة."
    }
  },
  {
    id: "V2-D10B-030",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-sliding-window",
    domain: "Competitive Programming",
    topic: "Two Pointers & Sliding Window",
    subtopic: "Historical maxFreq Optimization",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 1,
    codeSnippet: "maxFreq = max(maxFreq, ++freq[s[R]]);\nif ((R - L + 1) - maxFreq > K) {\n  freq[s[L++]]--;\n}",
    codeLanguage: "cpp",
    question: {
      en: "In Longest Repeating Character Replacement (at most `K` edits), why does this snippet remain 100% correct even though it NEVER shrinks `maxFreq` when advancing `L++`?",
      ar: "في مسألة أطول سلسلة فرعية بتبديل `K` أحرف على الأكثر، لماذا يظل هذا الكود صحيحا 100% رغم أنه لا ينقص `maxFreq` أبدا عند تحريك `L++`؟"
    },
    correct: {
      en: "Only windows beating the highest maxFreq seen so far can enlarge the best length",
      ar: "فقط النوافذ التي تتجاوز أعلى maxFreq شوهدت هي التي تزيد الطول الأفضل"
    },
    distractors: [
      {
        en: "Decrementing freq[s[L]] automatically recalculates maxFreq across all 26 letters in O(1)",
        ar: "إنقاص freq[s[L]] يعيد حساب maxFreq تلقائيا عبر جميع الحروف الـ 26 في زمن O(1)"
      },
      {
        en: "The window size R - L + 1 shrinks by two on each invalid step to preserve maxFreq",
        ar: "يتقلص عرض النافذة R - L + 1 بمقدار اثنين في كل خطوة غير صالحة لحفظ maxFreq"
      },
      {
        en: "Character frequencies inside valid substrings can never drop below K once incremented",
        ar: "لا يمكن لتكرارات الحروف داخل السلاسل الصالحة أن تهبط دون K بعد زيادتها"
      }
    ],
    explanation: {
      en: "Since `ans <= maxFreq + K`, an invalid window merely slides at its current width (`L++` once) until a genuinely higher `maxFreq` appears to unlock a strictly wider valid window.",
      ar: "بما أن أقصى طول مرتبط بـ `maxFreq + K`، يكفي إزاحة النافذة خطوة واحدة عند عدم الصلاحية حتى يظهر تكرار أكبر يزيد الطول الأفضل."
    }
  },

  // 17. sess-twp-subarray-merge (need 2)
  {
    id: "V2-D10B-031",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Counting Subarrays with Sum >= K",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    codeSnippet: "long long sum = 0, ans = 0; int L = 0;\nfor (int R = 0; R < n; R++) {\n  sum += a[R];\n  while (sum >= K) { ans += (n - R); sum -= a[L++]; }\n}",
    codeLanguage: "cpp",
    question: {
      en: "Given positive integers `a[0..n-1]`, why does adding `(n - R)` inside `while (sum >= K)` count every contiguous subarray with sum `>= K` without double counting?",
      ar: "بمعلومية أعداد موجبة `a[0..n-1]`، لماذا يحسب جمع `(n - R)` داخل `while (sum >= K)` كل مصفوفة فرعية مجموعها `>= K` دون تكرار؟"
    },
    correct: {
      en: "Every right extension [L..R..n-1] keeps sum >= K before L advances once",
      ar: "كل تمديد يمينا [L..R..n-1] يبقي المجموع >= K قبل تقدم L مرة واحدة"
    },
    distractors: [
      {
        en: "Adding (n - R) counts all subarrays ending at R whose left bounds precede L",
        ar: "يحسب جمع (n - R) كل المصفوفات المنتهية عند R والتي تسبق حدودها اليسرى L"
      },
      {
        en: "The while loop resets R back to L whenever sum exceeds K so overlaps vanish",
        ar: "تعيد حلقة while المؤشر R إلى L كلما تجاوز المجموع K فتختفي التداخلات"
      },
      {
        en: "Positivity guarantees that decreasing L by one always multiplies valid ranges by R",
        ar: "تضمن الموجبية أن تحريك L بخطوة يضاعف دائما النطاقات الصالحة بمقدار R"
      }
    ],
    explanation: {
      en: "Because all elements are positive, once `sum(L..R) >= K`, every ending `j` in `[R..n-1]` also gives `sum(L..j) >= K` (`n - R` subarrays starting at `L`), and incrementing `L` counts each start exactly once.",
      ar: "لأن العناصر موجبة، متى بلغ مجموع `[L..R]` قيمة `>= K` فإن أي توسعة حتى `n-1` تظل `>= K`، ونحسبها مرة واحدة لكل بداية `L`."
    }
  },
  {
    id: "V2-D10B-032",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Counting Triplets Below Target",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In sorted array `a` (index `i < L < R`), when `a[i] + a[L] + a[R] < target`, why do we add `(R - L)` to the triplet count and advance `L++`?",
      ar: "في مصفوفة مرتبة `a` (بفهارس `i < L < R`)، عندما يكون `a[i] + a[L] + a[R] < target`، لماذا نضيف `(R - L)` إلى عدد الثلاثيات ثم نحرك `L++`؟"
    },
    correct: {
      en: "Every k in [L + 1, R] has a[k] <= a[R], making all (i, L, k) valid",
      ar: "كل k في [L + 1, R] يحقق a[k] <= a[R] فتكون كل ثلاثية (i, L, k) صالحة"
    },
    distractors: [
      {
        en: "Incrementing L++ shrinks the remaining pair sum below target without changing R",
        ar: "تحريك L++ يقلص مجموع الزوج المتبقي دون الهدف من دون الحاجة لتعديل R"
      },
      {
        en: "Adding (R - L) counts all pairs using index R together with every i before L",
        ar: "إضافة (R - L) تحسب كل الأزواج المعتمدة على الفهرس R مع كل i يسبق L"
      },
      {
        en: "Advancing both L++ and R-- simultaneously prevents skipping duplicate triplet values",
        ar: "تحريك L++ و R-- في آن واحد يمنع تجاوز قيم الثلاثيات المكررة في المصفوفة"
      }
    ],
    explanation: {
      en: "Since `a` is sorted and `a[i] + a[L] + a[R] < target`, substituting `a[R]` with any smaller-or-equal `a[k]` (`L < k <= R`) stays `< target`, accounting for all `R - L` pairs starting at `L`.",
      ar: "لأن المصفوفة مرتبة، فإن استبدال `a[R]` بأي عنصر `a[k]` بين `L+1` و `R` يبقي المجموع أصغر من `target`، مما يضيف `R - L` ثلاثية دفعة واحدة."
    }
  },

  // 18. sess-cnt-gcd-modinv (need 2)
  {
    id: "V2-D10B-033",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-gcd-modinv",
    domain: "Competitive Programming",
    topic: "Number Theory",
    subtopic: "Extended GCD for Composite Modulus",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "A contestant computes `5^(-1) mod 12` using Fermat's `modPow(5, 12 - 2, 12)` and gets `1` instead of `5` (since `5 * 5 = 25 = 1 mod 12`). Why did Fermat fail, and what works?",
      ar: "حسب متسابق `5^(-1) mod 12` باستخدام مبرهنة فيرما `modPow(5, 12 - 2, 12)` فحصل على `1` بدل `5` (لأن `5 * 5 = 25 = 1 mod 12`). لماذا فشلت فيرما وما البديل الصحيح؟"
    },
    correct: {
      en: "12 is composite; Extended GCD finds x in 5x + 12y = 1",
      ar: "العدد 12 غير أولي؛ إقليدس الموسعة تجد x في 5x + 12y = 1"
    },
    distractors: [
      {
        en: "5 is too small relative to 12; adding 12 before exponentiating restores Fermat's identity",
        ar: "القيمة 5 صغيرة مقارنة بـ 12؛ لذا إضافة 12 قبل الرفع للأس تعيد صحة متطابقة فيرما"
      },
      {
        en: "Modular inverses do not exist modulo composite numbers even when gcd(a, M) equals 1",
        ar: "لا يوجد معكوس معياري بتاتا لباقي قسمة عدد مركب حتى لو كان gcd(a, M) يساوي 1"
      },
      {
        en: "Fermat works only when M is even, whereas odd moduli require Euler totient precomputation",
        ar: "تعمل فيرما فقط للأعداد الزوجية بينما تتطلب الأعداد الفردية حساب دالة أويلر المسبقة"
      }
    ],
    explanation: {
      en: "Fermat's Little Theorem (`a^(M-1) = 1 mod M`) only holds for prime `M`. Since `gcd(5, 12) = 1`, Extended Euclidean Algorithm solves `5x + 12y = 1` in `O(log M)` for any modulus.",
      ar: "تنطبق مبرهنة فيرما على المقياس الأولي فقط، أما عند أي مقياس `M` يحقق `gcd(a, M) = 1` فتحل خوارزمية إقليدس الموسعة `ax + My = 1`."
    }
  },
  {
    id: "V2-D10B-034",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-gcd-modinv",
    domain: "Competitive Programming",
    topic: "Number Theory",
    subtopic: "Euclidean GCD Worst-Case Inputs",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 1,
    question: {
      en: "According to Lame's Theorem, which pair of positive integers `(a, b)` forces Euclidean `gcd(a, b)` to take the MAXIMUM possible recursive modulo steps?",
      ar: "وفقا لمبرهنة لامي (Lame's Theorem)، أي زوج من الأعداد الصحيحة الموجبة `(a, b)` يجبر خوارزمية إقليدس `gcd(a, b)` على أقصى عدد ممكن من خطوات القسمة العودية؟"
    },
    correct: {
      en: "Consecutive Fibonacci numbers (F_{k+1}, F_k), yielding O(log min(a, b)) steps",
      ar: "عددا فيبوناتشي متتاليان (F_{k+1}, F_k)، بعدد خطوات O(log min(a, b))"
    },
    distractors: [
      {
        en: "Powers of two paired with primes (2^k, p), which shrink by one bit per iteration",
        ar: "قوى الاثنين المقترنة بأعداد أولية (2^k, p) التي تتقلص ببت واحد في كل دورة"
      },
      {
        en: "Large twin primes (p, p + 2), because primes share no intermediate factors below p",
        ar: "الأعداد الأولية التوأم الكبيرة (p, p + 2) لخلوها من أي قواسم مشتركة دون p"
      },
      {
        en: "Equal powers of ten (10^k, 10^(k-1) + 1), which require linear remainder reductions",
        ar: "قوى العشرة المتجاورة (10^k, 10^(k-1) + 1) التي تتطلب اختزالات خطية للباقي"
      }
    ],
    explanation: {
      en: "Consecutive Fibonacci pairs always produce quotient `1` (`F_{k+1} % F_k = F_{k-1}`), reducing the remainder as slowly as possible yet still bounded by `~4.785 * log10(b)` steps.",
      ar: "يعطي عددا فيبوناتشي المتتاليان ناتج قسمة `1` في كل خطوة، وهو أبطأ تقليص ممكن للباقي ويبقى محدودا بلوغاريتم العدد الأصغر."
    }
  },

  // 19. sess-cnt-sieve-primes (need 1)
  {
    id: "V2-D10B-035",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-sieve-primes",
    domain: "Competitive Programming",
    topic: "Number Theory",
    subtopic: "32-bit Overflow on p * p in Sieve",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 2,
    codeSnippet: "for (int p = 2; p <= N; p++) {\n  if (isPrime[p]) {\n    for (int j = p * p; j <= N; j += p) isPrime[j] = false;\n  }\n}",
    codeLanguage: "cpp",
    question: {
      en: "When running this Sieve of Eratosthenes up to `N = 10^6`, why can the inner loop `int j = p * p` crash with a Segmentation Fault?",
      ar: "عند تشغيل غربال إراتوستينس هذا حتى `N = 10^6`، لماذا قد تنهار الحلقة الداخلية `int j = p * p` بخطأ Segmentation Fault؟"
    },
    correct: {
      en: "For primes p > 46340, p * p overflows 32-bit int into negative indices",
      ar: "للأعداد الأولية p > 46340 يفيض p * p عن int 32-بت إلى فهارس سالبة"
    },
    distractors: [
      {
        en: "Incrementing j += p misses composite multiples whenever p divides N evenly",
        ar: "تُهمل الزيادة j += p بعض المضاعفات المركبة كلما كان p قاسما تماما للعدد N"
      },
      {
        en: "Marking isPrime[j] = false inside the outer loop corrupts primes already verified",
        ar: "وضع isPrime[j] = false داخل الحلقة الخارجية يفسد الأعداد الأولية المؤكدة مسبقا"
      },
      {
        en: "Outer bound p <= N exceeds the CPU L1 cache size once N crosses half a million",
        ar: "يتجاوز الحد الخارجي p <= N سعة ذاكرة الكاش L1 فور تخطي N حاجز نصف مليون"
      }
    ],
    explanation: {
      en: "Even though `N = 10^6` fits in `int`, the outer loop lets `p` reach primes up to `10^6`, where `p * p > 2^31 - 1` overflows signed `int` to a negative `j` index. Bound the outer loop with `p * p <= N` or use `long long`.",
      ar: "رغم أن `N` يسع في `int`، تصل `p` في الحلقة الخارجية لما بعد `46340` فيفيض `p * p` إلى السالب ويكتب خارج المصفوفة."
    }
  },

  // 20. sess-cnt-binpow-combinatorics (need 2)
  {
    id: "V2-D10B-036",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "Competitive Programming",
    topic: "Modular Combinatorics",
    subtopic: "Exponent Reduction mod (P - 1)",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "To compute `a^(b^c) mod P` where `P = 10^9 + 7` is prime and `gcd(a, P) = 1`, a coder reduces `e = modPow(b, c, P)` and returns `modPow(a, e, P)`. Why is that wrong?",
      ar: "لحساب `a^(b^c) mod P` حيث `P = 10^9 + 7` أولي و `gcd(a, P) = 1`، اختزل مبرمج الأس عبر `e = modPow(b, c, P)` ثم أعاد `modPow(a, e, P)`. لماذا هذا خاطئ؟"
    },
    correct: {
      en: "By Fermat's theorem, the exponent must be reduced modulo (P - 1), not P",
      ar: "وفقا لمبرهنة فيرما يجب اختزال الأس بتقسيمه على (P - 1) لا على P"
    },
    distractors: [
      {
        en: "Binary exponentiation loses precision unless b and c are multiplied first modulo P",
        ar: "يفقد الرفع الثنائي الدقة ما لم يُضرب الأساس b في الأس c أولا بتقسيم P"
      },
      {
        en: "Powers of a repeat with cycle length (P + 1) / 2 rather than P - 1 or P",
        ar: "تتكرر قوى a بدورة طولها (P + 1) / 2 بدلا من P - 1 أو P"
      },
      {
        en: "Modular exponentiation is non-associative unless base a is smaller than P / 2",
        ar: "الرفع المعياري غير تجميعي ما لم يكن الأساس a أصغر من نصف قيمة P"
      }
    ],
    explanation: {
      en: "Since `a^(P-1) == 1 (mod P)` for prime `P` when `a % P != 0`, `a^E = a^(E mod (P-1)) (mod P)`, so `b^c` must be computed modulo `P - 1`.",
      ar: "لأن `a^(P-1) ≡ 1 (mod P)` فإن الأس يتكرر بدورة تقسم `P - 1`، لذا يلزم حساب `b^c mod (P - 1)` لا `mod P`."
    }
  },
  {
    id: "V2-D10B-037",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "Competitive Programming",
    topic: "Modular Combinatorics",
    subtopic: "nCr Modulo Composite M via Pascal",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "You must answer `C(n, r) mod M` queries with `n <= 2,000`, where `M = 1,000,000` (COMPOSITE). Why must you switch from `fact[n] * invFact[r]` to Pascal's Triangle DP?",
      ar: "تحتاج للإجابة عن استعلامات `C(n, r) mod M` حيث `n <= 2,000` و `M = 1,000,000` (عدد مركب غير أولي). لماذا يجب التحول من `fact[n] * invFact[r]` إلى مثلث باسكال؟"
    },
    correct: {
      en: "Factorials share factors with M so modular inverses may not exist",
      ar: "تشترك المضاريب بعوامل مع M فلا يوجد لها معكوس معياري دوما"
    },
    distractors: [
      {
        en: "Factorials modulo composite M overflow 64-bit integers when n reaches 2,000",
        ar: "تفيض المضاريب بتقسيم عدد مركب عن سعة 64-بت عندما يصل n إلى 2,000"
      },
      {
        en: "Pascal's Triangle computes each C(n, r) query faster in O(1) without any precomputation",
        ar: "يحسب مثلث باسكال كل استعلام C(n, r) أسرع في O(1) دون أي حسابات مسبقة"
      },
      {
        en: "Composite moduli prohibit storing 1D arrays larger than M / 2 elements",
        ar: "تمنع المقاييس المركبة تخزين مصفوفات أحادية يتجاوز طولها نصف M"
      }
    ],
    explanation: {
      en: "Since `2!` and `5!` share factors `2` and `5` with `M = 10^6`, their modular inverses modulo `M` do not exist; Pascal's recurrence `C[i][j] = (C[i-1][j-1] + C[i-1][j]) % M` needs only addition in `O(n^2)`.",
      ar: "بما أن `r!` قد يشارك `M` بعوامل أولية فينعدم معكوسه، بينما تعتمد علاقة باسكال `C[i][j] = (C[i-1][j-1] + C[i-1][j]) % M` على الجمع فقط."
    }
  },

  // 21. sess-crq-fenwick-bit (need 2)
  {
    id: "V2-D10B-038",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "Competitive Programming",
    topic: "Range Queries",
    subtopic: "Linear O(N) Fenwick Construction",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 1,
    codeSnippet: "for (int i = 1; i <= n; i++) {\n  bit[i] += a[i];\n  int parent = i + (i & -i);\n  if (parent <= n) bit[parent] += bit[i];\n}",
    codeLanguage: "cpp",
    question: {
      en: "Why does this initialization build a valid Fenwick Tree from `a[1..n]` in `O(N)` instead of `O(N log N)` point updates?",
      ar: "لماذا تبني هذه التهيئة شجرة فينويك BIT صحيحة من `a[1..n]` في زمن `O(N)` بدلا من `O(N log N)` لتحديثات النقاط؟"
    },
    correct: {
      en: "Each bit[i] already holds its full range and pushes once to its immediate parent",
      ar: "تحمل bit[i] مجموع نطاقها كاملا وتدفعه مرة واحدة لأقرب أب لها"
    },
    distractors: [
      {
        en: "Looping backward from n down to 1 clears child links so each index runs twice",
        ar: "التكرار عكسيا من n إلى 1 يمسح روابط الأبناء فيُعالج كل فهرس مرتين فقط"
      },
      {
        en: "Every bit[i] covers strictly 2 elements when constructed in sequential order",
        ar: "تغطي كل خانة bit[i] عنصرين بالضبط عند البناء بالترتيب التسلسلي التصاعدي"
      },
      {
        en: "Immediate parents skip intermediate ancestors so prefix queries run in O(1) time",
        ar: "تتخطى الآباء المباشرة الأسلاف الوسطى فتعمل استعلامات البادئات في زمن O(1)"
      }
    ],
    explanation: {
      en: "Processing `i = 1..n` guarantees all sub-ranges inside `bit[i]` have already reached `bit[i]` before `bit[i]` forwards its accumulated total once to `i + (i & -i)`.",
      ar: "المرور التصاعدي يضمن اكتمال مجموع نطاق `bit[i]` قبل دفعه دفعة واحدة لأبيه المباشر `i + (i & -i)` في خطوة ثابتة لكل عنصر."
    }
  },
  {
    id: "V2-D10B-039",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "Competitive Programming",
    topic: "Range Queries",
    subtopic: "Two BITs for Range-Add Range-Sum",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "A single difference-array Fenwick Tree supports Range-Add + Point-Query. How do you support BOTH `add(l, r, v)` AND `rangeSum(l, r)` in `O(log N)` using Fenwick Trees?",
      ar: "تدعم شجرة فينويك بمصفوفة الفروقات تحديث النطاق واستعلام النقطة. كيف تدعم كلا من `add(l, r, v)` و `rangeSum(l, r)` في `O(log N)` باستخدام أشجار فينويك؟"
    },
    correct: {
      en: "Use two BITs tracking d[i] and (i - 1) * d[i] for prefix sums",
      ar: "استخدام شجرتي BIT لتخزين d[i] و (i - 1) * d[i] لحساب المجموع البادئ"
    },
    distractors: [
      {
        en: "Store lazy delta flags inside negative index slots of one 1-based BIT array",
        ar: "تخزين أعلام التأجيل الكسول في الخانات السالبة لمصفوفة BIT أحادية القاعدة"
      },
      {
        en: "Run point updates across every element in [l..r] whenever rangeSum is requested",
        ar: "تنفيذ تحديثات نقطية على كل عنصر في [l..r] متى طُلب استعلام rangeSum"
      },
      {
        en: "Use one BIT storing prefix XORs since XOR distributes over range additions",
        ar: "استخدام شجرة BIT واحدة تحفظ XOR البادئة لأن XOR يتوزع على جمع النطاقات"
      }
    ],
    explanation: {
      en: "Expanding `sum_{k=1..x} sum_{i=1..k} d[i]` equals `x * sum(d[1..x]) - sum((i - 1) * d[i])`, which two Fenwick Trees evaluate in `O(log N)` per operation.",
      ar: "بفك المجموع التراكمي ينتج `x * sum(d) - sum((i - 1) * d[i])`، وهو ما تحسبه شجرتا BIT بسرعة `O(log N)`."
    }
  },

  // 22. sess-crq-segment-lazy (need 2)
  {
    id: "V2-D10B-040",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "Competitive Programming",
    topic: "Segment Trees & Lazy",
    subtopic: "Segment Tree Descent vs BS+Query",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "To find the smallest index `idx` with `a[idx] >= X` under point updates on a Max Segment Tree, how does Walking Down the Segment Tree beat Binary Search + `query()`?",
      ar: "لإيجاد أصغر فهرس `idx` يحقق `a[idx] >= X` مع تحديثات نقطية على شجرة مقاطع للقيم العظمى، كيف يتفوق النزول المباشر في الشجرة على البحث الثنائي + `query()`؟"
    },
    correct: {
      en: "Testing left child tree[2*node] >= X descends in O(log N) vs O(log^2 N)",
      ar: "فحص الابن الأيسر tree[2*node] >= X ينزل في O(log N) مقابل O(log^2 N)"
    },
    distractors: [
      {
        en: "Walking down checks both children simultaneously using O(1) lazy tag propagation",
        ar: "يفحص النزول كلا الابنين معا مستفيدا من نشر الأعلام الكسولة في زمن O(1)"
      },
      {
        en: "Binary Search + query fails when duplicate maximum values appear across adjacent leaves",
        ar: "يفشل البحث الثنائي مع query عند تكرار القيم العظمى في الأوراق المتجاورة"
      },
      {
        en: "Segment Tree descent avoids storing internal maximums and cuts space to N elements",
        ar: "يتجنب النزول في شجرة المقاطع تخزين القيم العظمى الداخلية ويقلص الذاكرة إلى N"
      }
    ],
    explanation: {
      en: "Outer Binary Search (`O(log N)`) calling `query` (`O(log N)`) costs `O(log^2 N)`. Checking `tree[2 * node] >= X` at each tree level picks left or right child in a single `O(log N)` traversal.",
      ar: "البحث الثنائي الخارجي يستدعي الاستعلام فيكلف `O(log^2 N)`، بينما يكفي اختبار الابن الأيسر في كل مستوى للوصول للحل في `O(log N)`."
    }
  },
  {
    id: "V2-D10B-041",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "Competitive Programming",
    topic: "Segment Trees & Lazy",
    subtopic: "Composite Node State (Max Subarray)",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why can't a Segment Tree answer dynamic Range Maximum Subarray Sum queries by storing only `node.bestMax` per range, and what extra fields make `merge(L, R)` work?",
      ar: "لماذا لا تستطيع شجرة المقاطع الإجابة عن أكبر مجموع مصفوفة فرعية في نطاق بتخزين `node.bestMax` فقط، وما الحقول الإضافية اللازمة لنجاح `merge(L, R)`؟"
    },
    correct: {
      en: "Cross-boundary subarrays require storing totalSum, maxPrefix, and maxSuffix too",
      ar: "المقاطع العابرة للحدود تتطلب تخزين totalSum و maxPrefix و maxSuffix أيضا"
    },
    distractors: [
      {
        en: "Negative array values break associativity unless each node stores sorted prefix arrays",
        ar: "تكسر القيم السالبة التجميعية ما لم تخزن كل عقدة مصفوفة بادئات مرتبة"
      },
      {
        en: "Maximum subarray only needs left and right medians to glue adjacent segment halves",
        ar: "يحتاج المقطع الأعظم إلى الوسيط الأيسر والأيمن فقط لربط نصفي المقطع المتجاورين"
      },
      {
        en: "Dynamic updates require tracking running minLength and maxLength per segment node",
        ar: "تتطلب التحديثات الديناميكية تتبع minLength و maxLength داخل كل عقدة"
      }
    ],
    explanation: {
      en: "A maximum subarray across `[L, R]` either lies entirely in `L`, entirely in `R`, or crosses the split as `L.maxSuffix + R.maxPrefix`, while `totalSum` lets prefix/suffix fields merge associatively.",
      ar: "قد يعبر المقطع الأعظم نقطة المنتصف على هيئة `L.maxSuffix + R.maxPrefix`، وتساعد `totalSum` في تحديث البادئة واللاحقة لكل عقدة أب."
    }
  },

  // 23. sess-db-rel-keys (need 2)
  {
    id: "V2-D10B-042",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-keys",
    domain: "Databases",
    topic: "Relational Model",
    subtopic: "Superkey, Candidate & Alternate Keys",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a `Users(user_id, email, national_id, full_name)` table where `user_id`, `email`, and `national_id` are each uniquely identifying and `user_id` is Primary Key, how are `{user_id, full_name}` and `email` classified?",
      ar: "في جدول `Users(user_id, email, national_id, full_name)` حيث يميز كل من `user_id` و `email` و `national_id` الصف فريدا واختير `user_id` مفتاحا أساسيا، كيف يُصنف `{user_id, full_name}` و `email`؟"
    },
    correct: {
      en: "{user_id, full_name} is a Superkey; email is a Candidate and Alternate Key",
      ar: "{user_id, full_name} مفتاح فائق Superkey؛ و email مرشح وبديل Alternate Key"
    },
    distractors: [
      {
        en: "{user_id, full_name} is a Candidate Key while email acts as a Composite Foreign Key",
        ar: "{user_id, full_name} مفتاح مرشح بينما يعمل email كمفتاح أجنبي مركب"
      },
      {
        en: "Both are Secondary Foreign Keys because only one column can ever guarantee uniqueness",
        ar: "كلاهما مفتاح أجنبي ثانوي لأن عمودا واحدا فقط يستطيع ضمان التفرد في الجدول"
      },
      {
        en: "email is a Partial Superkey and {user_id, full_name} is the minimal Primary Key",
        ar: "يعد email مفتاحا فائقا جزئيا بينما {user_id, full_name} هو المفتاح الأساسي الأدنى"
      }
    ],
    explanation: {
      en: "`{user_id, full_name}` uniquely identifies rows but isn't minimal (removing `full_name` still uniquely identifies), making it a non-minimal Superkey; `email` is minimal (Candidate Key) not chosen as PK (Alternate Key).",
      ar: "`{user_id, full_name}` يميز الصف لكنه يحوي عمودا زائدا فهو Superkey غير أدنى، بينما `email` مفتاح مرشح أدنى لم يُختر أساسيا فيسمى بديلا."
    }
  },
  {
    id: "V2-D10B-043",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-keys",
    domain: "Databases",
    topic: "Relational Model",
    subtopic: "Foreign Key Target Requirements",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why does SQL allow a Foreign Key to reference a parent column declared `UNIQUE`, yet reject referencing a plain non-unique indexed column?",
      ar: "لماذا يسمح SQL بأن يشير المفتاح الأجنبي إلى عمود أب معلن كـ `UNIQUE`، لكنه يرفض الإشارة إلى عمود عادي مفهرس غير فريد؟"
    },
    correct: {
      en: "Referential integrity requires each FK value to identify at most one parent row",
      ar: "يشترط التكامل المرجعي أن يشير كل مفتاح أجنبي إلى صف أب واحد فقط كحد أقصى"
    },
    distractors: [
      {
        en: "Standard non-unique B-Tree indexes cannot be stored alongside InnoDB foreign constraints",
        ar: "لا يمكن تخزين فهارس B-Tree غير الفريدة مع قيود المفاتيح الأجنبية في قواعد البيانات"
      },
      {
        en: "SQL forbids non-unique parent columns because child tables automatically become read-only",
        ar: "يمنع SQL الأعمدة الأب غير الفريدة لأن الجداول التابعة تتحول تلقائيا للقراءة فقط"
      },
      {
        en: "Non-unique columns allow NULL values whereas SQL Foreign Keys never permit NULL entries",
        ar: "تسمح الأعمدة غير الفريدة بقيم NULL بينما تمنع المفاتيح الأجنبية وجود NULL بتاتا"
      }
    ],
    explanation: {
      en: "A Foreign Key models a functional child-to-parent link; referencing a column with duplicate values would make `ON DELETE CASCADE` or joins ambiguous across multiple matching parent rows.",
      ar: "المرجع الأجنبي يجب أن يعين صفا أبا محددا بلا غموض، وإلا ستتضارب عمليات الحذف المتتالي والتحديث والربط."
    }
  },

  // 24. sess-db-rel-er-diagrams (need 2)
  {
    id: "V2-D10B-044",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "Databases",
    topic: "ER Modeling",
    subtopic: "Attributes on M:N Relationships",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In a university ER diagram where `Student` enrolls in `Course` (`M:N`), where must `final_grade` be placed and why?",
      ar: "في مخطط ER جامعي حيث يسجل `Student` في `Course` بعلاقة `M:N`، أين يجب وضع السمة `final_grade` ولماذا؟"
    },
    correct: {
      en: "On the Enrolls relationship, since grade depends on both Student and Course",
      ar: "على علاقة Enrolls نفسها، لأن الدرجة تعتمد على الطالب والمقرر معا"
    },
    distractors: [
      {
        en: "Inside Student as a repeating multivalued array storing grades across all semesters",
        ar: "داخل كيان Student كمصفوفة متعددة القيم تحفظ درجات جميع الفصول الدراسية"
      },
      {
        en: "Inside Course with a NULL default so every enrolled student shares one shared grade",
        ar: "داخل كيان Course بقيمة افتراضية NULL ليشترك كل المسجلين في حقل درجة موحد"
      },
      {
        en: "As a Weak Entity attached exclusively to Course without linking back to Student ID",
        ar: "ككيان ضعيف مرتبط حصرا بكيان Course دون أي ربط مع معرف الطالب"
      }
    ],
    explanation: {
      en: "Attributes describing the specific interaction between two `M:N` entities (like `final_grade` or `enrolled_at`) belong to the relationship itself and become columns on the mapped junction table.",
      ar: "السمة التي تصف اقتران كيانين في علاقة `M:N` تخص العلاقة نفسها وتتحول لاحقا إلى عمود في جدول الوساطة."
    }
  },
  {
    id: "V2-D10B-045",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "Databases",
    topic: "ER Modeling",
    subtopic: "Composite vs Multivalued Attributes",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In ER modeling, how does a Composite Attribute (such as `full_address: street, city, zip`) fundamentally differ from a Multivalued Attribute (such as `phone_numbers`)?",
      ar: "في نمذجة ER، بم تختلف السمة المركبة Composite (مثل `full_address: street, city, zip`) جوهريا عن السمة متعددة القيم Multivalued (مثل `phone_numbers`)؟"
    },
    correct: {
      en: "Composite splits one value into fixed parts; multivalued holds variable sets",
      ar: "المركبة تقسم قيمة واحدة لأجزاء ثابتة، ومتعددة القيم تحوي مجموعة متغيرة"
    },
    distractors: [
      {
        en: "Composite attributes always map to separate child tables while multivalued inline as columns",
        ar: "تتحول السمات المركبة دائما لجداول مستقلة بينما تُدرج متعددة القيم كأعمدة مباشرة"
      },
      {
        en: "Multivalued attributes prohibit NULL entries whereas composite attributes require weak keys",
        ar: "تمنع السمات متعددة القيم وجود NULL بينما تتطلب السمات المركبة مفاتيح كيان ضعيف"
      },
      {
        en: "Composite attributes are computed dynamically at query time just like derived attributes",
        ar: "تُحسب السمات المركبة ديناميكيا وقت الاستعلام تماما مثل السمات المشتقة"
      }
    ],
    explanation: {
      en: "A Composite attribute decomposes a single logical value into structured sub-fields (usually flattened into columns), whereas a Multivalued attribute stores `0..N` peer instances of the same attribute (mapped to a separate table).",
      ar: "تفكك السمة المركبة مفهوما واحدا إلى حقول مسماة ثابتة، بينما تخزن متعددة القيم عددا متغيرا من القيم المتشابهة فتستلزم جدولا فرعيا."
    }
  },

  // 25. sess-db-rel-schema-mapping (need 2)
  {
    id: "V2-D10B-046",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "Databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "Ternary Relationship Connection Trap",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "A clinic tracks which `Doctor` prescribed which `Drug` to which `Patient` (a ternary relationship). Why can't three binary tables (`DoctorPatient`, `DoctorDrug`, `PatientDrug`) replace one ternary `Prescriptions` table?",
      ar: "توثق عيادة أي `Doctor` وصف أي `Drug` لأي `Patient` (علاقة ثلاثية). لماذا لا تغني ثلاثة جداول ثنائية (`DoctorPatient`, `DoctorDrug`, `PatientDrug`) عن جدول ثلاثي واحد `Prescriptions`؟"
    },
    correct: {
      en: "Pairwise tables lose which exact doctor prescribed which drug to which patient",
      ar: "تفقد الجداول الثنائية تحديد الطبيب الذي وصف دواء معينا لمريض بعينه"
    },
    distractors: [
      {
        en: "Relational databases limit composite Primary Keys to a maximum of two Foreign Keys",
        ar: "تقصر قواعد البيانات العلائقية المفاتيح الأساسية المركبة على مفتاحين أجنبيين كحد أقصى"
      },
      {
        en: "Joining three binary tables always creates duplicate NULL rows under INNER JOIN queries",
        ar: "ربط ثلاثة جداول ثنائية يولّد دائما صفوف NULL مكررة في استعلامات INNER JOIN"
      },
      {
        en: "Binary junction tables cannot enforce ON DELETE RESTRICT across more than two entities",
        ar: "لا تستطيع جداول الوساطة الثنائية فرض قيد ON DELETE RESTRICT بين أكثر من كيانين"
      }
    ],
    explanation: {
      en: "In relational design, splitting a ternary relation into three binary projections causes the 'connection trap' (lossy join): knowing Dr. A treated Ali, Ali took Drug X, and Dr. A prescribed Drug X doesn't prove Dr. A prescribed Drug X to Ali.",
      ar: "تحليل العلاقة الثلاثية إلى ثنائيات يسبب فخ الترابط (فقدان المعلومات)، فلا تعرف أي ثلاثي اقترن معا فعليا."
    }
  },
  {
    id: "V2-D10B-047",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "Databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "Mapping Supertype/Subtype Inheritance",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When mapping an ER inheritance hierarchy (`Account` -> `PersonalAccount`, `BusinessAccount`) using Single-Table Inheritance, what is the main schema tradeoff?",
      ar: "عند تحويل تسلسل وراثة ER (`Account` -> `PersonalAccount`, `BusinessAccount`) بأسلوب الجدول الواحد Single-Table Inheritance، ما المقايضة الرئيسية في المخطط؟"
    },
    correct: {
      en: "Zero joins for queries, at the cost of sparse NULL subtype columns",
      ar: "استعلامات سريعة بلا عمليات ربط، مقابل كثرة قيم NULL في أعمدة الأنواع الفرعية"
    },
    distractors: [
      {
        en: "Every query must union multiple disjoint tables just to list all active user accounts",
        ar: "يتوجب على كل استعلام دمج عدة جداول منفصلة عبر UNION لمجرد سرد الحسابات النشطة"
      },
      {
        en: "Foreign Keys cannot reference the single table's Primary Key from external Order rows",
        ar: "لا تستطيع المفاتيح الأجنبية الإشارة إلى المفتاح الأساسي للجدول الواحد من جدول الطلبات"
      },
      {
        en: "Subtype-specific rows automatically violate First Normal Form by nesting arrays per row",
        ar: "تنتهك صفوف الأنواع الفرعية الصيغة الأولى 1NF تلقائيا بتداخل المصفوفات في كل صف"
      }
    ],
    explanation: {
      en: "Single-Table Inheritance keeps all fields in one table with a `type` discriminator, eliminating joins while leaving subtype columns `NULL` on rows of other subtypes (requiring `CHECK` constraints instead of simple `NOT NULL`).",
      ar: "يجمع الجدول الواحد كل الحقول في مكان واحد فيتجنب الـ JOIN، لكنه يملأ أعمدة كل نوع فرعي بقيم `NULL` في صفوف الأنواع الأخرى."
    }
  }
];

export const SESSION_DEPTH10_PART2_BUNDLE = buildScopedQuestions(SPECS);
