import { CanonicalConcept } from "../../schema/concept";
import { defineConcept, defineUnit } from "./helpers";

export const EXISTING_CONCEPTS_PART2: Record<string, CanonicalConcept> = {
  "concept-complexity": defineConcept({
    id: "concept-complexity",
    title: {"en":"Complexity Analysis (Big-O)","ar":"تحليل التعقيد (Big-O)"},
    description: {"en":"Asymptotic growth rates, time & space trade-offs, and contest performance intuition.","ar":"معدلات النمو المقاربة، تحليل O الكبير، ومفاضلة الوقت والذاكرة."},
    units: [
defineUnit({
  "id": "unit-complexity-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Big-O Time & Space Complexity (Shared)",
    "ar": "أساسيات تعقيد الوقت والمساحة Big-O (مشترك)"
  },
  "description": {
    "en": "Dropping constants, Big-O growth classes O(1)..O(2^N), logarithmic halving, and recursion stack space.",
    "ar": "مراتب النمو المقارب O(1) إلى O(2^N)، القسمة اللوغاريتمية، ومساحة المكدس."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 45,
  "tags": [
    "complexity",
    "big-o",
    "analysis"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Simplify polynomial expressions cleanly to Big-O worst-case bounds.",
      "Recognize logarithmic `i /= 2` vs linear vs quadratic vs exponential runtime curves.",
      "Measure Auxiliary Space including call-stack recursion frames."
    ],
    "ar": [
      "تبسيط الدوال الزمنية إلى تعبير Big-O الأدق.",
      "تمييز الحلقات اللوغاريتمية والخطية والتربيعية والأسية.",
      "حساب تعقيد المساحة المساعدة متضمناً مكدس الاستدعاء."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "roadmap.sh: Algorithmic Complexity & Big-O",
      "url": "https://roadmap.sh/datastructures-and-algorithms",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Complexity",
      "language": "en",
      "description": {
        "en": "Big-O reference charts across structures and sorting.",
        "ar": "مخطط تعقيد الخوارزميات وهياكل البيانات."
      }
    },
    {
      "title": "CS50: Asymptotic Complexity Notes",
      "url": "https://cs50.harvard.edu/x/",
      "type": "article",
      "source": "Harvard CS50",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Comparing O(1), O(log n), O(n), O(n log n), and O(n^2).",
        "ar": "مقارنة مراتب التعقيد الزمني والمكاني."
      }
    },
    {
      "title": "CP-Algorithms: Algorithmic Foundations",
      "url": "https://cp-algorithms.com/",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Practical operation counting and constraint budgeting.",
        "ar": "تقدير التعقيد وتحديد قيود الإدخال."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-cmp-asymptotic",
      "displayOrder": 1,
      "title": {
        "en": "Big-O, Big-Omega & Big-Theta Notation",
        "ar": "ترميزات التعقيد المقارب O وOmega وTheta"
      },
      "description": {
        "en": "Focused session covering Big-O, Big-Omega & Big-Theta Notation inside Big-O Time & Space Complexity (Shared).",
        "ar": "جلسة مركزة تغطي ترميزات التعقيد المقارب O وOmega وTheta ضمن وحدة أساسيات تعقيد الوقت والمساحة Big-O (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Simplify polynomial expressions cleanly to Big-O worst-case bounds."
        ],
        "ar": [
          "تبسيط الدوال الزمنية إلى تعبير Big-O الأدق."
        ]
      },
      "externalReferences": [
        {
          "title": "roadmap.sh: Algorithmic Complexity & Big-O",
          "url": "https://roadmap.sh/datastructures-and-algorithms",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Complexity",
          "language": "en",
          "description": {
            "en": "Big-O reference charts across structures and sorting.",
            "ar": "مخطط تعقيد الخوارزميات وهياكل البيانات."
          }
        },
        {
          "title": "CS50: Asymptotic Complexity Notes",
          "url": "https://cs50.harvard.edu/x/",
          "type": "article",
          "source": "Harvard CS50",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Comparing O(1), O(log n), O(n), O(n log n), and O(n^2).",
            "ar": "مقارنة مراتب التعقيد الزمني والمكاني."
          }
        },
        {
          "title": "CP-Algorithms: Algorithmic Foundations",
          "url": "https://cp-algorithms.com/",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Practical operation counting and constraint budgeting.",
            "ar": "تقدير التعقيد وتحديد قيود الإدخال."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-BIGO-E-001",
        "AL-CMP-E-002",
        "AL-CMP-E-005",
        "EXP-CMP-101",
        "EXP-CMP-102",
        "EXP-CMP-105"
      ],
      "sections": [
        {
          "id": "sec-comp-theory",
          "type": "theory",
          "title": {
            "en": "Asymptotic Big-O Hierarchy",
            "ar": "تسلسل مراتب O الكبير"
          },
          "isRequired": true,
          "content": {
            "en": "Big-O measures how operations scale as input size `N -> ∞`, ignoring hardware speeds and constant factors:\n• O(1): Constant (array lookup, hash table avg)\n• O(log N): Logarithmic (binary search: N=10⁹ needs only ~30 steps!)\n• O(N): Linear (single array pass)\n• O(N log N): Linearithmic (Merge Sort, Quick Sort avg)\n• O(N²): Quadratic (nested pair loops)\n• O(2^N) / O(N!): Exponential (brute-force subsets / permutations).\n\n### Operation Budgeting & Asymptotic Hierarchy\n`O(1) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`\n- Typical online judge budgets handle **~10^8 simple operations/second** cleanly:\n  - `n <= 20` -> `O(2^n)` passes\n  - `n <= 5,000` -> `O(n^2)` passes\n  - `n <= 200,000` -> need `O(n log n)` or `O(n)`.",
            "ar": "يقيس Big-O سلوك الخوارزمية عند تضخم N، مهملاً الثوابت والأجهزة:\n• O(1): ثابت\n• O(log N): لوغاريتمي (مليار عنصر في 30 خطوة فقط!)\n• O(N): خطي\n• O(N log N): الفرز الكفء\n• O(N²): حلقات متداخلة\n• O(2^N): أسي بطيء جداً للأحجام الكبيرة.\n\n### تقدير الميزانية الزمنية وتسلسل مراتب Big-O\n`O(1) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`\n- تستطيع المعالجات الحديثة تنفيذ نحو **10^8 عملية/ثانية**، لذا:\n  - إذا كان `n <= 20` يكفي `O(2^n)`\n  - إذا كان `n <= 5,000` ينجح `O(n^2)`\n  - إذا كان `n <= 200,000` يلزم `O(n log n)` أو `O(n)`."
          },
          "questions": [
            {
              "id": "q-comp-log",
              "question": {
                "en": "For N = 1,000,000, roughly how many steps does an O(log₂ N) algorithm take vs an O(N²) one?",
                "ar": "عند N = 1,000,000، كم خطوة تقريباً تحتاج خوارزمية O(log₂ N) مقارنة بخوارزمية O(N²)؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "~20 steps for O(log N) vs ~10¹² steps for O(N²)!",
                    "ar": "حوالي 20 خطوة لـ O(log N) مقابل تريليون (10¹²) خطوة لـ O(N²)!"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "500,000 vs 2,000,000",
                    "ar": "نصف مليون مقابل مليونين"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Identical speed in C++",
                    "ar": "نفس السرعة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Because 2²⁰ ≈ 1.05 million, halving 1,000,000 finishes in 20 steps while N² = 10¹² operations takes hours.",
                "ar": "بما أن 2²⁰ يتجاوز المليون، ينهي التنصيف المليون عنصر في 20 خطوة فقط."
              }
            }
          ]
        },
        {
          "id": "sec-comp-mechanics",
          "type": "theory",
          "title": {
            "en": "Asymptotic Scaling Rules, Constraint Budgeting & Auxiliary Space",
            "ar": "قواعد التحليل المقارب وميزانية الزمن والذاكرة الإضافية"
          },
          "isRequired": true,
          "content": {
            "en": "Big-O drops constant coefficients and lower-order terms (`5N^2 + 3N + 20 -> O(N^2)`) to describe scaling trends cleanly:\n\n1. Dominant Term Hierarchy: `O(1) < O(log N) < O(sqrt(N)) < O(N) < O(N log N) < O(N^2) < O(2^N) < O(N!)`.\n2. Practical 1-Second Competitive Constraint Rule (~10^8 simple operations per second):\n   - `N <= 10`: `O(N!)` / exponential backtracking passes.\n   - `N <= 20`: `O(2^N * N)` bitmask DP passes.\n   - `N <= 5000`: `O(N^2)` nested loops pass.\n   - `N <= 10^5 .. 10^6`: `O(N log N)` sorting/heaps/segment trees or `O(N)` greedy/two-pointers required.\n3. Auxiliary vs Total Space: Measure extra memory allocated beyond reading the raw input (including recursion call stack depth!).",
            "ar": "يحذف تحليل Big-O الثوابت والحدود الأقل درجةً لقياس معدل نمو الخوارزمية مع تضخم المدخلات:\n\n1. التسلسل الهرمي: `O(1) < O(log N) < O(sqrt(N)) < O(N) < O(N log N) < O(N^2) < O(2^N)`.\n2. ميزانية الثانية الواحدة (~10^8 عملية بسيطة/ثانية): عند `N = 10^5` يفشل الحل التربيعي `O(N^2)` لأن `10^10` يستغرق مئات الثواني، ويلزم حل `O(N log N)` أو `O(N)`.\n3. التعقيد المكاني (Space Complexity): يشمل المصفوفات الإضافية بالإضافة لعمق مكدس الاستدعاء العودي."
          },
          "questions": [
            {
              "id": "q-comp-limit",
              "question": {
                "en": "A coding constraint guarantees `N = 200,000` with a 1-second time limit. Which algorithm complexity passes safely without Time Limit Exceeded?",
                "ar": "إذا كان حد المسألة `N = 200,000` بزمن 1 ثانية، أي تعقيد زمني ينفذ بأمان دون تجاوز الوقت (TLE)؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "O(N^2) nested loops (~4e10 steps)",
                    "ar": "حلقات متداخلة O(N^2)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "O(N log N) or O(N) (~3.5e6 to 2e5 steps)",
                    "ar": "حل بزمن O(N log N) أو O(N)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "O(2^N) bitmask recursion",
                    "ar": "حل أسي O(2^N)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`2e5 * log2(2e5) ~ 3.5e6` operations completes in ~10-20 ms, easily fitting under a 1s (~10^8 ops) ceiling.",
                "ar": "حساب `N log N` عند مئتي ألف يساوي بضعة ملايين من الخطوات فقط فينفذ في أجزاء من الثانية."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cmp-loops-space",
      "displayOrder": 2,
      "title": {
        "en": "Nested Loop Bounds, Hidden Linear Work & Space",
        "ar": "تعقيد الحلقات المتداخلة والعمل الخطي الخفي والمساحة"
      },
      "description": {
        "en": "Focused session covering Nested Loop Bounds, Hidden Linear Work & Space inside Big-O Time & Space Complexity (Shared).",
        "ar": "جلسة مركزة تغطي تعقيد الحلقات المتداخلة والعمل الخطي الخفي والمساحة ضمن وحدة أساسيات تعقيد الوقت والمساحة Big-O (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Recognize logarithmic `i /= 2` vs linear vs quadratic vs exponential runtime curves."
        ],
        "ar": [
          "تمييز الحلقات اللوغاريتمية والخطية والتربيعية والأسية."
        ]
      },
      "assessmentQuestionIds": [
        "AL-TIME-M-001",
        "PF-LOP-M-004",
        "PF-LOP-H-006",
        "AL-CMP-M-003",
        "AL-CMP-H-006",
        "AL-SPACE-M-001",
        "AL-CMP-M-004",
        "EXP-CMP-103",
        "EXP-CMP-104"
      ],
      "sections": [
        {
          "id": "sec-comp-code",
          "type": "code",
          "title": {
            "en": "Identifying Nested Loop Bounds",
            "ar": "تحليل الحلقات المتداخلة والمتوالية"
          },
          "isRequired": true,
          "content": {
            "en": "### Analyzing Nested & Shrinking Loops\n- Nested `i: 0..n` and `j: i..n` drops by half (`n*(n+1)/2`), yet STILL stays `O(n^2)` asymptotically!\n- By contrast, halving `i /= 2` drops iterations dramatically down to **O(log n)**.",
            "ar": "### تحليل الحلقات المتداخلة والمتناقصة\n- الحلقة المثلثية `j = i..n` تظل ذات تعقيد تربيعي `O(n^2)` رغم النصف.\n- أما القسمة المتتالية `i /= 2` فتنخفض بالتعقيد إلى `O(log n)` فوراً."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Remember: sequential independent phases ADD (`O(A + B)`), while nested loops MULTIPLY (`O(N * N) = O(N²)`).",
            "ar": "الحلقات المتتالية تُجمع تعقيداتها، بينما الحلقات المتداخلة تُضرب."
          },
          "expectedOutput": "Pair loop executes N*(N-1)/2 iterations => O(N^2)",
          "questions": [
            {
              "id": "q-comp-halving",
              "question": {
                "en": "What is the time complexity of `for (int x = N; x > 0; x /= 2)`?",
                "ar": "ما التعقيد الزمني للحلقة `for (int x = N; x > 0; x /= 2)`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "O(N)",
                    "ar": "O(N)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "O(log N) because N shrinks by half on every iteration",
                    "ar": "O(log N) لأن القيمة تنقسم إلى النصف في كل خطوة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "O(N log N)",
                    "ar": "O(N log N)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Halving repeated steps takes `log2(N)` iterations total.",
                "ar": "تكرار القسمة على 2 يخفض القيمة للصفر في `log2(N)` خطوة فقط."
              }
            }
          ]
        },
        {
          "id": "sec-comp-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Hidden O(N) Work Inside Loops (`erase(0)`, Sorting, Copying)",
            "ar": "أخطاء شائعة: استدعاءات O(N) خفية داخل الحلقات"
          },
          "isRequired": true,
          "content": {
            "en": "Calling `vec.erase(vec.begin())`, passing huge strings by value instead of `const string&`, or checking linear `find()` inside a `for (N)` loop silently degrades an `O(N)` algorithm into `O(N^2)`!\n\n### Hidden Complexity Killers\n- Calling `arr.shift()` / `vec.erase(begin)` or `sort()` inside an O(n) loop silently elevates total runtime by another factor (`O(n^2)` or `O(n^2 log n)`).\n- Copying large vectors/strings by value into recursive functions multiplies both memory and CPU.",
            "ar": "تمرير المصفوفات أو السلاسل بالقيمة داخل دالة في حلقة أو استخدام `erase(begin())` يرفع التكلفة خفية إلى `O(N^2)`!\n\n### قاتلات الأداء الخفية\n- استدعاء `shift()` أو `erase(begin)` أو `sort()` داخل حلقة O(n) يضرب التعقيد الكلي خفيةً.\n- تمرير المصفوفات بالقيمة (Copy) داخل الاستدعاء العودي يضيع الوقت والذاكرة."
          },
          "questions": [
            {
              "id": "q-comp-pass-val",
              "question": {
                "en": "Suppose `helper(string s)` takes a string of length `M` BY VALUE inside a loop running `N` times. What hidden complexity penalty occurs?",
                "ar": "إذا كانت دالة مساعدة تستقبل نصاً طوله `M` بالقيمة (By Value) داخل حلقة تتكرر `N` مرة، ما التكلفة الخفية الناتجة؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Zero cost in all languages",
                    "ar": "لا توجد أي تكلفة إضافية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Converts strings to binary heaps",
                    "ar": "يحول النص إلى Heap"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Copying M characters N times adds O(N * M) overhead unless passed as `const string&`",
                    "ar": "نسخ النص كاملاً N مرة يضيف تعقيد O(N * M) مقارنة بتمريره كمرجع ثابت `const&`"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Copy construction clones all `M` bytes per invocation unless passed by const reference.",
                "ar": "التمرير بالقيمة ينسخ الحروف عند كل استدعاء، لذا يُستخدم المرجع لتفادي `O(N*M)`."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cmp-amortized-master",
      "displayOrder": 3,
      "title": {
        "en": "Amortized Complexity & Dynamic Growth",
        "ar": "التعقيد المستهلك Amortized وتحليل النفقات المتتالية"
      },
      "description": {
        "en": "Focused session covering Amortized Complexity & Dynamic Growth inside Big-O Time & Space Complexity (Shared).",
        "ar": "جلسة مركزة تغطي التعقيد المستهلك Amortized وتحليل النفقات المتتالية ضمن وحدة أساسيات تعقيد الوقت والمساحة Big-O (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Measure Auxiliary Space including call-stack recursion frames."
        ],
        "ar": [
          "حساب تعقيد المساحة المساعدة متضمناً مكدس الاستدعاء."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-complexity-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Big-O Time & Space Complexity (Shared): Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: أساسيات تعقيد الوقت والمساحة Big-O (مشترك)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Simplify polynomial expressions cleanly to Big-O worst-case bounds.\n- Recognize logarithmic `i /= 2` vs linear vs quadratic vs exponential runtime curves.\n- Measure Auxiliary Space including call-stack recursion frames.\n\n### Constraint Budgeting Drill\nGiven `n = 100,000` queries and `m = 100,000` array items with a 1-second limit, choose cleanly between nested scan `O(n * m)` vs binary search / hash map.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تبسيط الدوال الزمنية إلى تعبير Big-O الأدق.\n- تمييز الحلقات اللوغاريتمية والخطية والتربيعية والأسية.\n- حساب تعقيد المساحة المساعدة متضمناً مكدس الاستدعاء.\n\n### تمرين تقدير القيود\nمع `10^5` استعلام و `10^5` عنصر بمهلة ثانية واحدة، برّر اختيار خوارزمية O(log n) لكل استعلام بدلاً من المسح الخطي."
          }
        },
        {
          "id": "sec-sess-cmp-amortized-master-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Amortized Complexity & Dynamic Growth",
            "ar": "ملخص وتثبيت: التعقيد المستهلك Amortized وتحليل النفقات المتتالية"
          },
          "content": {
            "en": "Core Focus - Amortized Complexity & Dynamic Growth:\n\nDropping constants, Big-O growth classes O(1)..O(2^N), logarithmic halving, and recursion stack space.\n\nAs you master this session (Amortized Complexity & Dynamic Growth), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - التعقيد المستهلك Amortized وتحليل النفقات المتتالية:\n\nمراتب النمو المقارب O(1) إلى O(2^N)، القسمة اللوغاريتمية، ومساحة المكدس.\n\nلإتقان هذه الجلسة (التعقيد المستهلك Amortized وتحليل النفقات المتتالية) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-SEARCH-E-001",
    "DM-MAST-H-001"
  ]
})
    ]
  }),
  "concept-searching": defineConcept({
    id: "concept-searching",
    title: {"en":"Linear & Sequential Searching","ar":"خوارزميات البحث المتسلسل"},
    description: {"en":"Linear scans, early-exit sentinels, and knowing when unordered search is unavoidable.","ar":"المسح الخطي والبحث في البيانات غير المرتبة."},
    units: [
defineUnit({
  "id": "unit-linear-search-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Linear Search Foundations",
    "ar": "أساسيات البحث الخطي"
  },
  "description": {
    "en": "Sequential array scanning, O(1) best case vs O(N) worst case, and unsorted collection trade-offs.",
    "ar": "المسح التسلسلي في O(N) والموازنة مع تكلفة الفرز O(N log N)."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 30,
  "tags": [
    "searching",
    "linear-search",
    "algorithms"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Implement clean Linear Search with `-1` sentinel return on miss.",
      "Decide when keeping data unsorted (1-off O(N) scan) beats paying O(N log N) to sort first."
    ],
    "ar": [
      "تنفيذ خوارزمية البحث الخطي وإرجاع `-1` عند عدم العثور على الهدف.",
      "تحديد متى يكون البحث الخطي أسرع من فرز البيانات أولاً."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "CS50 Algorithms: Linear vs Binary Search",
      "url": "https://cs50.harvard.edu/x/",
      "type": "article",
      "source": "Harvard CS50",
      "category": "Searching",
      "language": "en",
      "description": {
        "en": "Visual intuition comparing unsorted linear scan and binary halving.",
        "ar": "مقارنة البحث الخطي بالبحث الثنائي."
      }
    },
    {
      "title": "roadmap.sh: Searching & Data Structures Roadmap",
      "url": "https://roadmap.sh/datastructures-and-algorithms",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Where linear scan fits before sorting or hashing.",
        "ar": "موقع البحث الخطي مقارنة بالفرز والتجزئة."
      }
    },
    {
      "title": "MDN: Array Lookup & Iteration Semantics",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
      "type": "documentation",
      "source": "MDN",
      "category": "Programming",
      "language": "en",
      "description": {
        "en": "Clean iteration patterns with early loop exit.",
        "ar": "أنماط التكرار والخروج المبكر عند المطابقة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-ls-mechanics",
      "displayOrder": 1,
      "title": {
        "en": "Sequential Scan Mechanics & Best/Worst Cases",
        "ar": "آلية البحث الخطي والحالة المثلى والأسوأ"
      },
      "description": {
        "en": "Focused session covering Sequential Scan Mechanics & Best/Worst Cases inside Linear Search Foundations.",
        "ar": "جلسة مركزة تغطي آلية البحث الخطي والحالة المثلى والأسوأ ضمن وحدة أساسيات البحث الخطي."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Implement clean Linear Search with `-1` sentinel return on miss."
        ],
        "ar": [
          "تنفيذ خوارزمية البحث الخطي وإرجاع `-1` عند عدم العثور على الهدف."
        ]
      },
      "externalReferences": [
        {
          "title": "CS50 Algorithms: Linear vs Binary Search",
          "url": "https://cs50.harvard.edu/x/",
          "type": "article",
          "source": "Harvard CS50",
          "category": "Searching",
          "language": "en",
          "description": {
            "en": "Visual intuition comparing unsorted linear scan and binary halving.",
            "ar": "مقارنة البحث الخطي بالبحث الثنائي."
          }
        },
        {
          "title": "roadmap.sh: Searching & Data Structures Roadmap",
          "url": "https://roadmap.sh/datastructures-and-algorithms",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Where linear scan fits before sorting or hashing.",
            "ar": "موقع البحث الخطي مقارنة بالفرز والتجزئة."
          }
        },
        {
          "title": "MDN: Array Lookup & Iteration Semantics",
          "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
          "type": "documentation",
          "source": "MDN",
          "category": "Programming",
          "language": "en",
          "description": {
            "en": "Clean iteration patterns with early loop exit.",
            "ar": "أنماط التكرار والخروج المبكر عند المطابقة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-SEARCH-E-001",
        "AL-LNS-E-002",
        "AL-LNS-M-003",
        "AL-LNS-M-004",
        "AL-LNS-E-005",
        "AL-LNS-H-006",
        "EXP-LNS-101",
        "EXP-LNS-102"
      ],
      "sections": [
        {
          "id": "sec-ls-theory",
          "type": "theory",
          "title": {
            "en": "When Is Linear Search Actually Optimal?",
            "ar": "متى يكون البحث الخطي هو الخيار الأمثل؟"
          },
          "isRequired": true,
          "content": {
            "en": "If an unsorted array will only be searched ONCE, sorting it first takes O(N log N) followed by O(log N): slower than doing a single O(N) Linear Search directly! Binary Search or Hash Tables pay off once multiple lookups amortize setup cost.\n\n### Linear Scan Tradeoffs & Sentinel Technique\n- Linear search visits index `0..n-1` checking `a[i] === target`: Best Case **O(1)** (index 0), Average/Worst Case **O(n)**, Auxiliary Space **O(1)**.\n- It is strictly optimal for unsorted data queried once, linked lists lacking random access, or tiny arrays (`n <= 16`) living inside one CPU cache line.",
            "ar": "إذا كنت ستبحث مرة واحدة فقط في مصفوفة غير مرتبة، فالمسح الخطي في O(N) أسرع من الفرز O(N log N)؛ أما عند تكرار البحث فالحل بالفرز والبحث الثنائي أو بـ Hash Table.\n\n### موازنات البحث الخطي وتقنية الحارس\n- يفحص البحث الخطي العناصر بالتسلسل: أفضل حالة `O(1)` وأسوأ حالة `O(n)` وذاكرة إضافية `O(1)`.\n- يظل الخيار الأسرع والأنسب عند البحث مرة واحدة بمصفوفة غير مرتبة أو عبر قائمة مترابطة أو مصفوفة بالغة الصغر."
          },
          "questions": [
            {
              "id": "q-ls-complexity",
              "question": {
                "en": "What is the worst-case time complexity of Linear Search on N elements?",
                "ar": "ما تعقيد أسوأ حالة للبحث الخطي على N عنصراً؟"
              },
              "options": [
                {
                  "id": "opt-2",
                  "text": {
                    "en": "O(log N)",
                    "ar": "O(log N)"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "O(1)",
                    "ar": "O(1)"
                  }
                },
                {
                  "id": "opt-1",
                  "text": {
                    "en": "O(N): checks every element until the end",
                    "ar": "O(N): يفحص كل العناصر حتى النهاية"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Absent targets force scanning indices 0..N-1 completely -> O(N).",
                "ar": "إذا كان العنصر غير موجود يضطر لفحص المصفوفة كاملة."
              }
            }
          ]
        },
        {
          "id": "sec-ls-mechanics",
          "type": "theory",
          "title": {
            "en": "When Linear Scan Beats Sorting & Sentinel Search",
            "ar": "متى يتفوق البحث الخطي على الفرز؟"
          },
          "isRequired": true,
          "content": {
            "en": "Linear Search makes zero assumptions about data order, making it strictly optimal for one single lookup on an unsorted slice (`O(N)`).\n\n1. Break-Even Point vs Sorting: Sorting costs `O(N log N)`. If you only execute 1 to 3 lookups on unsorted data, scanning linearly (`O(N)`) beats sorting first! Once queries repeat Q >= log N times, sort + Binary Search (`O((N + Q) log N)`) or Hash Map (`O(N + Q)`) wins decisively.\n2. Early Exit Average Case: Finding a guaranteed present item terminates halfway at `N / 2` steps average, though Big-O stays `O(N)`.\n3. Linked List Constraint: Even sorted Linked Lists cannot run `O(log N)` Binary Search cleanly because reaching `mid` takes `O(N)` hops!",
            "ar": "البحث الخطي لا يشترط ترتيب البيانات، ويكون هو الأمثل عند البحث مرة واحدة في قائمة غير مرتبة (`O(N)`):\n\n1. مقارنة مع الفرز ثم البحث الثنائي: الفرز يكلف `O(N log N)`، فإذا كنت ستبحث مرة واحدة فقط فالبحث الخطي أسرع! أما مع عشرات الاستعلامات فينتصر الفرز أو Hash Map.\n2. القائمة المترابطة Linked List حتى لو كانت مرتبة لا تدعم البحث الثنائي بزمن `O(log N)` لأن الوصول للمنتصف يكلف `O(N)`."
          },
          "questions": [
            {
              "id": "q-ls-one-query",
              "question": {
                "en": "Given an UNSORTED array of 100,000 items where you need to locate ONE maximum value once, why shouldn't you sort first?",
                "ar": "لديك مصفوفة غير مرتبة من 100,000 رقم وتريد إيجاد القيمة الكبرى مرة واحدة، لماذا لا يُنصح بفرزها أولاً؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Linear scan runs in O(1)",
                    "ar": "المسح الخطي يستغرق O(1)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "A single linear pass finds the max in O(N), faster than O(N log N) comparison sorting",
                    "ar": "المسح الخطي يجد أكبر قيمة في O(N) وهو أسرع من تكلفة الفرز O(N log N)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Sorting destroys negative values",
                    "ar": "الفرز يحذف الأرقام السالبة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Sorting pays extra O(log N) factor for full ordering when a single O(N) sweep suffices.",
                "ar": "الفرز يكلف O(N log N) بلا داعٍ عندما يكفي مرور واحد O(N)."
              }
            }
          ]
        },
        {
          "id": "sec-ls-code",
          "type": "code",
          "title": {
            "en": "Linear Search Template",
            "ar": "كود البحث الخطي القياسي"
          },
          "isRequired": true,
          "content": {
            "en": "### Early Return & All-Matches Variants\n- Returning immediately (`return i`) yields first matching index and avoids trailing wasted scans.\n- Experiment with modifying `linearSearch` in **Live JS Sandbox** to return all matching indices or last occurrence.",
            "ar": "### الخروج المبكر وصور البحث المتعددة\n- الإرجاع الفوري عند المطابقة الأولى يوفر بقية المقارنات ويحدد الظهور الأول.\n- عدّل الدالة في **Live JS Sandbox** لتجميع كافة فهارس التكرار في مصفوفة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Immediate return on match gives O(1) best case when found near front and O(N) worst case.",
            "ar": "الخروج المبكر عند أول تطابق يحقق O(1) في أفضل حالة و O(N) في الأسوأ."
          },
          "expectedOutput": "Returns matching index or -1",
          "questions": [
            {
              "id": "q-ls-sentinel-res",
              "question": {
                "en": "What should a canonical Linear Search helper return when `target` is absent everywhere in the array?",
                "ar": "ما القيمة المتعارف على إرجاعها من دالة البحث الخطي عند عدم العثور على الهدف في أي موضع؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "-1 (sentinel invalid index clearly distinguishable from valid indices 0..N-1)",
                    "ar": "-1 (قيمة حارسة لا تتداخل مع الفهارس الصحيحة 0..N-1)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Array length N + 100",
                    "ar": "طول المصفوفة + 100"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Index 0",
                    "ar": "الفهرس 0"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`-1` (or `Optional.empty` / `npos`) cleanly separates \"not found\" from valid index `0`.",
                "ar": "القيمة `-1` تميز حالة عدم الوجود بوضوح عن أول عنصر عند الفهرس `0`."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-ls-bounds-unsorted",
      "displayOrder": 2,
      "title": {
        "en": "Sentinels, Early Exit & Unsorted Constraints",
        "ar": "حارس النهاية والإرجاع المبكر والبيانات غير المرتبة"
      },
      "description": {
        "en": "Focused session covering Sentinels, Early Exit & Unsorted Constraints inside Linear Search Foundations.",
        "ar": "جلسة مركزة تغطي حارس النهاية والإرجاع المبكر والبيانات غير المرتبة ضمن وحدة أساسيات البحث الخطي."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Decide when keeping data unsorted (1-off O(N) scan) beats paying O(N log N) to sort first."
        ],
        "ar": [
          "تحديد متى يكون البحث الخطي أسرع من فرز البيانات أولاً."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-LNS-103"
      ],
      "sections": [
        {
          "id": "sec-ls-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Overwriting Loop Return & Off-by-One Indexes",
            "ar": "أخطاء شائعة: الإرجاع المبكر '-1' داخل جسم الحلقة"
          },
          "isRequired": true,
          "content": {
            "en": "Classic beginner bug: putting `else { return -1; }` INSIDE the `for` loop! If `arr[0] != target`, the function returns `-1` on iteration 0 without inspecting indices `1..N-1`! Only return `-1` AFTER the full loop finishes.\n\n### Loop Return & Boundary Mistakes\n- Putting `return -1;` inside the `else` branch of iteration `i = 0` aborts search after inspecting only the first element!\n- Only conclude absence (`-1`) strictly AFTER the entire loop finishes checking `n - 1`.",
            "ar": "أشهر خطأ للمبتدئين هو وضع `else return -1;` داخل حلقة `for`! هذا يعيد `-1` فور اختلاف أول عنصر قبل فحص بقية المصفوفة؛ يجب وضع `return -1` بعد انتهاء الحلقة.\n\n### أخطاء شائعة في كتابة البحث الخطي\n- وضع `return -1;` داخل فرع `else` بالحلقة ينهي البحث من أول عنصر غير مطابق!\n- الإرجاع بقيمة `-1` يجب أن يقع خارج الحلقة بعد إتمام فحص كل العناصر."
          },
          "questions": [
            {
              "id": "q-ls-early-fail",
              "question": {
                "en": "What happens if `if (a[i] == target) return i; else return -1;` is placed directly inside a search loop?",
                "ar": "ماذا يحدث إذا كُتبت `else return -1;` داخل حلقة البحث الخطي؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "It checks the array backward",
                    "ar": "تفحص المصفوفة من النهاية للبداية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It finds duplicates automatically",
                    "ar": "تجد القيم المكررة تلقائياً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "It exits on index 0 returning -1 whenever the very first element doesn't match target",
                    "ar": "تنتهي الدالة عند الفهرس 0 وتعيد -1 بمجرد ألا يطابق العنصر الأول فقط"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Mismatching one slot proves nothing about remaining slots; return `-1` strictly after exhausting all candidates.",
                "ar": "عدم مطابقة عنصر واحد لا ينفي وجود الهدف لاحقاً، لذا يكون `return -1` بعد الحلقة."
              }
            }
          ]
        },
        {
          "id": "sec-linear-search-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Linear Search Foundations: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: أساسيات البحث الخطي"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Implement clean Linear Search with `-1` sentinel return on miss.\n- Decide when keeping data unsorted (1-off O(N) scan) beats paying O(N log N) to sort first.\n\n### Applied Drill\nCount maximum comparisons Linear Search needs on `1,000` unsorted IDs vs sorting + Binary Search for `1` lookup vs `10,000` lookups.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تنفيذ خوارزمية البحث الخطي وإرجاع `-1` عند عدم العثور على الهدف.\n- تحديد متى يكون البحث الخطي أسرع من فرز البيانات أولاً.\n\n### تمرين عملي\nقارن عدد العمليات لـ `1,000` عنصر غير مرتب عند إجراء استعلام واحد مقابل إجراء `10,000` استعلام."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DS-ARR-E-001",
    "AL-BIGO-E-001",
    "AL-SEARCH-M-002",
    "DS-ARRTRAV-E-001",
    "EXP-LNS-104",
    "EXP-LNS-105"
  ]
})
    ]
  }),
  "concept-binary-search": defineConcept({
    id: "concept-binary-search",
    title: {"en":"Binary Search","ar":"البحث الثنائي"},
    description: {"en":"O(log N) searching on sorted collections and monotonic optimization spaces.","ar":"البحث السريع O(log N) في المصفوفات المرتبة وعلى مساحات القرار الرتيبة."},
    units: [
defineUnit({
  "id": "unit-binary-search-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Binary Search Foundations (Shared)",
    "ar": "أساسيات البحث الثنائي (وحدة مشتركة)"
  },
  "description": {
    "en": "Sorted array midpoint halving, lower/upper bounds for duplicates, and integer overflow safety.",
    "ar": "تنصيف المجال في المصفوفات المرتبة، البحث عن أول/آخر تكرار، والحماية من فيض الأعداد."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 45,
  "tags": [
    "binary-search",
    "searching",
    "algorithms"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Trace `left`, `right`, and `mid = left + (right - left) / 2` boundary updates without infinite loops.",
      "Locate leftmost `lower_bound` and rightmost `upper_bound` on duplicate keys.",
      "Reuse this foundation seamlessly across Algorithms & Competitive Programming."
    ],
    "ar": [
      "تتبع مؤشرات `left` و `right` وحساب المنتصف الآمن دون حلقات لا نهائية.",
      "إيجاد أول وآخر ظهور عند وجود عناصر متكررة (`lower_bound` / `upper_bound`).",
      "فهم إعادة استخدام هذه الوحدة المشتركة عبر مسارَي الخوارزميات والبرمجة التنافسية."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "binary-search-visualizer"
  ],
  "externalReferences": [
    {
      "title": "GeeksforGeeks: Binary Search Walkthrough",
      "url": "https://www.geeksforgeeks.org/binary-search/",
      "type": "practice_problem",
      "source": "GeeksforGeeks"
    },
    {
      "title": "CP-Algorithms: Binary Search & Lower Bound",
      "url": "https://cp-algorithms.com/num_methods/binary_search.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Searching",
      "language": "en",
      "description": {
        "en": "Canonical invariant-based binary search formulation.",
        "ar": "صياغة متماسكة للبحث الثنائي والبحث على الإجابة."
      }
    },
    {
      "title": "cppreference: std::lower_bound",
      "url": "https://en.cppreference.com/w/cpp/algorithm/lower_bound",
      "type": "documentation",
      "source": "cppreference",
      "category": "STL Algorithms",
      "language": "en",
      "description": {
        "en": "Standard library binary search lower bound guarantee.",
        "ar": "توثيق دالة lower_bound القياسية."
      }
    },
    {
      "title": "USACO Guide: Binary Search Variants",
      "url": "https://usaco.guide/silver/binary-search",
      "type": "article",
      "source": "USACO Guide",
      "category": "Binary Search",
      "language": "en",
      "description": {
        "en": "Lower bound, monotonic predicates, and zero off-by-one bugs.",
        "ar": "متغيرات البحث الثنائي الخالية من الأخطاء."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-bs-halving-midpoint",
      "displayOrder": 1,
      "title": {
        "en": "Logarithmic Halving & Midpoint Overflow Guards",
        "ar": "تنصيف مجال البحث وتفادي تجاوز قيمة المنتصف"
      },
      "description": {
        "en": "Focused session covering Logarithmic Halving & Midpoint Overflow Guards inside Binary Search Foundations (Shared).",
        "ar": "جلسة مركزة تغطي تنصيف مجال البحث وتفادي تجاوز قيمة المنتصف ضمن وحدة أساسيات البحث الثنائي (وحدة مشتركة)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace `left`, `right`, and `mid = left + (right - left) / 2` boundary updates without infinite loops."
        ],
        "ar": [
          "تتبع مؤشرات `left` و `right` وحساب المنتصف الآمن دون حلقات لا نهائية."
        ]
      },
      "externalReferences": [
        {
          "title": "GeeksforGeeks: Binary Search Walkthrough",
          "url": "https://www.geeksforgeeks.org/binary-search/",
          "type": "practice_problem",
          "source": "GeeksforGeeks"
        },
        {
          "title": "CP-Algorithms: Binary Search & Lower Bound",
          "url": "https://cp-algorithms.com/num_methods/binary_search.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Searching",
          "language": "en",
          "description": {
            "en": "Canonical invariant-based binary search formulation.",
            "ar": "صياغة متماسكة للبحث الثنائي والبحث على الإجابة."
          }
        },
        {
          "title": "cppreference: std::lower_bound",
          "url": "https://en.cppreference.com/w/cpp/algorithm/lower_bound",
          "type": "documentation",
          "source": "cppreference",
          "category": "STL Algorithms",
          "language": "en",
          "description": {
            "en": "Standard library binary search lower bound guarantee.",
            "ar": "توثيق دالة lower_bound القياسية."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-SEARCH-M-002",
        "AL-BSR-E-002",
        "AL-BSR-M-003",
        "AL-BSR-M-004",
        "AL-BSR-H-005",
        "AL-BSR-E-006",
        "AL-SEARCH-H-003",
        "EXP-BSR-101",
        "EXP-BSR-103",
        "EXP-BSR-104"
      ],
      "sections": [
        {
          "id": "sec-bs-intro",
          "type": "theory",
          "title": {
            "en": "Monotonic Halving & Lower/Upper Bounds",
            "ar": "التنصيف الرتيب والحدود السفلى والعليا"
          },
          "isRequired": true,
          "content": {
            "en": "Binary Search shrinks a valid candidate window `[left, right]` by half every step -> O(log N).\n\nCritical implementation details:\n1. Sorted requirement: Without sorted monotonic ordering, discarding half is invalid.\n2. Safe midpoint: `mid = left + (right - left) / 2` avoids signed 32-bit overflow when `left + right > 2^31 - 1`.\n3. Duplicates: `lower_bound(x)` finds the FIRST index with `arr[i] >= x`.\n\n### Monotonic Halving & Bound Arithmetic Trace\n- Over `1,000,000` sorted rows (`~2^20`), Binary Search inspects at most **20 comparisons** (`ceil(log2(N))`), whereas Linear Search can take **1,000,000**.\n- `lower_bound(x)` targets the FIRST index where `a[i] >= x`, while `upper_bound(x)` targets the FIRST index where `a[i] > x` (count of `x` = `upper - lower`).",
            "ar": "يقلّص البحث الثنائي مجال البحث إلى النصف في كل مقارنة (O(log N)) بشرط أن تكون البيانات مرتبة.\n\nنقاط حاسمة في الكود:\n• الصيغة الآمنة للمنتصف `left + (right - left) / 2` تحمي من فيض الذاكرة للأعداد الكبيرة.\n• في حال التكرار، تجد `lower_bound(x)` أول فهرس يحقق `arr[i] >= x`.\n\n### تتبع البحث الثنائي وحساب الحدود\n- في مليون سجل مرتب يحتاج البحث الثنائي 20 مقارنة على الأكثر مقارنةً بمليون مقارنة في البحث الخطي.\n- دالة `lower_bound` تحدد أول فهرس `>= x` و `upper_bound` تحدد أول فهرس `> x` (وعدد التكرارات يساوي الفرق بينهما)."
          },
          "questions": [
            {
              "id": "q-bs-sorted-req",
              "question": {
                "en": "What mandatory precondition allows standard Binary Search to safely discard half the array?",
                "ar": "ما الشرط الأساسي الذي يتيح للبحث الثنائي استبعاد نصف المصفوفة بأمان؟"
              },
              "options": [
                {
                  "id": "opt-1",
                  "text": {
                    "en": "The elements must be sorted in monotonic order",
                    "ar": "يجب أن تكون العناصر مرتبة ترتيباً رتيباً"
                  }
                },
                {
                  "id": "opt-2",
                  "text": {
                    "en": "All elements must be unique positives",
                    "ar": "أن تكون موجبة وفريدة فقط"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "Array size must be even",
                    "ar": "أن يكون الطول زوجياً"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Only sorted ordering guarantees all items left/right of `mid` share strict `<` or `>` relations to `arr[mid]`.",
                "ar": "الترتيب وحده يضمن أن كل ما على اليسار أصغر وما على اليمين أكبر من المنتصف."
              }
            }
          ]
        },
        {
          "id": "sec-bs-mechanics",
          "type": "theory",
          "title": {
            "en": "Lower Bound, Upper Bound & Overflow-Safe Midpoints",
            "ar": "الحد الأدنى Lower Bound والحد الأعلى وحساب المنتصف الآمن"
          },
          "isRequired": true,
          "content": {
            "en": "Beyond finding an exact equality hit, Binary Search shines on duplicates via Boundary Search:\n\n1. `lower_bound(x)`: Smallest index where `a[i] >= x` (first occurrence or insertion position).\n2. `upper_bound(x)`: Smallest index where `a[i] > x` (one past the last occurrence, so frequency of `x` equals `upper_bound - lower_bound` in O(log N)!).\n3. Integer Overflow Midpoint: Computing `(lo + hi) / 2` can overflow 32-bit `int` when `lo + hi > 2^31 - 1`; ALWAYS write `lo + (hi - lo) / 2`!\n4. Monotonicity Condition: Binary search works on ANY ordered domain where predicate `P(x)` switches strictly once (`FFF...TTT` or `TTT...FFF`).\n\n### Monotonic Halving & Bound Arithmetic Trace\n- Over `1,000,000` sorted rows (`~2^20`), Binary Search inspects at most **20 comparisons** (`ceil(log2(N))`), whereas Linear Search can take **1,000,000**.\n- `lower_bound(x)` targets the FIRST index where `a[i] >= x`, while `upper_bound(x)` targets the FIRST index where `a[i] > x` (count of `x` = `upper - lower`).",
            "ar": "لا يقتصر البحث الثنائي على وجود القيمة فقط، بل يتألق في التعامل مع العناصر المكررة:\n\n1. `lower_bound(x)`: أول فهرس يحقق `a[i] >= x` (بداية تكرار القيمة).\n2. `upper_bound(x)`: أول فهرس يحقق `a[i] > x`؛ وبالتالي عدد تكرارات `x` يساوي الفرق بينهما بزمن `O(log N)`!\n3. تجنب Overflow: كتابة `(lo + hi) / 2` قد تسبب فيضاناً مع الفهارس الكبيرة، والبديل الآمن هو `lo + (hi - lo) / 2`.\n\n### تتبع البحث الثنائي وحساب الحدود\n- في مليون سجل مرتب يحتاج البحث الثنائي 20 مقارنة على الأكثر مقارنةً بمليون مقارنة في البحث الخطي.\n- دالة `lower_bound` تحدد أول فهرس `>= x` و `upper_bound` تحدد أول فهرس `> x` (وعدد التكرارات يساوي الفرق بينهما)."
          },
          "questions": [
            {
              "id": "q-bs-freq",
              "question": {
                "en": "In a sorted array `a` of length 10^6, how fast can `upper_bound(a, x) - lower_bound(a, x)` count all occurrences of `x`?",
                "ar": "في مصفوفة مرتبة حجمها 10^6، ما التعقيد الزمني لحساب عدد تكرارات `x` باستخدام `upper_bound - lower_bound`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "O(N log N)",
                    "ar": "O(N log N)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "O(N)",
                    "ar": "O(N)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "O(log N)",
                    "ar": "O(log N)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Two O(log N) boundary binary searches locate both endpoints immediately without counting linearly.",
                "ar": "بحثان ثنائيان يحددان البداية والنهاية في `O(log N)` دون المرور على التكرارات."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-bs-lower-upper",
      "displayOrder": 2,
      "title": {
        "en": "Lower Bound, Upper Bound & Duplicate Ranges",
        "ar": "الحد الأدنى Lower Bound والأعلى وتكرار القيم"
      },
      "description": {
        "en": "Focused session covering Lower Bound, Upper Bound & Duplicate Ranges inside Binary Search Foundations (Shared).",
        "ar": "جلسة مركزة تغطي الحد الأدنى Lower Bound والأعلى وتكرار القيم ضمن وحدة أساسيات البحث الثنائي (وحدة مشتركة)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Locate leftmost `lower_bound` and rightmost `upper_bound` on duplicate keys."
        ],
        "ar": [
          "إيجاد أول وآخر ظهور عند وجود عناصر متكررة (`lower_bound` / `upper_bound`)."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-BSR-102"
      ],
      "sections": [
        {
          "id": "sec-bs-code",
          "type": "code",
          "title": {
            "en": "Overflow-Safe Standard & Lower-Bound Binary Search",
            "ar": "التنفيذ الآمن للبحث الثنائي و lower_bound"
          },
          "isRequired": true,
          "content": {
            "en": "### Overflow-Safe Midpoint & Custom Array Lab\n- Always compute `mid = left + Math.floor((right - left) / 2)` so `(left + right)` never overflows signed 32-bit bounds.\n- Open the enhanced **Binary Search Visualizer** below and enter your own sorted comma-separated numbers!",
            "ar": "### تجنب فيضان المنتصف وتجربة مصفوفة مخصصة\n- استخدم دوماً `left + Math.floor((right - left) / 2)` لمنع فيضان الجمع في 32 بت.\n- أدخل مصفوفة مرتبة من اختيارك في **محاكي البحث الثنائي** بالأسفل وجرّب قيماً موجودة ومفقودة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Moving strictly past `mid` (`mid + 1` or `mid - 1`) guarantees `[left, right]` shrinks every iteration and never hangs.",
            "ar": "تحديث الحدود عبر `mid + 1` أو `mid - 1` يضمن تقلص المجال دائماً وعدم الوقوع في حلقة لا نهائية."
          },
          "expectedOutput": "Finds index in <= ceil(log2(N)) iterations",
          "questions": [
            {
              "id": "q-bs-overflow",
              "question": {
                "en": "Why is `mid = left + (right - left) / 2` safer than `(left + right) / 2`?",
                "ar": "لماذا تُعد الصيغة `left + (right - left) / 2` أكثر أماناً من `(left + right) / 2`؟"
              },
              "options": [
                {
                  "id": "opt-1",
                  "text": {
                    "en": "Prevents signed integer overflow when `left + right` exceeds `INT_MAX`",
                    "ar": "تمنع فيض الأعداد الصحيحة عندما يتجاوز مجموع الحدين سعة int"
                  }
                },
                {
                  "id": "opt-2",
                  "text": {
                    "en": "Rounds fractions upward",
                    "ar": "تقرب للأعلى"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "Works on unsorted arrays",
                    "ar": "تعمل بدون ترتيب"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Subtracting first keeps the intermediate term inside array range before adding to `left`.",
                "ar": "حساب الفرق `right - left` أولاً يبقي الناتج داخل المدى المسموح."
              }
            }
          ]
        },
        {
          "id": "sec-bs-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Binary Search Simulator",
            "ar": "محاكي البحث الثنائي التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Custom Sorted Array & Halving Probes\nEnter custom sorted arrays and search targets (present and missing) to verify O(log n) interval collapse.\n\n**Experiments to Run:**\n1. Set a custom sorted array like `3, 9, 14, 21, 35, 48, 72` and probe target `35`.\n2. Probe missing target `50` and observe `left > right` clean termination.\n3. Step forward comparing `arr[mid]` against target each beat.",
            "ar": "### المعمل التفاعلي: البحث الثنائي بمصفوفات مخصصة\nأدخل مصفوفة مرتبة وقيمة هدف (موجودة أو مفقودة) لتتبع تقليص المجال.\n\n**تجارب مقترحة:**\n1. أدخل مصفوفة مخصصة وجرب البحث عن عنصر موجود.\n2. ابحث عن رقم غير موجود لمراقبة توقف الحلقة عندما `left > right`.\n3. قارن عدد الخطوات الفعلية بقيمة `log2(N)`."
          },
          "interactiveModuleId": "binary-search-visualizer"
        }
      ]
    },
    {
      "id": "sess-bs-variants",
      "displayOrder": 3,
      "title": {
        "en": "Rotated Arrays & Floating-Point Binary Search",
        "ar": "المصفوفات المدورة والبحث الثنائي على الأعداد الحقيقية"
      },
      "description": {
        "en": "Focused session covering Rotated Arrays & Floating-Point Binary Search inside Binary Search Foundations (Shared).",
        "ar": "جلسة مركزة تغطي المصفوفات المدورة والبحث الثنائي على الأعداد الحقيقية ضمن وحدة أساسيات البحث الثنائي (وحدة مشتركة)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Reuse this foundation seamlessly across Algorithms & Competitive Programming."
        ],
        "ar": [
          "فهم إعادة استخدام هذه الوحدة المشتركة عبر مسارَي الخوارزميات والبرمجة التنافسية."
        ]
      },
      "assessmentQuestionIds": [
        "AL-BSVAR-M-001",
        "AL-BOA-E-002",
        "AL-BOA-M-003",
        "AL-BOA-H-005",
        "AL-BOA-E-006",
        "AL-INTP-M-001"
      ],
      "sections": [
        {
          "id": "sec-bs-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Infinite 2-Element Loops & Unsorted Inputs",
            "ar": "أخطاء شائعة: الحلقات اللانهائية على آخر عنصرين واستخدامه دون ترتيب"
          },
          "isRequired": true,
          "content": {
            "en": "Classic bug: Writing `while (lo < hi)` with `mid = (lo + hi) / 2` and setting `lo = mid`! When `lo = 4, hi = 5`, floor division gives `mid = 4`, resetting `lo = 4` forever! Always pair interval shrinking rules carefully (`hi = mid; lo = mid + 1` OR ceil `(lo + hi + 1)/2` with `lo = mid`).\n\n### Classic Binary Search Bugs\n1. Forgetting array sortedness precondition yields silent wrong misses.\n2. Updating `l = mid` with floor `mid = (l + r) / 2` freezes `[l..r]` at length 2 (`[4..5]`). Save candidate `ans = mid` cleanly and advance `l = mid + 1` or `r = mid - 1`!",
            "ar": "فخ مشهور: إذا كتبت `while (lo < hi)` وحسبت `mid = lo + (hi - lo)/2` ثم وضعت `lo = mid` فقد يثبت المؤشران على `[4, 5]` إلى الأبد! استخدم دائماً `lo = mid + 1` مع `hi = mid` أو التقريب للأعلى عند تحريك `lo` إلى `mid`.\n\n### أخطاء البحث الثنائي الشائعة\n1. تطبيق الخوارزمية على بيانات غير مرتبة يعطي نتائج خاطئة صامتة.\n2. كتابة `l = mid` مع تقريب `mid` للأسفل يعلق بحلقة لا نهائية عند بقاء عنصرين؛ الأفضل حفظ `ans` وتقليص الحدود دوماً."
          },
          "questions": [
            {
              "id": "q-bs-inf-loop",
              "question": {
                "en": "With `lo = 2, hi = 3` and floor midpoint `mid = lo + (hi - lo) / 2`, which update risks an infinite loop inside `while (lo < hi)`?",
                "ar": "عند `lo = 2` و`hi = 3` وحساب المنتصف بالتقريب للأسفل (`mid = 2`)، أي تحديث يسبب حلقة لا نهائية داخل `while (lo < hi)`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Setting `hi = mid - 1`",
                    "ar": "وضع `hi = mid - 1`"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Setting `lo = mid` (keeps range [2, 3] unchanged forever)",
                    "ar": "وضع `lo = mid` لأن النطاق سيبقى [2, 3] بلا تقلص أبداً"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Setting `lo = mid + 1`",
                    "ar": "وضع `lo = mid + 1`"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "`mid` rounds down to `lo`, so updating `lo = mid` fails to strictly shrink `[lo, hi]`.",
                "ar": "التقريب للأسفل يعيد قيمة `mid == lo`، فالإبقاء على `lo = mid` يجمّد الحلقة."
              }
            }
          ]
        },
        {
          "id": "sec-binary-search-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Binary Search Foundations (Shared): Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: أساسيات البحث الثنائي (وحدة مشتركة)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Trace `left`, `right`, and `mid = left + (right - left) / 2` boundary updates without infinite loops.\n- Locate leftmost `lower_bound` and rightmost `upper_bound` on duplicate keys.\n- Reuse this foundation seamlessly across Algorithms & Competitive Programming.\n\n### Hands-On Challenge\nLoad `[4, 4, 4, 9, 12, 18]` into Live JS Sandbox and write `firstOccurrence(arr, 4)` + `lastOccurrence(arr, 4)` cleanly in `O(log n)`.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تتبع مؤشرات `left` و `right` وحساب المنتصف الآمن دون حلقات لا نهائية.\n- إيجاد أول وآخر ظهور عند وجود عناصر متكررة (`lower_bound` / `upper_bound`).\n- فهم إعادة استخدام هذه الوحدة المشتركة عبر مسارَي الخوارزميات والبرمجة التنافسية.\n\n### تحدي برمجي\nاكتب دالتين بزمن `O(log n)` في المختبر لإيجاد أول ظهور وآخر ظهور لقيمة مكررة داخل مصفوفة مرتبة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DM-SOLREC-M-001",
    "AL-TIME-M-001"
  ]
}),
defineUnit({
  "id": "unit-binary-search-on-answer",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Binary Search on Answer & Monotonic Spaces",
    "ar": "البحث الثنائي على الإجابة (Binary Search on Answer)"
  },
  "description": {
    "en": "Solving min-max optimization problems over monotonic predicates (`FFFFTTTT`) beyond physical arrays.",
    "ar": "تطبيق البحث الثنائي على فضاء الإجابات المحتملة عبر دوال التحقق الرتيبة."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 60,
  "tags": [
    "binary-search",
    "cp",
    "monotonic"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-binary-search-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Transform 'Minimize the maximum X' / 'Maximize the minimum X' into a monotonic boolean check `canAchieve(X)`.",
      "Identify exact `lo`/`hi` bounds across integers and floating-point domains."
    ],
    "ar": [
      "تحويل مسائل (تقليل القيمة العظمى / تعظيم القيمة الصغرى) إلى دالة تحقق رتيبة `canAchieve(X)`.",
      "ضبط الحدود الآمنة وحفظ أفضل إجابة صحيحة `ans`."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "binary-search-visualizer"
  ],
  "externalReferences": [
    {
      "title": "USACO Guide: Binary Search on Answer",
      "url": "https://usaco.guide/silver/binary-search",
      "type": "article",
      "source": "Other"
    },
    {
      "title": "CSES: Array Division (Binary Search on Answer)",
      "url": "https://cses.fi/problemset/task/1085/",
      "type": "practice_problem",
      "source": "CSES"
    },
    {
      "title": "CP-Algorithms: Parametric Binary Search on Answer",
      "url": "https://cp-algorithms.com/num_methods/binary_search.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Search on predicate boundaries for optimization problems.",
        "ar": "تطبيقات البحث الثنائي على دالة الاختبار."
      }
    },
    {
      "title": "CSES Problem Set: Factory Machines & Array Division",
      "url": "https://cses.fi/problemset/",
      "type": "cp_platform",
      "source": "CSES",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Canonical parametric binary search on answer tasks.",
        "ar": "مسائل تدريبية كلاسيكية على البحث على الإجابة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-boa-monotonic-predicate",
      "displayOrder": 1,
      "title": {
        "en": "Monotonic Predicate Design & Boundary Safety",
        "ar": "بناء دالة التحقق الرتيبة وضبط الحدود"
      },
      "description": {
        "en": "Focused session covering Monotonic Predicate Design & Boundary Safety inside Binary Search on Answer & Monotonic Spaces.",
        "ar": "جلسة مركزة تغطي بناء دالة التحقق الرتيبة وضبط الحدود ضمن وحدة البحث الثنائي على الإجابة (Binary Search on Answer)."
      },
      "estimatedMinutes": 30,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Transform 'Minimize the maximum X' / 'Maximize the minimum X' into a monotonic boolean check `canAchieve(X)`."
        ],
        "ar": [
          "تحويل مسائل (تقليل القيمة العظمى / تعظيم القيمة الصغرى) إلى دالة تحقق رتيبة `canAchieve(X)`."
        ]
      },
      "externalReferences": [
        {
          "title": "USACO Guide: Binary Search on Answer",
          "url": "https://usaco.guide/silver/binary-search",
          "type": "article",
          "source": "Other"
        },
        {
          "title": "CSES: Array Division (Binary Search on Answer)",
          "url": "https://cses.fi/problemset/task/1085/",
          "type": "practice_problem",
          "source": "CSES"
        },
        {
          "title": "CP-Algorithms: Parametric Binary Search on Answer",
          "url": "https://cp-algorithms.com/num_methods/binary_search.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Search on predicate boundaries for optimization problems.",
            "ar": "تطبيقات البحث الثنائي على دالة الاختبار."
          }
        }
      ],
      "assessmentQuestionIds": [
        "EXP-BOA-101",
        "EXP-BOA-102",
        "EXP-BOA-103",
        "EXP-BOA-104"
      ],
      "sections": [
        {
          "id": "sec-bsoa-theory",
          "type": "theory",
          "title": {
            "en": "Monotonic Feasibility Predicates (`FFFFTTTT`)",
            "ar": "دوال الجدوى الرتيبة (FFFFTTTT)"
          },
          "isRequired": true,
          "content": {
            "en": "Unlike foundational Binary Search on an array of numbers, CP problems often ask: \"What is the minimum truck capacity C to ship all boxes within D days?\"\n\nNotice monotonicity: if capacity `C` works (`can(C) == true`), every `C' > C` also works! Evaluating `0..totalWeight` produces `[F, F, F, ..., T, T, T]`. Binary searching for the FIRST `T` solves the optimization in `O(N · log(Sum))`!\n\n### Parametric Feasibility Pattern (`FFFFTTTT`)\n- Suppose ships carry boxes `[3, 2, 2, 4, 1, 4]` within `D = 3` days. You cannot split a box, so `lo = max(weights) = 4` and `hi = sum(weights) = 16`.\n- Predicate `canShip(cap)` greedily packs boxes per day; because bigger capacity never needs MORE days, answers stay monotonic (`FFFFTTTT`) across `[4..16]` -> solved in `O(n log sum)`.",
            "ar": "في البرمجة التنافسية لا نبحث داخل مصفوفة دائماً، بل نبحث عن قيمة الإجابة نفسها! إذا كان التحقق `can(x)` يحقق نمط `[F, F, F, T, T, T]` (أي كل ما هو أكبر من الإجابة ينجح أيضاً)، فإننا نبحث ثنائياً عن أصغر قيمة تحقق `true`.\n\n### نمط دالة الصلاحية الرتيبة (`FFFFTTTT`)\n- لنقل صناديق `[3, 2, 2, 4, 1, 4]` خلال `3` أيام، يبدأ الحد الأدنى للسعة من أثقل صندوق `4` حتى المجموع `16`.\n- دالة `canShip(cap)` تتصرف برتابة: زيادة السعة لا تزيد الأيام أبداً، مما يتيح البحث الثنائي على الإجابة بزمن `O(n log sum)`."
          },
          "questions": [
            {
              "id": "q-bsoa-pred",
              "question": {
                "en": "When `can(mid)` returns `true` while minimizing a threshold answer, how do you update your Binary Search window?",
                "ar": "عند البحث عن أصغر إجابة تحقق شرطاً، إذا أعادت الدالة `can(mid) == true`، كيف نحدث المجال؟"
              },
              "options": [
                {
                  "id": "r",
                  "text": {
                    "en": "Discard `mid` and set `left = mid + 1`",
                    "ar": "نستبعد mid ونذهب لليمين"
                  }
                },
                {
                  "id": "stop",
                  "text": {
                    "en": "Return immediately on the first true",
                    "ar": "نتوقف عند أول true"
                  }
                },
                {
                  "id": "left",
                  "text": {
                    "en": "Save `ans = mid`, and try smaller answers by setting `right = mid - 1`",
                    "ar": "نحفظ `ans = mid` ثم نبحث عن قيمة أصغر بوضع `right = mid - 1`"
                  }
                }
              ],
              "correctAnswerId": "left",
              "explanation": {
                "en": "Since `mid` is feasible, it becomes our best valid answer so far, and we shrink `right` leftward to check if an even smaller value also passes.",
                "ar": "لأن `mid` صالحة نحفظها كمرشح ثم نتحقق مما إذا كانت هناك قيمة أصغر صالحة في النصف الأيسر."
              }
            }
          ]
        },
        {
          "id": "sec-bsoa-mechanics",
          "type": "theory",
          "title": {
            "en": "Monotonic Predicate Design & Continuous Floating-Point Search",
            "ar": "بناء دالة التحقق الرتيبة والبحث الثنائي على الأعداد الحقيقية"
          },
          "isRequired": true,
          "content": {
            "en": "Binary Search on Answer flips hard optimization problems ('Minimize the Maximum load') into easy yes/no checks (`can(mid)`):\n\n1. Monotonicity Proof: Verify beforehand that if `can(x)` is feasible, then `can(x + 1)` (or `can(x - 1)`) is ALWAYS feasible too (`FFF...TTT`).\n2. Predicate Verification Complexity: If checking `can(X)` runs greedily in `O(N)`, sweeping answer bounds `[1 .. MaxAns]` runs in `O(N log MaxAns)`!\n3. Real-Valued Search (`eps` Trap): Instead of unreliable `while (hi - lo > 1e-9)` which can hang due to double precision limits, run a fixed `for (int iter = 0; iter < 80; iter++)` loop! 80 halvings shrink range by `2^80 (~10^24)`, exceeding double precision cleanly every single time!",
            "ar": "البحث الثنائي على الإجابة يحول مسائل التحسين الصعبة (مثل: أوجد أقل حد أقصى للحمولة) إلى اختبار بسيط نعم/لا `can(mid)`:\n\n1. شرط الرتابة: إذا صلح الجواب `x` فلا بد أن يصلح كل جواب أكبر (أو أصغر) لتظهر سلسلة `FFF...TTT`.\n2. التعقيد الإجمالي: `O(T(check) * log(Range))`.\n3. البحث على الأعداد العشرية: بدلاً من شرط الدقة المباشر الذي قد يعلق في حلقة بسبب حدود `double`، كرر البحث 80 مرة تماماً فتتقلص الفترة بنسبة `1 / 2^80` بدقة عالية وتضمن التوقف."
          },
          "questions": [
            {
              "id": "q-bsoa-float-iters",
              "question": {
                "en": "Why do competitive programmers prefer running 80 to 100 fixed iterations for real-valued binary search instead of `while (hi - lo > 1e-9)`?",
                "ar": "لماذا يفضّل المبرمجون تشغيل حلقة ثابتة من 80 إلى 100 تكرار في البحث الثنائي العشري بدلاً من `while (hi - lo > 1e-9)`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Floating point values cannot compare with `>`",
                    "ar": "لأن العشري لا يقبل المقارنة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "80 iterations yield exact integers",
                    "ar": "لأن 80 دورة تعطي أعداداً صحيحة دائماً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "IEEE 754 doubles can run out of mantissa bits before shrinking below eps on large magnitudes, hanging forever; 80 iterations always terminate with ~1e-24 precision",
                    "ar": "لأن دقة double قد تمنع تقلص الفرق دون `1e-9` عند الأرقام الكبيرة فتعلق الحلقة؛ أما 80 تكراراً فتتوقف حتماً بدقة فائقة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Doubles only possess ~53 bits of significand (~15 decimal digits); above `10^7`, `1e-9` falls below ULP spacing.",
                "ar": "حدود دقة `double` تمنع تمثيل فوارق أصغر من `ULP` عند القيم الكبيرة، والعدد الثابت للتكرارات يضمن التوقف الدقيق."
              }
            }
          ]
        },
        {
          "id": "sec-unit-binary-search-on-answer-viz",
          "type": "interactive",
          "isRequired": true,
          "interactiveModuleId": "binary-search-visualizer",
          "title": {
            "en": "Interactive Lab: Binary Search on Answer & Monotonic Spaces",
            "ar": "المختبر التفاعلي: البحث الثنائي على الإجابة (Binary Search on Answer)"
          },
          "content": {
            "en": "Explore Binary Search on Answer & Monotonic Spaces visually using live inputs, step-by-step traces, and state transitions inside the interactive simulator.",
            "ar": "جرّب مفاهيم البحث الثنائي على الإجابة (Binary Search on Answer) تفاعليا خطوة بخطوة مع تغيير المدخلات ومراقبة التحولات مباشرة في المحاكي."
          }
        }
      ]
    },
    {
      "id": "sess-boa-minimax",
      "displayOrder": 2,
      "title": {
        "en": "Minimax / Maximin Optimization & Ternary Search",
        "ar": "مسائل تصغير الأقصى وتكبير الأدنى والبحث الثلاثي"
      },
      "description": {
        "en": "Focused session covering Minimax / Maximin Optimization & Ternary Search inside Binary Search on Answer & Monotonic Spaces.",
        "ar": "جلسة مركزة تغطي مسائل تصغير الأقصى وتكبير الأدنى والبحث الثلاثي ضمن وحدة البحث الثنائي على الإجابة (Binary Search on Answer)."
      },
      "estimatedMinutes": 30,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Identify exact `lo`/`hi` bounds across integers and floating-point domains."
        ],
        "ar": [
          "ضبط الحدود الآمنة وحفظ أفضل إجابة صحيحة `ans`."
        ]
      },
      "assessmentQuestionIds": [
        "AL-TERN-H-001",
        "AL-BOA-M-004",
        "EXP-BOA-105"
      ],
      "sections": [
        {
          "id": "sec-bsoa-code",
          "type": "code",
          "title": {
            "en": "Binary Search on Answer C++ Template",
            "ar": "القالب الذهبي للبحث الثنائي على الإجابة"
          },
          "isRequired": true,
          "content": {
            "en": "### Floating-Point vs Integer Answer Loops\n- Keep integer bounds tight `[minValid..maxPossible]` and track `bestAns = mid` cleanly.\n- For continuous real answers (`sqrt(x)`, geometry), run 90-100 fixed binary-split iterations cleanly avoiding floating epsilon infinite loops.",
            "ar": "### حلقات الأعداد الصحيحة مقابل العشرية\n- حدد نطاق البحث بدقة واحفظ أفضل قيمة صالحة في `ans` مع تحريك الحدود لتفادي التعليق.\n- للمسائل العشرية اعتمد 100 تكرار ثابت بدلاً من مقارنة الفرق الصغير."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Recording `ans = mid` inside the feasible branch guarantees a crystal-clear off-by-one-free implementation.",
            "ar": "تخزين النتيجة `ans = mid` فور نجاح الشرط يجعل الكود واضحاً وخالياً من أخطاء الفهرسة."
          },
          "expectedOutput": "Optimal minimum capacity in O(N log Sum)",
          "questions": [
            {
              "id": "q-bsoa-ans-track",
              "question": {
                "en": "When minimizing a valid threshold `mid` inside a binary search where `can(mid) == true`, what must happen next to find a potentially even smaller valid answer?",
                "ar": "عند البحث عن أصغر إجابة صالحة وتحقق الشرط `can(mid) == true`، ما الخطوة الصحيحة التالية؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Return immediately",
                    "ar": "توقف فوراً وأعد mid"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Raise `lo = mid + 1` to look for larger answers",
                    "ar": "ارفع `lo = mid + 1` للبحث عن إجابة أكبر"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Save `ans = mid` and search lower half `hi = mid - 1`",
                    "ar": "احفظ `ans = mid` وابحث في النصف الأصغر `hi = mid - 1`"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Record the known feasible candidate `mid`, then tighten the upper bound to try smaller feasible candidates.",
                "ar": "نحتفظ بالخيار الممكن الحالي ثم نختبر النصف الأدنى بحثاً عن قيمة أصغر تحقق الشرط."
              }
            }
          ]
        },
        {
          "id": "sec-bsoa-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Narrow Initial Bounds & Non-Monotonic Predicates",
            "ar": "أخطاء شائعة: ضيق نطاق البحث الأولي أو عدم رتابة الدالة"
          },
          "isRequired": true,
          "content": {
            "en": "Always verify lower bound `lo` (e.g., `max(element)` when splitting packages!) and upper bound `hi` (e.g., `sum(elements)` in 64-bit `long long`), AND double check whether small values work while large fail or vice versa before writing update branches.\n\n### Predicate & Bound Bugs\n- Setting `lo = 0` instead of `max(weights)` lets infeasible low capacities pass false checks.\n- Double-check monotonicity BEFORE applying Binary Search on Answer; bimodal peaks fail cleanly.",
            "ar": "تأكد من بدء `lo` بأصغر قيمة ممكنة مثل أكبر عنصر مفرد في تقسيم المهام، ومن أن `hi` يستوعب مجموع كل العناصر في `long long`.\n\n### أخطاء الحدود والرتابة\n- بدء النطاق من `0` بدلاً من `max(weights)` يربك دالة الاختبار.\n- تحقق رياضياً من اتجاه التحول الواحد (`FFFTTT`) قبل كتابة الكود."
          },
          "questions": [
            {
              "id": "q-bsoa-bounds",
              "question": {
                "en": "In shipping packages with minimum ship capacity across `D` days, what MUST initial `lo` be set to at minimum?",
                "ar": "في مسألة تحديد أقل سعة سفينة لنقل جميع الشحنات خلال `D` يوم دون تقسيم أي طرد، ما الحد الأدنى الصحيح لقيمة البداية `lo`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Average weight * 2",
                    "ar": "ضعف المتوسط"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Zero",
                    "ar": "صفر"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "The maximum single package weight (no package can be split)",
                    "ar": "وزن أثقل شحنة مفردة (لأنه لا يمكن تقسيم الشحنة الواحدة)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Even with infinite days, every single indivisible package must fit on board, so `capacity >= max(weights)`.",
                "ar": "أي سعة أقل من أثقل شحنة واحدة لن تتمكن من حملها إطلاقاً."
              }
            }
          ]
        },
        {
          "id": "sec-binary-search-on-answer-summary",
          "type": "summary",
          "title": {
            "en": "Binary Search on Answer & Monotonic Spaces: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: البحث الثنائي على الإجابة (Binary Search on Answer)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Transform 'Minimize the maximum X' / 'Maximize the minimum X' into a monotonic boolean check `canAchieve(X)`.\n- Identify exact `lo`/`hi` bounds across integers and floating-point domains.\n\n### Coding Exercise\nAdapt the **Live JS Sandbox** binary search template to compute `integerSqrt(x)` for `x = 2,147,395,599` safely without overflow.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تحويل مسائل (تقليل القيمة العظمى / تعظيم القيمة الصغرى) إلى دالة تحقق رتيبة `canAchieve(X)`.\n- ضبط الحدود الآمنة وحفظ أفضل إجابة صحيحة `ans`.\n\n### تمرين برمجي\nحوّل قالب البحث الثنائي في المختبر لحساب الجذر التربيعي الصحيح لعدد كبير دون فيضان."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-SEARCH-H-003",
    "AL-BSVAR-M-001",
    "AL-SEARCH-M-002",
    "CP-TP-M-001",
    "AL-BOA-E-002",
    "AL-BOA-M-003",
    "AL-BOA-H-005",
    "AL-BOA-E-006"
  ]
})
    ]
  }),
  "concept-sorting": defineConcept({
    id: "concept-sorting",
    title: {"en":"Sorting Algorithms","ar":"خوارزميات الفرز"},
    description: {"en":"Comparison sorts (Bubble/Insertion/Merge/Quick/Heap), Stability, and linear Integer Sorts.","ar":"الفرز بالمقارنة (Merge/Quick/Heap)، الاستقرار، وخوارزميات الفرز الخطي."},
    units: [
defineUnit({
  "id": "unit-sorting-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Sorting Foundations: O(N²), O(N log N) & O(N+K)",
    "ar": "أساسيات الفرز: Merge و Quick و Heap و Counting"
  },
  "description": {
    "en": "Insertion/Bubble/Selection vs Merge/Quick/Heap Sort, stability, in-place constraints, and Counting/Radix Sort.",
    "ar": "مقارنة خوارزميات الفرز، فرق تسد Merge و Quick Sort، وفرز Counting و Radix."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 60,
  "tags": [
    "sorting",
    "algorithms",
    "divide-and-conquer"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-complexity-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-recursion-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Analyze why Merge Sort guarantees worst-case O(N log N) + stability with O(N) auxiliary RAM.",
      "Explain Quick Sort's pivot partitioning (O(N log N) avg, cache friendly) and randomized pivot protection.",
      "Choose Counting/Radix Sort when keys fall in small integer ranges to break Ω(N log N)."
    ],
    "ar": [
      "مقارنة Merge Sort (استقرار وضمان O(N log N)) و Quick Sort (في المكان و cache-friendly).",
      "تفسير خاصية الاستقرار (Stability) وأهميتها.",
      "معرفة متى يتفوق Counting و Radix Sort على خوارزميات المقارنة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "sorting-visualizer"
  ],
  "externalReferences": [
    {
      "title": "cppreference: std::sort & Introsort Complexity",
      "url": "https://en.cppreference.com/w/cpp/algorithm/sort",
      "type": "documentation",
      "source": "cppreference",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Strict weak ordering contract and O(N log N) worst-case guarantees.",
        "ar": "عقد الترتيب الصارم وتعقيد دالة الفرز القياسية."
      }
    },
    {
      "title": "VisuAlgo: Sorting Algorithms Animated Lab",
      "url": "https://visualgo.net/en/sorting",
      "type": "article",
      "source": "VisuAlgo",
      "category": "Sorting",
      "language": "en",
      "description": {
        "en": "Compare Bubble, Selection, Insertion, Merge, Quick, and Radix.",
        "ar": "محاكاة مرئية لجميع خوارزميات الفرز."
      }
    },
    {
      "title": "roadmap.sh: Divide & Conquer Sorting Track",
      "url": "https://roadmap.sh/datastructures-and-algorithms",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Comparison lower bounds and stability tradeoffs.",
        "ar": "الحد الأدنى للمقارنات وثبات الفرز."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-srt-quadratic",
      "displayOrder": 1,
      "title": {
        "en": "Quadratic Sorts: Insertion, Selection & Bubble",
        "ar": "خوارزميات الفرز التربيعية: الإدراج والاختيار والفقاعات"
      },
      "description": {
        "en": "Focused session covering Quadratic Sorts: Insertion, Selection & Bubble inside Sorting Foundations: O(N²), O(N log N) & O(N+K).",
        "ar": "جلسة مركزة تغطي خوارزميات الفرز التربيعية: الإدراج والاختيار والفقاعات ضمن وحدة أساسيات الفرز: Merge و Quick و Heap و Counting."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Analyze why Merge Sort guarantees worst-case O(N log N) + stability with O(N) auxiliary RAM."
        ],
        "ar": [
          "مقارنة Merge Sort (استقرار وضمان O(N log N)) و Quick Sort (في المكان و cache-friendly)."
        ]
      },
      "externalReferences": [
        {
          "title": "cppreference: std::sort & Introsort Complexity",
          "url": "https://en.cppreference.com/w/cpp/algorithm/sort",
          "type": "documentation",
          "source": "cppreference",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Strict weak ordering contract and O(N log N) worst-case guarantees.",
            "ar": "عقد الترتيب الصارم وتعقيد دالة الفرز القياسية."
          }
        },
        {
          "title": "VisuAlgo: Sorting Algorithms Animated Lab",
          "url": "https://visualgo.net/en/sorting",
          "type": "article",
          "source": "VisuAlgo",
          "category": "Sorting",
          "language": "en",
          "description": {
            "en": "Compare Bubble, Selection, Insertion, Merge, Quick, and Radix.",
            "ar": "محاكاة مرئية لجميع خوارزميات الفرز."
          }
        },
        {
          "title": "roadmap.sh: Divide & Conquer Sorting Track",
          "url": "https://roadmap.sh/datastructures-and-algorithms",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Comparison lower bounds and stability tradeoffs.",
            "ar": "الحد الأدنى للمقارنات وثبات الفرز."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-INP-E-001",
        "AL-BUB-E-001",
        "AL-SEL-E-001",
        "AL-INS-E-001",
        "AL-SRT-M-004",
        "AL-BUCK-M-001"
      ],
      "sections": [
        {
          "id": "sec-sort-theory",
          "type": "theory",
          "title": {
            "en": "Comparison Sorts, Stability & Breaking Ω(N log N)",
            "ar": "خوارزميات المقارنة والاستقرار والفرز غير المقارن"
          },
          "isRequired": true,
          "content": {
            "en": "• Elementary O(N²): Insertion Sort excels on small/nearly-sorted runs.\n• Merge Sort: Divide-and-conquer guaranteeing O(N log N) worst-case & stability, requiring O(N) temp buffer.\n• Quick Sort: Partitioning around a pivot gives fast O(N log N) average in-place speed (randomize pivot to avoid O(N²) on pre-sorted input).\n• Counting & Radix Sort: Non-comparison sorts running in O(N + K) on bounded integers.\n\n### Comparison Lower Bounds & Algorithm Tradeoffs\n- **O(N^2) Sorts:** Insertion Sort hits O(N) on nearly-sorted arrays and runs great for `N <= 32`; Bubble Sort exposes adjacent swaps clearly.\n- **O(N log N) Sorts:** Merge Sort guarantees worst-case O(N log N) and **Stability**, costing O(N) extra space; Quick Sort sorts in-place with great cache speed (randomized pivot guards O(N^2)); Introsort blends Quick + Heap + Insertion.\n- **O(N + K) Non-Comparison:** Counting/Radix Sort break the `Omega(N log N)` bound using bucket arithmetic when keys are small bounded integers.",
            "ar": "• خوارزميات O(N²): يتألق Insertion Sort على المصفوفات الصغيرة وشبه المرتبة.\n• Merge Sort: يضمن O(N log N) واستقراراً بتكلفة مساحة إضافية O(N).\n• Quick Sort: فائق السرعة عملياً في نفس الذاكرة مع اختيار محور عشوائي لتفادي أسوأ حالة.\n• الفرز الخطي (Counting / Radix): يتجاوز حد Ω(N log N) للأعداد الصحيحة محدودة المدى.\n\n### مقارنة خوارزميات الفرز والحد النظري\n- **الفرز التربيعي O(N^2):** يتفوق Insertion Sort على البيانات شبه المرتبة (`O(N)`) والصغيرة.\n- **O(N log N):** تضمن Merge Sort الاستقرار وثبات الزمن بمساحة O(N)، بينما يتفوق Quick Sort في الذاكرة والـ Cache مع محور عشوائي.\n- **فرز O(N + K):** تتجاوز Counting و Radix Sort حد `N log N` عند وجود مفاتيح رقمية محصورة."
          },
          "questions": [
            {
              "id": "q-sort-stability",
              "question": {
                "en": "If you sort e-commerce products by Price ascending, and want equal-priced products to keep their original rating order, which property do you require?",
                "ar": "إذا رتبت منتجات حسب السعر وتريد للتي لها نفس السعر أن تحافظ على ترتيبها الأصلي حسب التقييم، فأي خاصية فرز تحتاج؟"
              },
              "options": [
                {
                  "id": "heap",
                  "text": {
                    "en": "Unstable Heap Sort",
                    "ar": "Heap Sort غير المستقرة"
                  }
                },
                {
                  "id": "o1",
                  "text": {
                    "en": "Any O(N²) sort randomly",
                    "ar": "أي فرز عشوائي"
                  }
                },
                {
                  "id": "stab",
                  "text": {
                    "en": "A Stable sorting algorithm (such as Merge Sort or Timsort)",
                    "ar": "خوارزمية فرز مستقرة (Stable Sort مثل Merge Sort أو Timsort)"
                  }
                }
              ],
              "correctAnswerId": "stab",
              "explanation": {
                "en": "Stable sorts preserve input relative ordering on equal keys.",
                "ar": "الفرز المستقر يضمن بقاء الترتيب السابق للعناصر المتساوية في المفتاح."
              }
            }
          ]
        },
        {
          "id": "sec-sort-mechanics",
          "type": "theory",
          "title": {
            "en": "Stability, In-Place Memory, Lower Bounds & Quick vs Merge Sort",
            "ar": "ثبات الفرز ومقارنة Merge Sort وQuickSort والفرز الخطي"
          },
          "isRequired": true,
          "content": {
            "en": "Choosing the right sorting algorithm balances worst-case speed, extra memory, and key stability:\n\n1. Comparison Lower Bound (`Omega(N log N)`): Any sort comparing elements pairwise needs at least `log2(N!) ~ N log N` comparisons in the worst case.\n2. Merge Sort (`O(N log N)` worst-case, **Stable**, `O(N)` buffer): Splits evenly and merges smoothly; ideal for Linked Lists and stable multi-key sorting.\n3. Quicksort & Introsort (`O(N log N)` avg, **Unstable**, `O(log N)` stack): In-place cache champion; C++ `std::sort` uses **Introsort** (Quicksort + Heapsort fallback + Insertion Sort for tiny buckets) guaranteeing `O(N log N)` worst case!\n4. Non-Comparison Sorts (`Counting / Radix Sort`): When keys sit within bounded integer range `0..K`, Counting Sort hits `O(N + K)` by counting frequencies instead of comparing elements!",
            "ar": "اختيار خوارزمية الفرز يعتمد على أسوأ حالة ممكنة واستهلاك الذاكرة وثبات الترتيب:\n\n1. الحد الأدنى للمقارنات هو `O(N log N)` لأي فرز يعتمد على مقارنة عنصرين.\n2. Merge Sort: ثابت Stable وزمنه مضمون `O(N log N)` دائماً بذاكرة `O(N)`.\n3. Quicksort / Introsort: فائق السرعة في نفس الذاكرة In-place بفضل الـ Cache، ومكتبة C++ `std::sort` تبدأ بـ Quicksort وتنتقل إلى Heapsort لمنع أسوأ حالة `O(N^2)`.\n4. Counting & Radix Sort: تتجاوز حاجز `O(N log N)` إلى `O(N + K)` عبر حساب التكرارات لقيم صحيحة محدودة."
          },
          "questions": [
            {
              "id": "q-sort-stability",
              "question": {
                "en": "What does it mean for a sorting algorithm like Merge Sort to be **Stable**?",
                "ar": "ماذا يعني أن تكون خوارزمية الفرز مثل Merge Sort **ثابتة (Stable)**؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "It allocates zero temporary memory",
                    "ar": "لا تحجز أي ذاكرة مؤقتة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It always takes O(N) time",
                    "ar": "تستغرق O(N) دائماً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Elements with equal sort keys retain their original relative input order",
                    "ar": "تحتفظ العناصر المتساوية في مفتاح الفرز بترتيبها النسبي الأصلي كما وردت"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Sorting transactions by date after sorting by customer preserves chronological tie order only when the second sort is stable.",
                "ar": "ثبات الترتيب مهم عند الفرز المتعدد المعايير للحفاظ على ترتيب التعادلات السابقة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-srt-merge-quick",
      "displayOrder": 2,
      "title": {
        "en": "Merge Sort & Quicksort Partitioning Mechanics",
        "ar": "الفرز بالدمج Merge Sort والفرز السريع Quicksort"
      },
      "description": {
        "en": "Focused session covering Merge Sort & Quicksort Partitioning Mechanics inside Sorting Foundations: O(N²), O(N log N) & O(N+K).",
        "ar": "جلسة مركزة تغطي الفرز بالدمج Merge Sort والفرز السريع Quicksort ضمن وحدة أساسيات الفرز: Merge و Quick و Heap و Counting."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain Quick Sort's pivot partitioning (O(N log N) avg, cache friendly) and randomized pivot protection."
        ],
        "ar": [
          "تفسير خاصية الاستقرار (Stability) وأهميتها."
        ]
      },
      "assessmentQuestionIds": [
        "AL-SORT-M-002",
        "AL-SRT-E-002",
        "AL-SORT-E-001",
        "AL-SRT-H-005"
      ],
      "sections": [
        {
          "id": "sec-sort-code",
          "type": "code",
          "title": {
            "en": "Merge Sort Combine Step",
            "ar": "خطوة الدمج في Merge Sort"
          },
          "isRequired": true,
          "content": {
            "en": "### Tracing Stability & Custom Array Benchmarking\n- Stable sorts preserve original relative positions when keys tie (vital for multi-column UI/SQL sorting).\n- Use the **Sorting Visualizer** below with custom inputs like `[9, 8, 7, 6, 5]` vs `[1, 2, 3, 5, 4]` to watch swaps drop dramatically!",
            "ar": "### الاستقرار ومقارنة المدخلات المخصصة\n- الفرز المستقر يحفظ الترتيب الأصلي للعناصر المتساوية (مهم للفرز متعدد الأعمدة).\n- اختبر مصفوفة معكوسة وأخرى شبه مرتبة في **محاكي الفرز** بالأسفل لمراقبة فرق المقارنات والتبديلات."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Using `<=` when picking from the left half breaks ties cleanly to preserve stability.",
            "ar": "استخدام `<=` لأخذ العنصر من النصف الأيسر أولاً عند التساوي هو ما يصنع استقرار Merge Sort."
          },
          "expectedOutput": "Sorts array stably in O(N log N) time",
          "questions": [
            {
              "id": "q-sort-comparator",
              "question": {
                "en": "In C++ custom comparators (`sort(a.begin(), a.end(), cmp)`), what MUST `cmp(x, x)` return to obey Strict Weak Ordering?",
                "ar": "عند كتابة دالة مقارنة مخصصة `cmp(x, y)` في `std::sort` بلغة C++، ماذا يجب أن تعيد عند تساوي العنصرين `cmp(x, x)`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Random boolean",
                    "ar": "قيمة عشوائية"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "`false` cleanly (must use `<`, NEVER `<=`, or undefined crash occurs!)",
                    "ar": "`false` دائماً (استخدم `<` وليس `<=` لتجنب انهيار الترتيب الصارم)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "`true` to stabilize duplicates",
                    "ar": "`true` لتثبيت العناصر"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Strict Weak Ordering requires irreflexivity (`cmp(x, x) == false`); using `<=` can read out of bounds inside `std::sort`.",
                "ar": "استخدام `<=` يكسر Strict Weak Ordering وقد يدفع `std::sort` لتجاوز حدود المصفوفة."
              }
            }
          ]
        },
        {
          "id": "sec-sort-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Sorting Benchmark Visualizer",
            "ar": "محاكي خوارزميات الفرز التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Custom Arrays, Comparisons & Swap Counters\nLoad custom arrays (reverse-sorted, nearly-sorted, random) and benchmark Bubble Sort vs Selection Sort side by side.\n\n**Experiments to Run:**\n1. Enter a reverse array `90, 70, 50, 30, 10` and compare swap counts between Bubble and Selection Sort.\n2. Enter an already sorted array `10, 20, 30, 40, 50` and observe comparisons vs swaps.\n3. Randomize arrays and verify sorted suffix growth.",
            "ar": "### المعمل التفاعلي: مقارنة خوارزميات الفرز بمصفوفات مخصصة\nجرّب مصفوفة معكوسة أو شبه مرتبة وقارن عدد المقارنات والتبديلات.\n\n**تجارب مقترحة:**\n1. أدخل مصفوفة معكوسة وقارن تبديلات Bubble Sort مقابل Selection Sort.\n2. أدخل مصفوفة مرتبة مسبقاً لمراقبة عدد التبديلات.\n3. استخدم التوليد العشوائي لتتبع نمو الجزء المرتب."
          },
          "interactiveModuleId": "sorting-visualizer"
        }
      ]
    },
    {
      "id": "sess-srt-linear-stability",
      "displayOrder": 3,
      "title": {
        "en": "Counting/Radix Sort & Stability Guarantees",
        "ar": "الفرز بالعد والجذور وضمان الاستقرار في الفرز"
      },
      "description": {
        "en": "Focused session covering Counting/Radix Sort & Stability Guarantees inside Sorting Foundations: O(N²), O(N log N) & O(N+K).",
        "ar": "جلسة مركزة تغطي الفرز بالعد والجذور وضمان الاستقرار في الفرز ضمن وحدة أساسيات الفرز: Merge و Quick و Heap و Counting."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose Counting/Radix Sort when keys fall in small integer ranges to break Ω(N log N)."
        ],
        "ar": [
          "معرفة متى يتفوق Counting و Radix Sort على خوارزميات المقارنة."
        ]
      },
      "assessmentQuestionIds": [
        "AL-STAB-E-001",
        "AL-SRT-E-006",
        "AL-COUNT-M-001",
        "AL-SRT-M-003",
        "AL-RADIX-M-001"
      ],
      "sections": [
        {
          "id": "sec-sort-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Quicksort O(N^2) on Already-Sorted Inputs & Invalid `<=` Comparators",
            "ar": "أخطاء شائعة: تدهور Quicksort لتربيعي والمقارنة بـ <="
          },
          "isRequired": true,
          "content": {
            "en": "Always randomize pivot selection (or median-of-three) in Quicksort so pre-sorted arrays don't hit `O(N^2)`, and remember JS `.sort()` sorts NUMBERS lexicographically as strings (`[10, 2]`) unless passing `(a, b) => a - b`!\n\n### Comparator & Pivot Pitfalls\n- Custom comparators MUST enforce Strict Weak Ordering: `cmp(a, a)` MUST return `false` (`<` NOT `<=`, or runtimes crash!).\n- Deterministic first-element pivots make naive Quick Sort degrade to `O(N^2)` on sorted arrays.",
            "ar": "استخدم محوراً عشوائياً في Quicksort، وانتبه في JavaScript أن `.sort()` بدون دالة مقارنة تفرز الأرقام كنصوص (`10` قبل `2`)!\n\n### أخطاء المقارن والمحور (Pivot)\n- يجب أن يُرجع المقارن المخصص `false` عند تساوي العنصرين (`<` وليس `<=`).\n- اختيار أول عنصر دائماً كمحور يجعل Quick Sort بطيئاً `O(N^2)` على مصفوفات مرتبة."
          },
          "questions": [
            {
              "id": "q-sort-js-trap",
              "question": {
                "en": "In JavaScript, what does `[10, 2, 30].sort()` return WITHOUT a comparator argument?",
                "ar": "في JavaScript، ماذا يُرجع `[10, 2, 30].sort()` بدون تمرير دالة مقارنة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "[30, 10, 2]",
                    "ar": "[30, 10, 2]"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "[2, 10, 30]",
                    "ar": "[2, 10, 30]"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "[10, 2, 30] because default JS `.sort()` converts numbers to UTF-16 strings",
                    "ar": "[10, 2, 30] لأن الترتيب الافتراضي في JS يفرز كنصوص أبجدياً"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Always pass `(a, b) => a - b` for numeric sorting in JavaScript.",
                "ar": "في JavaScript يجب تمرير `(a, b) => a - b` عند فرز الأرقام."
              }
            }
          ]
        },
        {
          "id": "sec-sorting-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Sorting Foundations: O(N²), O(N log N) & O(N+K): Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: أساسيات الفرز: Merge و Quick و Heap و Counting"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Analyze why Merge Sort guarantees worst-case O(N log N) + stability with O(N) auxiliary RAM.\n- Explain Quick Sort's pivot partitioning (O(N log N) avg, cache friendly) and randomized pivot protection.\n- Choose Counting/Radix Sort when keys fall in small integer ranges to break Ω(N log N).\n\n### Applied Drill\nRun Bubble vs Selection Sort in the visualizer on reverse-sorted `80, 60, 40, 20, 10` and verify why Selection Sort caps swaps strictly at `N - 1`.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- مقارنة Merge Sort (استقرار وضمان O(N log N)) و Quick Sort (في المكان و cache-friendly).\n- تفسير خاصية الاستقرار (Stability) وأهميتها.\n- معرفة متى يتفوق Counting و Radix Sort على خوارزميات المقارنة.\n\n### تمرين المختبر\nقارن Bubble و Selection Sort على `80, 60, 40, 20, 10` ولاحظ لماذا لا تتجاوز تبديلات Selection Sort قيمة `N - 1`."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-HEAPSORT-M-001"
  ]
})
    ]
  }),
  "concept-greedy": defineConcept({
    id: "concept-greedy",
    title: {"en":"Greedy Algorithms","ar":"الخوارزميات الجشعة"},
    description: {"en":"Making provably safe locally optimal choices (interval scheduling, Huffman, MST intuition).","ar":"اتخاذ الاختيار الأفضل محلياً عند توفر شروط الأمثلية الجشعة."},
    units: [
defineUnit({
  "id": "unit-greedy-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Greedy Strategy, Intervals & Proofs",
    "ar": "الخوارزميات الجشعة وجدولة الفترات وإثبات الصحة"
  },
  "description": {
    "en": "Greedy choice property, exchange arguments, interval scheduling, and Huffman prefix trees.",
    "ar": "خاصية الاختيار الجشع، إثبات التبديل، جدولة الأنشطة، وترميز هوفمان."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "greedy",
    "algorithms",
    "intervals"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-sorting-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Verify when greedy fails (0/1 Knapsack) vs works (Interval Scheduling, Fractional Knapsack, Huffman).",
      "Sort intervals by earliest finish time to maximize non-overlapping events."
    ],
    "ar": [
      "التمييز بين المسائل التي ينجح فيها الحل الجشع وتلك التي تتطلب برمجة ديناميكية.",
      "ترتيب الفترات حسب أقرب وقت انتهاء لتحقيق أقصى عدد أنشطة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Huffman Coding & Scheduling Schedules",
      "url": "https://cp-algorithms.com/",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Greedy algorithm patterns and proof techniques.",
        "ar": "خوارزميات جشعة وبراهين صحتها."
      }
    },
    {
      "title": "USACO Guide: Classical Greedy Algorithms",
      "url": "https://usaco.guide/bronze/intro-greedy",
      "type": "article",
      "source": "USACO Guide",
      "category": "Greedy",
      "language": "en",
      "description": {
        "en": "Interval scheduling, sorting tricks, and counterexample checks.",
        "ar": "جدولة الفترات واختبار الجشع بالأمثلة المضادة."
      }
    },
    {
      "title": "CSES Problem Set: Movie Festival & Tasks",
      "url": "https://cses.fi/problemset/",
      "type": "cp_platform",
      "source": "CSES",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Classic interval and deadline greedy tasks.",
        "ar": "مسائل كلاسيكية على الخوارزميات الجشعة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-grd-choice-exchange",
      "displayOrder": 1,
      "title": {
        "en": "Greedy Choice Property, Exchange Arguments & Fails",
        "ar": "خاصية الاختيار الجشع وبراهين التبديل والأمثلة المضادة"
      },
      "description": {
        "en": "Focused session covering Greedy Choice Property, Exchange Arguments & Fails inside Greedy Strategy, Intervals & Proofs.",
        "ar": "جلسة مركزة تغطي خاصية الاختيار الجشع وبراهين التبديل والأمثلة المضادة ضمن وحدة الخوارزميات الجشعة وجدولة الفترات وإثبات الصحة."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Verify when greedy fails (0/1 Knapsack) vs works (Interval Scheduling, Fractional Knapsack, Huffman)."
        ],
        "ar": [
          "التمييز بين المسائل التي ينجح فيها الحل الجشع وتلك التي تتطلب برمجة ديناميكية."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Huffman Coding & Scheduling Schedules",
          "url": "https://cp-algorithms.com/",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Greedy algorithm patterns and proof techniques.",
            "ar": "خوارزميات جشعة وبراهين صحتها."
          }
        },
        {
          "title": "USACO Guide: Classical Greedy Algorithms",
          "url": "https://usaco.guide/bronze/intro-greedy",
          "type": "article",
          "source": "USACO Guide",
          "category": "Greedy",
          "language": "en",
          "description": {
            "en": "Interval scheduling, sorting tricks, and counterexample checks.",
            "ar": "جدولة الفترات واختبار الجشع بالأمثلة المضادة."
          }
        },
        {
          "title": "CSES Problem Set: Movie Festival & Tasks",
          "url": "https://cses.fi/problemset/",
          "type": "cp_platform",
          "source": "CSES",
          "category": "Practice",
          "language": "en",
          "description": {
            "en": "Classic interval and deadline greedy tasks.",
            "ar": "مسائل كلاسيكية على الخوارزميات الجشعة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-GREEDY-E-001",
        "AL-GRD-H-005",
        "AL-GRD-E-006",
        "EXP-GRD-102",
        "EXP-GRD-105"
      ],
      "sections": [
        {
          "id": "sec-greedy-theory",
          "type": "theory",
          "title": {
            "en": "When Does Greedy Guarantee the Global Optimum?",
            "ar": "متى تضمن الخوارزمية الجشعة الحل الأمثل؟"
          },
          "isRequired": true,
          "content": {
            "en": "Greedy algorithms pick the best immediate option without looking back. They succeed ONLY when the problem has Greedy Choice Property and Optimal Substructure.\n\nClassic pitfall: In coin change `{1, 3, 4}` summing to `6`, greedy picks `4+1+1` (3 coins), missing optimal `3+3` (2 coins)! Always double-check counterexamples before trusting a greedy hunch.\n\n### When Locally Optimal Choices Become Globally Optimal\n- **Interval Scheduling:** Picking earliest finish time leaves maximum room for remaining intervals.\n- **Counterexample Discipline:** Coin change `[1, 3, 4]` for `6`: Greedy takes `4+1+1` (3 coins) while true optimum is `3+3` (2 coins)!\n- Only commit to Greedy once you prove the Exchange Argument or test small counterexamples.",
            "ar": "تختار الخوارزمية الجشعة أفضل خطوة فورية دون تراجع. وهي لا تصح إلا بتحقق خاصية الاختيار الجشع.\n\nمثال مهم: في العملات {1, 3, 4} للمبلغ 6، يختار الحل الجشع 4+1+1 (3 قطع) ويفوّت الحل الأمثل 3+3 (قطعتان)! لذا يجب التحقق بالأمثلة المضادة دائماً.\n\n### متى يضمن الاختيار الجشع الحل الأمثل العالمي؟\n- **جدولة الفترات:** اختيار النشاط المنتهي أبكر يترك أوسع وقت متاح للبقية.\n- **اختبار المثال المضاد:** لصرف `6` بفئات `[1, 3, 4]` يأخذ الجشع `4+1+1` (3 عملات) ويفوته `3+3` (عملتان).\n- اعتمد الجشع فقط بعد برهان الاستبدال أو اختبار أمثلة صغيرة ضد البحث الشامل."
          },
          "questions": [
            {
              "id": "q-greedy-act",
              "question": {
                "en": "To attend the maximum number of non-overlapping talks given `[start, end]` pairs, which sorting key works?",
                "ar": "لاختيار أكبر عدد ممكن من المحاضرات غير المتداخلة، حسب أي معيار نرتب المحاضرات؟"
              },
              "options": [
                {
                  "id": "desc",
                  "text": {
                    "en": "Descending start time",
                    "ar": "تنازلياً حسب البداية"
                  }
                },
                {
                  "id": "end",
                  "text": {
                    "en": "Ascending end time (finish earliest -> leave maximum future room)",
                    "ar": "تصاعدياً حسب وقت الانتهاء (أقرب نهاية تترك أكبر وقت متاح للقادم)"
                  }
                },
                {
                  "id": "start",
                  "text": {
                    "en": "Ascending duration",
                    "ar": "أقصر مدة"
                  }
                }
              ],
              "correctAnswerId": "end",
              "explanation": {
                "en": "An exchange argument proves choosing the earliest finishing compatible talk never blocks a strictly better schedule.",
                "ar": "اختيار أول محاضرة تنتهي مبكراً يضمن أقصى مساحة زمنية متبقية."
              }
            }
          ]
        },
        {
          "id": "sec-greedy-mechanics",
          "type": "theory",
          "title": {
            "en": "Exchange Argument Proofs, Huffman Coding & Fractional vs 0/1 Knapsack",
            "ar": "إثبات التبديل وترميز هوفمان والفرق بين Fractional و0/1 Knapsack"
          },
          "isRequired": true,
          "content": {
            "en": "To trust any greedy heuristic in interviews or contests, justify it with an Exchange Argument:\n\n1. Exchange Argument: Take an arbitrary optimal solution O and show swapping its first disagreeing choice with your greedy choice produces an equally good or better valid solution O'.\n2. Fractional Knapsack vs 0/1 Knapsack: If items break into continuous fractions (gold dust), sorting by `value / weight` works greedily in `O(N log N)`. When items must be taken whole (`0/1`), greedy fails and DP is required!\n3. Huffman Prefix Coding: Repeatedly merging the two lowest-frequency nodes in a Min-Heap constructs an optimal prefix-free compression tree in `O(N log N)`.\n\n### When Locally Optimal Choices Become Globally Optimal\n- **Interval Scheduling:** Picking earliest finish time leaves maximum room for remaining intervals.\n- **Counterexample Discipline:** Coin change `[1, 3, 4]` for `6`: Greedy takes `4+1+1` (3 coins) while true optimum is `3+3` (2 coins)!\n- Only commit to Greedy once you prove the Exchange Argument or test small counterexamples.",
            "ar": "لإثبات صحة أي حل جشع قبل برمجته نعتمد حجة التبديل (Exchange Argument):\n\n1. استبدال خطوة الحل الأمثل بأول خطوة جشعة مع إبقاء الجودة مساوية أو أفضل يضمن أمثلية الخيار الجشع.\n2. حقيبة الظهر القابلة للتجزئة تُحل جشعاً بالترتيب حسب `القيمة / الوزن`، بينما حقيبة `0/1` الكاملة لا يصلح لها الجشع وتحتاج برمجة ديناميكية!\n3. ترميز هوفمان يدمج أقل ترددين باستمرار داخل Min-Heap لتوليد شجرة ضغط مثالية.\n\n### متى يضمن الاختيار الجشع الحل الأمثل العالمي؟\n- **جدولة الفترات:** اختيار النشاط المنتهي أبكر يترك أوسع وقت متاح للبقية.\n- **اختبار المثال المضاد:** لصرف `6` بفئات `[1, 3, 4]` يأخذ الجشع `4+1+1` (3 عملات) ويفوته `3+3` (عملتان).\n- اعتمد الجشع فقط بعد برهان الاستبدال أو اختبار أمثلة صغيرة ضد البحث الشامل."
          },
          "questions": [
            {
              "id": "q-greedy-knapsack",
              "question": {
                "en": "Why does sorting by descending `value / weight` ratio solve Fractional Knapsack optimally yet FAIL on Integer 0/1 Knapsack?",
                "ar": "لماذا ينجح الفرز حسب `القيمة / الوزن` في Fractional Knapsack ويفشل في مسألة 0/1 Knapsack؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Division is forbidden in DP",
                    "ar": "لأن القسمة ممنوعة في البرمجة الديناميكية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Sorting takes O(N^2)",
                    "ar": "لأن الفرز يستغرق O(N^2)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Indivisible whole items can leave unusable leftover capacity where two medium-ratio items together outperform one high-ratio item",
                    "ar": "لأن عدم جواز تجزئة العناصر قد يترك فراغاً غير مستغل بحيث يتفوق مجموع عنصرين أصغر على عنصر واحد أعلى نسبة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Whole-item packing creates combinatorial leftover capacity choices requiring DP state transitions.",
                "ar": "القيود الصحيحة قد تمنع ملء الحقيبة بالكامل عند اختيار النسبة الأعلى أولاً، وهنا يتألق DP."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-grd-scheduling-knapsack",
      "displayOrder": 2,
      "title": {
        "en": "Interval Scheduling & Fractional Knapsack",
        "ar": "جدولة الفترات الزمنية والحقيبة الكسرية"
      },
      "description": {
        "en": "Focused session covering Interval Scheduling & Fractional Knapsack inside Greedy Strategy, Intervals & Proofs.",
        "ar": "جلسة مركزة تغطي جدولة الفترات الزمنية والحقيبة الكسرية ضمن وحدة الخوارزميات الجشعة وجدولة الفترات وإثبات الصحة."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Sort intervals by earliest finish time to maximize non-overlapping events."
        ],
        "ar": [
          "ترتيب الفترات حسب أقرب وقت انتهاء لتحقيق أقصى عدد أنشطة."
        ]
      },
      "assessmentQuestionIds": [
        "AL-GRD-E-002",
        "AL-INT-M-001",
        "AL-GRD-M-004",
        "EXP-GRD-101",
        "EXP-GRD-103"
      ],
      "sections": [
        {
          "id": "sec-greedy-code",
          "type": "code",
          "title": {
            "en": "Activity Selection Greedy Solution",
            "ar": "حل مسألة جدولة الأنشطة بالخوارزمية الجشعة"
          },
          "isRequired": true,
          "content": {
            "en": "### Interval Sorting & Exchange Trace\n- Sort intervals by `[end, start]` ascending cleanly before scanning sequentially once in `O(N log N)`.\n- Test writing a brute-force vs greedy verifier script in **Live JS Sandbox** on small random test arrays.",
            "ar": "### ترتيب الفترات والتحقق التلقائي\n- رتب الفترات وفق وقت الانتهاء تصاعدياً ثم امرر مرة واحدة `O(N log N)`.\n- اختبر مقارنة الجشع مع حل شامل على مدخلات صغيرة داخل **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "O(N log N) sorting dominates; single O(N) scan commits each earliest-finishing non-overlapping interval.",
            "ar": "الفرز O(N log N) ثم مسح خطي O(N) لاختيار الأنشطة المتوافقة."
          },
          "expectedOutput": "Selects maximum non-overlapping intervals in O(N log N)",
          "questions": [
            {
              "id": "q-greedy-interval-sort",
              "question": {
                "en": "In the Activity Selection code, why must `iv.start >= lastEnd` check against `lastEnd` cleanly?",
                "ar": "في كود جدولة الأنشطة، لماذا نختبر `iv.start >= lastEnd` لاختيار النشاط التالي؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "To verify the new activity starts no earlier than when the previously selected activity ends (no overlap)",
                    "ar": "للتأكد من أن النشاط الجديد يبدأ بعد أو لحظة انتهاء النشاط السابق المختار دون تعارض زمني"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "To sort activities backwards",
                    "ar": "لفرز الأنشطة عكسياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To minimize total idle gaps",
                    "ar": "لتقليل الفجوات الصفرية"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Only intervals starting at or after the latest selected finish time remain compatible.",
                "ar": "فحص البداية مقابل نهاية آخر نشاط مقبول يضمن عدم تداخل الفترات."
              }
            }
          ]
        },
        {
          "id": "sec-greedy-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Trusting Greedy Intuition Without Counterexample Testing",
            "ar": "أخطاء شائعة: التسرع في الحل الجشع دون اختبار مثال مضاد"
          },
          "isRequired": true,
          "content": {
            "en": "Sorting by earliest START time or SHORTEST duration fails on overlapping intervals cleanly (e.g. `[1, 10], [2, 3], [4, 5]`). Always construct small adversarial test cases `[1..10]` vs `[2..3],[4..5]` before coding greedy heuristics!\n\n### Greedy Blind Spots\n- Sorting intervals by shortest duration or earliest start fails easily on bridging overlapping intervals.\n- Remember 0/1 Knapsack cannot split whole items; greedy ratio heuristics miss optimal packings unless DP runs.",
            "ar": "فرز الفترات حسب البداية المبكرة أو أقصر مدة يسقط أمام أمثلة مضادة بسيطة! جرّب دائماً مثالاً صغيراً قبل اعتماد القاعدة الجشعة.\n\n### أخطاء شائعة في الخوارزميات الجشعة\n- الترتيب حسب أقصر مدة أو أبكر بداية قد يفشل على فترات متداخلة بسيطة.\n- في حقيبة `0/1` لا يضمن الترتيب بالقيمة/الوزن الحل الأمثل عند عدم القابلية للتجزئة."
          },
          "questions": [
            {
              "id": "q-greedy-counterex",
              "question": {
                "en": "Given intervals `[1, 100], [2, 3], [4, 5], [6, 7]`, which intuitive greedy rule fails badly here by picking `[1, 100]`?",
                "ar": "أمام الفترات `[1, 100], [2, 3], [4, 5], [6, 7]`، أي قاعدة جشعة خاطئة تختار `[1, 100]` وتخسر الـ 3 فترات؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Picking latest finish from reverse",
                    "ar": "أبعد وقت نهاية"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Picking earliest end time",
                    "ar": "أقرب وقت انتهاء"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Picking earliest start time",
                    "ar": "أقرب وقت بداية (Start Time)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`[1, 100]` starts first at t=1 yet blocks all three shorter talks `[2,3], [4,5], [6,7]`!",
                "ar": "الفترة `[1, 100]` تبدأ أولاً لكنها تطول وتعطل بقية الأنشطة الثلاثة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-grd-huffman",
      "displayOrder": 3,
      "title": {
        "en": "Optimal Prefix Encoding with Huffman Trees",
        "ar": "الترميز الأمثل للبادئات بأشجار هوفمان"
      },
      "description": {
        "en": "Focused session covering Optimal Prefix Encoding with Huffman Trees inside Greedy Strategy, Intervals & Proofs.",
        "ar": "جلسة مركزة تغطي الترميز الأمثل للبادئات بأشجار هوفمان ضمن وحدة الخوارزميات الجشعة وجدولة الفترات وإثبات الصحة."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Optimal Prefix Encoding with Huffman Trees."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات الترميز الأمثل للبادئات بأشجار هوفمان."
        ]
      },
      "assessmentQuestionIds": [
        "AL-HUFF-M-001",
        "AL-GRD-M-003",
        "EXP-GRD-104"
      ],
      "sections": [
        {
          "id": "sec-greedy-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Greedy Strategy, Intervals & Proofs: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: الخوارزميات الجشعة وجدولة الفترات وإثبات الصحة"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Verify when greedy fails (0/1 Knapsack) vs works (Interval Scheduling, Fractional Knapsack, Huffman).\n- Sort intervals by earliest finish time to maximize non-overlapping events.\n\n### Applied Challenge\nConstruct one concrete 3-interval counterexample showing why sorting intervals by earliest START time loses to earliest FINISH time.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- التمييز بين المسائل التي ينجح فيها الحل الجشع وتلك التي تتطلب برمجة ديناميكية.\n- ترتيب الفترات حسب أقرب وقت انتهاء لتحقيق أقصى عدد أنشطة.\n\n### تحدي المثال المضاد\nكوّن مثالاً من 3 فترات يثبت فشل الترتيب بوقت البداية مقارنة بالترتيب بوقت الانتهاء."
          }
        },
        {
          "id": "sec-sess-grd-huffman-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Optimal Prefix Encoding with Huffman Trees",
            "ar": "ملخص وتثبيت: الترميز الأمثل للبادئات بأشجار هوفمان"
          },
          "content": {
            "en": "Core Focus - Optimal Prefix Encoding with Huffman Trees:\n\nGreedy choice property, exchange arguments, interval scheduling, and Huffman prefix trees.\n\nAs you master this session (Optimal Prefix Encoding with Huffman Trees), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - الترميز الأمثل للبادئات بأشجار هوفمان:\n\nخاصية الاختيار الجشع، إثبات التبديل، جدولة الأنشطة، وترميز هوفمان.\n\nلإتقان هذه الجلسة (الترميز الأمثل للبادئات بأشجار هوفمان) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-KRUSK-M-001",
    "AL-PRIM-M-001"
  ]
})
    ]
  }),
  "concept-dynamic-programming": defineConcept({
    id: "concept-dynamic-programming",
    title: {"en":"Dynamic Programming","ar":"البرمجة الديناميكية"},
    description: {"en":"Overlapping subproblems, memoization, tabulation, knapsack, and sequence/grid DP.","ar":"المشاكل المتداخلة، الحفظ Memoization، الجداول Tabulation، وحقيبة الظهر."},
    units: [
defineUnit({
  "id": "unit-dp-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "DP: Memoization, Tabulation & 0/1 Knapsack",
    "ar": "البرمجة الديناميكية: الحفظ والجداول وحقيبة الظهر"
  },
  "description": {
    "en": "Top-down memoization vs bottom-up tabulation, 1D/2D grids, LCS/LIS, and 0/1 Knapsack states.",
    "ar": "المقارنة بين Top-Down و Bottom-Up، برمجة الشبكات والتسلسلات، ومسألة Knapsack."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 65,
  "tags": [
    "dp",
    "dynamic-programming",
    "knapsack",
    "algorithms"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-recursion-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Spot Overlapping Subproblems + Optimal Substructure distinguishing DP from plain Divide-and-Conquer.",
      "Implement both top-down Memoization and bottom-up Tabulation.",
      "Formulate 2D grid, 0/1 Knapsack, and subsequence DP state transitions."
    ],
    "ar": [
      "اكتشاف تداخل المشاكل الفرعية للتمييز بين DP وفرق تسد.",
      "التنفيذ بطريقتي Memoization و Tabulation.",
      "صياغة حالات ومعادلات الانتقال في الشبكات و 0/1 Knapsack و LIS."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "dp-table-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Dynamic Programming Foundations",
      "url": "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Dynamic Programming",
      "language": "en",
      "description": {
        "en": "State transitions, knapsack, LIS, and bottom-up DP patterns.",
        "ar": "أساسيات البرمجة الديناميكية وتصميم الحالات."
      }
    },
    {
      "title": "USACO Guide: Introduction to Dynamic Programming",
      "url": "https://usaco.guide/gold/intro-dp",
      "type": "article",
      "source": "USACO Guide",
      "category": "DP",
      "language": "en",
      "description": {
        "en": "Transition formulation, memoization, and bottom-up loops.",
        "ar": "تصميم الحالة والانتقال في البرمجة الديناميكية."
      }
    },
    {
      "title": "CP-Algorithms: Longest Increasing Subsequence & DP",
      "url": "https://cp-algorithms.com/sequences/longest_increasing_subsequence.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "DP",
      "language": "en",
      "description": {
        "en": "Classic sequence DP optimization cleanly derived.",
        "ar": "تطبيقات السلاسل في البرمجة الديناميكية."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-dp-memo-subproblems",
      "displayOrder": 1,
      "title": {
        "en": "Overlapping Subproblems & Top-Down Memoization",
        "ar": "تداخل المسائل الفرعية والحفظ العودي Memoization"
      },
      "description": {
        "en": "Focused session covering Overlapping Subproblems & Top-Down Memoization inside DP: Memoization, Tabulation & 0/1 Knapsack.",
        "ar": "جلسة مركزة تغطي تداخل المسائل الفرعية والحفظ العودي Memoization ضمن وحدة البرمجة الديناميكية: الحفظ والجداول وحقيبة الظهر."
      },
      "estimatedMinutes": 22,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Spot Overlapping Subproblems + Optimal Substructure distinguishing DP from plain Divide-and-Conquer."
        ],
        "ar": [
          "اكتشاف تداخل المشاكل الفرعية للتمييز بين DP وفرق تسد."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Dynamic Programming Foundations",
          "url": "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Dynamic Programming",
          "language": "en",
          "description": {
            "en": "State transitions, knapsack, LIS, and bottom-up DP patterns.",
            "ar": "أساسيات البرمجة الديناميكية وتصميم الحالات."
          }
        },
        {
          "title": "USACO Guide: Introduction to Dynamic Programming",
          "url": "https://usaco.guide/gold/intro-dp",
          "type": "article",
          "source": "USACO Guide",
          "category": "DP",
          "language": "en",
          "description": {
            "en": "Transition formulation, memoization, and bottom-up loops.",
            "ar": "تصميم الحالة والانتقال في البرمجة الديناميكية."
          }
        },
        {
          "title": "CP-Algorithms: Longest Increasing Subsequence & DP",
          "url": "https://cp-algorithms.com/sequences/longest_increasing_subsequence.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "DP",
          "language": "en",
          "description": {
            "en": "Classic sequence DP optimization cleanly derived.",
            "ar": "تطبيقات السلاسل في البرمجة الديناميكية."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-DP-M-001",
        "EXP-DP-102"
      ],
      "sections": [
        {
          "id": "sec-dp-theory",
          "type": "theory",
          "title": {
            "en": "State, Transition & Base Cases in DP",
            "ar": "تحديد الحالة ومعادلة الانتقال في DP"
          },
          "isRequired": true,
          "content": {
            "en": "Every DP solution answers 3 questions:\n1. What is `dp[state]`'s precise meaning? (e.g., `dp[w]` = max value fitting weight <= w)\n2. What Base Cases stop recursion? (`dp[0] = 0`)\n3. What Transition combines smaller states? (0/1 Knapsack: loop capacity `w` backwards from `W` down to `wt[i]` cleanly in 1D O(W) RAM!).\n\n### Top-Down Memoization vs Bottom-Up Tabulation + Space Compression\n- **State:** `dp[w]` = maximum value achievable using capacity `w`.\n- **Transition:** For each item `(wt, val)`, either skip (`dp[w]`) or take (`dp[w - wt] + val`), looping `w` from `W` down to `wt` so one item never counts twice in 0/1 Knapsack!\n- **Complexity:** Time `O(n * W)`, Memory compressed cleanly from `O(n * W)` down to **O(W)**.",
            "ar": "كل حل DP يجيب عن 3 أسئلة:\n1. ماذا تعني الحالة `dp[state]` بالضبط؟\n2. ما الحالات الأساسية؟\n3. ما معادلة الانتقال التي تربط الحالات الأصغر بالأكبر؟ (وفي حقيبة الظهر 0/1 نمرر حلقة الوزن بالعكس لنمنع تكرار نفس العنصر).\n\n### التصميم من الأعلى للأسفل والجدولة من الأسفل وضغط الذاكرة\n- **الحالة:** `dp[w]` تعني أعلى ربح بسعة `w`.\n- **الانتقال:** لكل عنصر إما تركه أو أخذه `dp[w - wt] + val` مع دوران `w` تنازلياً لمنع استخدام العنصر نفسه مرتين.\n- **التعقيد:** الزمن `O(n * W)` مع ضغط الذاكرة من مصفوفة ثنائية إلى بعد واحد `O(W)`."
          },
          "questions": [
            {
              "id": "q-dp-cache",
              "question": {
                "en": "Why does naive Fibonacci `fib(n-1) + fib(n-2)` take exponential ~O(2^n) time while DP reduces it to O(n)?",
                "ar": "لماذا يستغرق فيبوناتشي العودي الساذج ~O(2^n) بينما يقلصه DP إلى O(n)؟"
              },
              "options": [
                {
                  "id": "ov",
                  "text": {
                    "en": "Because naive recursion recomputes overlapping identical subproblems like `fib(3)` exponentially many times instead of caching once",
                    "ar": "لأن العودية الساذجة تعيد حساب نفس القيم المتداخلة عشرات المرات، بينما يحفظ DP كل حالة مرة واحدة"
                  }
                },
                {
                  "id": "loop",
                  "text": {
                    "en": "Because loops use no CPU cycles",
                    "ar": "الحلقات بلا تكلفة"
                  }
                },
                {
                  "id": "ram",
                  "text": {
                    "en": "DP discards base cases",
                    "ar": "يتجاهل حالات الأساس"
                  }
                }
              ],
              "correctAnswerId": "ov",
              "explanation": {
                "en": "Caching each subproblem `0..n` limits distinct evaluations to `n + 1` -> O(n).",
                "ar": "حفظ ناتج كل حالة مرة واحدة يحصر عدد الحسابات الفعلي في `n + 1` فقط."
              }
            }
          ]
        },
        {
          "id": "sec-dp-mechanics",
          "type": "theory",
          "title": {
            "en": "State Design, Memoization vs Tabulation & 1D Space Compression",
            "ar": "تصميم الحالة والمذكّرة مقابل الجدولة وضغط المساحة لـ 1D"
          },
          "isRequired": true,
          "content": {
            "en": "Every DP solution reduces an exponential problem into overlapping polynomial states:\n\n1. Four-Step Framework: Define State meaning -> Base case -> Recurrence transition -> Extraction order.\n2. Top-Down (Memoization) vs Bottom-Up (Tabulation): Top-down computes ONLY reachable subproblems recursively, while bottom-up iterates cleanly without recursion overhead.\n3. Rolling Array Space Optimization: Notice `dp[i][w]` in 0/1 Knapsack only depends on row `dp[i-1][...]`; looping weight `w` **BACKWARD (`W` down to `wt[i]`)** compresses `O(N * W)` memory down cleanly to `O(W)` 1D array without reusing the same item twice!\n\n### Top-Down Memoization vs Bottom-Up Tabulation + Space Compression\n- **State:** `dp[w]` = maximum value achievable using capacity `w`.\n- **Transition:** For each item `(wt, val)`, either skip (`dp[w]`) or take (`dp[w - wt] + val`), looping `w` from `W` down to `wt` so one item never counts twice in 0/1 Knapsack!\n- **Complexity:** Time `O(n * W)`, Memory compressed cleanly from `O(n * W)` down to **O(W)**.",
            "ar": "تحول البرمجة الديناميكية التعقيد الأسي إلى زمن كثير حدود بتجنب تكرار الحالات:\n\n1. خطوات التصميم: حدد معنى الحالة، حالة الأساس، معادلة الانتقال، وترتيب الحساب.\n2. Top-Down (Memoization) يحسب فقط الحالات التي يتم الوصول إليها، بينما Bottom-Up (Tabulation) أسرع دون مكدس عودي.\n3. ضغط الذاكرة في 0/1 Knapsack: لأن الصف `i` يعتمد فقط على `i-1`، يمكن استخدام مصفوفة أحادية الأبعاد `O(W)` بشرط عكس حلقة الوزن من `W` تنازلياً لكي لا نستخدم العنصر نفسه مرتين.\n\n### التصميم من الأعلى للأسفل والجدولة من الأسفل وضغط الذاكرة\n- **الحالة:** `dp[w]` تعني أعلى ربح بسعة `w`.\n- **الانتقال:** لكل عنصر إما تركه أو أخذه `dp[w - wt] + val` مع دوران `w` تنازلياً لمنع استخدام العنصر نفسه مرتين.\n- **التعقيد:** الزمن `O(n * W)` مع ضغط الذاكرة من مصفوفة ثنائية إلى بعد واحد `O(W)`."
          },
          "questions": [
            {
              "id": "q-dp-backward-loop",
              "question": {
                "en": "In space-optimized 1D 0/1 Knapsack, why MUST the inner capacity loop iterate backward (`w = W` down to `wt`) while Unbounded Knapsack iterates forward?",
                "ar": "في نسخة 1D من 0/1 Knapsack، لماذا تدور حلقة السعة `w` تنازلياً من `W` إلى `wt` بينما في Unbounded Knapsack تدور تصاعدياً؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Iterating backward ensures `dp[w - wt]` still holds the previous item row so each item counts at most once",
                    "ar": "التكرار التنازلي يضمن قراءة `dp[w - wt]` من الصف السابق فلا يُؤخذ العنصر أكثر من مرة واحدة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Arrays index faster backwards on x86 hardware",
                    "ar": "لأن المعالج يقرأ أسرع عكسياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Backward loops convert 0/1 Knapsack to greedy",
                    "ar": "يحولها لخوارزمية جشعة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Updating smaller `w` first would overwrite values needed later in the same pass, accidentally allowing unlimited copies of the same item!",
                "ar": "التحديث التصاعدي يعيد قراءة القيم المحدَّثة لنفس العنصر مما يناسب Unbounded Knapsack فقط."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-dp-tabulation-states",
      "displayOrder": 2,
      "title": {
        "en": "Bottom-Up Tabulation, 1D/2D States & Optimization",
        "ar": "الجدولة التصاعدية وتصميم الحالات وضغط الذاكرة"
      },
      "description": {
        "en": "Focused session covering Bottom-Up Tabulation, 1D/2D States & Optimization inside DP: Memoization, Tabulation & 0/1 Knapsack.",
        "ar": "جلسة مركزة تغطي الجدولة التصاعدية وتصميم الحالات وضغط الذاكرة ضمن وحدة البرمجة الديناميكية: الحفظ والجداول وحقيبة الظهر."
      },
      "estimatedMinutes": 22,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Implement both top-down Memoization and bottom-up Tabulation."
        ],
        "ar": [
          "التنفيذ بطريقتي Memoization و Tabulation."
        ]
      },
      "assessmentQuestionIds": [
        "AL-DPR-E-002",
        "AL-DP1D-E-001",
        "AL-DPR-M-003",
        "AL-DP2D-M-001",
        "AL-DPR-E-006",
        "AL-DPINT-H-001",
        "AL-DPBIT-H-001",
        "AL-DPTREE-H-001"
      ],
      "sections": [
        {
          "id": "sec-dp-code",
          "type": "code",
          "title": {
            "en": "1D Space-Optimized 0/1 Knapsack",
            "ar": "خوارزمية 0/1 Knapsack بذاكرة محسنة O(W)"
          },
          "isRequired": true,
          "content": {
            "en": "### Stepping Through 0/1 Knapsack Transitions\n- Compare Unbounded Knapsack (forward `w++`) vs 0/1 Knapsack (backward `w--`) inside **Live JS Sandbox**.\n- Open the **DP Knapsack Table Visualizer** below to inspect each `max(skip, take)` cell choice.",
            "ar": "### تتبع انتقالات الجدول وتعديل الاتجاه\n- قارن الحقيبة غير المحدودة (`w++`) مع حقيبة `0/1` (`w--`) داخل **Live JS Sandbox**.\n- استخدم **محاكي جدول DP** بالأسفل لتتبع اختيار الخلايا."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Iterating capacity descending ensures `dp[cap - wt[i]]` holds values strictly BEFORE item `i` was considered.",
            "ar": "التكرار التنازلي يضمن عدم استخدام العنصر الواحد أكثر من مرة."
          },
          "expectedOutput": "Max knapsack value at dp[W] in O(N * W)",
          "questions": [
            {
              "id": "q-dp-substructure",
              "question": {
                "en": "Which two structural properties characterize problems solvable efficiently via Dynamic Programming?",
                "ar": "ما الخاصيتان الهيكليتان اللتان تميزان المسائل القابلة للحل بكفاءة عبر البرمجة الديناميكية؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Disjoint Cycles + Random Pivots",
                    "ar": "الدورات المنفصلة والمحاور العشوائية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Constant Hash Collisions",
                    "ar": "التصادمات الثابتة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Overlapping Subproblems + Optimal Substructure",
                    "ar": "تداخل المسائل الفرعية (Overlapping Subproblems) والبنية المثلى (Optimal Substructure)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Subproblems repeat cleanly (so caching saves exponential recomputation) and global optima combine subproblem optima.",
                "ar": "تكرار نفس الحالات الفرعية يجعل حفظ النتائج ذا قيمة ضخمة، وبناء الحل الكبير من حلول أصغر يضمن الصحة."
              }
            }
          ]
        },
        {
          "id": "sec-dp-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive 0/1 Knapsack DP Table Simulator",
            "ar": "محاكي جدول البرمجة الديناميكية (0/1 Knapsack)"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: 0/1 Knapsack DP Table Construction\nInspect cell-by-cell state transitions `max(skip, take)` filling the bottom-up DP grid.\n\n**Experiments to Run:**\n1. Step forward and trace how `dp[i][w]` picks between inheriting above vs `val + dp[i-1][w - wt]`.\n2. Verify the final bottom-right cell stores the exact optimal profit.",
            "ar": "### المعمل التفاعلي: بناء جدول البرمجة الديناميكية 0/1 Knapsack\nتتبّع حساب الخلايا خطوة بخطوة ومقارنة خيار الترك مع خيار الأخذ.\n\n**تجارب مقترحة:**\n1. شاهد قراءة الحالة السابقة عند احتساب `dp[i][w]`.\n2. تحقق من أن الخلية الأخيرة تحمل القيمة المثلى النهائية."
          },
          "interactiveModuleId": "dp-table-visualizer"
        }
      ]
    },
    {
      "id": "sess-dp-knapsack-lcs",
      "displayOrder": 3,
      "title": {
        "en": "0/1 Knapsack, LCS & Subsequence DP Patterns",
        "ar": "حقيبة 0/1 وأطول سلسلة مشتركة وأنماط البرمجة الديناميكية"
      },
      "description": {
        "en": "Focused session covering 0/1 Knapsack, LCS & Subsequence DP Patterns inside DP: Memoization, Tabulation & 0/1 Knapsack.",
        "ar": "جلسة مركزة تغطي حقيبة 0/1 وأطول سلسلة مشتركة وأنماط البرمجة الديناميكية ضمن وحدة البرمجة الديناميكية: الحفظ والجداول وحقيبة الظهر."
      },
      "estimatedMinutes": 22,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Formulate 2D grid, 0/1 Knapsack, and subsequence DP state transitions."
        ],
        "ar": [
          "صياغة حالات ومعادلات الانتقال في الشبكات و 0/1 Knapsack و LIS."
        ]
      },
      "assessmentQuestionIds": [
        "AL-DPKNAP-M-001",
        "AL-DPR-H-005",
        "AL-DPLCS-M-001",
        "AL-DPR-M-004",
        "EXP-DP-101"
      ],
      "sections": [
        {
          "id": "sec-dp-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Missing Unreachable Sentinels (`-INF`) & Wrong Base Values",
            "ar": "أخطاء شائعة: تهيئة جدول DP بالقيمة الخطأ للحالات المستحيلة"
          },
          "isRequired": true,
          "content": {
            "en": "When minimizing coin count to make sum `S`, initialize unreachable states to `+INF` (`1e9`, NOT `INT_MAX` which overflows on `+ 1`!), and set `dp[0] = 0` cleanly.\n\n### DP Initialization Traps\n- When computing exact sums/minimums, initializing unreachable states with `0` instead of `+INF` / `-INF` corrupts transitions silently.\n- Always define exact Base Cases cleanly before writing inner recurrence loops.",
            "ar": "عند البحث عن أقل عدد خطوات هيّئ الحالات غير الممكنة بقيمة آمنة مثل `1e9` وليس `INT_MAX` لتفادي Overflow عند جمع `1 + dp[prev]`.\n\n### أخطاء تهيئة جدول البرمجة الديناميكية\n- تهيئة الحالات المستحيلة بالصفر بدلاً من `-INF`/`+INF` في مسائل التصغير أو التطابق الدقيق يفسد الحساب.\n- ثبّت حالات الأساس (`dp[0]`) بدقة قبل حلقات الانتقال."
          },
          "questions": [
            {
              "id": "q-dp-inf-overflow",
              "question": {
                "en": "Why initialize unreachable DP min-states to `1e9` rather than `INT_MAX` before executing `min(dp[s], 1 + dp[s - c])`?",
                "ar": "لماذا نهيّئ قيم `DP` للحد الأدنى بـ `1e9` بدلاً من `INT_MAX` قبل تنفيذ `1 + dp[s - c]`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "`1 + INT_MAX` wraps around cleanly into negative `-2,147,483,648`, corrupting `min(...)` completely",
                    "ar": "لأن `1 + INT_MAX` ينقلب بالفيضان لرقم سالب ضخم يفسد نتيجة دالة `min()`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "1e9 fits inside unsigned char",
                    "ar": "لأن 1e9 يناسب نوع char"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Compilers disallow INT_MAX inside min()",
                    "ar": "لأن المترجم يمنع INT_MAX"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Adding 1 to `INT_MAX` creates signed integer overflow, flipping the sentinel negative!",
                "ar": "جمع 1 على أقصى عدد موجب 32-بت يجعله سالباً فيغلب دالة `min` بالخطأ."
              }
            }
          ]
        },
        {
          "id": "sec-dp-foundations-summary",
          "type": "summary",
          "title": {
            "en": "DP: Memoization, Tabulation & 0/1 Knapsack: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: البرمجة الديناميكية: الحفظ والجداول وحقيبة الظهر"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Spot Overlapping Subproblems + Optimal Substructure distinguishing DP from plain Divide-and-Conquer.\n- Implement both top-down Memoization and bottom-up Tabulation.\n- Formulate 2D grid, 0/1 Knapsack, and subsequence DP state transitions.\n\n### Practice Drill\nModify the **Live JS Sandbox** Coin Change (`coins = [1, 3, 4], target = 6`) solution using DP table minimization and confirm output equals `2`.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- اكتشاف تداخل المشاكل الفرعية للتمييز بين DP وفرق تسد.\n- التنفيذ بطريقتي Memoization و Tabulation.\n- صياغة حالات ومعادلات الانتقال في الشبكات و 0/1 Knapsack و LIS.\n\n### تدريب برمجي\nاكتب حل مسألة أقل عملات للمبلغ `6` بالبرمجة الديناميكية في المختبر وتأكد أن الناتج هو `2`."
          }
        }
      ]
    }
  ]
})
    ]
  }),
  "concept-graph-algorithms": defineConcept({
    id: "concept-graph-algorithms",
    title: {"en":"Graph Traversals & Shortest Paths","ar":"عبور الرسوم وأقصر المسارات"},
    description: {"en":"BFS shortest unweighted path, DFS cycles, Dijkstra, Bellman-Ford, Floyd-Warshall, and MSTs.","ar":"خوارزميات BFS و DFS و Dijkstra و Bellman-Ford و Kruskal و Prim."},
    units: [
defineUnit({
  "id": "unit-graph-traversal-bfs-dfs",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "BFS, DFS, Shortest Paths (Dijkstra) & MST",
    "ar": "عبور الرسوم وأقصر مسار وشجرة الامتداد الصغرى"
  },
  "description": {
    "en": "Queue-driven BFS, recursive DFS cycle/component discovery, Dijkstra O(E log V), Bellman-Ford negative edges, and Kruskal/Prim.",
    "ar": "استكشاف الرسوم بـ BFS و DFS، وأقصر مسار بـ Dijkstra و Bellman-Ford، و Kruskal و Prim."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 65,
  "tags": [
    "graphs",
    "bfs",
    "dfs",
    "dijkstra",
    "shortest-path",
    "mst"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-graphs-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-stacks-queues-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Pick BFS vs DFS vs Dijkstra vs Bellman-Ford vs Floyd-Warshall accurately based on weights and graph size.",
      "Detect cycles in directed vs undirected graphs using DFS recursion states.",
      "Build Minimum Spanning Trees with Kruskal (+ DSU) or Prim."
    ],
    "ar": [
      "اختيار الخوارزمية الصحيحة بين BFS و Dijkstra و Bellman-Ford و Floyd-Warshall حسب طبيعة الأوزان.",
      "اكتشاف الدورات في الرسوم الموجهة وغير الموجهة.",
      "فهم بناء شجرة الامتداد الصغرى Kruskal و Prim."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "graph-traversal-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Dijkstra, BFS & Kruskal MST",
      "url": "https://cp-algorithms.com/graph/dijkstra_sparse.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Graph Algorithms",
      "language": "en",
      "description": {
        "en": "Sparse Dijkstra implementation and complexity proof.",
        "ar": "تفاصيل تنفيذ ديكسترا وتطبيقات المسار الأقصر."
      }
    },
    {
      "title": "USACO Guide: Shortest Paths (Dijkstra / Bellman-Ford)",
      "url": "https://usaco.guide/gold/shortest-paths",
      "type": "article",
      "source": "USACO Guide",
      "category": "Graphs",
      "language": "en",
      "description": {
        "en": "Priority-queue Dijkstra templates and edge relaxation.",
        "ar": "قوالب ديكسترا وأقصر مسار عملياً."
      }
    },
    {
      "title": "CP-Algorithms: Kruskal Minimum Spanning Tree",
      "url": "https://cp-algorithms.com/graph/mst_kruskal.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "MST",
      "language": "en",
      "description": {
        "en": "Sorting edges with Disjoint Set Union cycles checks.",
        "ar": "خوارزمية كروسكال لبناء شجرة الامتداد الصغرى."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-ga-bfs-shortest",
      "displayOrder": 1,
      "title": {
        "en": "Breadth-First Search & Shortest Unweighted Paths",
        "ar": "البحث بالعرض BFS وأقصر مسار غير موزون"
      },
      "description": {
        "en": "Focused session covering Breadth-First Search & Shortest Unweighted Paths inside BFS, DFS, Shortest Paths (Dijkstra) & MST.",
        "ar": "جلسة مركزة تغطي البحث بالعرض BFS وأقصر مسار غير موزون ضمن وحدة عبور الرسوم وأقصر مسار وشجرة الامتداد الصغرى."
      },
      "estimatedMinutes": 22,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Pick BFS vs DFS vs Dijkstra vs Bellman-Ford vs Floyd-Warshall accurately based on weights and graph size."
        ],
        "ar": [
          "اختيار الخوارزمية الصحيحة بين BFS و Dijkstra و Bellman-Ford و Floyd-Warshall حسب طبيعة الأوزان."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Dijkstra, BFS & Kruskal MST",
          "url": "https://cp-algorithms.com/graph/dijkstra_sparse.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Graph Algorithms",
          "language": "en",
          "description": {
            "en": "Sparse Dijkstra implementation and complexity proof.",
            "ar": "تفاصيل تنفيذ ديكسترا وتطبيقات المسار الأقصر."
          }
        },
        {
          "title": "USACO Guide: Shortest Paths (Dijkstra / Bellman-Ford)",
          "url": "https://usaco.guide/gold/shortest-paths",
          "type": "article",
          "source": "USACO Guide",
          "category": "Graphs",
          "language": "en",
          "description": {
            "en": "Priority-queue Dijkstra templates and edge relaxation.",
            "ar": "قوالب ديكسترا وأقصر مسار عملياً."
          }
        },
        {
          "title": "CP-Algorithms: Kruskal Minimum Spanning Tree",
          "url": "https://cp-algorithms.com/graph/mst_kruskal.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "MST",
          "language": "en",
          "description": {
            "en": "Sorting edges with Disjoint Set Union cycles checks.",
            "ar": "خوارزمية كروسكال لبناء شجرة الامتداد الصغرى."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-GTR-E-002",
        "AL-GTR-E-006",
        "AL-BFS-E-001",
        "EXP-LNS-104",
        "EXP-LNS-105",
        "EXP-GTR-101"
      ],
      "sections": [
        {
          "id": "sec-gt-theory",
          "type": "theory",
          "title": {
            "en": "Choosing the Right Graph Algorithm",
            "ar": "دليل اختيار خوارزمية الرسم البياني المناسبة"
          },
          "isRequired": true,
          "content": {
            "en": "• Unweighted shortest path -> BFS O(V + E).\n• Non-negative weighted shortest path -> Dijkstra w/ min-heap O((V + E) log V).\n• Negative edge weights -> Bellman-Ford O(VE) (also flags negative cycles).\n• All-Pairs small graphs (V <= 400) -> Floyd-Warshall O(V³).\n• Minimum Spanning Tree -> Kruskal O(E log E) w/ DSU or Prim O(E log V).\n\n### Selecting BFS, Dijkstra, Bellman-Ford, or MST\n- **Unweighted shortest path:** BFS (`O(V + E)` queue hops).\n- **Non-negative edge weights:** Dijkstra with Min-Heap (`O((V + E) log V)`), discarding stale popped pairs `if (d > dist[u]) continue;`.\n- **Negative weights / cycle detection:** Bellman-Ford (`V - 1` edge relaxations, `O(V * E)`).\n- **Minimum Spanning Tree:** Sort edges + Kruskal Union-Find (`O(E log E)`).",
            "ar": "• رسم غير موزون -> BFS بزمن O(V + E).\n• أوزان موجبة -> Dijkstra مع Min-Heap بزمن O((V+E) log V).\n• أوزان سالبة -> Bellman-Ford بزمن O(VE) لكشف الدورات السالبة.\n• كل الأزواج لرسوم صغيرة -> Floyd-Warshall.\n• أقل شجرة تربط الكل (MST) -> Kruskal أو Prim.\n\n### اختيار الخوارزمية المناسبة للرسم البياني\n- **حواف غير موزونة:** يكفي BFS بوقت `O(V + E)`.\n- **أوزان موجبة فقط:** ديكسترا مع Min-Heap بوقت `O((V + E) log V)` مع تجاهل المسافات القديمة.\n- **أوزان سالبة وكشف دوراتها:** بيلمان-فورد بوقت `O(V * E)`.\n- **شجرة الامتداد الصغرى:** كروسكال عبر فرز الحواف وهيكل DSU."
          },
          "questions": [
            {
              "id": "q-gt-choice",
              "question": {
                "en": "Which shortest-path algorithm works correctly when edges can have NEGATIVE weights (assuming no negative cycle reachable)?",
                "ar": "أي خوارزمية لأقصر مسار تعمل بدقة عند وجود حواف بأوزان سالبة؟"
              },
              "options": [
                {
                  "id": "dijk",
                  "text": {
                    "en": "Standard Dijkstra",
                    "ar": "Dijkstra القياسية"
                  }
                },
                {
                  "id": "bfs",
                  "text": {
                    "en": "Plain unweighted BFS",
                    "ar": "BFS العادية"
                  }
                },
                {
                  "id": "bf",
                  "text": {
                    "en": "Bellman-Ford (relaxes edges V - 1 passes)",
                    "ar": "Bellman-Ford (تسترخي كل الحواف V - 1 مرة)"
                  }
                }
              ],
              "correctAnswerId": "bf",
              "explanation": {
                "en": "Dijkstra commits finalized distances permanently upon popping from the min-heap; a later negative edge invalidates already-popped vertices.",
                "ar": "تغلق Dijkstra العقدة للأبد عند سحبها؛ بينما يكرر Bellman-Ford التحقق ليسمح للمسارات السالبة بتقليص التكلفة لاحقاً."
              }
            }
          ]
        },
        {
          "id": "sec-gt-mechanics",
          "type": "theory",
          "title": {
            "en": "BFS vs Dijkstra vs Bellman-Ford & Kruskal MST with DSU",
            "ar": "مقارنة BFS وديكسترا وبيلمان-فورد وشجرة التغطية الصغرى MST"
          },
          "isRequired": true,
          "content": {
            "en": "Selecting the exact graph shortest-path or spanning-tree algorithm hinges cleanly on edge weights:\n\n1. Unweighted Shortest Path -> BFS (`O(V + E)`): Simple FIFO queue finds minimum edge count immediately.\n2. Non-Negative Weights (`w >= 0`) -> Dijkstra with Min-Heap (`O((V + E) log V)`): Greedily finalizes closest settled vertices.\n3. Negative Weights -> Bellman-Ford (`O(V * E)`): Relaxes all edges `V - 1` times and detects negative cycles.\n4. Minimum Spanning Tree -> Kruskal (`O(E log E)`): Sorts edges ascending and unions disconnected endpoints safely using Disjoint Set Union (DSU).\n\n### Selecting BFS, Dijkstra, Bellman-Ford, or MST\n- **Unweighted shortest path:** BFS (`O(V + E)` queue hops).\n- **Non-negative edge weights:** Dijkstra with Min-Heap (`O((V + E) log V)`), discarding stale popped pairs `if (d > dist[u]) continue;`.\n- **Negative weights / cycle detection:** Bellman-Ford (`V - 1` edge relaxations, `O(V * E)`).\n- **Minimum Spanning Tree:** Sort edges + Kruskal Union-Find (`O(E log E)`).",
            "ar": "اختيار خوارزمية أقصر مسار أو شجرة التغطية يعتمد على أوزان الحواف:\n\n1. أوزان موحدة/غير موزونة -> BFS (`O(V + E)`).\n2. أوزان غير سالبة (`w >= 0`) -> ديكسترا بكومة الأولوية (`O((V + E) log V)`).\n3. أوزان سالبة -> بيلمان فورد `O(V * E)` وتكتشف الدورات السالبة.\n4. شجرة التغطية الصغرى (MST) -> كروسكال يفرز الحواف تصاعدياً ويربط المكونات المنفصلة بـ DSU.\n\n### اختيار الخوارزمية المناسبة للرسم البياني\n- **حواف غير موزونة:** يكفي BFS بوقت `O(V + E)`.\n- **أوزان موجبة فقط:** ديكسترا مع Min-Heap بوقت `O((V + E) log V)` مع تجاهل المسافات القديمة.\n- **أوزان سالبة وكشف دوراتها:** بيلمان-فورد بوقت `O(V * E)`.\n- **شجرة الامتداد الصغرى:** كروسكال عبر فرز الحواف وهيكل DSU."
          },
          "questions": [
            {
              "id": "q-gt-neg-weight",
              "question": {
                "en": "Why does standard Dijkstra's algorithm fail to guarantee shortest paths when a graph contains negative edge weights?",
                "ar": "لماذا تفشل خوارزمية ديكسترا القياسية أحياناً إذا احتوى الرسم البياني على حواف بأوزان سالبة؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Priority queues cannot store negative integers",
                    "ar": "لأن Min-Heap لا يخزن أرقاماً سالبة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Graphs with negative edges cannot use adjacency lists",
                    "ar": "قوائم الجوار لا تقبل أوزاناً سالبة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Dijkstra assumes once the closest unsettled vertex is popped, no future detour can shrink its distance (violated by negative edges)",
                    "ar": "لأن ديكسترا تفترض أن أول مسار يصل للعقدة الأصغر مسافةً لن تنقص لاحقاً، والوزن السالب يكسر هذا الافتراض"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "A negative edge encountered later can make an already-finalized path cheaper, which Dijkstra ignores once popped.",
                "ar": "المسار المار بحافة سالبة لاحقاً قد يخفض التكلفة الإجمالية بعد إغلاق العقدة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-ga-dfs-topo",
      "displayOrder": 2,
      "title": {
        "en": "Depth-First Search, Cycles & Topological Sort",
        "ar": "البحث بالعمق DFS وكشف الدورات والفرز الطوبولوجي"
      },
      "description": {
        "en": "Focused session covering Depth-First Search, Cycles & Topological Sort inside BFS, DFS, Shortest Paths (Dijkstra) & MST.",
        "ar": "جلسة مركزة تغطي البحث بالعمق DFS وكشف الدورات والفرز الطوبولوجي ضمن وحدة عبور الرسوم وأقصر مسار وشجرة الامتداد الصغرى."
      },
      "estimatedMinutes": 22,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Detect cycles in directed vs undirected graphs using DFS recursion states."
        ],
        "ar": [
          "اكتشاف الدورات في الرسوم الموجهة وغير الموجهة."
        ]
      },
      "assessmentQuestionIds": [
        "AL-DFS-M-001"
      ],
      "sections": [
        {
          "id": "sec-gt-code",
          "type": "code",
          "title": {
            "en": "Dijkstra's Shortest Path with Priority Queue",
            "ar": "خوارزمية Dijkstra باستخدام Min-Heap"
          },
          "isRequired": true,
          "content": {
            "en": "### Dijkstra & Interactive BFS/DFS Comparison\n- Notice negative priorities or reversed comparators make Min-Heap behave safely across languages.\n- Compare Breadth-First waves vs Depth-First recursion interactively in the **Graph Traversal Visualizer** below!",
            "ar": "### تتبع ديكسترا ومقارنة BFS مع DFS\n- لاحظ أهمية الترتيب التصاعدي في رتل الأولوية واستبعاد النسخ المتأخرة.\n- قارن عملياً بين مسح المستويات والتعمق داخل **محاكي Graph Traversal** بالأسفل."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Checking `if (d > dist[u]) continue;` skips outdated heap entries in O(1), keeping runtime at O((V+E) log V).",
            "ar": "تجاهل القيم القديمة في الطابور `if (d > dist[u]) continue` يضمن سرعة الخوارزمية دون تكرار معالجة نفس العقدة."
          },
          "expectedOutput": "Shortest distances from src in O((V + E) log V)",
          "questions": [
            {
              "id": "q-gt-stale-pq",
              "question": {
                "en": "In Dijkstra using C++ `priority_queue`, why is `if (d > dist[u]) continue;` essential immediately after popping `(d, u)`?",
                "ar": "في تنفيذ ديكسترا، لماذا نكتب السطر `if (d > dist[u]) continue;` فور إخراج العنصر من كومة الأولوية؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Lazy deletion pushes a fresher shorter distance without removing older stale pairs, so stale entries must be skipped cleanly in O(1)",
                    "ar": "لأن الكومة القياسية لا تحذف القيم القديمة، لذا نتجاهل النسخ المتأخرة الأعلى مسافةً لحماية الأداء"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "To turn Dijkstra into Bellman-Ford",
                    "ar": "لتحويلها إلى بيلمان فورد"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To detect undirected bridges",
                    "ar": "لاكتشاف الجسور"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Skipping outdated priority-queue entries guarantees we expand outgoing edges of `u` for its tightest distance only.",
                "ar": "تجاهل النسخ القديمة المتكررة يحافظ على تعقيد `(V + E) log V` دون إعادة توسعة جيران `u` بلا فائدة."
              }
            }
          ]
        },
        {
          "id": "sec-gt-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive BFS vs DFS Graph Traversal Lab",
            "ar": "مختبر مقارنة BFS و DFS التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Comparing BFS Layer Waves vs DFS Depth Paths\nSwitch between Queue-driven Breadth-First Search and Stack/Recursive Depth-First Search on the same graph.\n\n**Experiments to Run:**\n1. Run BFS from root and verify level-by-level hop distances (unweighted shortest path).\n2. Run DFS and watch backtracking when a branch terminates.\n3. Compare visited order between BFS and DFS.",
            "ar": "### المعمل التفاعلي: مقارنة البحث العرضي BFS والعمقي DFS\nبدّل بين BFS المعتمد على الرتل و DFS المعتمد على التعمق.\n\n**تجارب مقترحة:**\n1. شغّل BFS لمشاهدة مسح العقد طبقة بطبقة (أقصر مسار بالخطوات).\n2. شغّل DFS لملاحظة التعمق والتراجع عند المسارات المسدودة.\n3. قارن ترتيب الزيارة بينهما."
          },
          "interactiveModuleId": "graph-traversal-visualizer"
        }
      ]
    },
    {
      "id": "sess-ga-dijkstra-mst",
      "displayOrder": 3,
      "title": {
        "en": "Dijkstra, Bellman-Ford, Floyd & MST Algorithms",
        "ar": "ديكسترا وبيلمان-فورد وفلويد وشجرة الامتداد الصغرى MST"
      },
      "description": {
        "en": "Focused session covering Dijkstra, Bellman-Ford, Floyd & MST Algorithms inside BFS, DFS, Shortest Paths (Dijkstra) & MST.",
        "ar": "جلسة مركزة تغطي ديكسترا وبيلمان-فورد وفلويد وشجرة الامتداد الصغرى MST ضمن وحدة عبور الرسوم وأقصر مسار وشجرة الامتداد الصغرى."
      },
      "estimatedMinutes": 22,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Build Minimum Spanning Trees with Kruskal (+ DSU) or Prim."
        ],
        "ar": [
          "فهم بناء شجرة الامتداد الصغرى Kruskal و Prim."
        ]
      },
      "assessmentQuestionIds": [
        "CP-DIJKV-H-001",
        "CP-BFV-H-001",
        "CP-FWV-M-001",
        "CP-TOPO-M-001",
        "AL-GRAPH-H-001",
        "AL-GTR-M-003",
        "AL-GTR-M-004",
        "AL-BF-M-001",
        "AL-FW-M-001",
        "AL-KRUSK-M-001",
        "AL-GTR-H-005",
        "AL-PRIM-M-001",
        "EXP-GTR-102",
        "EXP-GTR-103"
      ],
      "sections": [
        {
          "id": "sec-gt-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Distance Overflow (32-bit INT_MAX) in Shortest Paths",
            "ar": "أخطاء شائعة: فيضان المسافات في الرسوم الموزونة"
          },
          "isRequired": true,
          "content": {
            "en": "Path sums across `10^5` edges with weight `10^9` hit `10^14` cleanly! Always store `dist[]` as 64-bit `long long` initialized to `LLONG_MAX / 4` (around `4e18`), NOT `INT_MAX`!\n\n### Shortest-Path & Overflow Hazards\n- Never declare `dist` as 32-bit `int` when path sums can exceed `2.14e9`; use 64-bit `INF = 4e18`.\n- Never run standard Dijkstra on negative-weight edges; greedy popped distances become invalid once negative edges relax later.",
            "ar": "مجموع المسافات على مسار طويل يتجاوز حدود `int` بسهولة؛ استخدم `long long` مهيأ بقيمة مثل `4e18`.\n\n### أخطاء أقصر مسار والأوزان السالبة\n- استخدم أعداداً 64-bit لمصفوفة المسافات كي لا يفيض جمع الأوزان الطويلة.\n- لا تشغل ديكسترا على حواف بأوزان سالبة لأنها تفترض أن المسافات لا تتقلص بعد التثبيت."
          },
          "questions": [
            {
              "id": "q-gt-inf-type",
              "question": {
                "en": "When weighted road lengths up to `10^9` span `10^5` vertices, what type must Dijkstra's `dist[]` array use?",
                "ar": "عند وجود أوزان تصل إلى `10^9` عبر `10^5` عقدة، ما نوع مصفوفة `dist[]` الضروري في C++؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "float (32-bit)",
                    "ar": "float"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "int (32-bit)",
                    "ar": "int (32-bit)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "long long (64-bit) initialized safely below LLONG_MAX",
                    "ar": "long long (64-bit) بقيمة عالية آمنة مثل 4e18"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Total distance up to `10^14` requires 64-bit integers with precision.",
                "ar": "المسافات حتى `10^14` تحتاج سعة ودقة الأعداد الصحيحة 64-بت."
              }
            }
          ]
        },
        {
          "id": "sec-graph-traversal-bfs-dfs-summary",
          "type": "summary",
          "title": {
            "en": "BFS, DFS, Shortest Paths (Dijkstra) & MST: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: عبور الرسوم وأقصر مسار وشجرة الامتداد الصغرى"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Pick BFS vs DFS vs Dijkstra vs Bellman-Ford vs Floyd-Warshall accurately based on weights and graph size.\n- Detect cycles in directed vs undirected graphs using DFS recursion states.\n- Build Minimum Spanning Trees with Kruskal (+ DSU) or Prim.\n\n### Applied Drill\nRun both BFS and DFS starting from node `0` in the visualizer and list exact distance hops vs discovery timestamps.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- اختيار الخوارزمية الصحيحة بين BFS و Dijkstra و Bellman-Ford و Floyd-Warshall حسب طبيعة الأوزان.\n- اكتشاف الدورات في الرسوم الموجهة وغير الموجهة.\n- فهم بناء شجرة الامتداد الصغرى Kruskal و Prim.\n\n### تمرين عملي\nشغّل كلاً من BFS و DFS من العقدة `0` وسجّل ترتيب زيارة العقد وفرق المسافات."
          }
        }
      ]
    }
  ]
})
    ]
  }),
  "concept-cp-foundations": defineConcept({
    id: "concept-cp-foundations",
    title: {"en":"CP Strategy & Contest Mechanics","ar":"استراتيجية البرمجة التنافسية"},
    description: {"en":"Time limits (~10^8 ops/s rule), constraint-to-complexity guessing, fast I/O, and 64-bit arithmetic.","ar":"قاعدة 10^8 عملية/ثانية، قراءة القيود لتوقع التعقيد، الإدخال السريع، وحماية 64-بت."},
    units: [
defineUnit({
  "id": "unit-cp-introduction",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Contest Rules, Fast I/O & Constraint Analysis",
    "ar": "قواعد المسابقات والإدخال السريع وتحليل القيود"
  },
  "description": {
    "en": "Decoding problem constraints (N <= 10^5 -> O(N log N)), avoiding TLE/WA/overflow, and C++ Fast I/O.",
    "ar": "استنتاج التعقيد المطلوب من قيود المسألة، وتجنب TLE و Overflow في المسابقات."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 35,
  "tags": [
    "cp",
    "foundations",
    "fast-io"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-complexity-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Infer safe target Big-O directly from constraint N (e.g., N<=20 -> 2^N; N<=10^5 -> N log N; N<=10^18 -> log N / O(1)).",
      "Configure `ios::sync_with_stdio(false); cin.tie(nullptr);` and use `'\\n'` instead of `std::endl`."
    ],
    "ar": [
      "ربط حجم المدخلات N بالتعقيد الزمني المقبول في 1-2 ثانية.",
      "تفعيل الإدخال السريع ومنع بطء تفريغ الـ buffer."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "Codeforces: Competitive Programming Resources",
      "url": "https://codeforces.com/edu/courses",
      "type": "cp_platform",
      "source": "Codeforces",
      "category": "CP Tracks",
      "language": "en",
      "description": {
        "en": "Structured Edu modules on two pointers, DSU, segment trees, and binary search.",
        "ar": "دورات Codeforces التعليمية في خوارزميات المسابقات."
      }
    },
    {
      "title": "CP-Algorithms: Asymptotics & Fast Techniques",
      "url": "https://cp-algorithms.com/",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "CP",
      "language": "en",
      "description": {
        "en": "Core competitive algorithms reference.",
        "ar": "المرجع الأشمل لخوارزميات المسابقات."
      }
    },
    {
      "title": "CSES Problem Set: Introductory Track",
      "url": "https://cses.fi/problemset/",
      "type": "cp_platform",
      "source": "CSES",
      "category": "CP Practice",
      "language": "en",
      "description": {
        "en": "Essential warmup problems checking fast I/O and bounds.",
        "ar": "مجموعة المسائل التمهيدية لاختبار السرعة والدقة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-cpi-constraints-verdicts",
      "displayOrder": 1,
      "title": {
        "en": "Online Judge Verdicts, 10^8 Ops Rule & Fast I/O",
        "ar": "أحكام المنصات التنافسية وميزانية العمليات والإدخال السريع"
      },
      "description": {
        "en": "Focused session covering Online Judge Verdicts, 10^8 Ops Rule & Fast I/O inside Contest Rules, Fast I/O & Constraint Analysis.",
        "ar": "جلسة مركزة تغطي أحكام المنصات التنافسية وميزانية العمليات والإدخال السريع ضمن وحدة قواعد المسابقات والإدخال السريع وتحليل القيود."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Infer safe target Big-O directly from constraint N (e.g., N<=20 -> 2^N; N<=10^5 -> N log N; N<=10^18 -> log N / O(1))."
        ],
        "ar": [
          "ربط حجم المدخلات N بالتعقيد الزمني المقبول في 1-2 ثانية."
        ]
      },
      "externalReferences": [
        {
          "title": "Codeforces: Competitive Programming Resources",
          "url": "https://codeforces.com/edu/courses",
          "type": "cp_platform",
          "source": "Codeforces",
          "category": "CP Tracks",
          "language": "en",
          "description": {
            "en": "Structured Edu modules on two pointers, DSU, segment trees, and binary search.",
            "ar": "دورات Codeforces التعليمية في خوارزميات المسابقات."
          }
        },
        {
          "title": "CP-Algorithms: Asymptotics & Fast Techniques",
          "url": "https://cp-algorithms.com/",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "CP",
          "language": "en",
          "description": {
            "en": "Core competitive algorithms reference.",
            "ar": "المرجع الأشمل لخوارزميات المسابقات."
          }
        },
        {
          "title": "CSES Problem Set: Introductory Track",
          "url": "https://cses.fi/problemset/",
          "type": "cp_platform",
          "source": "CSES",
          "category": "CP Practice",
          "language": "en",
          "description": {
            "en": "Essential warmup problems checking fast I/O and bounds.",
            "ar": "مجموعة المسائل التمهيدية لاختبار السرعة والدقة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "CP-INT-E-002",
        "CP-INT-M-004",
        "CP-INT-H-005",
        "EXP-CPI-101",
        "EXP-CPI-102",
        "EXP-CPI-104",
        "EXP-CPI-105"
      ],
      "sections": [
        {
          "id": "sec-cp-theory",
          "type": "theory",
          "title": {
            "en": "The 10⁸ Operations Rule & Constraint Table",
            "ar": "قاعدة 10⁸ عملية وجدول قراءة القيود"
          },
          "isRequired": true,
          "content": {
            "en": "Online judges execute roughly ~10⁸ elementary operations per second in C++:\n• N <= 20: O(2^N) / Bitmask DP\n• N <= 500: O(N³) (Floyd-Warshall, Interval DP)\n• N <= 5,000: O(N²)\n• N <= 2·10⁵: O(N log N) or O(N)\n• N <= 10¹⁸: O(log N) or O(1) math / binary search.\n\nNever use `std::endl` inside large loops (flushes OS buffer every line causing TLE): always output `'\\n'`!\n\n### Fast I/O, Judge Verdicts & Modular Arithmetic\n- Disable C stdio sync in C++ (`ios::sync_with_stdio(false); cin.tie(nullptr);`) and use `'\\n'` instead of `endl` so 300k lines run cleanly in `< 50ms`.\n- **Verdicts:** `AC` (Accepted), `WA` (Wrong Answer), `TLE` (Algorithm complexity / flush lag), `MLE` (Memory exceeding ~256 MB), `RE` (Invalid access / divide by 0).",
            "ar": "تنفذ خوادم المسابقات حوالي 10⁸ عملية بالثانية تقريباً:\n• N <= 20 تناسب O(2^N)\n• N <= 500 تناسب O(N³)\n• N <= 5000 تناسب O(N²)\n• N <= 2·10⁵ تتطلب O(N log N) أو O(N)\n• N <= 10¹⁸ تتطلب O(log N) أو O(1).\n\nتجنب استخدام `std::endl` داخل الحلقات الضخمة واستبدله بـ `'\\n'`.\n\n### الإدخال السريع، أحكام المنصات، والعمليات المعيارية\n- في C++ افصل التزامن واستخدم `'\\n'` بدلاً من `endl` لتسريع طباعة مئات آلاف السطور.\n- **أهم الأحكام:** `AC` قبول، `WA` إجابة خاطئة، `TLE` تخطي الزمن، `MLE` نفاد الذاكرة، `RE` عطل تشغيل أو فهرس خاطئ."
          },
          "questions": [
            {
              "id": "q-cp-bounds",
              "question": {
                "en": "A problem gives N = 10⁵ and a 1-second time limit. What happens if you submit an O(N²) nested loop?",
                "ar": "في مسألة تعطي N = 10⁵ وحد زمني ثانية واحدة، ماذا سيحدث إذا أرسلت حلاً بتعقيد O(N²)؟"
              },
              "options": [
                {
                  "id": "ac",
                  "text": {
                    "en": "Accepted in 5ms",
                    "ar": "Accepted في 5 مللي ثانية"
                  }
                },
                {
                  "id": "ce",
                  "text": {
                    "en": "Compilation Error",
                    "ar": "خطأ ترجمة"
                  }
                },
                {
                  "id": "tle",
                  "text": {
                    "en": "Time Limit Exceeded (TLE): (10⁵)² = 10¹⁰ ops (~100 seconds >> 1s limit)",
                    "ar": "Time Limit Exceeded: عدد العمليات 10¹⁰ يفوق قدرة الثانية الواحدة بمئة ضعف"
                  }
                }
              ],
              "correctAnswerId": "tle",
              "explanation": {
                "en": "10^10 simple steps far exceed the ~10^8/sec budget, so an O(N log N) or O(N) solution is required.",
                "ar": "عند N = 10⁵ نحتاج إلى O(N log N) (~1.7 مليون عملية) وليس O(N²) (10 مليار)."
              }
            }
          ]
        },
        {
          "id": "sec-cp-mechanics",
          "type": "theory",
          "title": {
            "en": "Fast I/O, Judge Verdicts, Modulo Arithmetic & Constraint Reverse-Engineering",
            "ar": "المدخلات السريعة وأحكام القاضي والحساب المعياري"
          },
          "isRequired": true,
          "content": {
            "en": "Competitive programming rewards precision under constraints:\n\n1. Fast I/O Essentials: `ios::sync_with_stdio(false); cin.tie(nullptr);` and printing `'\\n'` instead of `endl` prevents TLE from thousands of unnecessary stream flushes.\n2. Modular Arithmetic Invariants (`MOD = 1e9 + 7`): Distribute `% MOD` cleanly across `+`, `-`, `*`: critically write `((a - b) % MOD + MOD) % MOD` for subtraction so negative remainders turn positive!\n3. Reverse-Engineering N Bounds: Seeing `N <= 18` implies Bitmask DP; `N <= 2000` implies `O(N^2)` DP; `N <= 2e5` requires `O(N log N)` or `O(N)`!\n\n### Fast I/O, Judge Verdicts & Modular Arithmetic\n- Disable C stdio sync in C++ (`ios::sync_with_stdio(false); cin.tie(nullptr);`) and use `'\\n'` instead of `endl` so 300k lines run cleanly in `< 50ms`.\n- **Verdicts:** `AC` (Accepted), `WA` (Wrong Answer), `TLE` (Algorithm complexity / flush lag), `MLE` (Memory exceeding ~256 MB), `RE` (Invalid access / divide by 0).",
            "ar": "تتطلب المسابقات البرمجية قراءة القيود وتجنب فخاخ الإدخال والحساب:\n\n1. تسريع الإدخال/الإخراج في C++ باستخدام `sync_with_stdio(false)` مع `'\\n'` بدل `endl` يمنع استهلاك الوقت في تفريغ المخزن المؤقت.\n2. باقي القسمة للأعداد السالبة: في الطرح نكتب `((a - b) % MOD + MOD) % MOD` لضمان نتيجة موجبة دائماً.\n3. قراءة الحد `N` تكشف التعقيد المطلوب قبل البدء بالكتابة.\n\n### الإدخال السريع، أحكام المنصات، والعمليات المعيارية\n- في C++ افصل التزامن واستخدم `'\\n'` بدلاً من `endl` لتسريع طباعة مئات آلاف السطور.\n- **أهم الأحكام:** `AC` قبول، `WA` إجابة خاطئة، `TLE` تخطي الزمن، `MLE` نفاد الذاكرة، `RE` عطل تشغيل أو فهرس خاطئ."
          },
          "questions": [
            {
              "id": "q-cp-neg-mod",
              "question": {
                "en": "In C++, if `(3 - 10) % 1000000007` evaluates to `-7`, how do we cleanly normalize it to positive `[0, MOD-1]`?",
                "ar": "في C++ عندما يكون ناتج `(3 - 10) % MOD` عدداً سالباً (`-7`)، كيف نعيده للنطاق الموجب الصحيح `[0, MOD-1]`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Add MOD and take modulo again: `((a - b) % MOD + MOD) % MOD`",
                    "ar": "إضافة MOD ثم أخذ الباقي مجدداً: `((a - b) % MOD + MOD) % MOD`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Take `abs((a - b) % MOD)` directly",
                    "ar": "أخذ القيمة المطلقة مباشرة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Cast to float",
                    "ar": "التحويل إلى float"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "`-7 % MOD` stays `-7` in C++ truncation division; adding `MOD` cleanly shifts `-7 + 1e9+7` into valid remainder `1e9` (`abs(-7) = 7` is mathematically wrong!).",
                "ar": "`abs(-7)` يعطي 7 وهو خطأ رياضي! بينما `(-7 + MOD) % MOD` يعطي التطابق الصحيح."
              }
            }
          ]
        },
        {
          "id": "sec-cp-code",
          "type": "code",
          "title": {
            "en": "Standard Contest Fast-I/O Starter Header",
            "ar": "قالب البداية السريع في C++ للمسابقات"
          },
          "isRequired": true,
          "content": {
            "en": "### Defensive Contest Header & Safe Modulo\n- Normalize modular subtraction via `((a - b) % MOD + MOD) % MOD` cleanly across signed languages.\n- Benchmark loop operation throughput in **Live JS Sandbox** for `10^5` vs `10^7` steps.",
            "ar": "### قالب البدء الآمن وطرح باقي القسمة\n- احمِ الطرح المعياري بالصيغة `((a - b) % MOD + MOD) % MOD` لمنع القيم السالبة.\n- قِس سرعة الحلقات في **Live JS Sandbox** مع تكرارات مختلفة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Decoupling C++ `cin/cout` from C `stdio` speeds up reading 200,000 numbers from ~800ms down to ~35ms!",
            "ar": "فصل تزامن `cin/cout` عن `stdio` يضاعف سرعة القراءة والكتابة عشر مرات وأكثر."
          },
          "expectedOutput": "Reads 10^5+ integers rapidly within time limit",
          "questions": [
            {
              "id": "q-cp-endl-vs-nl",
              "question": {
                "en": "Why should high-output C++ solutions output `'\\n'` instead of `endl` inside tight loops?",
                "ar": "لماذا نفضّل الطباعة باستخدام `'\\n'` بدلاً من `std::endl` داخل الحلقات التي تطبع عشرات الآلاف من الأسطر؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "`\\n` disables 64-bit numbers",
                    "ar": "لأن `\\n` يوقف الأرقام 64-بت"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "`endl` forces an expensive I/O buffer flush on every single line, risking Time Limit Exceeded",
                    "ar": "لأن `endl` يفرض تفريغ المخزن المؤقت قسراً في كل سطر مما يبطئ التنفيذ وقد يسبب TLE"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "`endl` adds extra tabs",
                    "ar": "لأن `endl` يضيف مسافات"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Flushing stdout 100,000 times adds ~1s of OS syscall overhead; `'\\n'` batches writes efficiently.",
                "ar": "كل flush يرسل استدعاء نظام مستقلاً للطباعة، أما `'\\n'` فيجمع المخرجات بسرعة فائقة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cpi-overflow-compression",
      "displayOrder": 2,
      "title": {
        "en": "64-Bit Overflow, Negative Mod & Coordinate Compress",
        "ar": "تجاوز 64 بت والباقي السالب وضغط الإحداثيات"
      },
      "description": {
        "en": "Focused session covering 64-Bit Overflow, Negative Mod & Coordinate Compress inside Contest Rules, Fast I/O & Constraint Analysis.",
        "ar": "جلسة مركزة تغطي تجاوز 64 بت والباقي السالب وضغط الإحداثيات ضمن وحدة قواعد المسابقات والإدخال السريع وتحليل القيود."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Configure `ios::sync_with_stdio(false); cin.tie(nullptr);` and use `'\\n'` instead of `std::endl`."
        ],
        "ar": [
          "تفعيل الإدخال السريع ومنع بطء تفريغ الـ buffer."
        ]
      },
      "assessmentQuestionIds": [
        "CP-INT-E-006",
        "CP-INT-M-003",
        "EXP-CPI-103"
      ],
      "sections": [
        {
          "id": "sec-cp-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: `cin` + `scanf` Mixing & Overflow in Intermediate Products",
            "ar": "أخطاء شائعة: فيضان الضرب قبل حفظه في 64-بت"
          },
          "isRequired": true,
          "content": {
            "en": "Writing `long long res = a * b;` where `a, b` are 32-bit `int` multiplies in 32-bit FIRST, overflowing before storing into `res`! Cast at least one operand: `1LL * a * b`! Also NEVER mix `scanf/printf` with `cin/cout` after disabling `sync_with_stdio(false)`.\n\n### Top Contest Mistakes\n- Mixing fast C++ `cin` (with `sync_with_stdio(false)`) and `scanf`/`printf` scrambles stream order unpredictably.\n- Casting `(1LL * a * b) % MOD` prevents 32-bit multiplication overflow BEFORE `% MOD` applies.",
            "ar": "كتابة `long long res = a * b;` عندما يكون `a` و`b` من نوع `int` تُجري الضرب بـ 32-بت فيحدث Overflow قبل التخزين! اكتب `1LL * a * b` دائماً، ولا تخلط `scanf` مع `cin` بعد إيقاف التزامن.\n\n### أخطاء شائعة في المسابقات\n- لا تخلط بين `cin` و `scanf` بعد إيقاف التزامن.\n- اضرب بـ `1LL` قبل أخذ باقي القسمة حتى لا يفيض الناتج الوسيط."
          },
          "questions": [
            {
              "id": "q-cp-1ll",
              "question": {
                "en": "Given `int a = 100000, b = 100000;`, what happens in `long long p = a * b;` vs `1LL * a * b;`?",
                "ar": "إذا كان `int a = 100000, b = 100000;`، ما الفرق بين `long long p = a * b;` و`1LL * a * b;`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Both produce 10^10 identically",
                    "ar": "كلاهما يعطي 10^10 دائماً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "`1LL` rounds to integer zero",
                    "ar": "`1LL` يقرب للصفر"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "`a * b` overflows 32-bit signed int before conversion to `long long`, whereas `1LL * a * b` promotes to 64-bit first",
                    "ar": "`a * b` يفيض كـ 32-بت قبل التعيين، بينما الضرب بـ `1LL` يرقّي الحساب لـ 64-بت أولاً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Promotion of binary multiplication depends on operand types on the right-hand side BEFORE assignment.",
                "ar": "نوع النتيجة المؤقتة يحدده الطرف الأيمن أثناء الضرب قبل نقله للمتغير الأيسر."
              }
            }
          ]
        },
        {
          "id": "sec-cp-introduction-summary",
          "type": "summary",
          "title": {
            "en": "Contest Rules, Fast I/O & Constraint Analysis: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: قواعد المسابقات والإدخال السريع وتحليل القيود"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Infer safe target Big-O directly from constraint N (e.g., N<=20 -> 2^N; N<=10^5 -> N log N; N<=10^18 -> log N / O(1)).\n- Configure `ios::sync_with_stdio(false); cin.tie(nullptr);` and use `'\\n'` instead of `std::endl`.\n\n### Applied Challenge\nDetermine exact big-O complexity limits cleanly required for `n = 15`, `n = 2,000`, and `n = 500,000` under a strict 1-second judge limit.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- ربط حجم المدخلات N بالتعقيد الزمني المقبول في 1-2 ثانية.\n- تفعيل الإدخال السريع ومنع بطء تفريغ الـ buffer.\n\n### تمرين تحليل القيود\nاختر التعقيد المناسب لكل من `n = 15` و `n = 2,000` و `n = 500,000` ضمن مهلة ثانية واحدة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-BIGO-E-001",
    "AL-TIME-M-001",
    "CP-TP-M-001",
    "CP-PREF-E-001",
    "CP-MITM-H-001"
  ]
})
    ]
  }),
  "concept-two-pointers": defineConcept({
    id: "concept-two-pointers",
    title: {"en":"Two Pointers & Sliding Window","ar":"المؤشرين والنافذة المنزلقة"},
    description: {"en":"Colliding sorted-array pointers and variable-length sliding windows in O(N).","ar":"اختصار الحلقات التربيعية إلى خطية O(N) بالمؤشرين المتقابلين أو النافذة المنزلقة."},
    units: [
defineUnit({
  "id": "unit-two-pointers-foundations",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Two Pointers & Sliding Window Technique",
    "ar": "تقنية المؤشرين والنافذة المنزلقة O(N)"
  },
  "description": {
    "en": "Opposing pair pointers on sorted arrays, non-negative sliding window invariants, and fast-slow pointers.",
    "ar": "المؤشرات المتقابلة والنافذة المنزلقة على البيانات الموجبة."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 55,
  "tags": [
    "cp",
    "two-pointers",
    "sliding-window"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-complexity-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Optimize O(N²) pair-sum search on sorted inputs to single-sweep O(N) O(1)-space.",
      "Implement expanding/shrinking sliding windows and understand why non-negativity matters."
    ],
    "ar": [
      "تقليل زمن البحث عن زوج في مصفوفة مرتبة من O(N²) إلى O(N) دون ذاكرة إضافية.",
      "بناء النافذة المنزلقة (Sliding Window) والتأكد من رتابة الشرط."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "two-pointers-visualizer"
  ],
  "externalReferences": [
    {
      "title": "USACO Guide: Two Pointers Method",
      "url": "https://usaco.guide/silver/two-pointers",
      "type": "cp_platform",
      "source": "USACO Guide",
      "category": "Competitive Programming",
      "language": "en",
      "description": {
        "en": "Proof-driven guide to two pointers and sliding window variants.",
        "ar": "شرح متكامل لأسلوب المؤشرين وبراهينه."
      }
    },
    {
      "title": "USACO Guide: Two Pointers Patterns",
      "url": "https://usaco.guide/silver/two-pointers",
      "type": "article",
      "source": "USACO Guide",
      "category": "Two Pointers",
      "language": "en",
      "description": {
        "en": "2-Sum, subarrays, and monotonic sliding window proofs.",
        "ar": "تطبيقات المؤشرين والنافذة المنزلقة."
      }
    },
    {
      "title": "CSES Problem Set: Sum of Two Values & Subarrays",
      "url": "https://cses.fi/problemset/",
      "type": "cp_platform",
      "source": "CSES",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Canonical O(N) pointer benchmarks.",
        "ar": "مسائل تدريبية لتقنية المؤشرين."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-twp-opposite-ends",
      "displayOrder": 1,
      "title": {
        "en": "Opposite-Ends Convergence on Sorted Arrays",
        "ar": "تقارب المؤشرين من الأطراف المتقابلة"
      },
      "description": {
        "en": "Focused session covering Opposite-Ends Convergence on Sorted Arrays inside Two Pointers & Sliding Window Technique.",
        "ar": "جلسة مركزة تغطي تقارب المؤشرين من الأطراف المتقابلة ضمن وحدة تقنية المؤشرين والنافذة المنزلقة O(N)."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Optimize O(N²) pair-sum search on sorted inputs to single-sweep O(N) O(1)-space."
        ],
        "ar": [
          "تقليل زمن البحث عن زوج في مصفوفة مرتبة من O(N²) إلى O(N) دون ذاكرة إضافية."
        ]
      },
      "externalReferences": [
        {
          "title": "USACO Guide: Two Pointers Method",
          "url": "https://usaco.guide/silver/two-pointers",
          "type": "cp_platform",
          "source": "USACO Guide",
          "category": "Competitive Programming",
          "language": "en",
          "description": {
            "en": "Proof-driven guide to two pointers and sliding window variants.",
            "ar": "شرح متكامل لأسلوب المؤشرين وبراهينه."
          }
        },
        {
          "title": "USACO Guide: Two Pointers Patterns",
          "url": "https://usaco.guide/silver/two-pointers",
          "type": "article",
          "source": "USACO Guide",
          "category": "Two Pointers",
          "language": "en",
          "description": {
            "en": "2-Sum, subarrays, and monotonic sliding window proofs.",
            "ar": "تطبيقات المؤشرين والنافذة المنزلقة."
          }
        },
        {
          "title": "CSES Problem Set: Sum of Two Values & Subarrays",
          "url": "https://cses.fi/problemset/",
          "type": "cp_platform",
          "source": "CSES",
          "category": "Practice",
          "language": "en",
          "description": {
            "en": "Canonical O(N) pointer benchmarks.",
            "ar": "مسائل تدريبية لتقنية المؤشرين."
          }
        }
      ],
      "assessmentQuestionIds": [
        "CP-TP-M-001",
        "CP-TWP-E-002",
        "CP-TWP-M-004",
        "EXP-TWP-101",
        "EXP-TWP-103",
        "EXP-TWP-104"
      ],
      "sections": [
        {
          "id": "sec-tp-theory",
          "type": "theory",
          "title": {
            "en": "Opposing Pointers & Monotonic Sliding Windows",
            "ar": "المؤشرات المتقابلة والنافذة المنزلقة"
          },
          "isRequired": true,
          "content": {
            "en": "On a sorted array looking for `a[L] + a[R] == target`: if sum < target, only increasing `L` can raise it; if sum > target, decreasing `R` lowers it! Each pointer moves at most N total steps -> O(N).\n\nSimilarly, Sliding Window expands `R` while valid and shrinks `L` when invalid: valid whenever window cost changes monotonically (e.g. non-negative sums).\n\n### Collapsing O(N^2) Brute Force to O(N) Monotonic Scans\n- **Opposing Pointers:** On sorted `a`, start `l = 0, r = n - 1`: if `a[l] + a[r] > K`, shrink `r--`; if `< K`, advance `l++`.\n- **Sliding Window:** With non-negative items, expand `r` adding `a[r]`, and while invalid (`sum > K`) shrink `l++`. Total moves stay `<= 2n` = **O(n)**.",
            "ar": "في مصفوفة مرتبة، إذا كان مجموع الطرفين أقل من الهدف نحرك L يميناً ليزداد المجموع، وإذا كان أكبر نحرك R يساراً ليقل؛ فيزور كل عنصر مرة واحدة فقط (O(N)).\n\n### خفض الزمن من O(N^2) إلى O(N) بالمؤشرين\n- **المتقابلان:** بمصفوفة مرتبة، عند تجاوز الهدف قلص النهاية `r--` وعند النقص زد البداية `l++`.\n- **النافذة المنزلقة:** مع القيم الموجبة وسّع اليمين `r` وعند كسر الشرط قلّص اليسار `l++` في مجموع حركات لا يتعدى `2n`."
          },
          "questions": [
            {
              "id": "q-tp-complexity",
              "question": {
                "en": "Why does Two Pointers replace a nested O(N²) loop with O(N) time on sorted pair problems?",
                "ar": "لماذا تختصر تقنية المؤشرين التعقيد من O(N²) إلى O(N)؟"
              },
              "options": [
                {
                  "id": "opt-3",
                  "text": {
                    "en": "It runs binary search inside every index",
                    "ar": "تستخدم البحث الثنائي في كل خطوة"
                  }
                },
                {
                  "id": "opt-1",
                  "text": {
                    "en": "L only moves right and R only moves left until meeting, bounding total pointer steps to N",
                    "ar": "يتحرك المؤشر الأيسر لليمين والأيمن لليسار دون رجعة حتى يلتقيا، أي بمجموع N خطوة كحد أقصى"
                  }
                },
                {
                  "id": "opt-2",
                  "text": {
                    "en": "It requires O(N log N) extra space",
                    "ar": "تحتاج ذاكرة O(N log N)"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Monotonic pointer convergence visits elements O(1) amortized times total.",
                "ar": "التحرك الأحادي الاتجاه يضمن ألا يكرر أي مؤشر مساره."
              }
            }
          ]
        },
        {
          "id": "sec-tp-mechanics",
          "type": "theory",
          "title": {
            "en": "Opposite-End Pointers, Variable Windows & Monotonic Invariants",
            "ar": "المؤشرات المتقابلة والنافذة المتغيرة وثابت الرتابة"
          },
          "isRequired": true,
          "content": {
            "en": "Two Pointers turn quadratic nested scans into linear single sweeps (`O(N)`):\n\n1. Colliding Opposite Pointers (`L = 0, R = n - 1` on sorted data): Eliminate whole sub-spaces per comparison in Two-Sum II, 3Sum, and Container With Most Water.\n2. Variable-Size Sliding Window (`[L .. R]` for non-negative sums/frequency maps): Expand `R` to incorporate new elements, and advance `L` while the window violates/satisfies target condition. Crucially, `L` moves right AT MOST `N` times total across ALL iterations, proving amortized `O(N)`!\n3. Fixed-Size Window: Slide `[i - k + 1 .. i]` adding 1 new incoming element and removing 1 outgoing tail element cleanly.",
            "ar": "يحوّل أسلوب المؤشرين الحلقات المتداخلة `O(N^2)` إلى مرور خطي `O(N)`:\n\n1. مؤشران متقابلان (`L` من البداية و`R` من النهاية) في المصفوفات المرتبة.\n2. نافذة انزلاق متغيرة الطول: نوسّع `R` ونحرّك `L` نحو اليمين عند تحقق/كسر الشرط، وبما أن `L` و`R` لا يتراجعان للخلف فإن المجموع الكلي للحركات يظل `<= 2N` أي `O(N)`!\n3. نافذة ثابتة الطول: نضيف الداخل ونطرح الخارج في كل خطوة."
          },
          "questions": [
            {
              "id": "q-tp-amortized",
              "question": {
                "en": "Even with a `while (windowSum > target) { windowSum -= a[L++]; }` nested INSIDE `for (int R = 0; R < N; R++)`, why is total runtime O(N) rather than O(N^2)?",
                "ar": "رغم وجود حلقة `while` داخل حلقة `for` في نافذة الانزلاق، لماذا يظل إجمالي الوقت خطياً `O(N)` وليس `O(N^2)`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Because arrays shrink cleanly",
                    "ar": "لأن المصفوفة تنكمش"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Because both `L` and `R` only move monotonically forward from 0 to N, advancing at most 2N total steps across the whole run",
                    "ar": "لأن المؤشرين `L` و`R` يتقدمان للأمام فقط ولا يرجعان أبداً، فإجمالي خطواتهما معاً لا يتجاوز `2N`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Because `while` breaks after one step always",
                    "ar": "لأن `while` تتوقف بعد خطوة دائماً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Since `L` never decrements backward, iterations inside `while` pay into a total global budget of `N` advances.",
                "ar": "عدم تراجع المؤشر `L` يوزع خطوات الحلقة الداخلية على كامل المسار بحد أقصى `N`."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-twp-sliding-window",
      "displayOrder": 2,
      "title": {
        "en": "Sliding Window Monotonicity & Negative Limits",
        "ar": "النافذة المنزلقة وقيود القيم السالبة"
      },
      "description": {
        "en": "Focused session covering Sliding Window Monotonicity & Negative Limits inside Two Pointers & Sliding Window Technique.",
        "ar": "جلسة مركزة تغطي النافذة المنزلقة وقيود القيم السالبة ضمن وحدة تقنية المؤشرين والنافذة المنزلقة O(N)."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Implement expanding/shrinking sliding windows and understand why non-negativity matters."
        ],
        "ar": [
          "بناء النافذة المنزلقة (Sliding Window) والتأكد من رتابة الشرط."
        ]
      },
      "assessmentQuestionIds": [
        "CP-SW-E-001",
        "CP-TWP-M-003",
        "CP-TWP-H-005",
        "CP-TWP-E-006",
        "EXP-TWP-102"
      ],
      "sections": [
        {
          "id": "sec-tp-code",
          "type": "code",
          "title": {
            "en": "Sliding Window Maximum Length (Sum <= K)",
            "ar": "أطول مصفوفة فرعية مجموعها <= K بالنافذة المنزلقة"
          },
          "isRequired": true,
          "content": {
            "en": "### Interactive Two Pointers Trace\n- Track `best = Math.max(best, r - l + 1)` strictly AFTER shrinking `while` restores validity.\n- Open the **Two Pointers Visualizer** below to step through opposite-end pointer contraction visually.",
            "ar": "### تتبع النافذة المنزلقة والمؤشرين\n- احسب أقصى طول نافذة بعد إرجاع الحالة للشرط السليم بواسطة `while`.\n- افتح **محاكي Two Pointers** بالأسفل لتتبع التلاقي خطوة بخطوة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "`R` increases N times and `L` increases at most N times total across the whole run -> strictly O(N).",
            "ar": "كل من المؤشرين R و L يخطو N خطوة كحد أقصى عبر كامل البرنامج فيكون التعقيد O(N)."
          },
          "expectedOutput": "Computes max window length in O(N) time and O(1) space",
          "questions": [
            {
              "id": "q-tp-expand-shrink",
              "question": {
                "en": "In variable Sliding Window tracking distinct character counts inside `s`, when shrinking the window from `L`, what happens to `freq[s[L]]`?",
                "ar": "عند تقليص نافذة الانزلاق من الطرف الأيسر `L` في مسائل السلاسل النصية، ما الإجراء الواجب على عداد `freq[s[L]]`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Double `R` immediately",
                    "ar": "مضاعفة `R`"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Decrement `freq[s[L]]` BEFORE incrementing `L++`, deleting the key once count reaches 0",
                    "ar": "ننقص `freq[s[L]]` أولاً قبل زيادة `L++` ونحذف الحرف من الخريطة إذا بلغ العداد صفر"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Clear the entire frequency map",
                    "ar": "تصفير كامل خريطة الترددات"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Window frequency invariants must accurately reflect ONLY `[L..R]` after every bound update.",
                "ar": "تحديث خريطة التكرارات يضمن تطابق الحالة دائماً مع العناصر داخل `[L..R]`."
              }
            }
          ]
        },
        {
          "id": "sec-tp-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Two Pointers Visualizer",
            "ar": "محاكي تقنية المؤشرين التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Opposite-End Two Pointers Trace\nAdjust target sums and watch `left` and `right` converge in strictly `O(n)` without nested loops.\n\n**Experiments to Run:**\n1. Pick an achievable target and watch `sum > target` move `right--` while `sum < target` moves `left++`.\n2. Pick an unachievable target to see clean termination when `left >= right`.",
            "ar": "### المعمل التفاعلي: تقنية المؤشرين Two Pointers\nحرّك `left` و `right` لإيجاد مجموع هدف في زمن O(n) دون حلقات متداخلة.\n\n**تجارب مقترحة:**\n1. جرب هدفاً متاحاً ولاحظ انكماش المؤشرين تبعاً للمجموع.\n2. جرب هدفاً مستحيلاً لملاحظة انتهاء البحث بأمان."
          },
          "interactiveModuleId": "two-pointers-visualizer"
        }
      ]
    },
    {
      "id": "sess-twp-subarray-merge",
      "displayOrder": 3,
      "title": {
        "en": "Subarray Counting & Multi-Pointer Merging",
        "ar": "عد المصفوفات الفرعية ودمج المصفوفات المرتبة"
      },
      "description": {
        "en": "Focused session covering Subarray Counting & Multi-Pointer Merging inside Two Pointers & Sliding Window Technique.",
        "ar": "جلسة مركزة تغطي عد المصفوفات الفرعية ودمج المصفوفات المرتبة ضمن وحدة تقنية المؤشرين والنافذة المنزلقة O(N)."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Subarray Counting & Multi-Pointer Merging."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات عد المصفوفات الفرعية ودمج المصفوفات المرتبة."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-tp-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Applying Sliding Window Directly on Arrays with Negative Values",
            "ar": "أخطاء شائعة: استخدام النافذة المتغيرة عندما تحتوي المصفوفة أعداداً سالبة"
          },
          "isRequired": true,
          "content": {
            "en": "Sliding Window assumes adding an element strictly increases (or preserves) sum monotonicity! If an array contains NEGATIVE numbers, shrinking `L` could INCREASE the window sum, breaking variable-window monotonicity -> use Prefix Sums + HashMap (or deque for prefix minimums) when negatives appear!\n\n### Sliding Window Failure Mode\n- Variable sliding windows break completely on negative array elements because advancing `r` could decrease total sum later! Switch cleanly to **Prefix Sums + HashMap** when negatives appear.",
            "ar": "تفترض نافذة الانزلاق للمجاميع وجود رتابة (الإضافة تزيد المجموع)! وجود أعداد سالبة يكسر الرتابة؛ وهنا نستخدم Prefix Sum + HashMap بدلاً من النافذة المباشرة.\n\n### متى تفشل النافذة المنزلقة؟\n- وجود أعداد سالبة بالمصفوفة يكسر الرتابة لأن توسع النافذة قد يخفض المجموع لاحقاً؛ استخدم **Prefix Sum + HashMap** حينها."
          },
          "questions": [
            {
              "id": "q-tp-negative",
              "question": {
                "en": "Can standard shrinking two-pointers reliably find the longest subarray with sum `<= K` if the array contains negative values?",
                "ar": "هل يصح استخدام المؤشرين المباشر لإيجاد أطول مقطع جزئي مجموعه يساوي/يقل عن `K` عند وجود أعداد سالبة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Yes unconditionally",
                    "ar": "نعم في كل الحالات"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "No: negative entries break sum monotonicity upon advancing L/R, so valid subarrays may be skipped",
                    "ar": "لا: وجود أعداد سالبة يكسر رتابة المجموع عند تحريك المؤشرين فيجب استخدام Prefix Sum + Map أو هياكل بديلة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Only if N is even",
                    "ar": "فقط إذا كان N زوجياً"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Without non-negativity, adding a future negative term can restore a seemingly invalid window back below K.",
                "ar": "قيمة سالبة قادمة قد تعيد المجموع المتضخم لاحقاً للحد المقبول فينكسر منطق الحذف المبكر."
              }
            }
          ]
        },
        {
          "id": "sec-two-pointers-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Two Pointers & Sliding Window Technique: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: تقنية المؤشرين والنافذة المنزلقة O(N)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Optimize O(N²) pair-sum search on sorted inputs to single-sweep O(N) O(1)-space.\n- Implement expanding/shrinking sliding windows and understand why non-negativity matters.\n\n### Live Practice Task\nWrite a minimum-length subarray with `sum >= target` (`>= 15` test cases) in **Live JS Sandbox** cleanly returning `0` when unreachable.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تقليل زمن البحث عن زوج في مصفوفة مرتبة من O(N²) إلى O(N) دون ذاكرة إضافية.\n- بناء النافذة المنزلقة (Sliding Window) والتأكد من رتابة الشرط.\n\n### تدريب برمجي\nاكتب في المختبر دالة تجد أقصر مصفوفة فرعية مجموعها `>= target` بزمن `O(n)` وترجع `0` عند تعذر الوصول."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "CP-PREF-E-001",
    "DS-ARRTRAV-E-001",
    "AL-SEARCH-M-002",
    "CP-TRIE-M-001"
  ]
})
    ]
  }),
  "concept-cp-math": defineConcept({
    id: "concept-cp-math",
    title: {"en":"CP Number Theory & Primes","ar":"نظرية الأعداد والأعداد الأولية"},
    description: {"en":"Euclidean GCD/LCM, modular exponentiation, Fermat inverses, and Sieve of Eratosthenes.","ar":"خوارزمية إقليدس، الرفع للأس المعياري، المعكوس الضربي، وغربال إراتوستينس."},
    units: [
defineUnit({
  "id": "unit-cp-number-theory",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "GCD, Sieve & Modular Exponentiation",
    "ar": "القاسم المشترك والغربال والحساب المعياري"
  },
  "description": {
    "en": "Fast prime generation up to 10^7, binary exponentiation O(log e), and Fermat modular inverse mod 10^9+7.",
    "ar": "استخراج الأعداد الأولية بالغِربال، الأس الثنائي، والمعكوس المعياري."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 55,
  "tags": [
    "cp",
    "number-theory",
    "primes",
    "modular-arithmetic"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-cp-introduction"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Compute `gcd(a, b)` in O(log min(a, b)) and overflow-safe `lcm`.",
      "Evaluate `a^b mod M` via binary exponentiation and compute `a^(-1) mod P` using Fermat's Little Theorem.",
      "Generate primes up to N in O(N log log N) with Sieve of Eratosthenes."
    ],
    "ar": [
      "حساب GCD و LCM دون فيض عددي.",
      "حساب القوى الكبيرة باقي قسمة عدد أولي في O(log b).",
      "بناء غربال إراتوستينس لتصنيف الأعداد الأولية حتى 10^7."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Sieve, Binary Exponentiation & Euclid",
      "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Number Theory",
      "language": "en",
      "description": {
        "en": "Classic number theory optimizations cleanly proved.",
        "ar": "شروحات دقيقة لغربال إراتوستينس والأس السريع."
      }
    },
    {
      "title": "CP-Algorithms: Euclidean Algorithm & Extended GCD",
      "url": "https://cp-algorithms.com/algebra/euclid-algorithm.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Number Theory",
      "language": "en",
      "description": {
        "en": "GCD, Bezout coefficients, and modular inverses.",
        "ar": "خوارزمية إقليدس وحساب القاسم المشترك."
      }
    },
    {
      "title": "CP-Algorithms: Binary Exponentiation",
      "url": "https://cp-algorithms.com/algebra/binary-exp.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Number Theory",
      "language": "en",
      "description": {
        "en": "O(log b) modular power tricks.",
        "ar": "حساب الأس السريع مع باقي القسمة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-cnt-gcd-modinv",
      "displayOrder": 1,
      "title": {
        "en": "Euclidean GCD, Extended GCD & Modular Inverses",
        "ar": "خوارزمية إقليدس للـ GCD والمعكوس المعياري"
      },
      "description": {
        "en": "Focused session covering Euclidean GCD, Extended GCD & Modular Inverses inside GCD, Sieve & Modular Exponentiation.",
        "ar": "جلسة مركزة تغطي خوارزمية إقليدس للـ GCD والمعكوس المعياري ضمن وحدة القاسم المشترك والغربال والحساب المعياري."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compute `gcd(a, b)` in O(log min(a, b)) and overflow-safe `lcm`."
        ],
        "ar": [
          "حساب GCD و LCM دون فيض عددي."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Sieve, Binary Exponentiation & Euclid",
          "url": "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Number Theory",
          "language": "en",
          "description": {
            "en": "Classic number theory optimizations cleanly proved.",
            "ar": "شروحات دقيقة لغربال إراتوستينس والأس السريع."
          }
        },
        {
          "title": "CP-Algorithms: Euclidean Algorithm & Extended GCD",
          "url": "https://cp-algorithms.com/algebra/euclid-algorithm.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Number Theory",
          "language": "en",
          "description": {
            "en": "GCD, Bezout coefficients, and modular inverses.",
            "ar": "خوارزمية إقليدس وحساب القاسم المشترك."
          }
        },
        {
          "title": "CP-Algorithms: Binary Exponentiation",
          "url": "https://cp-algorithms.com/algebra/binary-exp.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Number Theory",
          "language": "en",
          "description": {
            "en": "O(log b) modular power tricks.",
            "ar": "حساب الأس السريع مع باقي القسمة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "CP-MOD-M-001",
        "CP-NTH-H-005",
        "CP-GCD-E-001",
        "CP-NTH-E-002",
        "EXP-NTH-102",
        "EXP-NTH-103",
        "EXP-NTH-104"
      ],
      "sections": [
        {
          "id": "sec-cpnt-theory",
          "type": "theory",
          "title": {
            "en": "Binary Exponentiation, Modulo Inverse & Sieve",
            "ar": "الأس الثنائي والمعكوس الضربي والغربال"
          },
          "isRequired": true,
          "content": {
            "en": "• GCD/LCM: Euclidean identity `gcd(a, b) = gcd(b, a % b)`; avoid `(a * b) / g` overflow via `(a / g) * b`.\n• Modular Arithmetic: Addition, subtraction `(a - b + M) % M`, and multiplication distribute safely mod `M = 10⁹ + 7`. For division `(a / b) % P`, multiply by Fermat's inverse `b^(P - 2) % P`.\n• Sieve of Eratosthenes: Marks multiples of primes in O(N log log N).\n\n### Euclid GCD, Sieve Primes & Modular Exponentiation\n- **Euclid GCD:** `gcd(a, b) = gcd(b, a % b)` finishes in `O(log min(a, b))`; safe LCM calculates `(a / gcd(a, b)) * b` dividing first.\n- **Sieve of Eratosthenes:** Cross multiples starting at `i * i` (`long long`) in `O(n log log n)`.\n- **Binary Exp + Fermat:** `a^b mod P` runs in `O(log b)`, and modular division `/ a mod prime P` becomes `* modPow(a, P - 2, P)`.",
            "ar": "• القاسم المشترك GCD عبر باقي القسمة، والمضاعف LCM بالقسمة أولاً تجنباً للـ Overflow.\n• للقسمة باقي عدد أولي P، نضرب في المعكوس الضربي `b^(P-2) % P` (مبرهنة فيرما).\n• يولد غربال إراتوستينس الأعداد الأولية في O(N log log N).\n\n### إقليدس، الغربال، والأس السريع\n- **خوارزمية إقليدس:** تحسب القاسم المشترك الأكبر بزمن لوغاريتمي، وحساب المضاعف LCM يقسم أولاً قبل الضرب لتجنب الفيضان.\n- **الغربال:** يبدأ الشطب من `i * i` (بـ `long long`) بزمن شبه خطي `O(n log log n)`.\n- **فيرما والأس السريع:** حساب القوة بـ `O(log b)` والقسمة المعيارية لعدد أولي `P` تصبح ضرباً في `a^(P-2) mod P`."
          },
          "questions": [
            {
              "id": "q-cpnt-sub",
              "question": {
                "en": "In C++, if `a % MOD = 2` and `b % MOD = 5`, how do you safely compute `(a - b) mod MOD` without negative remainders?",
                "ar": "في C++، كيف تحسب `(a - b) mod MOD` بأمان دون ظهور ناتج سالب عندما يكون باقي a أصغر من b؟"
              },
              "options": [
                {
                  "id": "div",
                  "text": {
                    "en": "(a / b) % MOD",
                    "ar": "(a / b) % MOD"
                  }
                },
                {
                  "id": "add",
                  "text": {
                    "en": "((a - b) % MOD + MOD) % MOD",
                    "ar": "((a - b) % MOD + MOD) % MOD"
                  }
                },
                {
                  "id": "raw",
                  "text": {
                    "en": "(a - b) % MOD directly",
                    "ar": "(a - b) % MOD مباشرة"
                  }
                }
              ],
              "correctAnswerId": "add",
              "explanation": {
                "en": "C++ `%` preserves the negative sign on negative dividends (`-3 % 7 == -3`), so adding `MOD` before taking `% MOD` restores positive `[0..MOD-1]`.",
                "ar": "يبقي C++ الإشارة السالبة مع `%`، لذا نجمع `MOD` ثم نأخذ `% MOD` لضمان نتيجة موجبة."
              }
            }
          ]
        },
        {
          "id": "sec-cpnt-mechanics",
          "type": "theory",
          "title": {
            "en": "Sieve of Eratosthenes, Modular Inverse & Fermat's Little Theorem",
            "ar": "غربال إراتوستينس والمعكوس المعياري ومبرهنة فيرما"
          },
          "isRequired": true,
          "content": {
            "en": "Modular arithmetic powers huge combinatorics answers under prime `M = 10^9 + 7`:\n\n1. Euclidean GCD: `gcd(a, b) = gcd(b, a % b)` finishes in `O(log min(a, b))`, giving `lcm(a, b) = (a / gcd(a, b)) * b` (divide BEFORE multiplying to avoid overflow!).\n2. Sieve of Eratosthenes: Marks composite multiples starting from `p * p` cleanly in `O(N log log N)`, generating primes up to `10^7` in milliseconds.\n3. Binary Exponentiation & Fermat's Inverse: Dividing `(A / B) mod P` does NOT divide raw remainder! For prime P not dividing B, `inv(B) = B^(P - 2) mod P` via O(log P) binary exponentiation!\n\n### Euclid GCD, Sieve Primes & Modular Exponentiation\n- **Euclid GCD:** `gcd(a, b) = gcd(b, a % b)` finishes in `O(log min(a, b))`; safe LCM calculates `(a / gcd(a, b)) * b` dividing first.\n- **Sieve of Eratosthenes:** Cross multiples starting at `i * i` (`long long`) in `O(n log log n)`.\n- **Binary Exp + Fermat:** `a^b mod P` runs in `O(log b)`, and modular division `/ a mod prime P` becomes `* modPow(a, P - 2, P)`.",
            "ar": "الحساب المعياري يتيح التعامل مع الأرقام الفلكية تحت باقي أولي مثل `10^9 + 7`:\n\n1. القاسم المشترك الأكبر `gcd(a, b)` والمضاعف `lcm = (a / gcd) * b` (اقسم قبل الضرب دائماً لتجنب Overflow).\n2. غربال إراتوستينس يولّد الأعداد الأولية حتى الملايين بزمن `O(N log log N)` بالبدء من `p * p`.\n3. المعكوس المعياري: القسمة تحت `mod P` الأولي تتحول إلى ضرب في `pow(b, P - 2, P)` باستخدام الرفع السريع للأس `O(log P)`.\n\n### إقليدس، الغربال، والأس السريع\n- **خوارزمية إقليدس:** تحسب القاسم المشترك الأكبر بزمن لوغاريتمي، وحساب المضاعف LCM يقسم أولاً قبل الضرب لتجنب الفيضان.\n- **الغربال:** يبدأ الشطب من `i * i` (بـ `long long`) بزمن شبه خطي `O(n log log n)`.\n- **فيرما والأس السريع:** حساب القوة بـ `O(log b)` والقسمة المعيارية لعدد أولي `P` تصبح ضرباً في `a^(P-2) mod P`."
          },
          "questions": [
            {
              "id": "q-cpnt-mod-div",
              "question": {
                "en": "Under prime modulus `P = 10^9 + 7`, how must `(A / B) mod P` (e.g. `nCr mod P`) be computed when `B` is coprime to `P`?",
                "ar": "عند قسمة `(A / B)` تحت باقي قسمة عدد أولي `P = 10^9 + 7`، كيف تُحسب النتيجة الصحيحة؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Multiply A by modular multiplicative inverse `B^(P - 2) mod P` using Binary Exponentiation",
                    "ar": "ضرب A في المعكوس المعياري `B^(P - 2) mod P` المحسوب بالأس السريع (Binary Exponentiation)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Subtract B repeatedly",
                    "ar": "طرح B متكرراً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Compute `(A % P) / (B % P)` directly",
                    "ar": "قسمة `(A % P)` على `(B % P)` مباشرة"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Fermat's Little Theorem guarantees `B^(P-1) === 1 (mod P)`, so `B^(-1) === B^(P-2) (mod P)` cleanly.",
                "ar": "حسب مبرهنة فيرما الصغرى يكون معكوس الضرب للعدد تحت أولي P هو `B^(P-2) mod P`."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cnt-sieve-primes",
      "displayOrder": 2,
      "title": {
        "en": "Sieve of Eratosthenes & Prime Factorization",
        "ar": "غربال إراتوستينس والتحليل إلى عوامل أولية"
      },
      "description": {
        "en": "Focused session covering Sieve of Eratosthenes & Prime Factorization inside GCD, Sieve & Modular Exponentiation.",
        "ar": "جلسة مركزة تغطي غربال إراتوستينس والتحليل إلى عوامل أولية ضمن وحدة القاسم المشترك والغربال والحساب المعياري."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Evaluate `a^b mod M` via binary exponentiation and compute `a^(-1) mod P` using Fermat's Little Theorem."
        ],
        "ar": [
          "حساب القوى الكبيرة باقي قسمة عدد أولي في O(log b)."
        ]
      },
      "assessmentQuestionIds": [
        "CP-SIEVE-M-001",
        "CP-NTH-M-003",
        "CP-NTH-E-006",
        "EXP-NTH-101"
      ],
      "sections": [
        {
          "id": "sec-cpnt-code",
          "type": "code",
          "title": {
            "en": "Binary Exponentiation mod P",
            "ar": "دالة الأس الثنائي mod P"
          },
          "isRequired": true,
          "content": {
            "en": "### Binary Squaring Walkthrough\n- Watch exponent bits halve `b >>= 1` each beat while squaring `base = (base * base) % mod`.\n- Test computing `(2^1000000) % 1000000007` interactively in **Live JS Sandbox** (using `BigInt`!).",
            "ar": "### تتبع التربيع الثنائي المتكرر\n- يتربّع الأساس ويُقسم الأس على 2 بكل دورة لحساب أسس مليونية في أجزاء من الملي ثانية.\n- جرّب حساب `(2n ** 1000000n) % 1000000007n` في **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Squares `a` and shifts exponent `e` right every step -> computes e up to 10¹⁸ in <= 60 iterations!",
            "ar": "يربع الأساس a في كل خطوة ويقسم الأس على 2؛ فيحسب قوة ضخمة 10¹⁸ في 60 خطوة فقط."
          },
          "expectedOutput": "Returns a^e mod M in O(log e)",
          "questions": [
            {
              "id": "q-cpnt-sieve-start",
              "question": {
                "en": "Why does the inner loop of the Sieve of Eratosthenes mark multiples of prime `p` starting at `p * p` rather than `2 * p`?",
                "ar": "في غربال إراتوستينس للأعداد الأولية، لماذا يبدأ تشطيب مضاعفات العدد الأولي `p` من `p * p` بدلاً من `2 * p`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Every smaller composite multiple `k * p` (`k < p`) already has a smaller prime factor <= k and was marked earlier",
                    "ar": "لأن كل المضاعفات الأصغر مثل `2p, 3p` شُطبت مسبقاً عند معالجة الأعداد الأولية الأصغر من `p`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "`2 * p` might still be prime",
                    "ar": "لأن `2 * p` قد يكون أولياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It avoids modulo checks completely",
                    "ar": "لتجنب باقي القسمة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Starting from `p * p` skips redundant checks and caps the outer prime loop at `sqrt(N)` cleanly.",
                "ar": "المضاعف الأول غير المشطوب للعدد `p` لا يقل عن `p * p`، لذا يكتفي الغربال الخارجي بالوصول حتى جذر N."
              }
            }
          ]
        },
        {
          "id": "sec-cpnt-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: `a * b / gcd` Overflow & `long long` in Sieve `p * p`",
            "ar": "أخطاء شائعة: فيضان `p * p` و`(a * b) / gcd`"
          },
          "isRequired": true,
          "content": {
            "en": "If `N = 10^6`, computing `int j = p * p` for `p = 46349` overflows signed 32-bit `int`! Use `long long` or keep the outer loop bound `i * i <= n` carefully. Similarly compute `lcm(a, b) = (a / gcd(a, b)) * b` rather than `(a * b) / gcd(a, b)`!\n\n### Arithmetic Overflow & `1` Edge Case\n- `1` is NOT a prime number (and `0` is non-prime); always initialize `isPrime[0] = isPrime[1] = false` cleanly.\n- Inside Sieve inner loop, writing `int j = i * i` overflows signed 32-bit `int` at `i >= 46,341`!",
            "ar": "عند حدود المليون، حساب `p * p` بنوع `int` قد يفيض في C++! وكذلك احسب المضاعف المشترك بقسمة `a / gcd` قبل الضرب في `b`.\n\n### أخطاء الفيضان وحالة العدد 1\n- العدد `1` ليس أولياً أبداً؛ تذكّر استثناء 0 و 1 عند تهيئة الغربال.\n- حساب `i * i` بنوع `int` يفيض فور بلوغ `i >= 46,341`؛ استعمل `long long`."
          },
          "questions": [
            {
              "id": "q-cpnt-lcm-order",
              "question": {
                "en": "Why write `lcm(a, b) = (a / gcd(a, b)) * b` instead of `(a * b) / gcd(a, b)`?",
                "ar": "لماذا نكتب حساب المضاعف المشترك الأصغر بالصيغة `(a / gcd(a, b)) * b` بدلاً من `(a * b) / gcd(a, b)`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Because gcd isn't always non-zero",
                    "ar": "لأن gcd قد تساوي صفر"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To allow floating-point truncation",
                    "ar": "للسماح بالكسور العشرية"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Dividing first guarantees exact integer divisibility while avoiding intermediate multiplication overflow when `a * b` exceeds 64-bit limits",
                    "ar": "القسمة أولاً تمنع فيضان ناتج الضرب المؤقت عندما يكون `a * b` أكبر من سعة المتغير حتى مع كون الناتج النهائي داخل الحد"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "`gcd(a, b)` always divides `a` evenly, so dividing first keeps intermediate magnitude as small as possible.",
                "ar": "القاسم المشترك يقبل القسمة على `a` تماماً دون باقٍ، فيقل الحجم المؤقت للنصف أو أكثر قبل الضرب."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cnt-binpow-combinatorics",
      "displayOrder": 3,
      "title": {
        "en": "Binary Exponentiation & nCr Modulo Prime",
        "ar": "الرفع السريع للأس وحساب التوافيق المعياري"
      },
      "description": {
        "en": "Focused session covering Binary Exponentiation & nCr Modulo Prime inside GCD, Sieve & Modular Exponentiation.",
        "ar": "جلسة مركزة تغطي الرفع السريع للأس وحساب التوافيق المعياري ضمن وحدة القاسم المشترك والغربال والحساب المعياري."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Generate primes up to N in O(N log log N) with Sieve of Eratosthenes."
        ],
        "ar": [
          "بناء غربال إراتوستينس لتصنيف الأعداد الأولية حتى 10^7."
        ]
      },
      "assessmentQuestionIds": [
        "CP-NTH-M-004",
        "EXP-NTH-105"
      ],
      "sections": [
        {
          "id": "sec-cp-number-theory-summary",
          "type": "summary",
          "title": {
            "en": "GCD, Sieve & Modular Exponentiation: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: القاسم المشترك والغربال والحساب المعياري"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Compute `gcd(a, b)` in O(log min(a, b)) and overflow-safe `lcm`.\n- Evaluate `a^b mod M` via binary exponentiation and compute `a^(-1) mod P` using Fermat's Little Theorem.\n- Generate primes up to N in O(N log log N) with Sieve of Eratosthenes.\n\n### Applied Drill\nCompute `nCr(10, 3) mod 1,000,000,007` using modular inverse via Fermat's Little Theorem and verify `120` cleanly.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- حساب GCD و LCM دون فيض عددي.\n- حساب القوى الكبيرة باقي قسمة عدد أولي في O(log b).\n- بناء غربال إراتوستينس لتصنيف الأعداد الأولية حتى 10^7.\n\n### تمرين تطبيقي\nاحسب `C(10, 3) mod 1000000007` باستخدام المعكوس الضربي عبر فيرما وتأكد أن النتيجة `120`."
          }
        },
        {
          "id": "sec-sess-cnt-binpow-combinatorics-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Binary Exponentiation & nCr Modulo Prime",
            "ar": "ملخص وتثبيت: الرفع السريع للأس وحساب التوافيق المعياري"
          },
          "content": {
            "en": "Core Focus - Binary Exponentiation & nCr Modulo Prime:\n\nFast prime generation up to 10^7, binary exponentiation O(log e), and Fermat modular inverse mod 10^9+7.\n\nAs you master this session (Binary Exponentiation & nCr Modulo Prime), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - الرفع السريع للأس وحساب التوافيق المعياري:\n\nاستخراج الأعداد الأولية بالغِربال، الأس الثنائي، والمعكوس المعياري.\n\nلإتقان هذه الجلسة (الرفع السريع للأس وحساب التوافيق المعياري) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "CP-COMB-M-001",
    "CP-BIT-M-001"
  ]
})
    ]
  }),
  "concept-cp-range-queries": defineConcept({
    id: "concept-cp-range-queries",
    title: {"en":"Range Queries, DSU, Trees & Strings","ar":"استعلامات النطاق و DSU والأشجار والنصوص"},
    description: {"en":"Segment Trees (+ Lazy Propagation), Fenwick Trees, Sparse Table RMQ, DSU, LCA, and KMP/Tries.","ar":"أشجار Segment Tree و Fenwick و Sparse Table و DSU و LCA و KMP."},
    units: [
defineUnit({
  "id": "unit-cp-range-queries-graphs",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Segment Trees, Fenwick BIT, DSU, LCA & KMP",
    "ar": "أشجار المقاطع و Fenwick و DSU و LCA و KMP"
  },
  "description": {
    "en": "Dynamic O(log N) range queries & lazy updates, O(α(N)) DSU connectivity, O(log N) Binary Lifting LCA, and O(N+M) KMP.",
    "ar": "هياكل البيانات المتقدمة للمسابقات: أشجار المقاطع والاتحاد المفصول و LCA ومطابقة النصوص."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 75,
  "tags": [
    "cp",
    "segment-tree",
    "fenwick-tree",
    "dsu",
    "lca",
    "kmp",
    "trie"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-trees-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-graph-traversal-bfs-dfs"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Pick between Fenwick BIT (fast, compact sum/prefix ops), Segment Tree (+ Lazy for range updates), and Sparse Table (O(1) static RMQ).",
      "Maintain dynamic connected components cleanly in O(α(N)) using DSU.",
      "Match patterns in O(N+M) via KMP/Z-Algorithm and navigate tree queries with LCA."
    ],
    "ar": [
      "الاختيار الأمثل بين Fenwick و Segment Tree و Sparse Table حسب نوع التحديثات.",
      "إدارة المكونات المتصلة بسرعة O(α(N)) باستخدام DSU.",
      "تطبيق KMP لمطابقة النصوص و LCA لأشجار المسابقات."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Segment Tree & Fenwick Tree",
      "url": "https://cp-algorithms.com/data_structures/segment_tree.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Advanced Data Structures",
      "language": "en",
      "description": {
        "en": "Point/range queries, lazy propagation, and BIT formulas.",
        "ar": "مرجع أشجار القطع وفينويك وDSU."
      }
    },
    {
      "title": "CP-Algorithms: Fenwick Binary Indexed Tree",
      "url": "https://cp-algorithms.com/data_structures/fenwick.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Range Queries",
      "language": "en",
      "description": {
        "en": "Compact BIT prefix query/update templates.",
        "ar": "قوالب شجرة فينويك لاستعلامات النطاق."
      }
    },
    {
      "title": "CP-Algorithms: Disjoint Set Union & KMP",
      "url": "https://cp-algorithms.com/data_structures/disjoint_set_union.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "DSU",
      "language": "en",
      "description": {
        "en": "Path compression and union by size/rank.",
        "ar": "هيكل المجموعات المنفصلة وضغط المسارات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-crq-fenwick-bit",
      "displayOrder": 1,
      "title": {
        "en": "Fenwick Binary Indexed Trees (LSB Updates)",
        "ar": "شجرة فينويك المفهرسة ثنائياً BIT"
      },
      "description": {
        "en": "Focused session covering Fenwick Binary Indexed Trees (LSB Updates) inside Segment Trees, Fenwick BIT, DSU, LCA & KMP.",
        "ar": "جلسة مركزة تغطي شجرة فينويك المفهرسة ثنائياً BIT ضمن وحدة أشجار المقاطع و Fenwick و DSU و LCA و KMP."
      },
      "estimatedMinutes": 25,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Pick between Fenwick BIT (fast, compact sum/prefix ops), Segment Tree (+ Lazy for range updates), and Sparse Table (O(1) static RMQ)."
        ],
        "ar": [
          "الاختيار الأمثل بين Fenwick و Segment Tree و Sparse Table حسب نوع التحديثات."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Segment Tree & Fenwick Tree",
          "url": "https://cp-algorithms.com/data_structures/segment_tree.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Advanced Data Structures",
          "language": "en",
          "description": {
            "en": "Point/range queries, lazy propagation, and BIT formulas.",
            "ar": "مرجع أشجار القطع وفينويك وDSU."
          }
        },
        {
          "title": "CP-Algorithms: Fenwick Binary Indexed Tree",
          "url": "https://cp-algorithms.com/data_structures/fenwick.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Range Queries",
          "language": "en",
          "description": {
            "en": "Compact BIT prefix query/update templates.",
            "ar": "قوالب شجرة فينويك لاستعلامات النطاق."
          }
        },
        {
          "title": "CP-Algorithms: Disjoint Set Union & KMP",
          "url": "https://cp-algorithms.com/data_structures/disjoint_set_union.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "DSU",
          "language": "en",
          "description": {
            "en": "Path compression and union by size/rank.",
            "ar": "هيكل المجموعات المنفصلة وضغط المسارات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "CP-RNG-E-006",
        "CP-BIT-M-001",
        "CP-RNG-E-002"
      ],
      "sections": [
        {
          "id": "sec-cprq-theory",
          "type": "theory",
          "title": {
            "en": "Competitive Toolkit: Range Queries, DSU & String Borders",
            "ar": "أدوات البرمجة التنافسية المتقدمة"
          },
          "isRequired": true,
          "content": {
            "en": "• Fenwick Tree (BIT): ~10 lines, `idx += idx & -idx`, excels at point-update + prefix-sum queries in O(log N).\n• Segment Tree: Supports arbitrary associative merges (min/max/gcd/sum), and Lazy Propagation defers range-update pushes in O(log N).\n• DSU (Path Compression + Union by Size): Connects/queries components in amortized O(α(N)).\n• KMP Prefix Function `π[i]`: Tracks longest proper prefix-suffix border in O(|S|) for linear string matching.\n\n### Dynamic Range Queries, Union-Find & Linear KMP\n- **Fenwick BIT:** 1-indexed array jumping by `i += (i & -i)` for O(log N) prefix sums & point updates in ~10 lines of code.\n- **Segment Tree (`4*N` heap array):** Handles arbitrary associative merges (`min`, `max`, `gcd`, range lazy updates).\n- **DSU + KMP:** Union-Find merges components in `~O(1)` (`alpha(N)`); KMP border table `pi` eliminates backtracking in substring search (`O(N + M)`).",
            "ar": "• شجرة Fenwick: مختصرة وسريعة لمجاميع البدايات والتحديثات النقطية في O(log N).\n• شجرة Segment Tree: تدعم أي عملية تجميعية ومع Lazy Propagation تحدّث نطاقاً كاملاً في O(log N).\n• DSU: دمج واستعلام المكونات المتصلة بوقت ثابت تقريباً O(α(N)).\n• KMP: للبحث عن أنماط النصوص في O(N + M).\n\n### استعلامات النطاق الديناميكية، DSU، ومطابقة KMP\n- **شجرة فينويك BIT:** تبدأ من الفهرس `1` وتقفز عبر `i & -i` لاستعلامات المجاميع والتحديث بزمن `O(log N)`.\n- **شجرة القطع (4*N):** تعالج أي دالة تجميعية (`min/max/gcd`) وتدعم تحديث النطاق بالتأجيل Lazy.\n- **DSU و KMP:** لدمج المجموعات بأداء شبه ثابت ومطابقة النصوص بزمن خطي `O(N + M)`."
          },
          "questions": [
            {
              "id": "q-cp-dsu-compress",
              "question": {
                "en": "What does Path Compression do inside DSU's `find(x)` function?",
                "ar": "ماذا تفعل تقنية ضغط المسار (Path Compression) داخل دالة `find(x)` في بنية DSU؟"
              },
              "options": [
                {
                  "id": "flat",
                  "text": {
                    "en": "Rewires visited nodes directly to the component root on return, flattening tree depth for near-O(1) future lookups",
                    "ar": "تربط كل العقد على المسار مباشرة بالجذر عند العودة، مما يسطح الشجرة لتصبح الاستعلامات اللاحقة في O(1) تقريباً"
                  }
                },
                {
                  "id": "del",
                  "text": {
                    "en": "Deletes all edges in the component",
                    "ar": "تحذف الحواف"
                  }
                },
                {
                  "id": "sort",
                  "text": {
                    "en": "Sorts node weights",
                    "ar": "تفرز الأوزان"
                  }
                }
              ],
              "correctAnswerId": "flat",
              "explanation": {
                "en": "Setting `parent[x] = find(parent[x])` collapses long parent chains straight onto the root.",
                "ar": "إسناد الأب مباشرة إلى الجذر أثناء العودة يلغي طول السلسلة في الاستدعاءات التالية."
              }
            }
          ]
        },
        {
          "id": "sec-cprq-mechanics",
          "type": "theory",
          "title": {
            "en": "Fenwick BIT (`x & -x`), Segment Tree Sizing (`4*N`), DSU & KMP Prefix Function",
            "ar": "شجرة فينويك BIT وشجرة القطع واتحاد المجموعات DSU ومطابقة KMP"
          },
          "isRequired": true,
          "content": {
            "en": "Advanced contest toolkits achieve logarithmic queries even under live updates:\n\n1. Fenwick Tree (BIT): Uses least significant bit `idx += idx & -idx` and `idx -= idx & -idx` cleanly in 10 lines for `O(log N)` prefix sum + point update!\n2. Segment Tree (`4 * N` array size): Handles arbitrary associative range aggregates (`min`, `max`, `gcd`, `sum`) and range lazy propagation updates in `O(log N)`.\n3. DSU (Path Compression + Union by Size/Rank): Merges dynamic connectivity sets in inverse Ackermann `O(alpha(N)) ~ O(1)` amortized.\n4. Binary Lifting (`up[u][k]`) & KMP Prefix Function (`pi[]`): Computes Lowest Common Ancestor in `O(log N)` and linear `O(N + M)` substring matching without backtracking.",
            "ar": "تتيح هياكل البيانات المتقدمة استعلامات وتحديثات ديناميكية في زمن لوغاريتمي:\n\n1. Fenwick Tree (BIT): تعتمد على أدنى بت فعّال `x & -x` لحساب مجاميع البادئات وتحديث النقاط في 10 أسطر فقط وزمن `O(log N)`.\n2. شجرة القطع Segment Tree بحجم `4 * N`: تدعم استعلامات المدى العامة (`min`, `max`, `gcd`, `sum`) والتحديث الكسول Lazy Propagation.\n3. DSU بضغط المسار: توصل المكونات في وقت شبه ثابت `O(alpha(N))`.\n4. KMP Prefix Function: تطابق النصوص بزمن خطي `O(N + M)` دون تراجع."
          },
          "questions": [
            {
              "id": "q-cprq-segtree-size",
              "question": {
                "en": "Why are classic 1-based flat Segment Tree arrays allocated with `4 * N` capacity for `N` elements?",
                "ar": "لماذا تُحجز مصفوفة شجرة القطع (Segment Tree) بسعة `4 * N` لعناصر عددها `N`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "When N isn't an exact power of 2, rounding up to next `2^k <= 2N` means binary heap nodes `2*N * 2` safely stay within `4 * N`",
                    "ar": "لأن N قد لا تكون من قوى العدد 2، وأكبر شجرة كاملة تغطيها تحتاج سعة تصل إلى ضعف أقرب قوة للعدد 2 أي ضمن `4 * N` بأمان"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Because each node stores 4 integers",
                    "ar": "لأن كل عقدة تخزن 4 متغيرات"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Because KMP needs 4 passes",
                    "ar": "لأن KMP يحتاج 4 جولات"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Worst case `N = 2^k + 1` pads leaves toward `2^(k+1) < 2N`, giving total array size strictly under `4N`.",
                "ar": "أقرب قوة 2 لأي عدد تقل عن `2N` وبناء شجرة كاملة عليها يستهلك أقل من `4N` عقدة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-crq-segment-lazy",
      "displayOrder": 2,
      "title": {
        "en": "Segment Trees & Lazy Range Propagation",
        "ar": "أشجار المقاطع Segment Trees والتحديث الكسول"
      },
      "description": {
        "en": "Focused session covering Segment Trees & Lazy Range Propagation inside Segment Trees, Fenwick BIT, DSU, LCA & KMP.",
        "ar": "جلسة مركزة تغطي أشجار المقاطع Segment Trees والتحديث الكسول ضمن وحدة أشجار المقاطع و Fenwick و DSU و LCA و KMP."
      },
      "estimatedMinutes": 25,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Maintain dynamic connected components cleanly in O(α(N)) using DSU."
        ],
        "ar": [
          "إدارة المكونات المتصلة بسرعة O(α(N)) باستخدام DSU."
        ]
      },
      "assessmentQuestionIds": [
        "CP-SEG-M-001",
        "CP-RNG-M-004",
        "CP-LAZY-H-001"
      ],
      "sections": [
        {
          "id": "sec-cprq-code",
          "type": "code",
          "title": {
            "en": "Concise DSU with Path Compression & Union by Size",
            "ar": "كود DSU القياسي بضغط المسار والحجم"
          },
          "isRequired": true,
          "content": {
            "en": "### Analyzing Path Compression in DSU\n- Notice `find(x)` flattens parent pointers straight toward root (`return parent[x] = find(parent[x])`), collapsing long trees permanently.\n- Combine DSU directly with Kruskal edges inside **Live JS Sandbox**!",
            "ar": "### ضغط المسار في المجموعات المنفصلة\n- يعيد `find(x)` ربط كل عقدة مباشرة بالجذر فتنهار الارتفاعات إلى شبه O(1).\n- طبّق هيكل DSU مع اختبار المكونات المترابطة في **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Clean 10-line DSU powers Kruskal's MST, connected components, and cycle detection.",
            "ar": "تُستخدم هذه البنية المختصرة في Kruskal وكشف الدورات في الرسوم غير الموجهة بسرعة O(α(N))."
          },
          "expectedOutput": "Amortized O(alpha(N)) per find/unite",
          "questions": [
            {
              "id": "q-cprq-dsu-compress",
              "question": {
                "en": "What does Path Compression (`return parent[x] = find(parent[x]);`) inside DSU accomplish?",
                "ar": "ما الأثر المباشر لسطر ضغط المسار `return parent[x] = find(parent[x]);` في بنية DSU؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Flattens tree pointers directly toward the root during lookups so future `find` calls run nearly O(1)",
                    "ar": "يربط كل العقد على المسار مباشرة بالجذر لتصبح الاستعلامات اللاحقة في وقت شبه ثابت `O(1)`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Deletes disconnected components",
                    "ar": "يحذف المكونات غير المتصلة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Sorts edges by weight",
                    "ar": "يرتب الحواف حسب الوزن"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Flattening recursive paths keeps DSU hierarchy ultra-shallow across millions of queries.",
                "ar": "تسطيح المسار يمنع تدهور الشجرة ويحقق أداءً شبه ثابت مع Union by Rank/Size."
              }
            }
          ]
        },
        {
          "id": "sec-cprq-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Lazy Propagation Order & 0-Index Infinite Loop in BIT",
            "ar": "أخطاء شائعة: تمرير فهرس 0 لشجرة فينويك BIT"
          },
          "isRequired": true,
          "content": {
            "en": "Inside Fenwick BIT (`for (; i <= n; i += i & -i)`), passing index `0` causes `0 + (0 & -0) = 0`, hanging in an infinite loop! Fenwick Trees are strictly **1-indexed (`1..N`)**! Also in Segment Tree Lazy Propagation, always push pending lazy values to children BEFORE recursing left or right.\n\n### Index & Lazy Update Mistakes\n- Indexing Fenwick BIT from `0` causes `0 + (0 & -0) = 0` infinite loop! Strictly start BIT indices at `1`.\n- In Lazy Segment Tree, ALWAYS push `lazy[node]` down to `2*node` and `2*node+1` before querying children.",
            "ar": "انتبه: في Fenwick Tree إذا مررت الفهرس `0` ستتوقف في حلقة لا نهائية لأن `0 & -0 = 0`! فهرسة BIT تكون دائماً 1-based (`1..N`). كما يجب دفع قيم Lazy للأطفال قبل النزول إليهم في شجرة القطع.\n\n### أخطاء الفهرسة والتأجيل (Lazy Propagation)\n- البدء من الفهرس `0` في شجرة فينويك يسبب حلقة لا نهائية عند `0 & -0`؛ ابدأ دائماً من `1`.\n- ادفع قيمة `lazy` للأبناء قبل قراءة أي جزء من أبناء الشجرة."
          },
          "questions": [
            {
              "id": "q-cprq-bit-zero",
              "question": {
                "en": "What bug hits a Fenwick Tree `add(i, delta)` loop (`for (; i <= n; i += i & -i)`) if a caller passes 0-based index `i = 0`?",
                "ar": "ماذا يحدث في حلقة `for (; i <= n; i += i & -i)` داخل Fenwick Tree إذا تم استدعاؤها بفهرس صفري `i = 0`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "`0 + (0 & -0)` evaluates back to `0` forever, triggering an infinite loop Time Limit Exceeded",
                    "ar": "يبقى العداد صفر لأن `0 & -0 = 0` فيدخل في حلقة لا نهائية (TLE)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "It initializes the whole tree automatically",
                    "ar": "يهيئ الشجرة تلقائياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It jumps directly to index N",
                    "ar": "يقفز مباشرة للفهرس N"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Fenwick bit isolation requires positive 1-indexed positions `1 .. N`.",
                "ar": "تتطلب شجرة فينويك فهارس موجبة تبدأ من 1 (`i + 1`)."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-crq-dsu-lca-kmp",
      "displayOrder": 3,
      "title": {
        "en": "DSU Union-Find, Binary Lifting LCA & KMP Strings",
        "ar": "هياكل DSU وLCA في الأشجار ومطابقة النصوص KMP"
      },
      "description": {
        "en": "Focused session covering DSU Union-Find, Binary Lifting LCA & KMP Strings inside Segment Trees, Fenwick BIT, DSU, LCA & KMP.",
        "ar": "جلسة مركزة تغطي هياكل DSU وLCA في الأشجار ومطابقة النصوص KMP ضمن وحدة أشجار المقاطع و Fenwick و DSU و LCA و KMP."
      },
      "estimatedMinutes": 25,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Match patterns in O(N+M) via KMP/Z-Algorithm and navigate tree queries with LCA."
        ],
        "ar": [
          "تطبيق KMP لمطابقة النصوص و LCA لأشجار المسابقات."
        ]
      },
      "assessmentQuestionIds": [
        "CP-COORD-M-001",
        "CP-MITM-H-001",
        "CP-LCA-H-001",
        "CP-DIAM-M-001",
        "CP-DSU-M-001",
        "CP-RNG-M-003",
        "CP-SCC-H-001",
        "CP-SPARSE-H-001",
        "CP-KMP-H-001",
        "CP-RNG-H-005",
        "CP-Z-H-001",
        "CP-HASH-M-001",
        "CP-COMB-M-001"
      ],
      "sections": [
        {
          "id": "sec-cp-range-queries-graphs-summary",
          "type": "summary",
          "title": {
            "en": "Segment Trees, Fenwick BIT, DSU, LCA & KMP: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: أشجار المقاطع و Fenwick و DSU و LCA و KMP"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Pick between Fenwick BIT (fast, compact sum/prefix ops), Segment Tree (+ Lazy for range updates), and Sparse Table (O(1) static RMQ).\n- Maintain dynamic connected components cleanly in O(α(N)) using DSU.\n- Match patterns in O(N+M) via KMP/Z-Algorithm and navigate tree queries with LCA.\n\n### Applied Drill\nTrace KMP prefix function `pi` on pattern `\"ababa\"`, producing `[0, 0, 1, 2, 3]`, explaining why mismatching shifts cleanly without re-reading text.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- الاختيار الأمثل بين Fenwick و Segment Tree و Sparse Table حسب نوع التحديثات.\n- إدارة المكونات المتصلة بسرعة O(α(N)) باستخدام DSU.\n- تطبيق KMP لمطابقة النصوص و LCA لأشجار المسابقات.\n\n### تمرين عملي\nاستخرج مصفوفة الحدود `pi` للنمط `\"ababa\"` (`[0, 0, 1, 2, 3]`) ووضّح كيف تمنع العودة للخلف أثناء البحث."
          }
        },
        {
          "id": "sec-sess-crq-dsu-lca-kmp-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: DSU Union-Find, Binary Lifting LCA & KMP Strings",
            "ar": "ملخص وتثبيت: هياكل DSU وLCA في الأشجار ومطابقة النصوص KMP"
          },
          "content": {
            "en": "Core Focus - DSU Union-Find, Binary Lifting LCA & KMP Strings:\n\nDynamic O(log N) range queries & lazy updates, O(α(N)) DSU connectivity, O(log N) Binary Lifting LCA, and O(N+M) KMP.\n\nAs you master this session (DSU Union-Find, Binary Lifting LCA & KMP Strings), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - هياكل DSU وLCA في الأشجار ومطابقة النصوص KMP:\n\nهياكل البيانات المتقدمة للمسابقات: أشجار المقاطع والاتحاد المفصول و LCA ومطابقة النصوص.\n\nلإتقان هذه الجلسة (هياكل DSU وLCA في الأشجار ومطابقة النصوص KMP) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "CP-TOPO-M-001",
    "CP-DIJKV-H-001",
    "CP-BFV-H-001",
    "CP-FWV-M-001"
  ]
})
    ]
  }),
  "concept-db-fundamentals": defineConcept({
    id: "concept-db-fundamentals",
    title: {"en":"Relational Model & ER Design","ar":"النموذج العلائقي وتصميم قواعد البيانات"},
    description: {"en":"Tables, primary & foreign keys, referential integrity, and ER relationship cardinality.","ar":"الجداول، المفاتيح الأساسية والأجنبية، تكامل البيانات، ونمذجة العلاقات."},
    units: [
defineUnit({
  "id": "unit-db-relational-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "The Relational Model, Keys & ER Modeling",
    "ar": "النموذج العلائقي والمفاتيح وتصميم الكيانات"
  },
  "description": {
    "en": "Tables/tuples, PRIMARY KEY invariants, FOREIGN KEY constraints, and 1:1 / 1:N / M:N relationships.",
    "ar": "العلاقات والصفوف والمفاتيح الأساسية والأجنبية وتمثيل علاقات M:N."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 45,
  "tags": [
    "databases",
    "relational",
    "database-design",
    "er-modeling"
  ],
  "prerequisites": [],
  "objectives": {
    "en": [
      "Enforce entity integrity using unique NOT NULL Primary Keys.",
      "Model 1:N via foreign keys and M:N via dedicated Junction Tables."
    ],
    "ar": [
      "فهم خصائص المفتاح الأساسي والأجنبي وتكامل المراجع.",
      "تمثيل علاقات 1:N و M:N بجداول وسيطة سليمة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "PostgreSQL Docs: Constraints & Foreign Keys",
      "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Databases",
      "language": "en",
      "description": {
        "en": "Official constraint rules for PK, FK, Unique, and Check.",
        "ar": "التوثيق الرسمي لقيود الجداول والمفاتيح في PostgreSQL."
      }
    },
    {
      "title": "PostgreSQL Docs: Table Expressions & Joins",
      "url": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Databases",
      "language": "en",
      "description": {
        "en": "FROM clauses, table relations, and foreign keys.",
        "ar": "بنية الجداول والعلاقات في PostgreSQL."
      }
    },
    {
      "title": "SQLBolt: Interactive Relational Table Lessons",
      "url": "https://sqlbolt.com/",
      "type": "article",
      "source": "SQLBolt",
      "category": "Interactive SQL",
      "language": "en",
      "description": {
        "en": "Guided hands-on relational schema and query drills.",
        "ar": "دروس تفاعلية لتعلم قواعد البيانات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-db-rel-keys",
      "displayOrder": 1,
      "title": {
        "en": "Relational Model, Super/Candidate/Primary/FK Keys",
        "ar": "النموذج العلائقي وأنواع المفاتيح وتكامل المراجع"
      },
      "description": {
        "en": "Focused session covering Relational Model, Super/Candidate/Primary/FK Keys inside The Relational Model, Keys & ER Modeling.",
        "ar": "جلسة مركزة تغطي النموذج العلائقي وأنواع المفاتيح وتكامل المراجع ضمن وحدة النموذج العلائقي والمفاتيح وتصميم الكيانات."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Enforce entity integrity using unique NOT NULL Primary Keys."
        ],
        "ar": [
          "فهم خصائص المفتاح الأساسي والأجنبي وتكامل المراجع."
        ]
      },
      "externalReferences": [
        {
          "title": "PostgreSQL Docs: Constraints & Foreign Keys",
          "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Databases",
          "language": "en",
          "description": {
            "en": "Official constraint rules for PK, FK, Unique, and Check.",
            "ar": "التوثيق الرسمي لقيود الجداول والمفاتيح في PostgreSQL."
          }
        },
        {
          "title": "PostgreSQL Docs: Table Expressions & Joins",
          "url": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Databases",
          "language": "en",
          "description": {
            "en": "FROM clauses, table relations, and foreign keys.",
            "ar": "بنية الجداول والعلاقات في PostgreSQL."
          }
        },
        {
          "title": "SQLBolt: Interactive Relational Table Lessons",
          "url": "https://sqlbolt.com/",
          "type": "article",
          "source": "SQLBolt",
          "category": "Interactive SQL",
          "language": "en",
          "description": {
            "en": "Guided hands-on relational schema and query drills.",
            "ar": "دروس تفاعلية لتعلم قواعد البيانات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DB-FUND-E-001",
        "DB-REL-E-002",
        "DB-REL-M-004",
        "EXP-REL-101",
        "EXP-REL-102",
        "EXP-REL-103",
        "EXP-REL-104",
        "EXP-REL-105"
      ],
      "sections": [
        {
          "id": "sec-db-theory",
          "type": "theory",
          "title": {
            "en": "Tables, Keys, Referential Integrity & M:N Junctions",
            "ar": "الجداول والمفاتيح والعلاقات والجدول الوسيط"
          },
          "isRequired": true,
          "content": {
            "en": "A Relational Database structures data into normalized tables (relations) of typed columns and rows. Primary Keys uniquely identify every row (`UNIQUE` + `NOT NULL`). Foreign Keys reference another table's key, preventing orphaned pointers. Many-to-Many (`Students` <-> `Courses`) decomposes cleanly into a third junction table (`Enrollments(student_id, course_id)`).\n\n### Entities, Keys, Cardinality & Integrity Rules\n- **1:N (One-to-Many):** Foreign Key sits on the 'Many' table (`orders.customer_id -> customers.id`).\n- **M:N (Many-to-Many):** Modeled strictly via a clean Junction table (`enrollments(student_id, course_id)` with composite PK/FKs).\n- Database-level `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, and `CHECK` guard bad data across all callers uniformly.",
            "ar": "تنظم قواعد البيانات العلائقية المعلومات في جداول مترابطة. يُعرّف المفتاح الأساسي كل صف بشكل فريد غير فارغ، بينما يربط المفتاح الأجنبي الجداول ويمنع السجلات اليتيمة. وتُحل علاقات متعدد لمتعدد M:N بإنشاء جدول وسيط ثالث.\n\n### الكيانات، المفاتيح، والربط المرجعي\n- **واحد-لمتعدد (1:N):** يوضع المفتاح الأجنبي بجدول المتعدد (`orders.customer_id`).\n- **متعدد-لمتعدد (M:N):** يحتاج جدولاً وسيطاً يحتوي مفتاحين أجنبيين (`enrollments`).\n- القيود (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `NOT NULL`) تحمي البيانات داخل قاعدة البيانات نفسها."
          },
          "questions": [
            {
              "id": "q-db-pk",
              "question": {
                "en": "Why should a Foreign Key reference another table's Primary/Unique Key rather than storing unvalidated strings?",
                "ar": "لماذا يربط المفتاح الأجنبي بمفتاح أساسي في جدول آخر بدلاً من تكرار نصوص غير متحقق منها؟"
              },
              "options": [
                {
                  "id": "ui",
                  "text": {
                    "en": "SQL converts integers to UI buttons automatically",
                    "ar": "يحول الأرقام لأزرار"
                  }
                },
                {
                  "id": "nocpu",
                  "text": {
                    "en": "Bypasses disk storage",
                    "ar": "يتجاوز القرص"
                  }
                },
                {
                  "id": "int",
                  "text": {
                    "en": "Referential Integrity enforces that no child row can point to a non-existent parent row",
                    "ar": "يضمن تكامل المراجع (Referential Integrity) استحالة الإشارة لسجل أب غير موجود ويمنع تضارب البيانات"
                  }
                }
              ],
              "correctAnswerId": "int",
              "explanation": {
                "en": "Foreign key constraints enforce structural consistency at the database engine level.",
                "ar": "فرض قيود المفاتيح الأجنبية يحمي قاعدة البيانات من السجلات المعلقة والتعارضات."
              }
            }
          ]
        },
        {
          "id": "sec-db-mechanics",
          "type": "theory",
          "title": {
            "en": "Referential Integrity, Cascade Actions & Schema Mapping",
            "ar": "التكامل المرجعي وسياسات الحذف والعلاقات 1:N و M:N"
          },
          "isRequired": true,
          "content": {
            "en": "Relational modeling enforces data truth directly inside the database engine rather than trusting scattered application code:\n\n1. Primary vs Foreign Key: A Primary Key uniquely identifies every row (non-null, unique), while a Foreign Key guarantees referenced parent IDs genuinely exist.\n2. Cardinalities to Tables: `1:N` adds the parent's `id` column onto the `N`-side table; `M:N` (such as Students <-> Courses or Units <-> Modules!) ALWAYS introduces a **Junction / Placement Table** storing pairs of foreign keys (`module_unit_placements`).\n3. ON DELETE Constraints: `RESTRICT/NO ACTION` blocks orphaned deletions safely, `CASCADE` deletes child rows automatically, and `SET NULL` detaches history cleanly.",
            "ar": "النمذجة العلائقية تحمي صحة البيانات داخل محرك قاعدة البيانات نفسه:\n\n1. المفتاح الأساسي Primary Key يميز كل صف بفرادة، والمفتاح الأجنبي Foreign Key يمنع الروابط اليتيمة.\n2. تمثيل العلاقات: علاقة `1:N` توضع كمفتاح أجنبي في جدول الطرف المتعدد؛ أما علاقة `M:N` (مثل ترابط الوحدات والمسارات) فتتطلب دائماً **جدول ربط وسيط (Junction Table)**.\n3. قواعد الحذف المرجعية: `RESTRICT` يمنع الحذف العشوائي، بينما `CASCADE` يحذف التوابع تبعياً."
          },
          "questions": [
            {
              "id": "q-db-mn-junction",
              "question": {
                "en": "How does LearnCS cleanly model a Many-to-Many (`M:N`) relationship where one Reusable Learning Unit appears inside multiple Learning Paths?",
                "ar": "كيف نمثل علاقة متعدد إلى متعدد (`M:N`) في قاعدة البيانات مثل ظهور الوحدة التعليمية في أكثر من مسار؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Storing comma-separated IDs inside one text column without constraints",
                    "ar": "بحفظ الأرقام مفصولة بفواصل في نص"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "By creating a dedicated Junction Table (`module_unit_placements`) holding `module_id` and `unit_id` foreign keys",
                    "ar": "عبر إنشاء جدول ربط وسيط (Junction Table) يجمع المفتاحين الأجنبيين معاً دون تكرار بيانات الوحدة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "By duplicating the entire unit row inside every module",
                    "ar": "بتكرار كل نصوص الوحدة داخل كل مسار"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "A normalized junction table preserves canonical unit identity while supporting arbitrary multi-path placements cleanly.",
                "ar": "جدول الربط الوسيط يحفظ الوحدة المعيارية مرة واحدة ويتيح ربطها بعدة مسارات عبر مفاتيح أجنبية منضبطة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-db-rel-er-diagrams",
      "displayOrder": 2,
      "title": {
        "en": "ER Modeling, Attributes & Cardinality Ratios",
        "ar": "مخططات الكيانات والعلاقات ER وأنواع الارتباط"
      },
      "description": {
        "en": "Focused session covering ER Modeling, Attributes & Cardinality Ratios inside The Relational Model, Keys & ER Modeling.",
        "ar": "جلسة مركزة تغطي مخططات الكيانات والعلاقات ER وأنواع الارتباط ضمن وحدة النموذج العلائقي والمفاتيح وتصميم الكيانات."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Model 1:N via foreign keys and M:N via dedicated Junction Tables."
        ],
        "ar": [
          "تمثيل علاقات 1:N و M:N بجداول وسيطة سليمة."
        ]
      },
      "assessmentQuestionIds": [
        "DB-ER-E-001",
        "DB-REL-M-003",
        "EXP-JNS-101"
      ],
      "sections": [
        {
          "id": "sec-db-code",
          "type": "code",
          "title": {
            "en": "Relational DDL Schema with M:N Junction",
            "ar": "تعريف جدول وعلاقة M:N بلغة SQL DDL"
          },
          "isRequired": true,
          "content": {
            "en": "### Inspecting Relational DDL & Testing Live Queries\n- Examine how `ON DELETE RESTRICT` stops orphan deletions while `CHECK (xp >= 0)` stops negative corruption.\n- Try running live SQL `SELECT * FROM enrollments;` in the **Interactive SQL Playground** above or inspect seeded tables!",
            "ar": "### تتبع تعريف الجداول وتجربة الاستعلام الحي\n- لاحظ كيف تمنع قيود `FOREIGN KEY` و `CHECK` البيانات اليتيمة والخاطئة على مستوى المحرك.\n- جرب استعراض صفوف الجداول التجريبية مباشرة في المحرر!"
          },
          "codeLanguage": "sql",
          "codeExplanation": {
            "en": "Composite Primary Key `(student_id, course_id)` prevents duplicate enrollments while Foreign Keys preserve integrity.",
            "ar": "المفتاح المركب يمنع تسجيل الطالب في نفس الكورس مرتين، و ON DELETE CASCADE ينظف السجلات تلقائياً."
          },
          "expectedOutput": "Creates 3 integrity-enforced relational tables",
          "questions": [
            {
              "id": "q-db-fk-enforce",
              "question": {
                "en": "When creating a PostgreSQL `FOREIGN KEY (user_id) REFERENCES users(id)`, what happens if an app attempts inserting an enrollment for non-existent `user_id`?",
                "ar": "عند فرض قيد `FOREIGN KEY (user_id) REFERENCES users(id)` في PostgreSQL، ماذا يحدث عند محاولة إدراج سجل لـ `user_id` غير موجود؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "PostgreSQL rejects the insert immediately, preserving referential integrity",
                    "ar": "ترفض قاعدة البيانات الإدراج فوراً حفاظاً على التكامل المرجعي (Referential Integrity)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "It auto-creates a fake blank user row",
                    "ar": "تنشئ مستخدماً وهمياً تلقائياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It drops the parent table",
                    "ar": "تحذف الجدول الأب"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Foreign keys guarantee parent existence structurally across all writers and transactions.",
                "ar": "المفتاح الأجنبي يضمن عدم وجود سجلات تابعة لمستخدم غير موجود."
              }
            }
          ]
        },
        {
          "id": "sec-db-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Comma-Separated ID Lists & Missing `ON DELETE` Policy",
            "ar": "أخطاء شائعة: تخزين القوائم كنص مفصول بفواصل داخل عمود واحد"
          },
          "isRequired": true,
          "content": {
            "en": "Storing tags or IDs as `\"1,4,9\"` in one VARCHAR column breaks First Normal Form (1NF), kills foreign keys, and blocks B-Tree indexing! Split relations into clean child/junction rows cleanly.\n\n### Anti-Patterns to Reject Immediately\n- Never pack comma-separated IDs (`\"1,4,9\"`) inside one column (breaks FKs, indexing, and 1NF cleanly).\n- Always define explicit `ON DELETE` rules matching business lifecycle.",
            "ar": "وضع عدة معرّفات كنص `\"1,4,9\"` في عمود واحد يكسر التطبيع الأول 1NF ويمنع الفهارس والمفاتيح الأجنبية.\n\n### أنماط خاطئة يجب رفضها\n- لا تخزن قائمة معرفات نصية مفصولة بفواصل داخل عمود واحد؛ أنشئ جدول ربط نظامياً.\n- حدد سياسة الحذف `ON DELETE` بوضوح لتتوافق مع قواعد العمل."
          },
          "questions": [
            {
              "id": "q-db-csv-bad",
              "question": {
                "en": "Why is storing comma-separated foreign keys like `'path1,path3,path8'` in a single column considered an anti-pattern?",
                "ar": "لماذا يُعد تخزين قائمة معرّفات مفصولة بفواصل مثل `'path1,path3'` داخل عمود نصي واحد ممارسةً سيئة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Database engines cannot enforce foreign key constraints or fast indexed joins on substrings inside CSV fields",
                    "ar": "لأن محرك القاعدة يعجز عن فرض القيود المرجعية أو تنفيذ ربط Joins مفهرس على أجزاء نصية متداخلة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Text columns hold max 2 bytes",
                    "ar": "لأن الأعمدة النصية حدها بايتان"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "SQL forbids commas inside strings",
                    "ar": "لأن SQL يمنع الفواصل"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Atomic columns + junction rows give full referential safety and sub-millisecond indexed joins.",
                "ar": "تقسيم القيم إلى صفوف علائقية يتيح الفهرسة السريعة وسلامة العلاقات."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-db-rel-schema-mapping",
      "displayOrder": 3,
      "title": {
        "en": "Mapping ER to Tables & M:N Junction Schemas",
        "ar": "تحويل مخططات ER إلى جداول وجداول الوساطة M:N"
      },
      "description": {
        "en": "Focused session covering Mapping ER to Tables & M:N Junction Schemas inside The Relational Model, Keys & ER Modeling.",
        "ar": "جلسة مركزة تغطي تحويل مخططات ER إلى جداول وجداول الوساطة M:N ضمن وحدة النموذج العلائقي والمفاتيح وتصميم الكيانات."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Mapping ER to Tables & M:N Junction Schemas."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات تحويل مخططات ER إلى جداول وجداول الوساطة M:N."
        ]
      },
      "assessmentQuestionIds": [
        "DB-REL-H-005",
        "DB-REL-E-006"
      ],
      "sections": [
        {
          "id": "sec-db-relational-foundations-summary",
          "type": "summary",
          "title": {
            "en": "The Relational Model, Keys & ER Modeling: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: النموذج العلائقي والمفاتيح وتصميم الكيانات"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Enforce entity integrity using unique NOT NULL Primary Keys.\n- Model 1:N via foreign keys and M:N via dedicated Junction Tables.\n\n### Modeling Drill\nSketch exact tables, PKs, and FKs for an e-learning schema of `Instructors`, `Courses`, and `Tags` (`1:N` + `M:N`).",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- فهم خصائص المفتاح الأساسي والأجنبي وتكامل المراجع.\n- تمثيل علاقات 1:N و M:N بجداول وسيطة سليمة.\n\n### تمرين نمذجة\nصمّم جداول ومفاتيح قاعدة بيانات لـ `Instructors` و `Courses` و `Tags` مع تحديد علاقات 1:N و M:N."
          }
        },
        {
          "id": "sec-sess-db-rel-schema-mapping-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Mapping ER to Tables & M:N Junction Schemas",
            "ar": "ملخص وتثبيت: تحويل مخططات ER إلى جداول وجداول الوساطة M:N"
          },
          "content": {
            "en": "Core Focus - Mapping ER to Tables & M:N Junction Schemas:\n\nTables/tuples, PRIMARY KEY invariants, FOREIGN KEY constraints, and 1:1 / 1:N / M:N relationships.\n\nAs you master this session (Mapping ER to Tables & M:N Junction Schemas), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - تحويل مخططات ER إلى جداول وجداول الوساطة M:N:\n\nالعلاقات والصفوف والمفاتيح الأساسية والأجنبية وتمثيل علاقات M:N.\n\nلإتقان هذه الجلسة (تحويل مخططات ER إلى جداول وجداول الوساطة M:N) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DB-1NF-E-001",
    "DB-SQL-E-001",
    "DB-ACID-M-001"
  ]
})
    ]
  }),
  "concept-sql": defineConcept({
    id: "concept-sql",
    title: {"en":"Structured Query Language (SQL)","ar":"لغة الاستعلامات البنيوية (SQL)"},
    description: {"en":"SELECT/WHERE filtering, GROUP BY/HAVING aggregates, JOIN types, subqueries, and set ops.","ar":"الاستعلام والتصفية والتجميع، وجميع أنواع الربط JOIN، والاستعلامات الفرعية."},
    units: [
defineUnit({
  "id": "unit-sql-fundamentals",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "SQL Querying, Filtering & Grouping Mastery",
    "ar": "أساسيات SQL: التصفية والتجميع"
  },
  "description": {
    "en": "Logical execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY) and IS NULL handling.",
    "ar": "ترتيب التنفيذ المنطقي لاستعلامات SQL، معالجة NULL، والتفريق بين WHERE و HAVING."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 50,
  "tags": [
    "sql",
    "queries",
    "databases"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-db-relational-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Filter rows accurately including `IS NULL` / `IS NOT NULL` three-valued logic.",
      "Combine `WHERE` row filters with `GROUP BY` and `HAVING` group filters."
    ],
    "ar": [
      "استخدام شروط WHERE ومعالجة قيم NULL بدقة.",
      "إجراء التجميع بـ GROUP BY وتصفية المجموعات عبر HAVING."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "sql-query-visualizer"
  ],
  "externalReferences": [
    {
      "title": "PostgreSQL Docs: SELECT Syntax & Clauses",
      "url": "https://www.postgresql.org/docs/current/sql-select.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "SQL",
      "language": "en",
      "description": {
        "en": "Full SELECT pipeline, grouping, HAVING, and sorting semantics.",
        "ar": "المرجع الرسمي لأوامر SQL SELECT."
      }
    },
    {
      "title": "roadmap.sh: SQL Learning Roadmap",
      "url": "https://roadmap.sh/sql",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Databases",
      "language": "en",
      "description": {
        "en": "Visual guide from basic SELECT queries to analytics.",
        "ar": "خارطة طريق تعلم SQL خطوة بخطوة."
      }
    },
    {
      "title": "SQLBolt: Filtering, Grouping & Aggregations",
      "url": "https://sqlbolt.com/",
      "type": "article",
      "source": "SQLBolt",
      "category": "Interactive SQL",
      "language": "en",
      "description": {
        "en": "Interactive exercises on WHERE, ORDER BY, COUNT, and HAVING.",
        "ar": "تمارين عملية على SELECT و WHERE و التجميع."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-sql-eval-order",
      "displayOrder": 1,
      "title": {
        "en": "SQL Logical Query Evaluation Order",
        "ar": "ترتيب التنفيذ المنطقي لاستعلامات SQL"
      },
      "description": {
        "en": "Focused session covering SQL Logical Query Evaluation Order inside SQL Querying, Filtering & Grouping Mastery.",
        "ar": "جلسة مركزة تغطي ترتيب التنفيذ المنطقي لاستعلامات SQL ضمن وحدة أساسيات SQL: التصفية والتجميع."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Filter rows accurately including `IS NULL` / `IS NOT NULL` three-valued logic."
        ],
        "ar": [
          "استخدام شروط WHERE ومعالجة قيم NULL بدقة."
        ]
      },
      "externalReferences": [
        {
          "title": "PostgreSQL Docs: SELECT Syntax & Clauses",
          "url": "https://www.postgresql.org/docs/current/sql-select.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "SQL",
          "language": "en",
          "description": {
            "en": "Full SELECT pipeline, grouping, HAVING, and sorting semantics.",
            "ar": "المرجع الرسمي لأوامر SQL SELECT."
          }
        },
        {
          "title": "roadmap.sh: SQL Learning Roadmap",
          "url": "https://roadmap.sh/sql",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Databases",
          "language": "en",
          "description": {
            "en": "Visual guide from basic SELECT queries to analytics.",
            "ar": "خارطة طريق تعلم SQL خطوة بخطوة."
          }
        },
        {
          "title": "SQLBolt: Filtering, Grouping & Aggregations",
          "url": "https://sqlbolt.com/",
          "type": "article",
          "source": "SQLBolt",
          "category": "Interactive SQL",
          "language": "en",
          "description": {
            "en": "Interactive exercises on WHERE, ORDER BY, COUNT, and HAVING.",
            "ar": "تمارين عملية على SELECT و WHERE و التجميع."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DB-SQL-E-001",
        "DB-SQL-E-002",
        "DB-SQL-E-006",
        "EXP-SQL-101",
        "EXP-SQL-105"
      ],
      "sections": [
        {
          "id": "sec-sql-theory",
          "type": "theory",
          "title": {
            "en": "SQL Logical Evaluation Order & Three-Valued Logic",
            "ar": "الترتيب المنطقي للتنفيذ ومنطق القيم الثلاث"
          },
          "isRequired": true,
          "content": {
            "en": "Although SQL starts with `SELECT`, the engine evaluates clauses logically in order: `FROM` -> `WHERE` (row filter) -> `GROUP BY` -> `HAVING` (group filter) -> `SELECT` -> `ORDER BY`.\n\nWatch NULL pitfalls: `col = NULL` is ALWAYS `UNKNOWN` (falsey); always write `col IS NULL`!\n\n### SQL Logical Evaluation Order & Three-Valued Logic\nSQL writes `SELECT` first, yet the engine evaluates logically in order:\n`1. FROM` -> `2. WHERE` (raw row filter) -> `3. GROUP BY` -> `4. HAVING` (group filter) -> `5. SELECT` -> `6. ORDER BY` -> `7. LIMIT`.\n- That explains why column aliases from `SELECT` cannot filter inside `WHERE`, and why aggregates like `COUNT(*) > 3` belong in `HAVING`.",
            "ar": "رغم كتابة `SELECT` في السطر الأول، يعالج محرك قواعد البيانات الاستعلام بالترتيب: `FROM` -> `WHERE` (تصفية الصفوف) -> `GROUP BY` -> `HAVING` (تصفية المجموعات) -> `SELECT` -> `ORDER BY`.\n\nوتذكر أن مقارنة `= NULL` لا ترجع صواباً؛ نستخدم `IS NULL`.\n\n### الترتيب المنطقي لتنفيذ SQL والمنطق ثلاثي القيم\nنكتب `SELECT` أولاً، لكن المحرك ينفذ الاستعلام بالترتيب:\n`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`.\n- لذا لا تقبل `WHERE` دوال التجميع لأن التجميع يحدث بعدها؛ بل تذهب شروط المجموعات إلى `HAVING`."
          },
          "questions": [
            {
              "id": "q-sql-order",
              "question": {
                "en": "Why cannot a SQL `WHERE` clause filter on `COUNT(*) > 3`?",
                "ar": "لماذا لا يمكن استخدام `WHERE COUNT(*) > 3` في SQL؟"
              },
              "options": [
                {
                  "id": "sym",
                  "text": {
                    "en": "`COUNT(*)` only works in `ORDER BY`",
                    "ar": "تعمل في الترتيب فقط"
                  }
                },
                {
                  "id": "null",
                  "text": {
                    "en": "Because numbers exceed 32-bit int",
                    "ar": "لتجاوز سعة الأرقام"
                  }
                },
                {
                  "id": "g",
                  "text": {
                    "en": "`WHERE` executes on individual rows BEFORE `GROUP BY` builds aggregated counts; use `HAVING COUNT(*) > 3`",
                    "ar": "لأن `WHERE` تُصفّي الصفوف الفردية قبل حدوث التجميع `GROUP BY`؛ لذا نستخدم `HAVING`"
                  }
                }
              ],
              "correctAnswerId": "g",
              "explanation": {
                "en": "`WHERE` prunes input rows; `HAVING` prunes grouped buckets afterward.",
                "ar": "`WHERE` قبل التجميع و `HAVING` بعد التجميع."
              }
            }
          ]
        },
        {
          "id": "sec-sql-mechanics",
          "type": "theory",
          "title": {
            "en": "Logical Execution Order, Tri-Valued NULL Logic & Window Aggregates",
            "ar": "ترتيب التنفيذ المنطقي ومنطق NULL الثلاثي في SQL"
          },
          "isRequired": true,
          "content": {
            "en": "Even though you write `SELECT ... FROM ... WHERE ...`, SQL engines logically process clauses differently:\n\n1. Logical Order: `FROM / JOIN` -> `WHERE` (filters raw rows) -> `GROUP BY` -> `HAVING` (filters grouped buckets) -> `SELECT` (aliases evaluated here!) -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.\n2. `WHERE` vs `HAVING`: `WHERE` runs before grouping so aggregates (`COUNT`, `AVG`) belong ONLY in `HAVING`, NEVER `WHERE`!\n3. NULL Logic Trap: In SQL, `NULL = NULL` returns `UNKNOWN` (falsy), NEVER `TRUE`! Always write `IS NULL` / `IS NOT NULL` and remember `COUNT(*)` counts NULL rows while `COUNT(column)` skips NULL values.",
            "ar": "رغم كتابة `SELECT` في بداية الجملة، ينفذ محرك قواعد البيانات الاستعلام بترتيب منطقي مختلف:\n\n1. `FROM/JOIN` ثم `WHERE` (تصفية الصفوف) ثم `GROUP BY` ثم `HAVING` (تصفية المجموعات) ثم `SELECT` ثم `ORDER BY` ثم `LIMIT`.\n2. دوال التجميع مثل `COUNT` أو `SUM` توضع في `HAVING` وليس في `WHERE`.\n3. فخ القيمة الفارغة `NULL`: المقارنة `col = NULL` تعطي غير معروف (خطأ منطقياً)، ويجب دائماً استخدام `IS NULL` أو `IS NOT NULL`."
          },
          "questions": [
            {
              "id": "q-sql-exec-order",
              "question": {
                "en": "Why does `SELECT price * 1.1 AS total FROM items WHERE total > 100;` fail with an unknown column error in SQL?",
                "ar": "لماذا يفشل الاستعلام `SELECT price * 1.1 AS total FROM items WHERE total > 100;` برسالة أن العمود `total` غير معروف؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "`AS` only works with `ORDER BY`",
                    "ar": "كلمة AS محصورة في ORDER BY"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "`WHERE` evaluates logically BEFORE `SELECT`, so aliases defined in `SELECT` do not exist yet inside `WHERE`",
                    "ar": "لأن عبارة `WHERE` تُنفَّذ منطقياً قبل `SELECT`، وبالتالي الاسم المستعار `total` لم يُنشأ بعد أثناء التصفية"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "SQL forbids floating point multiplication",
                    "ar": "SQL يمنع الضرب العشري"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Aliases from `SELECT` become visible in `ORDER BY`, NOT earlier clauses like `WHERE` or `GROUP BY`.",
                "ar": "تتوفر الأسماء المستعارة من SELECT في مرحلة الترتيب ORDER BY لاحقاً، وليس في مرحلة التصفية المبكرة WHERE."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-sql-filter-null",
      "displayOrder": 2,
      "title": {
        "en": "WHERE Predicates, Three-Valued NULL & Safety",
        "ar": "تصفية البيانات ومنطق NULL ثلاثي القيم والحماية"
      },
      "description": {
        "en": "Focused session covering WHERE Predicates, Three-Valued NULL & Safety inside SQL Querying, Filtering & Grouping Mastery.",
        "ar": "جلسة مركزة تغطي تصفية البيانات ومنطق NULL ثلاثي القيم والحماية ضمن وحدة أساسيات SQL: التصفية والتجميع."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Combine `WHERE` row filters with `GROUP BY` and `HAVING` group filters."
        ],
        "ar": [
          "إجراء التجميع بـ GROUP BY وتصفية المجموعات عبر HAVING."
        ]
      },
      "assessmentQuestionIds": [
        "DB-FILT-E-001",
        "DB-SQL-M-003",
        "DB-SQL-H-005",
        "EXP-SQL-102"
      ],
      "sections": [
        {
          "id": "sec-sql-code",
          "type": "code",
          "title": {
            "en": "Aggregation Query Example",
            "ar": "مثال عملي لاستعلام تجميعي"
          },
          "isRequired": true,
          "content": {
            "en": "### Execute Real SQL Live Against Seeded Tables\n- Click **Execute SQL** above on our in-browser SQL engine over `students`, `courses`, `enrollments`, and `orders`.\n- Test changing `WHERE xp >= 1000` or adding `ORDER BY xp DESC LIMIT 2;` and watch live table output!",
            "ar": "### تنفيذ استعلامات SQL مباشرة في المتصفح\n- اضغط **Execute SQL** للتجربة مباشرة على جداول `students` و `courses` و `enrollments` و `orders`.\n- عدّل الشروط وجرب `ORDER BY` و `LIMIT` وشاهد النتائج الحية فوراً."
          },
          "codeLanguage": "sql",
          "codeExplanation": {
            "en": "Filters active employees first (`IS NULL`), aggregates stats per department, and keeps departments with >= 5 members.",
            "ar": "تستبعد الموظفين المتقاعدين أولاً ثم تجمع حسب القسم وتحتفظ بالأقسام التي تضم 5 فأكثر."
          },
          "expectedOutput": "Ranked active departments with >= 5 employees",
          "questions": [
            {
              "id": "q-sql-where-having",
              "question": {
                "en": "To return ONLY categories whose average product price exceeds `$50` after grouping, which clause holds `AVG(price) > 50`?",
                "ar": "لعرض الأقسام التي يتجاوز متوسط سعر منتجاتها `50` بعد التجميع، في أي جملة نضع الشرط `AVG(price) > 50`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "HAVING (evaluates after GROUP BY aggregates are computed)",
                    "ar": "HAVING (تُنفَّذ بعد حساب المجموعات ودوال التجميع)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "FROM",
                    "ar": "FROM"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "WHERE",
                    "ar": "WHERE"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`WHERE` filters individual pre-grouping rows; `HAVING` filters grouped aggregates afterward.",
                "ar": "`WHERE` تصفّي الصفوف الفردية قبل التجميع بينما `HAVING` تصفّي نتائج `GROUP BY`."
              }
            }
          ]
        },
        {
          "id": "sec-sql-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive SQL Execution & Query Lab",
            "ar": "مختبر تنفيذ استعلامات SQL التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Interactive SQL Filter, Join & Sort Execution\nUse the SQL Visualizer and the interactive SQL Query Sandbox above to experiment directly with `SELECT`, `WHERE`, `ORDER BY`, `JOIN`, and aggregates.\n\n**Experiments to Run:**\n1. Filter rows dynamically (`WHERE xp >= 1000`) and inspect surviving output rows.\n2. Switch sort order and compare result count before/after grouping or limiting.",
            "ar": "### المعمل التفاعلي: تنفيذ استعلامات SQL وتصفيتها\nاستخدم المختبر لتجربة شروط `WHERE` والربط والترتيب ومشاهدة الصفوف الناتجة.\n\n**تجارب مقترحة:**\n1. جرب تصفية الصفوف بشرط رقمي وشاهد النتائج.\n2. قارن الترتيب والتجميع في الاستعلامات."
          },
          "interactiveModuleId": "sql-query-visualizer"
        }
      ]
    },
    {
      "id": "sess-sql-aggregations",
      "displayOrder": 3,
      "title": {
        "en": "Aggregates, GROUP BY Rules & HAVING vs WHERE",
        "ar": "الدوال التجميعية وتصنيف GROUP BY والفرق بين HAVING وWHERE"
      },
      "description": {
        "en": "Focused session covering Aggregates, GROUP BY Rules & HAVING vs WHERE inside SQL Querying, Filtering & Grouping Mastery.",
        "ar": "جلسة مركزة تغطي الدوال التجميعية وتصنيف GROUP BY والفرق بين HAVING وWHERE ضمن وحدة أساسيات SQL: التصفية والتجميع."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Aggregates, GROUP BY Rules & HAVING vs WHERE."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات الدوال التجميعية وتصنيف GROUP BY والفرق بين HAVING وWHERE."
        ]
      },
      "assessmentQuestionIds": [
        "DB-SQL-M-004",
        "DB-GRP-M-001",
        "EXP-SQL-103",
        "EXP-SQL-104"
      ],
      "sections": [
        {
          "id": "sec-sql-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Checking `= NULL` Instead of `IS NULL` & Unbounded `SELECT *`",
            "ar": "أخطاء شائعة: مقارنة = NULL واستخدام SELECT * بلا حدود"
          },
          "isRequired": true,
          "content": {
            "en": "Remember `WHERE deleted_at = NULL` silently matches ZERO rows! Always use `IS NULL`. And in production APIs, avoid `SELECT *` without explicit column projection and `LIMIT`/pagination.\n\n### NULL & Aggregation Bugs\n- `= NULL` and `!= NULL` BOTH return `UNKNOWN` (empty result!); strictly use `IS NULL` / `IS NOT NULL`.\n- Avoid `SELECT *` in production queries; select explicit columns cleanly.",
            "ar": "عبارة `= NULL` لا تُرجع أي صف أبداً! استخدم دائماً `IS NULL` وحدد الأعمدة المطلوبة مع `LIMIT` في التطبيقات الإنتاجية.\n\n### أخطاء NULL ودوال التجميع\n- المقارنة `col = NULL` تُرجع دائماً نتيجة مجهولة؛ استخدم `IS NULL` أو `IS NOT NULL`.\n- تجنب `SELECT *` في الاستعلامات الإنتاجية لحماية الأداء وتمرير الأعمدة اللازمة فقط."
          },
          "questions": [
            {
              "id": "q-sql-is-null",
              "question": {
                "en": "How must you filter PostgreSQL rows where `completed_at` has not been set yet?",
                "ar": "كيف تصفي صفوف PostgreSQL التي لم يُعيّن لها تاريخ `completed_at` بعد (قيمته NULL)؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "WHERE completed_at IS NULL",
                    "ar": "WHERE completed_at IS NULL"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "WHERE completed_at != 0",
                    "ar": "WHERE completed_at != 0"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "WHERE completed_at = NULL",
                    "ar": "WHERE completed_at = NULL"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`IS NULL` explicitly tests null state in three-valued SQL logic.",
                "ar": "المعامل المخصص لفحص الغياب في SQL هو `IS NULL` حصراً."
              }
            }
          ]
        },
        {
          "id": "sec-sql-fundamentals-summary",
          "type": "summary",
          "title": {
            "en": "SQL Querying, Filtering & Grouping Mastery: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: أساسيات SQL: التصفية والتجميع"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Filter rows accurately including `IS NULL` / `IS NOT NULL` three-valued logic.\n- Combine `WHERE` row filters with `GROUP BY` and `HAVING` group filters.\n\n### Live SQL Sandbox Challenge\nWrite a live query sorting all students in `students` by `xp DESC` showing strictly `name, track, xp` for learners above `1100` XP!",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- استخدام شروط WHERE ومعالجة قيم NULL بدقة.\n- إجراء التجميع بـ GROUP BY وتصفية المجموعات عبر HAVING.\n\n### تحدي SQL الحي\nاكتب استعلاماً في المحرر يعرض أسماء ومسارات ونقاط الطلاب ذوي `xp >= 1100` مرتبين تنازلياً."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DB-SET-E-001",
    "DB-JOIN-M-003"
  ]
}),
defineUnit({
  "id": "unit-sql-joins-aggregations",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "SQL Joins, Subqueries & Set Operations",
    "ar": "ربط الجداول JOIN والاستعلامات الفرعية والمجموعات"
  },
  "description": {
    "en": "INNER vs LEFT vs RIGHT vs FULL OUTER JOIN, UNION vs UNION ALL, and correlated EXISTS queries.",
    "ar": "المقارنة بين INNER و LEFT JOIN، واستخدام UNION ALL و EXISTS بفعالية."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "sql",
    "joins",
    "databases"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-sql-fundamentals"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Select INNER vs LEFT vs FULL JOIN accurately including NULL unmatched-row handling.",
      "Choose `UNION ALL` over `UNION` when deduplication isn't needed."
    ],
    "ar": [
      "فهم الفرق الدقيق بين INNER JOIN و LEFT JOIN وكيفية تعبئة القيم المفقودة بـ NULL.",
      "استخدام الاستعلامات الفرعية و UNION ALL بكفاءة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "sql-query-visualizer"
  ],
  "externalReferences": [
    {
      "title": "PostgreSQL Docs: WITH Queries (CTEs) & Joins",
      "url": "https://www.postgresql.org/docs/current/queries-with.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "SQL",
      "language": "en",
      "description": {
        "en": "Common Table Expressions and safe join aggregation patterns.",
        "ar": "توثيق CTE وطرق ربط الجداول الآمنة."
      }
    },
    {
      "title": "PostgreSQL Docs: Joins Between Tables",
      "url": "https://www.postgresql.org/docs/current/tutorial-join.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "SQL Joins",
      "language": "en",
      "description": {
        "en": "INNER, LEFT, OUTER, and self-join examples clearly illustrated.",
        "ar": "شرح عملي لأنواع الربط بين الجداول."
      }
    },
    {
      "title": "SQLBolt: Multi-Table Joins & Aggregates",
      "url": "https://sqlbolt.com/",
      "type": "article",
      "source": "SQLBolt",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Interactive join drills preventing unmatched drops and duplication.",
        "ar": "تمارين ربط الجداول المتعددة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-jns-join-types",
      "displayOrder": 1,
      "title": {
        "en": "INNER, LEFT/RIGHT/FULL OUTER & Self Joins",
        "ar": "أنواع الربط INNER وOUTER والربط الذاتي"
      },
      "description": {
        "en": "Focused session covering INNER, LEFT/RIGHT/FULL OUTER & Self Joins inside SQL Joins, Subqueries & Set Operations.",
        "ar": "جلسة مركزة تغطي أنواع الربط INNER وOUTER والربط الذاتي ضمن وحدة ربط الجداول JOIN والاستعلامات الفرعية والمجموعات."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Select INNER vs LEFT vs FULL JOIN accurately including NULL unmatched-row handling."
        ],
        "ar": [
          "فهم الفرق الدقيق بين INNER JOIN و LEFT JOIN وكيفية تعبئة القيم المفقودة بـ NULL."
        ]
      },
      "externalReferences": [
        {
          "title": "PostgreSQL Docs: WITH Queries (CTEs) & Joins",
          "url": "https://www.postgresql.org/docs/current/queries-with.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "SQL",
          "language": "en",
          "description": {
            "en": "Common Table Expressions and safe join aggregation patterns.",
            "ar": "توثيق CTE وطرق ربط الجداول الآمنة."
          }
        },
        {
          "title": "PostgreSQL Docs: Joins Between Tables",
          "url": "https://www.postgresql.org/docs/current/tutorial-join.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "SQL Joins",
          "language": "en",
          "description": {
            "en": "INNER, LEFT, OUTER, and self-join examples clearly illustrated.",
            "ar": "شرح عملي لأنواع الربط بين الجداول."
          }
        },
        {
          "title": "SQLBolt: Multi-Table Joins & Aggregates",
          "url": "https://sqlbolt.com/",
          "type": "article",
          "source": "SQLBolt",
          "category": "Practice",
          "language": "en",
          "description": {
            "en": "Interactive join drills preventing unmatched drops and duplication.",
            "ar": "تمارين ربط الجداول المتعددة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DB-JOIN-M-003",
        "DB-JNS-E-002",
        "DB-JNS-M-003",
        "DB-JNS-E-006",
        "EXP-JNS-102",
        "EXP-JNS-104",
        "EXP-JNS-105"
      ],
      "sections": [
        {
          "id": "sec-join-theory",
          "type": "theory",
          "title": {
            "en": "Relational Joins & Preserving Unmatched Rows",
            "ar": "أنواع الربط وحفظ الصفوف غير المتطابقة"
          },
          "isRequired": true,
          "content": {
            "en": "• `INNER JOIN`: Returns only rows with matches on BOTH sides.\n• `LEFT JOIN`: Preserves ALL rows from the left table; unmatched right columns become `NULL`. Caution: filtering `WHERE right_tbl.col = 'X'` turns a `LEFT JOIN` back into an `INNER JOIN`: place right-table filters inside the `ON` condition!\n• `UNION ALL` stacks results fast without `UNION`'s deduplicating sort.\n\n### Join Semantics, CTE Pipelines & Preventing Fan-Out\n- `INNER JOIN` emits matching rows on both sides; `LEFT JOIN` preserves ALL left rows padding unmatched right columns with `NULL`.\n- Multi-step CTEs (`WITH totals AS (...)`) decompose multi-table reports cleanly and prevent row fan-out bugs when combining independent `1:N` child tables.",
            "ar": "• `INNER JOIN`: يُرجع الصفوف المتطابقة في الجدولين فقط.\n• `LEFT JOIN`: يحفظ جميع صفوف الجدول الأيسر ويضع NULL في أعمدة الأيمن عند عدم التطابق. (انتبه: وضع شرط على الجدول الأيمن داخل WHERE يلغي صفوف NULL، لذا ضعه في ON).\n• `UNION ALL` أسرع من `UNION` لأنه يتجنب فحص التكرار.\n\n### أنواع الربط، استخدام CTEs، ومنع تضاعف الصفوف\n- يُخرج `INNER JOIN` الصفوف المتطابقة فقط، بينما يحفظ `LEFT JOIN` جميع صفوف اليسار مع `NULL` لغير المطابق.\n- تقسيم الاستعلام بمراحل `WITH (...)` يوضح المنطق ويمنع مضاعفة الأرقام عند ربط جدولين تابعين معاً."
          },
          "questions": [
            {
              "id": "q-join-anti",
              "question": {
                "en": "How do you find `customers` who have NEVER placed any record in `orders`?",
                "ar": "كيف تجد العملاء `customers` الذين لم يسجلوا أي طلب في جدول `orders` إطلاقاً؟"
              },
              "options": [
                {
                  "id": "lj",
                  "text": {
                    "en": "LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL (or NOT EXISTS)",
                    "ar": "LEFT JOIN ثم فحص `WHERE o.id IS NULL` (أو استخدام `NOT EXISTS`)"
                  }
                },
                {
                  "id": "ij",
                  "text": {
                    "en": "INNER JOIN orders o WHERE o.id IS NULL",
                    "ar": "INNER JOIN"
                  }
                },
                {
                  "id": "ua",
                  "text": {
                    "en": "UNION ALL between customers and orders",
                    "ar": "UNION ALL"
                  }
                }
              ],
              "correctAnswerId": "lj",
              "explanation": {
                "en": "Left joining keeps customers without orders paired with NULL right columns, which `WHERE o.id IS NULL` selects cleanly.",
                "ar": "يحفظ LEFT JOIN العملاء بلا طلبات مع قيم NULL للطلب، ثم ننتقي تلك الحالات بـ IS NULL."
              }
            }
          ]
        },
        {
          "id": "sec-join-mechanics",
          "type": "theory",
          "title": {
            "en": "LEFT vs INNER Join Semantics, CTEs (`WITH`) & Preventing Row Multiplication",
            "ar": "الربط الداخلي والخارجي وCTEs وحماية المجاميع من التضاعف"
          },
          "isRequired": true,
          "content": {
            "en": "Joining multiple tables lets queries reassemble normalized schemas seamlessly:\n\n1. `INNER JOIN` returns rows matching on both tables; `LEFT JOIN` keeps every left row cleanly even when zero right matches exist (filling missing columns with `NULL`).\n2. `LEFT JOIN` + Right-Table Filter Trap: Putting `WHERE right.status = 'active'` after a `LEFT JOIN` discards unmatched NULL rows, silently turning your `LEFT JOIN` into an `INNER JOIN`! Put optional right filters inside `ON ... AND right.status = 'active'` instead.\n3. Subqueries & CTEs (`WITH active_users AS (...)`): Break multi-stage analytical pipelines cleanly into readable named intermediate steps.\n\n### Join Semantics, CTE Pipelines & Preventing Fan-Out\n- `INNER JOIN` emits matching rows on both sides; `LEFT JOIN` preserves ALL left rows padding unmatched right columns with `NULL`.\n- Multi-step CTEs (`WITH totals AS (...)`) decompose multi-table reports cleanly and prevent row fan-out bugs when combining independent `1:N` child tables.",
            "ar": "تسمح عمليات الربط بجمع البيانات الموزعة عبر الجداول المطبّعة:\n\n1. `INNER JOIN` يبقي المطابقات من الجانبين فقط، بينما `LEFT JOIN` يحتفظ بكل صفوف اليسار حتى لو لم يجد تطابقاً يميناً (بقيمة NULL).\n2. فخ تصفية الطرف الأيمن في `LEFT JOIN`: وضع شرط على الجدول الأيمن داخل `WHERE` يطرد الصفوف الفارغة ويحوّل الربط لـ `INNER JOIN`! ضعه داخل جملة `ON`.\n3. عبارات `WITH` (CTEs) تجعل الاستعلامات التحليلية الطويلة واضحة ومقسمة لمراحل.\n\n### أنواع الربط، استخدام CTEs، ومنع تضاعف الصفوف\n- يُخرج `INNER JOIN` الصفوف المتطابقة فقط، بينما يحفظ `LEFT JOIN` جميع صفوف اليسار مع `NULL` لغير المطابق.\n- تقسيم الاستعلام بمراحل `WITH (...)` يوضح المنطق ويمنع مضاعفة الأرقام عند ربط جدولين تابعين معاً."
          },
          "questions": [
            {
              "id": "q-join-where-trap",
              "question": {
                "en": "You `LEFT JOIN users u ON u.id = p.user_id` (or `users u LEFT JOIN progress p`), then filter `WHERE p.score >= 80`. Why do zero-attempt users vanish from results?",
                "ar": "عند تنفيذ `users u LEFT JOIN progress p ON u.id = p.user_id` ثم إضافة `WHERE p.score >= 80`، لماذا يختفي المستخدمون الذين ليس لديهم أي سجلات؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Users table lacks primary keys",
                    "ar": "جدول users بدون مفتاح"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Unmatched users have `p.score = NULL`, which fails `>= 80` in `WHERE`; move `AND p.score >= 80` inside `ON` to preserve all users",
                    "ar": "لأن المستخدمين بلا سجلات قيمتهم `NULL` فتفشل في `WHERE p.score >= 80`؛ ويجب نقل الشرط لداخل `ON` للحفاظ عليهم"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "LEFT JOIN always drops missing rows",
                    "ar": "LEFT JOIN يحذف كل الغائبين دائماً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Join-time conditions in `ON` match children selectively BEFORE padding unmatched left rows with NULLs.",
                "ar": "الشروط داخل `ON` تطبق أثناء التطابق مع الإبقاء على كامل الطرف الأيسر في النتيجة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-jns-subqueries-ctes",
      "displayOrder": 2,
      "title": {
        "en": "Subqueries, EXISTS vs IN & Readable CTEs",
        "ar": "الاستعلامات الفرعية ومعامل EXISTS وتعبيرات CTE"
      },
      "description": {
        "en": "Focused session covering Subqueries, EXISTS vs IN & Readable CTEs inside SQL Joins, Subqueries & Set Operations.",
        "ar": "جلسة مركزة تغطي الاستعلامات الفرعية ومعامل EXISTS وتعبيرات CTE ضمن وحدة ربط الجداول JOIN والاستعلامات الفرعية والمجموعات."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose `UNION ALL` over `UNION` when deduplication isn't needed."
        ],
        "ar": [
          "استخدام الاستعلامات الفرعية و UNION ALL بكفاءة."
        ]
      },
      "assessmentQuestionIds": [
        "DB-SUB-M-001",
        "DB-JNS-H-005",
        "EXP-JNS-103"
      ],
      "sections": [
        {
          "id": "sec-join-code",
          "type": "code",
          "title": {
            "en": "Code Walkthrough: Aggregated Path Completion Report via LEFT JOIN & CTE",
            "ar": "تطبيق عملي: تقرير تقدم المتعلمين باستخدام CTE وLEFT JOIN"
          },
          "isRequired": true,
          "content": {
            "en": "### Reading CTE + Aggregation Pipelines\n- Notice grouping inside a CTE (`user_completed_units`) BEFORE joining to user profiles prevents multiple `SUM`/`COUNT` fan-outs.\n- Explore row matching visually inside the **SQL Query Lab** below!",
            "ar": "### قراءة استعلامات CTE والتجميع الآمن\n- التجميع المسبق داخل CTE قبل الربط يحمي القيم الإجمالية من التكرار الكاذب.\n- جرّب تتبع شروط الربط داخل **معمل SQL التفاعلي** بالأسفل."
          },
          "codeLanguage": "sql",
          "codeExplanation": {
            "en": "Aggregating completions inside a CTE BEFORE left-joining `users` prevents row explosion across multi-table joins and uses `COALESCE(..., 0)` so newcomers display clean zeros instead of NULL.",
            "ar": "تجميع الإنجازات أولاً داخل CTE ثم ربطه بـ `LEFT JOIN` مع `users` واستخدام `COALESCE` يعرض `0` للمبتدئين دون تضخيم الصفوف."
          },
          "expectedOutput": "alice@example.com | 14 completed_units  /  newbie@example.com | 0 completed_units",
          "questions": [
            {
              "id": "q-join-coalesce",
              "question": {
                "en": "In the SQL query above, what does `COALESCE(uc.units_done, 0)` ensure for users with zero matching rows in `user_completions`?",
                "ar": "في الاستعلام أعلاه، ما دور الدالة `COALESCE(uc.units_done, 0)` للمستخدمين بدون صفوف مطابقة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Replaces the NULL result from the LEFT JOIN cleanly with integer `0`",
                    "ar": "تستبدل القيمة `NULL` الناتجة عن LEFT JOIN بالرقم الصحيح `0`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Filters out those users completely",
                    "ar": "تحذف أولئك المستخدمين من النتيجة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Updates database rows permanently",
                    "ar": "تعدل الجدول في القاعدة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "`COALESCE(a, b)` returns the first non-null value safely.",
                "ar": "تعيد `COALESCE` أول قيمة ليست NULL بأمان."
              }
            }
          ]
        },
        {
          "id": "sec-join-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive INNER vs LEFT JOIN Execution Lab",
            "ar": "محاكي مقارنة INNER و LEFT JOIN التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Interactive SQL Filter, Join & Sort Execution\nUse the SQL Visualizer and the interactive SQL Query Sandbox above to experiment directly with `SELECT`, `WHERE`, `ORDER BY`, `JOIN`, and aggregates.\n\n**Experiments to Run:**\n1. Filter rows dynamically (`WHERE xp >= 1000`) and inspect surviving output rows.\n2. Switch sort order and compare result count before/after grouping or limiting.",
            "ar": "### المعمل التفاعلي: تنفيذ استعلامات SQL وتصفيتها\nاستخدم المختبر لتجربة شروط `WHERE` والربط والترتيب ومشاهدة الصفوف الناتجة.\n\n**تجارب مقترحة:**\n1. جرب تصفية الصفوف بشرط رقمي وشاهد النتائج.\n2. قارن الترتيب والتجميع في الاستعلامات."
          },
          "interactiveModuleId": "sql-query-visualizer"
        }
      ]
    },
    {
      "id": "sess-jns-windows-setops",
      "displayOrder": 3,
      "title": {
        "en": "Window Functions OVER(...) & UNION Operations",
        "ar": "دوال النوافذ OVER وعمليات المجموعات UNION"
      },
      "description": {
        "en": "Focused session covering Window Functions OVER(...) & UNION Operations inside SQL Joins, Subqueries & Set Operations.",
        "ar": "جلسة مركزة تغطي دوال النوافذ OVER وعمليات المجموعات UNION ضمن وحدة ربط الجداول JOIN والاستعلامات الفرعية والمجموعات."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Window Functions OVER(...) & UNION Operations."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات دوال النوافذ OVER وعمليات المجموعات UNION."
        ]
      },
      "assessmentQuestionIds": [
        "DB-JNS-M-004",
        "DB-SET-E-001"
      ],
      "sections": [
        {
          "id": "sec-join-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Accidental Cartesian Cross Joins & Double-Counted SUMs",
            "ar": "أخطاء شائعة: نسيان شرط ON وتضاعف قيم SUM عند تعدد الربط"
          },
          "isRequired": true,
          "content": {
            "en": "Forgetting an `ON` condition joins every row with every other row (`N * M` Cartesian explosion!). Likewise, joining two independent 1:N child tables in one flat query multiplies row counts, inflating `SUM()` values silently unless aggregated separately in CTEs first.\n\n### Silent Left-to-Inner Conversion Trap\n- Placing right-table filters (`WHERE r.status = 'Active'`) outside a `LEFT JOIN` drops all `NULL` unmatched rows, silently acting like an `INNER JOIN`! Put optional match filters inside `ON` instead.\n- Omitting `ON` clauses causes `O(N * M)` Cartesian cross joins.",
            "ar": "نسيان شرط الربط ينتج جداءً ديكارتياً `N * M`! كما أن ربط جدولين فرعيين معاً يضاعف قيم `SUM()` إذا لم نجمع كل فرع في CTE مستقل أولاً.\n\n### فخ تحويل LEFT JOIN إلى INNER صامتاً\n- وضع شرط للجدول الأيمن في `WHERE` يستبعد الصفوف غير المتطابقة (`NULL`)؛ يجب وضع شروط التطابق الاختياري في `ON`.\n- نسيان جملة `ON` ينتج ضرباً ديكارتياً كارثياً."
          },
          "questions": [
            {
              "id": "q-join-cartesian",
              "question": {
                "en": "If table A has 1,000 rows and table B has 5,000 rows and a query runs `SELECT * FROM A CROSS JOIN B;` without filters, how many rows return?",
                "ar": "إذا حوى الجدول A ألف صف والجدول B خمسة آلاف صف وتم عمل CROSS JOIN دون شرط، كم صفاً ينتج؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "6,000 rows",
                    "ar": "6,000 صف"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "1,000 rows",
                    "ar": "1,000 صف"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "5,000,000 rows (Cartesian product `1000 * 5000`)",
                    "ar": "5,000,000 صف (الجداء الديكارتي `1000 * 5000`)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Cartesian joins pair every row in A against every row in B.",
                "ar": "يربط CROSS JOIN كل صف من الجدول الأول بكل صف من الثاني."
              }
            }
          ]
        },
        {
          "id": "sec-sql-joins-aggregations-summary",
          "type": "summary",
          "title": {
            "en": "SQL Joins, Subqueries & Set Operations: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: ربط الجداول JOIN والاستعلامات الفرعية والمجموعات"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Select INNER vs LEFT vs FULL JOIN accurately including NULL unmatched-row handling.\n- Choose `UNION ALL` over `UNION` when deduplication isn't needed.\n\n### Applied Exercise\nIdentify why `SELECT c.title, COUNT(e.id) FROM courses c LEFT JOIN enrollments e ... GROUP BY c.id` correctly outputs `0` for empty courses whereas `COUNT(*)` would return `1`!",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- فهم الفرق الدقيق بين INNER JOIN و LEFT JOIN وكيفية تعبئة القيم المفقودة بـ NULL.\n- استخدام الاستعلامات الفرعية و UNION ALL بكفاءة.\n\n### تمرين تطبيقي\nوضّح لماذا يعيد `COUNT(e.id)` القيمة `0` للمقررات الفارغة مع `LEFT JOIN` بينما يعيد `COUNT(*)` القيمة `1` خطأً."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DB-GRP-M-001",
    "DB-SQL-E-001",
    "EXP-JNS-101"
  ]
})
    ]
  }),
  "concept-db-design": defineConcept({
    id: "concept-db-design",
    title: {"en":"Database Design, Normalization & Indexing","ar":"تصميم قواعد البيانات والتسوية والفهارس"},
    description: {"en":"1NF, 2NF, 3NF, BCNF normalization stages alongside B-Tree / Hash indexes and query optimization.","ar":"مراحل تسوية البيانات 1NF حتى BCNF وهياكل الفهارس B-Tree وتحسين الاستعلامات."},
    units: [
defineUnit({
  "id": "unit-db-normalization-foundations",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Database Normalization (1NF-BCNF)",
    "ar": "تسوية قواعد البيانات (1NF-BCNF)"
  },
  "description": {
    "en": "Eliminating update/insert/delete anomalies through 1NF, 2NF, 3NF, and Boyce-Codd normal forms.",
    "ar": "منع شذوذ الإدراج والحذف والتعديل عبر مراحل التسوية المعيارية."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "databases",
    "normalization",
    "database-design"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-db-relational-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Spot and decompose repeating groups (1NF), partial key dependencies (2NF), and transitive dependencies (3NF).",
      "Distinguish BCNF strict superkey determinant requirements from 3NF."
    ],
    "ar": [
      "كشف وتفكيك القيم المركبة (1NF) والاعتماديات الجزئية (2NF) والمتعدية (3NF).",
      "معرفة شرط BCNF الإضافي للمفاتيح."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "sql-query-visualizer"
  ],
  "externalReferences": [
    {
      "title": "roadmap.sh: PostgreSQL Normalization & Modeling",
      "url": "https://roadmap.sh/postgresql-dba",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Database Design",
      "language": "en",
      "description": {
        "en": "Relational schema modeling, normalization, and integrity patterns.",
        "ar": "مبادئ تصميم الجداول والتطبيع في قواعد البيانات."
      }
    },
    {
      "title": "PostgreSQL Docs: Schema Constraints & Integrity",
      "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Design",
      "language": "en",
      "description": {
        "en": "Enforcing normalized data integrity cleanly via constraints.",
        "ar": "حماية سلامة البيانات المطبعة بالقيود."
      }
    },
    {
      "title": "SQLBolt: Relational Modeling Foundations",
      "url": "https://sqlbolt.com/",
      "type": "article",
      "source": "SQLBolt",
      "category": "Databases",
      "language": "en",
      "description": {
        "en": "Practical schema normalization and multi-table design.",
        "ar": "ممارسات تصميم المخططات العلائقية."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-nrm-anomalies-fds",
      "displayOrder": 1,
      "title": {
        "en": "Data Anomalies & Functional Dependencies",
        "ar": "تشوهات التعديل والإدراج والاعتمادية الوظيفية"
      },
      "description": {
        "en": "Focused session covering Data Anomalies & Functional Dependencies inside Database Normalization (1NF-BCNF).",
        "ar": "جلسة مركزة تغطي تشوهات التعديل والإدراج والاعتمادية الوظيفية ضمن وحدة تسوية قواعد البيانات (1NF-BCNF)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Spot and decompose repeating groups (1NF), partial key dependencies (2NF), and transitive dependencies (3NF)."
        ],
        "ar": [
          "كشف وتفكيك القيم المركبة (1NF) والاعتماديات الجزئية (2NF) والمتعدية (3NF)."
        ]
      },
      "externalReferences": [
        {
          "title": "roadmap.sh: PostgreSQL Normalization & Modeling",
          "url": "https://roadmap.sh/postgresql-dba",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Database Design",
          "language": "en",
          "description": {
            "en": "Relational schema modeling, normalization, and integrity patterns.",
            "ar": "مبادئ تصميم الجداول والتطبيع في قواعد البيانات."
          }
        },
        {
          "title": "PostgreSQL Docs: Schema Constraints & Integrity",
          "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Design",
          "language": "en",
          "description": {
            "en": "Enforcing normalized data integrity cleanly via constraints.",
            "ar": "حماية سلامة البيانات المطبعة بالقيود."
          }
        },
        {
          "title": "SQLBolt: Relational Modeling Foundations",
          "url": "https://sqlbolt.com/",
          "type": "article",
          "source": "SQLBolt",
          "category": "Databases",
          "language": "en",
          "description": {
            "en": "Practical schema normalization and multi-table design.",
            "ar": "ممارسات تصميم المخططات العلائقية."
          }
        }
      ],
      "assessmentQuestionIds": [
        "EXP-NRM-105"
      ],
      "sections": [
        {
          "id": "sec-norm-theory",
          "type": "theory",
          "title": {
            "en": "1NF, 2NF, 3NF & BCNF: The Key, The Whole Key, Nothing But The Key",
            "ar": "مراحل التسوية: المفتاح، كامل المفتاح، ولا شيء غير المفتاح"
          },
          "isRequired": true,
          "content": {
            "en": "Remember Codd's famous summary:\n• 1NF: Every cell holds one atomic value.\n• 2NF: No non-key column depends on only PART of a composite key ('the whole key').\n• 3NF: No non-key column depends on ANOTHER non-key column ('nothing but the key', eliminating transitive `PK -> A -> B`).\n• BCNF: Every determinant X in any dependency `X -> Y` must be a Superkey.\n\n### 1NF, 2NF, 3NF & Strategic Snapshot Denormalization\n- **1NF:** Every cell stores one atomic value (no comma lists).\n- **2NF:** Every non-key column depends on the WHOLE Primary Key (fixes composite keys).\n- **3NF:** Non-key attributes depend ONLY on the key (`Key, whole key, nothing but the key`)  -  removes transitive anomalies (`dept_name` depending on `dept_id`).\n- Strategic denormalization (like `order_item.unit_price_paid`) safely preserves immutable history.",
            "ar": "• 1NF: كل خانة تحوي قيمة واحدة غير قابلة للتقسيم.\n• 2NF: كل الأعمدة تعتمد على كامل المفتاح المركب لا على جزء منه.\n• 3NF: كل عمود غير مفتاحي يعتمد على المفتاح الأساسي مباشرة فقط (بلا اعتماد متعدٍ عبر عمود آخر).\n• BCNF: كل عمود محدد X في تبعية X -> Y يجب أن يكون Superkey.\n\n### أشكال التطبيع 1NF-3NF ومتى نستثنيها للتاريخ\n- **1NF:** قيم ذرية مفردة بالخلايا دون قوائم مدمجة.\n- **2NF:** الاعتماد على كامل المفتاح الأساسي المركب لا على جزء منه.\n- **3NF:** ألا يعتمد عمود غير مفتاحي على عمود غير مفتاحي آخر.\n- النسخ المقصود لأسعار الشراء القديمة داخل الفاتورة يحمي السجل التاريخي من تغير السعر المستقبلي."
          },
          "questions": [
            {
              "id": "q-norm-3nf",
              "question": {
                "en": "In table `Orders(order_id PK, customer_id, customer_city)`, why is `customer_city` violating 3NF?",
                "ar": "في جدول `Orders(order_id PK, customer_id, customer_city)`، لماذا يخالف وجود `customer_city` هنا قاعدة 3NF؟"
              },
              "options": [
                {
                  "id": "tr",
                  "text": {
                    "en": "Transitive dependency: `order_id -> customer_id -> customer_city` creates duplicate storage and update anomalies",
                    "ar": "اعتماد متعدٍ (Transitive): المدينة تتبع العميل لا الطلب مباشرة، مما يسبب تكراراً وشذوذ تعديل"
                  }
                },
                {
                  "id": "1nf",
                  "text": {
                    "en": "Cities cannot be stored as strings",
                    "ar": "المدن لا تخزن كنصوص"
                  }
                },
                {
                  "id": "pk",
                  "text": {
                    "en": "Because order_id is an integer",
                    "ar": "لأن المفتاح رقم"
                  }
                }
              ],
              "correctAnswerId": "tr",
              "explanation": {
                "en": "If a customer moves, you'd have to update 100 order rows instead of 1 row in `Customers(customer_id, city)`.",
                "ar": "عند انتقال العميل لمدينة أخرى ستضطر لتعديل مئات الصفوف بدلاً من صف واحد في جدول العملاء."
              }
            }
          ]
        },
        {
          "id": "sec-norm-mechanics",
          "type": "theory",
          "title": {
            "en": "1NF, 2NF, 3NF, BCNF & Strategic Denormalization Tradeoffs",
            "ar": "مستويات التطبيع من 1NF إلى BCNF ومتى نلجأ لفك التطبيع؟"
          },
          "isRequired": true,
          "content": {
            "en": "Normalization prevents Insert, Update, and Delete anomalies cleanly:\n\n1. 1NF: Every cell holds one atomic value; no repeating array columns or CSV lists.\n2. 2NF: In tables with composite Primary Keys `(A, B)`, every non-key attribute depends on the ENTIRE key `(A, B)`, never partially on `A` alone.\n3. 3NF / BCNF: Zero Transitive Dependencies (`PK -> DeptId -> DeptName` -> move `DeptName` to `departments` table!).\n4. Strategic Denormalization: Once analytical read dashboards require billions of live aggregates (`user_total_xp` counters or reporting snapshots), intentional redundant caches trade write sync cost for fast reads.\n\n### 1NF, 2NF, 3NF & Strategic Snapshot Denormalization\n- **1NF:** Every cell stores one atomic value (no comma lists).\n- **2NF:** Every non-key column depends on the WHOLE Primary Key (fixes composite keys).\n- **3NF:** Non-key attributes depend ONLY on the key (`Key, whole key, nothing but the key`)  -  removes transitive anomalies (`dept_name` depending on `dept_id`).\n- Strategic denormalization (like `order_item.unit_price_paid`) safely preserves immutable history.",
            "ar": "يحمي التطبيع قاعدة البيانات من شذوذ الإدراج والتعديل والحذف:\n\n1. التطبيع الأول (1NF): قيم ذرية مفردة بدون قوائم مدمجة.\n2. التطبيع الثاني (2NF): في المفتاح المركب، كل عمود يعتمد على كامل المفتاح لا على نصفه فقط.\n3. التطبيع الثالث (3NF): إزالة التبعية المتعدية (`مفتاح -> رقم قسم -> اسم قسم`، لذا يُفصل جدول الأقسام).\n4. فك التطبيع المدروس: قد نخزّن مجموع النقاط XP أو لقطات تاريخية عمداً لتسريع القراءة الضخمة مع الانتباه لتحديثها برمجياً.\n\n### أشكال التطبيع 1NF-3NF ومتى نستثنيها للتاريخ\n- **1NF:** قيم ذرية مفردة بالخلايا دون قوائم مدمجة.\n- **2NF:** الاعتماد على كامل المفتاح الأساسي المركب لا على جزء منه.\n- **3NF:** ألا يعتمد عمود غير مفتاحي على عمود غير مفتاحي آخر.\n- النسخ المقصود لأسعار الشراء القديمة داخل الفاتورة يحمي السجل التاريخي من تغير السعر المستقبلي."
          },
          "questions": [
            {
              "id": "q-norm-3nf-violation",
              "question": {
                "en": "An `enrollments(id, user_id, course_id, course_title, course_instructor)` table duplicates `course_title` and `course_instructor` inside every enrollment row. Which normal form fixes this by extracting a `courses` table?",
                "ar": "جدول التسجيلات يكرر اسم المساق واسم المدرب داخل كل صف تسجيل (تبعية متعدية عبر `course_id`). أي مستوى تطبيع يعالج هذا التشوه بفصل جدول `courses`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "File compression",
                    "ar": "ضغط الملفات"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Third Normal Form (3NF) removing non-key transitive dependencies",
                    "ar": "التطبيع الثالث 3NF لإزالة التبعيات المتعدية غير المفتاحية"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Zero Normal Form",
                    "ar": "التطبيع الصفري"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Storing attributes derived from another non-key foreign column (`course_id -> course_title`) violates 3NF and causes update anomalies.",
                "ar": "اعتماد عمود على عمود آخر غير مفتاحي يكسر 3NF، وفصله يمنع تعارض التعديلات عند تغيير اسم المساق."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-nrm-1nf-2nf-3nf",
      "displayOrder": 2,
      "title": {
        "en": "1NF Atomicity, 2NF Full Key & 3NF Transitive Free",
        "ar": "الصيغ المعيارية الأولى 1NF والثانية 2NF والثالثة 3NF"
      },
      "description": {
        "en": "Focused session covering 1NF Atomicity, 2NF Full Key & 3NF Transitive Free inside Database Normalization (1NF-BCNF).",
        "ar": "جلسة مركزة تغطي الصيغ المعيارية الأولى 1NF والثانية 2NF والثالثة 3NF ضمن وحدة تسوية قواعد البيانات (1NF-BCNF)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Distinguish BCNF strict superkey determinant requirements from 3NF."
        ],
        "ar": [
          "معرفة شرط BCNF الإضافي للمفاتيح."
        ]
      },
      "assessmentQuestionIds": [
        "DB-1NF-E-001",
        "DB-2NF-M-001",
        "DB-NORM-H-001",
        "DB-NRM-E-002",
        "DB-NRM-M-003",
        "DB-NRM-M-004",
        "EXP-NRM-101",
        "EXP-NRM-102",
        "EXP-NRM-103"
      ],
      "sections": [
        {
          "id": "sec-unit-db-normalization-foundations-viz",
          "type": "interactive",
          "isRequired": true,
          "interactiveModuleId": "sql-query-visualizer",
          "title": {
            "en": "Interactive Lab: Database Normalization (1NF-BCNF)",
            "ar": "المختبر التفاعلي: تسوية قواعد البيانات (1NF-BCNF)"
          },
          "content": {
            "en": "Explore Database Normalization (1NF-BCNF) visually using live inputs, step-by-step traces, and state transitions inside the interactive simulator.",
            "ar": "جرّب مفاهيم تسوية قواعد البيانات (1NF-BCNF) تفاعليا خطوة بخطوة مع تغيير المدخلات ومراقبة التحولات مباشرة في المحاكي."
          }
        },
        {
          "id": "sec-norm-code",
          "type": "code",
          "title": {
            "en": "SQL Refactoring: Eliminating 3NF Update Anomalies",
            "ar": "إعادة هيكلة SQL: إزالة التبعية المتعدية وتحقيق 3NF"
          },
          "isRequired": true,
          "content": {
            "en": "### Refactoring Update Anomalies in SQL\n- Splitting `EmployeeDept` cleanly removes duplicate department strings so renaming `Engineering` modifies 1 row instead of 5,000 rows.\n- Verify table joins across normalized `students`, `courses`, and `enrollments` inside our interactive playground!",
            "ar": "### إعادة هيكلة الجداول لإزالة شذوذ التحديث\n- فصل جدول الأقسام عن الموظفين يجعل تعديل اسم القسم في صف واحد بدل آلاف الصفوف.\n- راجع الجداول المطبعة في محرر SQL التفاعلي."
          },
          "codeLanguage": "sql",
          "codeExplanation": {
            "en": "Storing unit metadata once in `reusable_units` lets admins rename a shared unit in ONE single row without inconsistent duplicates across 9 paths!",
            "ar": "حفظ بيانات الوحدة في جدول واحد يتيح تعديل اسمها أو محتواها من مكان واحد لتنعكس فوراً في كل المسارات المشتركة."
          },
          "expectedOutput": "2 normalized tables created | 0 transitive update anomalies",
          "questions": [
            {
              "id": "q-norm-update-benefit",
              "question": {
                "en": "In the normalized schema above, how many rows are updated when fixing a typo in a unit's `title_en` even if it appears in 4 paths?",
                "ar": "في المخطط المطبّع أعلاه، كم صفاً يحتاج التحديث لتصحيح خطأ إملائي في عنوان وحدة تظهر في 4 مسارات مختلفة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Every user progress row",
                    "ar": "كل سجلات المستخدمين"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "1 row in `reusable_units` cleanly",
                    "ar": "صف واحد فقط في جدول `reusable_units`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "4 rows + manual module sync",
                    "ar": "4 صفوف منفصلة مع مزامنة يدوية"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Single-source normalization ensures edits propagate everywhere automatically via foreign keys.",
                "ar": "التطبيع يمنح مصدراً واحداً للحقيقة دون الحاجة لتحديثات مكررة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-nrm-bcnf-denorm",
      "displayOrder": 3,
      "title": {
        "en": "BCNF Precision & Controlled Denormalization",
        "ar": "صيغة بويس-كود BCNF ومتى نلجأ لإلغاء التطبيع"
      },
      "description": {
        "en": "Focused session covering BCNF Precision & Controlled Denormalization inside Database Normalization (1NF-BCNF).",
        "ar": "جلسة مركزة تغطي صيغة بويس-كود BCNF ومتى نلجأ لإلغاء التطبيع ضمن وحدة تسوية قواعد البيانات (1NF-BCNF)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of BCNF Precision & Controlled Denormalization."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات صيغة بويس-كود BCNF ومتى نلجأ لإلغاء التطبيع."
        ]
      },
      "assessmentQuestionIds": [
        "DB-NRM-H-005",
        "DB-NRM-E-006",
        "DB-BCNF-H-001",
        "EXP-NRM-104"
      ],
      "sections": [
        {
          "id": "sec-norm-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Over-Normalizing Tiny Value Objects vs Keeping Historical Snapshots",
            "ar": "أخطاء شائعة: الإفراط في تفتيت الجداول ونسيان تجميد فواتير الماضي"
          },
          "isRequired": true,
          "content": {
            "en": "Beware: An invoice/order table MUST store `price_at_purchase` directly as a historical snapshot! If an order row ONLY joined `products.current_price`, raising a product price next year would rewrite historical receipts!\n\n### Over-Normalizing vs Under-Normalizing\n- Never leave mutable foreign entities duplicated as stale text.\n- Conversely, avoid splitting atomic address lines into 6 tiny lookup tables unless reporting strictly needs it.",
            "ar": "تنبيه مهم: سجل الفاتورة أو الاشتراك التاريخي يجب أن يحفظ السعر وقت الدفع (`price_at_purchase`) ولا يعتمد على سعر المنتج الحالي وإلا تغيرت فواتير الماضي عند رفع الأسعار!\n\n### التوازن في التصميم\n- لا تكرر نصوص كيانات متغيرة عبر آلاف الصفوف.\n- ولا تبالغ بتفتيت القيم البسيطة لـ 6 جداول دون حاجة تحليلات حقيقية."
          },
          "questions": [
            {
              "id": "q-norm-snapshot",
              "question": {
                "en": "Why should an `orders` receipt table store a copy of `unit_price_paid` at checkout instead of reading `products.current_price` via JOIN forever?",
                "ar": "لماذا يحتفظ جدول الطلبات/الفواتير بنسخة من `unit_price_paid` وقت الشراء بدلاً من الاكتفاء بقراءة `products.current_price` عبر JOIN؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Because future product price changes must NOT retroactively alter past customer receipts",
                    "ar": "حتى لا تتغير قيمة الفواتير التاريخية بأثر رجعي عندما تتغير أسعار المنتجات مستقبلاً"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Because SQL cannot join integer price columns",
                    "ar": "لأن SQL لا يربط أرقام الأسعار"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To break 1NF intentionally",
                    "ar": "لكسر التطبيع الأول عمداً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Temporal business snapshots aren't redundant anomalies: `price_paid` represents an immutable event fact.",
                "ar": "سعر الدفع الفعلي لحظة الشراء حقيقة تاريخية مستقلة عن السعر التجاري اللاحق."
              }
            }
          ]
        },
        {
          "id": "sec-norm-summary",
          "type": "summary",
          "title": {
            "en": "When to Normalize vs Denormalize",
            "ar": "متى نطبّق التسوية الكاملة ومتى ندمج؟"
          },
          "isRequired": true,
          "content": {
            "en": "Default OLTP schemas to 3NF/BCNF to prevent corrupt writes; selectively denormalize read-heavy analytics views or caches intentionally.\n\n### Schema Refactor Drill\nNormalize `OrderSheet(order_id, customer_email, customer_city, item_id, item_name, qty)` into clean 3NF tables.",
            "ar": "صمّم جداول المعاملات وفق 3NF لحماية الكتابة، ولا تلجأ لفك التسوية إلا في تقارير القراءة الضخمة عن قصد.\n\n### تمرين تطبيع جدول\nقسّم الجدول المدمج `OrderSheet` إلى جداول مترابطة مطابقة للشكل النظامي الثالث 3NF."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DB-ER-E-001"
  ]
}),
defineUnit({
  "id": "unit-db-indexing-foundations",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "B-Tree Indexes, Hash Indexes & Query Optimization",
    "ar": "الفهارس B-Tree وتحسين استعلامات SQL"
  },
  "description": {
    "en": "Balanced B+Tree index lookups O(log N) vs O(N) seq scans, Hash index limitations, and SARGable predicates.",
    "ar": "فهارس B-Tree، فهارس التجزئة، واستراتيجيات تسريع الاستعلامات SARGable."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 50,
  "tags": [
    "databases",
    "indexing",
    "b-trees",
    "performance"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-db-normalization-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-trees-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Explain how shallow disk-paged B+Trees accelerate point and range lookups to O(log N).",
      "Write SARGable WHERE filters so the query planner doesn't fall back to full table scans."
    ],
    "ar": [
      "فهم عمل B+Tree على أقراص التخزين لتقليص البحث من مسح شامل إلى O(log N).",
      "كتابة شروط بحث متوافقة مع الفهارس (SARGable)."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "sql-query-visualizer"
  ],
  "externalReferences": [
    {
      "title": "PostgreSQL Docs: Index Types & Partial Indexes",
      "url": "https://www.postgresql.org/docs/current/indexes.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Performance",
      "language": "en",
      "description": {
        "en": "B-Tree, GIN, Hash, Partial Unique Indexes, and EXPLAIN ANALYZE.",
        "ar": "مرجع الفهارس وتحسين أداء الاستعلامات."
      }
    },
    {
      "title": "PostgreSQL Docs: Performance Tips & EXPLAIN",
      "url": "https://www.postgresql.org/docs/current/performance-tips.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Performance",
      "language": "en",
      "description": {
        "en": "Reading EXPLAIN ANALYZE plans and avoiding sequential table scans.",
        "ar": "قراءة خطط الأداء EXPLAIN وتحسين الفهارس."
      }
    },
    {
      "title": "roadmap.sh: PostgreSQL Indexing Deep Dive",
      "url": "https://roadmap.sh/postgresql-dba",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "DBA",
      "language": "en",
      "description": {
        "en": "B-Tree vs Hash vs GIN indexing tradeoffs.",
        "ar": "مقارنة أنواع الفهارس واختيار الأنسب."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-idx-btree-pages",
      "displayOrder": 1,
      "title": {
        "en": "B+Tree Index Pages, Fanout & Clustered Storage",
        "ar": "صفحات فهارس B+Tree والفهارس العنقودية"
      },
      "description": {
        "en": "Focused session covering B+Tree Index Pages, Fanout & Clustered Storage inside B-Tree Indexes, Hash Indexes & Query Optimization.",
        "ar": "جلسة مركزة تغطي صفحات فهارس B+Tree والفهارس العنقودية ضمن وحدة الفهارس B-Tree وتحسين استعلامات SQL."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain how shallow disk-paged B+Trees accelerate point and range lookups to O(log N)."
        ],
        "ar": [
          "فهم عمل B+Tree على أقراص التخزين لتقليص البحث من مسح شامل إلى O(log N)."
        ]
      },
      "externalReferences": [
        {
          "title": "PostgreSQL Docs: Index Types & Partial Indexes",
          "url": "https://www.postgresql.org/docs/current/indexes.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Performance",
          "language": "en",
          "description": {
            "en": "B-Tree, GIN, Hash, Partial Unique Indexes, and EXPLAIN ANALYZE.",
            "ar": "مرجع الفهارس وتحسين أداء الاستعلامات."
          }
        },
        {
          "title": "PostgreSQL Docs: Performance Tips & EXPLAIN",
          "url": "https://www.postgresql.org/docs/current/performance-tips.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Performance",
          "language": "en",
          "description": {
            "en": "Reading EXPLAIN ANALYZE plans and avoiding sequential table scans.",
            "ar": "قراءة خطط الأداء EXPLAIN وتحسين الفهارس."
          }
        },
        {
          "title": "roadmap.sh: PostgreSQL Indexing Deep Dive",
          "url": "https://roadmap.sh/postgresql-dba",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "DBA",
          "language": "en",
          "description": {
            "en": "B-Tree vs Hash vs GIN indexing tradeoffs.",
            "ar": "مقارنة أنواع الفهارس واختيار الأنسب."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DB-INDEX-M-002",
        "DB-HIDX-M-001",
        "DB-IDX-E-002",
        "EXP-IDX-101",
        "EXP-IDX-104",
        "EXP-IDX-105"
      ],
      "sections": [
        {
          "id": "sec-index-theory",
          "type": "theory",
          "title": {
            "en": "B+Tree Mechanics, Composite Indexes & SARGable Filters",
            "ar": "آلية B+Tree والفهارس المركبة وشروط SARGable"
          },
          "isRequired": true,
          "content": {
            "en": "Databases store sorted index pages in wide B+Trees (high branching factor ~100-500 children/node, so even 1 Billion rows need only 3-4 page hops!).\n\nPitfalls that disable indexes:\n• Wrapping indexed columns in functions (`YEAR(dt) = 2026` or `LOWER(email)`).\n• Leading wildcards (`LIKE '%gmail.com'`).\n• Remember: every index speeds SELECT reads while adding write-maintenance overhead on INSERT/UPDATE/DELETE!\n\n### B-Tree Leaf Pages, Composite Left-Prefix & SARGable Filters\n- A B-Tree keeps sorted pointers over multi-megabyte tables so lookups traverse ~3-4 page hops (`O(log n)`) instead of full sequential disk scans (`O(n)`).\n- **Leftmost Prefix Rule:** Composite index `(tenant_id, created_at)` speeds filters on `(tenant_id)` or `(tenant_id, created_at)` cleanly, NOT `(created_at)` alone!",
            "ar": "تُبنى فهارس SQL غالباً بهيكل B+Tree ذي تفرع واسع، فيصل لمليار صف في 3 إلى 4 قفزات فقط.\n\nأخطاء تعطل الفهرس:\n• وضع العمود داخل دالة مثل `YEAR(date)` (اجعله نطاقاً مفتوحاً SARGable).\n• بدء البحث بـ `%` مثل `LIKE '%text'`.\nتذكر أن كثرة الفهارس تبطئ INSERT و UPDATE.\n\n### فهارس B-Tree وقاعدة البادئة اليسرى و SARGable\n- تحافظ B-Tree على ترتيب المفاتيح لتقليص البحث بالملايين إلى بضع قفزات `O(log n)`.\n- **قاعدة اليسار:** الفهرس المركب `(tenant_id, created_at)` يفيد مع `tenant_id` أولاً ولا يخدم البحث بـ `created_at` وحده بكفاءة."
          },
          "questions": [
            {
              "id": "q-idx-tradeoff",
              "question": {
                "en": "Why don't database administrators create an index on EVERY column of a write-heavy table?",
                "ar": "لماذا لا نضيف فهرساً على كل عمود في جدول يشهد عمليات كتابة وتعديل كثيفة؟"
              },
              "options": [
                {
                  "id": "wr",
                  "text": {
                    "en": "Every INSERT/UPDATE/DELETE must update every affected B-Tree index too, inflating write latency & disk space",
                    "ar": "لأن كل عملية INSERT أو UPDATE أو DELETE يجب أن تحدث جميع الفهارس أيضاً مما يبطئ الكتابة ويستهلك مساحة"
                  }
                },
                {
                  "id": "lim",
                  "text": {
                    "en": "SQL strictly limits tables to 1 index",
                    "ar": "تمنع SQL أكثر من فهرس واحد"
                  }
                },
                {
                  "id": "err",
                  "text": {
                    "en": "Multiple indexes return wrong SELECT results",
                    "ar": "تُفسد نتائج SELECT"
                  }
                }
              ],
              "correctAnswerId": "wr",
              "explanation": {
                "en": "Indexes exchange extra disk storage and slightly slower writes for drastically faster read lookups.",
                "ar": "الفهرس مقايضة: يسرع القراءة كثيراً على حساب زيادة مساحة القرص وتكلفة تحديث الكتابة."
              }
            }
          ]
        },
        {
          "id": "sec-index-mechanics",
          "type": "theory",
          "title": {
            "en": "B-Tree Leaf Pages, Composite Index Ordering & Write Amplification",
            "ar": "بنية فهارس B-Tree وترتيب الفهرس المركب وتكلفة الكتابة"
          },
          "isRequired": true,
          "content": {
            "en": "An unindexed lookup scans `N` disk pages linearly (`Seq Scan`). Indexes restructure keys for logarithmic lookups (`Index Scan`):\n\n1. Balanced B+ Tree (`O(log_B N)`): Keeps sorted keys + page links across wide shallow fan-outs (`3 to 4` hops serve 100M rows!), supporting both `=`, `<`, `>`, `BETWEEN`, and prefix `LIKE 'abc%'` cleanly.\n2. Composite Index Left-Prefix Rule: An index on `(user_id, unit_id)` accelerates queries on `(user_id)` AND `(user_id, unit_id)`, NOT standalone `(unit_id)` alone!\n3. Filtered Partial Indexes (`WHERE status = 0`): PostgreSQL lets us enforce unique business rules selectively, such as guaranteeing at most ONE active pending subscription request per user while allowing unlimited historical approved/rejected rows!",
            "ar": "بدون فهرس يقرأ المحرك الجدول كاملاً من البداية للنهاية (`Seq Scan`). الفهارس تسرّع الوصول لوغاريتمياً:\n\n1. شجرة +B المتوازنة تدعم البحث بالمساواة والمجالات `BETWEEN` و`ORDER BY` في قفزات قليلة حتى لملايين الصفوف.\n2. قاعدة البادئة اليسرى للفهرس المركب `(user_id, unit_id)`: يخدم البحث عن `user_id` منفرداً أو مع `unit_id`، ولا يخدم البحث عن `unit_id` وحده!\n3. الفهرس الجزئي (Filtered Unique Index) مثل `WHERE status = 0` يفرض قيد عدم وجود أكثر من طلب اشتراك معلق واحد للمستخدم مع بقاء سجل التاريخ الكامل."
          },
          "questions": [
            {
              "id": "q-index-partial",
              "question": {
                "en": "How does LearnCS enforce at the PostgreSQL schema level that a user has at most ONE pending subscription request (`status = 0`) while keeping unlimited old approved/rejected requests?",
                "ar": "كيف يفرض PostgreSQL على مستوى المخطط ألا يملك المستخدم أكثر من طلب اشتراك معلق واحد (`status = 0`) مع إتاحة حفظ سجل لا محدود للطلبات السابقة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "A Filtered Partial Unique Index on `(user_id) WHERE status = 0`",
                    "ar": "فهرس فريد جزئي (Filtered Unique Index) على `(user_id) WHERE status = 0`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Disabling primary keys altogether",
                    "ar": "إلغاء المفتاح الأساسي"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Encrypting email strings",
                    "ar": "تشفير البريد الإلكتروني"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Partial unique indexes constrain only matching active subsets without blocking archived rows.",
                "ar": "الفهرس الفريد الجزئي يطبق الفرادة على الصفوف المعلقة فقط دون منع تكرار الطلبات التاريخية المكتملة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-idx-composite-sargable",
      "displayOrder": 2,
      "title": {
        "en": "Composite Leftmost Prefix & SARGable Queries",
        "ar": "الفهارس المركبة وقاعدة البادئة اليسرى والاستعلامات SARGable"
      },
      "description": {
        "en": "Focused session covering Composite Leftmost Prefix & SARGable Queries inside B-Tree Indexes, Hash Indexes & Query Optimization.",
        "ar": "جلسة مركزة تغطي الفهارس المركبة وقاعدة البادئة اليسرى والاستعلامات SARGable ضمن وحدة الفهارس B-Tree وتحسين استعلامات SQL."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Write SARGable WHERE filters so the query planner doesn't fall back to full table scans."
        ],
        "ar": [
          "كتابة شروط بحث متوافقة مع الفهارس (SARGable)."
        ]
      },
      "assessmentQuestionIds": [
        "DB-IDX-M-003",
        "DB-IDX-H-005",
        "EXP-IDX-102",
        "EXP-IDX-103"
      ],
      "sections": [
        {
          "id": "sec-unit-db-indexing-foundations-viz",
          "type": "interactive",
          "isRequired": true,
          "interactiveModuleId": "sql-query-visualizer",
          "title": {
            "en": "Interactive Lab: B-Tree Indexes, Hash Indexes & Query Optimization",
            "ar": "المختبر التفاعلي: الفهارس B-Tree وتحسين استعلامات SQL"
          },
          "content": {
            "en": "Explore B-Tree Indexes, Hash Indexes & Query Optimization visually using live inputs, step-by-step traces, and state transitions inside the interactive simulator.",
            "ar": "جرّب مفاهيم الفهارس B-Tree وتحسين استعلامات SQL تفاعليا خطوة بخطوة مع تغيير المدخلات ومراقبة التحولات مباشرة في المحاكي."
          }
        },
        {
          "id": "sec-index-code",
          "type": "code",
          "title": {
            "en": "SARGable Query Rewrite",
            "ar": "إعادة كتابة الاستعلام لاستغلال الفهرس"
          },
          "isRequired": true,
          "content": {
            "en": "### SARGable Range Rewrites\n- Wrapping indexed columns in functions (`WHERE YEAR(created_at) = 2026`) prevents index ordering! Rewrite cleanly into a range `created_at >= '2026-01-01' AND created_at < '2027-01-01'`.\n- Run interactive indexed filters inside our SQL playground!",
            "ar": "### صياغة شروط صديقة للفهرس (SARGable)\n- تغليف العمود بدالة مثل `YEAR(created_at)` يعطل الفهرس؛ استبدله بمقارنة نطاق مباشر (`>=` و `<`).\n- اختبر استعلامات التصفية في مختبر SQL أعلاه."
          },
          "codeLanguage": "sql",
          "codeExplanation": {
            "en": "Keeping `created_at` isolated on the left side enables immediate B-Tree range traversal.",
            "ar": "ترك العمود حراً دون دالة يمكّن المحرك من مسح الفهرس مباشرة."
          },
          "expectedOutput": "EXPLAIN ANALYZE switches from Seq Scan to Index Scan",
          "questions": [
            {
              "id": "q-index-leftmost",
              "question": {
                "en": "Suppose you create a composite index `CREATE INDEX ix_prog ON user_progress(user_id, created_at);`. Which query can NOT effectively use the B-Tree ordering of this index directly?",
                "ar": "أنشأنا فهرساً مركباً على `(user_id, created_at)`. أي استعلام لا يستطيع الاستفادة مباشرة من ترتيب هذا الفهرس وحده؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "WHERE created_at = '2026-01-01' (omitting leftmost leading column `user_id`)",
                    "ar": "WHERE created_at = '2026-01-01' (تجاهل العمود الأول القائد `user_id`)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "WHERE user_id = '...' AND created_at > '2026-01-01'",
                    "ar": "WHERE user_id = '...' AND created_at > '2026-01-01'"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "WHERE user_id = '...'",
                    "ar": "WHERE user_id = '...'"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Like looking up a phonebook ordered by `(LastName, FirstName)`, skipping `LastName` forces scanning all entries.",
                "ar": "البحث بالعمود الثاني وحده يشبه البحث بالاسم الأول في دليل هاتف مرتب باللقب أولاً."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-idx-explain-tradeoffs",
      "displayOrder": 3,
      "title": {
        "en": "EXPLAIN ANALYZE Plans & Write Amplification",
        "ar": "تحليل خطط التنفيذ EXPLAIN وموازنة تكلفة الكتابة"
      },
      "description": {
        "en": "Focused session covering EXPLAIN ANALYZE Plans & Write Amplification inside B-Tree Indexes, Hash Indexes & Query Optimization.",
        "ar": "جلسة مركزة تغطي تحليل خطط التنفيذ EXPLAIN وموازنة تكلفة الكتابة ضمن وحدة الفهارس B-Tree وتحسين استعلامات SQL."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of EXPLAIN ANALYZE Plans & Write Amplification."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات تحليل خطط التنفيذ EXPLAIN وموازنة تكلفة الكتابة."
        ]
      },
      "assessmentQuestionIds": [
        "DB-OPT-H-001",
        "DB-IDX-M-004",
        "DB-IDX-E-006"
      ],
      "sections": [
        {
          "id": "sec-index-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Indexing Every Column & Wrapping Indexed Columns in Functions",
            "ar": "أخطاء شائعة: الإكثار من الفهارس واستدعاء دوال على العمود داخل WHERE"
          },
          "isRequired": true,
          "content": {
            "en": "Every extra index slows down `INSERT / UPDATE / DELETE` because B-Trees must update cleanly per write! Also avoid `WHERE LOWER(email) = 'a@b.com'` on plain indexes (`email` index gets bypassed cleanly!) -> build an expression index `ON LOWER(email)` or normalize inputs before saving.\n\n### Write Amplification & Dead Index Traps\n- Every extra index slows `INSERT`/`UPDATE`/`DELETE` because all trees update transactionally and expand RAM buffer usage.\n- Prefix wildcards (`LIKE '%gmail'`) cannot start B-Tree prefix scans (use `pg_trgm` GIN indexes for substring search!).",
            "ar": "كل فهرس إضافي يبطئ عمليات الكتابة (`INSERT/UPDATE`)! وتجنب تغليف العمود المفهرس بدالة مثل `LOWER(email)` في شرط البحث لأن المحرك سيتجاهل الفهرس العادي ويتجه لمسح كامل.\n\n### تضخم الكتابة وفهارس النصوص\n- الإكثار من الفهارس يبطئ الإدراج والتعديل ويستهلك مساحة الـ RAM.\n- البحث بالبادئة المتغيرة `LIKE '%text'` لا يستخدم B-Tree العادي."
          },
          "questions": [
            {
              "id": "q-index-write-cost",
              "question": {
                "en": "Why shouldn't engineers blindly add 20 separate indexes onto a write-heavy logging table?",
                "ar": "لماذا يُعد وضع 20 فهرساً على جدول يستقبل آلاف عمليات الإدراج في الثانية خطأً هندسياً؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "PostgreSQL refuses >3 indexes per schema",
                    "ar": "لأن القاعدة ترفض أكثر من 3 فهارس"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Indexes slow down `SELECT` lookups",
                    "ar": "الفهارس تبطئ القراءة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Every `INSERT`, `UPDATE`, and `DELETE` must maintain every index tree too, severely degrading write throughput and bloating disk space",
                    "ar": "لأن كل عملية إضافة أو تعديل أو حذف تُلزم القاعدة بتحديث جميع الفهارس الـ 20 مما يبطئ الكتابة ويضخم المساحة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Indexes accelerate reads cleanly at the direct price of storage and extra B-Tree maintenance on writes.",
                "ar": "الفهرس يسرّع القراءة على حساب زيادة تكلفة التحديث والمساحة التخزينية."
              }
            }
          ]
        },
        {
          "id": "sec-db-indexing-foundations-summary",
          "type": "summary",
          "title": {
            "en": "B-Tree Indexes, Hash Indexes & Query Optimization: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: الفهارس B-Tree وتحسين استعلامات SQL"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Explain how shallow disk-paged B+Trees accelerate point and range lookups to O(log N).\n- Write SARGable WHERE filters so the query planner doesn't fall back to full table scans.\n\n### Optimization Exercise\nGiven slow query `SELECT * FROM logs WHERE LOWER(username) = 'ahmed'`, propose two fixes (functional/expression index vs case-insensitive normalized storage).",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- فهم عمل B+Tree على أقراص التخزين لتقليص البحث من مسح شامل إلى O(log N).\n- كتابة شروط بحث متوافقة مع الفهارس (SARGable).\n\n### تمرين تحسين استعلام\nكيف تحسّن استعلاماً يبحث عبر `LOWER(username) = 'ahmed'`؟ اقترح فهرساً تعبيرياً أو توحيد حالة الحروف."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DB-ACID-M-001",
    "DB-SQL-E-001"
  ]
})
    ]
  }),
  "concept-transactions": defineConcept({
    id: "concept-transactions",
    title: {"en":"ACID Transactions & Concurrency","ar":"معاملات ACID والتزامن"},
    description: {"en":"Atomicity, Consistency, Isolation, Durability, MVCC, and isolation anomalies.","ar":"خصائص ACID، مستويات العزل، شذوذ القراءة، وتقنية MVCC."},
    units: [
defineUnit({
  "id": "unit-db-acid-transactions",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "ACID Guarantees, Isolation Levels & MVCC",
    "ar": "معاملات ACID ومستويات العزل و MVCC"
  },
  "description": {
    "en": "All-or-nothing rollbacks, Dirty/Non-Repeatable/Phantom reads, MVCC snapshots, and deadlocks.",
    "ar": "التراجع الآمن عند الفشل، ومشاكل القراءة المتزامنة، وكيف تديرها PostgreSQL بـ MVCC."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 45,
  "tags": [
    "databases",
    "acid",
    "concurrency"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-sql-fundamentals"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Explain Atomicity, Consistency, Isolation, and Durability across bank-transfer scenarios.",
      "Match Dirty Read, Non-Repeatable Read, and Phantom Read anomalies to SQL Isolation Levels.",
      "Describe how PostgreSQL MVCC prevents readers from blocking writers."
    ],
    "ar": [
      "توضيح أركان ACID الأربعة عملياً عند حدوث عطل أو تعارض.",
      "ربط أنواع شذوذ التزامن بمستويات العزل.",
      "فهم تقنية النسخ المتعددة MVCC في PostgreSQL."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "PostgreSQL Docs: Transaction Isolation & MVCC",
      "url": "https://www.postgresql.org/docs/current/transaction-iso.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Transactions",
      "language": "en",
      "description": {
        "en": "Read Committed, Repeatable Read, and Serializable isolation guarantees.",
        "ar": "مستويات عزل المعاملات في PostgreSQL."
      }
    },
    {
      "title": "PostgreSQL Docs: Concurrency Control & Performance",
      "url": "https://www.postgresql.org/docs/current/performance-tips.html",
      "type": "documentation",
      "source": "PostgreSQL Docs",
      "category": "Transactions",
      "language": "en",
      "description": {
        "en": "Keeping transactions short and avoiding lock contention.",
        "ar": "تقليل التنافس على الأقفال وقصر المعاملات."
      }
    },
    {
      "title": "roadmap.sh: ACID & Transactions Roadmap",
      "url": "https://roadmap.sh/postgresql-dba",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Databases",
      "language": "en",
      "description": {
        "en": "Atomicity, WAL durability, MVCC, and isolation tradeoffs.",
        "ar": "خارطة ACID ومستويات العزل و MVCC."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-acd-acid-wal",
      "displayOrder": 1,
      "title": {
        "en": "ACID Guarantees & Write-Ahead Logging (WAL)",
        "ar": "ضمانات ACID وسجل الكتابة المسبقة WAL"
      },
      "description": {
        "en": "Focused session covering ACID Guarantees & Write-Ahead Logging (WAL) inside ACID Guarantees, Isolation Levels & MVCC.",
        "ar": "جلسة مركزة تغطي ضمانات ACID وسجل الكتابة المسبقة WAL ضمن وحدة معاملات ACID ومستويات العزل و MVCC."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain Atomicity, Consistency, Isolation, and Durability across bank-transfer scenarios."
        ],
        "ar": [
          "توضيح أركان ACID الأربعة عملياً عند حدوث عطل أو تعارض."
        ]
      },
      "externalReferences": [
        {
          "title": "PostgreSQL Docs: Transaction Isolation & MVCC",
          "url": "https://www.postgresql.org/docs/current/transaction-iso.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Transactions",
          "language": "en",
          "description": {
            "en": "Read Committed, Repeatable Read, and Serializable isolation guarantees.",
            "ar": "مستويات عزل المعاملات في PostgreSQL."
          }
        },
        {
          "title": "PostgreSQL Docs: Concurrency Control & Performance",
          "url": "https://www.postgresql.org/docs/current/performance-tips.html",
          "type": "documentation",
          "source": "PostgreSQL Docs",
          "category": "Transactions",
          "language": "en",
          "description": {
            "en": "Keeping transactions short and avoiding lock contention.",
            "ar": "تقليل التنافس على الأقفال وقصر المعاملات."
          }
        },
        {
          "title": "roadmap.sh: ACID & Transactions Roadmap",
          "url": "https://roadmap.sh/postgresql-dba",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Databases",
          "language": "en",
          "description": {
            "en": "Atomicity, WAL durability, MVCC, and isolation tradeoffs.",
            "ar": "خارطة ACID ومستويات العزل و MVCC."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DB-ACID-M-001",
        "DB-ACD-E-002",
        "DB-ACD-M-003",
        "EXP-ACD-101",
        "EXP-ACD-102",
        "EXP-ACD-104"
      ],
      "sections": [
        {
          "id": "sec-acid-theory",
          "type": "theory",
          "title": {
            "en": "ACID Pillars, Isolation & MVCC",
            "ar": "أركان ACID ومستويات العزل وآلية MVCC"
          },
          "isRequired": true,
          "content": {
            "en": "• Atomicity: Either every step commits together, or ROLLBACK undoes all partial changes.\n• Consistency: Schema constraints, triggers & invariants remain valid.\n• Isolation: Protects concurrent transactions from Dirty Reads, Non-Repeatable Reads, and Phantoms.\n• Durability: Write-Ahead Log (WAL) flushes survive sudden power loss.\nIn PostgreSQL, MVCC stamps row versions so snapshot readers never block concurrent writers!\n\n### ACID Guarantees, WAL Durability & MVCC Snapshots\n- **Atomicity:** All-or-nothing rollback (`BEGIN ... COMMIT / ROLLBACK`).\n- **Consistency:** Every committed state obeys all FK, UNIQUE, CHECK invariants.\n- **Isolation:** Concurrent transactions don't corrupt each other; **MVCC** gives readers non-blocking consistent snapshots!\n- **Durability:** Committed changes persist safely in the sequential Write-Ahead Log (WAL) even during power outages.",
            "ar": "• الذرية (Atomicity): إما تنفيذ المعاملة كاملة أو إلغاؤها كاملةً عند أي خطأ.\n• الاتساق (Consistency): احترام جميع القيود.\n• العزل (Isolation): عزل المعاملات المتزامنة عن بعضها.\n• الديمومة (Durability): حفظ المعاملة المثبتة حتى لو انقطعت الكهرباء عبر سجل WAL.\n\n### ركائز ACID وسجل WAL ونظام MVCC\n- **Atomicity:** تنفيذ جميع الخطوات أو التراجع الكلي.\n- **Consistency:** احترام كامل لقيود القاعدة.\n- **Isolation & MVCC:** عزل المعاملات المتزامنة مع قراءة غير حاجزة للكتابة.\n- **Durability:** ضمان بقاء المعاملة المثبتة عبر سجل WAL المتتابع حتى عند انقطاع الطاقة."
          },
          "questions": [
            {
              "id": "q-acid-atom",
              "question": {
                "en": "If a bank server loses power right between debiting Account A and crediting Account B, which ACID property guarantees money isn't lost?",
                "ar": "إذا تعطل الخادم في المنتصف بين سحب المبلغ من الحساب A وإيداعه في B، فأي خاصية تحمي من ضياع المال؟"
              },
              "options": [
                {
                  "id": "atom",
                  "text": {
                    "en": "Atomicity (crash recovery rolls back incomplete debit using WAL)",
                    "ar": "الذرية (Atomicity: يتراجع سجل الاسترداد عن السحب غير المكتمل)"
                  }
                },
                {
                  "id": "iso",
                  "text": {
                    "en": "Only Read Uncommitted",
                    "ar": "Read Uncommitted"
                  }
                },
                {
                  "id": "idx",
                  "text": {
                    "en": "B-Tree Indexing",
                    "ar": "فهرس B-Tree"
                  }
                }
              ],
              "correctAnswerId": "atom",
              "explanation": {
                "en": "Atomicity + WAL ensures uncommitted partial operations roll back cleanly on recovery.",
                "ar": "تضمن الذرية مع سجل WAL التراجع التام عن أي معاملة لم تصل لمرحلة COMMIT."
              }
            }
          ]
        },
        {
          "id": "sec-acid-mechanics",
          "type": "theory",
          "title": {
            "en": "Write-Ahead Log (WAL), Isolation Anomalies & MVCC Locking",
            "ar": "سجل WAL ومستويات العزل وتعدد النسخ MVCC"
          },
          "isRequired": true,
          "content": {
            "en": "ACID turns concurrent database access into reliable state transitions:\n\n1. Atomicity & Durability via WAL: Before modifying data pages on disk, PostgreSQL appends changes sequentially to the Write-Ahead Log (`WAL`), enabling crash recovery without partial half-committed corruptions.\n2. Isolation Anomalies: Dirty Reads (uncommitted data), Non-Repeatable Reads (row value mutated mid-tx), and Phantom Reads (new matching rows inserted concurrently!).\n3. PostgreSQL Serializable vs Pessimistic Locking: Critical concurrent checks (preventing double pending subscription requests or overdraft balance deductions!) run safely inside `IsolationLevel.Serializable` backed cleanly by DB unique constraints.",
            "ar": "تضمن خصائص ACID أمان التعديل المتزامن:\n\n1. الذرية والديمومة (WAL): تُسجل المعاملات في Write-Ahead Log قبل كتابة صفحات الجدول للاستعادة الكاملة عند الأعطال.\n2. مشكلات العزل: القراءة القذرة، القراءة غير القابلة للتكرار، والصفوف الوهمية (Phantom Reads).\n3. التزامن الآمن: لحماية طلبات الاشتراك أو التحويلات المالية المتزامنة نجمع بين المعاملات المعزولة (Transactions) وفهارس التفرد في القاعدة."
          },
          "questions": [
            {
              "id": "q-acid-concurrency",
              "question": {
                "en": "Why does double-click concurrency protection combine BOTH a database Transaction (`Serializable` or row lock) AND a DB Unique Index?",
                "ar": "لماذا نجمع في حماية عمليات التغيير الحرجة (مثل منع تكرار الطلبات المعلقة عند النقر المزدوج) بين المعاملة Transaction والفهرس الفريد في القاعدة؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "To allow dirty reads cleanly",
                    "ar": "للسماح بقراءة بيانات غير مؤكدة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Because PostgreSQL drops indexes inside transactions",
                    "ar": "لأن القاعدة توقف الفهارس داخل المعاملات"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "UI disabled states can be bypassed; transactional isolation plus DB constraints make duplicate active rows mathematically impossible",
                    "ar": "لأن تعطيل الزر في الواجهة وحده لا يمنع الطلبات المتوازية، أما التزامن في المعاملة وقيد القاعدة فيضمنان السلامة المطلقة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Defense in depth: DB unique constraints catch even multi-instance race conditions cleanly.",
                "ar": "قيود قاعدة البيانات تمنع أي تداخل سباقي حتى لو وصل الطلبان من خادمين مختلفين في اللحظة نفسها."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-acd-isolation-anomalies",
      "displayOrder": 2,
      "title": {
        "en": "Read Phenomena & SQL Transaction Isolation Levels",
        "ar": "ظواهر القراءة المتزامنة ومستويات العزل الأربعة"
      },
      "description": {
        "en": "Focused session covering Read Phenomena & SQL Transaction Isolation Levels inside ACID Guarantees, Isolation Levels & MVCC.",
        "ar": "جلسة مركزة تغطي ظواهر القراءة المتزامنة ومستويات العزل الأربعة ضمن وحدة معاملات ACID ومستويات العزل و MVCC."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Match Dirty Read, Non-Repeatable Read, and Phantom Read anomalies to SQL Isolation Levels."
        ],
        "ar": [
          "ربط أنواع شذوذ التزامن بمستويات العزل."
        ]
      },
      "assessmentQuestionIds": [
        "DB-ACD-M-004",
        "DB-ACD-E-006",
        "DB-ISO-H-001"
      ],
      "sections": [
        {
          "id": "sec-acid-code",
          "type": "code",
          "title": {
            "en": "Atomic Money Transfer Transaction",
            "ar": "معاملة تحويل مالي محمية بـ ACID"
          },
          "isRequired": true,
          "content": {
            "en": "### Atomic Transfer Transactions & Isolation Levels\n- Wrap multi-step debit + credit + ledger audit inside a strict transaction block with row locks (`FOR UPDATE`) or atomic conditional `UPDATE ... WHERE balance >= amount`.\n- Compare Read Committed vs Repeatable Read vs Serializable anomalies!",
            "ar": "### تتبع معاملة التحويل المالي ومستويات العزل\n- اجمع خصم الحساب والإضافة في معاملة واحدة مع شروط تحقق ذرية.\n- راجع الفروق بين مستويات العزل وقراءة MVCC."
          },
          "codeLanguage": "sql",
          "codeExplanation": {
            "en": "Wrapping both updates inside `BEGIN ... COMMIT` guarantees nobody observes half-transferred balances.",
            "ar": "تغليف العمليتين داخل `BEGIN ... COMMIT` يجعلها وحدة ذرية غير قابلة للتجزئة."
          },
          "expectedOutput": "Balances adjust atomically or roll back completely",
          "questions": [
            {
              "id": "q-acid-rollback",
              "question": {
                "en": "Inside `BEGIN; UPDATE accounts ...; -- crash before COMMIT;`, what happens upon server restart for all partial writes made in that uncommitted transaction?",
                "ar": "عند تنفيذ تعديلات داخل معاملة SQL ثم توقف الخادم قبل الوصول إلى `COMMIT`، ما مصير تلك التعديلات الجزئية؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Table schema gets dropped",
                    "ar": "يُحذف الجدول"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Atomicity rolls back every uncommitted change automatically, restoring the exact prior consistent snapshot",
                    "ar": "تُتراجع جميع التعديلات غير المكتملة تلقائياً (Rollback) بفضل خاصية الذرية (Atomicity)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Half the rows remain committed forever",
                    "ar": "تبقى نصف الصفوف محفوظة بالخطأ"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Atomic transactions succeed completely or roll back completely with zero half-written state.",
                "ar": "المعاملة إما أن تكتمل كلها عند COMMIT أو تُلغى كلها عند ROLLBACK أو الانقطاع."
              }
            }
          ]
        },
        {
          "id": "sec-acid-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Long External HTTP Calls Inside DB Transactions & Deadlocks",
            "ar": "أخطاء شائعة: انتظار مكالمات الشبكة داخل معاملة قاعدة البيانات"
          },
          "isRequired": true,
          "content": {
            "en": "Never call slow external email/payment APIs WHILE holding open row locks inside a DB transaction! Also lock multiple resources in a consistent canonical order (e.g. lowest `account_id` first) to prevent transaction deadlocks (`A waits for B, B waits for A`).\n\n### Lock Contention & Pool Exhaustion Traps\n- **NEVER make external HTTP network requests inside an open SQL transaction!** Holding DB locks while waiting seconds on external APIs crashes concurrency.\n- Always lock multi-row transfers in deterministic ID order (`min(id)` then `max(id)`) to avoid mutual Deadlocks.",
            "ar": "لا تحتفظ بمعاملة قاعدة بيانات مفتوحة أثناء استدعاء API خارجي بطيء! ولتفادي Deadlock عند تحديث سجلين متقابلين احجزهما دائماً بترتيب موحد (مثلاً حسب المعرّف الأصغر أولاً).\n\n### تجنب اختناق الأقفال والـ Deadlocks\n- **لا تُجرِ أي اتصال شبكة HTTP خارجي أثناء معاملة قاعدة بيانات مفتوحة!**\n- رتب أقفال الصفوف المتعددة وفق ID تصاعدي دوماً لتجنب التعارض الدائري Deadlock."
          },
          "questions": [
            {
              "id": "q-acid-deadlock-order",
              "question": {
                "en": "Transfer A (`1 -> 2`) and Transfer B (`2 -> 1`) run concurrently. What simple rule eliminates locking deadlock between them?",
                "ar": "كيف يتجنب تحويل بنكي A (`من 1 إلى 2`) وتحويل متزامن B (`من 2 إلى 1`) الدخول في Deadlock متبادل؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Both transactions always acquire locks sorted by canonical ID ascending (lock row `1` BEFORE row `2`)",
                    "ar": "التزام كلا المعاملتين بترتيب قفل موحد (قفل الحساب الأصغر رقمياً `1` دائماً قبل `2`)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Disable transaction commits",
                    "ar": "تعطيل الحفظ COMMIT"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Run queries without ACID",
                    "ar": "العمل بدون معاملات"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Consistent lock ordering breaks Coffman's circular-wait condition cleanly.",
                "ar": "ترتيب الأقفال يكسر شرط الانتظار الدائري (Circular Wait) فيمنع الـ Deadlock تماماً."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-acd-mvcc-locking",
      "displayOrder": 3,
      "title": {
        "en": "MVCC Snapshots, Row Locks & DB Deadlocks",
        "ar": "العزل متعدد النسخ MVCC والأقفال ومنع الاختناق"
      },
      "description": {
        "en": "Focused session covering MVCC Snapshots, Row Locks & DB Deadlocks inside ACID Guarantees, Isolation Levels & MVCC.",
        "ar": "جلسة مركزة تغطي العزل متعدد النسخ MVCC والأقفال ومنع الاختناق ضمن وحدة معاملات ACID ومستويات العزل و MVCC."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Describe how PostgreSQL MVCC prevents readers from blocking writers."
        ],
        "ar": [
          "فهم تقنية النسخ المتعددة MVCC في PostgreSQL."
        ]
      },
      "assessmentQuestionIds": [
        "DB-ACD-H-005",
        "DB-CONC-H-001",
        "EXP-ACD-103",
        "EXP-ACD-105"
      ],
      "sections": [
        {
          "id": "sec-db-acid-transactions-summary",
          "type": "summary",
          "title": {
            "en": "ACID Guarantees, Isolation Levels & MVCC: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: معاملات ACID ومستويات العزل و MVCC"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Explain Atomicity, Consistency, Isolation, and Durability across bank-transfer scenarios.\n- Match Dirty Read, Non-Repeatable Read, and Phantom Read anomalies to SQL Isolation Levels.\n- Describe how PostgreSQL MVCC prevents readers from blocking writers.\n\n### Concurrency Scenarios Drill\nContrast **Dirty Read**, **Non-Repeatable Read**, and **Phantom Read**, naming which PostgreSQL isolation level stops each cleanly.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- توضيح أركان ACID الأربعة عملياً عند حدوث عطل أو تعارض.\n- ربط أنواع شذوذ التزامن بمستويات العزل.\n- فهم تقنية النسخ المتعددة MVCC في PostgreSQL.\n\n### تمرين تزامن\nقارن بين القراءة المتسخة والقراءة غير المتكررة وقراءة الشبح ومستوى العزل الكفيل بمنع كل منها."
          }
        },
        {
          "id": "sec-sess-acd-mvcc-locking-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: MVCC Snapshots, Row Locks & DB Deadlocks",
            "ar": "ملخص وتثبيت: العزل متعدد النسخ MVCC والأقفال ومنع الاختناق"
          },
          "content": {
            "en": "Core Focus - MVCC Snapshots, Row Locks & DB Deadlocks:\n\nAll-or-nothing rollbacks, Dirty/Non-Repeatable/Phantom reads, MVCC snapshots, and deadlocks.\n\nAs you master this session (MVCC Snapshots, Row Locks & DB Deadlocks), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - العزل متعدد النسخ MVCC والأقفال ومنع الاختناق:\n\nالتراجع الآمن عند الفشل، ومشاكل القراءة المتزامنة، وكيف تديرها PostgreSQL بـ MVCC.\n\nلإتقان هذه الجلسة (العزل متعدد النسخ MVCC والأقفال ومنع الاختناق) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OS-RACE-M-001",
    "OS-DLPREV-M-001"
  ]
})
    ]
  }),
  "concept-os-processes": defineConcept({
    id: "concept-os-processes",
    title: {"en":"Processes, Threads & Synchronization","ar":"العمليات والخيوط والتزامن"},
    description: {"en":"Process isolation, multithreading, context switching, race conditions, mutexes, semaphores, and deadlocks.","ar":"عزل العمليات، تعدد الخيوط، تبديل السياق، التزامن بالأقفال، وحل مشاكل الجمود."},
    units: [
defineUnit({
  "id": "unit-os-processes-threads",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Processes, Threads, Sync & Deadlocks",
    "ar": "العمليات والخيوط والتزامن والجمود (Deadlock)"
  },
  "description": {
    "en": "Isolated address spaces vs shared thread memory, mutex/semaphore/monitor primitives, and Coffman deadlocks.",
    "ar": "الفوارق المعمارية بين Process و Thread، وتفادي Race Conditions و Deadlocks."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 55,
  "tags": [
    "os",
    "processes",
    "threads",
    "concurrency",
    "deadlocks"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-computer-basics-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Compare process memory isolation against lightweight thread sharing.",
      "Prevent Race Conditions using Mutexes, Semaphores, and `while (!cond)` Condition Variables.",
      "Break Circular Wait deadlocks via deterministic global lock ordering."
    ],
    "ar": [
      "المقارنة بين العملية (Process) والخيط (Thread) في الذاكرة وتبديل السياق.",
      "حماية المقاطع الحرجة عبر Mutex و Semaphore و Condition Variable.",
      "منع الجمود (Deadlock) بكسر شرط الانتظار الدائري."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "os-scheduler-visualizer"
  ],
  "externalReferences": [
    {
      "title": "OSTEP: Concurrency, Locks & Deadlocks",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      "type": "documentation",
      "source": "OSTEP",
      "category": "Operating Systems",
      "language": "en",
      "description": {
        "en": "Authoritative textbook chapters on threads, mutexes, and deadlock prevention.",
        "ar": "فصول متخصصة في الخيوط والمزامنة وتجنب Deadlock."
      }
    },
    {
      "title": "cppreference: Mutual Exclusion & Locks (std::mutex)",
      "url": "https://en.cppreference.com/w/cpp/thread/mutex",
      "type": "documentation",
      "source": "cppreference",
      "category": "Concurrency",
      "language": "en",
      "description": {
        "en": "Scoped lock guards, data races, and deadlock avoidance.",
        "ar": "إدارة الأقفال ومنع السباق والتوقف المميت."
      }
    },
    {
      "title": "roadmap.sh: Concurrency & Threads in CS",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "OS",
      "language": "en",
      "description": {
        "en": "Process isolation vs thread shared heap concurrency.",
        "ar": "مقارنة العمليات والخيوط والتزامن."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-os-proc-pcb",
      "displayOrder": 1,
      "title": {
        "en": "Process Abstraction, States & Process Control Block",
        "ar": "مفهوم العملية وحالاتها وكتلة التحكم PCB"
      },
      "description": {
        "en": "Focused session covering Process Abstraction, States & Process Control Block inside Processes, Threads, Sync & Deadlocks.",
        "ar": "جلسة مركزة تغطي مفهوم العملية وحالاتها وكتلة التحكم PCB ضمن وحدة العمليات والخيوط والتزامن والجمود (Deadlock)."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare process memory isolation against lightweight thread sharing."
        ],
        "ar": [
          "المقارنة بين العملية (Process) والخيط (Thread) في الذاكرة وتبديل السياق."
        ]
      },
      "externalReferences": [
        {
          "title": "OSTEP: Concurrency, Locks & Deadlocks",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
          "type": "documentation",
          "source": "OSTEP",
          "category": "Operating Systems",
          "language": "en",
          "description": {
            "en": "Authoritative textbook chapters on threads, mutexes, and deadlock prevention.",
            "ar": "فصول متخصصة في الخيوط والمزامنة وتجنب Deadlock."
          }
        },
        {
          "title": "cppreference: Mutual Exclusion & Locks (std::mutex)",
          "url": "https://en.cppreference.com/w/cpp/thread/mutex",
          "type": "documentation",
          "source": "cppreference",
          "category": "Concurrency",
          "language": "en",
          "description": {
            "en": "Scoped lock guards, data races, and deadlock avoidance.",
            "ar": "إدارة الأقفال ومنع السباق والتوقف المميت."
          }
        },
        {
          "title": "roadmap.sh: Concurrency & Threads in CS",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "OS",
          "language": "en",
          "description": {
            "en": "Process isolation vs thread shared heap concurrency.",
            "ar": "مقارنة العمليات والخيوط والتزامن."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PRE-CPU-E-003",
        "PRE-BUS-H-005",
        "OS-PROC-E-001",
        "OS-MON-H-001",
        "EXP-CPU-101",
        "EXP-CPU-102",
        "EXP-CPU-104",
        "EXP-CPU-105"
      ],
      "sections": [
        {
          "id": "sec-proc-theory",
          "type": "theory",
          "title": {
            "en": "Isolation vs Sharing, Race Conditions & Coffman Deadlocks",
            "ar": "العزل والمشاركة، السباق البرمجي، وشروط الجمود"
          },
          "isRequired": true,
          "content": {
            "en": "• Processes own isolated virtual address spaces (safe against cross-app corruption; heavier TLB context switches). Threads inside a process share Code/Heap/Files while owning private Stack + Registers.\n• Synchronization: Protect shared read-modify-write state (`counter++`) with a Mutex (single owner) or Counting Semaphore (N permits).\n• Deadlock needs ALL 4 Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait -> acquiring locks in ascending global ID breaks Circular Wait completely!\n\n### Process Isolation, Shared Thread Heaps & Deadlock Prevention\n- **Processes** own isolated virtual address spaces (`O(microseconds)` heavy switch, high safety); **Threads** inside one process share Heap/Globals while keeping private Stacks and Registers.\n- **Race Condition:** `counter++` runs 3 CPU instructions (`Load, Add, Store`), causing lost updates unless guarded by `mutex` / atomic ops.\n- **Coffman Deadlock Conditions (break ANY 1):** Mutual Exclusion, Hold & Wait, No Preemption, **Circular Wait** (broken by strict lock ordering!).",
            "ar": "• تمتلك الـ Process ذاكرة معزولة تماماً، بينما تتشارك الـ Threads داخلها الـ Heap ولكل خيط مكدس وسجلات مستقلة.\n• التزامن: استخدام Mutex يمنع تداخل الخيوط في المقطع الحرج (Race Condition).\n• يحدث الـ Deadlock بتحقق 4 شروط، وأسهل طريقة لمنعه هي أخذ الأقفال بترتيب رقمي تصاعدي موحد.\n\n### عزل العمليات، تشارك الخيوط، ومنع Deadlock\n- تمتلك كل **عملية (Process)** ذاكرة مستقلة آمنة، بينما تتشارك **الخيوط (Threads)** الـ Heap والمتغيرات العامة وتنفرد بالـ Stack والمسجلات.\n- **حالة السباق:** تعليمة `counter++` ليست ذرية وتحتاج `mutex` أو عمليات ذرية.\n- **منع Deadlock:** كسر أحد شروط كوفمان الأربعة، وأبسطها كسر الانتظار الدائري بفرض ترتيب موحد لاكتساب الأقفال."
          },
          "questions": [
            {
              "id": "q-os-deadlock-fix",
              "question": {
                "en": "Thread 1 locks `A` then `B`; Thread 2 locks `B` then `A`. What guarantees deadlock freedom?",
                "ar": "إذا قفل الخيط الأول A ثم B، والثاني B ثم A، ما التعديل الذي يزيل خطر الجمود تماماً؟"
              },
              "options": [
                {
                  "id": "more",
                  "text": {
                    "en": "Spawn 100 more threads",
                    "ar": "زيادة عدد الخيوط"
                  }
                },
                {
                  "id": "ord",
                  "text": {
                    "en": "Enforce global lock ordering so BOTH threads acquire `A` before `B`",
                    "ar": "إلزام كلا الخيطين بترتيب موحد بحيث يأخذان `A` قبل `B` دائماً"
                  }
                },
                {
                  "id": "sleep",
                  "text": {
                    "en": "Add `sleep(10ms)` randomly",
                    "ar": "وضع sleep عشوائي"
                  }
                }
              ],
              "correctAnswerId": "ord",
              "explanation": {
                "en": "Canonical lock ordering eliminates Circular Wait permanently.",
                "ar": "الترتيب الثابت يكسر حلقة الانتظار المتبادل نهائياً."
              }
            }
          ]
        },
        {
          "id": "sec-proc-mechanics",
          "type": "theory",
          "title": {
            "en": "Address Space Isolation, Context Switching & Coffman Deadlocks",
            "ar": "عزل الذاكرة وتبديل السياق وشروط الـ Deadlock الأربعة"
          },
          "isRequired": true,
          "content": {
            "en": "Operating systems balance strict isolation across Processes with lightweight parallelism inside Threads:\n\n1. Process vs Thread Context Switch: Switching threads inside the SAME process preserves virtual memory tables (CR3 / TLB cache!), making thread switches vastly faster than process switches.\n2. Synchronization Primitives: Mutexes (mutual exclusion ownership locks), Semaphores (resource counting slots), and Condition Variables protect shared mutable state cleanly from Race Conditions.\n3. Four Coffman Deadlock Conditions (ALL 4 required): Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Breaking ANY ONE prevents deadlock!\n\n### Process Isolation, Shared Thread Heaps & Deadlock Prevention\n- **Processes** own isolated virtual address spaces (`O(microseconds)` heavy switch, high safety); **Threads** inside one process share Heap/Globals while keeping private Stacks and Registers.\n- **Race Condition:** `counter++` runs 3 CPU instructions (`Load, Add, Store`), causing lost updates unless guarded by `mutex` / atomic ops.\n- **Coffman Deadlock Conditions (break ANY 1):** Mutual Exclusion, Hold & Wait, No Preemption, **Circular Wait** (broken by strict lock ordering!).",
            "ar": "يوازن نظام التشغيل بين عزل العمليات وسرعة التوازي داخل الخيوط:\n\n1. تبديل الخيوط (Threads) أسرع من تبديل العمليات لأن الخيوط تشترك في نفس فضاء الذاكرة الافتراضية.\n2. أدوات المزامنة مثل `Mutex` و`Semaphore` تحمي البيانات المشتركة من حالات السباق (Race Conditions).\n3. شروط Deadlock الأربعة: الاستئثار بالمورد، الانتظار مع الاحتفاظ، عدم الانتزاع، والانتظار الدائري؛ وبكسر شرط واحد فقط يختفي التوقف المتبادل.\n\n### عزل العمليات، تشارك الخيوط، ومنع Deadlock\n- تمتلك كل **عملية (Process)** ذاكرة مستقلة آمنة، بينما تتشارك **الخيوط (Threads)** الـ Heap والمتغيرات العامة وتنفرد بالـ Stack والمسجلات.\n- **حالة السباق:** تعليمة `counter++` ليست ذرية وتحتاج `mutex` أو عمليات ذرية.\n- **منع Deadlock:** كسر أحد شروط كوفمان الأربعة، وأبسطها كسر الانتظار الدائري بفرض ترتيب موحد لاكتساب الأقفال."
          },
          "questions": [
            {
              "id": "q-proc-shared-mem",
              "question": {
                "en": "Which memory region is SHARED by all threads in the same process vs kept PRIVATE per thread?",
                "ar": "أي مساحة ذاكرة تبقى مشتركة بين خيوط (Threads) نفس العملية مقابل ما يخص كل خيط بمفرده؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Each thread gets its own private Stack & CPU registers, while sharing Heap and global code/data",
                    "ar": "يملك كل خيط مكدس Stack ومسجلات خاصة به، بينما تتشارك الخيوط ذاكرة Heap والكود والبيانات العامة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Threads share Stacks and isolate Heap",
                    "ar": "تتشارك المكدس وتعزل الكومة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Processes share Stacks by default",
                    "ar": "العمليات تتشارك المكدس افتراضياً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Independent execution flows require isolated local stacks/registers, whereas shared heap allows zero-copy collaboration.",
                "ar": "كل خيط يحتاج Stack منفصلاً لمتغيراته المحلية وعنوان عودته، مع مشاركة الذاكرة الديناميكية Heap."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-os-proc-context-fork",
      "displayOrder": 2,
      "title": {
        "en": "Context Switching, fork()/exec() & Orphan/Zombies",
        "ar": "تبديل السياق وإنشاء العمليات والعمليات اليتيمة"
      },
      "description": {
        "en": "Focused session covering Context Switching, fork()/exec() & Orphan/Zombies inside Processes, Threads, Sync & Deadlocks.",
        "ar": "جلسة مركزة تغطي تبديل السياق وإنشاء العمليات والعمليات اليتيمة ضمن وحدة العمليات والخيوط والتزامن والجمود (Deadlock)."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Prevent Race Conditions using Mutexes, Semaphores, and `while (!cond)` Condition Variables."
        ],
        "ar": [
          "حماية المقاطع الحرجة عبر Mutex و Semaphore و Condition Variable."
        ]
      },
      "assessmentQuestionIds": [
        "OS-CTX-M-001"
      ],
      "sections": [
        {
          "id": "sec-unit-os-processes-threads-viz",
          "type": "interactive",
          "isRequired": true,
          "interactiveModuleId": "os-scheduler-visualizer",
          "title": {
            "en": "Interactive Lab: Processes, Threads, Sync & Deadlocks",
            "ar": "المختبر التفاعلي: العمليات والخيوط والتزامن والجمود (Deadlock)"
          },
          "content": {
            "en": "Explore Processes, Threads, Sync & Deadlocks visually using live inputs, step-by-step traces, and state transitions inside the interactive simulator.",
            "ar": "جرّب مفاهيم العمليات والخيوط والتزامن والجمود (Deadlock) تفاعليا خطوة بخطوة مع تغيير المدخلات ومراقبة التحولات مباشرة في المحاكي."
          }
        },
        {
          "id": "sec-proc-code",
          "type": "code",
          "title": {
            "en": "Lock-Order Safe C++ Scoped Lock",
            "ar": "تجنب الجمود بـ std::scoped_lock في C++"
          },
          "isRequired": true,
          "content": {
            "en": "### Scoped Locks & RAII Lock Acquisition\n- Prefer C++ `std::scoped_lock(m1, m2)` or `lock_guard` so exceptions or early returns ALWAYS release mutexes cleanly.\n- Avoid naked manual `.lock()` / `.unlock()` calls across complex control paths.",
            "ar": "### الأقفال الآمنة بـ RAII\n- اعتمد `std::scoped_lock` و `lock_guard` ليُحرر القفل تلقائياً حتى عند حدوث خطأ أو رجوع مبكر.\n- تجنب إغلاق وفتح الأقفال يدوياً في مسارات متشعبة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "`std::scoped_lock` acquires multiple mutexes atomically/deadlock-free and releases automatically on return.",
            "ar": "يأخذ `scoped_lock` عدة أقفال بأمان دون deadlock ويحررها تلقائياً عند الخروج."
          },
          "expectedOutput": "Zero race conditions and deadlock-free multi-lock entry",
          "questions": [
            {
              "id": "q-proc-mutex-guard",
              "question": {
                "en": "Why should concurrent C++ or C# code acquire a `lock_guard<mutex>` (or `lock(...)`) instead of manual `mtx.lock(); ... mtx.unlock();`?",
                "ar": "لماذا يفضّل استخدام أداة RAII مثل `lock_guard` أو `lock(...)` بدلاً من استدعاء `mtx.lock()` و`unlock()` يدوياً؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "If an early return or exception skips `unlock()`, the mutex remains locked forever freezing every waiting thread; `lock_guard` unlocks deterministically on scope exit",
                    "ar": "لأنه في حال حدوث استثناء أو عودة مبكرة يتجنب `lock_guard` بقاء القفل محجوزاً للأبد عبر تحريره تلقائياً عند الخروج"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "`lock_guard` doubles CPU clock speed",
                    "ar": "لأنه يضاعف سرعة المعالج"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To allow unsorted parallel race conditions",
                    "ar": "لتسهيل حالات السباق"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Scoped mutex guards prevent accidental orphaned locks cleanly.",
                "ar": "أدوات الحماية المرتبطة بالنطاق تحرر القفل في كل المسارات بما فيها الأخطاء والاستثناءات."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-os-proc-threads-models",
      "displayOrder": 3,
      "title": {
        "en": "User vs Kernel Threads, Shared Heap & Thread Pools",
        "ar": "خيوط المستخدم والنواة والذاكرة المشتركة ومجمعات الخيوط"
      },
      "description": {
        "en": "Focused session covering User vs Kernel Threads, Shared Heap & Thread Pools inside Processes, Threads, Sync & Deadlocks.",
        "ar": "جلسة مركزة تغطي خيوط المستخدم والنواة والذاكرة المشتركة ومجمعات الخيوط ضمن وحدة العمليات والخيوط والتزامن والجمود (Deadlock)."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Break Circular Wait deadlocks via deterministic global lock ordering."
        ],
        "ar": [
          "منع الجمود (Deadlock) بكسر شرط الانتظار الدائري."
        ]
      },
      "assessmentQuestionIds": [
        "OS-PRC-E-002",
        "OS-THR-E-001",
        "OS-PRC-E-006"
      ],
      "sections": [
        {
          "id": "sec-proc-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Lost Updates Without Locks (`counter++` is NOT Atomic!)",
            "ar": "أخطاء شائعة: اعتقاد أن `counter++` عملية ذرية غير قابلة للتداخل"
          },
          "isRequired": true,
          "content": {
            "en": "`counter++` executes 3 hardware steps: LOAD from RAM -> ADD 1 -> STORE back! Two threads interleaving `LOAD` both read `5` and overwrite `6`, losing an increment! Use `std::atomic<int>` or mutex locks.\n\n### Concurrency Bugs to Catch Early\n- Acquiring `(mutexA, mutexB)` in Thread 1 while Thread 2 acquires `(mutexB, mutexA)` guarantees intermittent production Deadlocks.\n- Assuming `++counter` or `if (!map[k]) map[k] = ...` is thread-safe without locking corrupts shared structures silently.",
            "ar": "العبارة `counter++` تتكون من ثلاث خطوات عتادية (قراءة، جمع، كتابة)! تداخل خيطين يضيع إحدى الزيادات، لذا يلزم `atomic` أو قفل `Mutex`.\n\n### أخطاء التزامن المتكررة\n- عكس ترتيب أخذ قفلين بين خيطين يصنع حالة Deadlock عشوائية صعبة التتبع.\n- افتراض ذرية الزيادة أو القراءة-ثم-الكتابة بدون تزامن يفسد البيانات المشتركة."
          },
          "questions": [
            {
              "id": "q-proc-race-inc",
              "question": {
                "en": "Why can two threads each running `counter++` 100,000 times WITHOUT synchronization produce a final count around 130,000 instead of 200,000?",
                "ar": "لماذا قد ينتج عن تنفيذ خيطين للعملية `counter++` مئة ألف مرة دون تزامن رقم أقل من 200,000؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Unsynchronized read-modify-write steps overlap (Race Condition), causing lost updates",
                    "ar": "تداخل خطوات القراءة والتعديل والكتابة بين الخيطين يضيع بعض التحديثات (Race Condition)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "OS schedulers skip negative loops",
                    "ar": "المجدول يتخطى الحلقات"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "RAM clears shared integers randomly",
                    "ar": "RAM تصفّر الأرقام عشوائياً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Non-atomic increments collide whenever context switches interrupt between load and store.",
                "ar": "حدوث تبديل سياق بين قراءة القيمة وكتابتها يؤدي للكتابة فوق تعديل الخيط الآخر."
              }
            }
          ]
        },
        {
          "id": "sec-os-processes-threads-summary",
          "type": "summary",
          "title": {
            "en": "Processes, Threads, Sync & Deadlocks: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: العمليات والخيوط والتزامن والجمود (Deadlock)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Compare process memory isolation against lightweight thread sharing.\n- Prevent Race Conditions using Mutexes, Semaphores, and `while (!cond)` Condition Variables.\n- Break Circular Wait deadlocks via deterministic global lock ordering.\n\n### Applied Drill\nIdentify all 4 Coffman deadlock requirements in a two-account lock example and show exact code fixing Circular Wait cleanly.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- المقارنة بين العملية (Process) والخيط (Thread) في الذاكرة وتبديل السياق.\n- حماية المقاطع الحرجة عبر Mutex و Semaphore و Condition Variable.\n- منع الجمود (Deadlock) بكسر شرط الانتظار الدائري.\n\n### تمرين تطبيقي\nطبّق شروط كوفمان الأربعة على مسألة قفل حسابين ثم اكتب الترتيب السليم لكسر الانتظار الدائري."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OS-RACE-M-001",
    "OS-SYNC-M-001",
    "OS-SEM-M-001",
    "OS-DLPREV-M-001",
    "OS-DLDET-M-001",
    "OS-PRC-M-003",
    "OS-PRC-M-004",
    "OS-PRC-H-005",
    "EXP-PRC-101",
    "EXP-PRC-102"
  ]
})
    ]
  }),
  "concept-os-scheduling": defineConcept({
    id: "concept-os-scheduling",
    title: {"en":"CPU Scheduling Algorithms","ar":"خوارزميات جدولة المعالج"},
    description: {"en":"FCFS convoy effect, SJF optimality, Priority Aging, and preemptive Round Robin time slicing.","ar":"مقارنة FCFS و SJF و Priority و Round Robin وحساب زمن الانتظار."},
    units: [
defineUnit({
  "id": "unit-os-cpu-scheduling",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "CPU Scheduling: FCFS, SJF, Priority & Round Robin",
    "ar": "جدولة المعالج: FCFS و SJF والأولويات و Round Robin"
  },
  "description": {
    "en": "Preemptive vs non-preemptive scheduling, Gantt charts, starvation prevention, and quantum trade-offs.",
    "ar": "الجدولة الاستباقية وغير الاستباقية ومخططات Gantt ومشكلة التجويع."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 45,
  "tags": [
    "os",
    "scheduling"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-os-processes-threads"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Compute Turnaround and Waiting Times using Gantt charts across FCFS, SJF, and Round Robin.",
      "Explain the Convoy Effect (FCFS), Starvation (SJF/Priority -> cured by Aging), and Quantum tuning (RR)."
    ],
    "ar": [
      "حساب زمن الانتظار والاستجابة في مخططات الجدولة.",
      "فهم تأثير القافلة في FCFS وعلاج التجويع بـ Aging واختيار شريحة Round Robin."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "os-scheduler-visualizer"
  ],
  "externalReferences": [
    {
      "title": "OSTEP: MLFQ & Proportional Share Schedulers",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      "type": "documentation",
      "source": "OSTEP",
      "category": "Operating Systems",
      "language": "en",
      "description": {
        "en": "Deep analysis of FCFS, SJF, RR, and Multi-Level Feedback Queues.",
        "ar": "تحليل عميق لمجدولات المعالج وتأثير الشريحة الزمنية."
      }
    },
    {
      "title": "roadmap.sh: Operating Systems Scheduling Guide",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "OS",
      "language": "en",
      "description": {
        "en": "Context switch cost, fairness, turnaround, and aging.",
        "ar": "تكلفة تبديل السياق والعدالة وتفادي الحرمان."
      }
    },
    {
      "title": "CS50: Systems & Resource Scheduling Context",
      "url": "https://cs50.harvard.edu/x/",
      "type": "article",
      "source": "Harvard CS50",
      "category": "Systems",
      "language": "en",
      "description": {
        "en": "How operating systems share limited CPU cores safely.",
        "ar": "توزيع أنوية المعالج بكفاءة وعدالة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-os-sched-fundamentals",
      "displayOrder": 1,
      "title": {
        "en": "Scheduling Fundamentals & Dispatchers",
        "ar": "أساسيات جدولة المعالج والموزّع"
      },
      "description": {
        "en": "Understand why operating systems multiplex CPU cores via long-, medium-, and short-term schedulers, CPU/I-O bursts, and non-preemptive vs preemptive dispatchers.",
        "ar": "افهم كيف يتشارك نظام التشغيل أنوية المعالج عبر المجدول الطويل والمتوسط والقصير، ودورات المعالج والإدخال، والفرق بين الجدولة الاستباقية وغير الاستباقية."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Distinguish CPU bursts vs I/O bursts and long/medium/short-term schedulers.",
          "Trace what happens inside the dispatcher during a kernel context switch."
        ],
        "ar": [
          "التمييز بين نوبات المعالج ونوبات الإدخال/الإخراج ومستويات المجدولين الثلاثة.",
          "تتبع ما ينفذه الموزع Dispatcher أثناء تبديل السياق بين العمليات."
        ]
      },
      "externalReferences": [
        {
          "title": "OSTEP: MLFQ & Proportional Share Schedulers",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
          "type": "documentation",
          "source": "OSTEP",
          "category": "Operating Systems",
          "language": "en",
          "description": {
            "en": "Deep analysis of FCFS, SJF, RR, and Multi-Level Feedback Queues.",
            "ar": "تحليل عميق لمجدولات المعالج وتأثير الشريحة الزمنية."
          }
        },
        {
          "title": "roadmap.sh: Operating Systems Scheduling Guide",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "OS",
          "language": "en",
          "description": {
            "en": "Context switch cost, fairness, turnaround, and aging.",
            "ar": "تكلفة تبديل السياق والعدالة وتفادي الحرمان."
          }
        },
        {
          "title": "CS50: Systems & Resource Scheduling Context",
          "url": "https://cs50.harvard.edu/x/",
          "type": "article",
          "source": "Harvard CS50",
          "category": "Systems",
          "language": "en",
          "description": {
            "en": "How operating systems share limited CPU cores safely.",
            "ar": "توزيع أنوية المعالج بكفاءة وعدالة."
          }
        }
      ],
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-os-sched-fund-theory",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "CPU/I-O Burst Cycles, Dispatchers & Preemption",
            "ar": "دورات المعالج والإدخال، الموزّع والجدولة الاستباقية"
          },
          "content": {
            "en": "Every running program alternates between CPU Bursts (doing math, loops, memory checks) and I/O Bursts (waiting on NVMe disk reads, sockets, or keyboard input). Without CPU scheduling, an idle process waiting 10 ms on disk would freeze the CPU even though other apps are ready!\n\nThree Scheduling Levels:\n1. Long-Term (Admission): Controls multiprogramming degree by admitting jobs from disk queue into RAM.\n2. Medium-Term (Swapper): Temporarily swaps processes out of RAM to free frames during thrashing.\n3. Short-Term (CPU Scheduler): Runs every few milliseconds to pick which Ready thread runs next on a core.\n\nDispatcher Latency is the time the OS takes to stop thread A, save its CPU registers into PCB A, restore PCB B, flush/switch memory mappings, and jump to B's Program Counter.",
            "ar": "تتناوب كل عملية في نظام التشغيل بين نوبة معالجة (CPU Burst: حسابات وحلقات وفحص شروط) ونوبة إدخال/إخراج (I/O Burst: انتظار القرص أو الشبكة). دون جدولة ذكية، سيظل المعالج عاطلا كلما انتظرت عملية واحدة بطاقة الشبكة!\n\nمستويات الجدولة الثلاثة:\n1. الجدول طويل المدى: يضبط درجة تعدد البرامج بإدخال المهام من القرص للذاكرة.\n2. الجدول متوسط المدى: يُخرج بعض العمليات مؤقتا عند ازدحام الذاكرة لحماية الأداء.\n3. الجدول قصير المدى: يختار كل بضعة ميلي ثوان أي خيط جاهز سيحتل المعالج الآن.\n\nمكمون التوزيع (Dispatcher Latency) هو الزمن الذي يستغرقه النظام لحفظ مسجلات العملية السابقة واستعادة سجلات التالية وتبديل سياق التنفيذ."
          }
        },
        {
          "id": "sec-os-sched-fund-pitfalls",
          "type": "pitfalls",
          "isRequired": true,
          "title": {
            "en": "Common Scheduling Misconceptions",
            "ar": "أخطاء شائعة حول أساسيات الجدولة"
          },
          "pitfalls": [
            {
              "en": "Thinking non-preemptive OS kernels work well for desktops - a single infinite `while(true)` loop locks the entire UI mouse and keyboard forever!",
              "ar": "الاعتقاد بصلاحية الجدولة غير الاستباقية للحواسيب التفاعلية - أي حلقة لا نهائية في برنامج واحد ستجمد الشاشة والفأرة للأبد!"
            },
            {
              "en": "Ignoring context-switch overhead: running the dispatcher too frequently turns useful CPU cycles into OS bookkeeping waste.",
              "ar": "إهمال كلفة تبديل السياق: زيادة عدد التبديلات فوق اللزوم تهدر وقت المعالج في الحفظ والاستعادة بدلا من تنفيذ برامجك."
            }
          ]
        }
      ]
    },
    {
      "id": "sess-os-sched-criteria",
      "displayOrder": 2,
      "title": {
        "en": "Scheduling Criteria & Performance Metrics",
        "ar": "معايير الجدولة ومقاييس الأداء"
      },
      "description": {
        "en": "Calculate the five classic scheduling metrics - CPU Utilization, Throughput, Turnaround Time, Waiting Time, and Response Time - on any execution timeline.",
        "ar": "احسب مقاييس الجدولة الخمسة: استغلال المعالج، الإنتاجية، زمن الاكتمال، زمن الانتظار، وزمن الاستجابة من أي مخطط زمني."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compute Turnaround (Completion - Arrival) and Waiting (Turnaround - Burst) accurately.",
          "Contrast Throughput maximization against Interactive Response Time minimization."
        ],
        "ar": [
          "حساب زمن الاكتمال وزمن الانتظار بدقة دون إهمال وقت الوصول.",
          "المقارنة بين تعظيم الإنتاجية وتقليل زمن الاستجابة الأولية."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-SCH-104"
      ],
      "sections": [
        {
          "id": "sec-os-sched-crit-metrics",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "The 5 Core Scheduling Metrics & Formulas",
            "ar": "المقاييس الخمسة الأساسية للجدولة ومعادلاتها"
          },
          "content": {
            "en": "To compare schedulers objectively instead of guessing, operating systems track five formulas:\n\n- CPU Utilization = busy_time / total_time (target high ~80-95%, keeping I/O queues fed).\n- Throughput = completed_jobs / total_time (how many jobs finish per second).\n- Turnaround Time = Completion_Time - Arrival_Time (total elapsed wall-clock life of a job from submission to finish).\n- Waiting Time = Turnaround_Time - Burst_Time (time spent idle sitting in the Ready Queue!).\n- Response Time = First_Scheduled_Time - Arrival_Time (crucial for interactive terminals, editors, and UI responsiveness!).\n\nNotice the classic trade-off: minimizing Wait & Turnaround benefits batch pipelines, whereas minimizing Response Time keeps UI interactions instant even if total context switches rise slightly.",
            "ar": "لمقارنة خوارزميات الجدولة بموضوعية، نقيس خمس مؤشرات أساسية:\n\n- استغلال المعالج (CPU Utilization): نسبة الزمن الذي يعمل فيه المعالج فعليا.\n- الإنتاجية (Throughput): عدد العمليات المنجزة في وحدة الزمن.\n- زمن الاكتمال/الاستدارة (Turnaround Time) = وقت الانتهاء - وقت الوصول.\n- زمن الانتظار (Waiting Time) = زمن الاكتمال - زمن المعالجة الفعلي (الوقت الضائع في طابور الجاهزية فقط).\n- زمن الاستجابة (Response Time) = وقت أول بدء فعلي على المعالج - وقت الوصول (الأهم للتطبيقات التفاعلية والشاشات).\n\nتذكر دائما: مهام المعالجة الخلفية تركز على الإنتاجية، بينما تحكم تجربة المستخدم بزمن الاستجابة الأولية."
          }
        },
        {
          "id": "sec-os-sched-crit-example",
          "type": "example",
          "isRequired": true,
          "title": {
            "en": "Worked Gantt Calculation Walkthrough",
            "ar": "مثال محلول خطوة بخطوة على مخطط جانت"
          },
          "examples": [
            {
              "title": {
                "en": "Computing Metrics When Arrival != 0",
                "ar": "حساب المقاييس عندما يختلف وقت الوصول عن الصفر"
              },
              "description": {
                "en": "Suppose P1 arrives at t=2 with Burst=6, runs from t=4..6 and t=10..14 (Completes at 14). Wait: Arrival=2, FirstRun=4 -> Response Time = 4 - 2 = 2. Turnaround Time = 14 - 2 = 12. Waiting Time = 12 - 6 = 6 (2ms waiting before first run + 4ms preempted between t=6 and t=10).",
                "ar": "افترض وصول P1 عند t=2 بمدة عمل 6، ونفذت على فترتين [4..6] و [10..14]. زمن الاستجابة = 4 - 2 = 2، وزمن الاكتمال = 14 - 2 = 12، وزمن الانتظار في الطابور = 12 - 6 = 6 (موزعة بين انتظار البداية وفترة التوقف الوسطية)."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-os-sched-fcfs",
      "displayOrder": 3,
      "title": {
        "en": "First-Come First-Served (FCFS) & Convoy Effect",
        "ar": "جدولة القادم أولاً FCFS وتأثير القافلة"
      },
      "description": {
        "en": "Analyze First-Come, First-Served (FCFS) scheduling, trace FIFO queues, and diagnose why one long CPU-bound task creates the painful Convoy Effect.",
        "ar": "حلل جدولة القادم أولا يخدم أولا (FCFS)، وتتبّع طوابير FIFO، وشخّص سبب حدوث تأثير القافلة Convoy Effect."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Draw FCFS Gantt charts cleanly and verify non-preemptive FIFO behavior.",
          "Explain why short tasks stall behind long CPU bursts (Convoy Effect)."
        ],
        "ar": [
          "رسم مخطط جانت لخوارزمية FCFS والتحقق من طبيعتها غير الاستباقية.",
          "تفسير ظاهرة القافلة وتأثيرها المدمر على زمن الانتظار."
        ]
      },
      "assessmentQuestionIds": [
        "OS-FCFS-E-001",
        "OS-SCH-E-002",
        "OS-SCH-M-003",
        "OS-SCH-H-005",
        "EXP-SCH-102"
      ],
      "sections": [
        {
          "id": "sec-os-sched-fcfs-theory",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "FCFS Mechanics & The Convoy Effect Trap",
            "ar": "آلية FCFS ومشكلة تأثير القافلة Convoy Effect"
          },
          "content": {
            "en": "First-Come First-Served (FCFS) executes ready processes strictly in arrival queue order using a simple FIFO queue and ZERO preemption.\n\nWhy FCFS hurts average waiting time:\nImagine arriving at a supermarket checkout right behind a cart holding 200 items when you only carry 1 milk bottle.\nIf P1 (Burst=24) arrives a microsecond ahead of P2 (Burst=3) and P3 (Burst=3):\n- Gantt: [P1: 0..24][P2: 24..27][P3: 27..30]\n- Wait times: P1=0, P2=24, P3=27 -> Average Wait = (0+24+27)/3 = 17!\nSwitch the order (P2, P3 ahead of P1): Wait = (0+3+6)/3 = 3! Average waiting time dropped nearly 6x!\nThis clustering of short I/O jobs stuck behind one CPU hog is called the Convoy Effect.",
            "ar": "تنفذ خوارزمية FCFS العمليات بالضبط حسب ترتيب وصولها عبر طابور FIFO بسيط ودون مقاطعة استباقية.\n\nلماذا يضر تأثير القافلة بالنظام؟\nتخيل وقوفك في طابور الدفع بعلبة حليب واحدة خلف شخص يشتري عربة كاملة من مئتي سلعة!\nإذا وصلت P1 (24 وحدة) قبل P2 (3 وحدات) و P3 (3 وحدات) بلحظة: ينتظر الآخرون 24 و 27 وحدة فيرتفع المتوسط إلى 17! بينما لو بدأت القصيرة أولا لهبط المتوسط إلى 3 فقط.\nتكدس المهام التفاعلية القصيرة خلف عملية حسابية طويلة يسمى تأثير القافلة (Convoy Effect)."
          }
        },
        {
          "id": "sec-os-sched-fcfs-viz",
          "type": "interactive",
          "isRequired": true,
          "title": {
            "en": "Interactive Scheduler Lab: Watch Convoy Effect in Action",
            "ar": "مختبر الجدولة التفاعلي: شاهد تأثير القافلة مباشرة"
          },
          "interactiveModuleId": "os-scheduler-visualizer",
          "content": {
            "en": "Select FCFS inside the interactive simulator and queue one long job ahead of two short jobs. Observe how Response Time & Waiting Time spike for the trailing tasks!",
            "ar": "اختر وضع FCFS في المحاكي وأضف مهمة طويلة قبل مهمتين قصيرتين لتلاحظ عمليا قفزة زمن الانتظار والاستجابة في مخطط جانت."
          }
        }
      ]
    },
    {
      "id": "sess-os-sched-sjf-srtf",
      "displayOrder": 4,
      "title": {
        "en": "Shortest Job First (SJF) & Preemptive SRTF",
        "ar": "الأقصر عملاً SJF والاستباقية SRTF"
      },
      "description": {
        "en": "Master Shortest Job First (SJF) optimality proof, Shortest Remaining Time First (SRTF) preemption, and burst prediction via exponential moving averages.",
        "ar": "أتقن خوارزمية الأقصر عملا SJF ونسختها الاستباقية SRTF وإثبات أفضليتها وتقدير زمن النوبة القادمة بالمتوسط الأسي."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Prove why SJF minimizes average waiting time across all non-preemptive schedules.",
          "Trace SRTF preemptions whenever a newly arrived job has shorter remaining burst than current."
        ],
        "ar": [
          "فهم سبب تحقيق SJF لأقل متوسط انتظار ممكن حسابيا.",
          "تتبع المقاطعات في SRTF عند وصول مهمة زمنها المتبقي أقل من العاملة حاليا."
        ]
      },
      "assessmentQuestionIds": [
        "OS-SJF-M-001"
      ],
      "sections": [
        {
          "id": "sec-os-sched-sjf-theory",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "SJF, Preemptive SRTF & Burst Prediction",
            "ar": "خوارزمية SJF والاستباقية SRTF وتقدير زمن التنفيذ"
          },
          "content": {
            "en": "Shortest Job First (SJF) provably minimizes Average Waiting Time for a given batch by running the smallest CPU burst next. Think: removing a 2ms job from the front cuts waiting by 2ms for EVERYONE behind it!\n\nSRTF (Shortest Remaining Time First) adds preemption: when P_new arrives while P_cur runs, the OS compares P_new.burst against P_cur.remainingTime - preempting immediately if P_new is strictly shorter!\n\nReal OS catch: How can the kernel know the future burst length? It predicts `tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n` using exponential averaging over past bursts (`alpha = 0.5`).\nFatal risk: continuous short bursts starve long background jobs indefinitely!",
            "ar": "تحقق خوارزمية الأقصر عملا SJF أقل متوسط انتظار ممكن لأي دفعة عمليات، لأن إنجاز مهمة من وحدتين أولا يوفر وحدتي انتظار عن كل من خلفها!\n\nأما نسختها الاستباقية SRTF فتقارن عند وصول أي مهمة جديدة زمنها الكلي مع الزمن المتبقي للمهمة الجارية؛ فإن كانت الجديدة أقصر، تقاطع الحالية فورا.\n\nالتحدي العملي: لا يعرف النظام المستقبل، لذا يقدّر زمن النوبة القادمة بالمتوسط المتحرك الأسي للنوبات السابقة: `tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n`.\nالخطر الرئيسي: تدفق المهام القصيرة باستمرار قد يسبب مجاعة دائمة (Starvation) للمهام الطويلة."
          }
        },
        {
          "id": "sec-os-sched-sjf-code",
          "type": "code",
          "isRequired": true,
          "title": {
            "en": "Simulating Non-Preemptive SJF & Wait Time",
            "ar": "محاكاة برمجية لحساب أزمنة SJF"
          },
          "codeLanguage": "cpp",
          "codeSnippet": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nstruct Job { string id; int arrival, burst; };\n\nint main() {\n  vector<Job> jobs = {{\"P1\",0,7},{\"P2\",2,4},{\"P3\",4,1},{\"P4\",5,4}};\n  vector<bool> done(jobs.size(), false);\n  int time = 0, finished = 0;\n  double totalWait = 0;\n  while (finished < (int)jobs.size()) {\n    int best = -1;\n    for (int i = 0; i < (int)jobs.size(); i++) {\n      if (!done[i] && jobs[i].arrival <= time) {\n        if (best == -1 || jobs[i].burst < jobs[best].burst) best = i;\n      }\n    }\n    if (best == -1) { time++; continue; }\n    int wait = time - jobs[best].arrival;\n    totalWait += wait;\n    time += jobs[best].burst;\n    done[best] = true;\n    finished++;\n    cout << jobs[best].id << \" starts wait=\" << wait << \" ends@\" << time << \"\\n\";\n  }\n  cout << \"Avg Wait = \" << totalWait / jobs.size() << \"\\n\";\n}",
          "expectedOutput": "P1 starts wait=0 ends@7\nP3 starts wait=3 ends@8\nP2 starts wait=6 ends@12\nP4 starts wait=7 ends@16\nAvg Wait = 4",
          "codeExplanation": {
            "en": "At t=0 only P1 has arrived (ends at t=7). At t=7, P2(4), P3(1), and P4(4) are ready - SJF skips P2 and immediately launches P3 (shortest burst=1)!",
            "ar": "عند الزمن 0 لا تتوفر سوى P1 فتعمل حتى 7. وعند 7 تكون P2 و P3 و P4 قد وصلت؛ فتختار SJF المهمة الأقصر P3 فورا قبل P2!"
          }
        }
      ]
    },
    {
      "id": "sess-os-sched-priority",
      "displayOrder": 5,
      "title": {
        "en": "Priority Scheduling, Starvation & Aging",
        "ar": "الجدولة بالأولوية والمجاعة والشيخوخة Aging"
      },
      "description": {
        "en": "Understand static vs dynamic Priority scheduling, diagnose indefinite blocking (Starvation), and implement Aging & Priority Inheritance fixes.",
        "ar": "افهم الجدولة بالأولوية الثابتة والديناميكية، وشخّص ظاهرة المجاعة Starvation، وطبق حلول الشيخوخة Aging ووراثة الأولوية."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare internal OS resource criteria vs external business priorities.",
          "Defeat Starvation using periodic Aging increments and Priority Inversion via Inheritance."
        ],
        "ar": [
          "فهم الفرق بين أولوية النظام الداخلية والأولويات الخارجية.",
          "علاج المجاعة بآلية الشيخوخة وعلاج انقلاب الأولوية بالوراثة المؤقتة."
        ]
      },
      "assessmentQuestionIds": [
        "OS-PRIO-M-001",
        "OS-SCH-M-004",
        "OS-PAGE-M-001",
        "OS-VM-E-002",
        "OS-VM-M-004",
        "EXP-SCH-103"
      ],
      "sections": [
        {
          "id": "sec-os-sched-prio-theory",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "Priority Queues, Starvation, Aging & Priority Inversion",
            "ar": "طوابير الأولوية، المجاعة، الشيخوخة، وانقلاب الأولوية"
          },
          "content": {
            "en": "Every process carries a numeric priority (watch conventions carefully: in Linux/textbooks, lower integers like `0` often mean HIGHER priority!). Real-time audio drivers or kernel daemons outrank background indexing.\n\nTwo Critical Traps:\n1. Starvation (Indefinite Blocking): A steady stream of high-priority arrivals keeps a low-priority task waiting for hours. Fix -> **Aging**: gradually raise a waiting task's priority every second it sits unserved, guaranteeing eventual promotion to the top!\n2. Priority Inversion: Low-priority L holds Mutex M needed by High-priority H, while Medium-priority M keeps preempting L! H waits indefinitely indirectly blocked by M! Fix -> **Priority Inheritance**: temporarily elevate L to H's priority until L releases M.",
            "ar": "تحمل كل عملية أولوية رقمية (انتبه للعرف: غالبا تعني الأرقام الأصغر مثل 0 أولوية أعلى!). فبرامج الصوت والمقاطعات تسبق مهام الفهرسة الخلفية.\n\nفخان خطيران في الأولوية:\n1. المجاعة (Starvation): توالي المهام عالية الأولوية يحرم المهمة الدنيا من العمل لساعات. الحل -> **الشيخوخة (Aging)**: ترقية أولوية المهمة المنتظرة تلقائيا مع مرور كل ثانية انتظار حتى تصبح أعلى من الجميع فتعمل!\n2. انقلاب الأولوية (Priority Inversion): تمسك مهمة دنيا L قفلا تحتاجه العليا H، لكن مهمة متوسطة M تقاطع L باستمرار فتتوقف العليا بلا سبب! الحل -> **وراثة الأولوية**: منح L أولوية H مؤقتا حتى تفرج عن القفل."
          }
        },
        {
          "id": "sec-os-sched-prio-pitfalls",
          "type": "pitfalls",
          "isRequired": true,
          "title": {
            "en": "Real-World Priority Trap (Mars Pathfinder Case)",
            "ar": "فخ حقيقي شهير (حادثة مركبة Mars Pathfinder)"
          },
          "pitfalls": [
            {
              "en": "Never share a mutex between high- and low-priority threads without Priority Inheritance - it literally caused watchdog resets on Mars Pathfinder until patched from Earth!",
              "ar": "لا تشارك قفلا بين خيط عالٍ وآخر منخفض دون تفعيل وراثة الأولوية - هذا العطل نفسه تسبب في إعادة تشغيل مركبة المريخ Mars Pathfinder مرارا!"
            }
          ]
        }
      ]
    },
    {
      "id": "sess-os-sched-round-robin",
      "displayOrder": 6,
      "title": {
        "en": "Round Robin (RR) & Time Quantum Tuning",
        "ar": "جدولة Round Robin وضبط شريحة الوقت"
      },
      "description": {
        "en": "Trace Round Robin (RR) time-quantum slicing across circular ready queues and master tuning `q` between response responsiveness and context-switch overhead.",
        "ar": "تتبّع تقطيع الوقت في جدولة Round Robin عبر الطابور الدائري واضبط قيمة الشريحة الزمنية بين سرعة الاستجابة وكلفة تبديل السياق."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace preemptive circular FIFO slicing for any quantum q.",
          "Apply the 80% burst rule when picking an interactive time quantum."
        ],
        "ar": [
          "رسم مخطط جانت الدائري لخوارزمية Round Robin لأي شريحة زمنية q.",
          "تطبيق قاعدة 80% لاختيار قيمة الشريحة دون إهدار تبديل السياق."
        ]
      },
      "assessmentQuestionIds": [
        "OS-SCHED-M-003",
        "EXP-SCH-101"
      ],
      "sections": [
        {
          "id": "sec-os-sched-rr-theory",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "Round Robin (RR) & Time Quantum Selection",
            "ar": "جدولة Round Robin وموازنة شريحة الوقت"
          },
          "content": {
            "en": "Round Robin pairs FCFS with hardware timer preemption: every ready task runs at most 1 Time Quantum `q` (typically 10-100 ms) before moving to the tail of the Ready Queue.\n\nNo job can EVER wait more than `(N - 1) * q` milliseconds for its next turn -> guaranteeing snappy Response Time for interactive terminals and UI apps!\n\nPicking Quantum `q` carefully:\n- If `q` is HUGE (exceeding all bursts): RR silently degenerates into plain FCFS with its Convoy Effect!\n- If `q` is TINY (1 ms while context switch costs 0.2 ms): CPU wastes 20%+ pure overhead saving/restoring registers!\n- Engineering rule of thumb: ~80% of CPU bursts should complete inside 1 quantum.",
            "ar": "تدمج Round Robin بساطة الطابور الدائري مع مقاطعة المؤقت العتادي: تحصل كل عملية جاهزة على شريحة زمنية قصوى `q` (عادة 10 إلى 100 ميلي ثانية) ثم تعود لذيل الطابور إن لم تنتهِ.\n\nالنتيجة: لن تنتظر أي عملية أكثر من `(N - 1) * q` للحصول على فرصتها -> مما يضمن استجابة فورية للواجهات والمحرر.\n\nضبط الشريحة `q` فن دقيق:\n- إن كانت ضخمة جدا: تنقلب الخوارزمية فعليا إلى FCFS بمشكلتها!\n- إن كانت صغيرة جدا (كميلي ثانية مقابل تبديل سياق 0.2 ms): يُهدر جزء كبير من طاقة المعالج في التبديل لا في عملك.\n- القاعدة العملية: يجب أن تنتهي قرابة 80% من نوبات المعالج المعتادة داخل شريحة واحدة."
          }
        },
        {
          "id": "sec-os-sched-rr-interactive",
          "type": "interactive",
          "isRequired": true,
          "title": {
            "en": "Experiment with Quantum q in the Scheduler Lab",
            "ar": "جرّب تأثير تغيير الشريحة q في المختبر التفاعلي"
          },
          "interactiveModuleId": "os-scheduler-visualizer",
          "content": {
            "en": "Compare Round Robin with `q = 1` vs `q = 4` vs `q = 10` on mixed short and long bursts inside the OS Scheduler Visualizer.",
            "ar": "قارن مباشرة في المحاكي بين Round Robin بشريحة صغيرة `q = 1` ومتوسطة `q = 4` وكبيرة `q = 10` وراقب عدد التبديلات وزمن الاستجابة."
          }
        }
      ]
    },
    {
      "id": "sess-os-sched-mlq",
      "displayOrder": 7,
      "title": {
        "en": "Multilevel Queue (MLQ) & Feedback Queue (MLFQ)",
        "ar": "الطوابير متعددة المستويات MLQ وMLFQ"
      },
      "description": {
        "en": "Contrast Multilevel Queue (MLQ) static partitions against Multilevel Feedback Queue (MLFQ), where dynamic aging and promotion defeat starvation automatically.",
        "ar": "قارن بين الطوابير متعددة المستويات الثابتة MLQ والطوابير متعددة المستويات بالتغذية الراجعة MLFQ التي تكافئ المهام التفاعلية وتمنع المجاعة."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Contrast static class queues in MLQ against behavioral feedback queues in MLFQ.",
          "Explain MLFQ's priority demotion, early I/O yield rules, and periodic priority boost."
        ],
        "ar": [
          "التمييز بين الطوابير الثابتة في MLQ والانتقال الديناميكي بين الطوابير في MLFQ.",
          "فهم قواعد خفض الأولوية عند استهلاك الشريحة والترقية الدورية لمنع المجاعة."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-SCH-105"
      ],
      "sections": [
        {
          "id": "sec-os-sched-mlq-theory",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "From Rigid MLQ to Adaptive MLFQ",
            "ar": "من الطوابير الثابتة MLQ إلى التكيفية الذكية MLFQ"
          },
          "content": {
            "en": "Workloads are NOT uniform: UI keystrokes, web APIs, and batch video transcoding have conflicting needs!\n\n- **Multilevel Queue (MLQ)**: Separates queues permanently (Queue 0 System -> Queue 1 Interactive -> Queue 2 Batch). Rigid risk: processes stay trapped in one queue and lower queues starve if upper queues stay busy.\n\n- **Multilevel Feedback Queue (MLFQ)**: Starts newcomers in the highest-priority short-quantum queue assuming they might be fast interactive bursts!\n1. If task A uses its FULL quantum -> it behaves like a CPU hog -> **demote** it down one queue (longer quantum).\n2. If task B yields early for I/O (waiting for disk/network/keyboard) -> it stays high-priority!\n3. **Priority Boost / Aging**: Every `S` milliseconds (e.g., 1 second), boost ALL jobs back to top queue so CPU-bound phases never starve AND processes turning interactive recover instantly!",
            "ar": "تختلف حاجات المهام جذريا: فمحرر النصوص يحتاج استجابة فورية، بينما ضغط الفيديو في الخلفية يطلب إنتاجية طويلة!\n\n- **MLQ الثابتة**: تفصل العمليات دائما في طوابير مستقلة (طابور نظام، طابور تفاعلي، طابور خلفي). عيبها: عدم مرونة الانتقال وتجويع الطوابير السفلى.\n\n- **MLFQ بالتغذية الراجعة**: تضع كل مهمة جديدة في أعلى طابور على أمل أنها تفاعلية سريعة:\n1. إن استهلكت كامل شريحتها دون توقف للإدخال -> تُنزل لطابور أقل ذات شريحة أطول.\n2. إن توقفت مبكرا بانتظار I/O -> تحافظ على أولويتها العالية.\n3. **الترقية الدورية (Priority Boost)**: كل ثانية تقريبا، ترتفع المهام كلها مؤقتا للأعلى لمنع تجويع المهام الطويلة ولمساعدة أي مهمة تحولت لتفاعلية!"
          }
        },
        {
          "id": "sec-os-sched-mlq-summary",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Why Modern Kernels Love MLFQ & CFS Variants",
            "ar": "لماذا تعتمد الأنظمة الحديثة أفكار MLFQ وCFS"
          },
          "content": {
            "en": "Without requiring users to guess CPU burst lengths ahead of time, MLFQ learns behavior empirically: short interactive bursts enjoy ~1ms response while heavy batch work absorbs bulk throughput at lower context-switch rates.",
            "ar": "دون إجبار المبرمج على التنبؤ بزمن التشغيل سلفا، تتعلم MLFQ سلوك كل برنامج عمليا: فتمنح التفاعلية سرعة خاطفة وتمنح العمليات الطويلة كفاءة عالية بتبديلات سياق أقل."
          }
        }
      ]
    },
    {
      "id": "sess-os-sched-comparisons",
      "displayOrder": 8,
      "title": {
        "en": "Scheduling Problem Solving & Trade-off Matrix",
        "ar": "حل مسائل الجدولة والمقارنة الشاملة"
      },
      "description": {
        "en": "Synthesize all CPU schedulers inside a comparative trade-off matrix and practice solving multi-process scheduling problems cleanly.",
        "ar": "ادمج جميع خوارزميات الجدولة في مصفوفة مقارنة شاملة وتدرب على حل مسائل الجدولة المتكاملة بثقة."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Select the optimal CPU scheduler for real-time, desktop UI, and batch workloads.",
          "Verify Gantt timelines checking arrival times, ties, and turnaround/wait formulas."
        ],
        "ar": [
          "اختيار المجدول الأنسب لأنظمة الوقت الحقيقي، الحاسوب الشخصي، ومهام الدفعات.",
          "مراجعة حلول مخططات جانت والتأكد من أوقات الوصول والتساوي."
        ]
      },
      "assessmentQuestionIds": [
        "OS-SCH-E-006"
      ],
      "sections": [
        {
          "id": "sec-os-sched-matrix-summary",
          "type": "theory",
          "isRequired": true,
          "title": {
            "en": "CPU Scheduling Trade-Off Matrix",
            "ar": "مصفوفة المقارنة الشاملة لخوارزميات الجدولة"
          },
          "content": {
            "en": "Quick Exam & Design Cheat-Sheet:\n\n- **FCFS**: Non-preemptive; zero starvation; simple; suffers Convoy Effect & poor response time.\n- **SJF (Non-Preemptive)**: Provably optimal Average Waiting Time for batches; cannot stop long running job; starves long jobs.\n- **SRTF (Preemptive SJF)**: Lowest overall average wait/turnaround even with staggered arrivals; high preemption overhead; starves long jobs.\n- **Priority**: Matches SLA/business tier importance; needs Aging to stop starvation & Priority Inheritance for locks.\n- **Round Robin**: Preemptive with bounded wait `(N-1)*q`; excels at Interactive Response Time; sensitive to quantum `q` sizing.\n- **MLFQ**: Best all-rounder when burst lengths are unknown; balances low response latency and batch efficiency.\n- **Linux CFS (Completely Fair Scheduler)**: Tracks `vruntime` in a Red-Black Tree so every task converges to fair CPU shares cleanly.",
            "ar": "ملخص المقارنة الهندسية والامتحانية:\n\n- **FCFS**: بسيطة بلا تجويع وبلا مقاطعة؛ تعاني من تأثير القافلة وبطء الاستجابة.\n- **SJF**: مثلى في متوسط الانتظار لمهام متزامنة؛ تسبب مجاعة للطويلة ولا تقطع العملية الجارية.\n- **SRTF**: أقل متوسط انتظار مع تباين الوصول؛ كثيرة التبديل وتجوع الطويلة.\n- **الأولوية**: تناسب المهام المتفاوتة الأهمية؛ تشترط الشيخوخة Aging ووراثة الأولوية.\n- **Round Robin**: ممتازة في زمن الاستجابة بعدالة محدودة؛ تعتمد كفاءتها على ضبط الشريحة `q`.\n- **MLFQ**: الحل العملي الشامل عند جهل أزمنة النوبات مسبقا.\n- **مجدول Linux CFS**: يلاحق وقت التشغيل الافتراضي `vruntime` داخل شجرة Red-Black لتحقيق عدالة وتفاعلية دقيقة."
          }
        },
        {
          "id": "sec-os-sched-matrix-pitfalls",
          "type": "pitfalls",
          "isRequired": true,
          "title": {
            "en": "Final Checklist Before Solving Scheduling Problems",
            "ar": "قائمة الفحص الذهبية قبل حل أي مسألة جدولة"
          },
          "pitfalls": [
            {
              "en": "Always check `Arrival Time`! Never schedule a shorter job at t=0 if it hasn't arrived until t=4.",
              "ar": "افحص عمود وقت الوصول دائما! لا تبدأ عملية قصيرة عند الزمن 0 إذا لم تصل إلا عند الزمن 4."
            },
            {
              "en": "When subtracting `Wait = Turnaround - Burst`, subtract the TOTAL burst time, keeping Arrival & Preemptions cleanly accounted.",
              "ar": "عند حساب `الانتظار = الاكتمال - مدة العمل` تذكر أن `الاكتمال = النهاية - الوصول` وبذلك تدخل فترات الانتظار الأولية والمتقطعة كلها تلقائيا."
            }
          ]
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OS-DLAV-H-001"
  ]
})
    ]
  }),
  "concept-os-memory": defineConcept({
    id: "concept-os-memory",
    title: {"en":"Virtual Memory, Paging & File Systems","ar":"الذاكرة الافتراضية ونظام الملفات"},
    description: {"en":"Virtual addressing, MMU, page tables, TLB, page faults, LRU replacement, Inodes & permissions.","ar":"العنونة الافتراضية، الصفحات و TLB، استبدال LRU، وبنية الملفات Inodes."},
    units: [
defineUnit({
  "id": "unit-os-virtual-memory",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Virtual Memory, Paging & File Systems",
    "ar": "الذاكرة الافتراضية والصفحات ونظام الملفات"
  },
  "description": {
    "en": "MMU page translation, Page Fault demand paging, LRU vs FIFO, Inodes, and Unix permissions.",
    "ar": "جداول الصفحات، أخطاء الصفحات، سياسة LRU، وبنية Inodes والصلاحيات."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 55,
  "tags": [
    "os",
    "virtual-memory",
    "paging",
    "file-systems"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-os-processes-threads"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Trace Virtual -> Physical translation through Page Tables and the hardware TLB.",
      "Explain Demand Paging & Page Faults plus why LRU avoids Belady's Anomaly.",
      "Separate File Inode metadata from Directory Entries and interpret `chmod` octal permissions."
    ],
    "ar": [
      "تتبع ترجمة العنوان الافتراضي إلى فيزيائي عبر جدول الصفحات و TLB.",
      "فهم Page Fault وأفضلية LRU على FIFO.",
      "فهم بنية Inode ونظام صلاحيات الملفات في Linux."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "memory-heap-visualizer"
  ],
  "externalReferences": [
    {
      "title": "OSTEP: Paging, TLBs & Beyond Physical Memory",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      "type": "documentation",
      "source": "OSTEP",
      "category": "Operating Systems",
      "language": "en",
      "description": {
        "en": "Virtual address translation, multi-level page tables, and swapping.",
        "ar": "ترجمة العناوين وجداول الصفحات والذاكرة الافتراضية."
      }
    },
    {
      "title": "roadmap.sh: Virtual Memory & File Systems",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "OS",
      "language": "en",
      "description": {
        "en": "MMU translation, page replacement, and Unix inodes.",
        "ar": "ترجمة العناوين الافتراضية ونظم الملفات."
      }
    },
    {
      "title": "CS50: Memory Layout & Systems Foundations",
      "url": "https://cs50.harvard.edu/x/",
      "type": "article",
      "source": "Harvard CS50",
      "category": "Systems",
      "language": "en",
      "description": {
        "en": "Connecting pointers cleanly to virtual address translation.",
        "ar": "ربط المؤشرات بمفاهيم الذاكرة الافتراضية."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-os-vm-paging-tables",
      "displayOrder": 1,
      "title": {
        "en": "Demand Paging & Multi-Level Page Tables",
        "ar": "الصفحات عند الطلب وجداول الصفحات متعددة المستويات"
      },
      "description": {
        "en": "Focused session covering Demand Paging & Multi-Level Page Tables inside Virtual Memory, Paging & File Systems.",
        "ar": "جلسة مركزة تغطي الصفحات عند الطلب وجداول الصفحات متعددة المستويات ضمن وحدة الذاكرة الافتراضية والصفحات ونظام الملفات."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace Virtual -> Physical translation through Page Tables and the hardware TLB."
        ],
        "ar": [
          "تتبع ترجمة العنوان الافتراضي إلى فيزيائي عبر جدول الصفحات و TLB."
        ]
      },
      "externalReferences": [
        {
          "title": "OSTEP: Paging, TLBs & Beyond Physical Memory",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
          "type": "documentation",
          "source": "OSTEP",
          "category": "Operating Systems",
          "language": "en",
          "description": {
            "en": "Virtual address translation, multi-level page tables, and swapping.",
            "ar": "ترجمة العناوين وجداول الصفحات والذاكرة الافتراضية."
          }
        },
        {
          "title": "roadmap.sh: Virtual Memory & File Systems",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "OS",
          "language": "en",
          "description": {
            "en": "MMU translation, page replacement, and Unix inodes.",
            "ar": "ترجمة العناوين الافتراضية ونظم الملفات."
          }
        },
        {
          "title": "CS50: Memory Layout & Systems Foundations",
          "url": "https://cs50.harvard.edu/x/",
          "type": "article",
          "source": "Harvard CS50",
          "category": "Systems",
          "language": "en",
          "description": {
            "en": "Connecting pointers cleanly to virtual address translation.",
            "ar": "ربط المؤشرات بمفاهيم الذاكرة الافتراضية."
          }
        }
      ],
      "assessmentQuestionIds": [
        "OS-MEM-H-001"
      ],
      "sections": [
        {
          "id": "sec-vm-theory",
          "type": "theory",
          "title": {
            "en": "Paging, Page Faults, Replacement Policies & Inodes",
            "ar": "تقسيم الصفحات، خطأ الصفحة، و Inodes"
          },
          "isRequired": true,
          "content": {
            "en": "• Paging chops virtual address spaces into 4KB pages mapped to any physical RAM frame (ending External Fragmentation), cached by the TLB.\n• Page Fault: Accessing an unmapped valid page traps to the OS kernel to load it from disk; LRU evicts stalest pages safely without Belady's Anomaly.\n• File Systems: Directory entries link names -> Inode numbers; the Inode stores size, permissions (`chmod 750` = rwx/r-x/---), and block pointers.\n\n### MMU Translation, TLB Hits, Demand Paging & Filesystems\n- Programs operate strictly in **Virtual Addresses**, divided into fixed `4 KB` **Pages** mapped via **Page Tables** to scattered physical **Frames** in RAM.\n- The hardware **TLB Cache** keeps hot virtual-to-physical mappings fast; cache misses on unmapped demand pages trigger reversible **Page Faults** loading from SSD transparently.\n- On POSIX filesystems, every file tracks metadata/block pointers inside an **Inode**, enforcing `rwx` (`4/2/1`) bits for Owner/Group/Others.",
            "ar": "• يقسم الـ Paging الذاكرة إلى صفحات 4KB تلغي التجزئة الخارجية وتُسرّع بـ TLB.\n• عند طلب صفحة غير موجودة في RAM يقع Page Fault فيجلبها النظام من القرص؛ وتستبدل LRU أقدم الصفحات استخداماً.\n• يخزن Inode بيانات الملف وصلاحياته (مثل `chmod 750`) بمعزل عن اسم الملف.\n\n### ترجمة العناوين بالـ MMU وذاكرة TLB ونظم الملفات\n- تتعامل البرامج بعناوين افتراضية مقسمة لصفحات (`4 KB`) يترجمها جدول الصفحات لإطارات في الذاكرة الفعلية.\n- تحفظ ذاكرة **TLB** أحدث الترجمات لتسريع الوصول، بينما يجلب `Page Fault` الصفحات غير المحملة من القرص عند الطلب.\n- تحفظ نظم ملفات Unix البيانات الوصفية ومواقع الكتل في **Inode** وتضبط الصلاحيات بثلاثيات `rwx` (`4/2/1`)."
          },
          "questions": [
            {
              "id": "q-vm-segfault",
              "question": {
                "en": "Does EVERY Page Fault crash the program with a Segmentation Fault?",
                "ar": "هل يسبب كل Page Fault انهيار البرنامج بـ Segmentation Fault؟"
              },
              "options": [
                {
                  "id": "yes",
                  "text": {
                    "en": "Yes, always fatal",
                    "ar": "نعم دائماً"
                  }
                },
                {
                  "id": "tlb",
                  "text": {
                    "en": "Only when TLB misses",
                    "ar": "عند فقدان TLB فقط"
                  }
                },
                {
                  "id": "no",
                  "text": {
                    "en": "No! Minor/Major Page Faults for valid swapped-out pages are silently resolved by the OS; invalid unmapped addresses raise SIGSEGV",
                    "ar": "لا! إذا كانت الصفحة صالحة لكنها على القرص يحملها النظام بصمت؛ أما العناوين غير المصرح بها فتطلق Segmentation Fault"
                  }
                }
              ],
              "correctAnswerId": "no",
              "explanation": {
                "en": "Demand paging treats normal page faults as routine disk/copy-on-write loading events!",
                "ar": "يُعد Page Fault آلية طبيعية لتحميل الذاكرة عند الطلب متى كان العنوان قانونياً."
              }
            }
          ]
        },
        {
          "id": "sec-vm-mechanics",
          "type": "theory",
          "title": {
            "en": "MMU Translation, TLB Hit Speedup & Demand Paging / Thrashing",
            "ar": "وحدة MMU وذاكرة TLB السريعة وظاهرة الـ Thrashing"
          },
          "isRequired": true,
          "content": {
            "en": "Virtual Memory grants every process an isolated private address sandbox mapped safely onto physical RAM frames:\n\n1. TLB (Translation Lookaside Buffer): Because reading a multi-level page table from RAM on every memory access doubles memory latency, the MMU caches hot Virtual->Physical page translations inside an ultra-fast hardware TLB.\n2. Page Fault Handling: Reading an unmapped valid page raises a hardware trap; the OS loads the missing 4KB page from SSD Swap cleanly and resumes execution.\n3. Thrashing Danger: When combined active processes demand MORE working-set RAM than physical hardware owns, the OS wastes 99% of time swapping pages to disk rather than advancing work!\n\n### MMU Translation, TLB Hits, Demand Paging & Filesystems\n- Programs operate strictly in **Virtual Addresses**, divided into fixed `4 KB` **Pages** mapped via **Page Tables** to scattered physical **Frames** in RAM.\n- The hardware **TLB Cache** keeps hot virtual-to-physical mappings fast; cache misses on unmapped demand pages trigger reversible **Page Faults** loading from SSD transparently.\n- On POSIX filesystems, every file tracks metadata/block pointers inside an **Inode**, enforcing `rwx` (`4/2/1`) bits for Owner/Group/Others.",
            "ar": "توفر الذاكرة الافتراضية لكل عملية مساحة معنونة خاصة معزولة تُترجم لإطارات في RAM:\n\n1. مخبأ TLB: يسرّع الترجمة بحفظ تطابقات الصفحات النشطة داخل المعالج دون مراجعة جدول الصفحات البطيء كل مرة.\n2. خطأ الصفحة (Page Fault): إذا احتاج البرنامج صفحة مفرغة للقرص يحمّلها النظام من Swap ويعيد التشغيل بسلاسة.\n3. ظاهرة الـ Thrashing: إذا تجاوز مجموع حاجة البرامج سعة RAM الفعلية يتعطل النظام في نقل الصفحات ذهاباً وإياباً بين الذاكرة والقرص.\n\n### ترجمة العناوين بالـ MMU وذاكرة TLB ونظم الملفات\n- تتعامل البرامج بعناوين افتراضية مقسمة لصفحات (`4 KB`) يترجمها جدول الصفحات لإطارات في الذاكرة الفعلية.\n- تحفظ ذاكرة **TLB** أحدث الترجمات لتسريع الوصول، بينما يجلب `Page Fault` الصفحات غير المحملة من القرص عند الطلب.\n- تحفظ نظم ملفات Unix البيانات الوصفية ومواقع الكتل في **Inode** وتضبط الصلاحيات بثلاثيات `rwx` (`4/2/1`)."
          },
          "questions": [
            {
              "id": "q-vm-thrashing",
              "question": {
                "en": "What causes OS Virtual Memory **Thrashing**, where CPU utilization collapses despite dozens of open apps?",
                "ar": "ما سبب ظاهرة **الاهتزاز (Thrashing)** التي ينهار معها أداء المعالج عند فتح برامج ضخمة تتجاوز سعة RAM؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Combined active working sets exceed physical RAM, forcing constant slow disk page swaps",
                    "ar": "لأن مجموع ما تحتاجه البرامج النشطة يفوق الذاكرة الفعلية RAM فتُستنزف كل الطاقة في نقل الصفحات مع القرص"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "CPUs overheat at 4KB page bounds",
                    "ar": "ارتفاع حرارة المعالج عند صفحات 4KB"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "TLB hits become too fast",
                    "ar": "زيادة سرعة TLB أكثر من اللازم"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Adding RAM or reducing active process concurrency relieves thrashing immediately.",
                "ar": "زيادة الذاكرة الفعلية أو تقليل العمليات المتنافسة يوقف النقل المفرط بين RAM والقرص."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-os-vm-tlb-faults",
      "displayOrder": 2,
      "title": {
        "en": "Translation Lookaside Buffer (TLB) & Page Faults",
        "ar": "ذاكرة TLB السريعة ومعالجة أعطال الصفحات"
      },
      "description": {
        "en": "Focused session covering Translation Lookaside Buffer (TLB) & Page Faults inside Virtual Memory, Paging & File Systems.",
        "ar": "جلسة مركزة تغطي ذاكرة TLB السريعة ومعالجة أعطال الصفحات ضمن وحدة الذاكرة الافتراضية والصفحات ونظام الملفات."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain Demand Paging & Page Faults plus why LRU avoids Belady's Anomaly."
        ],
        "ar": [
          "فهم Page Fault وأفضلية LRU على FIFO."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-VM-101",
        "EXP-VM-103"
      ],
      "sections": [
        {
          "id": "sec-vm-code",
          "type": "code",
          "title": {
            "en": "Address Translation & Unix File Permissions",
            "ar": "ترجمة العناوين وصلاحيات الملفات في Linux"
          },
          "isRequired": true,
          "content": {
            "en": "### Address Arithmetic & File Modes in Action\n- Trace dividing a 4KB offset (`virtual_addr / 4096` = Page#, `virtual_addr % 4096` = Offset) alongside POSIX permission octals (`chmod 750 = rwxr-x---`).\n- Open the **Memory & Heap Lab** below to reinforce virtual stack vs dynamic heap pointers!",
            "ar": "### حساب الصفحات وصلاحيات الملفات عملياً\n- تقسم القسمة على 4096 العنوان إلى رقم الصفحة والإزاحة داخلها.\n- اختبر نموذج Stack و Heap في **محاكي الذاكرة** بالأسفل لتعزيز فهم العناوين."
          },
          "codeLanguage": "bash",
          "codeExplanation": {
            "en": "Paging splits addresses into a fixed offset within 4KB frames and a page index translated via TLB/Page Table. Unix `chmod` assigns bitmasks `r=4,w=2,x=1` per user class.",
            "ar": "يقسّم الـ Paging العنوان إلى رقم صفحة يترجم عبر TLB/جدول الصفحات وإزاحة داخل الصفحة. أما أمر `chmod` فيحدد الصلاحيات بثلاث خانات ثمانية للمالك والمجموعة والآخرين."
          },
          "expectedOutput": "Physical Frame 9 + Offset 0x405 | -rwxr-x--- deploy.sh",
          "questions": [
            {
              "id": "q-vm-chmod",
              "question": {
                "en": "What permission string corresponds to `chmod 640 config.env`?",
                "ar": "ما الصلاحية الموافقة للأمر `chmod 640 config.env`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "r--r--r-- (Read-only for everyone)",
                    "ar": "r--r--r-- (قراءة فقط للجميع)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "rw-r----- (Owner read/write, Group read, Others none)",
                    "ar": "rw-r----- (قراءة وكتابة للمالك، قراءة للمجموعة، لا شيء للآخرين)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "rwxrwxrwx (Full access for everyone)",
                    "ar": "rwxrwxrwx (صلاحية كاملة للجميع)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "6 = 4+2 (rw-), 4 = 4 (r--), 0 = (---).",
                "ar": "الرقم 6 يساوي 4+2 (قراءة وكتابة)، و4 تعني قراءة فقط، و0 تعني بدون صلاحية."
              }
            }
          ]
        },
        {
          "id": "sec-vm-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Virtual Stack & Dynamic Heap Addressing Lab",
            "ar": "المختبر التفاعلي لعنونة الذاكرة الافتراضية و Heap"
          },
          "isRequired": true,
          "interactiveModuleId": "memory-heap-visualizer",
          "content": {
            "en": "### Guided Lab: Stack Frames, Heap Blocks & Dangling Pointers\nAllocate objects dynamically on the Heap, dereference `*ptr` mutations directly, and witness dangling pointers after premature free.\n\n**Experiments to Run:**\n1. Click **Allocate Heap** to store a dynamic block address in a Stack pointer.\n2. Click **Mutate *ptr** to see indirect in-place Heap modification without copying.\n3. Click **Free Heap** and notice the warning when Stack pointers remain dangling.",
            "ar": "### المعمل التفاعلي: مقارنة Stack و Heap والمؤشرات\nاحجز كتلاً ديناميكية في الـ Heap وعدّلها عبر المؤشر `*ptr` واكتشف خطر المؤشر المعلق.\n\n**تجارب مقترحة:**\n1. اضغط حجز Heap لملاحظة العنوان الجديد وتخزينه في Stack.\n2. عدّل القيمة عبر المؤشر لتشاهد التعديل المباشر في نفس العنوان.\n3. حرّر الكتلة ولاحظ تحذير Dangling Pointer."
          }
        }
      ]
    },
    {
      "id": "sess-os-vm-replacement-thrashing",
      "displayOrder": 3,
      "title": {
        "en": "FIFO, LRU, Belady's Anomaly & Working-Set Thrashing",
        "ar": "خوارزميات الاستبدال وشذوذ بيلادي وظاهرة Thrashing"
      },
      "description": {
        "en": "Focused session covering FIFO, LRU, Belady's Anomaly & Working-Set Thrashing inside Virtual Memory, Paging & File Systems.",
        "ar": "جلسة مركزة تغطي خوارزميات الاستبدال وشذوذ بيلادي وظاهرة Thrashing ضمن وحدة الذاكرة الافتراضية والصفحات ونظام الملفات."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Separate File Inode metadata from Directory Entries and interpret `chmod` octal permissions."
        ],
        "ar": [
          "فهم بنية Inode ونظام صلاحيات الملفات في Linux."
        ]
      },
      "assessmentQuestionIds": [
        "OS-VM-M-003",
        "OS-PAGEREPL-M-001",
        "EXP-VM-102"
      ],
      "sections": [
        {
          "id": "sec-vm-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Random Access Destroying TLB Locality & World-Writable `777` Files",
            "ar": "أخطاء شائعة: إضعاف TLB ومنح تصاريح `chmod 777`"
          },
          "isRequired": true,
          "content": {
            "en": "Never deploy application secrets or scripts with `chmod 777` (world read/write/execute); enforce Principle of Least Privilege (`chmod 600` for private keys, `750` for executables).\n\n### Thrashing & File Security Traps\n- Exceeding physical RAM working sets causes **Thrashing**, stalling CPU throughput under endless disk page-swap I/O.\n- Avoid `chmod 777` world-writable scripts on servers; limit permissions strictly to least privilege (`640`/`750`).",
            "ar": "إعطاء تصريح `chmod 777` للملفات والمفاتيح ثغرة أمنية خطيرة؛ التزم دائماً بأقل صلاحية لازمة مثل `600` للمفاتيح السرية.\n\n### أخطاء التزاحم وصلاحيات الملفات\n- استهلاك كامل الذاكرة الفيزيائية يدفع النظام إلى Thrashing ينهار عنده الأداء تماماً.\n- تجنب منح `777` للجميع؛ طبّق مبدأ أقل صلاحية لازمة (`640`/`750`)."
          },
          "questions": [
            {
              "id": "q-vm-least-priv",
              "question": {
                "en": "Which Unix permission restricts a private `.env` API secret file so ONLY the file owner can read/write it (`rw-------`)?",
                "ar": "أي رمز صلاحيات في Linux يسمح لمالك الملف فقط بالقراءة والكتابة (`rw-------`) ويحجب البقية لحماية `.env`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "chmod 777",
                    "ar": "chmod 777"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "chmod 600",
                    "ar": "chmod 600"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "chmod 444",
                    "ar": "chmod 444"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`6` = read(4)+write(2) for owner, `0` = zero access for group/others.",
                "ar": "الرقم `6` (قراءة + كتابة) للمالك، وصفر لبقية المستخدمين والمجموعة."
              }
            }
          ]
        },
        {
          "id": "sec-os-virtual-memory-summary",
          "type": "summary",
          "title": {
            "en": "Virtual Memory, Paging & File Systems: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: الذاكرة الافتراضية والصفحات ونظام الملفات"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Trace Virtual -> Physical translation through Page Tables and the hardware TLB.\n- Explain Demand Paging & Page Faults plus why LRU avoids Belady's Anomaly.\n- Separate File Inode metadata from Directory Entries and interpret `chmod` octal permissions.\n\n### Applied Drill\nFor 4KB (`4096`-byte) pages, compute Page Number and Page Offset for virtual byte address `10,000` (`page = 2, offset = 1808`), and decode `chmod 640` permissions.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تتبع ترجمة العنوان الافتراضي إلى فيزيائي عبر جدول الصفحات و TLB.\n- فهم Page Fault وأفضلية LRU على FIFO.\n- فهم بنية Inode ونظام صلاحيات الملفات في Linux.\n\n### تمرين تطبيقي\nلصفحات بحجم `4096` بايت، أوجد رقم الصفحة والإزاحة للعنوان `10,000` ثم فك شفرة الصلاحية `chmod 640`."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OS-PAGE-M-001",
    "OS-SEG-E-001",
    "OS-FS-E-002",
    "OS-PERM-E-001",
    "OS-VM-E-002",
    "OS-VM-M-004",
    "OS-VM-H-005",
    "OS-VM-E-006",
    "EXP-VM-104"
  ]
})
    ]
  }),
  "concept-networking": defineConcept({
    id: "concept-networking",
    title: {"en":"Computer Networking & Web Stack","ar":"شبكات الحاسوب وبروتوكولات الويب"},
    description: {"en":"OSI & TCP/IP layers, MAC/ARP, IP subnetting, TCP vs UDP, congestion control, DNS, HTTP & TLS.","ar":"طبقات OSI و TCP/IP، العنونة والشبكات الفرعية، TCP مقابل UDP، وبروتوكولات DNS و HTTPS."},
    units: [
defineUnit({
  "id": "unit-networking-protocols",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "OSI/TCP-IP Stack, IP Routing, Subnetting & TCP/UDP",
    "ar": "طبقات الشبكة، التوجيه، TCP و UDP"
  },
  "description": {
    "en": "Packet encapsulation, ARP L2/L3 resolution, CIDR `/26` subnetting, TTL loops, and TCP reliability vs UDP speed.",
    "ar": "تغليف الحزم، بروتوكول ARP، حساب الشبكات الفرعية CIDR، ومقارنة TCP و UDP."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 55,
  "tags": [
    "networking",
    "tcp",
    "udp",
    "osi"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-internet-web-basics"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Map OSI 7 layers and TCP/IP 4 layers accurately with their protocol headers.",
      "Calculate CIDR subnet host counts and trace ARP + IP TTL forwarding.",
      "Compare TCP (reliable ordered congestion-controlled) vs UDP (low-latency)."
    ],
    "ar": [
      "الربط بين طبقات OSI و TCP/IP وما تحمله كل طبقة.",
      "حساب عدد عناوين الأجهزة في الشبكات الفرعية CIDR.",
      "اختيار TCP أو UDP حسب متطلبات الموثوقية مقابل زمن الاستجابة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "network-packet-visualizer"
  ],
  "externalReferences": [
    {
      "title": "roadmap.sh: Computer Networking & OSI",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Networking",
      "language": "en",
      "description": {
        "en": "Protocol encapsulation, TCP/UDP, IP routing, and DNS.",
        "ar": "طبقات الشبكة وبروتوكولات النقل والعنونة."
      }
    },
    {
      "title": "Beej's Guide to Network Programming",
      "url": "https://beej.us/guide/bgnet/",
      "type": "documentation",
      "source": "Beej's Guide",
      "category": "Sockets & TCP/IP",
      "language": "en",
      "description": {
        "en": "Legendary practical guide to TCP/UDP sockets and byte streams.",
        "ar": "المرجع العملي الأشهر لبرمجة الشبكات و TCP/UDP."
      }
    },
    {
      "title": "MDN: How Networks Transport Web Traffic",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
      "type": "documentation",
      "source": "MDN",
      "category": "Networking",
      "language": "en",
      "description": {
        "en": "How TCP streams, IP packets, and DNS link clients and APIs.",
        "ar": "نقل حزم الشبكة واتصالات TCP و DNS."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-net-layered-why",
      "displayOrder": 1,
      "title": {
        "en": "Protocol Layering Principles & Network Edges",
        "ar": "فلسفة تقسيم البروتوكولات إلى طبقات وأطراف الشبكة"
      },
      "description": {
        "en": "Focused session covering Protocol Layering Principles & Network Edges inside OSI/TCP-IP Stack, IP Routing, Subnetting & TCP/UDP.",
        "ar": "جلسة مركزة تغطي فلسفة تقسيم البروتوكولات إلى طبقات وأطراف الشبكة ضمن وحدة طبقات الشبكة، التوجيه، TCP و UDP."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Map OSI 7 layers and TCP/IP 4 layers accurately with their protocol headers."
        ],
        "ar": [
          "الربط بين طبقات OSI و TCP/IP وما تحمله كل طبقة."
        ]
      },
      "externalReferences": [
        {
          "title": "roadmap.sh: Computer Networking & OSI",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Networking",
          "language": "en",
          "description": {
            "en": "Protocol encapsulation, TCP/UDP, IP routing, and DNS.",
            "ar": "طبقات الشبكة وبروتوكولات النقل والعنونة."
          }
        },
        {
          "title": "Beej's Guide to Network Programming",
          "url": "https://beej.us/guide/bgnet/",
          "type": "documentation",
          "source": "Beej's Guide",
          "category": "Sockets & TCP/IP",
          "language": "en",
          "description": {
            "en": "Legendary practical guide to TCP/UDP sockets and byte streams.",
            "ar": "المرجع العملي الأشهر لبرمجة الشبكات و TCP/UDP."
          }
        },
        {
          "title": "MDN: How Networks Transport Web Traffic",
          "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
          "type": "documentation",
          "source": "MDN",
          "category": "Networking",
          "language": "en",
          "description": {
            "en": "How TCP streams, IP packets, and DNS link clients and APIs.",
            "ar": "نقل حزم الشبكة واتصالات TCP و DNS."
          }
        }
      ],
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-net-theory",
          "type": "theory",
          "title": {
            "en": "Layer Encapsulation, Subnetting & Transport Protocols",
            "ar": "التغليف الشبكي والشبكات الفرعية وبروتوكولات النقل"
          },
          "isRequired": true,
          "content": {
            "en": "Packets encapsulate outward down the stack: Application Payload -> Transport Segment (TCP/UDP Port) -> Network Packet (Src/Dst IP + TTL) -> Data Link Frame (MAC via ARP + CRC). TCP ensures reliable ordered streams with 3-way SYN/SYN-ACK/ACK handshake and AIMD congestion control; UDP sends connectionless datagrams for video/games/DNS.\n\n### Layered Encapsulation, Subnetting & TCP vs UDP\n- **Encapsulation:** App data wraps inside `TCP/UDP Segment` -> `IP Packet` -> `Ethernet Frame` across 4 TCP/IP layers.\n- **TCP:** Reliable, ordered byte-stream starting with 3-way handshake (`SYN`, `SYN-ACK`, `ACK`) plus congestion & flow control  -  ideal for HTTP APIs & SQL DBs.\n- **UDP:** Minimal header, zero handshake/retransmit stalls  -  ideal for DNS lookups, VoIP, and real-time multiplayer state.",
            "ar": "تُغلّف البيانات عبر الطبقات: التطبيقات -> النقل (المنافذ في TCP/UDP) -> الشبكة (عناوين IP و TTL) -> ربط البيانات (عناوين MAC عبر ARP).\nيوفر TCP الموثوقية والتحكم بالازدحام، بينما يفضل UDP السرعة للبث والألعاب.\n\n### تغليف الطبقات، الشبكات الفرعية، و TCP مقابل UDP\n- **التغليف:** تُغلف بيانات التطبيق برأس TCP ثم IP ثم إطار الإيثرنت عبر الطبقات الأربع.\n- **TCP:** قناة موثوقة ومرتبة تبدأ بمصافحة ثلاثية وتضبط التدفق والازدحام (مثالي للويب وقواعد البيانات).\n- **UDP:** سريع دون مصافحة أو إعادة إرسال (مثالي لـ DNS والبث والألعاب الحية)."
          },
          "questions": [
            {
              "id": "q-net-hs",
              "question": {
                "en": "What are the three messages exchanged in TCP's connection-establishment handshake?",
                "ar": "ما هي الرسائل الثلاث المتبادلة لبدء اتصال TCP (Three-Way Handshake)؟"
              },
              "options": [
                {
                  "id": "syn",
                  "text": {
                    "en": "SYN -> SYN-ACK -> ACK",
                    "ar": "SYN -> SYN-ACK -> ACK"
                  }
                },
                {
                  "id": "get",
                  "text": {
                    "en": "GET -> POST -> 200 OK",
                    "ar": "GET -> POST -> 200 OK"
                  }
                },
                {
                  "id": "arp",
                  "text": {
                    "en": "DNS -> ARP -> FIN",
                    "ar": "DNS -> ARP -> FIN"
                  }
                }
              ],
              "correctAnswerId": "syn",
              "explanation": {
                "en": "SYN synchronizes client sequence numbers, SYN-ACK acknowledges & syncs server sequence numbers, and ACK confirms establishment.",
                "ar": "تُزامن SYN و SYN-ACK و ACK أرقام التسلسل في كلا الاتجاهين قبل إرسال أي بيانات."
              }
            }
          ]
        },
        {
          "id": "sec-net-mechanics",
          "type": "theory",
          "title": {
            "en": "TCP 3-Way Handshake, Flow Control & IPv4/CIDR Subnetting",
            "ar": "مصافحة TCP الثلاثية والتحكم بالتدفق وتقسيم الشبكات CIDR"
          },
          "isRequired": true,
          "content": {
            "en": "Reliable communication splits cleanly across OSI/TCP-IP protocol encapsulation:\n\n1. TCP 3-Way Handshake (`SYN -> SYN-ACK -> ACK`): Synchronizes sequence numbers and confirms bidirectional readiness before sending HTTP/database streams; checksums, sequence ordering, and retransmissions recover dropped packets seamlessly.\n2. UDP Stateless Datagrams: Skips handshake and ACKs, trading guaranteed delivery for minimal jitter latency (ideal for voice calls, DNS queries, and live multiplayer games!).\n3. CIDR Subnet Masks (`192.168.1.0/24`): `/24` locks the leftmost 24 network bits, leaving 8 host bits (`2^8 - 2 = 254` assignable host IPs excluding network/broadcast addresses).\n\n### Layered Encapsulation, Subnetting & TCP vs UDP\n- **Encapsulation:** App data wraps inside `TCP/UDP Segment` -> `IP Packet` -> `Ethernet Frame` across 4 TCP/IP layers.\n- **TCP:** Reliable, ordered byte-stream starting with 3-way handshake (`SYN`, `SYN-ACK`, `ACK`) plus congestion & flow control  -  ideal for HTTP APIs & SQL DBs.\n- **UDP:** Minimal header, zero handshake/retransmit stalls  -  ideal for DNS lookups, VoIP, and real-time multiplayer state.",
            "ar": "تُبنى موثوقية الشبكة بتقسيم المهام عبر الطبقات:\n\n1. مصافحة TCP الثلاثية (`SYN -> SYN-ACK -> ACK`): تؤسس قناة مرتبة ومضمونة تعيد إرسال الحزم الضائعة.\n2. بروتوكول UDP: أسرع وأخف بدون مصافحة أو إعادة إرسال؛ مثالي للألعاب الحية والمكالمات الصوتية وDNS.\n3. قناع الشبكة CIDR مثل `/24`: يثبت أول 24 بت كعنوان شبكة ويترك 8 بتات للعناوين الفرعية (`254` جهازاً فعلياً).\n\n### تغليف الطبقات، الشبكات الفرعية، و TCP مقابل UDP\n- **التغليف:** تُغلف بيانات التطبيق برأس TCP ثم IP ثم إطار الإيثرنت عبر الطبقات الأربع.\n- **TCP:** قناة موثوقة ومرتبة تبدأ بمصافحة ثلاثية وتضبط التدفق والازدحام (مثالي للويب وقواعد البيانات).\n- **UDP:** سريع دون مصافحة أو إعادة إرسال (مثالي لـ DNS والبث والألعاب الحية)."
          },
          "questions": [
            {
              "id": "q-net-cidr-hosts",
              "question": {
                "en": "How many usable host IPv4 addresses exist inside a `/24` subnet (`255.255.255.0`), excluding network and broadcast addresses?",
                "ar": "كم عنوان مضيف فعلي قابل للاستخدام يتاح في شبكة فرعية `/24` بعد استثناء عنوان الشبكة وعنوان البث Broadcast؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "254 hosts (`2^8 - 2`)",
                    "ar": "254 عنواناً (`2^8 - 2`)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "24 hosts",
                    "ar": "24 عنواناً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "1024 hosts",
                    "ar": "1024 عنواناً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "With `32 - 24 = 8` host bits, 256 addresses exist minus `.0` (network) and `.255` (broadcast) = 254 hosts.",
                "ar": "8 بتات تعطي 256 احتمالاً نطرح منها عنوان البداية والبث ليتبقى 254."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-net-osi-tcpip",
      "displayOrder": 2,
      "title": {
        "en": "OSI 7-Layer Model vs TCP/IP 4-Layer Suite",
        "ar": "نموذج OSI السباعي مقابل حزمة TCP/IP الرباعية"
      },
      "description": {
        "en": "Focused session covering OSI 7-Layer Model vs TCP/IP 4-Layer Suite inside OSI/TCP-IP Stack, IP Routing, Subnetting & TCP/UDP.",
        "ar": "جلسة مركزة تغطي نموذج OSI السباعي مقابل حزمة TCP/IP الرباعية ضمن وحدة طبقات الشبكة، التوجيه، TCP و UDP."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Calculate CIDR subnet host counts and trace ARP + IP TTL forwarding."
        ],
        "ar": [
          "حساب عدد عناوين الأجهزة في الشبكات الفرعية CIDR."
        ]
      },
      "assessmentQuestionIds": [
        "NW-OSI-E-001",
        "NW-PRT-M-004"
      ],
      "sections": [
        {
          "id": "sec-net-code",
          "type": "code",
          "title": {
            "en": "Inspecting Listening Sockets, Ports & Routes from Terminal",
            "ar": "فحص المنافذ المفتوحة والاتصالات الشبكية عملياً"
          },
          "isRequired": true,
          "content": {
            "en": "### Inspecting Live Network Interfaces & CIDR Subnetting\n- Check CIDR masks like `192.168.1.0/24`: 24 fixed network bits + 8 host bits (`2^8 - 2 = 254` usable hosts excluding network `.0` and broadcast `.255`).\n- Trace packet wrapping interactively in the **Packet Encapsulation Visualizer** below!",
            "ar": "### فحص المنافذ والشبكات الفرعية CIDR\n- القناع `/24` يترك 8 بتات للمضيفين أي `254` عنواناً صالحاً باستبعاد عنوان الشبكة والبث.\n- تتبّع تغليف الحزم في **محاكي حزم الشبكة** بالأسفل."
          },
          "codeLanguage": "bash",
          "codeExplanation": {
            "en": "Transport ports multiplex distinct services on one single IP (`127.0.0.1:5058` for API vs `127.0.0.1:5432` for PostgreSQL).",
            "ar": "تُميَّز الخدمات العاملة على الجهاز الواحد برقم المنفذ (Port) مثل 5058 للخادم و5432 لقاعدة البيانات."
          },
          "expectedOutput": "Connection to 127.0.0.1 port 5058 [tcp/*] succeeded!",
          "questions": [
            {
              "id": "q-net-ports",
              "question": {
                "en": "Which Layer-4 protocol header carries source and destination **Port Numbers** (like `443` or `5432`)?",
                "ar": "أي طبقة ومؤشر في حزمة الشبكة يحمل **رقم المنفذ Port** مثل `443` أو `5432`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Data Link Layer MAC header",
                    "ar": "عنوان MAC في طبقة الربط"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Transport Layer (TCP / UDP)",
                    "ar": "طبقة النقل Transport Layer (TCP / UDP)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Physical cable voltage",
                    "ar": "الإشارة الكهربائية الفيزيائية"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "IP routes packets to machines across hosts; Transport Layer ports route streams to exact listening applications.",
                "ar": "عنوان IP يوصل الحزمة للجهاز الصحيح، ورقم المنفذ في طبقة النقل يوصلها للتطبيق المقصود."
              }
            }
          ]
        },
        {
          "id": "sec-net-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Packet Encapsulation & Protocol Lab",
            "ar": "مختبر حزم الشبكة والمصافحة الثلاثية التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Packet Lifecycle (DNS -> TCP/TLS -> HTTP)\nFollow how application payloads wrap in TCP headers, IP headers, and link frames before routing across hops.\n\n**Experiments to Run:**\n1. Trigger a packet hop and inspect DNS resolution before the TCP 3-way handshake (`SYN`, `SYN-ACK`, `ACK`).\n2. Compare Connection Setup latency vs HTTP payload transfer.\n3. Observe encapsulation layers adding/stripping headers at sender and receiver.",
            "ar": "### المعمل التفاعلي: رحلة الحزمة (DNS -> TCP -> HTTP)\nراقب كيف تغلّف بيانات الطلب بطبقات TCP و IP وتنتقل بين المضيف والخادم.\n\n**تجارب مقترحة:**\n1. راقب استعلام DNS قبل بدء مصافحة TCP الثلاثية (`SYN`, `SYN-ACK`, `ACK`).\n2. قارن تأخير تأسيس الاتصال بزمن نقل البيانات الفعلية.\n3. تتبّع إضافة وإزالة الرؤوس عند المرسل والمستقبل."
          },
          "interactiveModuleId": "network-packet-visualizer"
        }
      ]
    },
    {
      "id": "sess-net-encap-delays",
      "displayOrder": 3,
      "title": {
        "en": "Encapsulation Headers & Transmission/Propagation Delays",
        "ar": "تغليف الترويسات ومكونات التأخير والإنتاجية"
      },
      "description": {
        "en": "Focused session covering Encapsulation Headers & Transmission/Propagation Delays inside OSI/TCP-IP Stack, IP Routing, Subnetting & TCP/UDP.",
        "ar": "جلسة مركزة تغطي تغليف الترويسات ومكونات التأخير والإنتاجية ضمن وحدة طبقات الشبكة، التوجيه، TCP و UDP."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare TCP (reliable ordered congestion-controlled) vs UDP (low-latency)."
        ],
        "ar": [
          "اختيار TCP أو UDP حسب متطلبات الموثوقية مقابل زمن الاستجابة."
        ]
      },
      "assessmentQuestionIds": [
        "NW-CONC-E-001",
        "PRE-WEB-M-004",
        "PRE-WEB-H-006",
        "NW-FTP-E-001",
        "EXP-WEB-104",
        "EXP-NW-101",
        "EXP-NW-102",
        "EXP-NW-103"
      ],
      "sections": [
        {
          "id": "sec-net-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Treating TCP Streams as Single Fixed Messages",
            "ar": "أخطاء شائعة: افتراض أن TCP يرسل الرسالة دفعة واحدة بدون تجزئة"
          },
          "isRequired": true,
          "content": {
            "en": "TCP provides an ordered **byte stream**, NOT atomic message framing! One `send()` of 10 KB might arrive in two separate `recv()` slices (or merged with the next packet), requiring length headers or delimiters in custom socket protocols.\n\n### TCP Stream Boundaries Misconception\n- **TCP is a continuous byte stream, NOT preserved discrete packets!** One `send()` of 2 KB might arrive across two `recv()` chunks or merged; always delimit payloads (e.g., Content-Length or newline framing).\n- Never expose database ports (`5432`) publicly; bind internal services cleanly.",
            "ar": "بروتوكول TCP ينقل تيار بايتات متصلاً وليس حزماً منفصلة الحدود، لذا قد تصل الرسالة مجزأة وتحتاج طولاً أو فاصلاً مثل `\\n` لتجميعها.\n\n### مغالطة حدود الرسائل في TCP\n- **TCP تيار بايتات متصل وليس رسائل منفصلة!** قد ينقسم الإرسال على عدة دفعات قراءة؛ لذا استعمل فواصل أو طول محتوى صريح.\n- لا تكشف منافذ قواعد البيانات للإنترنت العام أبداً."
          },
          "questions": [
            {
              "id": "q-net-tcp-handshake",
              "question": {
                "en": "What exact three-message sequence establishes a new reliable TCP connection before payload transfer?",
                "ar": "ما تسلسل الرسائل الثلاث لتأسيس اتصال TCP الموثوق؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "GET -> POST -> OK",
                    "ar": "GET -> POST -> OK"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "SYN -> SYN-ACK -> ACK",
                    "ar": "SYN -> SYN-ACK -> ACK"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "FIN -> RST -> DNS",
                    "ar": "FIN -> RST -> DNS"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "SYN from client, SYN-ACK from server, and final ACK confirm both sides' initial sequence numbers.",
                "ar": "تُتبادل رسائل SYN ثم SYN-ACK ثم ACK لتزامن الأرقام التسلسلية في الاتجاهين."
              }
            }
          ]
        },
        {
          "id": "sec-networking-protocols-summary",
          "type": "summary",
          "title": {
            "en": "OSI/TCP-IP Stack, IP Routing, Subnetting & TCP/UDP: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: طبقات الشبكة، التوجيه، TCP و UDP"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Map OSI 7 layers and TCP/IP 4 layers accurately with their protocol headers.\n- Calculate CIDR subnet host counts and trace ARP + IP TTL forwarding.\n- Compare TCP (reliable ordered congestion-controlled) vs UDP (low-latency).\n\n### Subnetting & Protocol Exercise\nCompute usable host capacity for a `/26` subnet (`64 - 2 = 62` hosts) and classify 4 protocols across TCP vs UDP.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- الربط بين طبقات OSI و TCP/IP وما تحمله كل طبقة.\n- حساب عدد عناوين الأجهزة في الشبكات الفرعية CIDR.\n- اختيار TCP أو UDP حسب متطلبات الموثوقية مقابل زمن الاستجابة.\n\n### تمرين عنونة وبروتوكولات\nاحسب عدد الأجهزة القابلة للعنونة في شبكة فرعية `/26`، وصنّف HTTP و DNS و SSH و بث الفيديو بين TCP و UDP."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "NW-TCPIP-E-001",
    "NW-MAC-E-001",
    "NW-SUB-M-001",
    "NW-ROUT-M-001",
    "NW-TCP-M-001",
    "NW-UDP-E-001",
    "NW-CC-H-001",
    "NW-IP-M-002",
    "NW-IPV6-E-001",
    "NW-ETH-E-001",
    "NW-PRT-E-002",
    "NW-PRT-M-003",
    "NW-PRT-H-005",
    "NW-PRT-E-006"
  ]
}),
defineUnit({
  "id": "unit-networking-http-dns",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Application Layer: DNS, HTTP, HTTPS/TLS & Email/FTP",
    "ar": "طبقة التطبيقات: DNS و HTTP و HTTPS/TLS"
  },
  "description": {
    "en": "DNS hierarchy, HTTP methods & status codes (401 vs 403), TLS hybrid encryption, and SMTP/SFTP.",
    "ar": "سلسلة DNS، رموز HTTP، تشفير TLS الهجين في HTTPS، وبروتوكولات البريد والملفات."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 45,
  "tags": [
    "networking",
    "http",
    "dns",
    "web"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-networking-protocols"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Trace recursive DNS resolution from Root -> TLD -> Authoritative nameserver.",
      "Distinguish HTTP 2xx/3xx/4xx/5xx semantics (401 Unauthorized vs 403 Forbidden).",
      "Explain how TLS hybrid cryptography combines certificate authentication with fast AES/ChaCha20."
    ],
    "ar": [
      "تتبع استعلامات DNS حتى الوصول للخادم الموثوق.",
      "التمييز الدقيق بين رموز HTTP مثل 401 و 403 و 500.",
      "فهم الجمع بين التشفير غير المتماثل والمتماثل في HTTPS/TLS."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "network-packet-visualizer"
  ],
  "externalReferences": [
    {
      "title": "MDN: An Overview of HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
      "type": "documentation",
      "source": "MDN",
      "category": "Web Protocols",
      "language": "en",
      "description": {
        "en": "Authoritative guide to HTTP methods, status codes, headers, and TLS.",
        "ar": "المرجع الكامل لبروتوكول HTTP ورموز الحالة والتشفير."
      }
    },
    {
      "title": "MDN: HTTP Request Methods Guide",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
      "type": "documentation",
      "source": "MDN",
      "category": "HTTP",
      "language": "en",
      "description": {
        "en": "Idempotency and semantics across GET, POST, PUT, PATCH, DELETE.",
        "ar": "تفاصيل أفعال HTTP وخاصية Idempotency."
      }
    },
    {
      "title": "MDN: HTTP Response Status Codes Reference",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
      "type": "documentation",
      "source": "MDN",
      "category": "HTTP",
      "language": "en",
      "description": {
        "en": "Official semantics for 2xx, 3xx, 401, 403, 404, and 5xx.",
        "ar": "مرجع رموز استجابة HTTP القياسية."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-net-dns-hierarchy",
      "displayOrder": 1,
      "title": {
        "en": "DNS Hierarchy, Recursive Queries & Record Types",
        "ar": "هرمية DNS والاستعلامات التكرارية وأنواع السجلات"
      },
      "description": {
        "en": "Focused session covering DNS Hierarchy, Recursive Queries & Record Types inside Application Layer: DNS, HTTP, HTTPS/TLS & Email/FTP.",
        "ar": "جلسة مركزة تغطي هرمية DNS والاستعلامات التكرارية وأنواع السجلات ضمن وحدة طبقة التطبيقات: DNS و HTTP و HTTPS/TLS."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace recursive DNS resolution from Root -> TLD -> Authoritative nameserver."
        ],
        "ar": [
          "تتبع استعلامات DNS حتى الوصول للخادم الموثوق."
        ]
      },
      "externalReferences": [
        {
          "title": "MDN: An Overview of HTTP",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
          "type": "documentation",
          "source": "MDN",
          "category": "Web Protocols",
          "language": "en",
          "description": {
            "en": "Authoritative guide to HTTP methods, status codes, headers, and TLS.",
            "ar": "المرجع الكامل لبروتوكول HTTP ورموز الحالة والتشفير."
          }
        },
        {
          "title": "MDN: HTTP Request Methods Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
          "type": "documentation",
          "source": "MDN",
          "category": "HTTP",
          "language": "en",
          "description": {
            "en": "Idempotency and semantics across GET, POST, PUT, PATCH, DELETE.",
            "ar": "تفاصيل أفعال HTTP وخاصية Idempotency."
          }
        },
        {
          "title": "MDN: HTTP Response Status Codes Reference",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
          "type": "documentation",
          "source": "MDN",
          "category": "HTTP",
          "language": "en",
          "description": {
            "en": "Official semantics for 2xx, 3xx, 401, 403, 404, and 5xx.",
            "ar": "مرجع رموز استجابة HTTP القياسية."
          }
        }
      ],
      "assessmentQuestionIds": [
        "NW-DNS-E-001",
        "PRE-WEB-E-002",
        "NW-APP-M-003",
        "EXP-WEB-101"
      ],
      "sections": [
        {
          "id": "sec-http-theory",
          "type": "theory",
          "title": {
            "en": "DNS Hierarchy, HTTP Semantics & TLS Security",
            "ar": "هرمية DNS، معاني رموز HTTP، وأمان TLS"
          },
          "isRequired": true,
          "content": {
            "en": "DNS translates hostnames to IPs across cached Root -> TLD -> Authoritative servers. Over TCP/TLS, HTTP transfers stateless requests (GET/POST/PUT/DELETE) returning semantic status codes: 200 OK, 301 Redirect, 401 Need Auth, 403 Forbidden (authenticated but no permission), 404 Not Found, 500 Server Error.\n\n### DNS Resolution, REST Idempotency & HTTPS/JWT Security\n- **HTTP Verbs:** `GET` reads safely, `POST` creates non-idempotently, `PUT` replaces idempotently, `PATCH` updates partially, `DELETE` removes cleanly.\n- **Status Semantics:** `200/201` (Success), `400` (Bad validation), `401` (Missing/invalid token), `403` (Insufficient role), `404` (Missing entity), `5xx` (Server crash).\n- **HTTPS + JWT:** TLS encrypts the transport channel; JWT signatures prove claims (`sub`, `role`, `exp`) remained untampered.",
            "ar": "يحوّل DNS أسماء النطاقات إلى IP، ويرسل HTTP طلبات REST مع رموز قياسية: 200 للنجاح، 401 لعدم تسجيل الدخول، 403 لعدم الصلاحية رغم معرفة الهوية، و 500 لخطأ الخادم.\n\n### نظام DNS، أفعال HTTP، وأمان HTTPS و JWT\n- **الأفعال:** `GET` قراءة، `POST` إنشاء، `PUT` استبدال كامل متكرر الأثر، `PATCH` تعديل جزئي، `DELETE` حذف.\n- **الرموز:** `2xx` نجاح، `400` مدخل خاطئ، `401` غير مصادق، `403` ممنوع الصلاحية، `404` غير موجود.\n- **الأمان:** يحمي TLS الاتصال، ويضمن توقيع JWT عدم تلاعب المهاجم بالأدوار والصلاحيات."
          },
          "questions": [
            {
              "id": "q-http-401-403",
              "question": {
                "en": "An authenticated student (`user`) tries to access `/api/admin/users`. What HTTP status code should the server return?",
                "ar": "حاول طالب مسجّل الدخول فتح مسار `/api/admin/users` المخصص للمشرفين؛ ما رمز HTTP المناسب؟"
              },
              "options": [
                {
                  "id": "404",
                  "text": {
                    "en": "502 Bad Gateway",
                    "ar": "502 Bad Gateway"
                  }
                },
                {
                  "id": "403",
                  "text": {
                    "en": "403 Forbidden (identity known, insufficient authorization role)",
                    "ar": "403 Forbidden (هوية معروفة لكن الصلاحية غير كافية)"
                  }
                },
                {
                  "id": "200",
                  "text": {
                    "en": "200 OK",
                    "ar": "200 OK"
                  }
                }
              ],
              "correctAnswerId": "403",
              "explanation": {
                "en": "401 indicates missing/invalid authentication credentials; 403 indicates valid auth without required role permissions.",
                "ar": "الرمز 401 لنقص تسجيل الدخول، أما 403 فلمنع الوصول لعدم توفر الدور/الصلاحية."
              }
            }
          ]
        },
        {
          "id": "sec-http-mechanics",
          "type": "theory",
          "title": {
            "en": "REST Semantics, Cookies vs JWT Bearer Auth & HTTPS TLS Termination",
            "ar": "بنية REST والمصادقة بـ Cookies/JWT وأمان HTTPS"
          },
          "isRequired": true,
          "content": {
            "en": "Modern web APIs layer application semantics safely over encrypted TLS channels:\n\n1. HTTP Idempotency: `GET`, `PUT`, and `DELETE` should be safe to retry idempotently upon network drops, whereas repeated `POST` payments can duplicate charges unless guarded by idempotency keys or DB constraints.\n2. Authentication: Stateless JWT tokens encode signed claims (`sub`, `role`, `exp`) in `Authorization: Bearer ...` headers or HttpOnly SameSite cookies.\n3. DNS Caching & TTL: Recursive resolvers cache IP mappings according to record TTL; TLS verifies server identity certificates via trusted Certificate Authorities before exchanging HTTP data.\n\n### DNS Resolution, REST Idempotency & HTTPS/JWT Security\n- **HTTP Verbs:** `GET` reads safely, `POST` creates non-idempotently, `PUT` replaces idempotently, `PATCH` updates partially, `DELETE` removes cleanly.\n- **Status Semantics:** `200/201` (Success), `400` (Bad validation), `401` (Missing/invalid token), `403` (Insufficient role), `404` (Missing entity), `5xx` (Server crash).\n- **HTTPS + JWT:** TLS encrypts the transport channel; JWT signatures prove claims (`sub`, `role`, `exp`) remained untampered.",
            "ar": "تعتمد واجهات الويب الحديثة على معايير واضحة ومشفرة:\n\n1. قابلية إعادة المحاولة (Idempotency): استدعاءات `GET` و`PUT` و`DELETE` آمنة التكرار عند تقطع الشبكة، بينما `POST` قد يكرر العملية ما لم نضع حارساً مثل قيد اشتراك واحد.\n2. المصادقة بالتواقيع JWT عبر ترويسة `Authorization: Bearer` أو الكوكيز المحمية `HttpOnly`.\n3. تشفير TLS/HTTPS يتحقق من شهادة الخادم ويمنع التنصت أو تعديل البيانات أثناء العبور.\n\n### نظام DNS، أفعال HTTP، وأمان HTTPS و JWT\n- **الأفعال:** `GET` قراءة، `POST` إنشاء، `PUT` استبدال كامل متكرر الأثر، `PATCH` تعديل جزئي، `DELETE` حذف.\n- **الرموز:** `2xx` نجاح، `400` مدخل خاطئ، `401` غير مصادق، `403` ممنوع الصلاحية، `404` غير موجود.\n- **الأمان:** يحمي TLS الاتصال، ويضمن توقيع JWT عدم تلاعب المهاجم بالأدوار والصلاحيات."
          },
          "questions": [
            {
              "id": "q-http-tls",
              "question": {
                "en": "Which security guarantees does HTTPS (HTTP over TLS) provide that plain HTTP completely lacks?",
                "ar": "ما الضمانات الأمنية التي يوفرها HTTPS (HTTP عبر TLS) وتغيب عن HTTP غير المشفر؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Zero DNS latency forever",
                    "ar": "إلغاء استعلام DNS للأبد"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "SQL injection immunity automatically",
                    "ar": "حماية تلقائية من حقن SQL"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Data Confidentiality (encryption), Integrity (tamper detection), and Server Authentication via certificates",
                    "ar": "السرية (تشفير المحتوى)، والسلامة (كشف التلاعب)، والتحقق من هوية الخادم عبر الشهادات"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "TLS encrypts payload streams in transit and verifies domain ownership via asymmetric certificates.",
                "ar": "طبقة TLS تشفر الاتصال وتثبت هوية الخادم وتمنع التعديل في الوسط."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-net-http-versions",
      "displayOrder": 2,
      "title": {
        "en": "HTTP/1.1 Semantics, HTTP/2 Multiplexing & HTTP/3 QUIC",
        "ar": "بروتوكول HTTP وتطوره من HTTP/1.1 إلى HTTP/3"
      },
      "description": {
        "en": "Focused session covering HTTP/1.1 Semantics, HTTP/2 Multiplexing & HTTP/3 QUIC inside Application Layer: DNS, HTTP, HTTPS/TLS & Email/FTP.",
        "ar": "جلسة مركزة تغطي بروتوكول HTTP وتطوره من HTTP/1.1 إلى HTTP/3 ضمن وحدة طبقة التطبيقات: DNS و HTTP و HTTPS/TLS."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Distinguish HTTP 2xx/3xx/4xx/5xx semantics (401 Unauthorized vs 403 Forbidden)."
        ],
        "ar": [
          "التمييز الدقيق بين رموز HTTP مثل 401 و 403 و 500."
        ]
      },
      "assessmentQuestionIds": [
        "NW-HTTP-H-001",
        "PRE-WEB-M-003",
        "PRE-WEB-E-005",
        "NW-APP-E-002",
        "NW-SMTP-E-001",
        "NW-APP-E-006",
        "EXP-WEB-102",
        "EXP-WEB-105"
      ],
      "sections": [
        {
          "id": "sec-http-code",
          "type": "code",
          "title": {
            "en": "Code Walkthrough: Authenticated REST Call & HTTP Status Handling",
            "ar": "تطبيق عملي: استدعاء API محمي بالتوكن ومعالجة الاستجابة"
          },
          "isRequired": true,
          "content": {
            "en": "### Handling API Requests & Error Payloads Cleanly\n- Always verify `res.ok` / status codes explicitly and show actionable client feedback without crashing UI components.\n- Test parsing mock JWT payloads cleanly in **Live JS Sandbox** noticing headers/claims sit readable in Base64 until verified server-side!",
            "ar": "### التعامل الاحترافي مع استجابات API\n- افحص رمز الاستجابة دوماً ولا تفترض نجاح الشبكة في كل طلب.\n- اختبر فك ترميز Base64 لرسالة JWT تجريبية في **Live JS Sandbox** لتدرك لماذا يلزم التحقق من التوقيع بالخادم."
          },
          "codeLanguage": "ts",
          "codeExplanation": {
            "en": "Always inspect HTTP status codes explicitly: `401` signals expired/missing auth credentials, `403` signals missing permissions, and `200/201` confirms backend persistence.",
            "ar": "افحص رمز الحالة دائماً: `401` تعني انتهاء التوكن أو غيابه، و`403` نقص الصلاحية، و`200` نجاح التنفيذ والحفظ."
          },
          "expectedOutput": "200 OK | { pendingRequest: { planCode: \"pro\", status: \"PendingApproval\" } }",
          "questions": [
            {
              "id": "q-http-401-403",
              "question": {
                "en": "What is the critical distinction between HTTP status `401 Unauthorized` and `403 Forbidden`?",
                "ar": "ما الفرق الدقيق بين رمز الحالة `401` ورمز الحالة `403` في استجابات API؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "403 means valid JSON",
                    "ar": "403 تعني نجاح التعديل"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "401 means caller identity is missing/invalid (re-login needed); 403 means identity IS valid yet lacks required role permission",
                    "ar": "401 تعني غياب أو انتهاء هوية الدخول، بينما 403 تعني أن المستخدم معروف الهوية لكنه لا يملك صلاحية هذا الإجراء"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "401 means server offline",
                    "ar": "401 تعني توقف الخادم"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Unauthenticated clients get 401; authenticated non-Admin learners hitting `/api/admin/...` receive 403 Forbidden.",
                "ar": "الطالب المسجل إذا حاول فتح مسار المشرفين يحصل على `403 Forbidden`، أما غير المسجل فيحصل على `401`."
              }
            }
          ]
        },
        {
          "id": "sec-http-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive HTTP & DNS Flow Visualizer",
            "ar": "محاكي طلبات DNS و HTTP التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Packet Lifecycle (DNS -> TCP/TLS -> HTTP)\nFollow how application payloads wrap in TCP headers, IP headers, and link frames before routing across hops.\n\n**Experiments to Run:**\n1. Trigger a packet hop and inspect DNS resolution before the TCP 3-way handshake (`SYN`, `SYN-ACK`, `ACK`).\n2. Compare Connection Setup latency vs HTTP payload transfer.\n3. Observe encapsulation layers adding/stripping headers at sender and receiver.",
            "ar": "### المعمل التفاعلي: رحلة الحزمة (DNS -> TCP -> HTTP)\nراقب كيف تغلّف بيانات الطلب بطبقات TCP و IP وتنتقل بين المضيف والخادم.\n\n**تجارب مقترحة:**\n1. راقب استعلام DNS قبل بدء مصافحة TCP الثلاثية (`SYN`, `SYN-ACK`, `ACK`).\n2. قارن تأخير تأسيس الاتصال بزمن نقل البيانات الفعلية.\n3. تتبّع إضافة وإزالة الرؤوس عند المرسل والمستقبل."
          },
          "interactiveModuleId": "network-packet-visualizer"
        }
      ]
    },
    {
      "id": "sess-net-tls-https",
      "displayOrder": 3,
      "title": {
        "en": "TLS Handshake, Asymmetric/Symmetric Keys & HTTPS",
        "ar": "مصافحة TLS والشهادات الرقمية وتأمين HTTPS"
      },
      "description": {
        "en": "Focused session covering TLS Handshake, Asymmetric/Symmetric Keys & HTTPS inside Application Layer: DNS, HTTP, HTTPS/TLS & Email/FTP.",
        "ar": "جلسة مركزة تغطي مصافحة TLS والشهادات الرقمية وتأمين HTTPS ضمن وحدة طبقة التطبيقات: DNS و HTTP و HTTPS/TLS."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain how TLS hybrid cryptography combines certificate authentication with fast AES/ChaCha20."
        ],
        "ar": [
          "فهم الجمع بين التشفير غير المتماثل والمتماثل في HTTPS/TLS."
        ]
      },
      "assessmentQuestionIds": [
        "NW-HTTPS-M-001",
        "NW-APP-M-004",
        "NW-APP-H-005",
        "EXP-WEB-103"
      ],
      "sections": [
        {
          "id": "sec-http-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Storing Secrets in Client JS Bundles & Decoding JWTs Without Signature Verification",
            "ar": "أخطاء شائعة: وضع مفاتيح سرية في المتصفح أو قبول JWT دون فحص التوقيع"
          },
          "isRequired": true,
          "content": {
            "en": "Base64 JWT payloads can be read easily by anyone! Never inspect raw decoded tokens blindly on the server without cryptographic signature validation, and NEVER place secret database passwords or JWT signing keys inside `NEXT_PUBLIC_*` frontend files.\n\n### Critical Web Auth Mistakes\n- Decoding a JWT on frontend or backend WITHOUT verifying its HMAC/RSA signature allows attackers to spoof `role: SuperAdmin` in 5 seconds.\n- Never leak raw SQL/stack exceptions or secrets inside `500` API responses.",
            "ar": "محتوى JWT مشفّر بـ Base64 وليس مخفياً! لذا يتحقق الخادم من التوقيع السري قبل الوثوق بأي دور، ولا توضع مفاتيح الأسرار أبداً في كود الواجهة الأمامية.\n\n### أخطاء أمنية حرجة في تطبيقات الويب\n- قراءة محتوى JWT دون التحقق من التوقيع بالخادم تتيح لأي شخص تزوير دوره إلى `SuperAdmin` فوراً.\n- لا ترسل تفاصيل الأخطاء الداخلية أو نصوص SQL في استجابات الأخطاء للمتصفح."
          },
          "questions": [
            {
              "id": "q-http-jwt-sig",
              "question": {
                "en": "Suppose a user edits the JSON inside their browser's JWT token string from `role: Student` to `role: SuperAdmin`. What rejects it cleanly on the backend?",
                "ar": "إذا عدّل مستخدم نص Role داخل JWT في المتصفح يدوياً من طالب إلى مشرف عام، ما الذي يوقفه في الخادم؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "JWT payloads are encrypted invisibly",
                    "ar": "محتوى JWT غير قابل للقراءة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "HMAC/RSA cryptographic signature verification fails cleanly because the signature no longer matches the forged payload",
                    "ar": "يفشل التحقق من التوقيع التشفيري فوراً لأن التوقيع المحسوب بالمفتاح السري للخادم لن يطابق النص المزوّر"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Browser CSS blocks it",
                    "ar": "تنسيق CSS يمنعه"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Without knowing the backend signing secret, forged payloads cannot produce matching cryptographic signatures.",
                "ar": "التوقيع السري يربط كل حرف في التوكن بمفتاح الخادم الخاص فقط."
              }
            }
          ]
        },
        {
          "id": "sec-networking-http-dns-summary",
          "type": "summary",
          "title": {
            "en": "Application Layer: DNS, HTTP, HTTPS/TLS & Email/FTP: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: طبقة التطبيقات: DNS و HTTP و HTTPS/TLS"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Trace recursive DNS resolution from Root -> TLD -> Authoritative nameserver.\n- Distinguish HTTP 2xx/3xx/4xx/5xx semantics (401 Unauthorized vs 403 Forbidden).\n- Explain how TLS hybrid cryptography combines certificate authentication with fast AES/ChaCha20.\n\n### API Design Drill\nDesign crisp REST endpoints (`method + path + status`) for enrolling in a path, completing a quiz, and rejecting unauthorized admin access (`403`).",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- تتبع استعلامات DNS حتى الوصول للخادم الموثوق.\n- التمييز الدقيق بين رموز HTTP مثل 401 و 403 و 500.\n- فهم الجمع بين التشفير غير المتماثل والمتماثل في HTTPS/TLS.\n\n### تمرين تصميم REST API\nحدّد مسارات HTTP والرموز المناسبة لتسجيل مسار جديد، تسليم اختبار، ورفض طالب يحاول استدعاء لوحة الإدارة (`403`)."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "NW-PORT-E-001",
    "NW-FTP-E-001",
    "NW-TOP-E-001",
    "EXP-NW-101",
    "EXP-NW-102",
    "EXP-NW-103"
  ]
})
    ]
  }),
  "concept-software-engineering": defineConcept({
    id: "concept-software-engineering",
    title: {"en":"Software Architecture, Git & Testing","ar":"معمارية البرمجيات و Git والاختبار"},
    description: {"en":"SOLID principles, design patterns, SDLC, Agile/Scrum/Kanban, Git workflows, and Testing Pyramid.","ar":"مبادئ SOLID، أنماط التصميم، دورة التطوير، Git، ومنهجيات الاختبار."},
    units: [
defineUnit({
  "id": "unit-se-design-principles",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "SOLID, Design Patterns & Clean Architecture (Shared)",
    "ar": "مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)"
  },
  "description": {
    "en": "SRP/OCP/LSP/ISP/DIP, Loose Coupling + High Cohesion, and Factory/Adapter/Strategy patterns.",
    "ar": "المبادئ الخمسة لـ SOLID، الاقتران المنخفض، وأنماط التصميم الإنشائية والبنيوية والسلوكية."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 55,
  "tags": [
    "solid",
    "architecture",
    "design-patterns",
    "oop"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-oop-classes-encapsulation"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Refactor coupled classes using SRP, OCP, LSP, ISP, and DIP.",
      "Choose Creational (Factory), Structural (Adapter), and Behavioral (Strategy) patterns appropriately."
    ],
    "ar": [
      "إعادة هيكلة الكود المترابط وفق مبادئ SOLID الخمسة.",
      "تمييز وتطبيق أنماط Factory و Adapter و Strategy."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "oop-dispatch-visualizer"
  ],
  "externalReferences": [
    {
      "title": "Microsoft Learn: Common Web Application Architectures",
      "url": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
      "type": "documentation",
      "source": "Microsoft Learn",
      "category": "Software Architecture",
      "language": "en",
      "description": {
        "en": "Clean Architecture layers, Domain vs Infrastructure, and dependency inversion.",
        "ar": "مبادئ المعمارية النظيفة والطبقات في تطبيقات الويب."
      }
    },
    {
      "title": "Refactoring Guru: Strategy & SOLID Architecture",
      "url": "https://refactoring.guru/design-patterns/strategy",
      "type": "article",
      "source": "Refactoring Guru",
      "category": "Design Patterns",
      "language": "en",
      "description": {
        "en": "Replacing brittle conditionals with clean interchangeable strategies.",
        "ar": "تطبيق نمط الاستراتيجية لتبسيط الكود."
      }
    },
    {
      "title": "Refactoring Guru: Observer Design Pattern",
      "url": "https://refactoring.guru/design-patterns/observer",
      "type": "article",
      "source": "Refactoring Guru",
      "category": "Design Patterns",
      "language": "en",
      "description": {
        "en": "Event-driven publish/subscribe decoupling cleanly explained.",
        "ar": "فصل المكونات باستخدام نمط Observer."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-sed-srp-ocp",
      "displayOrder": 1,
      "title": {
        "en": "SRP, Open-Closed Principle & Cohesion",
        "ar": "مبدأ المسؤولية الواحدة والانغلاق للتعديل والتماسك"
      },
      "description": {
        "en": "Focused session covering SRP, Open-Closed Principle & Cohesion inside SOLID, Design Patterns & Clean Architecture (Shared).",
        "ar": "جلسة مركزة تغطي مبدأ المسؤولية الواحدة والانغلاق للتعديل والتماسك ضمن وحدة مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Refactor coupled classes using SRP, OCP, LSP, ISP, and DIP."
        ],
        "ar": [
          "إعادة هيكلة الكود المترابط وفق مبادئ SOLID الخمسة."
        ]
      },
      "externalReferences": [
        {
          "title": "Microsoft Learn: Common Web Application Architectures",
          "url": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
          "type": "documentation",
          "source": "Microsoft Learn",
          "category": "Software Architecture",
          "language": "en",
          "description": {
            "en": "Clean Architecture layers, Domain vs Infrastructure, and dependency inversion.",
            "ar": "مبادئ المعمارية النظيفة والطبقات في تطبيقات الويب."
          }
        },
        {
          "title": "Refactoring Guru: Strategy & SOLID Architecture",
          "url": "https://refactoring.guru/design-patterns/strategy",
          "type": "article",
          "source": "Refactoring Guru",
          "category": "Design Patterns",
          "language": "en",
          "description": {
            "en": "Replacing brittle conditionals with clean interchangeable strategies.",
            "ar": "تطبيق نمط الاستراتيجية لتبسيط الكود."
          }
        },
        {
          "title": "Refactoring Guru: Observer Design Pattern",
          "url": "https://refactoring.guru/design-patterns/observer",
          "type": "article",
          "source": "Refactoring Guru",
          "category": "Design Patterns",
          "language": "en",
          "description": {
            "en": "Event-driven publish/subscribe decoupling cleanly explained.",
            "ar": "فصل المكونات باستخدام نمط Observer."
          }
        }
      ],
      "assessmentQuestionIds": [
        "OOP-SRP-E-001",
        "SE-DES-E-002",
        "OOP-OCP-M-001",
        "SE-DES-M-003"
      ],
      "sections": [
        {
          "id": "sec-solid-theory",
          "type": "theory",
          "title": {
            "en": "The 5 SOLID Principles & Core Design Patterns",
            "ar": "مبادئ SOLID الخمسة وأنماط التصميم الأساسية"
          },
          "isRequired": true,
          "content": {
            "en": "• S: Single Responsibility: One module, one cohesive reason to change.\n• O: Open/Closed: Add behaviors via abstractions without modifying tested core code.\n• L: Liskov Substitution: Subtypes preserve base contracts.\n• I: Interface Segregation: Small role-focused interfaces.\n• D: Dependency Inversion: Business logic depends on interfaces, not concrete SQL/HTTP drivers.\n\nCombined with Factory Method, Adapter, and Strategy patterns, systems stay loosely coupled and effortlessly testable!\n\n### SOLID Principles & Clean Layered Architecture\n- **SRP:** Separate auth, pricing, and DB persistence so each module owns one single reason to change.\n- **OCP + Strategy:** Swap payment providers or scoring policies via interfaces without modifying tested core loops.\n- **LSP:** Subtypes preserve parent behavioral guarantees.\n- **ISP:** Keep interfaces small and focused (`IReader` + `IWriter` vs bloated God interfaces).\n- **DIP:** Core domain depends strictly on abstract interfaces rather than concrete SQL drivers.",
            "ar": "• المسؤولية الفردية SRP: كل صنف لسبب تغيير واحد.\n• الفتح/الإغلاق OCP: التوسع دون كسر الكود القديم.\n• استبدال ليسكوف LSP: الالتزام بعقود الفئة الأساسية.\n• فصل الواجهات ISP: واجهات صغيرة محددة.\n• عكس التبعيات DIP: الاعتماد على التجريد لا التنفيذ الملموس.\n\n### مبادئ SOLID والمعمارية النظيفة ذات الطبقات\n- **SRP:** لكل مكون مسؤولية واضحة واحدة.\n- **OCP:** توسيع السلوك عبر الواجهات دون كسر المنطق المستقر.\n- **LSP & ISP:** التزام الفئات الفرعية بالعقد وتجنب الواجهات المتضخمة.\n- **DIP:** اعتماد خدمات التطبيق على واجهات مجردة لا على تفاصيل قاعدة البيانات المباشرة."
          },
          "questions": [
            {
              "id": "q-solid-dip",
              "question": {
                "en": "Suppose `OrderService` directly instantiates `new SmtpEmailClient()` inside `checkout()`. Why does DIP recommend injecting `INotifier` instead?",
                "ar": "إذا أنشأت خدمة الطلبات `new SmtpEmailClient()` مباشرة بالداخل، فلماذا يوصي مبدأ DIP بحقن واجهة `INotifier` بدلاً من ذلك؟"
              },
              "options": [
                {
                  "id": "nosql",
                  "text": {
                    "en": "Deletes SQL constraints",
                    "ar": "لحذف الجداول"
                  }
                },
                {
                  "id": "di",
                  "text": {
                    "en": "Decouples domain logic from concrete SMTP transport, letting you swap providers or inject mocks cleanly in unit tests",
                    "ar": "يفصل منطق الأعمال عن تفاصيل SMTP، مما يتيح تبديل المزودين واستخدام Mock في الاختبارات بسهولة"
                  }
                },
                {
                  "id": "ui",
                  "text": {
                    "en": "Renders SMTP inside HTML",
                    "ar": "لعرضها في HTML"
                  }
                }
              ],
              "correctAnswerId": "di",
              "explanation": {
                "en": "Dependency Inversion + Injection breaks hard compile-time coupling to infrastructure details.",
                "ar": "حقن الواجهات يمنع تبعية منطق الأعمال لمكتبة إرسال واحدة ويجعله قابلاً للاختبار."
              }
            }
          ]
        },
        {
          "id": "sec-solid-mechanics",
          "type": "theory",
          "title": {
            "en": "DRY, KISS, SOLID & Layered Clean Architecture Boundaries",
            "ar": "مبادئ DRY وKISS وSOLID وحدود العمارة النظيفة Clean Architecture"
          },
          "isRequired": true,
          "content": {
            "en": "Great production software resists rot when features multiply:\n\n1. S - Single Responsibility & O - Open/Closed: Separate pricing/grading rules from HTTP transport formatting; add new strategies cleanly via interfaces instead of editing huge switch-statements everywhere.\n2. L / I / D - Dependency Inversion: Core domain entities NEVER import database drivers or UI components; infrastructure implements domain/application interfaces cleanly.\n3. Design Patterns in Real Apps: **Repository** isolates data queries, **Strategy** swaps sorting/pricing rules cleanly, **Factory** validates entity invariants at birth, and **Observer** emits domain events without tight coupling.\n\n### SOLID Principles & Clean Layered Architecture\n- **SRP:** Separate auth, pricing, and DB persistence so each module owns one single reason to change.\n- **OCP + Strategy:** Swap payment providers or scoring policies via interfaces without modifying tested core loops.\n- **LSP:** Subtypes preserve parent behavioral guarantees.\n- **ISP:** Keep interfaces small and focused (`IReader` + `IWriter` vs bloated God interfaces).\n- **DIP:** Core domain depends strictly on abstract interfaces rather than concrete SQL drivers.",
            "ar": "المعمارية النظيفة تحمي المشروع من التعقيد مع توسع الفريق والميزات:\n\n1. المسؤولية الواحدة وفتح/إغلاق التوسيع (SRP & OCP): فصل قواعد المنطق عن واجهات HTTP والبيانات.\n2. عكس الاعتماديات (DIP): طبقة Domain في القلب لا تعتمد على قاعدة البيانات ولا إطار الواجهة.\n3. أنماط التصميم العملية: Factory لضبط إنشاء الكيانات، وStrategy لتبديل الخوارزميات، وRepository لعزل الاستعلامات.\n\n### مبادئ SOLID والمعمارية النظيفة ذات الطبقات\n- **SRP:** لكل مكون مسؤولية واضحة واحدة.\n- **OCP:** توسيع السلوك عبر الواجهات دون كسر المنطق المستقر.\n- **LSP & ISP:** التزام الفئات الفرعية بالعقد وتجنب الواجهات المتضخمة.\n- **DIP:** اعتماد خدمات التطبيق على واجهات مجردة لا على تفاصيل قاعدة البيانات المباشرة."
          },
          "questions": [
            {
              "id": "q-solid-dip",
              "question": {
                "en": "In Clean Architecture, which dependency direction must ALWAYS hold between `Domain` and `Infrastructure` (EF Core / PostgreSQL)?",
                "ar": "في المعمارية النظيفة (Clean Architecture)، ما اتجاه الاعتمادية الصحيح بين `Domain` و`Infrastructure` (قواعد البيانات)؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "React UI queries PostgreSQL sockets directly",
                    "ar": "الواجهة تتصل بقاعدة البيانات مباشرة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Domain defines core models/contracts with zero infrastructure imports; Infrastructure depends inward onto Domain/Application",
                    "ar": "طبقة Domain تبقى مستقلة في القلب ولا تستورد مكتبات قاعدة البيانات، بينما Infrastructure هي من تعتمد على Domain"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Domain entities inherit from DbContext directly",
                    "ar": "كيانات Domain ترث من DbContext مباشرة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Pointing dependencies inward keeps core business logic testable cleanly without live databases or web servers.",
                "ar": "توجيه الاعتماديات نحو القلب يسهّل اختبار قواعد العمل بمعزل عن محركات القواعد أو الواجهة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-sed-lsp-isp-dip",
      "displayOrder": 2,
      "title": {
        "en": "Liskov, Interface Segregation & Dependency Inversion",
        "ar": "مبادئ Liskov وفصل الواجهات وعكس الاعتمادية"
      },
      "description": {
        "en": "Focused session covering Liskov, Interface Segregation & Dependency Inversion inside SOLID, Design Patterns & Clean Architecture (Shared).",
        "ar": "جلسة مركزة تغطي مبادئ Liskov وفصل الواجهات وعكس الاعتمادية ضمن وحدة مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose Creational (Factory), Structural (Adapter), and Behavioral (Strategy) patterns appropriately."
        ],
        "ar": [
          "تمييز وتطبيق أنماط Factory و Adapter و Strategy."
        ]
      },
      "assessmentQuestionIds": [
        "OOP-LSP-H-001",
        "OOP-ISP-M-001",
        "SE-DES-M-004",
        "OOP-DIP-M-001",
        "EXP-OOP-106",
        "EXP-SE-101"
      ],
      "sections": [
        {
          "id": "sec-unit-se-design-principles-viz",
          "type": "interactive",
          "isRequired": true,
          "interactiveModuleId": "oop-dispatch-visualizer",
          "title": {
            "en": "Interactive Lab: SOLID, Design Patterns & Clean Architecture (Shared)",
            "ar": "المختبر التفاعلي: مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)"
          },
          "content": {
            "en": "Explore SOLID, Design Patterns & Clean Architecture (Shared) visually using live inputs, step-by-step traces, and state transitions inside the interactive simulator.",
            "ar": "جرّب مفاهيم مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك) تفاعليا خطوة بخطوة مع تغيير المدخلات ومراقبة التحولات مباشرة في المحاكي."
          }
        },
        {
          "id": "sec-solid-code",
          "type": "code",
          "title": {
            "en": "Strategy Pattern Eliminating Rigid If/Else Chains",
            "ar": "تطبيق نمط الاستراتيجية والاعتماد على الواجهة"
          },
          "isRequired": true,
          "content": {
            "en": "### Replacing Brittle `if/else` Switches with Strategy Maps\n- Notice how a `Map<StrategyKey, Handler>` eliminates repetitive branch chains cleanly while keeping every handler independently testable.\n- Experiment with a Discount Strategy interface directly in **Live JS Sandbox**.",
            "ar": "### استبدال تفرعات `if/else` الطويلة بنمط Strategy\n- توظيف خريطة الواجهات يجعل إضافة طريقة جديدة دون لمس الكود القائم أمراً مأموناً.\n- طبّق نمط الاستراتيجية لحساب الخصومات في **Live JS Sandbox**."
          },
          "codeLanguage": "ts",
          "codeExplanation": {
            "en": "Adding a HolidayDiscount needs ZERO changes to `checkout()`: pure OCP & Strategy.",
            "ar": "إضافة أي خصم جديد لا تتطلب لمس دالة `checkout` مطلقاً."
          },
          "expectedOutput": "checkout(100, new StudentDiscount()) => 80",
          "questions": [
            {
              "id": "q-solid-factory",
              "question": {
                "en": "Notice LearnCS domain entities use static factories like `SubscriptionRequest.Create(...)` with private setters. Why enforce mutation through domain methods?",
                "ar": "لماذا تعتمد كيانات النطاق في LearnCS دوال إنشاء ومهام مثل `SubscriptionRequest.Create(...)` مع تقييد `private set`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "To stop JSON serialization",
                    "ar": "لمنع تحويل JSON"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To prevent PostgreSQL foreign keys",
                    "ar": "لتعطيل المفاتيح الأجنبية"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "To centralize validation and enforce consistent state transitions (`Approve`, `Reject`, `MarkSuperseded`) inside the entity",
                    "ar": "لحصر التحقق والانتقالات الصحيحة للحالة (`Approve`, `Reject`, `MarkSuperseded`) داخل الكيان نفسه وحمايتها من التعديل العشوائي"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Rich domain models protect business invariants everywhere an entity changes state.",
                "ar": "الكيان الغني بالمنطق يضمن عدم انتقال الحالة لقيمة مخالفة من أي متحكم خارجي."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-sed-creational-structural",
      "displayOrder": 3,
      "title": {
        "en": "Creational & Structural Design Patterns",
        "ar": "أنماط التصميم الإنشائية والهيكلية"
      },
      "description": {
        "en": "Focused session covering Creational & Structural Design Patterns inside SOLID, Design Patterns & Clean Architecture (Shared).",
        "ar": "جلسة مركزة تغطي أنماط التصميم الإنشائية والهيكلية ضمن وحدة مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Creational & Structural Design Patterns."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات أنماط التصميم الإنشائية والهيكلية."
        ]
      },
      "assessmentQuestionIds": [
        "SE-DPCR-M-001",
        "SE-DES-E-006",
        "SE-DPST-M-001",
        "EXP-SE-102"
      ],
      "sections": [
        {
          "id": "sec-solid-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: God Classes, Copy-Paste Logic & Over-Engineering Tiny Scripts",
            "ar": "أخطاء شائعة: الفئة المتضخمة وتكرار المنطق والتعقيد المبكر"
          },
          "isRequired": true,
          "content": {
            "en": "Avoid creating 600-line controller methods mixing SQL transactions, business rules, and email text in one block! Equally, remember KISS/YAGNI: don't build 10 speculative abstraction layers when a clean shared helper function handles the current requirement simply.\n\n### Over-Engineering vs Copy-Paste Drift\n- Duplicating non-trivial logic across 4 controllers causes silent bugs when rules change; extract one parameterized shared helper cleanly!\n- Conversely, avoid building 5 abstract factory wrappers for a simple 10-line one-off script.",
            "ar": "لا تكدّس منطق المعاملات والأعمال في دالة ضخمة واحدة؛ وبالمقابل التزم بمبدأ KISS ولا تفرط في التجريد بلا داعٍ حقيقي.\n\n### موازنة الهندسة: بين التكرار والتعقيد الزائد\n- نسخ المنطق ذاته في عدة ملفات يخلق أخطاء صامتة عند التعديل؛ استخرج دالة مشتركة نظيفة.\n- ولا تصنع طبقات تجريد معقدة دون حاجة فعلية تتطلب المرونة."
          },
          "questions": [
            {
              "id": "q-solid-dry",
              "question": {
                "en": "Two controllers validate plan-upgrade prerequisites using identical 30-line logic copied verbatim. Which engineering principle argues for extracting ONE shared domain/application helper?",
                "ar": "عند تكرار نفس منطق الفحص من 30 سطراً في مكانين مختلفين بالضبط، أي مبدأ يوجّهنا لاستخراج دالة مساعدة واحدة مشتركة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Premature Optimization",
                    "ar": "التحسين المبكر"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "DRY (Don't Repeat Yourself)",
                    "ar": "DRY (لا تكرر نفسك)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "God Object Pattern",
                    "ar": "نمط God Object"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Single-source helpers prevent bug fixes in one copy from silently drifting out of sync in duplicates.",
                "ar": "جمع المنطق المشترك في موضع واحد يضمن تطبيق أي تصحيح أو تحديث في كافة المسارات معاً."
              }
            }
          ]
        },
        {
          "id": "sec-sess-sed-creational-structural-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Creational & Structural Design Patterns",
            "ar": "ملخص وتثبيت: أنماط التصميم الإنشائية والهيكلية"
          },
          "content": {
            "en": "Core Focus - Creational & Structural Design Patterns:\n\nSRP/OCP/LSP/ISP/DIP, Loose Coupling + High Cohesion, and Factory/Adapter/Strategy patterns.\n\nAs you master this session (Creational & Structural Design Patterns), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - أنماط التصميم الإنشائية والهيكلية:\n\nالمبادئ الخمسة لـ SOLID، الاقتران المنخفض، وأنماط التصميم الإنشائية والبنيوية والسلوكية.\n\nلإتقان هذه الجلسة (أنماط التصميم الإنشائية والهيكلية) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    },
    {
      "id": "sess-sed-behavioral-clean",
      "displayOrder": 4,
      "title": {
        "en": "Behavioral Patterns & Avoiding Over-Engineering",
        "ar": "الأنماط السلوكية وتجنب التعقيد المفرط"
      },
      "description": {
        "en": "Focused session covering Behavioral Patterns & Avoiding Over-Engineering inside SOLID, Design Patterns & Clean Architecture (Shared).",
        "ar": "جلسة مركزة تغطي الأنماط السلوكية وتجنب التعقيد المفرط ضمن وحدة مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Behavioral Patterns & Avoiding Over-Engineering."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات الأنماط السلوكية وتجنب التعقيد المفرط."
        ]
      },
      "assessmentQuestionIds": [
        "SE-DPBH-M-001",
        "SE-DES-H-005"
      ],
      "sections": [
        {
          "id": "sec-se-design-principles-summary",
          "type": "summary",
          "title": {
            "en": "SOLID, Design Patterns & Clean Architecture (Shared): Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: مبادئ SOLID وأنماط التصميم والمعمارية النظيفة (مشترك)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Refactor coupled classes using SRP, OCP, LSP, ISP, and DIP.\n- Choose Creational (Factory), Structural (Adapter), and Behavioral (Strategy) patterns appropriately.\n\n### Refactoring Challenge\nTake two duplicated validation blocks differing solely by tier multiplier cleanly into one pure shared TypeScript helper.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- إعادة هيكلة الكود المترابط وفق مبادئ SOLID الخمسة.\n- تمييز وتطبيق أنماط Factory و Adapter و Strategy.\n\n### تحدي إعادة الهيكلة\nادمج كتلتين متشابهتين لحساب أسعار الباقات في دالة مساعدة موحدة تقبل المعاملات كمدخلات."
          }
        },
        {
          "id": "sec-sess-sed-behavioral-clean-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Behavioral Patterns & Avoiding Over-Engineering",
            "ar": "ملخص وتثبيت: الأنماط السلوكية وتجنب التعقيد المفرط"
          },
          "content": {
            "en": "Core Focus - Behavioral Patterns & Avoiding Over-Engineering:\n\nSRP/OCP/LSP/ISP/DIP, Loose Coupling + High Cohesion, and Factory/Adapter/Strategy patterns.\n\nAs you master this session (Behavioral Patterns & Avoiding Over-Engineering), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - الأنماط السلوكية وتجنب التعقيد المفرط:\n\nالمبادئ الخمسة لـ SOLID، الاقتران المنخفض، وأنماط التصميم الإنشائية والبنيوية والسلوكية.\n\nلإتقان هذه الجلسة (الأنماط السلوكية وتجنب التعقيد المفرط) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "SE-DES-M-001"
  ]
}),
defineUnit({
  "id": "unit-se-testing-methodologies",
  "version": 1,
  "isFreeTier": false,
  "title": {
    "en": "Testing Pyramid, Boundary Analysis & Test Doubles",
    "ar": "هرم الاختبارات وتحليل الحدود وبدائل الاختبار"
  },
  "description": {
    "en": "Master the Unit/Integration/E2E testing pyramid, Equivalence Partitioning & Boundary Value Analysis, white-box branch coverage, TDD cycles, and honest Test Doubles.",
    "ar": "إتقان هرم الاختبارات Unit/Integration/E2E وتقسيم التكافؤ وتحليل القيم الحدية وتغطية الفروع ودورة TDD وبدائل الاختبار."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "testing",
    "qa",
    "pyramid",
    "tdd",
    "mocks"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-se-design-principles"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Balance fast isolated Unit Tests, API Integration Tests, and critical-path System E2E Tests.",
      "Derive boundary and equivalence partition test cases that expose off-by-one bugs early.",
      "Practice Red-Green-Refactor TDD cycles while avoiding tautological mocks and flaky shared state."
    ],
    "ar": [
      "توزيع الاختبارات وفق هرم الاختبارات: Unit و Integration و E2E.",
      "استخراج حالات الاختبار عبر تقسيم التكافؤ وتحليل القيم الحدية لكشف أخطاء الحدود مبكراً.",
      "تطبيق دورة TDD مع تجنب اختبارات الـ Mocks المزيفة والحالة المشتركة المتقلبة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "testing-qa-visualizer"
  ],
  "externalReferences": [
    {
      "title": "Martin Fowler: The Practical Test Pyramid",
      "url": "https://martinfowler.com/articles/practical-test-pyramid.html",
      "type": "article",
      "source": "Martin Fowler",
      "category": "Testing Architecture",
      "language": "en",
      "description": {
        "en": "Balancing unit, integration, and end-to-end tests cleanly.",
        "ar": "موازنة هرم الاختبارات من الوحدات للتكامل."
      }
    },
    {
      "title": "Martin Fowler: Mocks Aren't Stubs",
      "url": "https://martinfowler.com/articles/mocksArentStubs.html",
      "type": "article",
      "source": "Martin Fowler",
      "category": "Test Doubles",
      "language": "en",
      "description": {
        "en": "Distinguishing dummies, fakes, stubs, spies, and mocks cleanly.",
        "ar": "التفريق العملي بين Stub و Fake و Spy و Mock."
      }
    },
    {
      "title": "Playwright Best Practices: Test Isolation",
      "url": "https://playwright.dev/docs/best-practices",
      "type": "documentation",
      "source": "Playwright",
      "category": "E2E Verification",
      "language": "en",
      "description": {
        "en": "Keeping end-to-end tests deterministic, isolated, and resilient.",
        "ar": "بناء اختبارات واجهة شاملة مستقرة ومعزولة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-se-tst-pyramid",
      "displayOrder": 1,
      "title": {
        "en": "Testing Pyramid: Unit, Integration & E2E Scope",
        "ar": "هرم الاختبارات: اختبارات الوحدة والتكامل والواجهة الشاملة"
      },
      "description": {
        "en": "Understand why wide fast unit suites, targeted integration suites, and lean E2E suites beat brittle UI-heavy pyramids.",
        "ar": "فهم لماذا تتفوق قاعدة اختبارات الوحدات السريعة مع تكامل دقيق و E2E مركز على الهرم المقلوب."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Allocate coverage intentionally across Unit, Integration, and E2E tiers.",
          "Isolate pure business rules cleanly using Arrange-Act-Assert."
        ],
        "ar": [
          "توزيع تغطية الاختبارات بين مستويات الوحدة والتكامل والواجهة الشاملة.",
          "عزل قواعد المنطق بهيكل Arrange-Act-Assert بوضوح."
        ]
      },
      "externalReferences": [
        {
          "title": "Martin Fowler: The Practical Test Pyramid",
          "url": "https://martinfowler.com/articles/practical-test-pyramid.html",
          "type": "article",
          "source": "Martin Fowler",
          "category": "Testing Architecture",
          "language": "en",
          "description": {
            "en": "Balancing unit, integration, and end-to-end tests cleanly.",
            "ar": "موازنة هرم الاختبارات من الوحدات للتكامل."
          }
        }
      ],
      "assessmentQuestionIds": [
        "SE-TST-H-005",
        "SE-UNIT-E-001",
        "SE-TST-E-002",
        "SE-TEST-M-001",
        "SE-TST-M-003",
        "SE-SYS-M-001"
      ],
      "sections": [
        {
          "id": "sec-test-theory",
          "type": "theory",
          "title": {
            "en": "The Testing Pyramid: Unit Base vs Integration vs E2E",
            "ar": "هرم الاختبارات: قاعدة الوحدات مقابل التكامل والـ E2E"
          },
          "isRequired": true,
          "content": {
            "en": "A healthy software test portfolio mirrors the **Testing Pyramid** rather than an inverted 'Ice Cream Cone':\n\n- **Unit Tests (Wide Fast Base):** Exercise pure domain functions, calculators, validators, and state transitions in memory within milliseconds with zero network or disk overhead.\n- **Integration Tests (Middle Tier):** Verify component boundaries against real SQL schemas, EF Core constraints, DI wiring, middleware auth gates (`401/403`), and serialization contracts.\n- **End-to-End Tests (Lean Apex):** Walk real browser journeys across login, form submission, persistence reload, and critical payment/checkout paths.\n\n### Cost vs Confidence Tradeoff\nMoving up the pyramid increases integration realism, yet slows execution speed, raises flakiness risk, and blurs defect localization.",
            "ar": "تعتمد منظومة الاختبار السليمة على **هرم الاختبارات** بدلاً من الهرم المقلوب:\n\n- **اختبارات الوحدات (القاعدة السريعة العريضة):** تختبر الدوال النقية والقواعد الحسابية في الذاكرة خلال أجزاء من الثانية.\n- **اختبارات التكامل (الطبقة الوسطى):** تتحقق من العقود مع قاعدة البيانات وقيود EF Core وبوابات الصلاحيات `401/403`.\n- **اختبارات E2E الشاملة (القمة المركزة):** تتحقق من رحلة المستخدم الحقيقية في المتصفح للمسارات الحرجة فقط.\n\n### الموازنة بين السرعة والواقعية\nكلما صعدت في الهرم زادت واقعية الاختبار، لكن تبطؤ السرعة وتزداد احتمالية التذبذب وصعوبة تحديد موضع العطل بدقة."
          },
          "questions": [
            {
              "id": "q-se-pyr",
              "question": {
                "en": "Why shouldn't a suite rely ONLY on slow UI End-to-End tests with zero Unit Tests?",
                "ar": "لماذا لا ينبغي الاعتماد على اختبارات الواجهة الشاملة (E2E) فقط دون اختبارات وحدات (Unit Tests)؟"
              },
              "options": [
                {
                  "id": "ui",
                  "text": {
                    "en": "Because E2E tests always skip assertions",
                    "ar": "لأنها تتخطى التحقق دائماً"
                  }
                },
                {
                  "id": "db",
                  "text": {
                    "en": "Because databases forbid integration tests",
                    "ar": "لأن قواعد البيانات تمنع اختبارات التكامل"
                  }
                },
                {
                  "id": "inv",
                  "text": {
                    "en": "An 'Ice Cream Cone' anti-pattern slows CI builds, flakes on small UI shifts, and hides exact failure root causes",
                    "ar": "لأنه يبطئ الاختبارات جداً ويجعلها هشة أمام تغييرات التصميم البسيطة ويصعّب تحديد سبب الخطأ الدقيق"
                  }
                }
              ],
              "correctAnswerId": "inv",
              "explanation": {
                "en": "Unit tests isolate logic bugs in milliseconds; integration tests catch contract bugs; focused E2E tests validate full wiring.",
                "ar": "التوازن الهرمي يجمع السرعة الفائقة مع ثقة التكامل الكامل."
              }
            }
          ]
        },
        {
          "id": "sec-test-mechanics",
          "type": "theory",
          "title": {
            "en": "Arrange-Act-Assert Structure & Test Independence",
            "ar": "هيكل Arrange-Act-Assert واستقلالية الاختبار"
          },
          "isRequired": true,
          "content": {
            "en": "Every reliable automated test follows two non-negotiable invariants:\n\n1. **Arrange -> Act -> Assert (AAA):** Clearly separate input setup (**Arrange**), single behavior invocation (**Act**), and observable outcome check (**Assert**).\n2. **Strict Test Independence:** Each test creates fresh isolated inputs or a unique database instance so execution order never alters pass/fail outcomes.\n\n### Regression Prevention\nWhenever a production bug escapes, write a failing unit or integration test reproducing that exact input **before** writing the patch.",
            "ar": "يلتزم كل اختبار موثوق بقاعدتين أساسيتين:\n\n1. **هيكل Arrange -> Act -> Assert:** فصل تجهيز المدخلات بوضوح، ثم استدعاء السلوك المطلوب، ثم التحقق الصارم من النتيجة المتوقعة.\n2. **الاستقلالية التامة:** يبدأ كل اختبار بحالة نظيفة ومعزولة حتى لا يؤثر ترتيب تشغيل الاختبارات على نجاحها.\n\n### منع عودة الأعطال\nعند ظهور أي خطأ برمجي، اكتب اختباراً يفشل بإعادة إنتاجه **قبل** تطبيق الإصلاح."
          },
          "questions": [
            {
              "id": "q-test-pyramid",
              "question": {
                "en": "In the classic Testing Pyramid, which test layer makes up the widest fastest foundation vs the smaller top tier?",
                "ar": "في هرم الاختبارات القياسي، أي طبقة تشكل القاعدة الأوسع والأسرع مقارنةً بالقمة الأقل عدداً؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Manual clicking only on production",
                    "ar": "النقر اليدوي فقط على النسخة الحية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Only E2E UI tests with zero unit tests",
                    "ar": "اختبارات E2E فقط دون اختبارات وحدات"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Unit tests form the wide fast base; Integration tests sit in the middle; E2E browser journeys sit thinly on top",
                    "ar": "اختبارات الوحدات في القاعدة السريعة الواسعة، تليها اختبارات التكامل، وفي القمة اختبارات E2E الشاملة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "High unit coverage pinpoints logic regressions in milliseconds while integration and E2E confirm real system wiring.",
                "ar": "تغطية الوحدات تعطي تغذية راجعة فورية في أجزاء من الثانية بينما يؤكد التكامل والـ E2E ترابط النظام الحقيقي."
              }
            }
          ]
        },
        {
          "id": "sec-test-pyramid-lab",
          "type": "interactive",
          "title": {
            "en": "Interactive Lab: Test Pyramid & CI Feedback Budget",
            "ar": "المختبر التفاعلي: هرم الاختبارات وميزانية زمن الـ CI"
          },
          "isRequired": true,
          "interactiveModuleId": "testing-qa-visualizer",
          "content": {
            "en": "Switch test distributions inside the **Testing & QA Lab** below between a balanced pyramid and an E2E-heavy inverted cone to observe total CI runtime, flakiness rate, and bug isolation precision.",
            "ar": "جرّب توزيع الاختبارات داخل **مختبر الاختبارات والجودة** أدناه وقارن بين الهرم المتوازن والهرم المقلوب لترى تأثير ذلك على زمن البناء ومعدل التذبذب."
          }
        }
      ]
    },
    {
      "id": "sess-se-tst-black-white-box",
      "displayOrder": 2,
      "title": {
        "en": "Black-Box Equivalence/Boundary & White-Box Coverage",
        "ar": "اختبار الصندوق الأسود والحدود والصندوق الأبيض والتغطية"
      },
      "description": {
        "en": "Design compact high-yield suites using Equivalence Partitioning, Boundary Value Analysis (BVA), and branch/statement coverage.",
        "ar": "تصميم حالات اختبار مركزة باستخدام تقسيم التكافؤ وتحليل القيم الحدية وتغطية الفروع."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Partition continuous domains into valid and invalid equivalence classes.",
          "Probe exact inclusive bounds `[min, max]` and `min - 1` / `max + 1` off-by-one edges."
        ],
        "ar": [
          "تقسيم نطاقات المدخلات إلى فئات تكافؤ صالحة وغير صالحة.",
          "فحص القيم الحدية الدقيقة لاكتشاف أخطاء `<` مقابل `<=` مبكراً."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-test-bva-theory",
          "type": "theory",
          "title": {
            "en": "Equivalence Partitioning & Boundary Value Analysis (BVA)",
            "ar": "تقسيم التكافؤ وتحليل القيم الحدية (BVA)"
          },
          "isRequired": true,
          "content": {
            "en": "Brute-forcing every integer from `1` to `10,000` wastes time when defects cluster around domain transitions:\n\n- **Equivalence Partitioning (EP):** Group inputs expected to trigger the exact same code path into partitions (e.g., `< 100` invalid, `100..500` valid, `> 500` invalid) and pick one representative per partition.\n- **Boundary Value Analysis (BVA):** Most off-by-one mistakes (`<` instead of `<=`) fail at boundaries! Test `min - 1`, `min`, an interior sample, `max`, and `max + 1`.\n- **White-Box Branch Coverage:** Inspect conditional branches (`if / else / switch`) inside source code to ensure 100% of error paths and edge branches execute cleanly.",
            "ar": "بدلاً من اختبار آلاف المدخلات العشوائية، تتركز معظم الأعطال البرمجية عند حدود الشروط:\n\n- **تقسيم التكافؤ EP:** قسّم المدخلات إلى فئات يتوقع أن تسلك نفس المسار مثل أقل من `100` مرفوض، ومن `100` إلى `500` مقبول، وأكبر من `500` مرفوض.\n- **تحليل القيم الحدية BVA:** اختبر القيم عند الحافة تماماً (`99`, `100`, قيمة داخلية, `500`, `501`) لكشف أخطاء `<` و `<=`.\n- **تغطية الصندوق الأبيض:** فحص تفرعات الشروط داخل الكود لضمان تغطية مسارات الأخطاء أيضاً."
          },
          "questions": [
            {
              "id": "q-test-bva-core",
              "question": {
                "en": "An API accepts coupon quantities in the inclusive range `[100, 500]`. Which minimal BVA set catches `<` vs `<=` off-by-one bugs?",
                "ar": "تقبل واجهة برمجية كميات كوبونات في النطاق `[100, 500]`. أي مجموعة قيم حدية دنيا تكشف أخطاء `<` مقابل `<=`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "150, 200, 300 only",
                    "ar": "150 و 200 و 300 فقط"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "99, 100, 300, 500, 501",
                    "ar": "99 و 100 و 300 و 500 و 501"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "100 and 500 with zero invalid boundaries",
                    "ar": "100 و 500 فقط دون اختبار الحدود غير الصالحة"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Testing min-1 (99), min (100), interior (300), max (500), and max+1 (501) verifies both valid boundaries and exact rejection cutoffs.",
                "ar": "اختبار القيم أسفل الحد وأعلاه مباشرةً مع الحدين الدنيا والعليا يضمن صحة شرط النطاق بدقة."
              }
            }
          ]
        },
        {
          "id": "sec-test-code",
          "type": "code",
          "title": {
            "en": "AAA Unit Test Pattern & Boundary Assertions",
            "ar": "نمط اختبارات AAA وتحقق القيم الحدية"
          },
          "isRequired": true,
          "content": {
            "en": "Run this **Arrange -> Act -> Assert** Boundary Value test suite in **Live JS Sandbox** to verify every boundary of `isValidOrderQty(qty)` across invalid lower/upper edges and valid bounds.",
            "ar": "نفّذ حزمة اختبارات الحدود التالية بنمط Arrange-Act-Assert داخل **Live JS Sandbox** للتحقق من سلوك الدالة عند جميع الحدود."
          },
          "codeLanguage": "js",
          "codeSnippet": "function isValidOrderQty(qty) {\n  return Number.isInteger(qty) && qty >= 100 && qty <= 500;\n}\n\nconst cases = [\n  [99, false],\n  [100, true],\n  [250, true],\n  [500, true],\n  [501, false],\n];\n\nfor (const [qty, expected] of cases) {\n  const actual = isValidOrderQty(qty);\n  if (actual !== expected) {\n    throw new Error(`Failed for ${qty}: expected ${expected}, got ${actual}`);\n  }\n}\n\nconsole.log(`PASS BVA suite (${cases.length} boundary checks)`);",
          "codeExplanation": {
            "en": "Structuring every unit test as Arrange -> Act -> Assert keeps assertions honest and catches off-by-one boundary regressions immediately.",
            "ar": "كتابة الاختبار وفق Arrange -> Act -> Assert تجعل التحقق صارماً وتكشف أخطاء الحدود فور ظهورها."
          },
          "expectedOutput": "PASS BVA suite (5 boundary checks)"
        },
        {
          "id": "sec-test-bva-lab",
          "type": "interactive",
          "title": {
            "en": "Interactive Lab: Boundary Value Input Prober",
            "ar": "المختبر التفاعلي: فاحص القيم الحدية التفاعلي"
          },
          "isRequired": true,
          "interactiveModuleId": "testing-qa-visualizer",
          "content": {
            "en": "Use the **Boundary Value Tester** tab below to step through invalid lower, valid min, interior, valid max, and invalid upper partitions (`99, 100, 500, 501`) interactively.",
            "ar": "استخدم تبويب **فاحص القيم الحدية** أدناه لتمرير القيم على حدود النطاق ومراقبة نجاح أو فشل الحارس البرمجي."
          }
        }
      ]
    },
    {
      "id": "sess-se-tst-tdd-doubles",
      "displayOrder": 3,
      "title": {
        "en": "TDD Cycle, Test Doubles (Mocks/Stubs) & Flakiness",
        "ar": "دورة TDD وبدائل الاختبار Mocks/Stubs وتقليل التذبذب"
      },
      "description": {
        "en": "Apply Red-Green-Refactor TDD, pick the right Test Double (Stub, Fake, Spy, Mock), and eliminate flaky or tautological test suites.",
        "ar": "تطبيق دورة TDD، والتمييز بين Stub و Fake و Mock، وإزالة أسباب تذبذب الاختبارات."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Execute Red -> Green -> Refactor incrementally without gold-plating.",
          "Spot tautological mock assertions and replace brittle mocks with real DB integration checks."
        ],
        "ar": [
          "تنفيذ دورة Red -> Green -> Refactor خطوة بخطوة.",
          "اكتشاف اختبارات الـ Mocks المفرطة واستبدالها باختبارات تكامل واقعية."
        ]
      },
      "assessmentQuestionIds": [
        "SE-TST-E-006"
      ],
      "sections": [
        {
          "id": "sec-test-tdd-cycle",
          "type": "theory",
          "title": {
            "en": "Red -> Green -> Refactor Cycle & Test Doubles Taxonomy",
            "ar": "دورة TDD وتصنيف بدائل الاختبار Stub و Fake و Mock"
          },
          "isRequired": true,
          "content": {
            "en": "Test-Driven Development turns specifications into executable safety nets before implementation:\n\n1. **Red:** Write a minimal failing test for one concrete requirement.\n2. **Green:** Write the simplest production code that turns that assertion green.\n3. **Refactor:** Clean duplication and improve clarity while tests remain strictly green.\n\n### Choosing the Right Test Double\n- **Stub:** Returns canned data to drive a test scenario.\n- **Fake:** Lightweight working implementation (e.g., EF Core InMemory/SQLite test DB).\n- **Mock / Spy:** Verifies interaction counts/arguments on external side effects (email sender, payment gateway).",
            "ar": "يحوّل التطوير الموجه بالاختبارات (TDD) المتطلبات إلى اختبارات أمان قبل كتابة الكود النهائي:\n\n1. **Red:** اكتب اختباراً صغيراً يفشل لأنه يصف سلوكاً غير منفّذ بعد.\n2. **Green:** اكتب أبسط شفرة تمرر الاختبار بنجاح.\n3. **Refactor:** حسّن البنية وأزل التكرار مع بقاء جميع الاختبارات خضراء.\n\n### اختيار بديل الاختبار المناسب\n- **Stub:** يرجع بيانات ثابتة مسبقاً.\n- **Fake:** بديل عملي خفيف مثل قاعدة بيانات في الذاكرة.\n- **Mock / Spy:** يتحقق من استدعاء خدمة خارجية مثل البريد أو الدفع."
          }
        },
        {
          "id": "sec-test-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Tautological Mock Tests & Shared Mutable Test State",
            "ar": "أخطاء شائعة: اختبارات مزيفة لا تختبر المنطق الحقيقي"
          },
          "isRequired": true,
          "content": {
            "en": "Mocking out the exact function under test proves nothing! Always verify real business invariants, failure/rejection preservation, and strict security checks (`401/403`).\n\n### Weak Test Patterns to Avoid\n- **Tautological Mocks:** Asserting that a mock returns the exact dummy value you just programmed hides real SQL, JSON contract, and validation bugs!\n- **Shared Mutable State:** Sharing global static state or fixed DB rows across tests introduces flaky execution-order failures.",
            "ar": "لا تُفقد الاختبار معناه بوضع بيانات وهمية تُنجح النتيجة حتماً؛ اختبر القواعد الفعلية مثل الحفظ الحقيقي وحماية الصلاحيات وتعدد الطلبات.\n\n### أخطاء اختبارات يجب تجنبها\n- **اختبارات الـ Mock الدائرية:** التحقق فقط من قيمة وهمية قمت ببرمجتها يخفي أعطال SQL وعقود البيانات.\n- **مشاركة حالة متغيرة:** مشاركة بيانات عامة بين الاختبارات تجعل نجاحها متقلباً حسب الترتيب."
          },
          "questions": [
            {
              "id": "q-test-mock-trap",
              "question": {
                "en": "Why should critical backend endpoints (like subscription upgrades or quiz grading) have Integration Tests exercising a real EF Core `DbContext`?",
                "ar": "لماذا تحتاج المسارات الحساسة مثل ترقية الاشتراكات وتصحيح الاختبارات إلى Integration Tests تمر فعلياً بـ DbContext؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "To slow down CI pipelines intentionally",
                    "ar": "لإبطاء البناء عمداً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "To verify query filters, database constraints, state preservation, and HTTP responses work together cleanly",
                    "ar": "للتحقق من عمل الشروط والقيود وحفظ الحالات والاستجابات معاً بصورة حقيقية لا نظرية"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Because unit tests disable assertions",
                    "ar": "لأن اختبارات الوحدات تمنع التحقق"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Controller + EF DbContext tests catch subtle state loss (like erasing an active paid subscription upon pending request creation!) before release.",
                "ar": "اختبارات التكامل تكتشف أخطاء حالة البيانات مثل مسح اشتراك نشط عند إرسال طلب جديد أو رفضه."
              }
            }
          ]
        },
        {
          "id": "sec-test-doubles-lab",
          "type": "interactive",
          "title": {
            "en": "Interactive Lab: Real DB vs Fake vs Tautological Mock",
            "ar": "المختبر التفاعلي: قاعدة حقيقية مقابل Fake و Mock المفرط"
          },
          "isRequired": true,
          "interactiveModuleId": "testing-qa-visualizer",
          "content": {
            "en": "Open the **Test Doubles & DB Realism** tab below to see why tautological mocks pass even when real SQL constraint bugs slip straight into production.",
            "ar": "افتح تبويب **بدائل الاختبار وواقعية القاعدة** أدناه لمقارنة قدرة كل نوع على كشف أعطال قيود قاعدة البيانات."
          }
        },
        {
          "id": "sec-test-summary",
          "type": "summary",
          "title": {
            "en": "Testing & QA Verification Checklist",
            "ar": "ملخص الاختبارات وهندسة الجودة"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Follow the Testing Pyramid: broad fast AAA unit tests, solid EF/API integration tests, focused critical-path E2E journeys.\n- Use Equivalence Partitioning and Boundary Value Analysis (`min - 1`, `min`, `max`, `max + 1`) to catch subtle fencepost errors.\n- Never relax assertions or over-mock away real DB and security behavior just to get a green test run.",
            "ar": "الخلاصة:\n- اتبع هرم الاختبارات: قاعدة عريضة من اختبارات الوحدة السريعة، تكامل حقيقي مع القاعدة والـ API، واختبارات E2E للمسارات الأساسية.\n- استخدم تقسيم التكافؤ وتحليل القيم الحدية لاكتشاف أخطاء الحدود الدقيقة.\n- لا تخفف التوقعات أو تفرط في الـ Mock على حساب اختبار المنطق والقيود الحقيقية."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "SE-TST-M-004"
  ]
})
    ]
  })
};
