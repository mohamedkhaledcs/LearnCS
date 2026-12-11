import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 31. sess-ga-bfs-shortest (need 2)
  {
    id: "V2-DT2-001",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-bfs-shortest",
    domain: "Algorithms",
    topic: "Graph Algorithms",
    subtopic: "BFS Mark-on-Push",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "In BFS on an undirected grid, what bug occurs if you mark `visited[v] = true` only when POPPING from the queue instead of when PUSHING?",
      ar: "في BFS على شبكة غير موجهة، ما الخلل الذي يقع عند وسم `visited[v] = true` لحظة السحب بدل لحظة الإدخال؟"
    },
    correct: {
      en: "Shared neighbors get pushed repeatedly blowing up queue memory",
      ar: "يدخل الجيران المشتركون الطابور مرارا فتتضخم الذاكرة والوقت"
    },
    distractors: [
      {
        en: "Shortest-path hop distances invert so deeper edges finish before root neighbors",
        ar: "تنعكس مسافات القفز فتكتمل الحواف العميقة قبل جيران الجذر"
      },
      {
        en: "DFS depth cycles replace breadth ordering silently inside contiguous queues",
        ar: "تحل دورات البحث بالعمق محل الترتيب بالعرض داخل الطابور المتصل"
      },
      {
        en: "Diagonal grid corners lose reachability whenever start cells equal zero",
        ar: "تفقد أركان الشبكة القطرية قابلية الوصول متى ساوت نقطة البداية صفرا"
      }
    ],
    explanation: {
      en: "Multiple nodes at distance d can neighbor the same node at d + 1; marking visited upon enqueue prevents exponential duplicate queue entries.",
      ar: "الوسم قبل الإدخال يمنع تكرار إضافة العقدة نفسها من عدة جيران في الطبقة نفسها."
    }
  },
  {
    id: "V2-DT2-002",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-bfs-shortest",
    domain: "Algorithms",
    topic: "Graph Algorithms",
    subtopic: "0-1 BFS Deque",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When graph edge weights are strictly `{0, 1}`, how can 0-1 BFS beat Dijkstra's `O((V + E) log V)` down to strict `O(V + E)`?",
      ar: "عندما تكون أوزان الحواف محصورة في `{0, 1}`، كيف يتفوق 0-1 BFS على ديكسترا ويصل إلى `O(V + E)`؟"
    },
    correct: {
      en: "Use a Deque pushing 0-weight targets to front and 1-weight to back",
      ar: "استخدام Deque بوضع وزن 0 في المقدمة ووزن 1 في النهاية"
    },
    distractors: [
      {
        en: "Convert zero-weight links into priority buckets stored inside sorted heaps",
        ar: "تحويل الروابط الصفرية إلى دلاء أولوية محفوظة داخل أكوام مرتبة"
      },
      {
        en: "Collapse all weighted pairs via Floyd matrix multiplications prior to queuing",
        ar: "دمج جميع الأزواج الموزونة بضرب مصفوفات فلويد قبل البدء بالطابور"
      },
      {
        en: "Replace breadth traversal cleanly with post-order recursion using boolean marks",
        ar: "استبدال المسح بالعرض بعودية لاحقة الترتيب مع علامات منطقية"
      }
    ],
    explanation: {
      en: "A Deque preserves non-decreasing distance ordering at both ends without any log V priority queue overhead.",
      ar: "الـ Deque يحفظ ترتيب المسافات تصاعديا بإدخال وزن 0 في الأمام و1 في الخلف بلا حاجة للـ Heap."
    }
  },

  // 32. sess-ga-dfs-topo (need 2)
  {
    id: "V2-DT2-003",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "DFS 3-Color Cross Edge",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "During Directed DFS cycle checks, hitting a BLACK (completely finished, state = 2) neighbor represents what kind of edge?",
      ar: "أثناء فحص الدورات بالـ DFS في رسم موجه، مصادفة جار أسود BLACK (منتهٍ كليا) تدل على أي نوع حافة؟"
    },
    correct: {
      en: "A safe forward or cross edge with no active cycle",
      ar: "حافة أمامية أو متقاطعة آمنة ولا تمثل دورة"
    },
    distractors: [
      {
        en: "A guaranteed back-edge loop connecting back to a currently active ancestor",
        ar: "حافة خلفية أكيدة تعود إلى أحد الأسلاف النشطين حاليا في المكدس"
      },
      {
        en: "A disconnected bipartite edge dividing components into two odd cycles",
        ar: "حافة ثنائية منفصلة تقسم المكونات إلى دورتين فرديتي الطول"
      },
      {
        en: "A sink bottleneck requiring infinite topological restarts during Kahn queue runs",
        ar: "عنق زجاجة يتطلب إعادة تشغيل طوبولوجية متكررة في خوارزمية كان"
      }
    ],
    explanation: {
      en: "Only hitting a GRAY node (state = 1, active on recursion stack) signals a directed cycle; BLACK nodes have already exited.",
      ar: "العقدة الرمادية GRAY وحدها تعني أننا ما زلنا داخل استدعائها فتكشف الدورة، أما BLACK فقد انتهت."
    }
  },
  {
    id: "V2-DT2-004",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "Graph Traversal",
    subtopic: "Lexicographical Topological Sort",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How do you modify Kahn's Topological Sort to output the lexicographically SMALLEST valid dependency order?",
      ar: "كيف تعدّل خوارزمية كان للفرز الطوبولوجي لإنتاج أصغر ترتيب معجمي صالح للمهام؟"
    },
    correct: {
      en: "Replace the FIFO queue with a Min-Heap ordered by node ID",
      ar: "استبدال الطابور العادي بكومة صغرى مرتبة حسب رقم العقدة"
    },
    distractors: [
      {
        en: "Reverse all directed edges first then run iterative post-order DFS loops",
        ar: "عكس جميع الحواف الموجهة أولا ثم تشغيل بحث العمق بعدي الترتيب"
      },
      {
        en: "Sort adjacency lists in descending order before running plain BFS traversals",
        ar: "ترتيب قوائم الجوار تنازليا قبل تنفيذ بحث عرض تقليدي"
      },
      {
        en: "Break zero-indegree ties by selecting vertices holding maximal out-degree counts",
        ar: "فك تساوي الدرجات الداخلية الصفرية باختيار العقدة الأعلى خروجا"
      }
    ],
    explanation: {
      en: "Whenever multiple tasks have indegree == 0 concurrently, a min-heap picks the smallest ready ID first cleanly in O((V + E) log V).",
      ar: "استخدام Min-Heap يضمن اختيار المهمة الجاهزة ذات الرقم الأصغر دائما."
    }
  },

  // 33. sess-twp-opposite-ends (need 2)
  {
    id: "V2-DT2-005",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-opposite-ends",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Container With Most Water",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In 'Container With Most Water' (`area = min(h[L], h[R]) * (R - L)`), why should opposite pointers always step inward from the SHORTER wall?",
      ar: "في مسألة 'أكبر وعاء ماء'، لماذا نُحرك المؤشر من ناحية الحائط الأقصر دائما نحو الداخل؟"
    },
    correct: {
      en: "Moving the taller wall can only shrink width while height stays capped",
      ar: "تحريك الحائط الأطول ينقص العرض فقط بينما يظل الارتفاع محكوما بالأقصر"
    },
    distractors: [
      {
        en: "Because sorting container bar heights beforehand enables binary mid searches",
        ar: "لأن ترتيب ارتفاعات الأعمدة مسبقا يتيح البحث الثنائي عن المنتصف"
      },
      {
        en: "Moving the shorter bar preserves horizontal width across remaining pairs",
        ar: "تحريك العمود الأقصر يحافظ على العرض الأفقي ثابتا عبر كل الأزواج"
      },
      {
        en: "Taller endpoints guarantee monotonic ascending sums along center slices",
        ar: "تضمن الأطراف الأطول مجاميع تصاعدية رتيبة عبر الشرائح الوسطى"
      }
    ],
    explanation: {
      en: "Area is limited by `min(h[L], h[R])`; moving the taller wall can never beat the current area at smaller width, so we safely discard the shorter bound.",
      ar: "لا أمل في تعظيم المساحة مع تضييق العرض إلا باستبدال الحائط الأقصر أملا في عمود أطول."
    }
  },
  {
    id: "V2-DT2-006",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-opposite-ends",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "In-Place Deduplication Loop",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Tracing slow/fast two-pointer deduplication on sorted `[1, 1, 2, 2, 3]` with `slow = 0`, what is `slow + 1` (unique length)?",
      ar: "بتتبع إزالة التكرار بالمؤشرين البطيء والسريع على `[1, 1, 2, 2, 3]` بدئا من `slow = 0`، ما عدد العناصر المتفردة `slow + 1`؟"
    },
    correct: {
      en: "3, rewriting the prefix cleanly in-place to [1, 2, 3]",
      ar: "3 مع إعادة كتابة المقدمة في مكانها لتصبح [1, 2, 3]"
    },
    distractors: [
      {
        en: "5, retaining trailing positions unchanged because slow never advances backward",
        ar: "5 مع إبقاء الخانات الخلفية لأن المؤشر البطيء لا يتراجع"
      },
      {
        en: "2, counting strictly indices where fast encounters consecutive duplicate skips",
        ar: "2 بعدّ الفهارس التي يتخطى فيها المؤشر السريع قيما متكررة فقط"
      },
      {
        en: "4, allocating an auxiliary set whenever zero-index duplicates align adjacent",
        ar: "4 بحجز مجموعة مساعدة كلما تجاور عنصران متماثلان في البداية"
      }
    ],
    explanation: {
      en: "Each time a[fast] !== a[slow], increment slow and write a[++slow] = a[fast], yielding prefix length slow + 1 = 3 in O(N) time and O(1) extra space.",
      ar: "يتقدم البطيء فقط عند رؤية قيمة جديدة مختلفة، فيضغط [1, 2, 3] بأول 3 خانات دون ذاكرة إضافية."
    }
  },

  // 34. sess-twp-sliding-window (need 3)
  {
    id: "V2-DT2-007",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-sliding-window",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Smallest Subarray >= Target",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Finding the SHORTEST contiguous subarray with sum >= 7 on positive `[2, 3, 1, 2, 4, 3]` via sliding window returns what length?",
      ar: "في إيجاد أقصر مصفوفة فرعية متصلة مجموعها >= 7 في `[2, 3, 1, 2, 4, 3]` بالنافذة المنزلقة، ما الطول الناتج؟"
    },
    correct: {
      en: "2 (from slice [4, 3])",
      ar: "2 (من الشريحة [4, 3])"
    },
    distractors: [
      {
        en: "3 (stopping once window [1, 2, 4] reaches target 7 cleanly)",
        ar: "3 (بالتوقف فور بلوغ النافذة [1, 2, 4] الهدف سبعة)"
      },
      {
        en: "4 (recording the earliest window [2, 3, 1, 2] exceeding threshold)",
        ar: "4 (بتسجيل أول نافذة [2, 3, 1, 2] تتجاوز عتبة السبعة)"
      },
      {
        en: "1 (binary searching largest standalone element four against target)",
        ar: "1 (بفحص أكبر عنصر منفرد وهو الأربعة مقارنة بالهدف)"
      }
    ],
    explanation: {
      en: "While sum >= 7, shrink L and record `minLen = min(minLen, R - L + 1)`; `[4, 3]` shrinks cleanly down to length 2.",
      ar: "طالما المجموع >= 7 نقلص L ونسجل أقل طول، فتعطي [4, 3] الطول 2."
    }
  },
  {
    id: "V2-DT2-008",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-sliding-window",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Negative Numbers Alternative",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "For 'Shortest Subarray with Sum >= K' WHEN array values MAY BE NEGATIVE, what structure replaces plain two-pointers for O(N) time?",
      ar: "في إيجاد أقصر مصفوفة فرعية بمجموع >= K مع وجود أعداد سالبة، ما البنية البديلة لتحقيق زمن O(N)؟"
    },
    correct: {
      en: "Prefix Sums plus a Monotonic Increasing Deque",
      ar: "المجاميع التراكمية مع طابور مزدوج رتيب تصاعديا (Monotonic Deque)"
    },
    distractors: [
      {
        en: "Sorting all original elements first before running opposite-end checks",
        ar: "فرز جميع العناصر الأصلية أولا قبل تشغيل المؤشرين المتقابلين"
      },
      {
        en: "Running fixed-size binary search directly on non-monotonic window widths",
        ar: "تشغيل البحث الثنائي مباشرة على أطوال نوافذ غير رتيبة"
      },
      {
        en: "Storing running positive counts inside two independent recursive call stacks",
        ar: "تخزين العدادات الموجبة الجارية داخل مكدسين عوديين منفصلين"
      }
    ],
    explanation: {
      en: "With prefix sums P, we seek closest j < i with P[i] - P[j] >= K; popping front when valid and back when P[i] <= P[dq.back()] preserves O(N).",
      ar: "المجاميع التراكمية مع Deque يحذف الجذور الأكبر والأبعد يعوضان غياب الرتابة مع الأعداد السالبة."
    }
  },
  {
    id: "V2-DT2-009",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-sliding-window",
    domain: "Competitive Programming",
    topic: "Two Pointers & Sliding Window",
    subtopic: "Character Index Jump",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In 'Longest Substring Without Repeating Characters', if `lastSeen[ch] = 2` and current `L = 4`, how should `L` update when seeing `ch` again at `R = 6`?",
      ar: "في مسألة 'أطول نص بدون تكرار'، إذا كان `lastSeen[ch] = 2` والحد الأيسر `L = 4`، كيف يُحدث `L` عند ظهور `ch` عند `R = 6`؟"
    },
    correct: {
      en: "Keep L = max(L, lastSeen[ch] + 1) so L never jumps backward",
      ar: "استخدام L = max(L, lastSeen[ch] + 1) حتى لا يتراجع L للخلف"
    },
    distractors: [
      {
        en: "Assign L = lastSeen[ch] + 1 directly so index resets to three cleanly",
        ar: "تعيين L = lastSeen[ch] + 1 مباشرة ليعود المؤشر إلى ثلاثة بنظافة"
      },
      {
        en: "Clear the entire character map whenever any duplicate hits window R",
        ar: "مسح خريطة الأحرف كاملة كلما ظهر حرف مكرر عند الحد الأيمن"
      },
      {
        en: "Decrement L by one while incrementing R until duplicate characters clear",
        ar: "إنقاص L بمقدار واحد مع زيادة R حتى يزول التكرار"
      }
    ],
    explanation: {
      en: "Stale occurrences outside the current window (`lastSeen < L`) must NEVER move `L` backwards and re-admit duplicates already dropped.",
      ar: "الحرف المشاهد قبل بداية النافذة الحالية خارج النطاق؛ عدم أخذ max قد يرجع L للوراء ويدخل تكرارات قديمة."
    }
  },

  // 35. sess-twp-subarray-merge (need 3)
  {
    id: "V2-DT2-010",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Product < K Edge Case",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "In 'Count Subarrays with Positive Product < K', what happens cleanly if K <= 1 (given all `nums[i] >= 1`) and your inner `while (prod >= k)` lacks `l <= r`?",
      ar: "في عد المصفوفات الفرعية بجداء < K (حيث الأعداد >= 1)، ماذا يحدث لو كان K <= 1 وغاب الشرط `l <= r` في حلقة `while`؟"
    },
    correct: {
      en: "Left pointer l overshoots r risking division bugs and negative window lengths",
      ar: "يتجاوز المؤشر الأيسر l حد r مسببا أخطاء قسمة أو أطوالا سالبة"
    },
    distractors: [
      {
        en: "Single element arrays equal to 1 satisfy product < 1 automatically everywhere",
        ar: "المصفوفات المفردة بالقيمة 1 تحقق الجداء < 1 تلقائيا في كل الحالات"
      },
      {
        en: "Multiplying numbers bigger than 1 stays strictly bounded below target one",
        ar: "يبقى ضرب الأعداد الأكبر من واحد محصورا دائما دون الواحد"
      },
      {
        en: "Pointer r stops advancing past index zero avoiding division by positive items",
        ar: "يتوقف المؤشر r عند الصفر تلقائيا مانعا القسمة على القيم الموجبة"
      }
    ],
    explanation: {
      en: "If k <= 1 no subarray of values >= 1 can have product < k; returning 0 early (and guarding `l <= r`) prevents out-of-bounds reads on `nums[l]`.",
      ar: "عند K <= 1 يكون الجواب صفرا قطعا؛ غياب الحماية يجعل l يتجاوز r."
    }
  },
  {
    id: "V2-DT2-011",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "AtMost-K Subtraction Trick",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why does `atMost(K) - atMost(K - 1)` count subarrays with EXACTLY K distinct values in O(N), when one direct window struggles?",
      ar: "لماذا تنجح الحيلة `atMost(K) - atMost(K - 1)` في عد المصفوفات بـ K قيمة متميزة بالضبط في O(N)؟"
    },
    correct: {
      en: "atMost(K) is monotonic as window grows while exact(K) loses monotonicity",
      ar: "شرط 'على الأكثر K' رتيب مع التوسع بينما شرط 'بالضبط K' غير رتيب"
    },
    distractors: [
      {
        en: "Prefix frequency counts forbid subtracting adjacent bucket states cleanly",
        ar: "تمنع عدادات التكرار التراكمية طرح حالات الدلاء المتجاورة بدقة"
      },
      {
        en: "Distinct counts equal strictly K always grow monotonically when expanding right",
        ar: "تزايد القيم المتميزة يضمن ثبات التساوي مع K دائما عند التوسع"
      },
      {
        en: "Sorting subarrays eliminates overlapping combinations cleanly without counters",
        ar: "فرز المصفوفات الفرعية يلغي التداخلات المركبة بنظافة بلا عدادات"
      }
    ],
    explanation: {
      en: "For a fixed R, adding elements can break equality (`exact = K` could shrink and expand again via duplicates), whereas `distinct <= K` is cleanly monotonic.",
      ar: "قد تمر نافذة بعدة مواقع صالحة بالضبط K لنفس R، لكن 'على الأكثر K' يحكم بداية L واحدة بدقة."
    }
  },
  {
    id: "V2-DT2-012",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "3Sum Duplicate Skipping",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "In sorted 3Sum (`i < L < R`), how do you prevent duplicate triplets WITHOUT post-filtering in a slow HashSet?",
      ar: "في مسألة 3Sum على مصفوفة مرتبة، كيف تتجنب الثلاثيات المكررة دون اللجوء لمجموعة HashSet بطيئة؟"
    },
    correct: {
      en: "Skip identical adjacent i values and skip duplicate L/R values after hits",
      ar: "تخطي قيم i المتساوية مع سابقتها وتخطي تكرار L وR فور إيجاد حل"
    },
    distractors: [
      {
        en: "Return immediately after finding the first matching triplet per outer iteration",
        ar: "الإنهاء الفوري بمجرد إيجاد أول ثلاثية صالحة لكل قيمة خارجية"
      },
      {
        en: "Convert array integers into hash keys dropping duplicate entries upfront",
        ar: "تحويل المصفوفة لقيم متفردة وحذف جميع التكرارات قبل البدء"
      },
      {
        en: "Run binary search strictly on odd array offsets after sorting items",
        ar: "تشغيل بحث ثنائي على الفهارس الفردية حصرا بعد عملية الفرز"
      }
    ],
    explanation: {
      en: "Skipping duplicate entries *while* preserving multiplicity lets [-1, -1, 2] still be formed while banning duplicate output triplets.",
      ar: "حذف التكرارات مسبقا قد يفسد ثلاثيات مثل [-1, -1, 2]؛ التخطي الانتقائي يحفظ الحلول الفريدة."
    }
  },

  // 36. sess-sql-eval-order (need 3)
  {
    id: "V2-DT2-013",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-eval-order",
    domain: "Databases",
    topic: "SQL",
    subtopic: "WHERE vs HAVING Filter Timing",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "If filtering `country = 'EG'` before grouping users by tier, why prefer `WHERE country = 'EG' GROUP BY tier` over `GROUP BY country, tier HAVING country = 'EG'`?",
      ar: "عند التصفية لـ `country = 'EG'` قبل التجميع حسب الفئة، لماذا يتفوق `WHERE` قبل `GROUP BY` على التصفية بـ `HAVING`؟"
    },
    correct: {
      en: "WHERE prunes non-matching rows before expensive grouping and aggregation work",
      ar: "تقوم WHERE باستبعاد الصفوف غير المطابقة قبل كلفة التجميع والحساب"
    },
    distractors: [
      {
        en: "HAVING fails syntactically whenever comparing string literals against table columns",
        ar: "تفشل HAVING نحويا كلما قارنت سلاسل نصية بأعمدة الجدول"
      },
      {
        en: "WHERE lets queries execute aggregates like COUNT(*) inside row filtering predicates",
        ar: "تسمح WHERE بتنفيذ دوال التجميع مثل COUNT(*) داخل شرط الصفوف"
      },
      {
        en: "GROUP BY ignores B-Tree indexes unless filtering sits inside HAVING clauses",
        ar: "تتجاهل GROUP BY فهارس B-Tree ما لم توضع التصفية داخل HAVING"
      }
    ],
    explanation: {
      en: "WHERE runs before GROUP BY (and can leverage indexes immediately), drastically reducing intermediate groups.",
      ar: "تنفذ WHERE قبل GROUP BY فتستفيد من الفهرس وتقلل عدد الصفوف الممررة للتجميع."
    }
  },
  {
    id: "V2-DT2-014",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-eval-order",
    domain: "Databases",
    topic: "SQL",
    subtopic: "Three-Valued NULL Pitfall",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Given rows with `status` values `'ACTIVE'`, `'PAUSED'`, and `NULL`, which rows does `WHERE status <> 'ACTIVE'` return?",
      ar: "لصفوف تحوي قيم `status`: `'ACTIVE'` و`'PAUSED'` و`NULL`، أي صفوف يرجعها الشرط `WHERE status <> 'ACTIVE'`؟"
    },
    correct: {
      en: "Only 'PAUSED', because NULL <> 'ACTIVE' evaluates to UNKNOWN",
      ar: "'PAUSED' فقط لأن المقارنة مع NULL تُنتج UNKNOWN (ليست TRUE)"
    },
    distractors: [
      {
        en: "Both 'PAUSED' and NULL because unequal strings always include missing entries",
        ar: "كلا من 'PAUSED' وNULL لأن عدم المساواة يشمل القيم المفقودة تلقائيا"
      },
      {
        en: "Zero rows because three-valued SQL logic rejects entire tables with nulls",
        ar: "صفرا من الصفوف لأن المنطق الثلاثي يرفض الجدول بأكمله عند وجود NULL"
      },
      {
        en: "Throws runtime constraint error unless NULL converts explicitly to empty text",
        ar: "يرمي خطأ وقت التشغيل ما لم تتحول NULL صراحة إلى نص فارغ"
      }
    ],
    explanation: {
      en: "WHERE keeps strictly rows evaluating to TRUE; `NULL <> 'ACTIVE'` yields `UNKNOWN`. Add `OR status IS NULL` (or `IS DISTINCT FROM 'ACTIVE'`) to include nulls.",
      ar: "أي مقارنة بـ `= ` أو `<>` مع NULL تعطي UNKNOWN وتُسقط من النتيجة؛ استخدم `IS NULL` أو `IS DISTINCT FROM`."
    }
  },
  {
    id: "V2-DT2-015",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-eval-order",
    domain: "Databases",
    topic: "SQL",
    subtopic: "COUNT(*) vs COUNT(col)",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Given 10 rows where 3 rows have `email = NULL`, what values do `COUNT(*)` and `COUNT(email)` return respectively?",
      ar: "في جدول من 10 صفوف منها 3 صفوف فيها `email = NULL`، ما ناتج `COUNT(*)` و`COUNT(email)` على الترتيب؟"
    },
    correct: {
      en: "COUNT(*) = 10 and COUNT(email) = 7",
      ar: "COUNT(*) = 10 وCOUNT(email) = 7"
    },
    distractors: [
      {
        en: "Both return 7 after automatically dropping any rows holding nullable fields",
        ar: "كلاهما يرجع 7 بعد إسقاط أي صفوف تحتوي حقولا فارغة تلقائيا"
      },
      {
        en: "Both return 10 because SQL aggregate functions coerce nulls into zeros",
        ar: "كلاهما يرجع 10 لأن دوال التجميع تحوّل NULL تلقائيا إلى أصفار"
      },
      {
        en: "COUNT(*) = 7 while COUNT(email) = 3 counting strictly null mismatches",
        ar: "COUNT(*) = 7 بينما COUNT(email) = 3 بعد القيم الفارغة فقط"
      }
    ],
    explanation: {
      en: "COUNT(*) counts total matching rows including NULL fields; COUNT(col) skips rows where `col IS NULL`.",
      ar: "تحسب COUNT(*) جميع الصفوف بينما تستبعد COUNT(col) الصفوف التي فيها العمود NULL."
    }
  },

  // 37. sess-nrm-anomalies-fds (need 2)
  {
    id: "V2-DT2-016",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Normalization",
    subtopic: "Update Anomaly Fix",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Storing `(order_id, customer_id, customer_email)` inside one flat `Orders` table forces rewriting 500 historical rows when a customer changes email. Which anomaly is this?",
      ar: "تخزين `(order_id, customer_id, customer_email)` في جدول `Orders` واحد يضطرك لتعديل 500 صف عند تغيير بريد العميل. ما اسم هذا التشوه؟"
    },
    correct: {
      en: "Update Anomaly caused by redundant transitive dependency",
      ar: "تشوه التحديث (Update Anomaly) نتيجة التكرار والاعتماد المتعدي"
    },
    distractors: [
      {
        en: "Phantom Read Anomaly triggered across concurrent repeatable snapshot transactions",
        ar: "تشوه القراءة الشبحية الناتج عن المعاملات المتزامنة متكررة القراءة"
      },
      {
        en: "Page Split Anomaly inside B+Tree leaf fanout blocks during sequential inserts",
        ar: "تشوه انشطار الصفحات داخل عقد شجرة B+Tree أثناء الإدراج المتتابع"
      },
      {
        en: "Hash Collision Anomaly caused whenever customer IDs exceed bucket size",
        ar: "تشوه تصادم التجزئة عند تجاوز أرقام العملاء لسعة الدلو"
      }
    ],
    explanation: {
      en: "Here `order_id -> customer_id -> customer_email` violates 3NF; factoring `customer_email` into `Customers(customer_id PK, email)` updates 1 row cleanly.",
      ar: "هذا انتهاك للصورة الطبيعية الثالثة 3NF، وعلاجه نقل البريد لجدول Customers ليتحدث بصف واحد."
    }
  },
  {
    id: "V2-DT2-017",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Database Normalization",
    subtopic: "Controlled Snapshot Exception",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Even knowing 3NF, why do real e-commerce `OrderItems` tables intentionally duplicate `unit_price_at_purchase` from `Products`?",
      ar: "رغم قواعد الصورة الثالثة 3NF، لماذا تكرر جداول `OrderItems` الحقيقية عمود `unit_price_at_purchase` من جدول المنتجات؟"
    },
    correct: {
      en: "To preserve an immutable historical invoice price when catalog prices change",
      ar: "لحفظ سعر الفاتورة التاريخي ثابتا إذا تغير سعر المنتج لاحقا"
    },
    distractors: [
      {
        en: "Because relational SQL joins forbid referencing integer price decimals reliably",
        ar: "لأن روابط SQL العلائقية تمنع الرجوع إلى الأعمدة العشرية للأسعار"
      },
      {
        en: "To satisfy First Normal Form constraints by repeating values per transaction",
        ar: "لتحقيق الصورة الطبيعية الأولى بتكرار القيم داخل كل معاملة"
      },
      {
        en: "Because primary keys on Product rows rotate every time checkout completes",
        ar: "لأن المفاتيح الأساسية لجدول المنتجات تتغير عند إتمام كل طلب"
      }
    ],
    explanation: {
      en: "Notice this is NOT strictly an FD `product_id -> price_at_purchase` (historical price depends on purchase timestamp), so freezing a snapshot preserves accounting truth.",
      ar: "السعر وقت الشراء حقيقة تاريخية مرتبطة بالطلب وليست مجرد نسخة من السعر الحالي للمنتج."
    }
  },

  // 38. sess-idx-btree-pages (need 2)
  {
    id: "V2-DT2-018",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-btree-pages",
    domain: "Databases",
    topic: "Indexing",
    subtopic: "Composite Left-Prefix Rule",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "A composite index exists on `(tenant_id, created_at)`. Which SQL query CANNOT efficiently seek the leading B+Tree order?",
      ar: "يوجد فهرس مركب على `(tenant_id, created_at)`. أي استعلام لا يستطيع استخدام مقدمة شجرة B+Tree بفعالية؟"
    },
    correct: {
      en: "WHERE created_at >= '2026-01-01' without filtering tenant_id first",
      ar: "WHERE created_at >= '2026-01-01' بدون تصفية tenant_id أولا"
    },
    distractors: [
      {
        en: "WHERE tenant_id = 42 AND created_at >= '2026-01-01' sorted ascending",
        ar: "WHERE tenant_id = 42 AND created_at >= '2026-01-01' مرتبا تصاعديا"
      },
      {
        en: "WHERE tenant_id = 42 ordering all rows chronologically without limit",
        ar: "WHERE tenant_id = 42 مع فرز جميع الصفوف زمنيا بلا حد"
      },
      {
        en: "WHERE tenant_id IN (10, 20) narrowing exact leading partition keys",
        ar: "WHERE tenant_id IN (10, 20) لتضييق مفاتيح القسم الأولى بدقة"
      }
    ],
    explanation: {
      en: "Composite B+Tree keys sort primarily by the leftmost column (`tenant_id`), so `created_at` alone is scattered across every tenant unless indexed separately.",
      ar: "ترتب الشجرة حسب العمود الأيسر أولا؛ التصفية بالعمود الثاني وحده تفقد ميزة البحث المتصل."
    }
  },
  {
    id: "V2-DT2-019",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-btree-pages",
    domain: "Databases",
    topic: "Query Optimization",
    subtopic: "Non-SARGable Predicate Trap",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "Why does `WHERE LOWER(email) = 'ali@site.com'` trigger a Sequential Scan ignoring an ordinary index on `(email)`?",
      ar: "لماذا يدفع `WHERE LOWER(email) = 'ali@site.com'` المحرك لمسح الجدول كاملا متجاهلا الفهرس العادي على `(email)`؟"
    },
    correct: {
      en: "Wrapping the indexed column in a function breaks B-Tree key matching",
      ar: "تغليف العمود المفهرس بدالة يكسر مطابقة مفاتيح شجرة B-Tree"
    },
    distractors: [
      {
        en: "String equality comparisons never utilize B+Tree leaves across PostgreSQL tables",
        ar: "مقارنات النصوص المتساوية لا تستخدم فهارس B+Tree مطلقا في PostgreSQL"
      },
      {
        en: "B-Tree pages store uppercase hashes that drop all case-sensitive matches cleanly",
        ar: "تخزن صفحات B-Tree قيما كبيرة الأحرف تتجاهل التطابق الحساس للحالة"
      },
      {
        en: "Sequential scans run faster in memory once index cardinality hits 10 million",
        ar: "المسح المتسلسل أسرع في الذاكرة متى بلغ عدد القيم الفريدة 10 ملايين"
      }
    ],
    explanation: {
      en: "The index stores raw `email` order, not `LOWER(email)`. Either index an expression `ON users (LOWER(email))` or store canonicalized lowercase text.",
      ar: "الفهرس مرتب بالقيمة الخام لا المخرجة من الدالة؛ أنشئ فهرسا تعبيريا على `(LOWER(email))` أو وحد حالة النص."
    }
  },

  // 39. sess-acd-acid-wal (need 2)
  {
    id: "V2-DT2-020",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-acid-wal",
    domain: "Databases",
    topic: "Transactions",
    subtopic: "PostgreSQL MVCC Advantage",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Under PostgreSQL MVCC (`Multi-Version Concurrency Control`), why don't long analytics `SELECT` queries block concurrent row `UPDATE` writers?",
      ar: "تحت نظام MVCC في PostgreSQL، لماذا لا تحجب استعلامات `SELECT` الطويلة عمليات `UPDATE` المتزامنة؟"
    },
    correct: {
      en: "Readers inspect older row snapshots while writers create new row versions",
      ar: "يقرأ القراء لقطات الصفوف السابقة بينما ينشئ الكتاب نسخا أحدث"
    },
    distractors: [
      {
        en: "MVCC disables Durability temporarily until analytical queries disconnect cleanly",
        ar: "يعطل MVCC خاصية الديمومة مؤقتا حتى تنتهي استعلامات التحليل"
      },
      {
        en: "Updates bypass write-ahead logging whenever concurrent table scans stay active",
        ar: "تتخطى التحديثات سجل WAL كلما كانت هناك مسوحات جدولية جارية"
      },
      {
        en: "PostgreSQL routes all analytical SELECT queries strictly onto unindexed CSV dumps",
        ar: "يوجه PostgreSQL كل استعلامات SELECT التحليلية إلى نسخ CSV غير مفهرسة"
      }
    ],
    explanation: {
      en: "MVCC attaches transaction ID bounds (`xmin/xmax`) to row versions so readers and writers rarely block each other (requiring periodic VACUUM cleanup).",
      ar: "الاحتفاظ بنسخ مؤرخة للصف يمنع تعارض القارئ والكاتب دون أقفال، مع تنظيف دوري عبر VACUUM."
    }
  },
  {
    id: "V2-DT2-021",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-acid-wal",
    domain: "Databases",
    topic: "Transactions",
    subtopic: "Lost Update / Write Skew",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Under default `READ COMMITTED`, two checkout requests both read `stock = 1`, compute `new = 0`, and update `stock = 0`. What solves this Lost Update cleanly?",
      ar: "تحت مستوى `READ COMMITTED`، قرأ طلبان متزامنان `stock = 1` وكتب كلاهما `stock = 0`. كيف تعالج ضياع التحديث هذا بأمان؟"
    },
    correct: {
      en: "Use atomic conditional SQL `SET stock = stock - 1 WHERE stock >= 1`",
      ar: "تحديث ذري مشروط بـ `SET stock = stock - 1 WHERE stock >= 1` أو `FOR UPDATE`"
    },
    distractors: [
      {
        en: "Run separate client-side JavaScript retry timers waiting 50ms before querying",
        ar: "تشغيل مؤقتات انتظار 50 ملي ثانية في المتصفح قبل إرسال الاستعلام"
      },
      {
        en: "Drop database uniqueness constraints so concurrent writes append twin rows safely",
        ar: "إزالة قيود التفرد في القاعدة لتخزين التعديلات المتزامنة كصفين منفصلين"
      },
      {
        en: "Switch isolation down to READ UNCOMMITTED to read uncommitted in-flight math",
        ar: "خفض العزل إلى READ UNCOMMITTED لقراءة القيم غير المثبتة فورا"
      }
    ],
    explanation: {
      en: "Application read-modify-write under Read Committed races silently; atomic `WHERE stock >= 1`, `SELECT ... FOR UPDATE`, or Serializable + retry prevents overselling.",
      ar: "القراءة في التطبيق ثم التعديل تسمح بالتصادم؛ القفل `FOR UPDATE` أو الطرح الذري المشروط يحسمها في القاعدة."
    }
  },

  // 40. sess-os-proc-context-fork (need 2)
  {
    id: "V2-DT2-022",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Processes & Threads",
    subtopic: "Copy-on-Write fork()",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why does `fork()` finish in microseconds on a 4 GB parent process instead of immediately copying all 4 GB of RAM?",
      ar: "لماذا ينتهي استدعاء `fork()` خلال ميكروثوانٍ لعملية تستهلك 4 GB من الذاكرة بدل نسخ كل المساحة فورا؟"
    },
    correct: {
      en: "Copy-on-Write marks shared pages read-only and copies only on write",
      ar: "النسخ عند الكتابة CoW يشارك الصفحات للقراءة ولا ينسخ إلا الصفحة المعدلة"
    },
    distractors: [
      {
        en: "Both parent and child share mutable stack variables permanently without isolation",
        ar: "يتشارك الأب والابن المتغيرات القابلة للتعديل دائما بلا أي عزل"
      },
      {
        en: "The kernel compresses all 4 GB pages straight to NVMe swap before continuing",
        ar: "تضغط النواة الـ 4 GB كلها نحو القرص الصلب قبل استئناف التنفيذ"
      },
      {
        en: "Child processes skip allocating any private page table until exiting main",
        ar: "تتجنب العملية الابنة تخصيص أي جدول صفحات خاص حتى اللحظة الأخيرة"
      }
    ],
    explanation: {
      en: "The kernel duplicates lightweight Page Table Entries marked read-only; if `exec()` follows soon after, almost zero data pages are ever copied.",
      ar: "إذا تبعها `exec()` كما في الصدفة Shell فلن يُنسخ شيء تقريبا؛ يُنسخ فقط ما يُكتب فيه فعليا."
    }
  },
  {
    id: "V2-DT2-023",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Process Lifecycle",
    subtopic: "Wait() Prevents Zombies",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "If a parent server spawns short-lived workers via `fork()` and never calls `wait()` / `waitpid()`, what OS resource eventually exhausts?",
      ar: "إذا أنشأ خادم عمليات فرعية بـ `fork()` ولم يستدعِ `wait()` أو `waitpid()` عند موتها، ما المورد الذي ينفد تدريجيا؟"
    },
    correct: {
      en: "Process table PID entries stay stuck as Zombie records",
      ar: "خانات جدول العمليات (PIDs) تبقى محجوزة كعمليات شبحية Zombie"
    },
    distractors: [
      {
        en: "All child processes re-parent themselves under user shells locking TCP sockets",
        ar: "تربط كل العمليات الابنة نفسها بطرفية المستخدم حاجزة منافذ TCP"
      },
      {
        en: "Finished processes reload executable code sections continuously back into L1 RAM",
        ar: "تعيد العمليات المنتهية تحميل مقاطع الشيفرة باستمرار داخل ذاكرة L1"
      },
      {
        en: "Hard disk inodes grow endlessly because kernel wait queues write exit logs",
        ar: "تمتلئ عقد Inodes في القرص لأن طوابير الانتظار تكتب سجلات خروج ضخمة"
      }
    ],
    explanation: {
      en: "A terminated child keeps its minimal PCB entry + exit code until its parent reaps it via `wait()`; thousands of unreaped zombies block spawning new PIDs.",
      ar: "تحتفظ النواة بمدخل العملية المنتهية لتسليم رمز الخروج للأب؛ إهمال `wait` يستهلك حد الـ PIDs المتاح."
    }
  },

  // 41. sess-os-sched-fundamentals (need 3)
  {
    id: "V2-DT2-024",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Short vs Medium vs Long Scheduler",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Which OS scheduler reduces the degree of multiprogramming by suspending idle processes out of RAM to backing store during memory pressure?",
      ar: "أي مستوى جدولة في نظام التشغيل يقلل درجة تعدد البرامج بإخراج العمليات مؤقتا من الرام إلى القرص عند ضغط الذاكرة؟"
    },
    correct: {
      en: "Medium-Term Scheduler (Swapper)",
      ar: "المجدول متوسط المدى (Swapper)"
    },
    distractors: [
      {
        en: "Short-Term CPU Dispatcher running every millisecond across hardware interrupts",
        ar: "موزع المعالج قصير المدى الذي يعمل كل ملي ثانية عند المقاطعات"
      },
      {
        en: "Interrupt Descriptor Vector controller translating TLB page offsets directly",
        ar: "متحكم جدول المقاطعات المسؤول عن ترجمة إزاحات صفحات الذاكرة"
      },
      {
        en: "User-space thread pool library allocating stack frames cleanly inside malloc",
        ar: "مكتبة خيوط مساحة المستخدم المخصصة لإطارات المكدس داخل الـ heap"
      }
    ],
    explanation: {
      en: "Long-term admits jobs; Short-term picks the next Ready thread for a CPU core every ms; Medium-term swaps out/in active sets to cure thrashing.",
      ar: "متوسط المدى يعلق بعض العمليات ويخرجها للقرص لتخفيف التزاحم على الإطارات المتاحة."
    }
  },
  {
    id: "V2-DT2-025",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "I/O-Bound Scheduling Priority",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why should an OS favor interactive I/O-bound threads right after they wake up from waiting on disk/keyboard?",
      ar: "لماذا يفضّل نظام التشغيل الخيوط المرتبطة بالإدخال/الإخراج I/O-bound فور استيقاظها من الانتظار؟"
    },
    correct: {
      en: "They run brief CPU bursts and return quickly keeping disks and UI responsive",
      ar: "تستهلك نبضات معالج قصيرة جدا وتبقي القرص والواجهة سريعي الاستجابة"
    },
    distractors: [
      {
        en: "Giving I/O tasks long CPU slices lets them finish heavy numerical loops early",
        ar: "منحها شرائح طويلة ينهي حساباتها العددية الضخمة في وقت مبكر"
      },
      {
        en: "I/O threads bypass OS page-table translation eliminating context switch latency",
        ar: "تتجاوز خيوط الإدخال ترجمة جداول الصفحات فتلغي كلفة تبديل السياق"
      },
      {
        en: "Because CPU-bound batch jobs automatically disable keyboard interrupt handlers",
        ar: "لأن المهام المكثفة للمعالج تعطل تلقائيا مقاطعات لوحة المفاتيح"
      }
    ],
    explanation: {
      en: "Running a 1ms I/O thread right away fires off its next async disk read early, maximizing overlap of CPU and I/O devices without starving batch jobs.",
      ar: "خدمتها السريعة تطلق طلب القرص التالي فورا وتعمل الأجهزة بالتوازي دون تعطيل ملموس للمعالج."
    }
  },
  {
    id: "V2-DT2-026",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Cooperative Scheduling Risk",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "In a purely Non-Preemptive (Cooperative) kernel without timer interrupts, what happens if one thread enters `while (true) {}`?",
      ar: "في نواة تعاونية غير استباقية (بلا مقاطعة مؤقت)، ماذا يحدث إذا دخل خيط واحد حلقة `while (true) {}`؟"
    },
    correct: {
      en: "That CPU core freezes completely stalling all other ready threads",
      ar: "يتجمد نواة المعالج كليا وتُشل جميع الخيوط الجاهزة الأخرى"
    },
    distractors: [
      {
        en: "The dispatcher immediately pauses the infinite loop after one quantum slice",
        ar: "يوقف الموزع الحلقة اللانهائية تلقائيا فور انتهاء شريحة زمنية واحدة"
      },
      {
        en: "The runtime promotes lower queues cleanly above the looping worker thread",
        ar: "يرقّي وقت التشغيل الطوابير الأدنى تلقائيا فوق الخيط العالق في الحلقة"
      },
      {
        en: "Virtual memory reclaims looping thread code segments within ten milliseconds",
        ar: "تسترد الذاكرة الافتراضية شيفرة الحلقة تلقائيا خلال عشر ملي ثوان"
      }
    ],
    explanation: {
      en: "Without preemption via hardware timer interrupts, a running thread keeps the CPU until it explicitly yields, blocks on I/O, or exits.",
      ar: "بدون مقاطعة المؤقت، لا يفلت الخيط المعالج إلا باختياره عند التوقف أو الانتظار."
    }
  },

  // 42. sess-os-sched-criteria (need 2)
  {
    id: "V2-DT2-027",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "CPU Scheduling Criteria",
    subtopic: "Wait vs Response Formula",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Under Round Robin, Process P arrives at `t = 0` with `burst = 5`. It runs `[0..2]`, waits `[2..6]`, runs `[6..9]`, and exits at `9`. What are Response Time and Waiting Time?",
      ar: "في جدولة RR، وصلت P عند `t = 0` بمدة `5`؛ عملت `[0..2]` ثم انتظرت `[2..6]` ثم عملت `[6..9]` وانتهت عند `9`. ما زمن الاستجابة وزمن الانتظار؟"
    },
    correct: {
      en: "Response Time = 0 and Waiting Time = 4",
      ar: "زمن الاستجابة = 0 وزمن الانتظار = 4"
    },
    distractors: [
      {
        en: "Response Time = 4 and Waiting Time = 9 totaling full turn elapsed",
        ar: "زمن الاستجابة = 4 وزمن الانتظار = 9 بحساب المدة الكلية"
      },
      {
        en: "Response Time = 2 and Waiting Time = 6 matching initial slice exits",
        ar: "زمن الاستجابة = 2 وزمن الانتظار = 6 وفق انتهاء الشريحة الأولى"
      },
      {
        en: "Response Time = 0 and Waiting Time = 0 because P started immediately",
        ar: "زمن الاستجابة = 0 وزمن الانتظار = 0 لأن العملية بدأت فورا"
      }
    ],
    explanation: {
      en: "Response = FirstRun(0) - Arrival(0) = 0; Turnaround = 9 - 0 = 9; Waiting = Turnaround(9) - Burst(5) = 4 (idle in `[2..6]`).",
      ar: "الاستجابة لأول تشغيل عند 0 هي 0، بينما الانتظار الإجمالي = الاكتمال(9) - التنفيذ(5) = 4."
    }
  },
  {
    id: "V2-DT2-028",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Tiny Quantum Dispatch Tax",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "If Round Robin sets quantum `q = 0.2 ms` while kernel context switch takes `0.1 ms`, what metric collapses severely?",
      ar: "إذا ضُبطت شريحة Round Robin على `0.2 ms` وكان تبديل السياق يستغرق `0.1 ms`، أي مقياس ينهار بشدة؟"
    },
    correct: {
      en: "Useful CPU Utilization drops ~33% wasted on switching overhead",
      ar: "تهبط كفاءة المعالج الفعلية بإهدار قرابة 33% من الوقت في التبديل"
    },
    distractors: [
      {
        en: "First-scheduled Response Time widens linearly beyond non-preemptive FCFS latency",
        ar: "يتسع زمن الاستجابة الأولي خطيا ليتجاوز زمن FCFS غير الاستباقي"
      },
      {
        en: "Throughput rises linearly as shorter slices shrink burst execution counts",
        ar: "ترتفع الإنتاجية خطيا كلما قلّصت الشرائح الصغيرة مدة التنفيذ"
      },
      {
        en: "Low-priority tasks gain higher static priority ratios inside MLQ queues",
        ar: "تكتسب المهام الدنيا أولويات ثابتة أعلى داخل طوابير MLQ"
      }
    ],
    explanation: {
      en: "Every 0.2ms of real work pays 0.1ms of pure OS switching overhead (1/3 of total CPU time!), slowing Turnaround Time for every job.",
      ar: "مقابل كل 0.2 جزء عمل نضيع 0.1 في تبديل السياق (ثلث قدرة المعالج مهدورة!)."
    }
  },

  // 43. sess-os-sched-fcfs (need 3)
  {
    id: "V2-DT2-029",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fcfs",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "FCFS Gantt Calculation",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "At `t = 0`, P1 (burst 12), P2 (burst 3), P3 (burst 3) arrive in order under FCFS. What is the Average Waiting Time across all three?",
      ar: "عند `t = 0` وصلت P1 (12)، P2 (3)، P3 (3) بهذا الترتيب في جدول FCFS. ما متوسط زمن الانتظار للثلاث؟"
    },
    correct: {
      en: "9.0 ((0 + 12 + 15) / 3)",
      ar: "9.0 ((0 + 12 + 15) / 3)"
    },
    distractors: [
      {
        en: "6.0 ((3 + 6 + 9) / 3 averaging shortest bursts first cleanly)",
        ar: "6.0 ((3 + 6 + 9) / 3 بحساب متوسط المهام القصيرة)"
      },
      {
        en: "15.0 ((12 + 15 + 18) / 3 summing cumulative completion instants)",
        ar: "15.0 ((12 + 15 + 18) / 3 بجمع أوقات الاكتمال التراكمية)"
      },
      {
        en: "2.0 ((0 + 3 + 3) / 3 reflecting optimal shortest-first permutation)",
        ar: "2.0 ((0 + 3 + 3) / 3 حسب الترتيب الأمثل للمهام الأقصر)"
      }
    ],
    explanation: {
      en: "P1 runs [0..12] (wait 0), P2 [12..15] (wait 12), P3 [15..18] (wait 15). Average wait = (0 + 12 + 15)/3 = 9 (vs (0 + 3 + 6)/3 = 3 if P1 ran last!).",
      ar: "انتظار P1 صفر وP2 هو 12 وP3 هو 15؛ المجموع 27 / 3 = 9 (تأثير القافلة!)."
    }
  },
  {
    id: "V2-DT2-030",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fcfs",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "FCFS No Starvation",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Does plain FCFS scheduling suffer from indefinite Starvation (assuming finite job bursts)? Why or why not?",
      ar: "هل يعاني جدول FCFS البسيط من المجاعة اللانهائية Starvation (بافتراض انتهاء كل مهمة)؟ ولماذا؟"
    },
    correct: {
      en: "No, strict FIFO arrival ordering ensures every queued job runs eventually",
      ar: "لا، فالترتيب الصارم حسب الوصول يضمن تشغيل كل مهمة بعد من سبقها"
    },
    distractors: [
      {
        en: "Yes, late I/O requests keep resetting CPU burst timers backward indefinitely",
        ar: "نعم، فطلبات الإدخال المتأخرة تعيد تصفير عدادات التنفيذ إلى الخلف باستمرار"
      },
      {
        en: "Yes, shorter burst jobs keep jumping ahead of early CPU-heavy arrivals",
        ar: "نعم، فالمهام الأقصر تقفز باستمرار أمام المهام الطويلة الواصلة مبكرا"
      },
      {
        en: "Only when Ready Queue length drops below two concurrent active threads",
        ar: "فقط حين ينخفض طول طابور الاستعداد دون خيطين نشطين متزامنين"
      }
    ],
    explanation: {
      en: "Since new arrivals join strictly behind existing entries and jobs terminate in finite time, bounded progress holds without aging.",
      ar: "كل وافد جديد ينتظر في آخر الطابور فلا يستطيع تجاوز أصحاب الدور السابقين."
    }
  },
  {
    id: "V2-DT2-031",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fcfs",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "FCFS vs Round Robin",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "With identical arrivals at `t=0`, when do FCFS and non-preemptive Round Robin behave identically?",
      ar: "مع وصول المهام معا عند `t=0`، متى يتطابق سلوك Round Robin مع FCFS تماما؟"
    },
    correct: {
      en: "When time quantum q exceeds the longest CPU burst in the batch",
      ar: "عندما يتجاوز الكوانتم الزمني q أطول مدة تنفيذ بين المهام"
    },
    distractors: [
      {
        en: "When time quantum q approaches one CPU instruction clock tick precisely",
        ar: "عندما يقترب الكوانتم الزمني q من نبضة ساعة واحدة للمعالج بالضبط"
      },
      {
        en: "When every process yields voluntarily on blocking asynchronous disk writes",
        ar: "عندما تتنازل كل عملية طوعا عند عمليات الكتابة غير المتزامنة"
      },
      {
        en: "Whenever priority inheritance temporarily promotes idle kernel daemon tasks",
        ar: "كلما رفعت وراثة الأولوية مهام النواة الخاملة مؤقتا"
      }
    ],
    explanation: {
      en: "If every job finishes within a single quantum slice (`burst <= q`), preemption never fires and RR degenerates cleanly into FCFS.",
      ar: "إذا لم تنتهِ الشريحة قبل إتمام أي عملية فلا يقع أي استباق، فيتطابق الجدول مع FCFS."
    }
  },

  // 44. sess-os-sched-sjf-srtf (need 2)
  {
    id: "V2-DT2-032",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "SRTF Tie-Break Behavior",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Running P1 has `4 ms` remaining when P2 arrives with `burst = 4 ms`. Should preemptive SRTF immediately switch to P2?",
      ar: "تبقى للعملية الجارية P1 مدة `4 ms` عندما وصلت P2 بمدة `4 ms`. هل يستبدلها مجدول SRTF فورا بـ P2؟"
    },
    correct: {
      en: "No, keeping running P1 avoids useless context switch overhead",
      ar: "لا، لأن البقاء على P1 يتفادى كلفة تبديل سياق بلا تحسن زمني"
    },
    distractors: [
      {
        en: "Yes, preemptive schedulers must switch whenever newer arrivals match remaining work",
        ar: "نعم، يجب التبديل فورا كلما ساوى عمل الوافد الجديد الوقت المتبقي"
      },
      {
        en: "Yes, because SRTF strictly prioritizes processes carrying higher PID numbers",
        ar: "نعم، لأن SRTF يفضل دائما العمليات ذات أرقام التعريف الأعلى"
      },
      {
        en: "Only if P2 arrived from an earlier disk I/O completion interrupt queue",
        ar: "فقط إذا وصلت P2 من طابور مقاطعة إدخال/إخراج سابق"
      }
    ],
    explanation: {
      en: "Switching on a strict tie gains zero waiting-time advantage (`4 == 4`) while paying a real context switch penalty; preempt only if `new < remaining`.",
      ar: "الاستباق يكون فقط إذا كان وقت الوافد الجديد أقل تماما (<) لتجنب تبديل سياق بلا فائدة."
    }
  },
  {
    id: "V2-DT2-033",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "Exponential Predictor alpha=0",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In SJF burst predictor `tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n`, what happens when setting `alpha = 0`?",
      ar: "في معادلة التنبؤ بالنبضة `tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n`، ماذا يحدث عند اختيار `alpha = 0`؟"
    },
    correct: {
      en: "Recent measured bursts t_n are ignored so prediction stays fixed at tau_0",
      ar: "تُهمل القياسات الحديثة وتبقى القيمة التقديرية ثابتة على tau_0"
    },
    distractors: [
      {
        en: "History vanishes cleanly so only the latest measured burst t_n counts",
        ar: "يمحى التاريخ السابق بالكامل وتُعتمد فقط آخر نبضة مقاسة t_n"
      },
      {
        en: "Predicted values oscillate between zero and actual turnaround time totals",
        ar: "تتأرجح التقديرات باستمرار بين الصفر وإجمالي زمن الإنجاز الفعلي"
      },
      {
        en: "Shortest-job scheduling disables preemption dynamically across multi-core setups",
        ar: "يعطل المجدول خاصية الاستباق ديناميكيا عبر المعالجات متعددة الأنوية"
      }
    ],
    explanation: {
      en: "With `alpha = 0`, `tau_{n+1} = tau_n = tau_0` (history freezes); with `alpha = 1`, `tau_{n+1} = t_n` (only last actual burst matters); typical practical choice is `0.5`.",
      ar: "عند الصفر يختفي أثر أحدث قياس t_n ويستمر التقدير المبدئي نفسه."
    }
  },

  // 45. sess-os-sched-priority (need 2)
  {
    id: "V2-DT2-034",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-priority",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Priority Inversion Real Example",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Mars Pathfinder famously hit watchdog resets due to Priority Inversion: Low task L held mutex M needed by High H, while Medium M preempted L. How did Priority Inheritance fix it?",
      ar: "واجهت مركبة Mars Pathfinder إعادة تشغيل متكررة بسبب انقلاب الأولوية: Low يحمل قفلا يريده High بينما يقطعه Medium. كيف أصلحت وراثة الأولوية العطل؟"
    },
    correct: {
      en: "Temporarily boosts L up to H's priority until L releases mutex M",
      ar: "ترفع أولوية L مؤقتا إلى مستوى H حتى يحرر القفل M"
    },
    distractors: [
      {
        en: "Kills medium-priority thread M immediately whenever H requests locked mutexes",
        ar: "تنهي الخيط المتوسط M قسرا كلما طلب الخيط الأعلى قفلا محجوزا"
      },
      {
        en: "Reassigns mutex ownership straight from L onto waiting thread H preemptively",
        ar: "تنقل ملكية القفل فورا من L إلى H دون انتظار إكمال القسم الحرج"
      },
      {
        en: "Converts mutex locks inside real-time kernels into busy-waiting FCFS queues",
        ar: "تحوّل أقفال النواة الفورية إلى طوابير انتظار نشط بنظام القادم أولا"
      }
    ],
    explanation: {
      en: "Elevating L to H's priority stops Medium M from preempting L; once L unlocks M, L reverts cleanly and H runs without unbounded delay.",
      ar: "رفع أولوية حامل القفل يمنع المهام المتوسطة من مقاطعته فيحرر القفل سريعا وتُحل المشكلة."
    }
  },
  {
    id: "V2-DT2-035",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-priority",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Dynamic vs Static Priority",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Compare Static Priority vs Dynamic Priority assignment inside production kernels:",
      ar: "قارن بين الأولوية الساكنة Static والـديناميكية Dynamic في نوى أنظمة التشغيل الإنتاجية:"
    },
    correct: {
      en: "Dynamic priorities adapt from wait time/I/O while static priorities stay fixed",
      ar: "الديناميكية تتعدل تبعا للانتظار أو I/O بينما تبقى الساكنة ثابتة دوما"
    },
    distractors: [
      {
        en: "Static priority guarantees zero starvation automatically without needing aging passes",
        ar: "تضمن الأولوية الساكنة انعدام المجاعة تلقائيا دون أي آلية شيخوخة"
      },
      {
        en: "Dynamic priority removes timer interrupts completely across preemptive cores",
        ar: "تلغي الأولوية الديناميكية مقاطعات المؤقت تماما عبر الأنوية الاستباقية"
      },
      {
        en: "Static priority always changes numerical integer ranks on every context switch",
        ar: "تغير الأولوية الساكنة أرقام الرتب العددية عند كل تبديل سياق"
      }
    ],
    explanation: {
      en: "Dynamic adjustments prevent starvation (aging) and reward I/O-interactive responsiveness over long CPU-bound hogs.",
      ar: "تساعد الأولويات الديناميكية على موازنة العدالة والشيخوخة وتعديل السلوك حسب نشاط الخيط."
    }
  },

  // 46. sess-os-sched-mlq (need 2)
  {
    id: "V2-DT2-036",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "MLQ Starvation Across Queues",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Using fixed Multilevel Queue (MLQ) with strict priority scheduling between Queue 0 (Interactive) and Queue 1 (Batch), what happens during steady Queue 0 load?",
      ar: "في طوابير MLQ ثابتة بأولوية صارمة بين طابور 0 (تفاعلي) وطابور 1 (دفعي)، ماذا يحدث تحت ضغط مستمر على طابور 0؟"
    },
    correct: {
      en: "Batch processes in Queue 1 starve indefinitely unless allocated timeslices",
      ar: "تتعرض مهام طابور 1 للمجاعة اللانهائية ما لم يُخصص لها حصة زمنية"
    },
    distractors: [
      {
        en: "Long Queue 1 processes automatically promote upward into Queue 0 after two switches",
        ar: "تترقى مهام طابور 1 الطويلة تلقائيا نحو طابور 0 بعد تبديلين"
      },
      {
        en: "Interactive jobs share CPU uniformly at 50/50 percentages without configuration",
        ar: "تتقاسم المهام التفاعلية المعالج بنسبة 50/50 تلقائيا دون ضبط مسبق"
      },
      {
        en: "Dispatcher merges both separate queues cleanly into one unsorted FCFS buffer",
        ar: "يدمج الموزع الطابورين المنفصلين تلقائيا في طابور FCFS غير مرتب"
      }
    ],
    explanation: {
      en: "Strict fixed-priority across separate queues starves lower queues unless using proportional shares (e.g., 80% foreground / 20% batch).",
      ar: "حصر المعالج للأعلى فقط يعطل المهام الخلفية؛ الحل إما حصص زمنية نسبية أو الانتقال لـ MLFQ."
    }
  },
  {
    id: "V2-DT2-037",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "Anti-Gaming Accounting in MLFQ",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In an early MLFQ design, how did clever jobs cheat to stay in the top-priority queue forever, and how did modern OSes stop it?",
      ar: "في تصاميم MLFQ المبكرة، كيف كانت تتحايل بعض العمليات للبقاء في القمة للأبد، وكيف أوقفت الأنظمة الحديثة الحيلة؟"
    },
    correct: {
      en: "Triggering tiny 99%-slice I/O yields; fixed by summing cumulative CPU allotments",
      ar: "طلب I/O عند 99% من الشريحة، وعولج بحساب إجمالي الزمن التراكمي للمعالج"
    },
    distractors: [
      {
        en: "Allocating large contiguous arrays; fixed by forcing virtual page faults early",
        ar: "حجز مصفوفات متصلة ضخمة، وعولج بفرض أخطاء صفحات افتراضية مبكرا"
      },
      {
        en: "Forking redundant orphan workers; fixed by disabling multi-core cache affinity",
        ar: "تشعيب عمال أيتام إضافيين، وعولج بتعطيل توطين المخبأ متعدد الأنوية"
      },
      {
        en: "Lowering time quantum statically; fixed by turning dispatchers cooperative only",
        ar: "خفض الكوانتم ثابتا، وعولج بتحويل الموزع إلى جدولة تعاونية فقط"
      }
    ],
    explanation: {
      en: "By yielding right before quantum expiry, gaming jobs avoided single-slice demotion; tracking total CPU time spent at priority level closes the loophole.",
      ar: "احتساب مجموع الملي ثوانٍ المستهلكة فعليا في المستوى يمنع الالتفاف عبر التنازل قبل نهاية الشريحة."
    }
  },

  // 47. sess-os-sched-comparisons (need 2)
  {
    id: "V2-DT2-038",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Cache Affinity vs Global Balance",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why might aggressively bouncing runnable threads across idle CPU cores EVERY millisecond degrade total throughput?",
      ar: "لماذا قد يضعف نقل الخيوط الجاهزة باستمرار بين أنوية المعالج كل ملي ثانية الأداء العام؟"
    },
    correct: {
      en: "Destroys CPU L1/L2 cache and TLB warmth forcing cold memory reloads",
      ar: "يدمر سخونة مخبأ L1/L2 والـ TLB فيضطر المعالج لإعادة جلب البيانات"
    },
    distractors: [
      {
        en: "Interrupt descriptors forbid moving kernel registers between identical cores",
        ar: "تمنع واصفات المقاطعات نقل سجلات النواة بين أنوية متماثلة"
      },
      {
        en: "Virtual addresses alter integer values whenever executing across different sockets",
        ar: "تتبدل القيم الصحيحة للعناوين الافتراضية عند التشغيل على نواة أخرى"
      },
      {
        en: "Symmetric cores refuse sharing global page frames across process boundaries",
        ar: "ترفض الأنوية المتماثلة مشاركة إطارات الصفحات العامة بين العمليات"
      }
    ],
    explanation: {
      en: "Keeping a thread pinned mostly to its recent core (soft processor affinity) preserves hot cache lines and TLB entries.",
      ar: "إبقاء الخيط على نفس النواة ما أمكن يحفظ بياناته ساخنة في الذاكرة المخبئية السريعة."
    }
  },
  {
    id: "V2-DT2-039",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Workload Match Exercise",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "An embedded pacemaker must guarantee hard deadlines within 5 ms no matter what background telemetry runs. Which scheduler family applies?",
      ar: "جهاز طبي مدمج يتطلب ضمان استجابة حاسمة خلال 5 ms مهما كان النشاط الخلفي. أي عائلة جدولة تناسبه؟"
    },
    correct: {
      en: "Real-Time Preemptive Scheduling (e.g., Rate-Monotonic or EDF)",
      ar: "جدولة الزمن الحقيقي الاستباقية (مثل Rate-Monotonic أو EDF)"
    },
    distractors: [
      {
        en: "Batch non-preemptive FCFS queueing background diagnostics strictly sequentially",
        ar: "جدولة FCFS الدفعية غير الاستباقية بتشغيل التشخيصات بالتتابع الصارم"
      },
      {
        en: "Best-effort long-quantum Round Robin giving background logs equal slices",
        ar: "جدولة Round Robin بشرائح طويلة تساوي بين السجلات الخلفية والجهاز"
      },
      {
        en: "Random lottery selection ignoring latency deadlines across queued tasks",
        ar: "الاختيار العشوائي باليانصيب متجاهلا المهل الزمنية القصوى للمهام"
      }
    ],
    explanation: {
      en: "Hard real-time systems use deadline/period-driven preemptive policies like EDF or RMS rather than best-effort interactive schedulers.",
      ar: "الأنظمة الحرجة تتطلب جدولة زمن حقيقي تضمن المهل القصوى بشكل رياضي حتمي."
    }
  },

  // 48. sess-os-vm-paging-tables (need 2)
  {
    id: "V2-DT2-040",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Paging & Page Tables",
    subtopic: "Page Size Tradeoff",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "What happens if an OS expands its virtual Page Size from 4 KB up to 64 KB everywhere?",
      ar: "ماذا يحدث إذا كبّر نظام التشغيل حجم الصفحة الافتراضية من 4 KB إلى 64 KB في كل النظام؟"
    },
    correct: {
      en: "Shrinks Page Tables and raises TLB coverage, yet increases Internal Fragmentation",
      ar: "تصغر جداول الصفحات وتتسع تغطية TLB لكن يزداد التجزؤ الداخلي"
    },
    distractors: [
      {
        en: "Eliminates internal allocation waste inside last partially filled pages cleanly",
        ar: "يلغي الهدر الداخلي داخل الصفحة الأخيرة الممتلئة جزئيا تماما"
      },
      {
        en: "Multiplies External Fragmentation gaps across scattered physical RAM frames",
        ar: "يضاعف فجوات التجزؤ الخارجي بين إطارات الذاكرة الفيزيائية المتفرقة"
      },
      {
        en: "Shrinks I/O page-fault transfer efficiency by forcing sub-sector random disk seeks",
        ar: "يخفض كفاءة نقل أخطاء الصفحات بإجبار القرص على قراءات مجزأة صغيرة"
      }
    ],
    explanation: {
      en: "Larger pages require fewer PTEs and increase TLB reach (HugePages = 2MB!), but small objects/allocations waste more slack bytes inside their last page.",
      ar: "صفحة أكبر تعني مدخلات أقل في الجدول وأعطال TLB أقل، لكن على حساب مساحة ضائعة أكبر داخل آخر صفحة."
    }
  },
  {
    id: "V2-DT2-041",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Dirty & Valid Bits in PTE",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "During Demand Paging eviction, how does the OS avoid needlessly writing clean code/read-only pages back to swap disk?",
      ar: "أثناء طرد الصفحات في الذاكرة الافتراضية، كيف يتجنب النظام كتابة الصفحات النظيفة دون حاجة إلى القرص؟"
    },
    correct: {
      en: "Checking the hardware-maintained Dirty (Modified) bit in the PTE",
      ar: "بفحص بتّ التعديل (Dirty Bit) في مدخل جدول الصفحات"
    },
    distractors: [
      {
        en: "Hashing entire 4KB frames byte-by-byte against original binary files",
        ar: "حساب تجزئة بايت ببايت لكامل 4KB ومقارنتها بالملف الأصلي"
      },
      {
        en: "Re-fetching original frames cleanly from L2 cache before freeing slot bits",
        ar: "إعادة جلب الإطارات الأصلية من مخبأ L2 قبل تحرير الخانة"
      },
      {
        en: "Checking strictly the Reference bit set during read instruction fetches",
        ar: "فحص بتّ المرجعية Reference الخاص بالقراءة فقط في السجل"
      }
    ],
    explanation: {
      en: "If Dirty == 0, RAM copy still matches backing file/swap so the frame can be reused immediately; if Dirty == 1, OS flushes it to disk first.",
      ar: "الـ Dirty Bit يحدد هل عُدلت الصفحة في الرام أم ما زالت مطابقة للنسخة المخزنة على القرص."
    }
  },

  // 49. sess-net-layered-why (need 3)
  {
    id: "V2-DT2-042",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Header Overhead Math",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Sending 1-byte keystrokes inside separate unbatched TCP/IPv4 segments wastes bandwidth badly. Why?",
      ar: "إرسال كل ضغطة مفتاح من 1 بايت داخل حزمة TCP/IPv4 منفصلة يهدر عرض النطاق بشدة. لماذا؟"
    },
    correct: {
      en: "Each tiny 1B payload wraps in >= 40B of TCP and IP headers",
      ar: "كل حمولة 1 بايت تُغلف بـ 40 بايت على الأقل من ترويسات TCP وIP"
    },
    distractors: [
      {
        en: "Core routers pause sending packets unless application payloads align cleanly at 4 KB",
        ar: "تؤخر الموجهات الإرسال ما لم تصطف حمولة التطبيق على حدود 4 KB"
      },
      {
        en: "Ethernet CRC checksums compress multi-kilobyte packets into 8-bit values",
        ar: "تضغط قيم فحص CRC حزم الكيلوبايتات في قيم من ثمانية بتات"
      },
      {
        en: "DNS resolves destination domain names separately for every single transmitted byte",
        ar: "يعيد نظام DNS ترجمة أسماء النطاقات لكل بايت منفرد يتم إرساله"
      }
    ],
    explanation: {
      en: "Minimum TCP (20B) + IPv4 (20B) headers plus Ethernet framing (>18B) means ~98% overhead per 1B packet (motivating Nagle's algorithm / batching).",
      ar: "ترويسات البروتوكولات الثابتة تفوق حجم الحرف الواحد بعشرات الأضعاف في كل طبقة تغليف."
    }
  },
  {
    id: "V2-DT2-043",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Encapsulation vs Decapsulation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "At which layer are intermediate Internet backbone routers allowed to inspect/rewrite packet fields, leaving upper layers untouched?",
      ar: "عند أي طبقة تنظر موجهات الإنترنت الوسيطة وتعدل الحقول تاركة الطبقات الأعلى دون مساس؟"
    },
    correct: {
      en: "Network Layer (IP headers such as decrementing TTL) and Link Layer",
      ar: "طبقة الشبكة (كترويسة IP وإنقاص TTL) وطبقة الربط فقط"
    },
    distractors: [
      {
        en: "Application Layer parsing HTTP JSON cookies to adjust wire baud frequency",
        ar: "طبقة التطبيق بتحليل ملفات HTTP لتعديل تردد الإشارة الكهربائية"
      },
      {
        en: "Session Layer decrypting user TLS payloads at every intermediate ISP hop",
        ar: "طبقة الجلسة بفك تشفير حمولات TLS للمستخدم عند كل موجه وسيط"
      },
      {
        en: "Presentation Layer rewriting compressed images while dropping Ethernet frames",
        ar: "طبقة العرض بإعادة كتابة الصور المضغوطة مع إسقاط إطارات Ethernet"
      }
    ],
    explanation: {
      en: "Core routers strip/re-encapsulate L2 frames per hop, decrement L3 TTL & recompute IP checksum, and do not inspect L4/L7 payloads (except NAT/middleboxes).",
      ar: "يبدّل الموجه إطار الشبكة المحلية L2 ويفحص وجهة IP L3 وينقص TTL دون تفكيك بيانات التطبيق."
    }
  },
  {
    id: "V2-DT2-044",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "MTU Fragmentation Avoidance",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why does Path MTU Discovery (`Don't Fragment` + ICMP Feedback) keep HTTP/QUIC throughput healthy across heterogeneous links?",
      ar: "لماذا يحافظ اكتشاف Path MTU عبر راية عدم التجزئة على سلاسة الأداء عبر روابط الشبكة المتنوعة؟"
    },
    correct: {
      en: "Sender sizes packets to the smallest hop MTU avoiding router fragmentation loss",
      ar: "يضبط المرسل حجم الحزمة على أصغر MTU في المسار لتلافي التجزئة وفقدانها"
    },
    distractors: [
      {
        en: "Forces all Wi-Fi and fiber links globally to allocate 64 KB Ethernet jumbo frames",
        ar: "يجبر جميع وصلات الواي فاي والألياف عالميا على اعتماد إطارات 64 KB"
      },
      {
        en: "Allows UDP datagrams to share duplicate sequence IDs safely past ISP NAT firewalls",
        ar: "يسمح لحزم UDP بمشاركة أرقام تسلسل مكررة خلف جدران حماية NAT"
      },
      {
        en: "Eliminates IP routing lookup tables inside regional autonomous systems cleanly",
        ar: "يلغي جداول التوجيه كليا داخل الأنظمة المستقلة الإقليمية"
      }
    ],
    explanation: {
      en: "Losing just one fragment causes retransmission of the entire logical IP datagram; sizing to bottleneck path MTU maximizes reliability.",
      ar: "فقدان جزء واحد من حزمة مجزأة يضيع الحزمة كلها، لذا تكييف الحجم عند المصدر أضمن وأسرع."
    }
  },

  // 50. sess-sed-lsp-isp-dip (need 2)
  {
    id: "V2-DT2-045",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-lsp-isp-dip",
    domain: "Object-Oriented Programming",
    topic: "SOLID Principles",
    subtopic: "LSP Postcondition Strength",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Class `ReadOnlyFile` extends `WritableFile` and overrides `save()` by throwing `UnsupportedOperationException`. Which SOLID principle breaks immediately?",
      ar: "ترث فئة `ReadOnlyFile` من `WritableFile` وتعيد تعريف `save()` برمي استثناء عدم الدعم. أي مبدأ من SOLID ينكسر فورا؟"
    },
    correct: {
      en: "Liskov Substitution Principle (LSP) because callers trusting save() crash",
      ar: "مبدأ استبدال ليسكوف LSP لأن المستدعي الواثق من حفظ الأب يتعطل"
    },
    distractors: [
      {
        en: "Open/Closed Principle strictly because throwing exceptions allocates extra constructors",
        ar: "مبدأ الانفتاح/الانغلاق لمجرد أن رمي الاستثناء يخصص بوانئ إضافية"
      },
      {
        en: "Single Responsibility solely because read-only subclasses hold zero string fields",
        ar: "مبدأ المسؤولية الفردية لمجرد خلو الفئة الابنة من الحقول النصية"
      },
      {
        en: "Don't Repeat Yourself because reading inherits shared getters safely",
        ar: "مبدأ عدم التكرار لأن القراءة ترث دوال الاسترجاع بأمان تام"
      }
    ],
    explanation: {
      en: "Any code accepting a `WritableFile` expects `save()` to succeed without throwing unexpected refusal; split `IReadableFile` and `IWritableFile` cleanly.",
      ar: "إدخال استثناء غير متوقع يفسد عقد الفئة الأب؛ يجب فصل واجهة القراءة عن الكتابة (ISP+LSP)."
    }
  },
  {
    id: "V2-DT2-046",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-lsp-isp-dip",
    domain: "Object-Oriented Programming",
    topic: "Design Principles",
    subtopic: "Interface Segregation Fix",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In Clean Architecture, who OWNS the `IOrderRepository` interface under strict Dependency Inversion (`DIP`)?",
      ar: "في المعمارية النظيفة، من يملك ويحدد واجهة `IOrderRepository` وفق مبدأ عكس الاعتمادية (`DIP`)؟"
    },
    correct: {
      en: "The high-level Domain / Application Use-Case layer rather than Infrastructure",
      ar: "طبقة المجال وحالات الاستخدام العليا لا طبقة البنية التحتية SQL"
    },
    distractors: [
      {
        en: "The concrete SQL / Entity Framework adapter library mapping database columns",
        ar: "مكتبة محول SQL / EF الفعلية المسؤولة عن ربط أعمدة القاعدة"
      },
      {
        en: "The UI React components fetching raw JSON directly over authenticated endpoints",
        ar: "مكونات واجهة React التي تجلب JSON مباشرة من نقاط النهاية"
      },
      {
        en: "An external database migration CLI script running SQL seed transactions",
        ar: "أداة هجرة قاعدة البيانات الخارجية المنفذة لبذور الجداول"
      }
    ],
    explanation: {
      en: "High-level business logic defines the exact port/interface contract it needs; Postgres/Redis adapters implement that domain contract without polluting business policy.",
      ar: "تضع طبقة الأعمال العقد الذي يناسبها فتتبعه طبقة قواعد البيانات، وليس العكس."
    }
  },

  // 51. sess-se-tst-pyramid (need 2)
  {
    id: "V2-DT2-047",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-pyramid",
    domain: "Software Engineering",
    topic: "Testing",
    subtopic: "Ice-Cream Cone Anti-Pattern",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why does an inverted 'Ice-Cream Cone' test strategy (90% Playwright UI E2E tests, almost no unit tests) slow teams down?",
      ar: "لماذا تبطئ استراتيجية الاختبار المقلوبة (90% اختبارات واجهة E2E ولا اختبارات وحدة تقريبا) سرعة الفريق؟"
    },
    correct: {
      en: "E2E tests run slowly, break flakily on CSS/network, and localize bugs poorly",
      ar: "اختبارات E2E بطيئة ومتقلبة مع تغير الواجهة والشبكة وتصعّب تحديد سبب العطل"
    },
    distractors: [
      {
        en: "Unit tests execute live databases forcing cloud spend on every local commit",
        ar: "اختبارات الوحدة تشغل قواعد بيانات حية مما يرفع التكلفة بكل التزام"
      },
      {
        en: "End-to-end browsers skip asserting HTTP authorization tokens and cookie lifetimes",
        ar: "تتجاهل اختبارات المتصفح فحص توكنات الصلاحية ومدة الجلسات"
      },
      {
        en: "Code coverage metrics drop completely to zero unless UI animations run first",
        ar: "تهبط مقاييس تغطية الكود للصفر ما لم تُشغل رسوميات الواجهة أولا"
      }
    ],
    explanation: {
      en: "Running 1,000 unit tests takes <1 second and pinpoints exact broken functions; keeping E2E thin for critical paths avoids 40-minute flaky CI builds.",
      ar: "اختبارات الوحدة تعطي تغذية فورية ودقيقة في أجزاء من الثانية، بينما نُبقي E2E للتدفقات الجوهرية."
    }
  },
  {
    id: "V2-DT2-048",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-pyramid",
    domain: "Software Engineering",
    topic: "Testing",
    subtopic: "Integration Scope Need",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What category of bugs do PostgreSQL Integration Tests catch cleanly that mocked C#/TS Unit Tests completely miss?",
      ar: "أي فئة من الأعطال تكشفها اختبارات التكامل مع PostgreSQL وتعجز عنها اختبارات الوحدة المعتمدة على Mocks؟"
    },
    correct: {
      en: "SQL syntax typos, FK/Unique constraint mismatches, and ORM mapping bugs",
      ar: "أخطاء استعلامات SQL وقيود التفرد والربط الخارجي ومشاكل تحويل ORM"
    },
    distractors: [
      {
        en: "Off-by-one integer loop boundaries inside pure mathematical calculation helpers",
        ar: "أخطاء نقصان واحد في حدود الحلقات داخل دوال الحساب الرياضية المجردة"
      },
      {
        en: "Missing semicolon syntax parsing errors caught prior to TypeScript compilation",
        ar: "أخطاء الصياغة الإملائية التي تُكتشف أصلا قبل اكتمال ترجمة TypeScript"
      },
      {
        en: "Tailwind CSS responsive grid wrapping issues on mobile 375px viewports",
        ar: "مشاكل التفاف شبكات التصميم في متصفحات الهواتف ذات العرض الضيق"
      }
    ],
    explanation: {
      en: "Mocks always return whatever fake success you programmed; real containerized Postgres verifies constraints, migrations, queries, and transaction rollbacks.",
      ar: "البديل الوهمي يطيع افتراضاتك فقط، بينما تختبر قاعدة البيانات الحقيقية القيود والمعاملات والاستعلامات فعليا."
    }
  },

  // 52. sess-se-tst-black-white-box (need 3)
  {
    id: "V2-DT2-049",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Equivalence Partitioning Choice",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "A discount API grants 0% for totals `[1..99]`, 10% for `[100..499]`, and 20% for `>= 500`, rejecting `<= 0`. Which test set exercises Boundary Value Analysis minimally?",
      ar: "واجهة خصومات تمنح 0% للمبلغ `[1..99]` و10% لـ `[100..499]` و20% لـ `>= 500` وترفض `<= 0`. أي مجموعة اختبارات تمثل تحليل القيم الحدية بدقة؟"
    },
    correct: {
      en: "0, 1, 99, 100, 499, 500",
      ar: "0, 1, 99, 100, 499, 500"
    },
    distractors: [
      {
        en: "50, 51, 52, 250, 251, 900 testing interior midpoints thoroughly",
        ar: "50, 51, 52, 250, 251, 900 لاختبار نقاط الوسط الداخلية بتوسع"
      },
      {
        en: "-500, 500000 checking purely extreme overflow boundaries without middle tiers",
        ar: "-500, 500000 لفحص حدود الطفح القصوى فقط دون الشرائح الوسطى"
      },
      {
        en: "10, 20, 30, 40 verifying linearly spaced decimals inside the first bracket",
        ar: "10, 20, 30, 40 للتحقق من فواصل منتظمة داخل الفئة الأولى فقط"
      }
    ],
    explanation: {
      en: "Off-by-one bugs (`<` vs `<=`) happen right on boundaries between equivalence classes (`0/1`, `99/100`, `499/500`).",
      ar: "أخطاء `>=` مقابل `>` تتركز دوما عند حدود الفئات الحرجة: 0/1 و99/100 و499/500."
    }
  },
  {
    id: "V2-DT2-050",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Assertionless Coverage Illusion",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why is 100% Line Coverage misleading if tests assert `expect(res).toBeDefined()` without validating actual output values?",
      ar: "لماذا تكون نسبة تغطية الأسطر 100% مضللة إذا اكتفت الاختبارات بـ `expect(res).toBeDefined()` دون فحص القيمة الناتجة؟"
    },
    correct: {
      en: "Execution touched lines without checking whether computed results are wrong",
      ar: "تم مرور الكود على الأسطر دون التحقق إطلاقا من صحة المخرجات المحسوبة"
    },
    distractors: [
      {
        en: "Async test runners refuse terminating unless lines skip try/catch blocks",
        ar: "ترفض مشغلات الاختبار الانتهاء ما لم تتخط الأسطر كتل try/catch"
      },
      {
        en: "Compilers strip unreachable debug assertions automatically in development builds",
        ar: "يزيل المترجم فحوص التأكيد البرمجية تلقائيا أثناء البناء التطويري"
      },
      {
        en: "Line coverage double-counts TypeScript interfaces increasing reported percentages",
        ar: "يحسب القياس واجهات TypeScript مرتين فيرفع النسبة المئوية"
      }
    ],
    explanation: {
      en: "Coverage measures execution reachability, NOT bug-catching strength; mutation testing reveals weak assertions that fail to kill injected logic bugs.",
      ar: "التغطية تثبت تشغيل السطر لا صواب المنطق؛ اختبارات الطفرة (Mutation Testing) تكشف ضعف التأكيدات."
    }
  },
  {
    id: "V2-DT2-051",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Short-Circuit Condition Coverage",
    difficulty: "hard",
    type: "code-trace",
    codeLanguage: "ts",
    codeSnippet: "if (isAdmin || hasValidToken) grantAccess();",
    slotIndex: 0,
    question: {
      en: "For full Branch AND Condition coverage on `if (isAdmin || hasValidToken)`, why are `(true, false)` and `(false, false)` still insufficient?",
      ar: "لتحقيق تغطية الفروع والشروط الكاملة في `if (isAdmin || hasValidToken)`، لماذا لا يكفي الاختباران `(true, false)` و`(false, false)`؟"
    },
    correct: {
      en: "hasValidToken never evaluated true, leaving its true branch untested",
      ar: "لم يُختبر تحقق الشرط الثاني hasValidToken عندما تكون قيمته true"
    },
    distractors: [
      {
        en: "Logical OR evaluates both expressions simultaneously causing non-deterministic race conditions",
        ar: "يقوم المعامل || بتقييم كلا الطرفين بالتوازي مسببا تسابقا عشوائيا"
      },
      {
        en: "TypeScript casts undefined boolean flags into truthy numeric equivalents dynamically",
        ar: "يحوّل TypeScript الرايات غير المعرفة إلى أرقام موجبة تلقائيا"
      },
      {
        en: "Neither test triggers grantAccess when authentication tokens remain expired",
        ar: "لا يُفعّل أي من الاختبارين دالة الصلاحية عند انتهاء التوكن"
      }
    ],
    explanation: {
      en: "Due to short-circuit evaluation `(true || X)` never inspects `X`; adding `(false, true)` proves `hasValidToken == true` independently grants access.",
      ar: "الدائرة القصيرة في || تتجاهل الطرف الثاني حين يصح الأول؛ يلزم اختبار `(false, true)` أيضا."
    }
  },

  // 53. sess-se-tst-tdd-doubles (need 2)
  {
    id: "V2-DT2-052",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Coupled Mock Fragility",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Every safe internal refactoring breaks 40 unit tests because tests assert `expect(repo.findById).toHaveBeenCalledTimes(1)` in strict sequence. What anti-pattern is this?",
      ar: "كل إعادة هيكلة آمنة تكسر 40 اختبار وحدة لأنها تتحقق من عدد مرات استدعاء دوال داخلية معينة. ما هذا النمط الخاطئ؟"
    },
    correct: {
      en: "Overspecifying internal implementation interactions instead of observable outputs",
      ar: "الإفراط في فحص تفاصيل التنفيذ الداخلية بدل النتائج القابلة للملاحظة"
    },
    distractors: [
      {
        en: "Running slow browser tests against staging databases lacking migration indexes",
        ar: "تشغيل اختبارات متصفح بطيئة ضد قواعد تجريبية تفتقر للفهارس"
      },
      {
        en: "Using deterministic In-Memory Fakes that implement the repository interface honestly",
        ar: "استخدام بديل ذاكرة Fake حتمي يطبق عقد المستودع بصدق"
      },
      {
        en: "Applying Red-Green-Refactor cycles strictly prior to committing public endpoints",
        ar: "تطبيق دورة الأحمر-الأخضر-التحسين قبل تثبيت واجهات البرمجة العامة"
      }
    ],
    explanation: {
      en: "Over-mocking locks tests to exact private call choreography; reserve interaction assertions strictly for true external side-effects (emails/charges).",
      ar: "تحقق من السلوك النهائي والحالة الناتجة، واحصر التفاعلات المراقبة في الأوامر الخارجية الحرجة فقط."
    }
  },
  {
    id: "V2-DT2-053",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "Testing",
    subtopic: "Injecting Clock to Cure Flakiness",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "A coupon-expiry test randomly fails right around midnight UTC because code reads `Date.now()` directly. What cleanly eliminates this flakiness?",
      ar: "يفشل اختبار انتهاء القسيمة عشوائيا قرب منتصف الليل لاعتماد الكود على `Date.now()` مباشرة. ما الحل الهندسي النظيف؟"
    },
    correct: {
      en: "Inject a controllable Clock / TimeProvider dependency fixed cleanly in tests",
      ar: "حقن اعتمادية ساعة قابلة للتحكم Clock يُثبت وقتها بدقة في الاختبارات"
    },
    distractors: [
      {
        en: "Wrap the flaky test assertion inside a three-attempt exponential retry loop",
        ar: "تغليف الاختبار المتذبذب بحلقة إعادة محاولة ثلاث مرات بتراجع أسي"
      },
      {
        en: "Skip time-sensitive expiry test suites inside CI runners past 23:00 UTC",
        ar: "تخطي اختبارات الصلاحية الزمنية في خوادم CI بعد الحادية عشرة ليلا"
      },
      {
        en: "Convert UTC timestamps into client browser local timezone offsets directly",
        ar: "تحويل الطوابع العالمية إلى توقيت متصفح العميل المحلي مباشرة"
      }
    ],
    explanation: {
      en: "Abstracting `IClock` / `() => Date` turns non-deterministic wall-clock checks into instant repeatable boundary tests (`t = expiry - 1ms` vs `expiry + 1ms`).",
      ar: "حقن مزود الوقت يفصل الاختبار عن ساعة النظام ويجعله حتميا وفوريا عند حدود الثواني."
    }
  },

  // 54. sess-arch-instruction-cycle (need 3)
  {
    id: "V2-DT2-054",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "Why Registers Beat RAM",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why keep CPU working operands in 16-32 tiny on-die Registers instead of computing directly from L1 cache or DRAM?",
      ar: "لماذا يحتفظ المعالج بالمعاملات النشطة في 16-32 سجلا دقيقا داخله بدل الحساب مباشرة من الـ L1 أو DRAM؟"
    },
    correct: {
      en: "Registers sit inside the core with single-cycle (~0.3ns) access latency",
      ar: "تقع السجلات في قلب النواة بزمن وصول يعادل دورة ساعة واحدة (~0.3ns)"
    },
    distractors: [
      {
        en: "DRAM modules cannot store integer values smaller than 64 contiguous bytes",
        ar: "تعجز شرائح DRAM عن تخزين قيم صحيحة أصغر من 64 بايتا متصلة"
      },
      {
        en: "Virtual page tables disable RAM writes whenever arithmetic instructions run",
        ar: "تعطل جداول الصفحات الافتراضية الكتابة بالرام أثناء العمليات الحسابية"
      },
      {
        en: "CPU registers persist active contents across hard power reboots automatically",
        ar: "تحفظ سجلات المعالج محتواها النشط تلقائيا حتى بعد انقطاع الكهرباء"
      }
    ],
    explanation: {
      en: "DRAM takes ~60-100ns (hundreds of wasted cycles!), L1 ~1ns; registers operate at clock speed directly wired to the ALU.",
      ar: "الـ DRAM أبطأ بمئات الدورات، بينما تتصل السجلات مباشرة بوحدة الحساب والمنطق."
    }
  },
  {
    id: "V2-DT2-055",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "Network vs Host Endianness",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Since x86/ARM servers store multi-byte ints Little-Endian while TCP/IP headers mandate Big-Endian, what bug strikes raw C socket code forgetting `htons()`?",
      ar: "لأن معالجات x86 تخزن الأعداد بـ Little-Endian وتفرض ترويسات TCP/IP نمط Big-Endian، أي خطأ يقع عند نسيان `htons()`؟"
    },
    correct: {
      en: "Byte-swapped ports/lengths (e.g., port 80 `0x0050` misread as 20480 `0x5000`)",
      ar: "انقلاب بايتات المنفذ والطول فيُقرأ المنفذ 80 (`0x0050`) كـ 20480 (`0x5000`)"
    },
    distractors: [
      {
        en: "Individual bits inside every ASCII byte reverse order flipping lowercase text",
        ar: "ينعكس ترتيب البتات داخل كل بايت مفرد فتنقلب أحرف النصوص"
      },
      {
        en: "Hardware network cards refuse routing UDP packets whose length stays odd",
        ar: "ترفض بطاقات الشبكة تمرير حزم UDP ذات الأطوال العددية الفردية"
      },
      {
        en: "IEEE-754 mantissa fields turn cleanly into zero during socket serialization",
        ar: "تتحول خانات الكسر العشري تلقائيا إلى أصفار أثناء النقل الشبكي"
      }
    ],
    explanation: {
      en: "Endianness reverses BYTE order (not bits within a byte!). `htons()` / `htonl()` convert cleanly between host and network byte order.",
      ar: "ترتيب البايتات Endianness يبدّل مواقع البايتات كاملة لا البتات، لذا تُستعمل دوال htons/htonl."
    }
  },
  {
    id: "V2-DT2-056",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "Overflow vs Carry Flags",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In ALU Status Flags, why maintain BOTH Carry Flag (`CF`) and Overflow Flag (`OF`) after integer addition?",
      ar: "في أعلام حالة وحدة الحساب ALU، لماذا يُحتفظ بكلا العلمين `Carry Flag` و`Overflow Flag` بعد الجمع الصحيح؟"
    },
    correct: {
      en: "CF tracks unsigned wraparound out of MSB while OF tracks signed sign-flip overflow",
      ar: "يتتبع CF طفح الجمع بدون إشارة بينما يرصد OF انقلاب الإشارة الخاطئ في الموقّع"
    },
    distractors: [
      {
        en: "CF counts floating-point division precision while OF holds bitwise shift remainders",
        ar: "يقيس CF دقة القسمة العشرية بينما يحفظ OF باقي الإزاحة الثنائية"
      },
      {
        en: "OF automatically triggers OS process termination while CF sets zero flag cleanly",
        ar: "يطلق OF إنهاء العملية فورا من النواة بينما يضبط CF علم الصفر"
      },
      {
        en: "Both flags store identical bit states differing only on multi-core SIMD instructions",
        ar: "يحفظ كلا العلمين القيمة نفسها ولا يختلفان إلا في تعليمات المتجهات SIMD"
      }
    ],
    explanation: {
      en: "In 8-bit arithmetic, `0xFF + 0x01 = 0x00` overflows unsigned (`CF=1`, `255+1=256`), yet in two's complement `-1 + 1 = 0` is completely valid (`OF=0`).",
      ar: "جمع -1 مع +1 يعطي 0 صحيحا في التمثيل الموقّع (OF=0) رغم خروج بت حمل في غير الموقّع (CF=1)."
    }
  },

  // 55. sess-arch-pipelining-hazards (need 3)
  {
    id: "V2-DT2-057",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Load-Use Hazard Bubble",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Even WITH ALU forwarding paths, why does `LW R1, 0(R2)` followed directly by `ADD R3, R1, R4` still force 1 stall bubble in a classic 5-stage pipeline?",
      ar: "حتى مع مسارات التمرير الأمامي Forwarding، لماذا تفرض `LW R1, 0(R2)` متبوعة فورا بـ `ADD R3, R1, R4` فقاعة انتظار واحدة في أنبوب 5 مراحل؟"
    },
    correct: {
      en: "Memory read completes in stage 4 (MEM) after ADD needed R1 in stage 3 (EX)",
      ar: "قراءة الذاكرة تنتهي في المرحلة 4 (MEM) بعد حاجة ADD لها في المرحلة 3 (EX)"
    },
    distractors: [
      {
        en: "LW instructions clear branch target buffers causing full instruction decode resets",
        ar: "تمحو تعليمات القراءة مخزن الأفرع فتعاد مرحلة فك التشفير بالكامل"
      },
      {
        en: "Two arithmetic ALUs contend for one single writeback register port concurrently",
        ar: "تتنافس وحدتا حساب على منفذ كتابة سجل واحد في اللحظة نفسها"
      },
      {
        en: "Decode stages disallow forwarding paths unless memory pointers read Stack addresses",
        ar: "تمنع مرحلة فك التشفير التمرير إلا إذا قرأت المؤشرات عناوين المكدس"
      }
    ],
    explanation: {
      en: "You cannot forward a value backwards in time from MEM end of cycle N to EX start of cycle N; compilers reorder independent instructions between them to fill the slot.",
      ar: "نتيجة التحميل من الذاكرة لا تتوفر إلا بنهاية MEM، لذا إما نؤخر دورة (bubble) أو يحشو المترجم تعليمة مستقلة بينهما."
    }
  },
  {
    id: "V2-DT2-058",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Branchless Programming Optimization",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Inside tight hot loops over unpredictable random numbers, how does branchless `CMOV` (conditional move) avoid massive control-hazard penalties?",
      ar: "داخل الحلقات الساخنة على أرقام عشوائية، كيف تتفادى تعليمة النقل المشروط `CMOV` خسائر التفرع الفادحة؟"
    },
    correct: {
      en: "Evaluates condition cleanly as data dependency avoiding pipeline flush predictions",
      ar: "تحوّل الفرع إلى اعتماد بيانات خالٍ من تخمين القفز أو تفريغ الأنبوب"
    },
    distractors: [
      {
        en: "Freezes pipelined L1 fetches completely until hardware timers clear memory stalls",
        ar: "تجمّد جلب تعليمات L1 تماما حتى تنتهي تعثرات الذاكرة الرئيسية"
      },
      {
        en: "Predicts random coin-flip integers cleanly at 99% accuracy inside small caches",
        ar: "تتنبأ بالعملات العشوائية بدقة 99% داخل المخابئ الصغيرة"
      },
      {
        en: "Runs both branch paths forever saving speculative writes cleanly onto disk swap",
        ar: "تشغل كلا المسارين للأبد وتحفظ الكتابات التخمنية في القرص"
      }
    ],
    explanation: {
      en: "Unpredictable 50/50 branches mispredict ~50% of iterations (flushing 15+ stages!); CMOV eliminates control branching for cheap data-only ops.",
      ar: "التفرع العشوائي يفشل تنبؤه نصف المرات فيفرغ خط الأنابيب؛ CMOV تستبدل القفز بعملية بيانات متواصلة."
    }
  },
  {
    id: "V2-DT2-059",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Harvard Split L1 Caches",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How do modern CPUs resolve Structural Hazards between Instruction Fetch (IF) and Data Load/Store (MEM) executing in the same cycle?",
      ar: "كيف تحل المعالجات الحديثة الخطر البنيوي بين جلب التعليمة (IF) وقراءة/كتابة البيانات (MEM) في الدورة نفسها؟"
    },
    correct: {
      en: "Splitting L1 into independent L1 Instruction Cache and L1 Data Cache",
      ar: "فصل مخبأ L1 إلى مخبأ تعليمات L1-I ومخبأ بيانات L1-D منفصلين"
    },
    distractors: [
      {
        en: "Halving CPU clock frequency on memory accesses to run fetches sequentially",
        ar: "تنصيف تردد المعالج عند الوصول للذاكرة لتنفيذ الجلب بالتتابع"
      },
      {
        en: "Flushing register files every fourth instruction inside Decode control units",
        ar: "تفريغ ملف السجلات كل رابع تعليمة داخل وحدة التحكم"
      },
      {
        en: "Placing heap variables strictly inside the read-only Text executable section",
        ar: "وضع متغيرات Heap حصرا داخل مقطع الشيفرة القابل للقراءة فقط"
      }
    ],
    explanation: {
      en: "Giving L1 separate I-Cache and D-Cache ports (Modified Harvard at L1 over Unified L2/L3) avoids instruction-vs-data port contention every cycle.",
      ar: "فصل L1 للتعليمات عن البيانات يتيح الجلب والقراءة متزامنين بكل دورة ساعة."
    }
  }
];

export const SESSION_DEPTH_TOPUP_PART2_BUNDLE = buildScopedQuestions(SPECS);
