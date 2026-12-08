import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const specs: ScopedQuestionSpec[] = [
  // =========================================================================
  // DATA STRUCTURES (17)
  // =========================================================================

  // unit-linked-lists-foundations / sess-ll-patterns (need: 4)
  {
    id: "V2-T3-001",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-patterns",
    domain: "data-structures",
    topic: "Linked Lists",
    subtopic: "Sentinel Dummy Head Node",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do linked-list algorithms (such as merging two sorted lists or removing matching nodes) often allocate a temporary dummy (sentinel) node before `head`?",
      ar: "لماذا تنشئ خوارزميات القوائم المترابطة (مثل دمج قائمتين مرتبتين أو حذف عقد مطابقة) عقدة وهمية مؤقتة (Dummy/Sentinel) قبل الرأس `head`؟"
    },
    correct: {
      en: "It eliminates separate null checks when the head node itself changes",
      ar: "تلغي الحاجة لحالات خاصة عند تعديل أو حذف عقدة الرأس نفسها"
    },
    distractors: [
      {
        en: "It automatically indexes every node in an adjacent contiguous array for O(1) random lookup",
        ar: "تقوم بفهرسة كل عقدة تلقائيا داخل مصفوفة متجاورة للوصول العشوائي في O(1)"
      },
      {
        en: "It converts a singly linked list into a balanced binary search tree during traversal",
        ar: "تحول القائمة المترابطة الأحادية إلى شجرة بحث ثنائية متوازنة أثناء المرور"
      },
      {
        en: "It prevents heap fragmentation by storing all subsequent nodes inside CPU registers",
        ar: "تمنع تجزئة الكومة عبر تخزين جميع العقد اللاحقة داخل مسجلات المعالج"
      }
    ],
    explanation: {
      en: "With a dummy node preceding `head`, even the first real node has a valid `prev` pointer, unifying head and interior insertions/deletions into one code path.",
      ar: "بوجود عقدة وهمية قبل `head` يصبح لأول عقدة حقيقية مؤشر سابق `prev` صالح، مما يوحد معالجة الرأس وبقية العقد في مسار واحد."
    }
  },
  {
    id: "V2-T3-002",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-patterns",
    domain: "data-structures",
    topic: "Linked Lists",
    subtopic: "In-Place Iterative Reversal",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In the standard three-pointer iterative reversal of a singly linked list (`prev`, `curr`, `next`), why MUST `next = curr.next` execute before `curr.next = prev`?",
      ar: "في عكس القائمة المترابطة الأحادية تكراريا بالمؤشرات الثلاثة (`prev` و`curr` و`next`)، لماذا يجب حفظ `next = curr.next` قبل تنفيذ `curr.next = prev`؟"
    },
    correct: {
      en: "Overwriting `curr.next` first would lose the only reference to the remaining tail",
      ar: "لأن تعديل `curr.next` أولا يفقد المرجع الوحيد لبقية القائمة اللاحقة"
    },
    distractors: [
      {
        en: "The runtime forbids reading any object pointer immediately after assigning `prev`",
        ar: "بيئة التشغيل تمنع قراءة أي مؤشر كائن مباشرة بعد إسناد المتغير `prev`"
      },
      {
        en: "Saving `next` afterward would reverse the node data values instead of their links",
        ar: "حفظ `next` لاحقا يؤدي لعكس القيم داخل العقد بدلا من عكس الروابط بينها"
      },
      {
        en: "`curr.next` automatically becomes garbage-collected the moment `prev` advances",
        ar: "يتم تحرير `curr.next` تلقائيا بواسطة جامع القمامة بمجرد تقدم المؤشر `prev`"
      }
    ],
    explanation: {
      en: "A singly linked node has only one forward pointer. Redirecting `curr.next` backward to `prev` breaks the link to the unvisited suffix unless saved in `next` first.",
      ar: "كل عقدة في القائمة الأحادية تملك مؤشرا أماميا واحدا فقط، وتوجيهه للخلف يقطع الاتصال ببقية العقد ما لم نحفظه مسبقا في `next`."
    }
  },
  {
    id: "V2-T3-003",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-patterns",
    domain: "data-structures",
    topic: "Linked Lists",
    subtopic: "Two-Pointer Kth From End",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does the single-pass two-pointer technique locate the `k`-th node from the end of a singly linked list without counting total length first?",
      ar: "كيف تحدد تقنية المؤشرين في مرور واحد العقدة رقم `k` من نهاية قائمة مترابطة أحادية دون حساب طولها أولا؟"
    },
    correct: {
      en: "Advance `fast` by `k` steps first, then advance both `slow` and `fast` +1 until `fast` hits null",
      ar: "نقدم `fast` بمقدار `k` خطوة أولا، ثم نسير بالاثنين خطوة خطوة معا حتى يبلغ `fast` النهاية"
    },
    distractors: [
      {
        en: "Move `fast` two steps per `slow` step until `fast` reaches null, then walk backward `k` steps",
        ar: "نحرك `fast` خطوتين مقابل خطوة لـ `slow` حتى يصل للنهاية ثم نرجع للخلف `k` خطوة"
      },
      {
        en: "Maintain a hash map of every node value and look up index `N - k` directly",
        ar: "ننشئ جدول تجزئة لكل قيم العقد ثم نبحث عن الفهرس `N - k` مباشرة"
      },
      {
        en: "Reverse the entire list once, step forward `k` nodes, and leave the list reversed",
        ar: "نعكس القائمة كاملة مرة واحدة ثم نتقدم `k` عقدة ونترك القائمة معكوسة"
      }
    ],
    explanation: {
      en: "Maintaining a fixed gap of `k` nodes between `fast` and `slow` ensures that when `fast` reaches null, `slow` sits exactly `k` steps before the end.",
      ar: "الحفاظ على فارق ثابت مقداره `k` عقدة بين `fast` و`slow` يضمن توقف `slow` عند العقدة المطلوبة لحظة بلوغ `fast` النهاية."
    }
  },
  {
    id: "V2-T3-004",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-patterns",
    domain: "data-structures",
    topic: "Linked Lists",
    subtopic: "Fast-Slow Split for Merge Sort",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When splitting a singly linked list in half for Merge Sort using `slow` and `fast` (`while (fast && fast.next)`), why does initializing `fast = head.next` prevent infinite recursion on a 2-node list?",
      ar: "عند تقسيم قائمة مترابطة لنصفين لترتيب الدمج باستخدام `slow` و`fast` (`while (fast && fast.next)`)، لماذا يمنع بدء `fast = head.next` التكرار اللانهائي لقائمة من عقدتين؟"
    },
    correct: {
      en: "It stops `slow` at the first node so the list splits into `[1] + [1]` instead of `[2] + []`",
      ar: "يوقف `slow` عند العقدة الأولى فتتقسم القائمة إلى `[1] + [1]` بدلا من `[2] + []`"
    },
    distractors: [
      {
        en: "It skips the first node from sorting completely so Merge Sort only touches odd indices",
        ar: "يتجاهل العقدة الأولى من الترتيب كليا ليقتصر ترتيب الدمج على الفهارس الفردية فقط"
      },
      {
        en: "It automatically detects cycles in the 2-node list and breaks the tail pointer before splitting",
        ar: "يكتشف الدورات تلقائيا في القائمة ذات العقدتين ويفصل مؤشر الذيل قبل بدء التقسيم"
      },
      {
        en: "It forces `slow` to jump past the tail pointer on even-length lists so the right half holds all nodes",
        ar: "يجبر `slow` على تجاوز مؤشر الذيل في القوائم الزوجية ليحتوي النصف الأيمن كل العقد"
      }
    ],
    explanation: {
      en: "On `[A, B]` with `slow = A` and `fast = A`, one iteration puts `slow` at `B` and `fast` at `null`, so cutting after `slow` leaves `[A, B]` unsplit and loops forever. Starting `fast = head.next` keeps `slow` at `A`.",
      ar: "في قائمة من عقدتين `[A, B]`، بدء `fast` من `head` يدفع `slow` إلى `B` فلا تنقسم القائمة ويدخل الاستدعاء في حلقة لا نهائية؛ بينما بدء `fast = head.next` يبقي `slow` عند `A`."
    }
  },

  // unit-stacks-queues-foundations / sess-sq-deque-monotonic (need: 4)
  {
    id: "V2-T3-005",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-deque-monotonic",
    domain: "data-structures",
    topic: "Stacks & Queues",
    subtopic: "Circular Buffer Ring Queue",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a fixed-capacity circular array queue of size `C`, how does `enqueue` advance the `rear` index in O(1) without shifting existing elements?",
      ar: "في طابور دائري مبني على مصفوفة سعتها الثابتة `C`، كيف يحدث مؤشر النهاية `rear` عند الإضافة في O(1) دون إزاحة العناصر؟"
    },
    correct: {
      en: "`rear = (rear + 1) % C`",
      ar: "`rear = (rear + 1) % C`"
    },
    distractors: [
      {
        en: "Copy all elements down by one slot and always write at index `C - 1`",
        ar: "نسخ جميع العناصر خانة واحدة للخلف والكتابة دائما في الفهرس `C - 1`"
      },
      {
        en: "`rear = (rear * 2) % C` to double available ring space",
        ar: "`rear = (rear * 2) % C` لمضاعفة المساحة المتاحة في الحلقة"
      },
      {
        en: "`rear = C - rear` so insertions alternate between front and back ends",
        ar: "`rear = C - rear` لتتناوب الإضافات بين المقدمة والمؤخرة"
      }
    ],
    explanation: {
      en: "Modulo arithmetic wraps index `C - 1` cleanly back to `0`, reusing freed slots at the front of the buffer.",
      ar: "عملية باقي القسمة تعيد المؤشر من `C - 1` إلى `0` بسلاسة لاستثمار الخانات المحررة في بداية المصفوفة."
    }
  },
  {
    id: "V2-T3-006",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-deque-monotonic",
    domain: "data-structures",
    topic: "Stacks & Queues",
    subtopic: "Queue Using Two Stacks",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When implementing a FIFO queue with two stacks (`inStack` and `outStack`) by transferring `inStack` into `outStack` only when `outStack` is empty, why is `dequeue` amortized O(1)?",
      ar: "عند بناء طابور FIFO بمكدسين (`inStack` و`outStack`) ونقل عناصر `inStack` إلى `outStack` فقط عندما يفرغ الأخير، لماذا تكون تكلفة `dequeue` المهتلكة O(1)؟"
    },
    correct: {
      en: "Each element is pushed to `inStack`, moved to `outStack`, and popped at most once",
      ar: "كل عنصر يدخل `inStack` ثم ينقل إلى `outStack` ويخرج منه مرة واحدة على الأكثر"
    },
    distractors: [
      {
        en: "Hardware stack pointers allow copying an entire stack frame array in one single CPU clock",
        ar: "مؤشرات المكدس في العتاد تسمح بنسخ مصفوفة المكدس كاملة في دورة ساعة واحدة"
      },
      {
        en: "Every `enqueue` call immediately reverses `outStack` so transfers never touch older items",
        ar: "كل استدعاء `enqueue` يعكس `outStack` فورا حتى لا يلمس النقل العناصر القديمة"
      },
      {
        en: "Items in `inStack` are sorted by insertion timestamp before entering `outStack`",
        ar: "يتم ترتيب العناصر داخل `inStack` حسب وقت الإدخال قبل نقلها إلى `outStack`"
      }
    ],
    explanation: {
      en: "Although a single `dequeue` that triggers a transfer takes O(k) time, those k items are never transferred again, giving at most 3 stack ops per element total.",
      ar: "رغم أن عملية سحب واحدة قد تستغرق O(k) عند التفريغ، فإن تلك العناصر لن تنقل مرة أخرى، أي 3 عمليات مكدس كحد أقصى لكل عنصر."
    }
  },
  {
    id: "V2-T3-007",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-deque-monotonic",
    domain: "data-structures",
    topic: "Stacks & Queues",
    subtopic: "Monotonic Stack Complexity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In the Monotonic Decreasing Stack algorithm for Next Greater Element, why is total runtime O(N) despite having a `while` pop loop inside the outer `for` loop?",
      ar: "في خوارزمية المكدس الرتيب المتناقص لإيجاد العنصر الأكبر التالي، لماذا يظل التعقيد الكلي O(N) رغم وجود حلقة `while` داخل حلقة `for`؟"
    },
    correct: {
      en: "Every array element is pushed onto the stack once and popped at most once overall",
      ar: "كل عنصر يدفع إلى المكدس مرة واحدة ويُسحب منه مرة واحدة على الأكثر طوال التنفيذ"
    },
    distractors: [
      {
        en: "The inner `while` loop always executes a fixed constant maximum of 2 iterations per step",
        ar: "حلقة `while` الداخلية تنفذ دائما بحد أقصى ثابت مقداره دورتان في كل خطوة"
      },
      {
        en: "Binary search inside the stack locates the next greater value in O(log N) per element",
        ar: "البحث الثنائي داخل المكدس يحدد العنصر الأكبر التالي في زمن O(log N) لكل عنصر"
      },
      {
        en: "The stack automatically truncates elements once its height exceeds sqrt(N) items",
        ar: "يقص المكدس العناصر تلقائيا بمجرد أن يتجاوز ارتفاعه الجذر التربيعي لـ N"
      }
    ],
    explanation: {
      en: "By aggregate amortized analysis, total stack pushes equal N and total pops cannot exceed N, so the combined work across all iterations is at most 2N operations.",
      ar: "بالتحليل التجميعي، مجموع عمليات الدفع يساوي N ومجموع السحب لا يتجاوز N، لذا لا تتعدى العمليات الكلية 2N."
    }
  },
  {
    id: "V2-T3-008",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-deque-monotonic",
    domain: "data-structures",
    topic: "Stacks & Queues",
    subtopic: "Largest Rectangle in Histogram",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When computing the Largest Rectangle in a Histogram with a Monotonic Increasing Stack of indices, what does popping index `mid` upon seeing a shorter bar `heights[i]` tell you immediately?",
      ar: "عند حساب أكبر مستطيل في المدرج التكراري بمكدس رتيب متزايد للفهارس، ماذا يكشف سحب الفهرس `mid` فور ظهور عمود أقصر `heights[i]`؟"
    },
    correct: {
      en: "`i` marks mid's right shorter bar; stack top below `mid` marks its left shorter bar",
      ar: "`i` أول عمود أقصر يمين `mid`، وقمة المكدس الجديدة أول عمود أقصر يساره"
    },
    distractors: [
      {
        en: "Every bar remaining inside the monotonic stack holds exact height equality matching `heights[mid]`",
        ar: "جميع الأعمدة المتبقية داخل المكدس تملك ارتفاعا مطابقا تماما لقيمة العمود الحالي `heights[mid]`"
      },
      {
        en: "The widest rectangle possible must span from index `0` to `i` using height `heights[i]`",
        ar: "أعرض مستطيل ممكن يجب أن يمتد حتما من الفهرس `0` إلى `i` بارتفاع `heights[i]`"
      },
      {
        en: "Bar `mid` can be merged permanently with bar `i` into a single wider bar of average height",
        ar: "يمكن دمج العمود `mid` نهائيا مع العمود `i` في عمود واحد أعرض بمتوسط الارتفاعين"
      }
    ],
    explanation: {
      en: "Maintaining strictly non-decreasing heights on the stack means the element below `mid` is its left boundary `L`, while the incoming shorter bar `i` is its right boundary `R`, giving width `R - L - 1`.",
      ar: "الحفاظ على تزايد الارتفاعات في المكدس يجعل العنصر أسفل `mid` حده الأيسر `L` والعمود الداخل الأقصر `i` حده الأيمن `R`، فيكون العرض `R - L - 1`."
    }
  },

  // unit-trees-foundations / sess-tr-bst-operations (need: 2)
  {
    id: "V2-T3-009",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "data-structures",
    topic: "Binary Search Trees",
    subtopic: "Inorder Sorted Traversal",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which traversal visits all keys of a valid Binary Search Tree in ascending sorted order?",
      ar: "أي نوع مرور يزور جميع مفاتيح شجرة البحث الثنائية (BST) بترتيب تصاعدي؟"
    },
    correct: {
      en: "Inorder (Left, Node, Right)",
      ar: "المرور الوسطي Inorder (يسار، عقدة، يمين)"
    },
    distractors: [
      {
        en: "Preorder (Node, Left, Right), because visiting the root first prints minimum values early",
        ar: "المرور القبلي Preorder لأن زيارة الجذر أولا تطبع القيم الصغرى مبكرا"
      },
      {
        en: "Level-order (BFS) using a FIFO queue, because shallower nodes always hold smaller keys",
        ar: "المرور بالمستويات BFS بطابور لأن العقد الأقرب للجذر تحمل قيما أصغر دائما"
      },
      {
        en: "Postorder (Left, Right, Node), because leaf keys must be emitted before any internal ancestors",
        ar: "المرور البعدي Postorder لأن مفاتيح الأوراق يجب أن تظهر قبل جميع أسلافها"
      }
    ],
    explanation: {
      en: "Because every key in the left subtree is smaller than the root and every key in the right subtree is larger, Left -> Node -> Right produces sorted output in O(N).",
      ar: "لأن كل مفاتيح الشجرة الفرعية اليسرى أصغر من الجذر واليمنى أكبر منه، فإن المرور يسار - جذر - يمين يعطي ترتيبا تصاعديا في O(N)."
    }
  },
  {
    id: "V2-T3-010",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "data-structures",
    topic: "Binary Search Trees",
    subtopic: "BST Lowest Common Ancestor",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Given two keys `p` and `q` (`p < q`) present in a Binary Search Tree, when does walking down from the root reach their Lowest Common Ancestor (LCA)?",
      ar: "بفرض وجود مفتاحين `p` و`q` (`p < q`) داخل شجرة بحث ثنائية، متى يصل النزول من الجذر إلى أقرب سلف مشترك (LCA) لهما؟"
    },
    correct: {
      en: "At the first node `curr` satisfying `p <= curr.val <= q`",
      ar: "عند أول عقدة `curr` تحقق الشرط `p <= curr.val <= q`"
    },
    distractors: [
      {
        en: "Only after traversing the entire tree with Postorder DFS and merging two parent hash sets",
        ar: "فقط بعد مسح الشجرة كاملة بـ DFS البعدي ودمج مجموعتي آباء في جدول تجزئة"
      },
      {
        en: "At the leaf node whose value equals the integer midpoint `(p + q) / 2`",
        ar: "عند العقدة الورقية التي تساوي قيمتها المتوسط الحسابي الصحيح `(p + q) / 2`"
      },
      {
        en: "At the parent of `q`, because the larger key always resides closer to the root",
        ar: "عند أب العقدة `q` لأن المفتاح الأكبر يقع دائما في مستوى أقرب إلى الجذر"
      }
    ],
    explanation: {
      en: "If `curr.val > q`, both targets lie left; if `curr.val < p`, both lie right. The first node between `p` and `q` (inclusive) is where their paths split or hit a target.",
      ar: "إذا كانت قيمة العقدة أكبر من `q` فكلاهما يسار، وإذا كانت أصغر من `p` فكلاهما يمين؛ وأول عقدة تقع بينهما هي نقطة تفرع المسارين."
    }
  },

  // unit-trees-foundations / sess-tr-balanced-avl-rb (need: 3)
  {
    id: "V2-T3-011",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "data-structures",
    topic: "Balanced Trees",
    subtopic: "AVL Balance Factor",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What defines the Balance Factor of a node in an AVL tree, and which values are valid in a balanced AVL tree?",
      ar: "ما تعريف معامل التوازن (Balance Factor) لعقدة في شجرة AVL، وما القيم المسموح بها لتبقى متوازنة؟"
    },
    correct: {
      en: "`height(left) - height(right)`, restricted to `-1`, `0`, or `+1`",
      ar: "`height(left) - height(right)`، ومحصور في القيم `-1` أو `0` أو `+1`"
    },
    distractors: [
      {
        en: "`size(left) / size(right)`, restricted to exact powers of two across subtrees",
        ar: "`size(left) / size(right)`، ومحصور في قوى العدد اثنين عبر الأشجار الفرعية"
      },
      {
        en: "`depth(root) - depth(leaf)`, allowed to grow up to `log2(N)` before any rotation",
        ar: "`depth(root) - depth(leaf)`، ويسمح له بالنمو حتى `log2(N)` قبل التدوير"
      },
      {
        en: "The count of red nodes on the left minus black nodes on the right, bounded by `[-2, +2]`",
        ar: "فرق عدد العقد الحمراء يسارا عن السوداء يمينا ضمن المجال `[-2, +2]`"
      }
    ],
    explanation: {
      en: "Every node in an AVL tree keeps the height difference between its left and right subtrees within 1, guaranteeing O(log N) worst-case tree height.",
      ar: "تحافظ شجرة AVL عند كل عقدة على فرق ارتفاع لا يتجاوز 1 بين فرعيها الأيسر والأيمن، مما يضمن ارتفاعا لوغاريتميا."
    }
  },
  {
    id: "V2-T3-012",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "data-structures",
    topic: "Balanced Trees",
    subtopic: "Red-Black Tree Height Bound",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which two Red-Black Tree invariants together ensure that the longest root-to-NIL path is at most twice the shortest root-to-NIL path?",
      ar: "أي قاعدتين في شجرة الأحمر-الأسود تضمنان معا ألا يتجاوز أطول مسار من الجذر إلى NIL ضعف أقصر مسار؟"
    },
    correct: {
      en: "No adjacent red nodes exist, and every root-to-NIL path has equal black-node count",
      ar: "عدم تجاور عقدتين حمراوين وتساوي عدد العقد السوداء في كل مسار من الجذر إلى NIL"
    },
    distractors: [
      {
        en: "The root is always red and every leaf stores identical key values across siblings",
        ar: "الجذر أحمر دائما وجميع الأوراق المتجاورة تخزن قيما متساوية في كل مستوى"
      },
      {
        en: "Subtree heights differ by at most 1 and black nodes cannot have left children",
        ar: "فرق ارتفاع الأشجار الفرعية لا يتجاوز 1 والعقد السوداء لا تملك أبناء يساريين"
      },
      {
        en: "Every level alternates uniformly between all-red nodes and all-black nodes",
        ar: "كل مستوى يتناوب بانتظام بين عقد حمراء بالكامل وعقد سوداء بالكامل"
      }
    ],
    explanation: {
      en: "If all paths have B black nodes, the shortest path has length B (all black) and the longest has at most 2B (alternating black and red), yielding height <= 2 log2(N + 1).",
      ar: "إذا احتوى كل مسار B عقدة سوداء فأقصر مسار طوله B وأطوله لا يتجاوز 2B بتناوب الأسود والأحمر، فيبقى الارتفاع <= 2 log2(N + 1)."
    }
  },
  {
    id: "V2-T3-013",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "data-structures",
    topic: "Balanced Trees",
    subtopic: "AVL Deletion vs Insertion Rotations",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why can deleting one node in an AVL tree require O(log N) rotations climbing back to the root, whereas insertion needs at most one single or double rotation?",
      ar: "لماذا قد يتطلب حذف عقدة في شجرة AVL ما يصل إلى O(log N) تدويرة صعودا للجذر، بينما يكفي الإدراج تدويرة مفردة أو مزدوجة واحدة على الأكثر؟"
    },
    correct: {
      en: "Insert rotations keep subtree height unchanged; delete rotations can shrink height, unbalancing parents",
      ar: "تدوير الإدراج يحفظ ارتفاع الشجرة الفرعية؛ أما الحذف فقد يُنقص الارتفاع فيُخل بتوازن الآباء"
    },
    distractors: [
      {
        en: "AVL deletion never swaps with the inorder successor and therefore forces rebuilding the whole left subtree",
        ar: "الحذف في AVL لا يستبدل بالعقدة التالية وسطيا لذا يفرض إعادة بناء الشجرة اليسرى كاملة"
      },
      {
        en: "Insertion ignores balance factors on leaf nodes while deletion checks every node in the entire tree",
        ar: "الإدراج يتجاهل معامل التوازن عند الأوراق بينما يفحص الحذف كل عقد الشجرة"
      },
      {
        en: "Rotations during deletion are only allowed to turn left, requiring extra turns to reverse direction",
        ar: "التدوير أثناء الحذف مسموح يسارا فقط مما يتطلب دورات إضافية لعكس الاتجاه"
      }
    ],
    explanation: {
      en: "When an AVL insert triggers imbalance, the subtree grew from h to h+1 and rotation returns it to h, stopping propagation. On delete, a subtree may shrink from h+1 to h, and rotating can keep it at h, propagating upward.",
      ar: "في الإدراج يعيد التدوير الارتفاع إلى ما كان عليه فتتوقف المشكلة، أما في الحذف فقد ينخفض الارتفاع بعد التدوير فيحتاج الأب وما فوقه إلى إعادة موازنة."
    }
  },

  // unit-heaps-priority-queues / sess-hp-build-priority-queue (need: 1)
  {
    id: "V2-T3-014",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "data-structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Lazy Deletion vs Decrease-Key",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In Dijkstra's shortest-path algorithm with a standard binary heap (such as C++ `priority_queue` or Python `heapq`), why do implementations push a new `(dist, v)` pair instead of calling `decreaseKey(v)` in place?",
      ar: "في خوارزمية ديكسترا باستخدام كومة ثنائية قياسية (مثل `priority_queue` أو `heapq`)، لماذا يدفع المبرمجون زوجا جديدا `(dist, v)` بدلا من تعديل `v` في مكانه (`decreaseKey`)؟"
    },
    correct: {
      en: "Heaps lack O(1) lookup, so pushing duplicates and skipping popped stale stays O(E log V)",
      ar: "الكومة بلا فهرس O(1)، فدفع نسخة جديدة وتجاهل المسحوبة القديمة يبقي الزمن O(E log V)"
    },
    distractors: [
      {
        en: "Binary heaps prohibit holding negative edge costs or updating floating keys once array-inserted",
        ar: "تمنع الكومة الثنائية تخزين أوزان سالبة أو تعديل أي مفاتيح عشرية بعد إدراجها بالمصفوفة"
      },
      {
        en: "Pushing duplicate pairs reduces heap memory usage strictly below `V` entries",
        ar: "دفع الأزواج المكررة يخفض استهلاك ذاكرة الكومة ليصبح أقل من `V` عنصر دائما"
      },
      {
        en: "Updating a key in place breaks the array completeness invariant permanently",
        ar: "تعديل قيمة مفتاح في مكانه يكسر خاصية اكتمال الشجرة في المصفوفة نهائيا"
      }
    ],
    explanation: {
      en: "Searching an unordered heap for vertex `v` takes O(V). Lazy deletion pushes the improved distance and checks `if (d > dist[v]) continue;` when popped.",
      ar: "البحث عن العقدة `v` داخل الكومة يكلف O(V)، لذا ندرج المسافة الأحدث ونتجاهل النسخة القديمة عند السحب إذا كانت `d > dist[v]`."
    }
  },

  // unit-heaps-priority-queues / sess-hp-heapsort-tries (need: 1)
  {
    id: "V2-T3-015",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "data-structures",
    topic: "Heaps & Tries",
    subtopic: "Radix Tree Compression",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a Radix Tree (Compressed Trie) cut memory usage compared to a standard character-by-character Trie on long sparse keys?",
      ar: "كيف تقلل شجرة الأساس المضغوطة (Radix Tree) استهلاك الذاكرة مقارنة بـ Trie القياسي حرفا بحرف في المفاتيح الطويلة المتفرقة؟"
    },
    correct: {
      en: "It merges chains of single-child nodes into one edge labeled with a multi-character substring",
      ar: "تدمج سلاسل العقد أحادية الابن في حافة واحدة تحمل مقطعا نصيا من عدة أحرف"
    },
    distractors: [
      {
        en: "It hashes each prefix into a 32-bit integer and discards all character strings",
        ar: "تقوم بتجزئة كل بادئة إلى رقم 32 بت وتتخلص من جميع السلاسل النصية"
      },
      {
        en: "It stores only leaf words in a balanced AVL tree without keeping common prefixes",
        ar: "تخزن الكلمات النهائية فقط في شجرة AVL متوازنة دون الاحتفاظ بالبادئات المشتركة"
      },
      {
        en: "It compresses the alphabet to uppercase ASCII letters so every node has 26 fixed slots",
        ar: "تقلص الأبجدية إلى حروف إنجليزية كبيرة فقط ليكون لكل عقدة 26 خانة ثابتة"
      }
    ],
    explanation: {
      en: "By collapsing non-branching paths into single edges, a Radix Tree bounds internal nodes to at most the number of stored keys rather than total character count.",
      ar: "بدمج المسارات غير المتفرعة في حافة واحدة، يصبح عدد العقد متناسبا مع عدد الكلمات المخزنة لا مجموع أطوالها."
    }
  },

  // unit-graphs-foundations / sess-gr-terminology-dags (need: 2)
  {
    id: "V2-T3-016",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "data-structures",
    topic: "Graph Representations",
    subtopic: "Adjacency List vs Matrix",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "For a sparse graph such as a city road network (`V = 100,000` intersections, `E = 250,000` roads), why is an Adjacency List strongly preferred over an Adjacency Matrix?",
      ar: "في رسم بياني متناثر مثل شبكة طرق (`V = 100,000` تقاطع و`E = 250,000` طريق)، لماذا نفضل قائمة الجوار (Adjacency List) على مصفوفة الجوار؟"
    },
    correct: {
      en: "An Adjacency List uses O(V + E) space instead of O(V^2) and iterates only existing neighbors",
      ar: "تستهلك قائمة الجوار مساحة O(V + E) بدلا من O(V^2) وتمر على الجيران الفعليين فقط"
    },
    distractors: [
      {
        en: "An Adjacency List checks whether an arbitrary pair `(u, v)` has an edge faster in O(1) time",
        ar: "تتحقق قائمة الجوار من وجود حافة بين أي زوج `(u, v)` بشكل أسرع في زمن O(1)"
      },
      {
        en: "An Adjacency Matrix cannot represent undirected graphs or weighted road distances",
        ar: "مصفوفة الجوار لا تستطيع تمثيل الرسوم غير الموجهة أو المسافات الموزونة للطرق"
      },
      {
        en: "An Adjacency List automatically removes cycles during graph construction",
        ar: "تقوم قائمة الجوار بإزالة الدورات تلقائيا أثناء بناء الرسم البياني"
      }
    ],
    explanation: {
      en: "A 100,000 x 100,000 matrix needs 10^10 entries (gigabytes of mostly zeros), whereas an adjacency list stores only O(V + E) entries.",
      ar: "مصفوفة بأبعاد 100,000 في 100,000 تتطلب 10 مليار خانة أغلبها أصفار، بينما تخزن قائمة الجوار O(V + E) فقط."
    }
  },
  {
    id: "V2-T3-017",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "data-structures",
    topic: "Directed Acyclic Graphs",
    subtopic: "Unique Topological Ordering",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When does a Directed Acyclic Graph (DAG) have a UNIQUE valid topological ordering?",
      ar: "متى يمتلك الرسم البياني الموجه اللا دوري (DAG) ترتيبا طوبولوجيا وحيدا لا ثاني له؟"
    },
    correct: {
      en: "When the DAG contains a directed Hamiltonian path visiting all `V` vertices in sequence",
      ar: "عندما يحتوي على مسار هاميلتوني موجه يمر بجميع الرؤوس `V` بالتتابع"
    },
    distractors: [
      {
        en: "Whenever the graph is connected and every vertex has at most two outgoing edges",
        ar: "كلما كان الرسم متصلا وكان لكل رأس حافتان خارجتان على الأكثر"
      },
      {
        en: "Whenever Kahn's algorithm starts with more than one vertex having in-degree zero",
        ar: "عندما تبدأ خوارزمية كان بأكثر من رأس درجة دخوله تساوي صفرا"
      },
      {
        en: "When the total number of edges equals `V - 1` regardless of their directions",
        ar: "عندما يساوي العدد الإجمالي للحواف `V - 1` بغض النظر عن اتجاهاتها"
      }
    ],
    explanation: {
      en: "If consecutive vertices `v_i` and `v_{i+1}` in a topological order lacked a directed edge `v_i -> v_{i+1}`, swapping them would yield a second valid order. Thus a Hamiltonian path must exist.",
      ar: "لو خلا أي زوج متتالي في الترتيب من حافة مباشرة لأمكن تبديلهما وإنتاج ترتيب ثان، لذا وجود مسار يمر بكل الرؤوس شرط لازم وكاف."
    }
  },

  // =========================================================================
  // ALGORITHMS (18)
  // =========================================================================

  // unit-binary-search-foundations / sess-bs-lower-upper (need: 1)
  {
    id: "V2-T3-018",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "algorithms",
    topic: "Binary Search",
    subtopic: "Binary Search on Answer",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why can Binary Search solve optimization problems like 'find the minimum ship capacity to deliver all cargo within D days' even when the cargo weights array is NOT sorted?",
      ar: "لماذا يستطيع البحث الثنائي حل مسائل التحسين مثل 'أقل سعة سفينة لنقل جميع الشحنات خلال D يوما' حتى لو لم تكن مصفوفة الأوزان مرتبة؟"
    },
    correct: {
      en: "The feasibility predicate `canShip(cap)` is monotonic over candidate capacities",
      ar: "دالة التحقق `canShip(cap)` رتيبة على مجال السعات المرشحة"
    },
    distractors: [
      {
        en: "Binary search silently sorts the cargo array in O(log N) before testing capacities",
        ar: "يرتب البحث الثنائي مصفوفة الشحنات ضمنيا في O(log N) قبل اختبار أي سعة"
      },
      {
        en: "Any greedy shipping simulation automatically becomes optimal once days `D` exceed 2",
        ar: "أي محاكاة جشعة للشحن تصبح مثلى تلقائيا بمجرد أن يتجاوز عدد الأيام `D` الرقم 2"
      },
      {
        en: "Dividing the search space guarantees the optimal answer lies at the exact midpoint",
        ar: "تنصيف مجال البحث يضمن وجود الإجابة المثلى عند نقطة المنتصف تماما"
      }
    ],
    explanation: {
      en: "If capacity `C` suffices, every `C' > C` also suffices. Binary searching over `[maxWeight, sumWeights]` finds the smallest `C` where `canShip(C)` flips from `false` to `true`.",
      ar: "إذا نجحت سعة `C` فستنجح كل سعة أكبر منها؛ وهذه الرتابة (`false...false, true...true`) تتيح إيجاد أول `true` بالبحث الثنائي."
    }
  },

  // unit-sorting-foundations / sess-srt-merge-quick (need: 4)
  {
    id: "V2-T3-019",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-merge-quick",
    domain: "algorithms",
    topic: "Sorting Algorithms",
    subtopic: "Sorting Stability",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What property defines a 'stable' sorting algorithm such as Merge Sort?",
      ar: "ما الخاصية التي تميز خوارزمية الترتيب 'المستقرة' (Stable) مثل Merge Sort؟"
    },
    correct: {
      en: "Records with equal keys keep their original relative order from the input",
      ar: "العناصر ذات المفاتيح المتساوية تحافظ على ترتيبها النسبي الأصلي"
    },
    distractors: [
      {
        en: "The algorithm uses strictly O(1) extra memory regardless of input distribution",
        ar: "تستهلك الخوارزمية ذاكرة إضافية O(1) فقط مهما كان توزيع المدخلات"
      },
      {
        en: "Runtime stays constant across sorted, reverse-sorted, and random arrays",
        ar: "يبقى زمن التنفيذ متطابقا تماما للمصفوفات المرتبة والمعكوسة والعشوائية"
      },
      {
        en: "No two adjacent items are ever swapped more than once during the entire pass",
        ar: "لا يتم تبديل أي عنصرين متجاورين أكثر من مرة واحدة طوال التنفيذ"
      }
    ],
    explanation: {
      en: "Stability matters when sorting by multiple columns sequentially (e.g., sort by name, then stably sort by department so names within each department stay ordered).",
      ar: "الاستقرار ضروري عند الترتيب متعدد المعايير، كترتيب الطلاب بالاسم ثم ترتيبهم مستقرا بالقسم فيبقى ترتيب الأسماء محفوظا داخل كل قسم."
    }
  },
  {
    id: "V2-T3-020",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-merge-quick",
    domain: "algorithms",
    topic: "Sorting Algorithms",
    subtopic: "Quicksort vs Merge Sort Practical Speed",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does randomized Quicksort commonly outperform Merge Sort on large in-memory primitive arrays, even though Merge Sort guarantees O(N log N) worst-case time?",
      ar: "لماذا يتفوق Quicksort العشوائي عمليا على Merge Sort في مصفوفات الأعداد الكبيرة داخل الذاكرة رغم أن Merge Sort يضمن O(N log N) في أسوأ حالة؟"
    },
    correct: {
      en: "In-place sequential cache-friendly scans avoiding Merge Sort's O(N) auxiliary buffer",
      ar: "يرتب في المكان بمسح متجاور صديق للكاش ويتجنب حجز مصفوفة مساعدة بحجم الذاكرة `O(N)`"
    },
    distractors: [
      {
        en: "Quicksort executes strictly fewer comparisons than Merge Sort on every input permutation case",
        ar: "ينفذ Quicksort عددا أقل من المقارنات من فرز الدمج في جميع حالات وترتيبات الإدخال الممكنة"
      },
      {
        en: "Merge Sort requires O(N^2) stack frames whenever all array elements are distinct integers",
        ar: "يحتاج Merge Sort إلى O(N^2) من إطارات المكدس عندما تكون العناصر أعدادا مختلفة"
      },
      {
        en: "Quicksort executes completely without recursion by scanning each bit column linearly",
        ar: "ينفذ Quicksort دون أي استدعاء ذاتي عبر مسح كل عمود بتي خطيا"
      }
    ],
    explanation: {
      en: "In-place partitioning keeps memory footprint tiny and maximizes L1/L2 cache line utilization, giving Quicksort smaller constant factors on contiguous RAM arrays.",
      ar: "التقسيم في المكان يستثمر سطور الكاش بكفاءة عالية ويوفر كلفة تخصيص ونسخ الذاكرة الإضافية."
    }
  },
  {
    id: "V2-T3-021",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-merge-quick",
    domain: "algorithms",
    topic: "Sorting Algorithms",
    subtopic: "Counting Inversions via Merge Sort",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When using Merge Sort to count array inversions (`i < j` with `A[i] > A[j]`) in O(N log N), what happens when merging sorted halves `L` and `R` and picking `R[j]` over `L[i]`?",
      ar: "عند استخدام ترتيب الدمج لحساب عدد الانعكاسات (`i < j` و`A[i] > A[j]`) في O(N log N)، ماذا نضيف عند اختيار `R[j]` قبل `L[i]`؟"
    },
    correct: {
      en: "Add `L.length - i` inversions, since every remaining element in `L` is strictly greater than `R[j]`",
      ar: "نضيف `L.length - i` انعكاسا لأن جميع العناصر المتبقية في `L` أكبر من `R[j]`"
    },
    distractors: [
      {
        en: "Add `1` inversion only, because `R[j]` only crosses the single element `L[i]` at the front",
        ar: "نضيف انعكاسا واحدا فقط لأن `R[j]` يتجاوز العنصر الأمامي `L[i]` وحده"
      },
      {
        en: "Add `j + 1` inversions, counting every element already placed from the right half `R`",
        ar: "نضيف `j + 1` انعكاسا لعد جميع العناصر المأخوذة مسبقا من النصف الأيمن `R`"
      },
      {
        en: "Multiply `i * j` to account for all cross-partition pairs discovered in earlier calls",
        ar: "نضرب `i * j` لحساب جميع الأزواج العابرة للتقسيمات في الاستدعاءات السابقة"
      }
    ],
    explanation: {
      en: "Because `L` is sorted ascending, `L[i] > R[j]` implies `L[k] > R[j]` for all `k >= i`, counting a whole batch of split inversions in O(1).",
      ar: "بما أن النصف الأيسر `L` مرتب تصاعديا، فإن تفوق `L[i]` على `R[j]` يعني تفوق كل العناصر التي تلي `i` في `L` عليه أيضا."
    }
  },
  {
    id: "V2-T3-022",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-merge-quick",
    domain: "algorithms",
    topic: "Sorting Algorithms",
    subtopic: "3-Way Quicksort Partitioning",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does 3-way Quicksort (Dutch National Flag partitioning into `< pivot`, `== pivot`, `> pivot`) stay O(N) on arrays of identical keys where standard Lomuto 2-way Quicksort degrades to O(N^2)?",
      ar: "لماذا يحافظ التقسيم الثلاثي في Quicksort (`< pivot`، `== pivot`، `> pivot`) على زمن O(N) عندما تتكرر القيم كلها بينما ينهار تقسيم لوموتو الثنائي إلى O(N^2)؟"
    },
    correct: {
      en: "All elements equal to the pivot are grouped in the middle and excluded from recursive calls",
      ar: "جميع العناصر المساوية للمحور تتجمع في الوسط وتُستبعد نهائيا من الاستدعاءات اللاحقة"
    },
    distractors: [
      {
        en: "It switches automatically to Heapify whenever two adjacent array values compare equal",
        ar: "يتحول تلقائيا إلى خوارزمية Heapify بمجرد تساوي قيمتين متجاورتين"
      },
      {
        en: "It hashes duplicate values out of the array before partitioning and reinserts them afterward",
        ar: "يزيل القيم المكررة بجدول تجزئة قبل التقسيم ثم يعيد حقنها بعد الانتهاء"
      },
      {
        en: "It chooses two pivots simultaneously so both subarrays always shrink by an exact factor of three",
        ar: "يختار محورين معا لتتقسم المصفوفة دائما إلى ثلاثة أثلاث متساوية الحجم"
      }
    ],
    explanation: {
      en: "In 2-way Lomuto partitioning, all equal elements fall on one side of the pivot, shrinking size by just 1 per level. 3-way partitioning removes the entire `== pivot` block in one linear pass.",
      ar: "في التقسيم الثنائي تقع القيم المتساوية في طرف واحد فينقص الحجم بعنصر واحد فقط، أما التقسيم الثلاثي فيعزل كتلة المساوي دفعة واحدة."
    }
  },

  // unit-greedy-foundations / sess-grd-huffman (need: 3)
  {
    id: "V2-T3-023",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Greedy Choice Property",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What property must hold for a Greedy algorithm to guarantee a globally optimal solution without backtracking or evaluating all subproblems?",
      ar: "ما الخاصية اللازمة لضمان أن تؤدي الخوارزمية الجشعة إلى حل أمثل عالميا دون تراجع أو اختبار كل الحالات الفرعية؟"
    },
    correct: {
      en: "A locally optimal choice can always be extended to an optimal global solution",
      ar: "إمكانية استكمال الاختيار الأمثل محليا للوصول إلى حل أمثل عالميا"
    },
    distractors: [
      {
        en: "Every subproblem must overlap heavily so results can be cached inside a 2D memoization table",
        ar: "تداخل جميع المسائل الفرعية بشدة لتخزين نتائجها في جدول برمجة ديناميكية ثنائي الأبعاد"
      },
      {
        en: "The input graph must contain negative edge cycles so shortest paths keep decreasing greedily",
        ar: "احتواء الرسم البياني على دورات ذات أوزان سالبة لتستمر المسارات بالتناقص جشعا"
      },
      {
        en: "Every greedy step must inspect all future branches up to depth `log N` before committing",
        ar: "فحص كل الفروع المستقبلية حتى عمق `log N` قبل حسم كل خطوة جشعة"
      }
    ],
    explanation: {
      en: "Together with optimal substructure, the greedy-choice property means committing to the best local step never locks out the global optimum.",
      ar: "تعني خاصية الاختيار الجشع أنه يوجد دائما حل أمثل عالميا يبدأ بالقرار الأمثل محليا دون ندم."
    }
  },
  {
    id: "V2-T3-024",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Interval Scheduling Criterion",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In the classic Activity Selection problem (maximizing the count of non-overlapping intervals), which greedy sorting rule guarantees an optimal schedule?",
      ar: "في مسألة اختيار الأنشطة الكلاسيكية (تعظيم عدد الفترات غير المتداخلة)، أي معيار ترتيب جشع يضمن الجدول الأمثل؟"
    },
    correct: {
      en: "Pick the next compatible activity with the earliest finish time",
      ar: "اختيار النشاط المتوافق ذي وقت الانتهاء الأبكر"
    },
    distractors: [
      {
        en: "Pick the shortest-duration activity first regardless of where it sits on the timeline",
        ar: "اختيار النشاط الأقصر مدة أولا بغض النظر عن موقعه على خط الزمن"
      },
      {
        en: "Pick the activity with the earliest start time even if it spans across all others",
        ar: "اختيار النشاط ذي البداية الأبكر حتى لو امتد ليغطي بقية الأنشطة كلها"
      },
      {
        en: "Pick the activity that overlaps the fewest total intervals in the unsorted input list",
        ar: "اختيار النشاط الذي يتقاطع مع أقل عدد من الفترات في القائمة الأولية"
      }
    ],
    explanation: {
      en: "Sorting by earliest end time leaves the maximum remaining timeline available for subsequent activities; earliest start, shortest duration, and fewest conflicts all have simple counterexamples.",
      ar: "اختيار النشاط الذي ينتهي أبكر يترك أكبر مساحة زمنية متبقية للأنشطة التالية، بينما تفشل بقية المعايير بأمثلة مضادة."
    }
  },
  {
    id: "V2-T3-025",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Fractional vs 0/1 Knapsack",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does sorting by `value / weight` ratio optimally solve Fractional Knapsack, yet fail on 0/1 Knapsack?",
      ar: "لماذا ينجح الترتيب حسب نسبة `القيمة / الوزن` في حقيبة الظهر الكسرية ويفشل في حقيبة الظهر `0/1`؟"
    },
    correct: {
      en: "Without splitting, high ratio items can leave dead space yielding lower total value",
      ar: "مع منع التجزئة قد يترك أعلى نسبة فراغا ضائعا يعطي قيمة إجمالية أقل من دمج آخر"
    },
    distractors: [
      {
        en: "Discrete 0/1 Knapsack problems permit negative weights inverting floating-point ratio orderings",
        ar: "تسمح حقيبة `0/1` بأوزان عناصر سالبة تعكس ترتيب قسمة القيمة إلى الوزن رياضيا"
      },
      {
        en: "Fractional Knapsack forbids sorting items by value-to-weight in O(N log N) time",
        ar: "تمنع الحقيبة الكسرية ترتيب العناصر حسب النسبة في زمن O(N log N)"
      },
      {
        en: "0/1 Knapsack guarantees every greedy choice fills the knapsack capacity to exactly zero slack",
        ar: "تضمن حقيبة `0/1` أن كل اختيار جشع يملأ السعة دون أي باق صفري"
      }
    ],
    explanation: {
      en: "For capacity 50 with items `(w=10,v=60), (w=20,v=100), (w=30,v=120)`, the greedy ratio pick `(10)+(20)=160` leaves 20 unused, while `(20)+(30)=220` fills capacity completely.",
      ar: "بسعة 50 وعناصر `(10,60), (20,100), (30,120)` يختار الجشع الأول والثاني بمجموع 160، بينما يعطي الثاني والثالث 220 بملء السعة كاملة."
    }
  },

  // unit-dp-foundations / sess-dp-memo-subproblems (need: 2)
  {
    id: "V2-T3-026",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "algorithms",
    topic: "Dynamic Programming",
    subtopic: "1D Rolling Array Iteration Order",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When compressing 0/1 Knapsack DP space from a 2D table to a 1D array `dp[w]`, why MUST the inner capacity loop iterate backward (`w = W` down to `wt[i]`)?",
      ar: "عند ضغط ذاكرة البرمجة الديناميكية لحقيبة `0/1` من جدول ثنائي إلى مصفوفة أحادية `dp[w]`، لماذا يجب أن تسير حلقة السعة تنازليا (`w = W` نزولا إلى `wt[i]`)؟"
    },
    correct: {
      en: "So `dp[w - wt[i]]` still holds the previous row's value and each item is used at most once",
      ar: "لتبقى `dp[w - wt[i]]` محتفظة بقيمة الصف السابق فلا يُستخدم العنصر أكثر من مرة"
    },
    distractors: [
      {
        en: "Ascending loops cannot access index `0` safely without causing an off-by-one overflow",
        ar: "الحلقات التصاعدية لا تستطيع قراءة الفهرس `0` بأمان دون تجاوز حدود المصفوفة"
      },
      {
        en: "Backward loops allow taking unlimited copies of the same item (Unbounded Knapsack)",
        ar: "الحلقات التنازلية تسمح بأخذ عدد غير محدود من نفس العنصر (الحقيبة غير المقيدة)"
      },
      {
        en: "Descending order sorts the final item weights automatically inside `dp`",
        ar: "الترتيب التنازلي يفرز أوزان العناصر النهائية تلقائيا داخل `dp`"
      }
    ],
    explanation: {
      en: "Iterating ascending overwrites `dp[w - wt[i]]` with the current item already included, turning 0/1 Knapsack into Unbounded Knapsack. Iterating downward reads untouched prior-row entries.",
      ar: "السير تصاعديا يقرأ قيما محدثة بالعنصر الحالي نفسه فيحول المسألة لحقيبة غير مقيدة، بينما يقرأ السير التنازلي قيما من الصف السابق فقط."
    }
  },
  {
    id: "V2-T3-027",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "algorithms",
    topic: "Dynamic Programming",
    subtopic: "Acyclic State Dependency DAG",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why must the subproblem dependency graph of any valid Dynamic Programming formulation form a Directed Acyclic Graph (DAG)?",
      ar: "لماذا يجب أن يشكل مخطط اعتماد الحالات الفرعية لأي صياغة برمجة ديناميكية صالحة رسما موجها خاليا من الدورات (DAG)؟"
    },
    correct: {
      en: "A topological order guarantees every subproblem's prerequisites are finalized before it is computed",
      ar: "الترتيب الطوبولوجي يضمن حسم جميع متطلبات أي حالة فرعية قبل حسابها"
    },
    distractors: [
      {
        en: "Dynamic programming tables can only be stored as adjacency lists rather than contiguous arrays",
        ar: "جداول البرمجة الديناميكية لا يمكن تخزينها إلا في قوائم جوار بدلا من المصفوفات المتجاورة"
      },
      {
        en: "Cyclic subproblems always evaluate correctly in one pass if initialized with `-Infinity`",
        ar: "الحالات الدورية تحسب صحيحا دائما في مرور واحد إذا تمت تهيئتها بالقيمة `-Infinity`"
      },
      {
        en: "A DAG guarantees the total number of DP states never exceeds `O(N log N)`",
        ar: "يضمن DAG ألا يتجاوز عدد حالات البرمجة الديناميكية أبدا القيمة `O(N log N)`"
      }
    ],
    explanation: {
      en: "If state A depends on B and B depends on A, neither recursion nor bottom-up tabulation has a valid base order to resolve them without infinite loops or stale values.",
      ar: "إذا اعتمدت الحالة A على B واعتمدت B على A فلن يوجد ترتيب أساس يسبق فيه حساب المتطلبات، مما يسبب دورانا لا نهائيا."
    }
  },

  // unit-graph-traversal-bfs-dfs / sess-ga-dfs-topo (need: 1)
  {
    id: "V2-T3-028",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "algorithms",
    topic: "Graph Traversal",
    subtopic: "Multi-Source BFS",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In an `R x C` grid with `K` exit cells, how does Multi-Source BFS compute the shortest distance from every cell to its nearest exit in a single O(R * C) pass?",
      ar: "في شبكة بأبعاد `R x C` تحتوي `K` مخرجا، كيف يحسب البحث بالعرض متعدد المصادر (Multi-Source BFS) أقصر مسافة من كل خلية إلى أقرب مخرج في مرور واحد O(R * C)؟"
    },
    correct: {
      en: "Push all `K` exit cells into the BFS queue at distance 0 before expanding any neighbors",
      ar: "نضع جميع المخارج `K` في الطابور عند المسافة 0 قبل بدء توسيع أي جيران"
    },
    distractors: [
      {
        en: "Run `K` separate BFS traversals sequentially and take the minimum at each cell in O(K * R * C)",
        ar: "تشغيل `K` عملية BFS منفصلة بالتتالي وأخذ القيمة الصغرى عند كل خلية"
      },
      {
        en: "Sort all exit coordinates lexicographically and launch a single DFS from the median exit",
        ar: "فرز إحداثيات المخارج أبجديا وإطلاق بحث بالعمق DFS وحيد من المخرج الوسيط"
      },
      {
        en: "Initialize the queue with all wall cells so open corridors propagate backward from obstacles",
        ar: "تهيئة الطابور بخلايا الجدران لتنتشر الممرات المفتوحة للخلف انطلاقا من العوائق"
      }
    ],
    explanation: {
      en: "Seeding the queue with all sources at layer 0 behaves identically to adding a virtual super-source connected to each exit by a zero-cost edge, visiting every reachable cell once.",
      ar: "إدخال جميع المصادر في المستوى 0 يكافئ إضافة مصدر افتراضي متصل بها جميعا، فتصل الموجة لكل خلية مرة واحدة من أقرب مخرج."
    }
  },

  // unit-recursion-foundations / sess-rec-trees-divide-conquer (need: 4)
  {
    id: "V2-T3-029",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "algorithms",
    topic: "Recursion & Divide-and-Conquer",
    subtopic: "Tree Height Base Case",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a recursive binary tree height function `return 1 + max(height(left), height(right))`, what should `height(null)` return when height is measured by edges (single node = 0) vs nodes (single node = 1)?",
      ar: "في دالة حساب ارتفاع شجرة ثنائية `return 1 + max(height(left), height(right))`، ماذا يجب أن تعيد `height(null)` إذا قيس الارتفاع بعدد الحواف (عقدة واحدة = 0) مقابل عدد العقد (عقدة واحدة = 1)؟"
    },
    correct: {
      en: "`-1` for edge-based height and `0` for node-based height",
      ar: "`-1` لارتفاع الحواف و`0` لارتفاع العقد"
    },
    distractors: [
      {
        en: "`0` for edge-based height and `+1` for node-based height across all leaf children",
        ar: "`0` لارتفاع الحواف و`+1` لارتفاع العقد عند جميع أبناء الأوراق"
      },
      {
        en: "`+1` for both conventions because every null pointer adds one virtual edge",
        ar: "`+1` في الحالتين لأن كل مؤشر فارغ يضيف حافة افتراضية واحدة"
      },
      {
        en: "`-Infinity` for node-based height so empty left subtrees are ignored completely",
        ar: "`-Infinity` لارتفاع العقد حتى يتم تجاهل الأشجار الفرعية اليسرى الفارغة"
      }
    ],
    explanation: {
      en: "For a leaf node, `1 + max(nullVal, nullVal)` must evaluate to `0` under the edge convention (`nullVal = -1`) or `1` under the node convention (`nullVal = 0`).",
      ar: "للعقدة الورقية يجب أن يعطي التعبير `1 + max(v, v)` القيمة `0` في تعريف الحواف (إذن `v = -1`) أو `1` في تعريف العقد (إذن `v = 0`)."
    }
  },
  {
    id: "V2-T3-030",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "algorithms",
    topic: "Recursion & Divide-and-Conquer",
    subtopic: "Strassen Matrix Multiplication",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does Strassen's Divide-and-Conquer algorithm multiply two `N x N` matrices strictly faster than O(N^3) asymptotically?",
      ar: "كيف تضرب خوارزمية شتراسن (Divide-and-Conquer) مصفوفتين `N x N` أسرع من O(N^3) مقاربيا؟"
    },
    correct: {
      en: "Algebra reduces 8 half-sized recursive products to 7, dropping work to O(N^2.81)",
      ar: "تركيبات جبرية تخفض الضربات النصفية من 8 إلى 7 فينخفض التعقيد إلى `O(N^(log2 7))`"
    },
    distractors: [
      {
        en: "Multiplies strictly diagonal matrix entries and recovers remaining entries via linear column adds",
        ar: "تضرب عناصر القطر الرئيسي للمصفوفة فقط وتستنتج باقي العناصر بالجمع التسلسلي للأعمدة"
      },
      {
        en: "It flattens both matrices into 1D arrays and sorts their entries in O(N^2 log N)",
        ar: "تفرد المصفوفتين إلى مصفوفتين أحاديتين وترتب عناصرهما في O(N^2 log N)"
      },
      {
        en: "It skips zero blocks only when inputs are sparse identity matrices",
        ar: "تتخطى الكتل الصفرية فقط عندما تكون المدخلات مصفوفات وحدة متناثرة"
      }
    ],
    explanation: {
      en: "Standard block multiplication satisfies `T(N) = 8T(N/2) + O(N^2) = O(N^3)`. Reducing recursive calls from 8 to 7 yields `O(N^2.807)`.",
      ar: "التقسيم القياسي يعطي `8T(N/2)` أي `O(N^3)`، وتقليل الاستدعاءات من 8 إلى 7 يخفض الأس إلى `log2(7) ≈ 2.81`."
    }
  },
  {
    id: "V2-T3-031",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "algorithms",
    topic: "Recursion & Divide-and-Conquer",
    subtopic: "Quickselect Expected O(N)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does randomized Quickselect find the `k`-th smallest element in O(N) expected time, unlike Quicksort's O(N log N)?",
      ar: "لماذا يجد Quickselect العشوائي العنصر رقم `k` الأصغر في زمن متوقع O(N) على عكس Quicksort الذي يستغرق O(N log N)؟"
    },
    correct: {
      en: "Recurses ONLY into the single partition holding index `k`: `N + N/2 + N/4 + ... = 2N`!",
      ar: "يستدعي نفسه على القسم الواحد الذي يحتوي `k` فقط: مجموع المتسلسلة `N + N/2 + ... = 2N`!"
    },
    distractors: [
      {
        en: "Quickselect checks only `log N` elements per partition pass instead of scanning the active range",
        ar: "يفحص Quickselect فقط `log N` عنصر في كل تقسيم بدلا من مسح النطاق النشط كاملا"
      },
      {
        en: "Quickselect builds a binary heap in O(1) time before partitioning around the median",
        ar: "يبني Quickselect كومة ثنائية في زمن O(1) قبل التقسيم حول الوسيط"
      },
      {
        en: "Randomized pivots always split the subarray into an empty side and an `(N - 1)` side",
        ar: "المحاور العشوائية تقسم المصفوفة دائما إلى جزء فارغ وجزء بحجم `(N - 1)`"
      }
    ],
    explanation: {
      en: "Quicksort recurses on both sides (`T(N) = 2T(N/2) + N = O(N log N)`). Quickselect discards the other half (`T(N) = T(N/2) + N = O(N)`).",
      ar: "يتفرع Quicksort للجانبين معا، أما Quickselect فيكتفي بالجانب الذي يضم `k` فيتضاءل العمل هندسيا إلى `2N`."
    }
  },
  {
    id: "V2-T3-032",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "algorithms",
    topic: "Recursion & Divide-and-Conquer",
    subtopic: "Tail Call Optimization",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why can an optimizing compiler run a tail-recursive function in O(1) stack space, while `return n * fact(n - 1)` still uses O(N) stack frames?",
      ar: "لماذا يستطيع المترجم تشغيل دالة تكرار ذيلي (Tail-Recursive) بمساحة مكدس O(1)، بينما تستهلك `return n * fact(n - 1)` إطارات بحجم O(N)؟"
    },
    correct: {
      en: "A tail call performs no post-return work, letting the runtime reuse the current stack frame",
      ar: "الاستدعاء الذيلي لا ينفذ أي عملية بعد العودة، مما يسمح بإعادة استخدام إطار المكدس الحالي"
    },
    distractors: [
      {
        en: "Compilers convert every non-tail function into dynamic programming tables on the heap automatically",
        ar: "تحول المترجمات كل دالة غير ذيلية تلقائيا إلى جداول برمجة ديناميكية على الكومة"
      },
      {
        en: "Tail recursion evaluates all multiplication operands concurrently across CPU SIMD lanes",
        ar: "يحسب التكرار الذيلي جميع معاملات الضرب بالتوازي عبر مسارات SIMD في المعالج"
      },
      {
        en: "Non-tail functions pass parameters by global reference instead of using CPU call instructions",
        ar: "الدوال غير الذيلية تمرر معاملاتها كمرجع عام بدلا من استخدام تعليمات استدعاء المعالج"
      }
    ],
    explanation: {
      en: "`n * fact(n - 1)` must keep `n` alive on the stack until the recursive call returns so it can multiply afterward. Tail recursion (`factAcc(n - 1, n * acc)`) returns the callee's result directly, compiling to a jump.",
      ar: "تحتاج `n * fact(n - 1)` للاحتفاظ بقيمة `n` في الإطار حتى عودة الاستدعاء لإجراء الضرب، أما في الذيلية فالحساب يُمرر كمعامل فلا تبقى حاجة للإطار."
    }
  },

  // unit-recursion-foundations / sess-rec-backtracking (need: 3)
  {
    id: "V2-T3-033",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "algorithms",
    topic: "Backtracking",
    subtopic: "Combinations Index Ordering",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When generating all subsets or combinations of size `k` (order ignored), why does the recursive loop iterate `for (i = start; i < n; i++)` and pass `i + 1` instead of looping from `0` with a `used[]` array?",
      ar: "عند توليد التوافيق أو المجموعات الجزئية بحجم `k` (دون اعتبار للترتيب)، لماذا تبدأ الحلقة من `i = start` وتمرر `i + 1` بدلا من البدء من `0` مع مصفوفة `used[]`؟"
    },
    correct: {
      en: "Stepping indices strictly ascending blocks `[1, 2]` / `[2, 1]` duplicate picks",
      ar: "فرض تصاعد الفهارس يمنع توليد نفس المجموعة بترتيب مكرر مثل `[1, 2]` و `[2, 1]`"
    },
    distractors: [
      {
        en: "A standard boolean `used[]` tracking array cannot represent subsets smaller than total `N` items",
        ar: "مصفوفة المتابعة المنطقية `used[]` تعجز برمجيا عن تمثيل أي مجموعات جزئية أصغر من طول `N`"
      },
      {
        en: "Passing `i + 1` sorts unsorted floating-point arrays automatically in O(N)",
        ar: "تمرير `i + 1` يرتب المصفوفات غير المرتبة تلقائيا في زمن O(N)"
      },
      {
        en: "Starting from `0` causes stack overflow even when `N` is less than 5",
        ar: "البدء من `0` يسبب طفح المكدس حتى عندما يكون `N` أصغر من 5"
      }
    ],
    explanation: {
      en: "Each subset has a single canonical increasing index order; restricting future choices to `>= i + 1` visits each subset exactly once.",
      ar: "كل مجموعة جزئية لها تمثيل وحيد بفهارس متزايدة، لذا قصر الخيارات التالية على `i + 1` فأعلى يمنع تكرارها."
    }
  },
  {
    id: "V2-T3-034",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "algorithms",
    topic: "Backtracking",
    subtopic: "Duplicate Skipping at Same Level",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Subsets II on a sorted array like `[1, 2, 2]`, why does `if (i > start && nums[i] === nums[i - 1]) continue;` eliminate duplicate subsets while still allowing `[2, 2]`?",
      ar: "في مسألة Subsets II على مصفوفة مرتبة مثل `[1, 2, 2]`، لماذا يمنع الشرط `if (i > start && nums[i] === nums[i - 1]) continue;` تكرار المجموعات مع السماح بالمجموعة `[2, 2]`؟"
    },
    correct: {
      en: "Skips equal siblings at this level while deeper calls advance cleanly from `start`",
      ar: "يتخطى المكرر بنفس المستوى فقط بينما يتقدم الاستدعاء الأعمق من الفهرس التالي"
    },
    distractors: [
      {
        en: "Pre-scans and erases all duplicate numbers out of input array `nums` completely before recursion",
        ar: "يمسح ويحذف جميع القيم المتكررة من مصفوفة المدخلات `nums` تماما قبل بدء أي استدعاء عودي"
      },
      {
        en: "It skips whenever `nums[i]` appeared anywhere earlier in the global call stack",
        ar: "يتخطى العنصر متى ما ظهر `nums[i]` في أي مستوى سابق ضمن مكدس الاستدعاءات"
      },
      {
        en: "It forces every subset to maintain an even count of identical numbers",
        ar: "يجبر كل مجموعة جزئية على احتواء عدد زوجي من الأرقام المتطابقة"
      }
    ],
    explanation: {
      en: "When `i === start`, the first copy at this depth is chosen (allowing `[2]` and then `[2, 2]` at the next depth). Only `i > start` with `nums[i] === nums[i - 1]` would start an identical sibling subtree.",
      ar: "عند `i === start` نأخذ النسخة الأولى في هذا العمق (مما يتيح أخذ الثانية في العمق التالي لتكوين `[2, 2]`)، أما `i > start` فيعني تكرار نفس الشجرة الفرعية."
    }
  },
  {
    id: "V2-T3-035",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "algorithms",
    topic: "Backtracking",
    subtopic: "N-Queens O(1) Diagonal Sets",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In N-Queens backtracking on an `N x N` chessboard, how can you test diagonal attacks on cell `(r, c)` in O(1) time without scanning previous rows?",
      ar: "في خوارزمية التراجع لـ N-Queens على رقعة `N x N`، كيف تتحقق من تعارض الأقطار للخانة `(r, c)` في زمن O(1) دون مسح الصفوف السابقة؟"
    },
    correct: {
      en: "Track occupied `r - c` values for main diagonals and `r + c` values for anti-diagonals",
      ar: "تتبع القيم المحجوزة `r - c` للأقطار الرئيسية و`r + c` للأقطار المعاكسة"
    },
    distractors: [
      {
        en: "Track `r * c` for main diagonals and `r / (c + 1)` for anti-diagonals inside two sets",
        ar: "تتبع `r * c` للأقطار الرئيسية و`r / (c + 1)` للأقطار المعاكسة في مجموعتين"
      },
      {
        en: "Store every placed queen inside a priority queue ordered by Euclidean distance from `(0, 0)`",
        ar: "تخزين كل ملكة موضوعة في طابور أولوية مرتب حسب المسافة الإقليدية عن `(0, 0)`"
      },
      {
        en: "Check only the four immediately adjacent cells `(r-1, c-1)` and `(r-1, c+1)`",
        ar: "فحص الخانتين المتجاورتين قطريا في الصف السابق مباشرة فقط `(r-1, c-1)` و`(r-1, c+1)`"
      }
    ],
    explanation: {
      en: "Along any top-left-to-bottom-right diagonal, `r - c` is constant; along any top-right-to-bottom-left diagonal, `r + c` is constant. Boolean arrays or bitmasks check both in O(1).",
      ar: "على طول أي قطر رئيسي يظل الفارق `r - c` ثابتا، وعلى طول أي قطر معاكس يظل المجموع `r + c` ثابتا، فيتحقق الفحص بمصفوفة منطقية في O(1)."
    }
  },

  // =========================================================================
  // OOP (4)
  // =========================================================================

  // unit-oop-inheritance-polymorphism / sess-oop-inheritance-composition (need: 4)
  {
    id: "V2-T3-036",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-inheritance-composition",
    domain: "oop",
    topic: "Polymorphism & Inheritance",
    subtopic: "Dynamic Dispatch & Vtable",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When `Shape s = new Circle();` invokes the virtual/overridden method `s.area()`, how does runtime polymorphism select `Circle.area()`?",
      ar: "عند استدعاء الدالة المعاد تعريفها `s.area()` على متغير `Shape s = new Circle();`، كيف يختار تعدد الأشكال وقت التشغيل دالة `Circle.area()`؟"
    },
    correct: {
      en: "Dynamic dispatch resolves the method from the object's runtime type (via vtable/method table)",
      ar: "يحسم الربط الديناميكي الدالة استنادا إلى النوع الفعلي للكائن وقت التشغيل عبر جدول الدوال"
    },
    distractors: [
      {
        en: "The compiler hardcodes `Shape.area()` statically whenever the variable is declared as `Shape`",
        ar: "يثبت المترجم استدعاء `Shape.area()` سكونيا كلما كان المتغير مصرحا من نوع `Shape`"
      },
      {
        en: "The runtime scans every class file on disk alphabetically until it finds a method named `area`",
        ar: "تبحث بيئة التشغيل أبجديا في جميع ملفات الأصناف على القرص عن دالة باسم `area`"
      },
      {
        en: "Overloading inspects the return value after execution and retries the subclass if it differs",
        ar: "التحميل الزائد يفحص القيمة المعادة بعد التنفيذ ويعيد المحاولة على الصنف الفرعي عند الاختلاف"
      }
    ],
    explanation: {
      en: "Even though the static variable type is `Shape`, the underlying instance carries a pointer to `Circle`'s virtual method table, dispatching `Circle.area()` dynamically.",
      ar: "رغم أن النوع السكوني للمرجع هو `Shape`، فإن الكائن الفعلي يحمل مؤشرا لجدول دوال `Circle` فيستدعي نسخته ديناميكيا."
    }
  },
  {
    id: "V2-T3-037",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-inheritance-composition",
    domain: "oop",
    topic: "SOLID & Inheritance",
    subtopic: "Liskov Substitution Principle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does making a mutable `Square` inherit from a mutable `Rectangle` (with independent `setWidth` and `setHeight`) classically violate the Liskov Substitution Principle (LSP)?",
      ar: "لماذا يخرق جعل `Square` قابلة للتعديل ترث من `Rectangle` قابلة للتعديل (بدالتي `setWidth` و`setHeight`) مبدأ استبدال ليسكوف (LSP)؟"
    },
    correct: {
      en: "Code expecting a `Rectangle` assumes changing width preserves height, which `Square` breaks",
      ar: "الشيفرة التي تتعامل مع `Rectangle` تفترض بقاء الارتفاع ثابتا عند تعديل العرض، وهو ما يكسره `Square`"
    },
    distractors: [
      {
        en: "Object-oriented compilers forbid subclasses from overriding more than one setter method",
        ar: "تمنع مترجمات البرمجة كائنية التوجه الأصناف الفرعية من إعادة تعريف أكثر من دالة تعديل واحدة"
      },
      {
        en: "A square cannot compute `width * height` in O(1) without storing a separate radius field",
        ar: "لا يستطيع المربع حساب المساحة `width * height` في O(1) دون تخزين حقل نصف قطر منفصل"
      },
      {
        en: "Inheritance requires the subclass to hold fewer fields in RAM than its superclass",
        ar: "الوراثة تشترط أن يشغل الصنف الفرعي حقولا أقل في الذاكرة من الصنف الأب"
      }
    ],
    explanation: {
      en: "LSP requires a subtype to honor the behavioral invariants of its supertype. If `r.setWidth(5); r.setHeight(4); assert(r.area() == 20);` fails for `Square`, `Square` is not a behavioral substitute for mutable `Rectangle`.",
      ar: "يشترط LSP احترام الصنف الفرعي لثوابت الصنف الأب السلوكية؛ فإذا انكسر تأكيد `area == 20` عند تمرير مربع بدل مستطيل فقد اختل الاستبدال الآمن."
    }
  },
  {
    id: "V2-T3-038",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-inheritance-composition",
    domain: "oop",
    topic: "Inheritance Pitfalls",
    subtopic: "Fragile Base Class Problem",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What is the 'Fragile Base Class' problem when reusing code through class inheritance?",
      ar: "ما مشكلة 'الصنف الأساسي الهش' (Fragile Base Class) عند إعادة استخدام الشيفرة بالوراثة؟"
    },
    correct: {
      en: "Internal changes in a superclass (like whether `addAll` calls `add`) can silently break subclasses",
      ar: "تغييرات داخلية في الصنف الأب (مثل استدعاء `addAll` للدالة `add`) قد تكسر الأصناف الفرعية بصمت"
    },
    distractors: [
      {
        en: "Base classes lose all private fields at runtime unless marked `final` across every package",
        ar: "تفقد الأصناف الأساسية جميع حقولها الخاصة وقت التشغيل ما لم توسم بـ `final`"
      },
      {
        en: "Subclasses cannot instantiate objects unless the base class constructor allocates a heap array",
        ar: "لا تستطيع الأصناف الفرعية إنشاء كائنات ما لم يحجز باني الصنف الأب مصفوفة في الكومة"
      },
      {
        en: "Composition wraps objects in extra pointers that cause stack overflow after two layers",
        ar: "التركيب يغلف الكائنات بمؤشرات إضافية تسبب طفح المكدس بعد طبقتين فقط"
      }
    ],
    explanation: {
      en: "Inheritance couples subclasses to superclass self-call details. For instance, a counting subclass overriding both `add` and `addAll` double-counts if the base `addAll` internally delegates to `add`.",
      ar: "الوراثة تربط الصنف الفرعي بتفاصيل الاستدعاء الداخلي للأب؛ فمثلا قد يحسب عداد في الصنف الفرعي العنصر مرتين إذا غير الأب طريقة عمل `addAll` لتستدعي `add`."
    }
  },
  {
    id: "V2-T3-039",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-inheritance-composition",
    domain: "oop",
    topic: "Design Decisions",
    subtopic: "Abstract Class vs Interface",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In single-inheritance languages like Java or C#, when is an Abstract Class a better fit than an Interface?",
      ar: "في لغات الوراثة الأحادية مثل Java أو #C، متى يكون الصنف المجرد (Abstract Class) أنسب من الواجهة (Interface)؟"
    },
    correct: {
      en: "When closely related subclasses share mutable state and a core template algorithm in a strict IS-A hierarchy",
      ar: "عندما تتشارك أصناف فرعية متقاربة حالة متغيرة ومنطقا أساسيا موحدا ضمن تسلسل IS-A واضح"
    },
    distractors: [
      {
        en: "Whenever unrelated classes like `Invoice`, `Socket`, and `Image` all need a common `Serializable` capability",
        ar: "كلما احتاجت أصناف غير مترابطة مثل `Invoice` و`Socket` و`Image` إلى قدرة مشتركة مثل `Serializable`"
      },
      {
        en: "Whenever a single class needs to implement five independent behavioral contracts simultaneously",
        ar: "كلما احتاج صنف واحد لتنفيذ خمسة عقود سلوكية مستقلة في الوقت نفسه"
      },
      {
        en: "When you want subclasses to have zero shared constructors or protected helper fields",
        ar: "عندما تريد للأصناف الفرعية ألا تشترك في أي بوان أو حقول مساعدة محمية"
      }
    ],
    explanation: {
      en: "Interfaces define capability contracts (`Comparable`, `Closeable`) that any unrelated class can implement multiple of, whereas abstract classes share state, constructors, and invariant template steps across a single family.",
      ar: "الواجهات تعبر عن قدرات يمكن تنفيذ عدة منها في أصناف متباعدة، بينما يجمع الصنف المجرد الحالة المشتركة والهيكل الأساسي لعائلة أصناف واحدة."
    }
  },

  // =========================================================================
  // DISCRETE MATH (12)
  // =========================================================================

  // unit-dm-sets-relations-proofs / sess-dm-relations-functions (need: 4)
  {
    id: "V2-T3-040",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-relations-functions",
    domain: "discrete-math",
    topic: "Functions & Relations",
    subtopic: "Bijective Functions",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which pair of properties makes a function `f: A -> B` a Bijection (invertible one-to-one correspondence)?",
      ar: "أي صفتين معا تجعلان الدالة `f: A -> B` تقابلا (Bijection) قابلا للعكس؟"
    },
    correct: {
      en: "Both injective (one-to-one) and surjective (onto)",
      ar: "متباينة (Injective) وغامرة (Surjective) معا"
    },
    distractors: [
      {
        en: "Symmetric and transitive across every pair of elements in the codomain",
        ar: "متماثلة ومتعدية عبر كل زوج من العناصر في المجال المقابل"
      },
      {
        en: "Reflexive on `A` while leaving at least one element of `B` unmapped",
        ar: "انعكاسية على `A` مع ترك عنصر واحد على الأقل في `B` بلا ارتباط"
      },
      {
        en: "Strictly monotonic over real numbers without requiring every element in `B` to have a preimage",
        ar: "رتيبة تماما على الأعداد الحقيقية دون اشتراط وجود أصل لكل عنصر في `B`"
      }
    ],
    explanation: {
      en: "Injective ensures distinct inputs never collide (`f(x) = f(y) => x = y`), and surjective ensures every element of `B` is hit, guaranteeing a unique inverse `f^-1: B -> A`.",
      ar: "التباين يمنع تصادم مدخلين مختلفين، والغمر يضمن تغطية المجال المقابل كله، فيكون للدالة معكوس وحيد معرف."
    }
  },
  {
    id: "V2-T3-041",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-relations-functions",
    domain: "discrete-math",
    topic: "Relations",
    subtopic: "Equivalence Classes Partition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What structural property do the equivalence classes `[x]` induced by any equivalence relation `~` on a set `S` always satisfy?",
      ar: "ما الخاصية البنيوية التي تحققها دائما صفوف التكافؤ `[x]` الناتجة عن أي علاقة تكافؤ `~` على المجموعة `S`؟"
    },
    correct: {
      en: "They partition `S` into pairwise disjoint non-empty subsets whose union equals `S`",
      ar: "تقسم `S` إلى مجموعات جزئية غير خالية ومنفصلة مثنى مثنى اتحادها يساوي `S`"
    },
    distractors: [
      {
        en: "Every pair of distinct equivalence classes shares exactly one common boundary element",
        ar: "كل صفّي تكافؤ مختلفين يشتركان بالضبط في عنصر حدودي واحد مشترك"
      },
      {
        en: "Every equivalence class contains at least two elements, forbidding singleton classes",
        ar: "كل صف تكافؤ يحوي عنصرين على الأقل ويمنع وجود صفوف أحادية العنصر"
      },
      {
        en: "The classes form a strict linear chain under subset inclusion `[a] subset [b]`",
        ar: "تشكل الصفوف سلسلة خطية صارمة تحت علاقة الاحتواء الجزئي `[a] subset [b]`"
      }
    ],
    explanation: {
      en: "Reflexivity guarantees every element belongs to its own class (non-empty, covering `S`), while symmetry and transitivity force any two overlapping classes to be identical.",
      ar: "الانعكاسية تضمن انتماء كل عنصر لصفه، والتماثل والتعدي يجعلان أي صفين متقاطعين متطابقين تماما، فينتج تجزئة كاملة للمجموعة."
    }
  },
  {
    id: "V2-T3-042",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-relations-functions",
    domain: "discrete-math",
    topic: "Relations",
    subtopic: "Transitive Closure & Reachability",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "If a binary relation `R` on vertices `V` represents direct edges `(u, v)` of a directed graph, what does its transitive closure `R+` represent?",
      ar: "إذا مثلت العلاقة الثنائية `R` على الرؤوس `V` الحواف المباشرة `(u, v)` في رسم موجه، فماذا يمثل انغلاقها المتعدي `R+`؟"
    },
    correct: {
      en: "Every `(u, v)` pair with a directed path from `u` to `v` of length >= 1",
      ar: "كل زوج `(u, v)` يوجد بينهما مسار موجه من `u` إلى `v` بطول >= 1"
    },
    distractors: [
      {
        en: "Only pairs `(u, v)` connected by an undirected edge of weight zero",
        ar: "الأزواج `(u, v)` المتصلة بحافة غير موجهة وزنها صفر فقط"
      },
      {
        en: "The minimum spanning tree edges connecting every vertex in `V`",
        ar: "حواف الشجرة الممتدة الصغرى التي تربط جميع الرؤوس في `V`"
      },
      {
        en: "Only vertices that have zero incoming edges and zero outgoing edges",
        ar: "الرؤوس التي تملك درجة دخول صفرية ودرجة خروج صفرية فقط"
      }
    ],
    explanation: {
      en: "Each composition `R^k` captures paths of length `k`, so the union `R+ = R^1 U R^2 U ... U R^|V|` encodes reachability along one or more directed edges (computed e.g. by Warshall's algorithm).",
      ar: "كل تركيب `R^k` يمثل المسارات بطول `k`، واتحادها يعطي علاقة القابلية للوصول عبر حافة واحدة فأكثر كما تحسبها خوارزمية وارشال."
    }
  },
  {
    id: "V2-T3-043",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-relations-functions",
    domain: "discrete-math",
    topic: "Cardinality & Proofs",
    subtopic: "Cantor Diagonalization Power Set",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Cantor's proof that no surjection `f: S -> P(S)` exists from any set `S` to its power set `P(S)`, what diagonal set `D` produces the contradiction?",
      ar: "في برهان كانتور على عدم وجود دالة غامرة `f: S -> P(S)` من أي مجموعة `S` إلى مجموعة أجزائها `P(S)`، ما المجموعة القطرية `D` التي تصنع التناقض؟"
    },
    correct: {
      en: "`D = { x in S | x not in f(x) }`",
      ar: "`D = { x in S | x not in f(x) }`"
    },
    distractors: [
      {
        en: "`D = { x in S | x in f(x) }`, which can never equal the empty set",
        ar: "`D = { x in S | x in f(x) }`، والتي لا يمكن أن تساوي المجموعة الخالية أبدا"
      },
      {
        en: "The intersection of all non-empty subsets inside `P(S)`",
        ar: "تقاطع جميع المجموعات الجزئية غير الخالية داخل `P(S)`"
      },
      {
        en: "The set of elements in `S` whose image `f(x)` has even finite cardinality",
        ar: "مجموعة العناصر في `S` التي يكون عدد عناصر صورتها `f(x)` زوجيا منتهيا"
      }
    ],
    explanation: {
      en: "If some `d in S` satisfied `f(d) = D`, then `d in D <=> d not in f(d) <=> d not in D`, a contradiction. Thus `D` has no preimage, proving `|P(S)| > |S|`.",
      ar: "لو وجد عنصر `d` يحقق `f(d) = D` للزم `d in D` إذا وفقط إذا لم يكن `d in D`، وهو تناقض يثبت استحالة الغمر."
    }
  },

  // unit-dm-counting-recurrences / sess-dm-pigeonhole-inclusion (need: 4)
  {
    id: "V2-T3-044",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-pigeonhole-inclusion",
    domain: "discrete-math",
    topic: "Combinatorics",
    subtopic: "Basic Pigeonhole Principle",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Using the Pigeonhole Principle, what is the minimum number of people required in a room to guarantee that at least two share the same birth month?",
      ar: "باستخدام مبدأ برج الحمام (Pigeonhole Principle)، ما أقل عدد من الأشخاص في غرفة يضمن اشتراك اثنين على الأقل في شهر الميلاد نفسه؟"
    },
    correct: {
      en: "13 people",
      ar: "13 شخصا"
    },
    distractors: [
      {
        en: "12 people, because twelve months equal twelve distinct buckets",
        ar: "12 شخصا لأن اثني عشر شهرا تقابل اثني عشر صندوقا مختلفا"
      },
      {
        en: "24 people, ensuring every month receives an average of two birthdays",
        ar: "24 شخصا لضمان حصول كل شهر على متوسط ميلادين"
      },
      {
        en: "25 people, because two full cycles of 12 must finish before any collision",
        ar: "25 شخصا لأن دورتين كاملتين من 12 يجب أن تكتمل قبل أي تصادم"
      }
    ],
    explanation: {
      en: "With 12 months (pigeonholes), 12 people could each have a distinct month, but the 13th person must land in an already occupied month.",
      ar: "بوجود 12 شهرا، قد يتوزع 12 شخصا على أشهر مختلفة، لكن الشخص الثالث عشر يضطر حتما لمشاركة أحد الشهور."
    }
  },
  {
    id: "V2-T3-045",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-pigeonhole-inclusion",
    domain: "discrete-math",
    topic: "Combinatorics",
    subtopic: "Generalized Pigeonhole Principle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "If `100` network packets are hashed across `9` server buckets, what minimum count of packets is guaranteed to land in at least one bucket?",
      ar: "إذا وُزعت `100` حزمة شبكة على `9` صناديق خوادم، فما الحد الأدنى المضمون لعدد الحزم في صندوق واحد على الأقل؟"
    },
    correct: {
      en: "`ceil(100 / 9) = 12` packets",
      ar: "`ceil(100 / 9) = 12` حزمة"
    },
    distractors: [
      {
        en: "`floor(100 / 9) = 11` packets, because the extra remainder packet is discarded",
        ar: "`floor(100 / 9) = 11` حزمة لأن الحزمة الفائضة تُهمل من التوزيع"
      },
      {
        en: "`10` packets, because `9 * 10 = 90` leaves at most 10 buckets underloaded",
        ar: "`10` حزم لأن `9 * 10 = 90` يترك بقية الصناديق متوازنة"
      },
      {
        en: "`19` packets, obtained by adding the number of buckets to `10`",
        ar: "`19` حزمة ناتجة عن جمع عدد الصناديق مع العدد `10`"
      }
    ],
    explanation: {
      en: "By the Generalized Pigeonhole Principle, if every bucket held at most 11 packets, the total could be at most `9 * 11 = 99 < 100`. Thus at least one bucket has `ceil(100 / 9) = 12`.",
      ar: "لو احتوى كل صندوق 11 حزمة كحد أقصى لكان المجموع `9 * 11 = 99 < 100`، إذن يوجد صندوق به 12 حزمة على الأقل."
    }
  },
  {
    id: "V2-T3-046",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-pigeonhole-inclusion",
    domain: "discrete-math",
    topic: "Combinatorics",
    subtopic: "3-Set Inclusion-Exclusion",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In the three-set Inclusion-Exclusion formula `|A U B U C| = |A| + |B| + |C| - |A n B| - |A n C| - |B n C| + |A n B n C|`, why is `|A n B n C|` added back at the end?",
      ar: "في صيغة التضمين والاستثناء لثلاث مجموعات، لماذا يُضاف التقاطع الثلاثي `|A n B n C|` في النهاية بعد طرح التقاطعات الثنائية؟"
    },
    correct: {
      en: "Triple-overlap items were added +3x and subtracted -3x (0 left), so add +1x back",
      ar: "العناصر المشتركة بين الثلاث جُمعت 3 وطُرحت 3 (فصار 0) فنعيد إضافتها مرة"
    },
    distractors: [
      {
        en: "Triple-intersection elements appeared strictly once inside `|A|` while completely absent from `|B|` & `|C|`",
        ar: "العناصر المشتركة حُسبت مرة وحيدة في `|A|` فقط ولم تحسب نهائيا في المجموعتين `|B|` و `|C|`"
      },
      {
        en: "Pairwise intersections ignore elements that belong to two sets simultaneously",
        ar: "التقاطعات الثنائية تتجاهل العناصر التي تنتمي إلى مجموعتين في وقت واحد"
      },
      {
        en: "Adding `|A n B n C|` ensures overlapping elements get counted twice in the union",
        ar: "إضافة `|A n B n C|` تضمن عد العناصر المشتركة مرتين داخل الاتحاد النهائي"
      }
    ],
    explanation: {
      en: "An element in `A n B n C` contributes `+1` in each of `|A|, |B|, |C|` (`+3`) and `-1` in each of the 3 pairwise intersections (`-3`), netting `0` until `+ |A n B n C|` restores its count to `1`.",
      ar: "كل عنصر في التقاطع الثلاثي يُجمع ثلاث مرات (+3) ثم يُطرح ثلاث مرات في التقاطعات الثنائية (-3) فيزول أثره حتى نعيد إضافته مرة واحدة."
    }
  },
  {
    id: "V2-T3-047",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-pigeonhole-inclusion",
    domain: "discrete-math",
    topic: "Combinatorics",
    subtopic: "Stars and Bars Counting",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How many non-negative integer solutions `(x1, x2, x3)` satisfy `x1 + x2 + x3 = 10`?",
      ar: "كم عدد الحلول الصحيحة غير السالبة `(x1, x2, x3)` للمعادلة `x1 + x2 + x3 = 10`؟"
    },
    correct: {
      en: "`C(12, 2) = 66`",
      ar: "`C(12, 2) = 66`"
    },
    distractors: [
      {
        en: "`C(10, 3) = 120`, choosing 3 distinct bin positions out of 10 stars",
        ar: "`C(10, 3) = 120` باختيار 3 مواضع مختلفة من أصل 10 نجوم"
      },
      {
        en: "`3^10 = 59049`, assigning each of the 10 identical units independently as labeled balls",
        ar: "`3^10 = 59049` بتوزيع الوحدات العشر ككرات متمايزة مرقمة على 3 خانات"
      },
      {
        en: "`C(9, 2) = 36`, assuming every variable must be strictly positive (`>= 1`)",
        ar: "`C(9, 2) = 36` بافتراض أن كل متغير يجب أن يكون موجبا تماما (`>= 1`)"
      }
    ],
    explanation: {
      en: "By Stars and Bars, distributing `n = 10` identical units into `k = 3` variables uses `k - 1 = 2` dividers among `n + k - 1 = 12` positions: `C(12, 2) = (12 * 11) / 2 = 66`.",
      ar: "بحسب طريقة النجوم والفواصل، نضع فاصلين (`k - 1 = 2`) بين `10 + 3 - 1 = 12` موضعا، أي `C(12, 2) = 66`."
    }
  },

  // unit-dm-counting-recurrences / sess-dm-recurrences-master (need: 4)
  {
    id: "V2-T3-048",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-recurrences-master",
    domain: "discrete-math",
    topic: "Recurrences & Master Theorem",
    subtopic: "Master Theorem Case 2",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Applying the Master Theorem to `T(n) = 2 * T(n / 2) + Theta(n)`, what is the tight asymptotic runtime `T(n)`?",
      ar: "بتطبيق مبرهنة الماستر على العلاقة التكرارية `T(n) = 2 * T(n / 2) + Theta(n)`، ما الحد التقاربي الدقيق لـ `T(n)`؟"
    },
    correct: {
      en: "`Theta(n log n)`",
      ar: "`Theta(n log n)`"
    },
    distractors: [
      {
        en: "`Theta(n)` because each recursive subproblem shrinks cleanly by a factor of two",
        ar: "`Theta(n)` لأن كل مسألة فرعية تتقلص بنصف الحجم في كل مستوى"
      },
      {
        en: "`Theta(n^2)` because combining two halves multiplies their work quadratically",
        ar: "`Theta(n^2)` لأن دمج نصفين يضاعف العمل تربيعيا عند كل خطوة"
      },
      {
        en: "`Theta(log n)` because the recursion tree only reaches depth `log2(n)`",
        ar: "`Theta(log n)` لأن شجرة التكرار لا تتجاوز عمق `log2(n)`"
      }
    ],
    explanation: {
      en: "Here `a = 2, b = 2`, so `n^(log_b a) = n^1 = n`. Since `f(n) = Theta(n)` matches `n^(log_b a)`, Master Theorem Case 2 gives `Theta(n log n)` (equal `Theta(n)` work across all `log n` levels).",
      ar: "هنا `n^(log_2 2) = n` وهو يساوي تكلفة الدمج `Theta(n)`، فالحالة الثانية من مبرهنة الماستر تعطي `Theta(n log n)`."
    }
  },
  {
    id: "V2-T3-049",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-recurrences-master",
    domain: "discrete-math",
    topic: "Recurrences & Master Theorem",
    subtopic: "Master Theorem Case 1 Leaf Dominated",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In `T(n) = 4 * T(n / 2) + Theta(n)`, why is `T(n) = Theta(n^2)` instead of `Theta(n log n)`?",
      ar: "في العلاقة `T(n) = 4 * T(n / 2) + Theta(n)`، لماذا تساوي `T(n) = Theta(n^2)` بدلا من `Theta(n log n)`؟"
    },
    correct: {
      en: "`n^(log_2 4) = n^2` polynomially dominates `f(n) = n`, concentrating total work at the tree leaves",
      ar: "المقدار `n^(log_2 4) = n^2` يتفوق حدوديا على `f(n) = n` فيتركز معظم العمل في الأوراق"
    },
    distractors: [
      {
        en: "The linear work `Theta(n)` at the root dominates all subproblems combined across lower levels",
        ar: "العمل الخطي `Theta(n)` عند الجذر يفوق مجموع كل المستويات السفلى مجتمعة"
      },
      {
        en: "Master Theorem Case 2 always multiplies the combine step `n` by `n` whenever `a > 2`",
        ar: "الحالة الثانية من المبرهنة تضرب دائما خطوة الدمج `n` في `n` كلما كان `a > 2`"
      },
      {
        en: "Four recursive branches double the height of the recursion tree to `2 * n` levels",
        ar: "أربعة فروع متكررة تضاعف ارتفاع شجرة الاستدعاء ليصبح `2 * n` مستوى"
      }
    ],
    explanation: {
      en: "Each level doubles work (`n, 2n, 4n, ..., n^2`). Because `f(n) = O(n^(2 - epsilon))`, Case 1 applies and the geometric sum is dominated by its `4^(log2 n) = n^2` leaves.",
      ar: "يزداد العمل في كل مستوى إلى الضعف ليصل عند الأوراق إلى `n^2` التي تهيمن على المجموع الكلي وفق الحالة الأولى."
    }
  },
  {
    id: "V2-T3-050",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-recurrences-master",
    domain: "discrete-math",
    topic: "Recurrences & Master Theorem",
    subtopic: "Master Theorem Case 3 Root Dominated",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "For `T(n) = 2 * T(n / 2) + Theta(n^2)`, which part of the recursion tree dominates the total runtime?",
      ar: "في العلاقة `T(n) = 2 * T(n / 2) + Theta(n^2)`، أي جزء من شجرة التكرار يهيمن على الزمن الكلي؟"
    },
    correct: {
      en: "The root's combine work `Theta(n^2)` dominates, yielding `T(n) = Theta(n^2)`",
      ar: "عمل الجذر `Theta(n^2)` يهيمن على المجموع فيكون الناتج `T(n) = Theta(n^2)`"
    },
    distractors: [
      {
        en: "The leaf count `n^(log_2 2) = n` dominates, yielding `T(n) = Theta(n)`",
        ar: "عدد الأوراق `n^(log_2 2) = n` يهيمن فيكون الناتج `T(n) = Theta(n)`"
      },
      {
        en: "All `log n` levels contribute equally, yielding `T(n) = Theta(n^2 log n)`",
        ar: "تساهم جميع المستويات `log n` بالتساوي فيكون الناتج `T(n) = Theta(n^2 log n)`"
      },
      {
        en: "The Master Theorem cannot evaluate recurrences where `f(n)` grows faster than `n`",
        ar: "مبرهنة الماستر لا تنطبق على أي علاقة تنمو فيها `f(n)` أسرع من `n`"
      }
    ],
    explanation: {
      en: "Level costs shrink geometrically (`n^2`, `n^2 / 2`, `n^2 / 4`, ...), and since the regularity condition `2(n/2)^2 <= c * n^2` holds for `c = 1/2 < 1`, Case 3 gives `Theta(n^2)`.",
      ar: "تتناقص تكلفة المستويات هندسيا (`n^2, n^2/2, n^2/4`) مع تحقق شرط الانتظام، لذا تهيمن تكلفة الجذر وفق الحالة الثالثة."
    }
  },
  {
    id: "V2-T3-051",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-recurrences-master",
    domain: "discrete-math",
    topic: "Linear Recurrences",
    subtopic: "Repeated Characteristic Root",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When solving `a_n = 4 * a_{n-1} - 4 * a_{n-2}`, its characteristic equation `r^2 - 4r + 4 = (r - 2)^2 = 0` has a double root `r = 2`. What is the general closed-form template?",
      ar: "عند حل العلاقة `a_n = 4 * a_{n-1} - 4 * a_{n-2}`، للمعادلة المميزة `(r - 2)^2 = 0` جذر مضاعف `r = 2`. ما القالب العام للحل المغلق؟"
    },
    correct: {
      en: "`a_n = (A + B * n) * 2^n`",
      ar: "`a_n = (A + B * n) * 2^n`"
    },
    distractors: [
      {
        en: "`a_n = A * 2^n + B * (-2)^n`",
        ar: "`a_n = A * 2^n + B * (-2)^n`"
      },
      {
        en: "`a_n = A * 2^n + B * 4^n`",
        ar: "`a_n = A * 2^n + B * 4^n`"
      },
      {
        en: "`a_n = (A + B) * 2^n`, needing only one constant",
        ar: "`a_n = (A + B) * 2^n` بمجهول واحد فقط"
      }
    ],
    explanation: {
      en: "For a characteristic root `r` of multiplicity 2, `r^n` and `n * r^n` form two linearly independent basis solutions, giving `(A + B * n) * 2^n` to match any two initial conditions `a_0, a_1`.",
      ar: "عند تكرر الجذر `r` مرتين، تكون `r^n` و`n * r^n` مستقلتين خطيا فيصاغ الحل العام `(A + B * n) * 2^n` لاستيفاء الشرطين الابتدائيين."
    }
  },

  // =========================================================================
  // MISC TOPUPS (23)
  // =========================================================================

  // unit-arrays-foundations / sess-arr-strings-immutability (need: 2)
  {
    id: "V2-T3-052",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "programming-foundations",
    topic: "Strings & Memory",
    subtopic: "Null-Terminated vs Length-Prefixed Strings",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does `strlen(s)` on a C null-terminated `char*` take O(N) time, whereas reading `s.length` in Java or `len(s)` in Python takes O(1)?",
      ar: "لماذا يستغرق قياس طول النص `strlen(s)` في لغة C زمن O(N) بينما يستغرق `s.length` في Java أو `len(s)` في Python زمن O(1)؟"
    },
    correct: {
      en: "C scans for `'\\0'` sentinel bytes; managed strings store explicit length upfront",
      ar: "تمسح C الذاكرة حتى بايت النهاية `'\\0'`، واللغات المدارة تحفظ الطول مسبقا بحقل مخصص"
    },
    distractors: [
      {
        en: "Standard C compilers split literal ASCII strings into scattered non-contiguous linked-list heap nodes",
        ar: "تحجز لغة C السلاسل النصية في عقد مترابطة مبعثرة تفتقر للعناوين المتجاورة في الذاكرة"
      },
      {
        en: "Python and Java recompute the length in hardware using a parallel GPU string counter",
        ar: "تعيد Python وJava حساب الطول في العتاد عبر عداد نصوص متواز في معالج الرسوميات"
      },
      {
        en: "C forbids storing any integer metadata on the stack or heap alongside character arrays",
        ar: "تمنع C تخزين أي بيانات عددية وصفية في المكدس أو الكومة بجانب مصفوفات الحروف"
      }
    ],
    explanation: {
      en: "Null-terminated C strings save a length integer per string at the cost of linear `strlen` scans and risk of buffer over-reads if `'\\0'` is missing.",
      ar: "النصوص المنتهية بالصفر توفر بايتات الطول لكنها تضطر لمسح النص كاملا لمعرفة طوله وتكون عرضة لتجاوز القراءة إذا فُقد `'\\0'`."
    }
  },
  {
    id: "V2-T3-053",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "programming-foundations",
    topic: "Strings & Immutability",
    subtopic: "In-Place Two-Pointer Reversal",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why can C++ reverse a `std::string` in place with O(1) extra space using two pointers, while Python `str` or Java `String` must allocate a new buffer?",
      ar: "لماذا تستطيع C++ عكس `std::string` في المكان بمساحة إضافية O(1) بمؤشرين، بينما تحتاج Python `str` أو Java `String` لحجز ذاكرة جديدة؟"
    },
    correct: {
      en: "C++ `std::string` owns mutable chars; Python `str` & Java `String` are immutable",
      ar: "`std::string` يمتلك ذاكرة حروف قابلة للتعديل، بينما `str` و `String` غير قابلة للتعديل"
    },
    distractors: [
      {
        en: "Both Java and Python disallow accessing single string characters by index inside sequential loops",
        ar: "تمنع لغتا Java و Python الوصول للفهرس الفردي أو قراءة حرف من النص داخل الحلقات التكرارية"
      },
      {
        en: "C++ stores `std::string` characters inside linked-list nodes whose links swap in O(1)",
        ar: "تخزن C++ أحرف `std::string` في عقد مترابطة تتبدل روابطها في O(1)"
      },
      {
        en: "Two-pointer swapping only functions correctly on fixed-length 7-bit ASCII arrays",
        ar: "التبديل بمؤشرين لا يعمل صحيحا إلا على مصفوفات ASCII ثابتة الطول ذات 7 بتات"
      }
    ],
    explanation: {
      en: "Immutability protects shared references and hash caching, so reversing a Python or Java string requires building a new char buffer or list and joining it.",
      ar: "عدم قابلية التعديل يحمي المراجع المشتركة وقيم التجزئة المخزنة، لذا يتطلب العكس إنشاء مخزن جديد."
    }
  },

  // unit-arrays-foundations / sess-arr-matrices-traversal (need: 4)
  {
    id: "V2-T3-054",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "programming-foundations",
    topic: "Matrices & Arrays",
    subtopic: "Row-Major 2D to 1D Mapping",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When flattening an `R x C` matrix (`R` rows, `C` columns, 0-indexed) into a 1D array in row-major order, which 1D index corresponds to cell `(r, c)`?",
      ar: "عند فرد مصفوفة بأبعاد `R x C` (`R` صفوف و`C` أعمدة، تبدأ من 0) إلى مصفوفة أحادية بترتيب الصفوف (Row-Major)، أي فهرس يطابق الخلية `(r, c)`؟"
    },
    correct: {
      en: "`r * C + c`",
      ar: "`r * C + c`"
    },
    distractors: [
      {
        en: "`c * R + r`",
        ar: "`c * R + r`"
      },
      {
        en: "`r * R + c`",
        ar: "`r * R + c`"
      },
      {
        en: "`(r + c) * C`",
        ar: "`(r + c) * C`"
      }
    ],
    explanation: {
      en: "Each complete row holds `C` elements, so skipping `r` full rows advances `r * C` slots before adding column offset `c`. (Note `c * R + r` is column-major order.)",
      ar: "كل صف كامل يحوي `C` عنصرا، فتخطي `r` صفوف يقفز `r * C` خانة ثم نضيف إزاحة العمود `c`."
    }
  },
  {
    id: "V2-T3-055",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "programming-foundations",
    topic: "Matrices & Arrays",
    subtopic: "In-Place 90-Degree Rotation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which two in-place operations rotate a square `N x N` matrix 90 degrees clockwise using O(1) extra space?",
      ar: "أي عمليتين في المكان تدوران مصفوفة مربعة `N x N` بمقدار 90 درجة مع عقارب الساعة بذاكرة إضافية O(1)؟"
    },
    correct: {
      en: "Transpose across the main diagonal, then reverse each row",
      ar: "تدوير المصفوفة (Transpose) حول القطر الرئيسي ثم عكس كل صف"
    },
    distractors: [
      {
        en: "Reverse each row first, then swap only the main-diagonal elements with the anti-diagonal",
        ar: "عكس كل صف أولا ثم تبديل عناصر القطر الرئيسي مع عناصر القطر المعاكس فقط"
      },
      {
        en: "Transpose across the main diagonal, then reverse every column top-to-bottom",
        ar: "تدوير المصفوفة حول القطر الرئيسي ثم عكس كل عمود من الأعلى للأسفل"
      },
      {
        en: "Sort every row ascending and then shift all columns cyclically right by one position",
        ar: "فرز كل صف تصاعديا ثم إزاحة جميع الأعمدة دائريا نحو اليمين خانة واحدة"
      }
    ],
    explanation: {
      en: "Transposing sends `(r, c)` to `(c, r)`, and reversing each row maps `(c, r)` to `(c, N - 1 - r)`, which is the exact 90-degree clockwise coordinate formula. (Reversing columns instead rotates 90 degrees counter-clockwise.)",
      ar: "الـ Transpose ينقل `(r, c)` إلى `(c, r)`، وعكس كل صف ينقله إلى `(c, N - 1 - r)` وهو التدوير 90 درجة مع عقارب الساعة."
    }
  },
  {
    id: "V2-T3-056",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "programming-foundations",
    topic: "Matrices & Arrays",
    subtopic: "Spiral Traversal Boundary Guards",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In spiral-order matrix traversal shrinking `top`, `bottom`, `left`, and `right` bounds each loop, why check `if (top <= bottom)` before sweeping the bottom row right-to-left?",
      ar: "في المرور الحلزوني على مصفوفة مع تقليص الحدود `top` و`bottom` و`left` و`right`، لماذا نفحص `if (top <= bottom)` قبل مسح الصف السفلي من اليمين لليسار؟"
    },
    correct: {
      en: "On odd-row rectangles, the top left-to-right pass may have already consumed that final middle row",
      ar: "في المصفوفات ذات الصفوف الفردية قد يكون المسح العلوي قد زار الصف الأوسط الوحيد مسبقا"
    },
    distractors: [
      {
        en: "Array indexing becomes negative whenever `left` exceeds zero on square matrices",
        ar: "تتحول فهارس المصفوفة إلى قيم سالبة كلما تجاوز `left` الصفر في المصفوفات المربعة"
      },
      {
        en: "Without that guard, the top-to-bottom right column pass skips the last corner element",
        ar: "بدون هذا الفحص يتخطى مسح العمود الأيمن العنصر الركني الأخير من الطبقة"
      },
      {
        en: "It automatically transposes odd-dimension matrices into square grids before finishing",
        ar: "يقوم بتحويل المصفوفات فردية الأبعاد تلقائيا إلى شبكات مربعة قبل الانتهاء"
      }
    ],
    explanation: {
      en: "After traversing the top row and incrementing `top++`, `top` can surpass `bottom` on a `1 x M` final strip. Sweeping the bottom row without checking `top <= bottom` would duplicate those cells.",
      ar: "بعد مسح الصف العلوي وزيادة `top++`، إذا لم يبق سوى صف واحد سيتجاوز `top` الحد `bottom`؛ وبدون الفحص سيعاد مسح الصف نفسه عكسيا."
    }
  },
  {
    id: "V2-T3-057",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "programming-foundations",
    topic: "Matrices & Arrays",
    subtopic: "2D Prefix Sum Submatrix Query",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Given a 1-padded 2D prefix sum matrix `P` where `P[r][c]` equals the sum of cells from `(0, 0)` to `(r - 1, c - 1)`, which formula computes the rectangle sum from `(r1, c1)` to `(r2, c2)` inclusive in O(1)?",
      ar: "بفرض مصفوفة مجاميع بادئة ثنائية `P` (حيث `P[r][c]` مجموع الخلايا من `(0, 0)` إلى `(r - 1, c - 1)`)، أي معادلة تحسب مجموع المستطيل من `(r1, c1)` إلى `(r2, c2)` في زمن O(1)؟"
    },
    correct: {
      en: "`P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]`",
      ar: "`P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]`"
    },
    distractors: [
      {
        en: "`P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] - P[r1][c1]`",
        ar: "`P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] - P[r1][c1]`"
      },
      {
        en: "`P[r2 + 1][c2 + 1] - P[r1][c1]`",
        ar: "`P[r2 + 1][c2 + 1] - P[r1][c1]`"
      },
      {
        en: "`P[r2][c2] - P[r1 + 1][c2] - P[r2][c1 + 1] + P[r1 + 1][c1 + 1]`",
        ar: "`P[r2][c2] - P[r1 + 1][c2] - P[r2][c1 + 1] + P[r1 + 1][c1 + 1]`"
      }
    ],
    explanation: {
      en: "Subtracting the top strip `P[r1][c2 + 1]` and left strip `P[r2 + 1][c1]` removes the top-left corner `P[r1][c1]` twice, so inclusion-exclusion adds `+ P[r1][c1]` back.",
      ar: "طرح الشريط العلوي والشريط الأيسر يحذف الزاوية العليا اليسرى `P[r1][c1]` مرتين، لذا نعيد جمعها مرة واحدة وفق مبدأ التضمين والاستثناء."
    }
  },

  // unit-functions-foundations / sess-fn-pure-closures (need: 1)
  {
    id: "V2-T3-058",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "programming-foundations",
    topic: "Functions & Closures",
    subtopic: "Loop Variable Capture",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In JavaScript, why does `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);` print `3, 3, 3`, whereas replacing `var` with `let` prints `0, 1, 2`?",
      ar: "في JavaScript، لماذا تطبع `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);` القيم `3, 3, 3`، بينما استبدال `var` بـ `let` يطبع `0, 1, 2`؟"
    },
    correct: {
      en: "`var` binds one shared function variable (`3` by timeout); `let` captures a fresh variable per loop",
      ar: "`var` تشترك بمتغير واحد يصير `3` قبل التنفيذ، بينما تنشئ `let` نسخة مستقلة بكل دورة"
    },
    distractors: [
      {
        en: "`let` automatically freezes numeric variables as compile-time constants that cannot increment",
        ar: "تجمد `let` المتغيرات العددية تلقائيا كثوابت وقت الترجمة لا تقبل الزيادة"
      },
      {
        en: "`setTimeout` copies primitive values immediately when invoked with `let`, ignoring closure scope",
        ar: "تنسخ `setTimeout` القيم الأولية فورا عند استخدام `let` متجاهلة نطاق الإغلاق"
      },
      {
        en: "`var` executes the three callbacks synchronously in reverse order after the loop terminates",
        ar: "تنفذ `var` الدوال الثلاث تزامنيا بترتيب عكسي بعد انتهاء الحلقة مباشرة"
      }
    ],
    explanation: {
      en: "Closures capture variable bindings, not snapshots of primitive values. With `var`, all three arrow functions reference the single `i` whose final value after the loop is `3`.",
      ar: "الدالة المغلقة تلتقط المتغير (الربط) لا نسخة من قيمته اللحظية؛ فمع `var` تشير الدوال الثلاث إلى `i` نفسها بعد انتهاء الحلقة عند `3`."
    }
  },

  // unit-memory-foundations / sess-mem-leaks-sanitizers (need: 4)
  {
    id: "V2-T3-059",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "programming-foundations",
    topic: "Memory Management",
    subtopic: "Double Free Corruption",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In C/C++, what occurs if `free(ptr)` (or `delete ptr`) is called twice on the same non-null heap pointer?",
      ar: "في لغتي C وC++، ما الذي يحدث عند استدعاء `free(ptr)` أو `delete ptr` مرتين على نفس مؤشر الكومة غير الفارغ؟"
    },
    correct: {
      en: "Heap metadata corruption and undefined behavior (crashes or exploitable memory bugs)",
      ar: "تلف البيانات الوصفية للكومة وسلوك غير معرف (انهيار أو ثغرة أمنية)"
    },
    distractors: [
      {
        en: "The allocator silently ignores the second `free` call as a guaranteed safe no-op",
        ar: "يتجاهل مخصص الذاكرة الاستدعاء الثاني بصمت كعملية آمنة لا تفعل شيئا"
      },
      {
        en: "The pointer automatically reallocates twice its original byte capacity on the stack",
        ar: "يعيد المؤشر حجز ضعف سعته الأصلية بالبايت تلقائيا داخل المكدس"
      },
      {
        en: "The compiler converts the second release into a zero-initialization `memset` call",
        ar: "يحول المترجم التحرير الثاني إلى دالة `memset` لتصفير البايتات بأمان"
      }
    ],
    explanation: {
      en: "Double-free corrupts the allocator's internal free list (e.g., inserting the same chunk twice). Setting `ptr = NULL` right after `free(ptr)` prevents accidental double-frees via that pointer.",
      ar: "التحرير المزدوج يفسد قائمة الكتل الحرة لدى المخصص (وقد يتيح إعادة تخصيص نفس الكتلة مرتين)، لذا يُنصح بتصفير المؤشر فورا بعد التحرير."
    }
  },
  {
    id: "V2-T3-060",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "programming-foundations",
    topic: "Memory Management",
    subtopic: "Reference Counting Cycles",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why can `std::shared_ptr` (or pure reference counting) still leak memory when object `A` owns a `shared_ptr` to `B` and `B` owns a `shared_ptr` back to `A`?",
      ar: "لماذا قد يتسرب الذاكرة مع `std::shared_ptr` (أو عد المراجع الصرف) عندما يمتلك الكائن `A` مؤشر `shared_ptr` إلى `B` ويمتلك `B` مؤشرا مشابها إلى `A`؟"
    },
    correct: {
      en: "Their reference counts stay at 1 even when unreachable externally, which `std::weak_ptr` breaks",
      ar: "يبقى عداد المراجع لكليهما مساويا 1 حتى بعد انقطاع المراجع الخارجية، ويحلها `std::weak_ptr`"
    },
    distractors: [
      {
        en: "`std::shared_ptr` never increments its reference counter when copied between heap structures",
        ar: "لا يزيد `std::shared_ptr` عداد المراجع أبدا عند نسخه بين هياكل الكومة"
      },
      {
        en: "Mutual references force the OS kernel to pin both objects in read-only virtual memory pages",
        ar: "المراجع المتبادلة تجبر نواة النظام على تثبيت الكائنين في صفحات ذاكرة للقراءة فقط"
      },
      {
        en: "Using `std::unique_ptr` on both sides allows two objects to share full joint ownership safely",
        ar: "استخدام `std::unique_ptr` في الطرفين يتيح للكائنين تشارك الملكية الكاملة بأمان"
      }
    ],
    explanation: {
      en: "In a strong cycle `A <-> B`, neither refcount drops to 0 when stack handles go out of scope. Breaking one direction with non-owning `std::weak_ptr` allows clean destruction.",
      ar: "في الدورة القوية لا ينخفض العداد إلى صفر أبدا عند خروج المؤشرات الخارجية، لذا نكسر أحد الاتجاهين بمؤشر ضعيف `weak_ptr` لا يرفع العداد."
    }
  },
  {
    id: "V2-T3-061",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "programming-foundations",
    topic: "Sanitizers & Debugging",
    subtopic: "UBSan vs AddressSanitizer",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which category of C/C++ bugs does UndefinedBehaviorSanitizer (`-fsanitize=undefined`) specifically detect that AddressSanitizer (`-fsanitize=address`) does not target?",
      ar: "أي فئة من أخطاء C/C++ يكشفها UndefinedBehaviorSanitizer (`-fsanitize=undefined`) تحديدا ولا يستهدفها AddressSanitizer؟"
    },
    correct: {
      en: "Signed int overflow, bad bit-shifts, `/ 0`, and unaligned pointer accesses",
      ar: "طفح المؤشر الصحيح، الإزاحة غير الصالحة، القسمة على صفر، وعدم محاذاة المؤشر"
    },
    distractors: [
      {
        en: "Unclosed client TCP network sockets left open across process termination when handling kernel `SIGTERM`",
        ar: "مقابس شبكة TCP غير المغلقة لدى العميل التي تبقى مفتوحة عند تلقي العملية إشارة `SIGTERM`"
      },
      {
        en: "Heap memory leaks caused by forgetting `free()` on dynamically allocated strings",
        ar: "تسريبات ذاكرة الكومة الناتجة عن نسيان `free()` للسلاسل النصية المخصصة ديناميكيا"
      },
      {
        en: "Slow O(N^2) nested loops that exceed algorithmic time limits on large datasets",
        ar: "الحلقات المتداخلة البطيئة O(N^2) التي تتجاوز المهلة الزمنية على البيانات الكبيرة"
      }
    ],
    explanation: {
      en: "ASan targets spatial/temporal memory errors (out-of-bounds, use-after-free, leaks), whereas UBSan instruments arithmetic and language UB rules like signed overflow and invalid shifts.",
      ar: "يركز ASan على أخطاء حدود الذاكرة وزمن حياتها، بينما يفحص UBSan السلوك غير المعرف في الحسابات والأنواع مثل طفح الصحيح المؤشر."
    }
  },
  {
    id: "V2-T3-062",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "programming-foundations",
    topic: "Sanitizers & Debugging",
    subtopic: "ASan vs Valgrind Performance Model",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does AddressSanitizer (`-fsanitize=address`) typically run only ~2x slower than normal code while Valgrind Memcheck often runs ~10-20x slower?",
      ar: "لماذا يبطئ AddressSanitizer التنفيذ بنحو ضعفين فقط غالبا بينما يبطئه Valgrind Memcheck بنحو 10 إلى 20 ضعفا؟"
    },
    correct: {
      en: "ASan compiles shadow-memory checks into binaries; Valgrind JIT-translates at runtime",
      ar: "ASan يحقن فحوصات ذاكرة الظل وقت الترجمة؛ و Valgrind يترجم تعليمات الآلة ديناميكيا"
    },
    distractors: [
      {
        en: "Valgrind catches heap overruns by logging every memory write inside an external SQL disk table",
        ar: "يكتشف Valgrind تجاوز الكومة عبر كتابة وحفظ كل بايت في جدول قاعدة بيانات خارجية على القرص"
      },
      {
        en: "ASan skips checking all stack arrays and global variables to avoid touching shadow RAM",
        ar: "يتجاهل ASan فحص مصفوفات المكدس والمتغيرات العامة لتجنب استخدام ذاكرة الظل"
      },
      {
        en: "Valgrind runs exclusively on single-core 8-bit microcontrollers lacking hardware MMU",
        ar: "يعمل Valgrind حصريا على متحكمات 8 بت أحادية النواة تفتقر لوحدة إدارة الذاكرة"
      }
    ],
    explanation: {
      en: "Because Valgrind works on already-compiled binaries without recompilation, it runs a synthetic CPU via dynamic binary instrumentation. ASan requires recompiling but maps 8 bytes to 1 shadow byte natively.",
      ar: "يعمل Valgrind على الملف التنفيذي دون إعادة ترجمة عبر محاكاة وتعديل الشيفرة الثنائية لحظيا، بينما يدمج المترجم فحوصات ASan مباشرة في التعليمات الأصلية."
    }
  },

  // unit-data-representation-foundations / sess-drep-number-systems (need: 3)
  {
    id: "V2-T3-063",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "computer-architecture",
    topic: "Number Systems",
    subtopic: "Octal Unix Permissions",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In Unix permissions like `chmod 754`, why does a single octal digit (`0` through `7`) map cleanly to read, write, and execute (`rwx`) permissions?",
      ar: "في أذونات Unix مثل `chmod 754`، لماذا يمثل كل رقم ثماني (`0` إلى `7`) مجموعة صلاحيات القراءة والكتابة والتنفيذ (`rwx`) بدقة؟"
    },
    correct: {
      en: "One octal digit represents 3 bits: `4 (r) + 2 (w) + 1 (x)`",
      ar: "الرقم الثماني الواحد يمثل 3 بتات: `4 (r) + 2 (w) + 1 (x)`"
    },
    distractors: [
      {
        en: "Each octal digit compresses 8 ASCII characters into a single byte",
        ar: "كل رقم ثماني يضغط 8 محارف ASCII داخل بايت واحد"
      },
      {
        en: "Base-8 arithmetic forces execute permission to always remain disabled on binary files",
        ar: "الحساب بالأساس 8 يجبر صلاحية التنفيذ على البقاء معطلة في الملفات الثنائية"
      },
      {
        en: "Octal digits represent 4 bits each, leaving one extra parity bit per user group",
        ar: "الأرقام الثمانية تمثل 4 بتات لكل خانة مع بت تكافؤ إضافي لكل مجموعة"
      }
    ],
    explanation: {
      en: "Since `2^3 = 8`, every octal digit maps 1-to-1 onto a 3-bit mask (`r=100_2=4`, `w=010_2=2`, `x=001_2=1`), so `754` means `rwx` for owner, `r-x` for group, and `r--` for others.",
      ar: "لأن `2^3 = 8` يطابق كل رقم ثماني 3 بتات تماما؛ فالرقم `7` يعني `111` (`rwx`) و`5` يعني `101` (`r-x`) و`4` يعني `100` (`r--`)."
    }
  },
  {
    id: "V2-T3-064",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "computer-architecture",
    topic: "Number Systems",
    subtopic: "Little-Endian Byte Ordering",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "On a Little-Endian architecture (such as x86-64), in what byte order is the 32-bit hex integer `0x12345678` stored across memory addresses `0x100` through `0x103`?",
      ar: "على معمارية Little-Endian (مثل x86-64)، بأي ترتيب بايتات يُخزن العدد الست عشري ذو 32 بت `0x12345678` في العناوين من `0x100` إلى `0x103`؟"
    },
    correct: {
      en: "`78 56 34 12` (least-significant byte at lowest address `0x100`)",
      ar: "`78 56 34 12` (البايت الأقل أهمية عند العنوان الأصغر `0x100`)"
    },
    distractors: [
      {
        en: "`12 34 56 78`, placing the most-significant byte at the lowest address `0x100`",
        ar: "`12 34 56 78` بوضع البايت الأكثر أهمية عند العنوان الأصغر `0x100`"
      },
      {
        en: "`87 65 43 21`, reversing both the byte sequence and the two hex nibbles within every byte",
        ar: "`87 65 43 21` بعكس ترتيب البايتات وعكس أنصاف البايتات داخل كل بايت"
      },
      {
        en: "`34 12 78 56`, swapping only the upper and lower 16-bit half-words",
        ar: "`34 12 78 56` بتبديل النصفين العلوي والسفلي ذوي 16 بت فقط"
      }
    ],
    explanation: {
      en: "Little-Endian places the least-significant byte (`0x78`) at the lowest memory address (`0x100`) and the most-significant byte (`0x12`) at `0x103`, without flipping bit order inside individual bytes.",
      ar: "تضع Little-Endian البايت الأقل وزنا (`0x78`) في العنوان الأدنى والبايت الأعلى وزنا (`0x12`) في العنوان الأعلى دون عكس البتات داخل البايت."
    }
  },
  {
    id: "V2-T3-065",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "computer-architecture",
    topic: "Number Systems",
    subtopic: "Terminating Fractions Across Bases",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why is `0.1` (`1/10`) exact in decimal yet an infinite repeating fraction in binary (`0.0001100110011..._2`)?",
      ar: "لماذا يكتب الكسر `0.1` (`1/10`) بدقة منتهية في النظام العشري بينما يصبح كسرا دوريا لا نهائيا في النظام الثنائي (`0.0001100110011..._2`)؟"
    },
    correct: {
      en: "`p/q` terminates in base `b` only if all primes dividing `q` divide `b`, and `5` doesn't divide `2`",
      ar: "ينتهي الكسر المختزل بأساس `b` إذا قسمت كل عوامل `q` الأولية الأساس `b`، و`5` لا يقسم `2`"
    },
    distractors: [
      {
        en: "Binary integers cannot encode fractions smaller than `0.5` without overflowing the sign bit",
        ar: "لا تستطيع الأعداد الثنائية تمثيل كسور أصغر من `0.5` دون التسبب بطفح بت الإشارة"
      },
      {
        en: "IEEE 754 arbitrarily truncates odd denominators at 8 mantissa bits even when they terminate",
        ar: "يقتطع معيار IEEE 754 المقامات الفردية تعسفيا عند 8 بتات من الكسر العشري حتى لو انتهت"
      },
      {
        en: "Any prime denominator other than `3` repeats infinitely in every base below 16",
        ar: "أي مقام أولي غير العدد `3` يتكرر إلى ما لا نهاية في كل أساس أقل من 16"
      }
    ],
    explanation: {
      en: "Because `10 = 2 * 5`, `1/10` terminates in base 10 (`2` and `5` divide `10`), whereas in base 2 only denominators of the form `2^k` terminate cleanly.",
      ar: "لأن `10 = 2 * 5` ينتهي الكسر `1/10` في الأساس 10، أما في الأساس 2 فلا تنتهي إلا الكسور ذات المقام من قوى العدد `2` فقط."
    }
  },

  // unit-data-representation-foundations / sess-drep-signed-overflow (need: 4)
  {
    id: "V2-T3-066",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "computer-architecture",
    topic: "Signed Integers",
    subtopic: "Unique Zero in Two's Complement",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What classic drawback of Sign-Magnitude representation does Two's Complement eliminate?",
      ar: "ما العيب الكلاسيكي في تمثيل الإشارة والمقدار (Sign-Magnitude) الذي يعالجه نظام المتمم الثنائي (Two's Complement)؟"
    },
    correct: {
      en: "Having two different bit patterns for zero (`+0` and `-0`)",
      ar: "وجود تمثيلين بتيين مختلفين للصفر (`+0` و`-0`)"
    },
    distractors: [
      {
        en: "Requiring floating-point normalization hardware for every integer comparison",
        ar: "الحاجة إلى عتاد تطبيع الفاصلة العائمة عند كل مقارنة بين عددين صحيحين"
      },
      {
        en: "Being unable to represent negative odd numbers inside 32-bit registers",
        ar: "عدم القدرة على تمثيل الأعداد الفردية السالبة داخل مسجلات 32 بت"
      },
      {
        en: "Making positive integers larger than `127` spill into two separate bytes",
        ar: "تمدد الأعداد الموجبة الأكبر من `127` إلى بايتين منفصلين داخل 8 بتات"
      }
    ],
    explanation: {
      en: "Sign-Magnitude wastes one code on `-0` (`10000000`) and forces separate add/subtract circuits. Two's Complement has one zero (`00000000`), gains an extra negative value (`-128`), and uses the same adder hardware.",
      ar: "يضيع تمثيل الإشارة والمقدار رمزا لـ `-0` ويعقد دوائر الجمع، بينما يوحد المتمم الثنائي الصفر ويكسب قيمة إضافية (`-128`)."
    }
  },
  {
    id: "V2-T3-067",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "computer-architecture",
    topic: "Signed Integers",
    subtopic: "INT_MIN Negation Asymmetry",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In 32-bit Two's Complement (`int32_t`), why does negating `INT_MIN` (`-(-2147483648)`) wrap back to `-2147483648` (or trigger signed UB in C/C++)?",
      ar: "في المتمم الثنائي 32 بت (`int32_t`)، لماذا يعود نفي `INT_MIN` (`-(-2147483648)`) إلى `-2147483648` نفسه (أو يسبب سلوكا غير معرف في C/C++)؟"
    },
    correct: {
      en: "`+2147483648` exceeds `INT_MAX = 2147483647` by 1 and cannot fit in signed 32 bits",
      ar: "القيمة `+2147483648` تتجاوز `INT_MAX = 2147483647` بواحد ولا تتسع في 32 بت مؤشرة"
    },
    distractors: [
      {
        en: "Two's Complement negation only operates on the lower 16 bits of a 32-bit word",
        ar: "عملية النفي في المتمم الثنائي تعدل البتات الـ 16 الدنيا فقط من الكلمة"
      },
      {
        en: "Inverting all bits of `0x80000000` produces zero, which overflows when adding 1",
        ar: "عكس جميع بتات `0x80000000` ينتج صفرا يسبب طفحا عند إضافة واحد"
      },
      {
        en: "CPU arithmetic units treat `INT_MIN` as IEEE 754 negative infinity automatically",
        ar: "تعامل وحدة الحساب في المعالج `INT_MIN` تلقائيا كـ `-Infinity` وفق IEEE 754"
      }
    ],
    explanation: {
      en: "Because `~0x80000000 + 1 = 0x7FFFFFFF + 1 = 0x80000000`, `INT_MIN` is its own modular negation; calling `abs(INT_MIN)` is a famous edge-case bug.",
      ar: "لأن عكس بتات `0x80000000` وإضافة 1 يعيد `0x80000000` ذاته، يعد `abs(INT_MIN)` خطأ حديا شائعا جدا."
    }
  },
  {
    id: "V2-T3-068",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "computer-architecture",
    topic: "Signed Integers",
    subtopic: "Sign Extension",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When widening an 8-bit Two's Complement signed value `11111010` (`-6`) to 16 bits, what pattern fills the upper byte to preserve `-6`?",
      ar: "عند توسيع عدد صحيح مؤشر 8 بت بالمتمم الثنائي `11111010` (`-6`) إلى 16 بت، ماذا يملأ البايت العلوي للحفاظ على القيمة `-6`؟"
    },
    correct: {
      en: "Copies of the sign bit (`1`), yielding `11111111 11111010`",
      ar: "نسخ من بت الإشارة (`1`)، لتصبح `11111111 11111010`"
    },
    distractors: [
      {
        en: "All zeros (`00000000`), yielding `00000000 11111010` (+250)",
        ar: "أصفار كاملة (`00000000`)، لتصبح `00000000 11111010` (+250)"
      },
      {
        en: "A single `1` only at the new MSB (`10000000 11111010`)",
        ar: "بت `1` وحيد في الخانة الأكثر أهمية فقط (`10000000 11111010`)"
      },
      {
        en: "Alternating `10101010` parity bits to mark signed promotion",
        ar: "بتات تكافؤ متناوبة `10101010` للدلالة على الترقية المؤشرة"
      }
    ],
    explanation: {
      en: "Sign extension replicates bit 7 into bits 8..15: adding `-2^8` and `+2^8` terms leaves the algebraic value unchanged at `-6`, whereas zero extension turns `-6` into `+250`.",
      ar: "تمديد الإشارة يكرر البت الأعلى `1` في البايت الجديد للحفاظ على القيمة `-6`، بينما يحولها التمديد بالأصفار خطأ إلى `+250`."
    }
  },
  {
    id: "V2-T3-069",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "computer-architecture",
    topic: "Signed Integers",
    subtopic: "Signed Overflow Hardware Detection",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In an `N`-bit Two's Complement adder adding `A + B`, when is the signed overflow flag (`V`) raised?",
      ar: "في جامع مكون من `N` بت بالمتمم الثنائي لحساب `A + B`، متى يُرفع علم الطفح المؤشر (`V`)؟"
    },
    correct: {
      en: "Same sign bits on inputs produce opposite output sign (`CarryIn != CarryOut` at MSB)",
      ar: "تطابق إشارة المدخلين مع انقلاب إشارة الناتج (اختلاف الحمل الداخل والخارج لبت الإشارة)"
    },
    distractors: [
      {
        en: "Whenever final arithmetic carry-out bit `CarryOut(MSB)` yields `1`, even adding `5 + (-2)` cleanly",
        ar: "في كل مرة يساوي فيها الحمل الخارج النهائي `CarryOut(MSB)` واحد حتى عند جمع `5 + (-2)`"
      },
      {
        en: "Whenever `A` and `B` have opposite signs and the low-order bit of the sum equals zero",
        ar: "كلما اختلفت إشارتا `A` و`B` وكان البت الأقل وزنا في المجموع مساويا للصفر"
      },
      {
        en: "Only when both operands equal `0` and `CarryIn` at bit `0` is set to `1`",
        ar: "فقط عندما يساوي كلا المعاملين `0` ويكون الحمل الداخل للبت `0` مساويا `1`"
      }
    ],
    explanation: {
      en: "Adding opposite-signed numbers never overflows. Overflow happens only if two positives yield a negative or two negatives yield a positive, which hardware detects with one XOR gate on the MSB's carry-in and carry-out.",
      ar: "جمع عددين مختلفي الإشارة لا يطفح أبدا، إنما يقع الطفح إذا أعطى موجبان سالبا أو سالبان موجبا، وتكتشفه الدائرة ببوابة XOR بين حمل الدخول والخروج لأعلى بت."
    }
  },

  // unit-binary-arithmetic-encoding / sess-bin-adders-bitwise (need: 4)
  {
    id: "V2-T3-070",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "computer-architecture",
    topic: "Bitwise Operations",
    subtopic: "Toggle Bit with XOR",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which single bitwise expression toggles (flips `0 <-> 1`) bit position `k` of integer `mask` without altering any other bits?",
      ar: "أي تعبير بتي واحد يقلب البت رقم `k` (`0 <-> 1`) في العدد الصحيح `mask` دون تغيير بقية البتات؟"
    },
    correct: {
      en: "`mask ^ (1 << k)`",
      ar: "`mask ^ (1 << k)`"
    },
    distractors: [
      {
        en: "`mask | (1 << k)`",
        ar: "`mask | (1 << k)`"
      },
      {
        en: "`mask & ~(1 << k)`",
        ar: "`mask & ~(1 << k)`"
      },
      {
        en: "`mask & (1 << k)`",
        ar: "`mask & (1 << k)`"
      }
    ],
    explanation: {
      en: "XOR with `1` flips a bit while XOR with `0` preserves it. (`|` always sets to `1`, `& ~` always clears to `0`, and `&` isolates bit `k`.)",
      ar: "عملية XOR مع `1` تقلب البت ومع `0` تبقي البت على حاله، بينما يضبط `|` البت على `1` ويصفره `& ~`."
    }
  },
  {
    id: "V2-T3-071",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "computer-architecture",
    topic: "Bitwise Operations",
    subtopic: "Arithmetic vs Logical Right Shift",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does an Arithmetic Right Shift (`>>` on signed integers) behave differently from a Logical Right Shift (`>>>` in Java/JS) when shifting a negative Two's Complement integer?",
      ar: "كيف تختلف الإزاحة اليمينية الحسابية (`>>` للأعداد المؤشرة) عن الإزاحة اليمينية المنطقية (`>>>` في Java/JS) عند إزاحة عدد سالب بالمتمم الثنائي؟"
    },
    correct: {
      en: "Arithmetic shift fills vacated MSBs with the sign bit `1`, whereas logical shift always fills with `0`",
      ar: "الحسابية تملأ الخانات العليا الفارغة ببت الإشارة `1`، بينما تملؤها المنطقية دائما بالصفر `0`"
    },
    distractors: [
      {
        en: "Logical shift preserves the sign bit `1` while arithmetic shift rotates bits circularly around the word",
        ar: "تحافظ المنطقية على بت الإشارة `1` بينما تدور الحسابية البتات دائريا حول الكلمة"
      },
      {
        en: "Arithmetic shift multiplies negative numbers by two while logical shift divides positive numbers by four",
        ar: "الحسابية تضرب الأعداد السالبة في اثنين بينما تقسم المنطقية الأعداد الموجبة على أربعة"
      },
      {
        en: "Both shifts behave identically whenever the sign bit equals `1` in 32-bit registers",
        ar: "تتصرف الإزاحتان بشكل متطابق تماما كلما ساوى بت الإشارة القيمة `1` في مسجلات 32 بت"
      }
    ],
    explanation: {
      en: "Replicating the sign bit keeps negative numbers negative (performing floor division by `2^k`), whereas logical right shift treats the bit pattern as unsigned and turns a negative MSB `1` into `0`.",
      ar: "تكرار بت الإشارة يحفظ إشارة العدد السالب (مكافئا للقسمة الأرضية على `2^k`)، بينما تعامل الإزاحة المنطقية البتات كعدد غير مؤشر فتدخل أصفارا."
    }
  },
  {
    id: "V2-T3-072",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "computer-architecture",
    topic: "Binary Arithmetic Circuits",
    subtopic: "Full Adder Carry-In Chaining",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why must a multi-bit Ripple-Carry Adder chain 1-bit Full Adders (rather than Half Adders) for bit positions `1` through `N - 1`?",
      ar: "لماذا يجب أن يربط جامع الحمل المتتابع متعدد البتات جوامع كاملة (Full Adders) بدلا من الجوامع النصفية عند المواضع من `1` إلى `N - 1`؟"
    },
    correct: {
      en: "A Full Adder accepts a third `Carry-In` input from the previous bit alongside `A` and `B`",
      ar: "يستقبل الجامع الكامل مدخل حمل ثالثا `Carry-In` من الخانة السابقة بجانب `A` و`B`"
    },
    distractors: [
      {
        en: "Half Adders cannot compute the `Sum` bit of bit position `0` without a borrow signal",
        ar: "الجوامع النصفية لا تستطيع حساب بت المجموع عند الخانة `0` بدون إشارة استلاف"
      },
      {
        en: "Full Adders eliminate carry propagation delay completely across 64 bits in O(1) gate depth",
        ar: "تزيل الجوامع الكاملة تأخير انتشار الحمل عبر 64 بت في عمق بوابات O(1) تماما"
      },
      {
        en: "Half Adders use floating-point normalization gates that overflow beyond 4 bits",
        ar: "تعتمد الجوامع النصفية بوابات تطبيع عشرية تطفح بمجرد تجاوز 4 بتات"
      }
    ],
    explanation: {
      en: "Bit `0` can use a Half Adder because there is no incoming carry, but every higher bit `i >= 1` must add `A_i + B_i + C_in` using a Full Adder (two Half Adders + one OR gate).",
      ar: "يمكن للخانة `0` استخدام جامع نصفي لعدم وجود حمل سابق، أما أي خانة أعلى فتحتاج جمع ثلاثة مدخلات (`A_i + B_i + C_in`) عبر جامع كامل."
    }
  },
  {
    id: "V2-T3-073",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "computer-architecture",
    topic: "Bitwise Algorithms",
    subtopic: "Brian Kernighan Lowest Set Bit",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Brian Kernighan's popcount loop `while (n) { n &= (n - 1); count++; }`, what exact effect does `n & (n - 1)` perform on each iteration?",
      ar: "في حلقة بريان كيرنيغان لحساب عدد الواحدات `while (n) { n &= (n - 1); count++; }`، ما التأثير الدقيق للعملية `n & (n - 1)` في كل دورة؟"
    },
    correct: {
      en: "It clears the lowest-order `1` bit of `n` while leaving all higher bits untouched",
      ar: "تصفر أقل بت قيمته `1` في `n` مع إبقاء جميع البتات الأعلى منه دون تغيير"
    },
    distractors: [
      {
        en: "It clears the most-significant `1` bit of `n` and shifts remaining bits right by one",
        ar: "تصفر أعلى بت قيمته `1` في `n` وتزيح بقية البتات نحو اليمين خانة واحدة"
      },
      {
        en: "It flips every bit of `n` so the loop always runs exactly 32 or 64 iterations",
        ar: "تقلب كل بتات `n` بحيث تدور الحلقة دائما 32 أو 64 دورة بالضبط"
      },
      {
        en: "It converts `n` into its Two's Complement negative value to detect trailing zeros",
        ar: "تحول `n` إلى قيمته السالبة بالمتمم الثنائي لاكتشاف الأصفار المتأخرة"
      }
    ],
    explanation: {
      en: "Subtracting `1` flips the rightmost `1` to `0` and all trailing `0`s to `1`s while keeping higher bits identical. Bitwise AND with `n` zeros out the flipped region, iterating only as many times as `n` has `1` bits.",
      ar: "طرح `1` يقلب أيمن `1` إلى `0` والأصفار التي تليه إلى `1` دون مساس بالبتات الأعلى، ثم يصفر `& n` هذا الجزء لتدور الحلقة بعدد الواحدات فقط."
    }
  },

  // unit-cpu-architecture-cache / sess-arch-memory-cache (need: 1)
  {
    id: "V2-T3-074",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "computer-architecture",
    topic: "Cache Architecture",
    subtopic: "Tag, Set Index, and Block Offset",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a set-associative CPU cache interpret the three bit-fields of a physical memory address (Tag, Set Index, Block Offset)?",
      ar: "كيف يفسر الكاش متعدد الارتباط (Set-Associative) الحقول البتية الثلاثة لعنوان الذاكرة الفيزيائي (Tag، Set Index، Block Offset)؟"
    },
    correct: {
      en: "Block Offset selects the byte within line; Set Index picks the set; Tag confirms stored block",
      ar: "Block Offset يختار البايت بالسطر، Set Index يختار المجموعة، و Tag يتحقق من تطابق الكتلة"
    },
    distractors: [
      {
        en: "Tag selects the byte inside the 64-byte line while Block Offset hashes the virtual page across L3",
        ar: "يحدد Tag موقع البايت داخل السطر بينما يجزئ Block Offset الصفحة الافتراضية عبر كاش L3"
      },
      {
        en: "Set Index acts as the memory write-back dirty bit while Tag stores the CPU core thread ID",
        ar: "يعمل Set Index كبت اتساخ الكتابة الخلفية بينما يخزن Tag معرف خيط نواة المعالج"
      },
      {
        en: "Block Offset selects between L1, L2, and L3 levels while Set Index disables hardware prefetching",
        ar: "يختار Block Offset بين المستويات L1 وL2 وL3 بينما يعطل Set Index الجلب المسبق"
      }
    ],
    explanation: {
      en: "A 64-byte line uses the lowest 6 bits as Block Offset (`2^6 = 64`), the middle `log2(numSets)` bits pick the candidate set, and the upper Tag bits confirm whether the desired address is a hit.",
      ar: "تُستخدم البتات الدنيا كإزاحة داخل السطر (6 بتات لسطر 64 بايت)، والوسطى لاختيار المجموعة، والعليا للتحقق عبر Tag من إصابة الكاش."
    }
  }
];

export const TOPUP_CORE_ALGO_V2_BUNDLE = buildScopedQuestions(specs);
