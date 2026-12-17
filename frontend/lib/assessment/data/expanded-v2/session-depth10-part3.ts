import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 1. sess-sq-deque-monotonic (need 1)
  {
    id: "V2-D10C-001",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-deque-monotonic",
    domain: "Data Structures",
    topic: "Deque & Monotonic Stack",
    subtopic: "Circular Deque Indexing",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In a circular array Deque of capacity C, how do you wrap `front` backward cleanly on `pushFront` without negative modulo bugs?",
      ar: "في طابور دائري ذي طرفين بسعة C، كيف تحرك مؤشر `front` للخلف عند `pushFront` دون أخطاء باقي القسمة السالب؟"
    },
    correct: {
      en: "Set front = (front - 1 + C) % C before writing",
      ar: "احسب front = (front - 1 + C) % C قبل الكتابة"
    },
    distractors: [
      {
        en: "Shift every active array item rightward by one index slot before assigning zero",
        ar: "إزاحة كافة العناصر النشطة في المصفوفة نحو اليمين بخانة واحدة قبل الإدراج عند الصفر"
      },
      {
        en: "Compute (front - 1) % C directly assuming hardware converts negative modulo positive",
        ar: "استخدام (front - 1) % C مباشرة بافتراض أن المعالج يحول الباقي السالب إلى موجب دائماً"
      },
      {
        en: "Reallocate a double-capacity heap buffer whenever `front` hits array slot zero",
        ar: "حجز مصفوفة جديدة بضعف السعة في الذاكرة الحرة كلما وصل مؤشر المقدمة إلى الصفر"
      }
    ],
    explanation: {
      en: "Adding C before taking modulo C guarantees a valid non-negative index inside [0, C - 1] across languages like C++ and Java.",
      ar: "إضافة C قبل أخذ باقي القسمة تضمن بقاء الفهرس موجباً دائماً بين 0 و C - 1 في لغات مثل C++ و Java."
    }
  },

  // 2. sess-ht-functions-load (need 2)
  {
    id: "V2-D10C-002",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-functions-load",
    domain: "Data Structures",
    topic: "Hash Functions & Load Factor",
    subtopic: "Avalanche Property",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What undesirable clustering bug happens if a string hash function lacks the 'avalanche' property on similar IDs like `user_1`..`user_99`?",
      ar: "ما المشكلة التي تظهر إذا افتقدت دالة التجزئة خاصية الانهيار Avalanche مع مفاتيح متقاربة مثل `user_1` إلى `user_99`؟"
    },
    correct: {
      en: "Sequential keys land in adjacent or identical buckets degrading lookup speed",
      ar: "تتجمع المفاتيح المتقاربة في حاويات متجاورة مما يبطئ البحث"
    },
    distractors: [
      {
        en: "The runtime rejects inserting numeric suffixes unless the strings are padded with trailing null bytes",
        ar: "يرفض وقت التشغيل إدخال اللاحقات الرقمية ما لم تُحشَ النصوص ببايتات صفرية في النهاية"
      },
      {
        en: "Hash table capacity stops doubling automatically and throws an integer underflow runtime exception",
        ar: "تتوقف سعة جدول التجزئة عن التضاعف تلقائياً وتُطلق خطأ نقص التدفق الصحيح في وقت التشغيل"
      },
      {
        en: "Two identical string keys begin returning completely different hash codes across sequential calls",
        ar: "يبدأ المفتاحان المتطابقان تماماً بإرجاع قيم تجزئة مختلفة تماماً عبر الاستدعاءات المتتالية"
      }
    ],
    explanation: {
      en: "Good non-cryptographic hashes flip ~50% of output bits for any 1-bit input tweak so sequential keys scatter evenly.",
      ar: "الدالة الجيدة تغير نحو نصف بتات المخرج عند أي تغيير طفيف في المدخل فتوزع المفاتيح بعدالة."
    }
  },
  {
    id: "V2-D10C-003",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-functions-load",
    domain: "Data Structures",
    topic: "Hash Functions & Load Factor",
    subtopic: "Premature Shrink Thrashing",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Why should a resizing Hash Table shrink buckets only around load factor 0.25 (after growing at 0.75) rather than immediately at 0.74?",
      ar: "لماذا تقلص جداول التجزئة حجمها عند معامل امتلاء 0.25 فقط بدلاً من التقليص الفوري عند 0.74؟"
    },
    correct: {
      en: "Hysteresis prevents costly expand-shrink oscillation on boundary churn",
      ar: "منع التذبذب المكلف بين التوسيع والتقليص المتكرر عند الحدود"
    },
    distractors: [
      {
        en: "Bitwise AND capacity masking forbids allocating tables smaller than one quarter of initial RAM pages",
        ar: "قناع البتات للسعة يمنع تخصيص جداول أصغر من ربع صفحات الذاكرة الابتدائية في النظام"
      },
      {
        en: "Cryptographic hash salts expire immediately whenever bucket arrays drop below seventy percent occupancy",
        ar: "تنتهي صلاحية ملح التجزئة الأمني فور هبوط نسبة امتلاء الحاويات تحت حاجز السبعين بالمئة"
      },
      {
        en: "Separating chaining pointers becomes corrupted inside linked buckets unless load remains above one",
        ar: "تتلف مؤشرات السلاسل المترابطة داخل الحاويات ما لم يظل معامل الامتلاء فوق الواحد الصحيح"
      }
    ],
    explanation: {
      en: "Keeping a dead-band gap between expand (0.75) and shrink (0.25) preserves O(1) amortized cost during alternating inserts/deletes.",
      ar: "وجود فجوة بين حد التوسيع (0.75) وحد التقليص (0.25) يحمي الأداء الثابت المطفأ عند تكرار الإدراج والحذف."
    }
  },

  // 3. sess-ht-chaining (need 2)
  {
    id: "V2-D10C-004",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Separate Chaining",
    subtopic: "Collision Cache Overhead",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why can pointer-based Separate Chaining suffer worse CPU cache locality than flat Open Addressing at moderate load factors?",
      ar: "لماذا يعاني التسلسل المنفصل بالمؤشرات من ضعف محلية الذاكرة المخبئية مقارنةً بالعنونة المفتوحة عند الامتلاء المتوسط؟"
    },
    correct: {
      en: "Heap-allocated linked nodes chase non-contiguous pointers across RAM",
      ar: "تتبع العقد المرتبطة المحجوزة متفرقة يسبب إخفاقات كاش المعالج"
    },
    distractors: [
      {
        en: "Linked buckets disallow O(1) head insertion and force O(N) tail walks on every write",
        ar: "تمنع القوائم المترابطة الإدراج عند الرأس وتفرض مسح السلسلة كاملةً عند كل عملية كتابة"
      },
      {
        en: "Separate Chaining forces keys to stay sorted lexicographically inside every linked bucket",
        ar: "يفرض التسلسل المنفصل إبقاء المفاتيح مرتبة أبجدياً داخل كل حاوية مرتبطة باستمرار"
      },
      {
        en: "Pointers double integer bit widths and cut L1 hardware cache associativity strictly in half",
        ar: "تضاعف المؤشرات عرض البتات للأعداد وتخفض ترابطية كاش L1 في المعالج إلى النصف"
      }
    ],
    explanation: {
      en: "Traversing scattered heap nodes triggers random DRAM fetches instead of linear cache-line scans.",
      ar: "القفز بين عقد متفرقة في الذاكرة الحرة يستدعي جلب سطور كاش جديدة بخلاف المسح الخطي المتجاور."
    }
  },
  {
    id: "V2-D10C-005",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Separate Chaining",
    subtopic: "Equal Keys Lookup",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "When `hash(k)` maps cleanly to bucket `b` in Separate Chaining, how does `get(k)` locate the target value?",
      ar: "عندما يشير `hash(k)` إلى الحاوية `b` في التسلسل المنفصل، كيف تعثر دالة `get(k)` على القيمة المطلوبة؟"
    },
    correct: {
      en: "Walk bucket b comparing exact key equality `entry.key == k`",
      ar: "تمر على عناصر الحاوية `b` للتحقق من تساوي المفتاح بدقة"
    },
    distractors: [
      {
        en: "Return the head element immediately because equal bucket indices guarantee identical keys",
        ar: "تعيد أول عنصر مباشرة لأن تساوي فهرس الحاوية يضمن تطابق المفاتيح دائماً دون فحص"
      },
      {
        en: "Binary search the linked bucket assuming chained entries maintain balanced heap ordering",
        ar: "تجري بحثاً ثنائياً داخل الحاوية بافتراض أن العقد المرتبطة تحفظ ترتيباً هرمياً متوازناً"
      },
      {
        en: "Probe forward into buckets b+1 and b+2 whenever the linked chain pointer appears non-null",
        ar: "تستكشف الحاويات التالية `b+1` و `b+2` متى كان مؤشر القائمة داخل الحاوية غير فارغ"
      }
    ],
    explanation: {
      en: "Distinct keys can collide into the same bucket, so equality checks distinguish the true key from colliding peers.",
      ar: "قد تتصادم مفاتيح مختلفة في الحاوية نفسها، لذا يجب مطابقة المفتاح الفعلي بدقة."
    }
  },

  // 4. sess-ht-open-addressing (need 2)
  {
    id: "V2-D10C-006",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Tombstones vs Early Stop",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "In Open Addressing, if you delete an entry simply by marking its slot `EMPTY` (instead of `TOMBSTONE`), what lookup bug follows?",
      ar: "في العنونة المفتوحة، إذا حذفت عنصراً بوضع علامة `EMPTY` بدلاً من `TOMBSTONE`، ما الخلل الذي يقع عند البحث؟"
    },
    correct: {
      en: "Lookups halt at the gap and falsely miss keys placed further down",
      ar: "يتوقف البحث عند الفراغ ويفشل في إيجاد مفاتيح موضوعة بعده"
    },
    distractors: [
      {
        en: "Future insertions overwrite slot zero silently even when earlier hash buckets remain available",
        ar: "تقوم الإدراجات اللاحقة بالكتابة فوق الفهرس صفر صامتاً رغم توفر حاويات سابقة شاغرة"
      },
      {
        en: "The runtime triggers an infinite probe cycle across odd bucket indices during table expansion",
        ar: "يدخل وقت التشغيل في حلقة استكشاف لا نهائية عبر الفهارس الفردية أثناء توسيع الجدول"
      },
      {
        en: "Separate chaining linked nodes leak heap memory whenever load factor falls under fifty percent",
        ar: "تسرب عقد القوائم المترابطة ذاكرة حرة متى هبط معامل الامتلاء عن نسبة خمسين بالمئة"
      }
    ],
    explanation: {
      en: "Probe chains end cleanly on EMPTY; marking deleted slots TOMBSTONE keeps probes stepping past prior collisions.",
      ar: "يتوقف البحث عند رؤية خانة EMPTY، بينما يخبر TOMBSTONE الخوارزمية بمواصلة الفحص للوصول للمفاتيح المزاحة."
    }
  },
  {
    id: "V2-D10C-007",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Load Factor Ceiling",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Unlike Separate Chaining (where `alpha > 1` is possible), what hard ceiling binds `alpha` in Open Addressing?",
      ar: "بخلاف التسلسل المنفصل الذي يسمح بتجاوز `alpha > 1`، ما السقف الصارم لمعامل الامتلاء في العنونة المفتوحة؟"
    },
    correct: {
      en: "Load factor cannot exceed 1.0 since slots live inline",
      ar: "لا يمكن أن يتجاوز معامل الامتلاء 1.0 لأن التخزين داخل المصفوفة"
    },
    distractors: [
      {
        en: "Load factor caps strictly at 0.50 because odd indices stay permanently reserved for probe skips",
        ar: "يتوقف معامل الامتلاء عند 0.50 لأن الفهارس الفردية محجوزة دائماً لخطوات الاستكشاف البديلة"
      },
      {
        en: "Load factor reaches 4.0 cleanly before any array reallocation becomes syntactically necessary",
        ar: "يمكن أن يصل معامل الامتلاء إلى 4.0 بسلاسة قبل الحاجة لإعادة تخصيص حجم المصفوفة"
      },
      {
        en: "Load factor resets to 0 automatically whenever Tombstone slots exceed non-deleted entries",
        ar: "يعاد ضبط معامل الامتلاء للصفر تلقائياً عندما تفوق خانات الشواهد عدد العناصر الحية"
      }
    ],
    explanation: {
      en: "Every element takes one array slot in Open Addressing, making M >= N mandatory and resizing around 0.65-0.75 vital.",
      ar: "كل عنصر يشغل خانة واحدة من المصفوفة نفسها، لذا يستحيل تجاوز السعة ويجب إعادة التجزئة قبل الاقتراب من 1.0."
    }
  },

  // 5. sess-tr-bst-operations (need 2)
  {
    id: "V2-D10C-008",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "Data Structures",
    topic: "Binary Search Trees",
    subtopic: "Inorder Successor",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Given a BST node `X` with a non-empty right child, how do you locate `X`'s exact Inorder Successor?",
      ar: "في شجرة بحث ثنائية، لعقدة `X` لها ابن أيمن غير فارغ، كيف تصل إلى خليفتها في الترتيب (Inorder Successor)؟"
    },
    correct: {
      en: "Step to `X.right`, then descend `left` until null",
      ar: "انتقل إلى `X.right` ثم اتجه لأقصى اليسار"
    },
    distractors: [
      {
        en: "Walk up the parent chain continuously until arriving back at the global root node",
        ar: "الصعود عبر مؤشرات الآباء باستمرار حتى العودة مباشرة إلى جذر الشجرة الكلي"
      },
      {
        en: "Step to `X.right`, then descend strictly along right pointers to the deepest leaf",
        ar: "الانتقال إلى الابن الأيمن ثم النزول حصراً عبر مؤشرات اليمين نحو أعمق ورقة"
      },
      {
        en: "Step to `X.left` and immediately read its immediate right sibling regardless of height",
        ar: "الانتقال إلى الابن الأيسر ثم قراءة شقيقه الأيمن المباشر بصرف النظر عن العمق"
      }
    ],
    explanation: {
      en: "The smallest key larger than X sits at the leftmost leaf inside X's right subtree.",
      ar: "أصغر قيمة أكبر من X هي أقصى عقدة يسارية في الشجرة الفرعية اليمنى للعقدة X."
    }
  },
  {
    id: "V2-D10C-009",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "Data Structures",
    topic: "Binary Search Trees",
    subtopic: "Range Query Pruning",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "When running a BST range query for `[L, R]` at node `u`, why can you skip traversing `u.left` if `u.val < L`?",
      ar: "عند تنفيذ استعلام نطاق `[L, R]` في BST عند العقدة `u`، لماذا تتخطى `u.left` متى كان `u.val < L`؟"
    },
    correct: {
      en: "Every key inside `u.left` is smaller than `u.val < L`",
      ar: "كل القيم في اليسار أصغر من `u.val` وبالتالي خارج النطاق"
    },
    distractors: [
      {
        en: "Left pointers inside range-indexed Binary Search Trees store duplicate parent copies only",
        ar: "تحتفظ مؤشرات اليسار في استعلامات النطاق بنسخ مكررة من قيمة الأب دون مفاتيح جديدة"
      },
      {
        en: "Values inside `u.right` contain balanced mirror copies of values below `u.val` automatically",
        ar: "تحوي الشجرة الفرعية اليمنى تلقائياً نسخاً معكوسة مطابقة لكل القيم الأصغر من `u.val`"
      },
      {
        en: "Postorder BST rules forbid checking left descendants once the upper range bound exceeds L",
        ar: "تمنع قواعد المرور البعدي فحص الأبناء اليساريين بمجرد أن يتجاوز الحد الأعلى قيمة L"
      }
    ],
    explanation: {
      en: "Because all left-subtree keys satisfy `k <= u.val`, none can lie inside `[L, R]` when `u.val < L`.",
      ar: "لأن كل مفاتيح اليسار أقل من `u.val` فهي حتماً أقل من `L` ويمكن تجاهلها بأمان."
    }
  },

  // 6. sess-tr-balanced-avl-rb (need 2)
  {
    id: "V2-D10C-010",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "Data Structures",
    topic: "Balanced Trees",
    subtopic: "Left-Right Double Rotation",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "After inserting keys `30 -> 10 -> 20` into an empty AVL tree, which imbalance case triggers and what rotation fixes it?",
      ar: "بعد إدراج القيم `30 -> 10 -> 20` في شجرة AVL فارغة، ما حالة الخلل وما الدوران الذي يعيد التوازن؟"
    },
    correct: {
      en: "Left-Right (LR) zig-zag case requiring left rotation on 10 then right on 30",
      ar: "حالة يمين-يسار (LR) تُحل بدوران يساري على 10 ثم يميني على 30"
    },
    distractors: [
      {
        en: "Single Left-Left right rotation around root 30 leaving 20 suspended directly below child 10",
        ar: "دوران يميني مفرد حول الجذر 30 يترك العقدة 20 معلقة مباشرة تحت الابن 10 غير المتزن"
      },
      {
        en: "Right-Left (RL) double rotation hoisting 30 above 10 without touching leaf 20",
        ar: "دوران مزدوج RL يرفع 30 أعلى 10 مع ترك الورقة 20 في مستواها الأصلي تماماً"
      },
      {
        en: "Red-Black color flip alone restores AVL height factor zero with zero structural pointer updates",
        ar: "عكس الألوان وحده يعيد معامل اتزان AVL إلى الصفر دون تعديل أي مؤشر بنية"
      }
    ],
    explanation: {
      en: "Inserting 20 into 10.right makes 30 Left-Right heavy: rotateLeft(10) straightens it, then rotateRight(30) centers 20 as root.",
      ar: "تشكّل القيم مساراً متعرجاً يصحَّح بتدوير الابن لليسار ثم الأب لليمين فتصبح 20 هي الجذر."
    }
  },
  {
    id: "V2-D10C-011",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "Data Structures",
    topic: "Balanced Trees",
    subtopic: "Height Bounds Comparison",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does the strict worst-case tree height of an AVL tree compare with a Red-Black Tree for `N` nodes?",
      ar: "كيف يقارن الحد الأقصى لارتفاع شجرة AVL بارتفاع شجرة Red-Black لـ `N` عقدة؟"
    },
    correct: {
      en: "AVL is ~1.44 log2(N), tighter than Red-Black's 2 log2(N) bound",
      ar: "ارتفاع AVL ~1.44 log2(N) وهو أكثر إحكاماً من 2 log2(N) في Red-Black"
    },
    distractors: [
      {
        en: "Red-Black trees stay strictly half the height of AVL trees on read-mostly workloads",
        ar: "تحافظ أشجار Red-Black على نصف ارتفاع شجرة AVL تماماً عند غلبة عمليات القراءة"
      },
      {
        en: "Both self-balancing structures keep equal exact leaf depths regardless of insertion order",
        ar: "تحافظ البنيتان المتوازنتان على عمق أوراق متطابق تماماً مهما كان ترتيب الإدراج"
      },
      {
        en: "AVL height can degrade to O(sqrt(N)) under ascending key streaks before rebalancing runs",
        ar: "قد ينحدر ارتفاع شجرة AVL إلى O(sqrt(N)) أثناء تتابع المفاتيح التصاعدية قبل التوازن"
      }
    ],
    explanation: {
      en: "Stricter AVL balance makes lookups slightly faster, while Red-Black limits insert/delete rotations to at most 2-3.",
      ar: "تشدد AVL يسرّع القراءة قليلاً بينما تقلل Red-Black عدد الدورانات عند الإدراج والحذف."
    }
  },

  // 7. sess-gr-terminology-dags (need 2)
  {
    id: "V2-D10C-012",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "Algorithms",
    topic: "Graph Terminology",
    subtopic: "Directed Degree Sums",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In ANY finite directed graph with `E` directed edges, what do `sum(inDegree(v))` and `sum(outDegree(v))` equal?",
      ar: "في أي رسم بياني موجه فيه `E` حافة موجهة، كم يساوي مجموع درجات الدخول `inDegree` ومجموع درجات الخروج `outDegree`؟"
    },
    correct: {
      en: "Both sums equal E exactly (not 2E)",
      ar: "كلا المجموعين يساوي E بالضبط (وليس 2E)"
    },
    distractors: [
      {
        en: "Each sum equals 2E just like the undirected Handshaking Lemma across every edge pair",
        ar: "يساوي كل مجموع 2E تماماً مثل مجموع الدرجات في الرسوم غير الموجهة لكل حافة"
      },
      {
        en: "Sum of in-degrees equals E while out-degrees can vary independently depending on cycles",
        ar: "مجموع درجات الدخول يساوي E بينما يختلف مجموع الخروج مستقلاً عند وجود الدورات"
      },
      {
        en: "Both sums equal V - 1 unless the directed graph includes disconnected self-loop cycles",
        ar: "كلا المجموعين يساوي V - 1 ما لم يحوِ الرسم الموجه حلقات ذاتية منفصلة تماماً"
      }
    ],
    explanation: {
      en: "Every directed edge (u -> v) leaves exactly 1 vertex (+1 outDegree(u)) and enters 1 vertex (+1 inDegree(v)).",
      ar: "كل حافة موجهة تخرج من رأس واحد وتدخل في رأس واحد، لذا يساوي كل مجموع E تماماً."
    }
  },
  {
    id: "V2-D10C-013",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "Algorithms",
    topic: "Graph Terminology",
    subtopic: "DAG Source & Sink",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In a non-empty finite Directed Acyclic Graph (DAG), what vertices MUST exist to start and end topological ordering?",
      ar: "في أي رسم موجه غير دوري منتهٍ وغير فارغ (DAG)، أي نوعين من الرؤوس لا بد من وجودهما لبدء وإنهاء الترتيب الطوبولوجي؟"
    },
    correct: {
      en: "At least one source (in-degree 0) and one sink (out-degree 0)",
      ar: "رأس مصدر واحد على الأقل (in-degree = 0) ومصب (out-degree = 0)"
    },
    distractors: [
      {
        en: "A single global root vertex that reaches all other nodes through strictly unique directed edges",
        ar: "رأس جذر وحيد يمتلك مسارات موجهة وحيدة تصل إلى كافة الرؤوس الأخرى دون أي تفريع"
      },
      {
        en: "An even number of self-loop edges balancing total vertex in-degree against out-degree",
        ar: "عدد زوجي من الحلقات الذاتية لموازنة مجموع درجات الدخول مع الخروج في جميع العقد"
      },
      {
        en: "Every internal vertex must hold equal in-degree and out-degree across every connected subgraph",
        ar: "يجب أن يمتلك كل رأس داخلي تساوياً تاماً بين درجة دخوله وخروجه في كل مكوّن"
      }
    ],
    explanation: {
      en: "Walking backward or forward without repeating vertices in a finite DAG must halt at a vertex with inDegree=0 or outDegree=0.",
      ar: "بما أن الرسم منتهٍ وبلا دورات، فلا بد من نقطة بداية بلا متطلبات سابقة ونقطة نهاية بلا توابع."
    }
  },

  // 8. sess-gr-representations (need 2)
  {
    id: "V2-D10C-014",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "All-Neighbors Scan Cost",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 1,
    question: {
      en: "To list all neighbors of vertex `u` with degree `deg(u)`, how do Adjacency Matrix and Adjacency List compare in time complexity?",
      ar: "لسرد جميع جيران الرأس `u` ذي الدرجة `deg(u)`، كيف تقارن مصفوفة التجاور بقائمة التجاور في التعقيد الزمني؟"
    },
    correct: {
      en: "Matrix takes O(V) checking every column; List takes O(deg(u))",
      ar: "المصفوفة تأخذ O(V) لفحص كل الأعمدة؛ والقائمة تأخذ O(deg(u))"
    },
    distractors: [
      {
        en: "Both representations visit neighbors in O(1 + deg(u)) time because matrix columns use bitsets",
        ar: "تزور البنيتان الجيران في زمن O(1 + deg(u)) لأن أعمدة المصفوفة تستخدم خرائط بتات مضغوطة"
      },
      {
        en: "Adjacency Lists scan all E global edges on every query unlike constant-time matrix lookups",
        ar: "تمسح قوائم التجاور جميع حواف الرسم E في كل استعلام بخلاف الوصول الثابت في المصفوفة"
      },
      {
        en: "Adjacency Matrices answer neighbor listing in O(1) while Lists demand O(log V) per neighbor",
        ar: "تسرد مصفوفة التجاور جميع الجيران في O(1) بينما تتطلب القوائم O(log V) لكل جار"
      }
    ],
    explanation: {
      en: "Scanning row u in an Adjacency Matrix checks all V entries even if u only has 2 neighbors.",
      ar: "مصفوفة التجاور تفحص كل أعمدة الصف `V` حتى لو كان للرأس جاران فقط، بعكس قائمة التجاور."
    }
  },
  {
    id: "V2-D10C-015",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Directed Graph Storage",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does storing a Directed Graph in an Adjacency Matrix differ from storing an Undirected Graph?",
      ar: "كيف يختلف تمثيل الرسم البياني الموجه داخل مصفوفة التجاور عن تمثيل الرسم غير الموجه؟"
    },
    correct: {
      en: "Directed updates only `M[u][v]`; matrix is not necessarily symmetric",
      ar: "الموجه يضبط `M[u][v]` فقط ولا يُشترط تماثل المصفوفة حول القطر"
    },
    distractors: [
      {
        en: "Directed graphs invert the diagonal to negative one values to track reverse ancestor paths",
        ar: "تعكس الرسوم الموجهة القيم على القطر الرئيسي إلى سالب واحد لتتبع المسارات العكسية"
      },
      {
        en: "Undirected graphs halve the matrix row width by skipping diagonal zero cells completely",
        ar: "تُنقِص الرسوم غير الموجهة عرض الصفوف إلى النصف عبر حذف خانات الأصفار القطرية كلياً"
      },
      {
        en: "Directed Adjacency Matrices require three dimensions indexed by time step across BFS passes",
        ar: "تتطلب مصفوفات التجاور الموجهة بُعداً ثالثاً مفهرساً بخطوة الزمن عبر مراحل BFS"
      }
    ],
    explanation: {
      en: "An undirected edge {u, v} sets both M[u][v] and M[v][u], whereas directed (u -> v) sets only M[u][v].",
      ar: "الحافة غير الموجهة تضبط الخانتين المتناظرتين، أما الحافة الموجهة فتضبط `M[u][v]` فقط."
    }
  },

  // 9. sess-gr-trees-bipartite (need 2)
  {
    id: "V2-D10C-016",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Bridge Vulnerability",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a Tree `T`, what happens immediately if ANY single edge `(u, v)` is deleted?",
      ar: "في أي شجرة `T`، ماذا يحدث فوراً بمجرد حذف أي حافة واحدة `(u, v)`؟"
    },
    correct: {
      en: "Every tree edge is a bridge so removal splits T into 2 components",
      ar: "كل حافة في الشجرة هي جسر وحذفها يقسم الشجرة إلى مكوّنين منفصلين"
    },
    distractors: [
      {
        en: "The graph shifts into a disconnected odd cycle while leaving all V vertices linked to root",
        ar: "يتحول الرسم إلى دورة فردية مفككة مع بقاء كافة الرؤوس مرتبطة بالجذر الرئيسي دون انقطاع"
      },
      {
        en: "Alternate spanning edges absorb the traffic automatically unless both vertices are leaf nodes",
        ar: "تستوعب حواف الامتداد البديلة المسار تلقائياً ما لم يكن الطرفان من العقد الورقية"
      },
      {
        en: "Only edges incident to the original BFS root vertex can break global tree connectivity",
        ar: "فقط الحواف المتصلة مباشرة بجذر BFS الأول هي القادرة على كسر ترابط الشجرة العام"
      }
    ],
    explanation: {
      en: "Because trees are minimally connected (E = V - 1) with unique paths between pairs, deleting any edge breaks reachability.",
      ar: "بما أن المسار بين أي عقدتين في الشجرة وحيد، فحذف أي حافة يقطع هذا المسار الوحيد فوراً."
    }
  },
  {
    id: "V2-D10C-017",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Disconnected Bipartite Components",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "When running BFS 2-coloring to test if a general graph is Bipartite, what oversight causes false positives if the graph is disconnected?",
      ar: "عند فحص كون الرسم ثنائي التجزئة عبر التلوين بثنائي اللون، ما السهو الذي يعطي نتيجة خاطئة إذا كان الرسم غير متصل؟"
    },
    correct: {
      en: "Starting BFS once from vertex 0 skips odd cycles in unvisited components",
      ar: "تشغيل BFS من الرأس 0 فقط يغفل الدورات الفردية في المكونات الأخرى"
    },
    distractors: [
      {
        en: "Leaving color tags uninitialized as booleans turns 3-node cycles into valid 2-color graphs",
        ar: "إبقاء وسوم الألوان كقيم منطقية يحول الدورات الثلاثية إلى رسوم ثنائية التلوين صحيحة"
      },
      {
        en: "Adjacency lists skip edge symmetry whenever a vertex appears inside multiple components",
        ar: "تتجاهل قوائم التجاور تماثل الحواف متى ظهر الرأس داخل أكثر من مكوّن غير متصل"
      },
      {
        en: "Queue pop ordering swaps adjacent bipartite color labels across sparse edge boundaries",
        ar: "يعكس ترتيب السحب من الطابور ألوان الجيران الثنائية عند حواف الرسوم المتناثرة"
      }
    ],
    explanation: {
      en: "You must loop over ALL vertices `0..V-1` and launch BFS from each uncolored node to test every component.",
      ar: "لا بد من التكرار على جميع الرؤوس والبدء من كل رأس غير ملوّن لفحص كافة المكونات المنفصلة."
    }
  },

  // 10. sess-cmp-asymptotic (need 2)
  {
    id: "V2-D10C-018",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-asymptotic",
    domain: "Algorithms",
    topic: "Asymptotic Complexity",
    subtopic: "Omega & Tight Bounds",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "If an algorithm executes in `Theta(N log N)` tight time, which statement accurately describes its Omega lower bound?",
      ar: "إذا عملت خوارزمية بزمن مضبوط `Theta(N log N)`، فما الوصف الدقيق لحدها الأدنى `Omega`؟"
    },
    correct: {
      en: "Both O(N log N) upper and Omega(N log N) lower bounds hold tightly",
      ar: "يتحقق كلا الحدين الأعلى O(N log N) والأدنى Omega(N log N) معاً"
    },
    distractors: [
      {
        en: "The algorithm runs in O(1) constant steps on pre-sorted inputs regardless of array size N",
        ar: "تعمل الخوارزمية بزمن ثابت O(1) على المدخلات المرتبة مسبقاً بصرف النظر عن طول المصفوفة N"
      },
      {
        en: "Big-Omega measures auxiliary heap RAM consumption strictly while Big-O counts CPU instructions",
        ar: "يقيس Big-Omega استهلاك الذاكرة الحرة حصراً بينما يحسب Big-O عدد تعليمات المعالج فقط"
      },
      {
        en: "Omega(N log N) implies the worst-case runtime can grow as large as O(N^2) without violation",
        ar: "يعني Omega(N log N) أن أسوأ حالة يمكن أن تتمدد إلى O(N^2) دون مخالفة التعريف الرياضي"
      }
    ],
    explanation: {
      en: "f(N) = Theta(g(N)) holds iff f(N) is sandwiched between c1*g(N) (Omega) and c2*g(N) (O) for large N.",
      ar: "التعقيد المضبوط Theta يعني انطباق الحدين الأعلى O والأدنى Omega على الدالة نفسها."
    }
  },
  {
    id: "V2-D10C-019",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-asymptotic",
    domain: "Algorithms",
    topic: "Asymptotic Complexity",
    subtopic: "Exponential Growth Reality",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Given `N = 50`, why does an `O(2^N)` recursive backtracking solution time out instantly while `O(N^3)` finishes in milliseconds?",
      ar: "عند `N = 50`، لماذا يتجاوز الحل التراجعي `O(2^N)` المهلة فوراً بينما ينتهي حل `O(N^3)` في أجزاء من الثانية؟"
    },
    correct: {
      en: "2^50 exceeds 10^15 ops vs just 125,000 for 50^3",
      ar: "تتجاوز 2^50 حاجز 10^15 عملية مقابل 125,000 عملية لـ 50^3"
    },
    distractors: [
      {
        en: "O(2^N) algorithms trigger stack overflow frames after twenty calls even on small N",
        ar: "تُطلق خوارزميات O(2^N) فيضان مكدس الاستدعاء بعد عشرين نداءً حتى عند القيم الصغيرة"
      },
      {
        en: "Modern compilers vectorize cubic O(N^3) loops into constant O(1) SIMD instructions automatically",
        ar: "تحوّل المترجمات الحديثة حلقات O(N^3) التكعيبية إلى تعليمات SIMD ثابتة O(1) تلقائياً"
      },
      {
        en: "50^3 exceeds 64-bit integer register precision inside arithmetic loops unlike 2^50",
        ar: "يتجاوز ناتج 50^3 سعة سجلات الأعداد الصحيحة ذات 64 بت داخل الحلقات بخلاف 2^50"
      }
    ],
    explanation: {
      en: "With ~10^8 ops/sec, 1.25e5 ops take <1ms whereas 1.12e15 ops would take months on one core.",
      ar: "بمعدل ~10^8 عملية بالثانية، 125 ألف عملية فورية بينما 10^15 تستغرق شهوراً."
    }
  },

  // 11. sess-cmp-loops-space (need 1)
  {
    id: "V2-D10C-020",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-loops-space",
    domain: "Algorithms",
    topic: "Loops & Space Complexity",
    subtopic: "String Concatenation Trap",
    difficulty: "medium",
    type: "code-output",
    slotIndex: 3,
    question: {
      en: "In Java, Python, or JS where strings are immutable, building a string via `s += ch` inside a loop of `N` chars runs in what total time?",
      ar: "في لغات نصوصها غير قابلة للتعديل (Java/Python/JS)، ما التعقيد الإجمالي لبناء نص عبر `s += ch` داخل حلقة من `N` حرف؟"
    },
    correct: {
      en: "O(N^2) due to copying all previous chars on every step",
      ar: "O(N^2) بسبب نسخ كافة الحروف السابقة مع كل إضافة"
    },
    distractors: [
      {
        en: "Strictly O(N) because dynamic string allocations double trailing heap padding automatically",
        ar: "O(N) بالضبط لأن مخصصات النصوص تضاعف الحشو الفارغ في الذاكرة الحرة تلقائياً"
      },
      {
        en: "O(N log N) using rope binary trees balanced internally by the garbage collector",
        ar: "O(N log N) عبر أشجار نصوص متوازنة يديرها جامع القمامة داخلياً في الخلفية"
      },
      {
        en: "O(1) per character because immutable Unicode ropes share single memory pages linearly",
        ar: "O(1) لكل حرف لأن النصوص غير القابلة للتعديل تشارك صفحات ذاكرة خطية موحدة"
      }
    ],
    explanation: {
      en: "Copying 1 + 2 + ... + N chars totals O(N^2); append chars to a buffer/list and join once at the end for O(N).",
      ar: "نسخ طول يتزايد 1+2+...+N يكلف O(N^2)؛ استعمل قائمة أو StringBuilder ثم ادمج مرة واحدة بزمن O(N)."
    }
  },

  // 12. sess-cmp-amortized-master (need 2)
  {
    id: "V2-D10C-021",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Amortized & Recurrences",
    subtopic: "Potential Method Intuition",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does occasional `O(N)` doubling resize in a dynamic array still yield `O(1)` amortized cost per `push_back`?",
      ar: "لماذا يظل متوسط التكلفة المطفأة لـ `push_back` يساوي `O(1)` رغم تكلفة النسخ `O(N)` عند مضاعفة السعة؟"
    },
    correct: {
      en: "Copying happens at powers of 2, totaling < 2N copies across N pushes",
      ar: "النسخ يقع عند قوى 2 فقط ومجموع النسخ يظل أقل من 2N"
    },
    distractors: [
      {
        en: "Virtual memory hardware aliases physical array pages so copy loops cost zero CPU cycles",
        ar: "يعيد عتاد الذاكرة الافتراضية ربط الصفحات الفيزيائية فلا تستهلك حلقات النسخ أي دورات معالج"
      },
      {
        en: "Dynamic arrays cap doubling growth linearly after reaching a threshold of one thousand slots",
        ar: "توقف المصفوفات الديناميكية المضاعفة وتنتقل للزيادة الثابتة بعد تجاوز حاجز الألف عنصر"
      },
      {
        en: "Tail insertions skip moving elements below index N/2 whenever existing slots stay contiguous",
        ar: "تتجنب إضافات الذيل نقل العناصر تحت المنتصف طالما بقيت الخانات الحالية متجاورة"
      }
    ],
    explanation: {
      en: "The geometric sum 1 + 2 + 4 + ... + N/2 + N < 2N divides cleanly over N operations for < 3 writes each amortized.",
      ar: "مجموع النسخ الهندسي 1+2+4+...+N أصغر من 2N، وبقسمته على N عملية نحصل على تكلفة ثابتة للعملية الواحدة."
    }
  },
  {
    id: "V2-D10C-022",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Amortized & Recurrences",
    subtopic: "Binary Search Recurrence",
    difficulty: "easy",
    type: "complexity",
    slotIndex: 1,
    question: {
      en: "By the Master Theorem, what tight asymptotic complexity solves the recurrence `T(N) = T(N/2) + O(1)`?",
      ar: "وفق نظرية الماستر Master Theorem، ما الحل المضبوط للعلاقة التكرارية `T(N) = T(N/2) + O(1)`؟"
    },
    correct: {
      en: "Theta(log N) (Master Theorem Case 2)",
      ar: "Theta(log N) (الحالة الثانية لنظرية الماستر)"
    },
    distractors: [
      {
        en: "Theta(N) because recursive call stack frames accumulate linearly across halving steps",
        ar: "Theta(N) لأن إطارات المكدس التعاودية تتراكم خطياً عبر خطوات التنصيف المتكررة"
      },
      {
        en: "Theta(log log N) because halving inputs drops subproblem branching to zero branches",
        ar: "Theta(log log N) لأن تنصيف المدخلات يلغي تفرع المسائل الفرعية إلى فرع صفري"
      },
      {
        en: "Theta(1) because merging constant O(1) root work dominates lower recursive depth levels",
        ar: "Theta(1) لأن دمج العمل الثابت O(1) في الجذر يطغى على المستويات التعاودية الأدنى"
      }
    ],
    explanation: {
      en: "With a = 1, b = 2, n^(log_b a) = n^0 = 1 matches f(n) = Theta(1), yielding Theta(n^0 log N) = Theta(log N).",
      ar: "بما أن `a=1` و `b=2` يتساوى الحد مع العمل `O(1)` فتنطبق الحالة الثانية وينتج `Theta(log N)`."
    }
  },

  // 13. sess-ls-mechanics (need 2)
  {
    id: "V2-D10C-023",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-mechanics",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Average Comparison Count",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "On an unsorted array of `N` distinct keys where target `x` is guaranteed present at a random index, how many comparisons does Linear Search average?",
      ar: "في مصفوفة غير مرتبة من `N` عنصر مميز وبوجود الهدف عشوائياً، كم متوسط المقارنات في البحث الخطي؟"
    },
    correct: {
      en: "(N + 1) / 2 comparisons on average (still O(N))",
      ar: "متوسط (N + 1) / 2 مقارنة (تظل O(N))"
    },
    distractors: [
      {
        en: "Roughly log2(N) comparisons because random indexes split uniformly around midpoints",
        ar: "نحو log2(N) مقارنة لأن الفهارس العشوائية تنقسم بانتظام حول نقطة المنتصف"
      },
      {
        en: "Always N full comparisons because early exit loops break correctness on distinct keys",
        ar: "دائماً N مقارنة كاملة لأن الخروج المبكر يفسد صحة الخوارزمية مع المفاتيح المميزة"
      },
      {
        en: "Exactly sqrt(N) comparisons assuming hardware prefetching aligns contiguous arrays",
        ar: "بالضبط sqrt(N) مقارنة بافتراض أن الجلب المسبق في العتاد يحاذي المصفوفات المتجاورة"
      }
    ],
    explanation: {
      en: "Averaging (1 + 2 + ... + N)/N gives (N+1)/2 comparisons, keeping linear O(N) scaling.",
      ar: "متوسط المرات من 1 إلى N هو `(N+1)/2` أي يتناسب خطياً مع N."
    }
  },
  {
    id: "V2-D10C-024",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-mechanics",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Equality Only Contract",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What minimal comparison operation does Linear Search require from elements compared to Binary Search?",
      ar: "ما أقل عملية مقارنة يتطلبها البحث الخطي من العناصر مقارنةً بالبحث الثنائي؟"
    },
    correct: {
      en: "Only equality (`==`); no total ordering `<` or sorting needed",
      ar: "المساواة (`==`) فقط؛ ولا يحتاج ترتيباً كلياً `<` أو فرزاً"
    },
    distractors: [
      {
        en: "A transitive hash function mapping arbitrary structs cleanly onto balanced integers",
        ar: "دالة تجزئة متعدية تحول البنى التعسفية بانتظام إلى أعداد صحيحة متوازنة"
      },
      {
        en: "Strict total ordering `<` paired with continuous memory indexing pointers",
        ar: "ترتيباً كلياً صارماً `<` مقترناً بمؤشرات فهرسة متواصلة في الذاكرة"
      },
      {
        en: "Bitwise XOR masking parity checks across contiguous 64-byte boundaries",
        ar: "فحوص تكافؤ بتية باستخدام XOR عبر حدود ذاكرة بطول 64 بايت متجاور"
      }
    ],
    explanation: {
      en: "You can linearly search arbitrary unordered types (graphs, enums, custom objects) that only define `equals()`.",
      ar: "يحتاج البحث الخطي إلى فحص التطابق فقط دون اشتراط علاقة أصغر أو أكبر أو فرز مسبق."
    }
  },

  // 14. sess-ls-bounds-unsorted (need 2)
  {
    id: "V2-D10C-025",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Empty & Null Guards",
    difficulty: "easy",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "When searching for the MAXIMUM value inside an array `arr`, what bug hits if you blindly initialize `maxVal = 0` before looping?",
      ar: "عند البحث عن أكبر قيمة داخل مصفوفة `arr`، ما الخلل الذي يحدث إذا بدأت بـ `maxVal = 0` قبل الحلقة؟"
    },
    correct: {
      en: "Arrays of all-negative numbers falsely return 0 instead of max",
      ar: "المصفوفات ذات الأعداد السالبة فقط ترجع 0 خطأً بدل أكبر عدد سالب"
    },
    distractors: [
      {
        en: "Floating-point rounding overflows when scanning arrays holding large positive scores",
        ar: "يحدث طفح تقريب عشري عند مسح مصفوفات تحتوي على درجات موجبة كبيرة جداً"
      },
      {
        en: "Zero-indexed languages skip element `arr[0]` completely when `maxVal` starts as zero",
        ar: "تتخطى اللغات ذات الفهرسة الصفرية العنصر الأول تلقائياً متى بدأت القيمة بصفر"
      },
      {
        en: "Linear scans mutate sorted array invariants unless `maxVal` begins at length minus one",
        ar: "يفسد المسح الخطي ترتيب المصفوفة ما لم تبدأ قيمة الأقصى عند الطول ناقص واحد"
      }
    ],
    explanation: {
      en: "Always handle `arr.length === 0` upfront and initialize `maxVal = arr[0]` (starting loop at `i = 1`).",
      ar: "افحص خلوّ المصفوفة أولاً ثم ابدأ بـ `maxVal = arr[0]` وليس صفر لتجنب خطأ الأرقام السالبة."
    }
  },
  {
    id: "V2-D10C-026",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Move-to-Front Self-Organizing",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a self-organizing unsorted list searched repeatedly with skewed Pareto (`80/20`) frequencies, how does the Move-to-Front heuristic help?",
      ar: "في قائمة غير مرتبة تتكرر فيها استعلامات محدودة وفق قاعدة 80/20، كيف يُسرّع أسلوب النقل للمقدمة (Move-to-Front) البحث؟"
    },
    correct: {
      en: "Swapping hits closer to index 0 keeps hot keys near the front",
      ar: "نقل العناصر المطلوبة للمقدمة يجعل المفاتيح الشائعة أسرع وصولاً"
    },
    distractors: [
      {
        en: "Sorting the array in-place on every read guarantees O(log N) future scans even without caching",
        ar: "فرز المصفوفة مكانياً بعد كل قراءة يضمن بحثاً لوغاريتمياً O(log N) في المرات التالية"
      },
      {
        en: "Moving misses to the end forces worst-case unsuccessful lookups down to O(1) operations",
        ar: "ترحيل الإخفاقات إلى النهاية يخفض زمن عمليات البحث الفاشلة إلى O(1) ثابت"
      },
      {
        en: "Converting the slice into an unbalanced linked tree automatically avoids index comparison checks",
        ar: "تحويل المقطع إلى شجرة مترابطة غير متوازنة يلغي الحاجة لمقارنات الفهارس"
      }
    ],
    explanation: {
      en: "Frequent targets stay within the first few slots/cache lines, dramatically reducing real average comparisons.",
      ar: "بقاء العناصر الأكثر طلباً عند بداية القائمة يقلل عدد المقارنات الفعلية في حالات التكرار العالي."
    }
  },

  // 15. sess-bs-lower-upper (need 2)
  {
    id: "V2-D10C-027",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search",
    subtopic: "Upper Bound Meaning",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Given sorted array `A = [2, 5, 5, 5, 9]` (length 5, 0-indexed), what index does C++ `upper_bound(5)` return?",
      ar: "في المصفوفة المرتبة `A = [2, 5, 5, 5, 9]` (بطول 5، فهرسة صفرية)، ما الفهرس الذي ترجعه `upper_bound(5)`؟"
    },
    correct: {
      en: "Index 4 (first element strictly greater than 5)",
      ar: "الفهرس 4 (أول عنصر أكبر قطعاً من 5)"
    },
    distractors: [
      {
        en: "Index 1 because sorted duplicate spans always return the earliest matching boundary index",
        ar: "الفهرس 1 لأن النطاقات المكررة المرتبة ترجع دائماً الفهرس الأول المطابق للقيمة"
      },
      {
        en: "Index 3 marking the last occurrence of target value 5 inside the closed interval",
        ar: "الفهرس 3 الذي يحدد آخر ظهور للقيمة المستهدفة 5 داخل الفترة المغلقة"
      },
      {
        en: "Index 5 past the array end whenever duplicates occupy three contiguous array positions",
        ar: "الفهرس 5 خارج نهاية المصفوفة متى احتلت القيم المكررة ثلاث خانات متتالية"
      }
    ],
    explanation: {
      en: "upper_bound(x) finds the first index with `A[idx] > x` (`A[4] = 9`), whereas lower_bound finds first `>= x` (`1`).",
      ar: "ترجع `upper_bound(5)` أول موضع يحقق `A[i] > 5` وهو الفهرس 4 (القيمة 9)."
    }
  },
  {
    id: "V2-D10C-028",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search",
    subtopic: "Predecessor Query",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Using `idx = lower_bound(x)` on a sorted array `A`, how do you cleanly find the LARGEST element strictly less than `x` (`< x`)?",
      ar: "باستخدام `idx = lower_bound(x)` على مصفوفة مرتبة `A`، كيف تجد أكبر عنصر أصغر قطعاً من `x` (`< x`)؟"
    },
    correct: {
      en: "If idx > 0, answer is `A[idx - 1]`; else none",
      ar: "إذا كان idx > 0 فالجواب هو `A[idx - 1]` وإلا فلا يوجد"
    },
    distractors: [
      {
        en: "Use `A[idx]` directly whenever `idx < A.length` regardless of exact equality with target x",
        ar: "استخدم `A[idx]` مباشرة متى كان `idx < A.length` بصرف النظر عن التساوي مع x"
      },
      {
        en: "Return `A[upper_bound(x) - 1]` because upper_bound always steps strictly before duplicates",
        ar: "إرجاع `A[upper_bound(x) - 1]` لأن دالة الحد الأعلى تقف دائماً قبل العناصر المكررة"
      },
      {
        en: "Scan backward in O(N) starting from index `idx` to skip ties equal to `x + 1`",
        ar: "المسح للخلف بزمن O(N) بدءاً من الفهرس `idx` لتخطي القيم المساوية لـ `x + 1`"
      }
    ],
    explanation: {
      en: "lower_bound(x) is the first index >= x, so every index in [0 .. idx - 1] is strictly < x, making A[idx - 1] the maximum.",
      ar: "بما أن `lower_bound(x)` هو أول موضع `>= x`، فالعنصر السابق له مباشرة هو أكبر عنصر `< x`."
    }
  },

  // 16. sess-bs-variants (need 2)
  {
    id: "V2-D10C-029",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-variants",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Integer Floor Root Bounds",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "When binary searching `floor(sqrt(N))` for `N <= 10^12` using `mid * mid <= N` on 32-bit `int`, what silent bug causes Wrong Answer?",
      ar: "عند حساب `floor(sqrt(N))` لـ `N <= 10^12` باختبار `mid * mid <= N` على `int` 32-بت، ما الخطأ الخفي الذي يسبب إجابة خاطئة؟"
    },
    correct: {
      en: "mid * mid overflows 32-bit int; use 64-bit or `mid <= N / mid`",
      ar: "يحدث طفح `int` في `mid * mid`؛ استخدم 64 بت أو `mid <= N / mid`"
    },
    distractors: [
      {
        en: "Integer division truncates `mid` unevenly downward on odd `N` before square comparisons run",
        ar: "تقوم القسمة الصحيحة ببتر `mid` بشكل غير متساوٍ عند الأعداد الفردية قبل فحص التربيع"
      },
      {
        en: "Floating-point sqrt rounding drifts whenever input N falls strictly below two million",
        ar: "ينحرف تقريب الجذر التربيعي العشري متى كانت قيمة المدخل N أقل من مليونين"
      },
      {
        en: "Monotonicity fails between consecutive odd squares breaking half-open bounds near zero",
        ar: "تنكسر الرتابة بين المربعات الفردية المتتالية مما يفسد الحدود نصف المفتوحة قرب الصفر"
      }
    ],
    explanation: {
      en: "Mid up to 5e11 squared overflows 32-bit signed int (and even 64-bit if mid > 3e9!), whereas `mid <= N / mid` never overflows.",
      ar: "تربيع أرقام كبيرة يسبب طفحاً صحيحاً؛ استعمل `long long` مع `mid <= N / mid` لتفادي الطفح تماماً."
    }
  },
  {
    id: "V2-D10C-030",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-variants",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Exponential Search",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does Exponential (Galloping) Search locate a key near the front of a huge or unbounded sorted stream in `O(log i)` time (where `i` is target index)?",
      ar: "كيف يعثر البحث الأسي (Exponential Search) على هدف قريب من بداية تيار مرتب لا نهائي بزمن `O(log i)`؟"
    },
    correct: {
      en: "Double index `1, 2, 4, 8...` until past target, then binary search [k/2..k]",
      ar: "مضاعفة الفهرس `1, 2, 4...` حتى تجاوز الهدف ثم بحث ثنائي في المقطع"
    },
    distractors: [
      {
        en: "Scan sequentially in chunks of 1,000 elements before applying Jump Search linearly across pages",
        ar: "المسح المتتابع بكتل من ألف عنصر قبل تطبيق البحث بالقفز خطياً عبر الصفحات"
      },
      {
        en: "Run randomized ternary splits guessing a Gaussian upper bound directly inside one pass",
        ar: "تشغيل تقسيمات ثلاثية عشوائية لتخمين حد علوي غاوسي مباشرة ضمن مرور واحد"
      },
      {
        en: "Build a B-Tree index dynamically in memory as sorted blocks stream past the iterator",
        ar: "بناء فهرس B-Tree ديناميكياً في الذاكرة أثناء تدفق الكتل المرتبة عبر المكرر"
      }
    ],
    explanation: {
      en: "Doubling takes ceil(log2(i)) probes to bracket [2^(k-1), 2^k], followed by Binary Search over O(i) items in O(log i).",
      ar: "مضاعفة المدى تحصر النطاق في `O(log i)` خطوات ثم يُنفذ بحث ثنائي على النطاق الضيق بزمن `O(log i)`."
    }
  },

  // 17. sess-sql-eval-order (need 2)
  {
    id: "V2-D10C-031",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-eval-order",
    domain: "Databases",
    topic: "SQL Query Evaluation",
    subtopic: "SELECT Alias in WHERE",
    difficulty: "easy",
    type: "debugging",
    slotIndex: 2,
    question: {
      en: "Why does `SELECT price * qty AS total FROM orders WHERE total > 500;` fail with an 'unknown column total' error in standard SQL?",
      ar: "لماذا يفشل الاستعلام `SELECT price * qty AS total FROM orders WHERE total > 500;` بخطأ عمود غير معروف `total`؟"
    },
    correct: {
      en: "WHERE runs logically before SELECT creates column aliases",
      ar: "تُنفَّذ عبارة WHERE منطقياً قبل إنشاء الأسماء المستعارة في SELECT"
    },
    distractors: [
      {
        en: "Arithmetic multiplication inside SQL aliases forces values into untyped strings ineligible for >",
        ar: "تُحوّل عمليات الضرب داخل الأسماء المستعارة القيم لنصوص غير صالحة لمقارنات أكبر"
      },
      {
        en: "Standard SQL forbids filtering any computed expression unless stored in a materialized index",
        ar: "يمنع معيار SQL تصفية أي تعبير محسوب ما لم يكن مخزناً داخل فهرس مادي مسبق"
      },
      {
        en: "FROM joins lock column aliases as read-only metadata accessible strictly inside LIMIT clauses",
        ar: "تقفل روابط FROM الأسماء المستعارة كبيانات قراءة متاحة فقط داخل عبارة LIMIT"
      }
    ],
    explanation: {
      en: "SQL evaluates FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT; repeat `price * qty > 500` in WHERE or wrap in a CTE.",
      ar: "الترتيب المنطقي ينفذ WHERE قبل SELECT، لذا لا يكون الاسم المستعار `total` مرئياً داخل WHERE."
    }
  },
  {
    id: "V2-D10C-032",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-eval-order",
    domain: "Databases",
    topic: "SQL Query Evaluation",
    subtopic: "DISTINCT Before ORDER BY & LIMIT",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does standard SQL forbid `SELECT DISTINCT dept FROM employees ORDER BY salary`?",
      ar: "لماذا يرفض معيار SQL الاستعلام `SELECT DISTINCT dept FROM employees ORDER BY salary`؟"
    },
    correct: {
      en: "DISTINCT collapses rows so ambiguous hidden salaries cannot sort output",
      ar: "يدمج DISTINCT الصفوف فتزول قيمة الراتب المفردة اللازمة للترتيب"
    },
    distractors: [
      {
        en: "DISTINCT always triggers a clustered primary index scan that ignores secondary ORDER BY",
        ar: "يُفعّل DISTINCT مسح فهرس عنقودي يتجاهل دائماً أي عبارة ORDER BY ثانوية"
      },
      {
        en: "ORDER BY drops non-numeric department columns whenever SELECT avoids explicit wildcard stars",
        ar: "تحذف ORDER BY الأعمدة النصية كلما امتنع SELECT عن استخدام النجمة الشاملة"
      },
      {
        en: "Sorting requires both GROUP BY and HAVING clauses whenever DISTINCT filters unique rows",
        ar: "يشترط الفرز وجود عبارتي GROUP BY و HAVING معاً كلما طبّقت DISTINCT إزالة التكرار"
      }
    ],
    explanation: {
      en: "Once DISTINCT deduplicates `dept`, multiple original `salary` values correspond to one dept row unless aggregated like `MAX(salary)`.",
      ar: "بعد دمج الأقسام المتشابهة بـ DISTINCT لا يوجد راتب وحيد لكل قسم ما لم تستخدم دالة تجميع كـ MAX(salary)."
    }
  },

  // 18. sess-sql-filter-null (need 1)
  {
    id: "V2-D10C-033",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-filter-null",
    domain: "Databases",
    topic: "Three-Valued NULL Logic",
    subtopic: "NULL Arithmetic Propagation",
    difficulty: "easy",
    type: "code-output",
    slotIndex: 0,
    question: {
      en: "If row 1 has `bonus = 100` and row 2 has `bonus = NULL`, what value does `salary + bonus` compute for row 2 unless `COALESCE` is applied?",
      ar: "إذا كان الصف الثاني يحمل `bonus = NULL`، ما ناتج `salary + bonus` لهذا الصف دون استخدام `COALESCE`؟"
    },
    correct: {
      en: "NULL (any arithmetic with NULL evaluates to NULL)",
      ar: "NULL (أي عملية حسابية مع NULL تنتج NULL)"
    },
    distractors: [
      {
        en: "Original `salary` preserved cleanly because SQL implicitly coerces null floats into zero",
        ar: "قيمة `salary` الأصلية سليمة لأن SQL يحوّل القيم الفارغة عشرياً إلى صفر تلقائياً"
      },
      {
        en: "Zero for the entire expression triggering an integer division warning on nullable rows",
        ar: "القيمة صفر لكامل التعبير مع إطلاق تحذير قسمة صحيحة على الصفوف القابلة للفراغ"
      },
      {
        en: "Runtime NullReferenceException aborting the entire SELECT batch transaction immediately",
        ar: "خطأ NullReferenceException يوقف تنفيذ استعلام SELECT بالكامل فوراً أثناء التشغيل"
      }
    ],
    explanation: {
      en: "In SQL three-valued logic, NULL stands for 'unknown', so `salary + unknown = unknown (NULL)`; wrap as `salary + COALESCE(bonus, 0)`.",
      ar: "أي حساب مع قيمة مجهولة NULL يعطي NULL؛ استخدم `COALESCE(bonus, 0)` لتحويل الفارغ لصفر بأمان."
    }
  },

  // 19. sess-sql-aggregations (need 1)
  {
    id: "V2-D10C-034",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-aggregations",
    domain: "Databases",
    topic: "Aggregations & GROUP BY",
    subtopic: "NULL Group Bucket",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Even though `NULL = NULL` evaluates to UNKNOWN in `WHERE`, how does `GROUP BY category` treat rows where `category IS NULL`?",
      ar: "رغم أن `NULL = NULL` ليست TRUE في `WHERE`، كيف يعامل `GROUP BY category` الصفوف التي فيها `category IS NULL`؟"
    },
    correct: {
      en: "All NULL category rows are grouped together into one NULL group",
      ar: "تُجمع كافة الصفوف الفارغة NULL معاً في مجموعة واحدة باسم NULL"
    },
    distractors: [
      {
        en: "SQL silently drops every row carrying NULL in the GROUP BY column like INNER JOIN filters",
        ar: "تحذف SQL بصمت كل صف يحوي NULL في عمود التجميع مثل مرشحات الربط الداخلي"
      },
      {
        en: "Every single NULL row forms its own separate individual singleton group in the output",
        ar: "يكوّن كل صف يحمل NULL مجموعة منفردة مستقلة بذاتها في نتائج الاستعلام"
      },
      {
        en: "The database raises a grouping error unless rows are pre-filtered with `IS NOT NULL`",
        ar: "تُطلق قاعدة البيانات خطأ تجميع ما لم تُصفَّ الصفوف مسبقاً بشرط `IS NOT NULL`"
      }
    ],
    explanation: {
      en: "Unlike equality predicates, GROUP BY and DISTINCT treat all NULL values as indistinguishable siblings falling into one bucket.",
      ar: "يجمع GROUP BY و DISTINCT كل قيم NULL معاً في مجموعة واحدة موحدة بخلاف مقارنات التساوي."
    }
  },

  // 20. sess-jns-join-types (need 2)
  {
    id: "V2-D10C-035",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-join-types",
    domain: "Databases",
    topic: "SQL Joins",
    subtopic: "LEFT JOIN ON vs WHERE",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 2,
    question: {
      en: "You want ALL users plus only their 2026 orders (still keeping users with 0 orders). Where MUST `YEAR(o.created_at) = 2026` go?",
      ar: "تريد جميع المستخدمين مع طلبات 2026 فقط (مع الإبقاء على من لم يطلب). أين يجب وضع شرط `YEAR(o.created_at) = 2026`؟"
    },
    correct: {
      en: "Inside the `LEFT JOIN ... ON` clause, not in `WHERE`",
      ar: "داخل شرط `LEFT JOIN ... ON` وليس في عبارة `WHERE`"
    },
    distractors: [
      {
        en: "Inside `WHERE` after the join completes so PostgreSQL filters non-matching left rows cleanly",
        ar: "داخل عبارة `WHERE` بعد اكتمال الربط حتى تصفي قاعدة البيانات الصفوف اليسارية بوضوح"
      },
      {
        en: "Inside `HAVING` because left-joined right-side nullable timestamps act like grouped aggregates",
        ar: "داخل عبارة `HAVING` لأن التواريخ القابلة للفراغ في الطرف الأيمن تعامَل كتجميعات"
      },
      {
        en: "Using a CROSS JOIN followed strictly by DISTINCT user ID deduplication inside SELECT",
        ar: "باستخدام CROSS JOIN متبوعاً بإزالة التكرار لمعرفات المستخدمين داخل SELECT"
      }
    ],
    explanation: {
      en: "Putting right-table filters in WHERE drops NULL-padded unmatched left rows, converting LEFT JOIN into an INNER JOIN!",
      ar: "وضع شرط الجدول الأيمن في WHERE يحذف الصفوف التي لم تقترن (`NULL`) ويحول الربط ضمناً إلى INNER JOIN."
    }
  },
  {
    id: "V2-D10C-036",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-join-types",
    domain: "Databases",
    topic: "SQL Joins",
    subtopic: "Anti-Join Pattern",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How do you write an Anti-Join (`users` who have ZERO matching rows in `orders`) using a `LEFT JOIN`?",
      ar: "كيف تكتب استعلام Anti-Join لجلب المستخدمين الذين لا يملكون أي طلب في جدول `orders` باستخدام `LEFT JOIN`؟"
    },
    correct: {
      en: "LEFT JOIN orders ON u.id = o.user_id WHERE o.id IS NULL",
      ar: "LEFT JOIN orders ON u.id = o.user_id WHERE o.id IS NULL"
    },
    distractors: [
      {
        en: "INNER JOIN orders ON u.id <> o.user_id returning distinct user names alphabetically",
        ar: "INNER JOIN orders ON u.id <> o.user_id مع إرجاع أسماء المستخدمين مرتبة أبجدياً"
      },
      {
        en: "LEFT JOIN orders ON u.id = o.user_id WHERE o.user_id = 0 across empty rows",
        ar: "LEFT JOIN orders ON u.id = o.user_id WHERE o.user_id = 0 للصفوف غير المرتبطة"
      },
      {
        en: "FULL OUTER JOIN orders ON u.id = o.user_id WHERE COUNT(o.id) >= 0",
        ar: "FULL OUTER JOIN orders ON u.id = o.user_id WHERE COUNT(o.id) >= 0"
      }
    ],
    explanation: {
      en: "Unmatched left rows get NULL across all right-table columns, so filtering `WHERE o.id IS NULL` selects non-buyers cleanly.",
      ar: "الصفوف التي لا تطابق شيئاً تأخذ NULL في أعمدة الطلبات، لذا يكفي شرط `WHERE o.id IS NULL`."
    }
  },

  // 21. sess-jns-subqueries-ctes (need 2)
  {
    id: "V2-D10C-037",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "Databases",
    topic: "Subqueries & CTEs",
    subtopic: "EXISTS Short-Circuiting",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does `WHERE EXISTS (SELECT 1 FROM logs l WHERE l.user_id = u.id)` outperform `WHERE u.id IN (...)` on large multi-million-row child tables?",
      ar: "لماذا يتفوق `WHERE EXISTS` على `IN` غالباً عند فحص جداول ضخمة تحوي ملايين السجلات الفرعية؟"
    },
    correct: {
      en: "EXISTS short-circuits immediately on the first match and handles NULLs safely",
      ar: "يتوقف EXISTS فوراً عند أول تطابق ولا ينكسر مع قيم NULL"
    },
    distractors: [
      {
        en: "EXISTS bypasses transaction isolation snapshots completely allowing dirty memory index lookups",
        ar: "يتجاوز EXISTS عزل المعاملات كلياً مما يسمح بقراءات فهرسة سريعة غير معزولة في الذاكرة"
      },
      {
        en: "IN clauses always convert integer primary keys to text strings breaking B-Tree range alignment",
        ar: "تحوّل عبارة IN المفاتيح الرقمية دائماً إلى نصوص مما يعطل فهارس شجرة B-Tree"
      },
      {
        en: "SELECT 1 evaluates strictly on client drivers without executing nested loop plans on disk",
        ar: "تعمل SELECT 1 داخل برنامج العميل مباشرةً دون تنفيذ أي خطط ربط متداخلة على القرص"
      }
    ],
    explanation: {
      en: "As a semi-join, EXISTS stops probing logs for user `u` upon seeing just 1 match and avoids `NOT IN + NULL` empty traps.",
      ar: "يتوقف EXISTS عند إيجاد سجل واحد مطابق فقط ويسلم تماماً من فخ القيم الفارغة الذي يعطل `NOT IN`."
    }
  },
  {
    id: "V2-D10C-038",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "Databases",
    topic: "Subqueries & CTEs",
    subtopic: "Lateral Join Power",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Unlike a standard derived table subquery `(SELECT ... FROM orders)`, what unique ability does PostgreSQL's `CROSS JOIN LATERAL` provide?",
      ar: "بخلاف الاستعلام الفرعي المعتاد، ما الميزة الفريدة التي يقدمها `CROSS JOIN LATERAL` في PostgreSQL؟"
    },
    correct: {
      en: "Right subquery references columns from preceding left FROM tables per row",
      ar: "يسمح للاستعلام الفرعي الأيمن بالرجوع لأعمدة الصف الحالي من الجدول الأيسر"
    },
    distractors: [
      {
        en: "It executes nested subqueries in background worker threads bypassing PostgreSQL connection limits",
        ar: "ينفذ الاستعلامات المتداخلة في خيوط خلفية تتجاوز حد اتصالات قاعدة البيانات المتزامنة"
      },
      {
        en: "It automatically writes materialized temporary indexes onto SSD storage for future SELECTs",
        ar: "يكتب فهارس مؤقتة مادية تلقائياً على قرص التخزين لتسريع جميع الاستعلامات المستقبلية"
      },
      {
        en: "It permits SELECT aliases defined in final projection lists to overwrite JOIN predicates",
        ar: "يتيح للأسماء المستعارة في جملة SELECT النهائية تعديل شروط الربط الأسبق منها"
      }
    ],
    explanation: {
      en: "LATERAL runs like a SQL 'for-each row' loop, ideal for fetching top-N latest items per user (`LIMIT 3` per row).",
      ar: "يعمل LATERAL كحلقة على كل صف يساري، وهو مثالي لجلب أحدث 3 طلبات مثلاً لكل مستخدم على حدة."
    }
  },

  // 22. sess-jns-windows-setops (need 2)
  {
    id: "V2-D10C-039",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "Databases",
    topic: "Window Functions",
    subtopic: "Rows Retained vs GROUP BY",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does `SUM(amount) OVER (PARTITION BY dept)` behave differently from `SELECT dept, SUM(amount) ... GROUP BY dept`?",
      ar: "كيف يختلف سلوك `SUM(amount) OVER (PARTITION BY dept)` عن `GROUP BY dept` التقليدي؟"
    },
    correct: {
      en: "Window keeps every detail row while attaching partition aggregate side-by-side",
      ar: "تحافظ دالة النافذة على كل صف تفصيلي وتضيف المجموع بجانبه"
    },
    distractors: [
      {
        en: "Window functions omit any NULL partition keys strictly before computing departmental sums",
        ar: "تحذف دوال النوافذ أي قيم فارغة في مفتاح التقسيم قبل بدء حساب المجاميع"
      },
      {
        en: "Window functions require creating a physical temporary staging view beforehand in DDL",
        ar: "تتطلب دوال النوافذ إنشاء عرض مؤقت مادي مسبق في بنية القاعدة قبل التشغيل"
      },
      {
        en: "GROUP BY runs strictly after LIMIT filtering whereas OVER windows compute totals on raw files",
        ar: "تعمل GROUP BY بعد قص LIMIT بينما تحسب النوافذ المجاميع على الملفات الخام قبل الفرز"
      }
    ],
    explanation: {
      en: "GROUP BY collapses rows into one row per group; Window Functions leave individual rows intact with aggregate columns added.",
      ar: "GROUP BY يدمج الصفوف في صف لكل مجموعة، بينما دوال النافذة تبقي تفاصيل كل صف وتضيف ناتج النافذة."
    }
  },
  {
    id: "V2-D10C-040",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "Databases",
    topic: "Window Functions",
    subtopic: "Filtering Window Ranks",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "Why must a top-3-per-category query wrap `ROW_NUMBER() OVER (...) AS rn` inside a CTE before filtering `WHERE rn <= 3`?",
      ar: "لماذا نضع `ROW_NUMBER() OVER (...) AS rn` داخل CTE أو استعلام فرعي قبل تطبيق شرط `WHERE rn <= 3`؟"
    },
    correct: {
      en: "Window functions execute AFTER WHERE during SELECT evaluation",
      ar: "تُنفّذ دوال النافذة منطقياً بعد WHERE في مرحلة SELECT"
    },
    distractors: [
      {
        en: "ROW_NUMBER generates non-deterministic 64-bit UUID integers incompatible with numeric comparisons",
        ar: "تُنتج ROW_NUMBER معرفات سداسية عشر غير متوافقة مباشرة مع مقارنات الأرقام في الشروط"
      },
      {
        en: "Putting OVER inside WHERE automatically turns LEFT JOIN clauses into Cartesian products",
        ar: "وضع تعبير OVER داخل WHERE يحوّل الربط اليساري تلقائياً إلى جداء ديكارتي كامل"
      },
      {
        en: "CTEs serialize result partitions onto disk so window ranking survives power outages cleanly",
        ar: "تخزّن CTEs أقسام النتائج على القرص لحماية الترتيب من انقطاعات التشغيل"
      }
    ],
    explanation: {
      en: "Logical order computes FROM -> WHERE -> GROUP BY -> HAVING -> WINDOW/SELECT -> ORDER BY, so WHERE cannot see window results.",
      ar: "تأتي دوال النافذة بعد WHERE والفرز التجميعي، لذا يلزم تغليفها في CTE ثم التصفية."
    }
  },

  // 23. sess-nrm-anomalies-fds (need 2)
  {
    id: "V2-D10C-041",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Normalization & FDs",
    subtopic: "Insertion & Update Anomalies",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In a combined flat table `StudentCourse(student_id, student_name, course_id, course_title)`, what exemplifies an **Insertion Anomaly**?",
      ar: "في جدول مسطح `StudentCourse(student_id, student_name, course_id, course_title)`، ما مثال شذوذ الإدراج (Insertion Anomaly)؟"
    },
    correct: {
      en: "Cannot register a brand-new course until at least one student enrolls",
      ar: "استحالة تسجيل مساق جديد ما لم يُسجَّل فيه طالب واحد على الأقل"
    },
    distractors: [
      {
        en: "Updating one student's surname requires scanning three separate foreign key lookup indexes",
        ar: "تعديل لقب طالب واحد يستلزم مسح ثلاثة فهارس بحث للمفاتيح الأجنبية المنفصلة"
      },
      {
        en: "Two concurrent tutors adding students deadlock inside the write-ahead recovery buffer immediately",
        ar: "حدوث اختناق فوري بين أستاذين يضيفان طلاباً في ذاكرة سجل الكتابة المسبقة"
      },
      {
        en: "Dropping an index shrinks table row counts unintentionally during daily vacuum passes",
        ar: "حذف فهرس يقلّص عدد صفوف الجدول دون قصد أثناء الصيانة الدورية للقاعدة"
      }
    ],
    explanation: {
      en: "Because `course_id` depends on a composite PK with `student_id`, storing independent entities together blocks inserting unattached records.",
      ar: "ارتباط وجود المساق بوجود طالب مسجل يمنع إضافة مساقات شاغرة حتى نفصل جدول المساقات."
    }
  },
  {
    id: "V2-D10C-042",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Normalization & FDs",
    subtopic: "Attribute Closure",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In relation `R(A, B, C, D)` with FDs `A -> B` and `B -> C`, what is the attribute closure `A+` used to find Candidate Keys?",
      ar: "في العلاقة `R(A, B, C, D)` بالاعتماديتين `A -> B` و `B -> C`، ما إغلاق الصفة `A+` لتحديد المفاتيح المرشحة؟"
    },
    correct: {
      en: "{A, B, C} (missing D, so A alone is not a superkey)",
      ar: "{A, B, C} (تفتقد D، لذا A وحده ليس مفتاحاً فائقاً)"
    },
    distractors: [
      {
        en: "{A, B} only because Armstrong's Transitivity Axiom forbids chaining beyond two attribute hops",
        ar: "{A, B} فقط لأن بديهية التعدي تمنع سلسلة الاعتماديات عبر أكثر من خطوتين"
      },
      {
        en: "{A, B, C, D} automatically assuming unreferenced attribute D derives symmetrically from A",
        ar: "{A, B, C, D} بافتراض تلقائي أن الصفة D غير المذكورة تُشتق تناظرياً من A"
      },
      {
        en: "{A} because primary functional closure strips dependent attributes leaving determinants only",
        ar: "{A} لأن الإغلاق الوظيفي الأساسي يزيل التوابع ويبقي المحدد فقط"
      }
    ],
    explanation: {
      en: "Start `{A}`, apply `A->B` to get `{A,B}`, then `B->C` to reach `{A,B,C}`; adding D gives candidate key AD.",
      ar: "من `{A}` نصل بالاعتماديتين إلى `{A, B, C}`؛ وبما أن D لم تظهر فلا بد من ضمها لتشكيل المفتاح `AD`."
    }
  },

  // 24. sess-nrm-1nf-2nf-3nf (need 1)
  {
    id: "V2-D10C-043",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-1nf-2nf-3nf",
    domain: "Databases",
    topic: "Normal Forms 1NF-3NF",
    subtopic: "Surrogate vs Composite 2NF",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When every candidate key is a SINGLE atomic attribute (no composite key), why is any valid 1NF table automatically in 2NF?",
      ar: "عندما تكون كل المفاتيح المرشحة مفردة من عمود واحد فقط، لماذا يكون أي جدول 1NF في 2NF تلقائياً؟"
    },
    correct: {
      en: "No proper subset of a single column exists for partial dependency",
      ar: "لا توجد مجموعة جزئية حقيقية لمفتاح من عمود واحد لنشوء اعتمادية جزئية"
    },
    distractors: [
      {
        en: "Single-column keys force PostgreSQL to remove transitive non-key dependencies automatically",
        ar: "تجبر المفاتيح المفردة قاعدة البيانات على إزالة الاعتماديات المتعدية غير الأساسية تلقائياً"
      },
      {
        en: "Second Normal Form strictly governs composite foreign keys referencing multi-tenant tables",
        ar: "يحكم الشكل الطبيعي الثاني المفاتيح الأجنبية المركبة التي تشير إلى جداول متعددة المستأجرين فقط"
      },
      {
        en: "Scalar integer sequences convert comma-separated columns into normalized child tables at compile time",
        ar: "تحوّل المتتاليات الصحيحة الأعمدة المفصولة بفواصل إلى جداول فرعية مطبّعة تلقائياً"
      }
    ],
    explanation: {
      en: "2NF bans non-prime attributes depending on a proper subset of a candidate key, which is impossible when all keys have size 1.",
      ar: "الاعتمادية الجزئية تتطلب مفتاحاً مركباً من أكثر من عمود؛ فمع عمود واحد تتحقق 2NF تلقائياً وتبقى مراقبة 3NF."
    }
  },

  // 25. sess-nrm-bcnf-denorm (need 1)
  {
    id: "V2-D10C-044",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-bcnf-denorm",
    domain: "Databases",
    topic: "BCNF & Denormalization",
    subtopic: "Read-Heavy Counter Caching",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "When maintaining a denormalized summary column like `user.completed_units_count`, what engineering discipline keeps it trustworthy?",
      ar: "عند تخزين عمود ملخص مكرر مثل `completed_units_count` للتسريع، كيف تحافظ على صحته ومنع انحرافه عن الواقع؟"
    },
    correct: {
      en: "Update atomically inside the source transaction plus periodic reconcile",
      ar: "تحديثه ذرياً داخل نفس معاملة التغيير مع فحص مطابقة دوري"
    },
    distractors: [
      {
        en: "Compute counters purely in browser JavaScript localStorage and trust PATCH counts blindly",
        ar: "حساب العداد في تخزين المتصفح المحلي والاعتماد على رقم التعديل المرسل من الواجهة كلياً"
      },
      {
        en: "Disable foreign key constraints completely across child progress rows for lower write locks",
        ar: "إلغاء قيود المفاتيح الأجنبية تماماً على سجلات التقدم لتخفيف أقفال الكتابة"
      },
      {
        en: "Move all transactional writes to READ UNCOMMITTED isolation so counter locks disappear",
        ar: "نقل كافة كتابات المعاملات إلى مستوى العزل READ UNCOMMITTED لإلغاء أقفال العدادات"
      }
    ],
    explanation: {
      en: "Updating the cached count in the same DB transaction prevents drift on rollbacks, backed by reconciliation checks.",
      ar: "تحديث العداد في المعاملة نفسها مع وجود آلية تصحيح دورية يحمي البيانات من التضارب."
    }
  },

  // 26. sess-idx-btree-pages (need 2)
  {
    id: "V2-D10C-045",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-btree-pages",
    domain: "Databases",
    topic: "B+Tree Indexes",
    subtopic: "High Fanout Low Depth",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does a 100-million-row PostgreSQL B+Tree index typically have height ONLY 3 to 4 levels?",
      ar: "لماذا يبلغ ارتفاع شجرة فهرس B+Tree لجدول يحوي 100 مليون صف 3 إلى 4 مستويات فقط في العادة؟"
    },
    correct: {
      en: "Each 8 KB page holds hundreds of keys (high fanout ~300-500)",
      ar: "تستوعب كل صفحة 8 KB مئات المفاتيح بتفرع عالٍ جداً (~400)"
    },
    distractors: [
      {
        en: "PostgreSQL merges all leaf keys into one contiguous OS file sorted linearly by UUID",
        ar: "تدمج PostgreSQL كافة مفاتيح الأوراق في ملف وحيد مرتب خطياً حسب المعرف الفريد"
      },
      {
        en: "Database B+Trees discard duplicate keys automatically keeping only distinct bucket averages",
        ar: "تحذف أشجار B+Tree المفاتيح المكررة تلقائياً مكتفيةً بمتوسط قيم كل حاوية فرعية"
      },
      {
        en: "Only primary integers are stored while string keys stay cached exclusively inside RAM heaps",
        ar: "تُخزَّن الأعداد الصحيحة فقط في الشجرة بينما تبقى المفاتيح النصية في الذاكرة الحرة حصراً"
      }
    ],
    explanation: {
      en: "With ~400 fanout per 8 KB page, 400^3 = 64M and 400^4 = 25.6B keys, needing just 3-4 page reads!",
      ar: "التفرع العالي يرفع القدرة الاستيعابية أسياً (`400^4` يفوق 25 مليار صف) فيبقى الوصول بـ 3-4 قفزات."
    }
  },
  {
    id: "V2-D10C-046",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-btree-pages",
    domain: "Databases",
    topic: "B+Tree Indexes",
    subtopic: "Random UUID Page Splits",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Inserting random `UUIDv4` primary keys into a large B+Tree index (clustered PK) hurts write throughput more than sequential keys. Why?",
      ar: "إدراج مفاتيح `UUIDv4` عشوائية كمفتاح أساسي متزايد في فهرس ضخم يبطئ الكتابة مقارنة بالمفاتيح المتسلسلة، لماذا؟"
    },
    correct: {
      en: "Random scatter hits cold leaf pages causing cache misses and splits",
      ar: "التشتت العشوائي يضرب صفحات متفرقة ويسبب إخفاقات كاش وانقسام صفحات"
    },
    distractors: [
      {
        en: "Random UUID hex strings cannot leverage PostgreSQL WAL crash recovery checksums",
        ar: "لا تستطيع السلاسل السداسية العشرية العشوائية الاستفادة من تدقيق سجل WAL للتعافي"
      },
      {
        en: "128-bit UUIDs trigger immediate table-level exclusive locks on every third INSERT statement",
        ar: "تفرض معرفات 128 بت أقفالاً حصرية على كامل الجدول عند كل ثالث جملة إدراج"
      },
      {
        en: "Sequential BIGINT keys bypass ACID durability checks whereas random strings force fsync",
        ar: "تتخطى الأعداد المتسلسلة فحوص المتانة بينما تجبر النصوص العشوائية القرص على المزامنة"
      }
    ],
    explanation: {
      en: "Time-ordered keys (`UUIDv7`, ULID, BIGSERIAL) append warmly at the rightmost leaf, whereas random UUIDv4 fragments random 50%-full pages.",
      ar: "المفاتيح المرتبة زمنياً مثل UUIDv7 تُدرَج عند آخر صفحة ساخنة فتتفادى تشتت القرص والكاش."
    }
  },

  // 27. sess-idx-composite-sargable (need 1)
  {
    id: "V2-D10C-047",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-composite-sargable",
    domain: "Databases",
    topic: "Composite Indexes",
    subtopic: "Equality Before Range Ordering",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "You frequently query `WHERE tenant_id = ? AND created_at >= ?`. Which composite B+Tree column order is faster and why?",
      ar: "تكرر استعلام `WHERE tenant_id = ? AND created_at >= ?`. أي ترتيب لأعمدة الفهرس المركب أسرع ولماذا؟"
    },
    correct: {
      en: "`(tenant_id, created_at)` (equality column first, range second)",
      ar: "`(tenant_id, created_at)` بوضع شرط المساواة أولاً ثم النطاق"
    },
    distractors: [
      {
        en: "`(created_at, tenant_id)` because date columns compress smaller inside internal root nodes",
        ar: "`(created_at, tenant_id)` لأن أعمدة التاريخ تنضغط بحجم أصغر في العقد الداخلية"
      },
      {
        en: "Column order has zero effect on B+Tree leaf scanning once both columns exist together",
        ar: "لا يؤثر ترتيب الأعمدة نهائياً على مسح الأوراق ما دام العمودان موجودين في الفهرس نفسه"
      },
      {
        en: "Create two separate single-column indexes because Postgres cannot scan two columns per index",
        ar: "إنشاء فهرسين منفصلين لأن قواعد البيانات لا تمسح عمودين معاً داخل الفهرس الواحد"
      }
    ],
    explanation: {
      en: "Equality pins one narrow `tenant_id` slice where `created_at` sits strictly contiguous for fast range traversal; reversing `(created_at, tenant_id)` breaks range filtering.",
      ar: "المساواة تثبت شريحة المستأجر لتكون التواريخ متتالية تماماً داخلها؛ أما العكس فيشتت النطاق."
    }
  },

  // 28. sess-idx-explain-tradeoffs (need 2)
  {
    id: "V2-D10C-048",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "Databases",
    topic: "Query Plans & Optimization",
    subtopic: "Covering Indexes (INCLUDE)",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does `CREATE INDEX ix_users_email_inc ON users(email) INCLUDE (display_name)` speed up `SELECT display_name WHERE email = ?`?",
      ar: "كيف يسرّع الفهرس التغطوي `CREATE INDEX ... ON users(email) INCLUDE (display_name)` الاستعلام عند قراءة الاسم بالإيميل؟"
    },
    correct: {
      en: "Enables Index-Only Scan without fetching main heap table pages",
      ar: "يمكّن فحص الفهرس فقط Index-Only Scan دون الذهاب لصفحات الجدول"
    },
    distractors: [
      {
        en: "Deletes `display_name` from the main heap table permanently shrinking storage footprints by half",
        ar: "يحذف عمود الاسم من الجدول الأصلي نهائياً ليقلص مساحة التخزين إلى النصف"
      },
      {
        en: "Compiles equality comparisons inside SQL strings into SIMD vectorized hash table jumps",
        ar: "يترجم مقارنات التساوي النصية إلى قفزات جداول تجزئة متجهة داخل الذاكرة"
      },
      {
        en: "Forces PostgreSQL to lock rows eagerly eliminating MVCC visibility map checks completely",
        ar: "يُلزم قاعدة البيانات بقفل الصفوف مسبقاً متجاوزاً فحوص خريطة الرؤية كلياً"
      }
    ],
    explanation: {
      en: "Including payload columns inside index leaf pages lets PostgreSQL answer queries directly from the index (once visibility bits confirm clean).",
      ar: "تضمين العمود المطلوب في أوراق الفهرس يغني عن القفز الإضافي لجلب الصف من الجدول الأساسي."
    }
  },
  {
    id: "V2-D10C-049",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "Databases",
    topic: "Query Plans & Optimization",
    subtopic: "Low-Cardinality Index Trap",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why does indexing a low-cardinality column like `is_active` (95% TRUE, 5% FALSE) rarely speed up `WHERE is_active = TRUE` unless using a Partial Index for `FALSE`?",
      ar: "لماذا لا يسرّع فهرس عمود قليل التنوع مثل `is_active` (95% TRUE) استعلام `WHERE is_active = TRUE` إلا كفهرس جزئي للقيم النادرة؟"
    },
    correct: {
      en: "Fetching 95% of rows via index jumps costs more than sequential scan",
      ar: "جلب 95% من الصفوف بقفزات عشوائية أبطأ من المسح التتابعي للجدول"
    },
    distractors: [
      {
        en: "Boolean columns require three separate B+Tree nodes per logical byte in Postgres",
        ar: "تتطلب الأعمدة المنطقية ثلاث عقد مستقلة لكل بايت في فهرس B+Tree داخل القاعدة"
      },
      {
        en: "B+Trees fail syntax validation on true/false columns missing explicit CHECK constraints",
        ar: "تفشل أشجار B+Tree عند الإنشاء على الأعمدة المنطقية التي تفتقد قيود CHECK الصريحة"
      },
      {
        en: "Optimizer plans ignore boolean filters until table row count exceeds fifty million records",
        ar: "تتجاهل خطط المحسّن المرشحات المنطقية ما لم يتجاوز عدد صفوف الجدول خمسين مليوناً"
      }
    ],
    explanation: {
      en: "Random index lookups outperform sequential table I/O only when selectivity is sharp (~<10-15% of rows); `WHERE deleted_at IS NULL` partial indexes stay tiny and fast.",
      ar: "الفهرس يفيد الانتقائية العالية؛ أما قراءة غالبية الجدول فالمسح المتتابع فيها أسرع وأقل قفزاً."
    }
  },

  // 29. sess-acd-acid-wal (need 2)
  {
    id: "V2-D10C-050",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-acid-wal",
    domain: "Databases",
    topic: "ACID & WAL",
    subtopic: "Consistency Constraint Enforcer",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What exact guarantee does the **Consistency (`C`)** letter in database ACID transactions represent?",
      ar: "ما الضمان الدقيق الذي يمثله حرف التناسق **Consistency (`C`)** في معاملات قواعد البيانات ACID؟"
    },
    correct: {
      en: "Transactions move data cleanly across valid constraints and triggers",
      ar: "تنقل المعاملة القاعدة من حالة صالحة قيوداً ومنطقاً إلى حالة صالحة"
    },
    distractors: [
      {
        en: "Every geographically distributed replica always observes committed writes within zero milliseconds",
        ar: "تشاهد كافة النسخ الموزعة جغرافياً أي كتابة مؤكدة خلال صفر ملي ثانية دائماً"
      },
      {
        en: "Two concurrent read queries lock tables completely blocking writes inside every SQL session",
        ar: "تقفل استعلامات القراءة المتزامنة كامل الجدول مانعةً أي كتابة من جلسات أخرى"
      },
      {
        en: "Primary keys stay sequential without gaps even after failed insert transactions roll back",
        ar: "تبقى أرقام المفاتيح الأساسية متتالية بلا فجوات حتى عند تراجع معاملات الإدراج الفاشلة"
      }
    ],
    explanation: {
      en: "ACID Consistency ensures schema invariants (CHECK, NOT NULL, UNIQUE, FK) are never violated when transactions commit (distinct from CAP linearizability).",
      ar: "يعني احترام كافة القيود (UNIQUE, FK, CHECK) قبل وبعد كل معاملة، بخلاف مفهوم الاتساق في نظرية CAP."
    }
  },
  {
    id: "V2-D10C-051",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-acid-wal",
    domain: "Databases",
    topic: "ACID & WAL",
    subtopic: "Sequential Append WAL Speed",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why is writing a commit record to the **Write-Ahead Log (WAL)** vastly faster than flushing modified data pages directly upon `COMMIT`?",
      ar: "لماذا تكون كتابة سجل التأكيد في **WAL** أسرع بكثير من تفريغ صفحات البيانات المعدلة المتفرقة فوراً عند `COMMIT`؟"
    },
    correct: {
      en: "WAL appends sequentially to one log vs scattering random 8 KB pages",
      ar: "يسجل WAL تتابعياً في ملف واحد بدلاً من تشتيت صفحات عشوائية"
    },
    distractors: [
      {
        en: "WAL logs reside strictly inside volatile RAM without ever flushing blocks to NVMe drives",
        ar: "تبقى سجلات WAL داخل الذاكرة المتطايرة فقط دون كتابة فعلية على أقراص التخزين"
      },
      {
        en: "Write-Ahead Logs bypass operating system file caching while skipping CRC integrity sums",
        ar: "تتجاوز سجلات WAL كاش نظام التشغيل مع تخطي حساب مجاميع التدقيق CRC تماماً"
      },
      {
        en: "WAL overwrites old B+Tree leaf pointers in-place inside single CPU instruction cycles",
        ar: "تكتب WAL فوق مؤشرات أوراق الشجرة مباشرةً في دورة تعليمة معالج واحدة"
      }
    ],
    explanation: {
      en: "Sequential append + single fsync makes commits blazingly fast while guaranteeing dirty buffer pages can flush lazily later.",
      ar: "الإلحاق المتتابع لملف واحد أسرع بأضعاف من تعديل عشرات الصفحات المتفرقة في ملفات القاعدة وقت التأكيد."
    }
  },

  // 30. sess-acd-isolation-anomalies (need 2)
  {
    id: "V2-D10C-052",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "Databases",
    topic: "Isolation Levels",
    subtopic: "Non-Repeatable vs Phantom",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does a **Phantom Read** differ subtly from a **Non-Repeatable Read** inside an open transaction?",
      ar: "ما الفرق الدقيق بين **القراءة الشبحية (Phantom Read)** و **القراءة غير المتكررة (Non-Repeatable Read)**؟"
    },
    correct: {
      en: "Non-Repeatable modifies one row; Phantom adds/drops rows matching a filter",
      ar: "تعدل غير المتكررة صفاً قُرئ سابقاً؛ بينما تضيف الشبحية صفوفاً جديدة لنطاق الاستعلام"
    },
    distractors: [
      {
        en: "Phantom Reads expose uncommitted dirty writes whereas Non-Repeatable Reads only read snapshots",
        ar: "تكشف القراءة الشبحية كتابات غير مؤكدة بينما تقرأ غير المتكررة لقطات ثابتة دوماً"
      },
      {
        en: "Non-Repeatable Reads occur exclusively on DELETE statements inside Serializable transactions",
        ar: "تقع القراءة غير المتكررة حصراً في أوامر الحذف داخل مستوى العزل Serializable"
      },
      {
        en: "Phantom Reads disappear completely in PostgreSQL READ COMMITTED isolation automatically",
        ar: "تختفي القراءة الشبحية تلقائياً في مستوى العزل الافتراضي READ COMMITTED في PostgreSQL"
      }
    ],
    explanation: {
      en: "Non-repeatable read re-reads the same existing row with different values; Phantom sees brand-new inserted rows appear inside the same range predicate.",
      ar: "غير المتكررة ترى تغير قيمة صف معين؛ الشبحية ترى ظهور أو اختفاء صفوف جديدة تطابق شرط البحث نفسه."
    }
  },
  {
    id: "V2-D10C-053",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "Databases",
    topic: "Isolation Levels",
    subtopic: "Serialization Failure Retry",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "When adopting `SERIALIZABLE` isolation in PostgreSQL (`SSI`), what MUST backend application code implement around transaction commits?",
      ar: "عند استخدام مستوى العزل `SERIALIZABLE` في PostgreSQL، ما الذي يجب أن يطبقه كود الخادم حول المعاملة؟"
    },
    correct: {
      en: "Idempotent retry loop catching SQLSTATE 40001 serialization failures",
      ar: "حلقة إعادة محاولة آمنة تلتقط خطأ تعارض التسلسل 40001"
    },
    distractors: [
      {
        en: "Global single-threaded mutex around the entire API web cluster disabling connection pooling",
        ar: "قفل خيوط وحيد شامل حول خوادم الويب يعطل تجمع الاتصالات كلياً"
      },
      {
        en: "Automatic silent fallback down to READ UNCOMMITTED whenever two transactions read the same page",
        ar: "الهبوط التلقائي الصامت لمستوى READ UNCOMMITTED كلما قرأت معاملتان الصفحة نفسها"
      },
      {
        en: "Closing connection sockets permanently whenever row locks delay a commit beyond ten milliseconds",
        ar: "إغلاق مقبس الاتصال نهائياً كلما أخرت أقفال الصفوف التأكيد لأكثر من عشر ملي ثوانٍ"
      }
    ],
    explanation: {
      en: "Serializable Snapshot Isolation detects rw-antidependency cycles optimistically and aborts one tx with `40001`, expecting safe app retry.",
      ar: "يُلغي المحرك إحدى المعاملات المتعارضة برمز `40001` ليُعيد التطبيق تشغيلها بأمان على أحدث لقطة."
    }
  },

  // 31. sess-acd-mvcc-locking (need 1)
  {
    id: "V2-D10C-054",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-mvcc-locking",
    domain: "Databases",
    topic: "MVCC & Locking",
    subtopic: "SELECT FOR UPDATE Lost Update",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Under PostgreSQL `READ COMMITTED`, how does `SELECT balance FROM wallets WHERE id = 5 FOR UPDATE` prevent Lost Updates on concurrent debits?",
      ar: "تحت مستوى `READ COMMITTED`، كيف يمنع استعلام `SELECT ... FOR UPDATE` ضياع التحديثات المتزامنة على المحفظة؟"
    },
    correct: {
      en: "Takes a row write lock blocking peer updaters until COMMIT/ROLLBACK",
      ar: "يأخذ قفل كتابة على الصف فيحجب المعاملات المنافسة حتى ينتهي بالـ COMMIT"
    },
    distractors: [
      {
        en: "Freezes all reads across every table row cluster-wide forcing MVCC readers onto stale snapshots",
        ar: "يجمد جميع القراءات في كامل الجداول مع إجبار القراء على استخدام لقطات متأخرة"
      },
      {
        en: "Auto-increments row version timestamps without stalling competing transactions inside wait queues",
        ar: "يرفع أرقام نسخ الصفوف تلقائياً دون إيقاف أي معاملة منافسة في طوابير الانتظار"
      },
      {
        en: "Rewrites the query internally to `SERIALIZABLE` skipping row-level exclusive lock acquisition",
        ar: "يعيد صياغة الاستعلام داخلياً إلى SERIALIZABLE متخطياً أخذ أقفال الصفوف الحصرية"
      }
    ],
    explanation: {
      en: "Pessimistic row locking (`FOR UPDATE`) forces the second transaction to wait cleanly and read the updated post-commit balance.",
      ar: "يمنع `FOR UPDATE` أي معاملة أخرى من تعديل الصف أو قفله حتى تنتهي المعاملة الحالية فتقرأ الثانية الرصيد الصحيح."
    }
  },

  // 32. sess-os-proc-pcb (need 2)
  {
    id: "V2-D10C-055",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-pcb",
    domain: "Operating Systems",
    topic: "Process Control Block",
    subtopic: "PCB Contents",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When an OS pauses a running process midway to let another run, which per-process kernel struct preserves CPU registers, PC, and page table pointer?",
      ar: "عندما يوقف نظام التشغيل عملية مؤقتاً لتشغيل غيرها، أي بنية نواة تحفظ السجلات وعداد البرنامج ومؤشر جدول الصفحات؟"
    },
    correct: {
      en: "Process Control Block (PCB)",
      ar: "كتلة التحكم في العملية (Process Control Block - PCB)"
    },
    distractors: [
      {
        en: "Translation Lookaside Buffer (TLB) associative cache mapping directory inside user RAM",
        ar: "ذاكرة الترجمة السريعة TLB الترابطية الموجودة داخل مساحة ذاكرة المستخدم"
      },
      {
        en: "POSIX Environment Variable Export Block kept inside process user stack frame headers",
        ar: "كتلة تصدير متغيرات البيئة المحفوظة في ترويسات مكدس المستخدم"
      },
      {
        en: "Master File Allocation Bitmap located on sector zero of every mounted swap partition",
        ar: "خريطة بتات تخصيص الملفات الرئيسية الموضوعة في القطاع صفر من قسم التبديل"
      }
    ],
    explanation: {
      en: "The kernel's PCB (`task_struct` on Linux) saves PID, execution state, CPU register state, memory maps, and open file tables.",
      ar: "تحفظ PCB كل حالة العملية اللازمة لاستئنافها لاحقاً من النقطة ذاتها دون فقدان بيانات."
    }
  },
  {
    id: "V2-D10C-056",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-pcb",
    domain: "Operating Systems",
    topic: "Process States",
    subtopic: "Ready vs Blocked Transition",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Can a process inside the `Waiting / Blocked` queue (awaiting SSD read I/O completion) transition straight to `Running` the moment I/O finishes?",
      ar: "هل تنتقل العملية المنتظرة في حالة `Waiting / Blocked` فور انتهاء قراءة القرص مباشرةً إلى حالة `Running`؟"
    },
    correct: {
      en: "No - it moves to `Ready` queue until CPU scheduler dispatches it",
      ar: "لا؛ تنتقل إلى طابور `Ready` أولاً حتى يختارها المجدول للتنفيذ"
    },
    distractors: [
      {
        en: "Yes, disk DMA interrupts seize the CPU core directly skipping scheduler priority queues",
        ar: "نعم، تستحوذ مقاطعات DMA الخاصة بالقرص على نواة المعالج متخطيةً طوابير الأولوية"
      },
      {
        en: "Yes, any process finishing disk reads stays in Running state continuously inside kernel traps",
        ar: "نعم، تظل العملية التي أنهت القراءة في حالة تنفيذ متواصلة داخل مصائد النواة"
      },
      {
        en: "No - the process must return to `New` state and re-fork virtual memory frames beforehand",
        ar: "لا؛ يجب أن تعود العملية إلى حالة New وتعيد حجز إطارات الذاكرة الافتراضية أولاً"
      }
    ],
    explanation: {
      en: "Another process currently owns the CPU core, so an unblocked process rejoins the `Ready` queue awaiting dispatch.",
      ar: "بما أن المعالج غالباً مشغول بعملية أخرى، تدخل العملية طابور الجاهزية Ready لتأخذ دورها."
    }
  },

  // 33. sess-os-proc-context-fork (need 2)
  {
    id: "V2-D10C-057",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Process Creation",
    subtopic: "Orphan Adoption by Init",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "If a Unix parent process crashes or terminates BEFORE its running child finishes, what happens to the child process (an Orphan)?",
      ar: "إذا انتهى أو انهار الأب في نظام Unix قبل انتهاء الابن النشط (عملية يتيمة Orphan)، ماذا يحدث للابن؟"
    },
    correct: {
      en: "Init / PID 1 (or subreaper) adopts and reaps it upon exit",
      ar: "تتبناه عملية النظام الأولى (`PID 1 / init`) وتجمع حالته عند الانتهاء"
    },
    distractors: [
      {
        en: "Kernel sends SIGKILL immediately to every descendant process terminating them on parent exit",
        ar: "ترسل النواة إشارة SIGKILL فوراً لجميع الأبناء لإنهائهم قسراً لحظة خروج الأب"
      },
      {
        en: "The child immediately locks permanently as an unreapable Zombie consuming full heap RAM",
        ar: "يتحول الابن فوراً إلى Zombie دائم لا يمكن تحريره مع استهلاك كامل الذاكرة الحرة"
      },
      {
        en: "Virtual memory hardware triggers a segmentation fault inside child text segments cleanly",
        ar: "يُطلق عتاد الذاكرة الافتراضية خطأ تجزئة فوري داخل مقطع الشيفرة للعملية الابن"
      }
    ],
    explanation: {
      en: "Unlike a Zombie (dead child whose living parent skipped `wait()`), an Orphan keeps running and gets reparented to PID 1.",
      ar: "اليتيم يواصل عمله طبيعياً وتتولى `PID 1` مسؤولية استلام حالة خروجه مستقبلاً."
    }
  },
  {
    id: "V2-D10C-058",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Process Creation",
    subtopic: "Waitpid Reaping Zombies",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "What resource still remains allocated for a terminated **Zombie (`Z`)** process until its parent calls `wait()` / `waitpid()`?",
      ar: "ما المورد الذي يظل محجوزاً في النواة لعملية منتهية في حالة **Zombie (`Z`)** حتى يستدعي الأب `wait()`؟"
    },
    correct: {
      en: "Its PID slot and kernel exit-status entry in the process table",
      ar: "معرّفها PID وسجل حالة الخروج في جدول العمليات"
    },
    distractors: [
      {
        en: "All multi-gigabyte physical heap pages and dynamic malloc allocations remain pinned forever",
        ar: "كافة صفحات الذاكرة الحرة ذات الجيجابايتات وتخصيصات malloc تبقى محجوزة للأبد"
      },
      {
        en: "Open network sockets stay bound actively holding external ports against new server listeners",
        ar: "تظل مقابس الشبكة المفتوحة مرتبطة بالمنافذ تمنع أي مستمع خادم جديد من العمل"
      },
      {
        en: "Its CPU scheduling quantum continues executing idle spin loops inside Ring 3 frames",
        ar: "يستمر نصيب جدولتها الزمني بتشغيل حلقات انتظار فارغة داخل مستوى المستخدم"
      }
    ],
    explanation: {
      en: "Exit closes FDs and frees RAM, leaving only the small PCB exit record so the parent can read exit code; too many Zombies exhaust PIDs.",
      ar: "تُحرر الذاكرة والملفات عند الموت، ولا يبقى سوى سجل صغير يحمل رمز الخروج وPID في جدول العمليات."
    }
  },

  // 34. sess-os-proc-threads-models (need 2)
  {
    id: "V2-D10C-059",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "Operating Systems",
    topic: "Threads & Concurrency",
    subtopic: "Shared vs Private Memory",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Which memory regions do multiple threads inside the SAME Process share automatically?",
      ar: "أي مناطق الذاكرة تتشاركها الخيوط المتعددة داخل العملية الواحدة تلقائياً؟"
    },
    correct: {
      en: "Code segment, static globals, heap allocations, and open FDs",
      ar: "مقطع الشيفرة والمتغيرات العامة والذاكرة الحرة Heap وواصفات الملفات"
    },
    distractors: [
      {
        en: "Private call stacks, CPU instruction pointers, and per-thread stack local variables",
        ar: "مكدسات النداء الخاصة ومؤشرات التعليمات والمتغيرات المحلية لكل خيط"
      },
      {
        en: "Dedicated MMU page tables mapping separate isolated virtual address spaces per thread",
        ar: "جداول صفحات MMU منفصلة تمنح كل خيط فضاء عناوين افتراضي معزول تماماً"
      },
      {
        en: "Independent CPU core execution registers backed continuously into separate user heaps",
        ar: "سجلات تنفيذ نوى المعالج المستقلة المنسوخة باستمرار داخل كومات مستخدم منفصلة"
      }
    ],
    explanation: {
      en: "Threads share the process address space (Code/Data/Heap) and FDs while maintaining private stacks + register sets.",
      ar: "تتشارك الخيوط الكود والـ Heap والملفات المفتوحة، بينما يملك كل خيط مكدساً وسجلات خاصة به."
    }
  },
  {
    id: "V2-D10C-060",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "Operating Systems",
    topic: "Threads & Concurrency",
    subtopic: "Fork With Multiple Threads",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "In POSIX systems (`Linux`), what dangerous concurrency deadlock strikes if one thread inside a multi-threaded process calls `fork()`?",
      ar: "في أنظمة POSIX/Linux، ما الخطر الذي يحدث إذا استدعى خيط واحد من عملية متعددة الخيوط دالة `fork()`؟"
    },
    correct: {
      en: "Only the calling thread is cloned; mutexes held by vanished siblings stay locked",
      ar: "يُستنسخ الخيط المنادي فقط فتبقى الأقفال الممسوكة من خيوط مختفية مقفلة للأبد"
    },
    distractors: [
      {
        en: "The kernel pauses every thread across the host clearing shared heap pages unconditionally",
        ar: "تُجمّد النواة كافة الخيوط على النظام وتفرغ صفحات الـ Heap المشتركة بلا استثناء"
      },
      {
        en: "Fork automatically upgrades user-level thread pools into separate OS virtualization guests",
        ar: "ترقّي `fork` تجمعات الخيوط تلقائياً إلى آلات افتراضية مستقلة في نظام التشغيل"
      },
      {
        en: "Child processes lose all open socket file descriptors even prior to invoking execve",
        ar: "تفقد العملية الابن كل واصفات مقابس الشبكة المفتوحة قبل استدعاء `execve` مباشرة"
      }
    ],
    explanation: {
      en: "In the forked child, sibling threads vanish instantly, so calling non-async-signal-safe functions (`malloc`, locks) before `exec()` risks permanent deadlock.",
      ar: "في الابن يظهر خيط واحد فقط؛ وأي قفل كان ممسوكاً من خيط آخر لحظة النسخ لن يتحرر أبداً."
    }
  },

  // 35. sess-os-sched-fundamentals (need 2)
  {
    id: "V2-D10C-061",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "Scheduling Fundamentals",
    subtopic: "Preemptive Kernel Races",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why must a preemptive OS kernel disable preemption or lock shared ready-queue tables during scheduler updates?",
      ar: "لماذا يجب أن تعطل النواة الاستباقية المقاطعات أو تقفل جداول الطوابير أثناء تحديث هياكل المجدول؟"
    },
    correct: {
      en: "Timer interrupts mid-edit can corrupt kernel pointers via race condition",
      ar: "حدوث مقاطعة وسط التعديل يفسد مؤشرات النواة بسبب حالة سباق"
    },
    distractors: [
      {
        en: "User-space application threads frequently touch Ready Queue structs directly without traps",
        ar: "تصل خيوط التطبيقات في وضع المستخدم إلى بنية الطوابير مباشرة دون نداء نظام"
      },
      {
        en: "CPU instruction pipelines halt cleanly until every RAM page flushes to swap storage",
        ar: "تتوقف خطوط أنابيب المعالج كلياً حتى تُفرَّغ كل صفحات الذاكرة لقرص التبديل"
      },
      {
        en: "Cooperative scheduling disables hardware MMU protection bits across interrupt service handlers",
        ar: "تعطل الجدولة التعاونية بتات حماية وحدة الذاكرة أثناء تنفيذ معالجات المقاطعة"
      }
    ],
    explanation: {
      en: "If a thread is preempted halfway through mutating a kernel linked list, another handler sees half-written pointers.",
      ar: "استباق خيط أثناء تعديله لبنية بيانات داخل النواة يكشف مؤشرات ناقصة لخيوط أخرى."
    }
  },
  {
    id: "V2-D10C-062",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "Scheduling Fundamentals",
    subtopic: "Idle Thread Purpose",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What does a modern OS Dispatcher schedule on a CPU core when all user and system threads are currently Blocked waiting for I/O?",
      ar: "ماذا يُنفّذ الموزع (Dispatcher) على نواة المعالج عندما تكون جميع العمليات والخيوط منتظرة للإدخال/الإخراج؟"
    },
    correct: {
      en: "A low-power Idle thread executing HLT / WFI sleep states",
      ar: "خيط الخمول الموفر للطاقة بتنفيذ تعليمات إيقاف مؤقت HLT / WFI"
    },
    distractors: [
      {
        en: "An empty spinloop incrementing diagnostic register counters at full boost clock voltage",
        ar: "حلقة انتظار نشطة تزيد عدادات التشخيص بأقصى جهد وتردد متاح للمعالج"
      },
      {
        en: "Deallocates the core completely from ACPI power rails until user threads call fork",
        ar: "يفصل النواة كلياً عن منظومة الطاقة حتى يستدعي أي برنامج دالة إنشاء عملية"
      },
      {
        en: "Re-executes the most recently terminated batch process purely to keep pipeline stages full",
        ar: "يعيد تشغيل آخر عملية منتهية فقط للحفاظ على امتلاء مراحل خط الأنابيب"
      }
    ],
    explanation: {
      en: "The per-core Idle task executes `HLT` (x86) or `WFI` (ARM), halting core clock until the next hardware IRQ wakes it.",
      ar: "يضع خيط الخمول النواة في سكون موفر للطاقة حتى توقظها أول مقاطعة عتاد جاهزة."
    }
  },

  // 36. sess-os-sched-criteria (need 2)
  {
    id: "V2-D10C-063",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "Scheduling Criteria",
    subtopic: "Turnaround vs Waiting Math",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Which exact identity always relates Turnaround Time (`TAT`), CPU Burst Time (`B`), and Waiting Time (`W`) for a purely CPU-bound job?",
      ar: "أي معادلة تربط دائماً زمن الدورة (`TAT`) وزمن المعالج (`B`) وزمن الانتظار (`W`) لعملية معالجة بحتة؟"
    },
    correct: {
      en: "Turnaround Time = Waiting Time + CPU Burst Time",
      ar: "زمن الدورة TAT = زمن الانتظار W + زمن المعالج B"
    },
    distractors: [
      {
        en: "Waiting Time = Completion Time + Arrival Time across every priority scheduler",
        ar: "زمن الانتظار = زمن الانتهاء + زمن الوصول في كل مجدولات الأولوية"
      },
      {
        en: "Turnaround Time = Response Time multiplied cleanly by context switch dispatch latency",
        ar: "زمن الدورة = زمن الاستجابة مضروباً بوضوح في زمن تبديل السياق للموزع"
      },
      {
        en: "Burst Time equals Turnaround Time minus Throughput squared over ready processes",
        ar: "زمن التنفيذ يساوي زمن الدورة مطروحاً منه مربع الإنتاجية على عدد العمليات"
      }
    ],
    explanation: {
      en: "Since TAT = Completion - Arrival encompasses time running (`B`) plus time waiting in Ready queue (`W`), `W = TAT - B`.",
      ar: "المدة من الوصول حتى الاكتمال تنقسم لوقت التنفيذ الفعلي ووقت الجلوس في طابور الانتظار."
    }
  },
  {
    id: "V2-D10C-064",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "Scheduling Criteria",
    subtopic: "Response Time Definition",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How is **Response Time** calculated separately from Turnaround Time in an interactive system?",
      ar: "كيف يُحسب **زمن الاستجابة (Response Time)** بشكل مستقل عن زمن الدورة الكلي في الأنظمة التفاعلية؟"
    },
    correct: {
      en: "First output/CPU start time minus request arrival time",
      ar: "وقت أول استجابة/بدء تشغيل مطروحاً منه وقت الوصول"
    },
    distractors: [
      {
        en: "Final process exit time minus total blocked disk wait intervals across its whole run",
        ar: "وقت خروج العملية النهائي مطروحاً منه مجموع فترات انتظار القرص طوال التشغيل"
      },
      {
        en: "Cumulative ready queue delay summed across every Round Robin quantum slice until exit",
        ar: "إجمالي تأخير طابور الجاهزية مجموعاً عبر كل شرائح Round Robin حتى الانتهاء"
      },
      {
        en: "Kernel dispatcher interrupt setup delay divided cleanly by total active ready processes",
        ar: "تأخير تهيئة مقاطعة الموزع مقسوماً بانتظام على مجموع العمليات الجاهزة النشطة"
      }
    ],
    explanation: {
      en: "Users care how quickly feedback begins (Response Time), even when total processing continues longer in the background.",
      ar: "يقيس زمن الاستجابة سرعة ظهور أول تفاعل مع المستخدم دون انتظار إتمام المهمة كاملة."
    }
  },

  // 37. sess-os-sched-fcfs (need 2)
  {
    id: "V2-D10C-065",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fcfs",
    domain: "Operating Systems",
    topic: "FCFS Scheduling",
    subtopic: "Turnaround Trace Under FCFS",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    question: {
      en: "At `t=0`, jobs `P1(burst=10), P2(2), P3(3)` arrive under FCFS. Reordering to shortest-first (`P2, P3, P1`) cuts average waiting time from what to what?",
      ar: "وصلت عند `t=0` المهام `P1(10), P2(2), P3(3)` لـ FCFS. كم ينخفض متوسط زمن الانتظار عند تقديم الأقصر (`P2, P3, P1`)؟"
    },
    correct: {
      en: "Drops from (0 + 10 + 12)/3 = 7.33 ms to (0 + 2 + 5)/3 = 2.33 ms",
      ar: "ينخفض من 7.33 ms (مجموع 22/3) إلى 2.33 ms (مجموع 7/3)"
    },
    distractors: [
      {
        en: "Remains strictly unchanged at 5.00 ms because total CPU work (15 ms) never varies across orders",
        ar: "يبقى ثابتاً عند 5.00 ms لأن مجموع عمل المعالج (15 ms) لا يتغير بتبديل الترتيب"
      },
      {
        en: "Drops from 12.00 ms down to 1.00 ms because shorter jobs eliminate dispatcher context switches",
        ar: "يهبط من 12.00 ms إلى 1.00 ms لأن المهام الأقصر تلغي تبديل السياق للموزع"
      },
      {
        en: "Increases waiting time up to 8.33 ms because P1 starves inside low-priority background queues",
        ar: "يرفع زمن الانتظار إلى 8.33 ms بسبب تجويع العملية الطويلة في طوابير خلفية"
      }
    ],
    explanation: {
      en: "Putting the 10ms job last prevents P2 and P3 from enduring the Convoy Effect behind P1.",
      ar: "وضع المهمة الطويلة في النهاية يُنهي تأثير القافلة (Convoy Effect) ويخفض الانتظار بأكثر من 3 أضعاف."
    }
  },
  {
    id: "V2-D10C-066",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fcfs",
    domain: "Operating Systems",
    topic: "FCFS Scheduling",
    subtopic: "FCFS Preemption Risk",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why is non-preemptive FCFS completely unsuitable for a time-sharing GUI operating system where users move mice and type commands?",
      ar: "لماذا تفشل جدولة FCFS غير الاستباقية كلياً في أنظمة التشغيل الرسومية متعددة المستخدمين؟"
    },
    correct: {
      en: "One infinite or long CPU loop freezes input and other apps indefinitely",
      ar: "حلقة CPU طويلة أو لا نهائية تجمد الواجهة وكل التطبيقات الأخرى تماماً"
    },
    distractors: [
      {
        en: "FIFO ready queues allocate twice as much kernel PCB slab memory as Round Robin schedulers",
        ar: "تستهلك طوابير FIFO ضعف مساحة ذاكرة PCB مقارنة بمجدولات Round Robin الدائرية"
      },
      {
        en: "Non-preemptive FIFO violates Coffman's hold-and-wait deadlock rule across hardware timer IRQs",
        ar: "ينتهك FIFO غير الاستباقي شروط كوفمان للاختناق عبر مقاطعات مؤقت العتاد"
      },
      {
        en: "FCFS denies multi-core systems from scheduling independent processes on secondary logical CPUs",
        ar: "تمنع FCFS المعالجات متعددة النوى من جدولة عمليات مستقلة على النوى الثانوية"
      }
    ],
    explanation: {
      en: "Without timer preemption in FCFS, a runaway user process never yields the CPU core until it voluntarily exits or blocks.",
      ar: "غياب استباق المؤقت يعني أن أي برنامج عالق في حلقة سيحتكر المعالج ويشل استجابة النظام."
    }
  },

  // 38. sess-os-sched-sjf-srtf (need 2)
  {
    id: "V2-D10C-067",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "SRTF Trace Calculation",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "`P1(arr=0, burst=6)` starts; `P2(arr=2, burst=2)` and `P3(arr=3, burst=1)` arrive. Under Preemptive SRTF, when does `P1` finally complete?",
      ar: "تبدأ `P1(وصول=0, مدة=6)` ثم تصل `P2(وصول=2, مدة=2)` و`P3(وصول=3, مدة=1)`. متى تنتهي `P1` وفق SRTF الاستباقية؟"
    },
    correct: {
      en: "t = 9 (P1 runs 0..2, P2/P3 run 2..5, P1 resumes 5..9)",
      ar: "عند t = 9 (تعمل P1 حتى 2، ثم P2 و P3 من 2..5، ثم تكمل 4 ms المتبقية)"
    },
    distractors: [
      {
        en: "t = 6 because P1 had already entered Running state before P2 and P3 joined the ready queue",
        ar: "عند t = 6 لأن P1 دخلت حالة التنفيذ قبل وصول P2 و P3 إلى طابور الجاهزية"
      },
      {
        en: "t = 7 because P3's 1ms burst jumps directly ahead while forcing P2 behind P1's remaining burst",
        ar: "عند t = 7 لأن مهمة P3 القصيرة تقفز للأمام وتدفع P2 لتنتظر خلف ما تبقى من P1"
      },
      {
        en: "t = 8 as P2 never preempts P1 once remaining burst time drops down below four milliseconds",
        ar: "عند t = 8 لأن P2 لا تستبق P1 متى هبط المتبقي من تنفيذها تحت أربع ملي ثوانٍ"
      }
    ],
    explanation: {
      en: "At t=2, P1 has 4ms left > P2(2ms) -> P2 runs [2..3] leaving 1ms; at t=3 tie P2(1) vs P3(1) -> runs 2..5 total, then P1 runs 4ms [5..9].",
      ar: "تعمل P1 أول ثانيتين ليبقى لها 4، فتسبقها P2 (مدة 2) و P3 (مدة 1) ثم تكمل P1 من 5 إلى 9."
    }
  },
  {
    id: "V2-D10C-068",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "SJF Optimality Exchange Argument",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What simple exchange proof guarantees SJF minimizes average waiting time across all non-preemptive schedules with simultaneous arrivals?",
      ar: "ما الحجة التي تثبت أن SJF تقلل متوسط الانتظار لأدنى حد بين كل الجدولات غير الاستباقية عند الوصول المتزامن؟"
    },
    correct: {
      en: "Swapping an adjacent shorter job earlier cuts total wait sum directly",
      ar: "تقديم مهمة أقصر على جارتها الأطول يقلص مجموع أزمنة الانتظار فوراً"
    },
    distractors: [
      {
        en: "Longest jobs always execute I/O calls early lowering total multi-core power consumption directly",
        ar: "المهام الأطول تبدأ نداءات القرص مبكراً فينخفض استهلاك الطاقة الكلي للمعالجات"
      },
      {
        en: "Sorted jobs match virtual TLB page table indices cutting page fault traps down to zero",
        ar: "توافق المهام المرتبة مع فهارس TLB يلغي مصائد أعطال الصفحات إلى الصفر"
      },
      {
        en: "Non-preemptive priority inversions convert waiting intervals smoothly into turnaround bounds",
        ar: "تحول انعكاسات الأولوية فترات الانتظار بسلاسة إلى حدود زمن الدورة الكلي"
      }
    ],
    explanation: {
      en: "If B (length b) follows A (length a > b), swapping them cuts P2's wait by `a - b` without shifting later jobs!",
      ar: "تبديل مهمة طويلة وأخرى قصيرة وراءها يربح كل من بعدهما الفارق `(a - b)` دون الإضرار بالباقين."
    }
  },

  // 39. sess-os-sched-priority (need 2)
  {
    id: "V2-D10C-069",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-priority",
    domain: "Operating Systems",
    topic: "Priority Scheduling",
    subtopic: "Priority Inheritance Solution",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Under Priority Inheritance Protocol (fixing Priority Inversion), what priority does a Low-priority task `L` receive temporarily while holding mutex `M` needed by High task `H`?",
      ar: "في بروتوكول توريث الأولوية لحل مشكلة انعكاس الأولوية، ما الأولوية التي تنالها المهمة المنخفضة `L` مؤقتاً أثناء حملها لقفل تنتظره مهمة عالية `H`؟"
    },
    correct: {
      en: "L inherits H's high priority until it releases mutex M",
      ar: "ترث L أولوية H العالية مؤقتاً حتى تحرر القفل M"
    },
    distractors: [
      {
        en: "H is permanently demoted down to L's low priority eliminating preemption on Medium tasks",
        ar: "تُخفض أولوية المهمة العالية H نهائياً إلى مستوى L لمنع مقاطعة المهام المتوسطة"
      },
      {
        en: "The kernel forcibly aborts task L mid-lock discarding partially mutated shared pointers safely",
        ar: "تُنهي النواة المهمة L قسراً في منتصف القفل مع التخلص من المؤشرات المتغيرة جزئياً"
      },
      {
        en: "Medium tasks raise above H temporarily until L finishes all remaining background CPU slices",
        ar: "ترتفع المهام المتوسطة مؤقتاً فوق H حتى تكمل L كافة شرائح المعالج المتبقية"
      }
    ],
    explanation: {
      en: "Temporarily boosting L to H's priority prevents Medium-priority tasks from preempting L, letting L release mutex M promptly.",
      ar: "رفع أولوية L مؤقتاً لمستوى H يمنع المهام المتوسطة من تعطيلها فتنهي منطقها وتحرر القفل بسرعة."
    }
  },
  {
    id: "V2-D10C-070",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-priority",
    domain: "Operating Systems",
    topic: "Priority Scheduling",
    subtopic: "Linux Nice Range",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In Unix/Linux scheduling (`nice` values `-20` to `+19`), which `nice` number gives a process HIGHER CPU weight?",
      ar: "في جدولة Unix/Linux لقيم `nice` بين `-20` و `+19`، أي قيمة تمنح العملية حصة معالج أعلى؟"
    },
    correct: {
      en: "Lower numbers like -20 (higher urgency, less 'nice')",
      ar: "القيم الأقل مثل -20 تعني أولوية وحصة معالج أعلى"
    },
    distractors: [
      {
        en: "Positive +19 maximizes preemptive thread slicing prioritizing heavy background jobs over shells",
        ar: "القيمة الموجبة +19 تعظّم شرائح التنفيذ معطيةً الأعمال الخلفية أفضلية على الطرفية"
      },
      {
        en: "Zero marks real-time FIFO execution while all signed integers map solely to swap daemons",
        ar: "يشير الصفر للتنفيذ الفوري بينما تذهب بقية الأرقام حصراً لمهام التبديل في الخلفية"
      },
      {
        en: "Higher positive magnitudes increase CFS CPU share linearly on every virtual runtime tick",
        ar: "الأرقام الموجبة الأعلى تزيد حصة المعالج في CFS خطياً عند كل نبضة وقت افتراضية"
      }
    ],
    explanation: {
      en: "'Nice' means how polite a process is to peers: `+19` is super polite (yields CPU), `-20` demands highest priority.",
      ar: "القيمة الأعلى (+19) تجعل العملية 'لطيفة' متنازلة لغيرها، أما `-20` فتعطيها أقصى حصة معالج."
    }
  },

  // 40. sess-os-sched-round-robin (need 2)
  {
    id: "V2-D10C-071",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "Operating Systems",
    topic: "Round Robin",
    subtopic: "RR Trace Completion",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "At `t=0`, `P1(burst=4)` and `P2(burst=3)` sit in Ready order. Under Round Robin (`q = 2 ms`), what are their exact Completion times?",
      ar: "عند `t=0` توجد `P1(مدة=4)` و `P2(مدة=3)` في نظام Round Robin بشريحة `q = 2 ms`. ما أوقات انتهائهما بالضبط؟"
    },
    correct: {
      en: "P1 finishes at t = 6, P2 finishes at t = 7",
      ar: "تنتهي P1 عند t = 6 وتنتهي P2 عند t = 7"
    },
    distractors: [
      {
        en: "P1 finishes at t = 4 and P2 completes right after at t = 7 just like FCFS order",
        ar: "تنتهي P1 عند t = 4 وتليها P2 مباشرةً عند t = 7 مثل ترتيب FCFS بالضبط"
      },
      {
        en: "P2 finishes first at t = 5 while P1 waits until t = 7 before completing its final slice",
        ar: "تنتهي P2 أولاً عند t = 5 بينما تنتظر P1 حتى t = 7 لإتمام شريحتها الأخيرة"
      },
      {
        en: "Both share simultaneous preemption finishing together at t = 8 including switch gaps",
        ar: "تشترك العمليتان في استباق متزامن وتنتهيان معاً عند t = 8 مع فواصل التبديل"
      }
    ],
    explanation: {
      en: "Gantt timeline: P1 [0..2] (2 left), P2 [2..4] (1 left), P1 [4..6] (done at 6), P2 [6..7] (done at 7).",
      ar: "تعمل P1 من 0..2 ثم P2 من 2..4 ثم تكمل P1 من 4..6 ثم تنهي P2 آخر ملي ثانية من 6..7."
    }
  },
  {
    id: "V2-D10C-072",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "Operating Systems",
    topic: "Round Robin",
    subtopic: "80% Burst Rule",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What classic rule of thumb guides choosing the Round Robin time quantum `q` relative to typical short CPU bursts?",
      ar: "ما القاعدة العملية الشهيرة لاختيار الشريحة الزمنية `q` مقارنة بأطوال نبضات المعالج القصيرة المعتادة؟"
    },
    correct: {
      en: "~80% of CPU bursts should finish inside one quantum q",
      ar: "يفضل أن تنتهي نحو 80% من نبضات المعالج داخل شريحة `q` واحدة"
    },
    distractors: [
      {
        en: "Quantum q should equal exactly one single CPU context switch time to maximize fairness",
        ar: "يجب أن تساوي `q` زمن تبديل السياق بالضبط لتحقيق أعلى عدالة ممكنة بين المهام"
      },
      {
        en: "Quantum q must exceed the longest batch thread burst so switches never preempt active loops",
        ar: "ينبغي أن تتجاوز `q` أطول نبضة دُفعية حتى لا يتوقف أي تنفيذ حلقي أثناء العمل"
      },
      {
        en: "Smaller quanta under 5 microseconds always boost CPU throughput even with frequent cache misses",
        ar: "الشرائح دون 5 ميكروثوانٍ ترفع الإنتاجية دائماً رغم إخفاقات الذاكرة المخبئية المتكررة"
      }
    ],
    explanation: {
      en: "Sizing `q` around 10-100ms lets ~80% of quick I/O bursts finish cleanly without wasted extra switches while keeping responsiveness snappy.",
      ar: "إبقاء ~80% من النبضات القصيرة ضمن شريحة واحدة يتجنب التبديلات الزائدة مع استجابة فورية للمهام القصيرة."
    }
  },

  // 41. sess-os-sched-mlq (need 2)
  {
    id: "V2-D10C-073",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "MLQ Rigidity vs MLFQ",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How does **MLFQ** fundamentally differ from static **Multilevel Queue (MLQ)** when a background job turns out to need fast bursts (or vice versa)?",
      ar: "بماذا تختلف جدولة **MLFQ** جذرياً عن **MLQ** الثابتة إذا تغيّر سلوك العملية أثناء التشغيل؟"
    },
    correct: {
      en: "MLFQ moves processes dynamically across queues based on behavior",
      ar: "تنقل MLFQ العمليات ديناميكياً بين الطوابير حسب سلوكها الفعلي"
    },
    distractors: [
      {
        en: "MLQ dynamically alters time quanta per page fault whereas MLFQ pins queues forever at fork",
        ar: "تغيّر MLQ الشرائح عند كل عطل صفحة بينما تثبت MLFQ الطابور نهائياً عند الإنشاء"
      },
      {
        en: "MLFQ restricts scheduling strictly to non-preemptive FCFS queues across lower levels",
        ar: "تقصر MLFQ الجدولة على طوابير FCFS غير الاستباقية عبر كل المستويات الأدنى"
      },
      {
        en: "MLQ uses Linux Red-Black CFS trees inside every queue unlike simple linked MLFQ lists",
        ar: "تستخدم MLQ أشجار Red-Black داخل كل طابور بخلاف قوائم MLFQ المترابطة"
      }
    ],
    explanation: {
      en: "MLQ keeps tasks in fixed tiers forever; MLFQ promotes/demotes jobs dynamically from observed CPU vs I/O behavior.",
      ar: "تُبقي MLQ العملية في طابورها ثابتة، أما MLFQ فتعدّل طبقتها باستمرار تبعاً لاستهلاكها للوقت."
    }
  },
  {
    id: "V2-D10C-074",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "New Process Starting Tier",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why does an MLFQ scheduler place a brand-new entering job at the HIGHEST priority queue initially?",
      ar: "لماذا يضع مجدول MLFQ أي مهمة جديدة تدخل النظام في أعلى طابور أولوية مبدئياً؟"
    },
    correct: {
      en: "Optimistically assumes short interactive job first, demoting if CPU-heavy",
      ar: "يفترض أنها قصيرة وتفاعلية أولاً ثم يُنزلها إذا استهلكت المعالج طويلاً"
    },
    distractors: [
      {
        en: "Every newly created process executes inside kernel Ring 0 before switching down to User Mode",
        ar: "تبدأ كل عملية جديدة التنفيذ في وضع النواة Ring 0 قبل الانتقال لوضع المستخدم"
      },
      {
        en: "Lowest queues are dedicated exclusively to zombie cleanup freeing exited PCB memory entries",
        ar: "الطوابير الدنيا مخصصة حصراً لتنظيف عمليات الـ Zombie وتحرير ذاكرة سجلاتها"
      },
      {
        en: "Bottom-up placement fails hardware TLB invalidations across initial process page faults",
        ar: "البدء من الأسفل يعطّل تحديثات ذاكرة TLB أثناء أعطال الصفحات الأولية للعملية"
      }
    ],
    explanation: {
      en: "If the new job blocks quickly for I/O or finishes fast, users get instant response; if it eats CPU full quanta, it smoothly sinks downward.",
      ar: "المهام التفاعلية تنجز فوراً وتكافأ، أما العمليات الثقيلة فتهبط تلقائياً دون استباق تخمين مسبق."
    }
  },

  // 42. sess-os-sched-comparisons (need 2)
  {
    id: "V2-D10C-075",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Hard Real-Time Earliest Deadline",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In Hard Real-Time OS (RTOS) task scheduling like avionics or pacemakers, which dynamic priority rule is provably optimal under `CPU utilization <= 100%`?",
      ar: "في أنظمة الزمن الحقيقي الصارمة كأنظمة الطيران، أي خوارزمية أولوية ديناميكية مثلى ما دام استغلال المعالج `<= 100%`؟"
    },
    correct: {
      en: "Earliest Deadline First (EDF)",
      ar: "أقرب موعد نهائي أولاً (Earliest Deadline First - EDF)"
    },
    distractors: [
      {
        en: "Weighted Round Robin with fixed 20ms interactive quanta across background tasks",
        ar: "خوارزمية Round Robin الموزونة بشرائح ثابتة 20 ملي ثانية للمهام الخلفية"
      },
      {
        en: "First-Come First-Served queuing tasks strictly by earliest arrival timestamp",
        ar: "جدولة القادم أولاً يُخدم أولاً المرتبطة حصراً بأقدم طابع زمني للوصول"
      },
      {
        en: "Random Lottery Scheduling picking running periodic jobs uniformly by ticket weights",
        ar: "الجدولة بالقرعة التي تختار المهام الدورية بانتظام تبعاً لأوزان التذاكر فقط"
      }
    ],
    explanation: {
      en: "EDF prioritizes whichever ready job has the nearest upcoming deadline, meeting 100% of deadlines if total utilization <= 1.",
      ar: "تعطي EDF الأولوية للمهمة ذات الموعد الأقرب، وتنجح بالوفاء بكل المواعيد متى لم يتجاوز الحمل 100%."
    }
  },
  {
    id: "V2-D10C-076",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "NUMA & Work Stealing",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "On multi-core servers where each core has its own Ready Queue (`Work-Stealing` / load balancing), how do schedulers handle an idle core without breaking cache affinity?",
      ar: "في خوادم متعددة النوى يملك فيها كل معالج طابوراً مستقلاً، كيف يوزع المجدول الحمل عند فراغ نواة دون إضاعة محلية الكاش؟"
    },
    correct: {
      en: "Steal cold queued tasks infrequently only when local queues empty",
      ar: "سحب مهام متأخرة فقط عند فراغ الطابور المحلي وبحدود متزنة"
    },
    distractors: [
      {
        en: "Broadcast every single task across all CPU L1 caches every millisecond cleanly",
        ar: "بث كافة المهام على ذواكر كاش L1 لجميع النوى كل ملي ثانية بانتظام تام"
      },
      {
        en: "Force all cores onto one central global mutex-locked linked list discarding affinity",
        ar: "إجبار كافة النوى على قائمة واحدة مقفلة عالمياً مع إلغاء تفضيل النواة"
      },
      {
        en: "Migrate the currently hottest executing thread off its active core on every timer tick",
        ar: "ترحيل الخيط النشط حالياً عن نواته في كل نبضة مؤقت للنظام بشكل دوري"
      }
    ],
    explanation: {
      en: "Per-core runqueues + work-stealing cold threads only on imbalance avoids global lock contention while preserving warm CPU caches.",
      ar: "سحب المهام الأقل سخونة من ذيل طوابير النوى المزدحمة فقط يوازن الحمل ويحفظ ذاكرة الكاش."
    }
  }
];

export const SESSION_DEPTH10_PART3_BUNDLE = buildScopedQuestions(SPECS);
