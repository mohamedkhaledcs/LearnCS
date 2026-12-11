import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  {
    id: "V2-DT5-001",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Functions & Closures",
    subtopic: "Loop Var Capture Closure Bug",
    difficulty: "medium",
    type: "code-trace",
    codeLanguage: "javascript",
    codeSnippet: "const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns[0](), fns[2]());",
    slotIndex: 2,
    question: {
      en: "What values print when `for (let i = 0; ...)` creates arrow closures above instead of `var i`?",
      ar: "ما القيم التي تُطبع عند استخدام `let i` داخل الحلقة لإنشاء دوال الإغلاق Closures أعلاه بدل `var`؟"
    },
    correct: {
      en: "0 and 2 because let binds a fresh loop iteration variable per closure",
      ar: "0 و2 لأن let تربط متغيرا مستقلا لكل دورة حلقة"
    },
    distractors: [
      {
        en: "3 and 3 because all JavaScript functions capture the single final loop cell",
        ar: "3 و3 لأن جميع دوال JavaScript تلتقط الخلية النهائية الواحدة للحلقة"
      },
      {
        en: "undefined and undefined because closures drop loop counters upon return",
        ar: "undefined وundefined لأن الإغلاق يسقط عدادات الحلقة فور انتهائها"
      },
      {
        en: "1 and 3 because incrementing runs ahead of pushing callbacks every cycle",
        ar: "1 و3 لأن الزيادة تجري قبل تخزين الدوال في كل دورة"
      }
    ],
    explanation: {
      en: "Using `let` gives each loop pass its own lexical environment binding (`0`, `1`, `2`), whereas `var` shares one function-scoped variable ending at `3`.",
      ar: "المتغير بـ let ينشئ بيئة معجمية منفصلة بكل دورة فيحفظ قيمتها الحقيقية."
    }
  },
  {
    id: "V2-DT5-002",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "Data Structures",
    topic: "Binary Search Trees",
    subtopic: "Hibbard Deletion Two Children",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When deleting a BST node that has BOTH left and right children, how do you replace its key while strictly preserving BST ordering?",
      ar: "عند حذف عقدة في شجرة بحث ثنائية BST لها ابنان أيسر وأيمن، كيف تستبدل مفتاحها مع الحفاظ على ترتيب BST؟"
    },
    correct: {
      en: "Swap with in-order successor (min of right subtree) then delete that leaf/1-child copy",
      ar: "استبدالها باللاحق الترتيبي (أصغر عقدة بالفرع الأيمن) ثم حذف النسخة السفلية البسيطة"
    },
    distractors: [
      {
        en: "Promote its right child unconditionally and re-insert the entire left subtree",
        ar: "ترقية الابن الأيمن مباشرة وإعادة إدراج كامل الشجرة اليسرى من الجذر"
      },
      {
        en: "Swap directly with root node keys before running BFS rebalancing rotations",
        ar: "مبادلتها مباشرة مع مفتاح الجذر قبل تشغيل دورانات موازنة BFS"
      },
      {
        en: "Delete both subtrees recursively replacing children with sentinel dummy markers",
        ar: "حذف الفرعين عوديا واستبدال الأبناء بعقد حارس وهمية"
      }
    ],
    explanation: {
      en: "The in-order successor (minimum of right subtree) has no left child, sits strictly between left subtree keys and remaining right keys, and reduces to trivial 0/1-child delete.",
      ar: "أصغر قيمة في الفرع الأيمن أكبر من كل اليسار وأصغر من باقي اليمين ولا تملك ابنا أيسر فحذفها سهل."
    }
  },
  {
    id: "V2-DT5-003",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "Algorithms",
    topic: "Graph Algorithms",
    subtopic: "DAG Longest Path DP",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Finding the Longest Simple Path is NP-hard on general cyclic graphs, yet cleanly runs in `O(V + E)` on a Directed Acyclic Graph (DAG). Why?",
      ar: "إيجاد أطول مسار بسيط مسألة NP-hard في الرسوم العامة ذات الدورات، لكنه يُحل بسهولة في `O(V + E)` على الرسوم الموجهة اللا-دورية DAG. لماذا؟"
    },
    correct: {
      en: "Acyclic structure enables DP transitions along Topological Order without infinite loops",
      ar: "غياب الدورات يتيح حساب البرمجة الديناميكية خطيا على الترتيب الطوبولوجي"
    },
    distractors: [
      {
        en: "Greedy selection picking highest weight outgoing edges always yields longest path",
        ar: "الاختيار الجشع لأثقل حافة خارجة يعطي دوما أطول مسار في DAG"
      },
      {
        en: "Adjacency matrices collapse every directed acyclic graph down to bipartite trees",
        ar: "تقلّص مصفوفات التجاور كل رسم لا-دوري إلى شجرة ثنائية التجزئة"
      },
      {
        en: "Floyd-Warshall runs inside O(V + E) whenever self-loops vanish from inputs",
        ar: "تعمل فلويد-وارشال في O(V + E) بمجرد خلو المدخلات من الحلقات الذاتية"
      }
    ],
    explanation: {
      en: "Topological sorting guarantees when updating `dist[v] = max(dist[v], dist[u] + w)` along `u -> v`, `dist[u]` is already finalized permanently.",
      ar: "مع الترتيب الطوبولوجي تكون كل المقدمات قد حُسبت نهائيا قبل الوصول للعقدة اللاحقة."
    }
  },
  {
    id: "V2-DT5-004",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Top-Down Memo vs Bottom-Up Tabulation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When might Bottom-Up iterative Tabulation be strictly safer than Top-Down recursive Memoization for large inputs (`N = 200,000`)?",
      ar: "متى يكون الجدول التكراري من الأسفل للأعلى Tabulation أكثر أمانا من العودية مع التذكر Memoization لمدخل `N = 200,000`؟"
    },
    correct: {
      en: "Avoids Stack Overflow from deep recursion and allows 1D rolling-row compression",
      ar: "يتفادى طفح المكدس Stack Overflow ويتيح ضغط الذاكرة لصفوف متحركة 1D"
    },
    distractors: [
      {
        en: "Memoization skips caching overlapping subproblems whenever inputs stay strictly positive",
        ar: "تتجاهل العودية حفظ الحالات المتداخلة كلما كانت المدخلات موجبة تماما"
      },
      {
        en: "Bottom-up loops ignore computing intermediate base cases prior to main recursion",
        ar: "تتخطى الحلقات التكرارية حساب حالات الأساس الأولية قبل التشغيل"
      },
      {
        en: "Tabulation always reduces polynomial O(N^2) work mathematically to O(log N)",
        ar: "تخفض الجدولة التكرارية زمن الخوارزمية التربيعي رياضيا إلى لوغاريتمي دوما"
      }
    ],
    explanation: {
      en: "Top-Down visits only reachable states easily yet hits thread stack limits around ~10^4-10^5 depth; Bottom-Up runs flat loops with `prev`/`curr` O(1) or O(W) RAM.",
      ar: "الحلقات المتسلسلة لا تستهلك مكدس الاستدعاء وتسمح بالاستغناء عن الصفوف القديمة من الذاكرة."
    }
  },
  {
    id: "V2-DT5-005",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-gcd-modinv",
    domain: "Competitive Programming",
    topic: "Number Theory",
    subtopic: "Modular Inverse Prerequisite",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When does integer `a` possess a valid multiplicative modular inverse `a^(-1) mod M`?",
      ar: "متى يملك العدد الصحيح `a` معكوسا ضربيا صحيحا قياس `M` (`a^(-1) mod M`)؟"
    },
    correct: {
      en: "If and only if gcd(a, M) == 1 (coprime)",
      ar: "إذا وفقط إذا كان القاسم المشترك الأكبر gcd(a, M) == 1"
    },
    distractors: [
      {
        en: "Only whenever integer a stays strictly smaller than prime modulus M",
        ar: "فقط متى بقي العدد a أصغر تماما من المعامل الأولي M"
      },
      {
        en: "Always for every nonzero integer even when M shares prime factors with a",
        ar: "دائما لأي عدد غير صفري حتى لو اشترك مع M في عوامل أولية"
      },
      {
        en: "Exclusively when Fermat's Little Theorem applies to composite even moduli M",
        ar: "حصرا عند تطبيق نظرية فيرما الصغرى على معاملات زوجية مركبة"
      }
    ],
    explanation: {
      en: "By Bezout's Identity, `a*x + M*y = 1` has integer solutions iff `gcd(a, M) = 1`; use Fermat `a^(M-2) mod M` when M is prime or Extended GCD whenever `gcd(a, M) = 1`.",
      ar: "المعادلة a*x ≡ 1 (mod M) تقبل حلا صحيحا فقط إذا لم يشتركا بأي عامل غير 1."
    }
  },
  {
    id: "V2-DT5-006",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "Competitive Programming",
    topic: "Number Theory",
    subtopic: "Overflow Guard Before Multiplication",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "res = (res * base) % MOD;",
    slotIndex: 3,
    question: {
      en: "With standard competitive modulus `MOD = 10^9 + 7`, what hidden bug hits `int res = (res * base) % MOD` if declared as signed 32-bit `int` in C++/Java?",
      ar: "مع المعامل الشائع `MOD = 10^9 + 7`، ما الخطأ الخفي في `int res = (res * base) % MOD` إذا عُرفت المتغيرات كـ `int` 32-بت في C++/Java؟"
    },
    correct: {
      en: "Intermediate product approaches 10^18 overflowing 32-bit int before modulo runs",
      ar: "جداء الضرب الوسيط يبلغ 10^18 فيطفح الـ 32-بت قبل تطبيق باقي القسمة"
    },
    distractors: [
      {
        en: "Prime modulo division returns negative values even on two positive multiplicands",
        ar: "ترجع عملية باقي القسمة أعدادا سالبة حتى لضرب عددين موجبين"
      },
      {
        en: "Binary exponentiation loops run endlessly unless exponents pass strictly as floats",
        ar: "تدور حلقة الأس الثنائي للأبد ما لم تُمرر الأسس كأرقام عشرية"
      },
      {
        en: "Compilers skip modulo operator execution on odd base powers automatically",
        ar: "يتجاهل المترجم معامل باقي القسمة تلقائيا عند القوى الفردية للأساس"
      }
    ],
    explanation: {
      en: "`(10^9) * (10^9) = 10^18` overflows 32-bit max (`~2.14 * 10^9`) instantly! Always cast operands to `long long` / `int64` (`max ~9.2 * 10^18`) BEFORE multiplying.",
      ar: "حاصل ضرب مليار في مليار يساوي كوينتيليون ويطفح الـ int ذي المليارين؛ يلزم النوع 64-بت قبل الضرب."
    }
  },
  {
    id: "V2-DT5-007",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "Databases",
    topic: "Database Design",
    subtopic: "M:N Junction Primary Key",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "When mapping a Many-to-Many `Students <-> Courses` relation into SQL table `Enrollments(student_id, course_id, enrolled_at)`, why add `PRIMARY KEY (student_id, course_id)` (or unique constraint)?",
      ar: "عند تحويل علاقة متعدد-لمتعدد إلى جدول `Enrollments(student_id, course_id, enrolled_at)`، لماذا يُفضل وضع مفتاح أو قيد تفرد على `(student_id, course_id)`؟"
    },
    correct: {
      en: "Blocks duplicate enrollments for the same student-course pair at DB level",
      ar: "يمنع تسجيل الطالب نفسه في المقرر نفسه مرتين على مستوى القاعدة"
    },
    distractors: [
      {
        en: "Allows students to enroll unlimited duplicate rows in identical classes freely",
        ar: "يتيح للطلاب تسجيل صفوف متطابقة غير محدودة للمقرر نفسه بحرية"
      },
      {
        en: "Removes the need for FOREIGN KEY references pointing toward Courses table",
        ar: "يلغي الحاجة إلى المفاتيح الأجنبية المشيرة نحو جدول المقررات"
      },
      {
        en: "Automatically denormalizes student emails into each enrollment record cleanly",
        ar: "يدمج بريد الطالب تلقائيا داخل كل صف تسجيل للمساعدة"
      }
    ],
    explanation: {
      en: "Composite `(student_id, course_id)` PK ensures 1 enrollment per pair and builds an index speeding `WHERE student_id = ?` lookups.",
      ar: "المفتاح المركب يحفظ تفرد الزوج ويوفر فهرسا سريعا لاستعلامات الطالب."
    }
  },
  {
    id: "V2-DT5-008",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-join-types",
    domain: "Databases",
    topic: "SQL Joins",
    subtopic: "LEFT JOIN Killed by WHERE",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "sql",
    codeSnippet: "SELECT u.id, o.total\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'PAID';",
    slotIndex: 3,
    question: {
      en: "Why did this `LEFT JOIN` stop returning users who have ZERO orders?",
      ar: "لماذا توقف استعلام `LEFT JOIN` أعلاه عن إرجاع المستخدمين الذين ليس لديهم أي طلبات؟"
    },
    correct: {
      en: "WHERE o.status = 'PAID' drops the NULL-padded unmatched rows turning it into INNER JOIN",
      ar: "شرط WHERE o.status = 'PAID' يسقط الصفوف الفارغة NULL ويحوله فعليا إلى INNER JOIN"
    },
    distractors: [
      {
        en: "LEFT JOIN filters out matching paid orders unless RIGHT JOIN swaps table order",
        ar: "تستبعد LEFT JOIN الطلبات المدفوعة ما لم تقلب ترتيب الجداول بـ RIGHT JOIN"
      },
      {
        en: "SQL evaluates GROUP BY aggregates prior to reading outer LEFT JOIN predicates",
        ar: "تقيم SQL التجميع GROUP BY قبل قراءة شروط الربط الخارجي"
      },
      {
        en: "Primary keys on users disable outer null generation during disk scans",
        ar: "تعطل المفاتيح الأساسية في جدول users توليد قيم NULL الفارغة"
      }
    ],
    explanation: {
      en: "For users without orders, LEFT JOIN pads `o.status = NULL`; `WHERE o.status = 'PAID'` filters those NULL rows out! Put `AND o.status = 'PAID'` inside the `ON` clause instead.",
      ar: "لتصفية الجدول اليميني مع بقاء كل صفوف اليسار ضع الشرط داخل `ON` لا في `WHERE`."
    }
  },
  {
    id: "V2-DT5-009",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "Databases",
    topic: "Window Functions",
    subtopic: "ROW_NUMBER vs RANK vs DENSE_RANK",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Tied scores `[100, 100, 90]` are ranked descending. What sequences do `RANK()` and `DENSE_RANK()` assign respectively?",
      ar: "لدرجات متساوية `[100, 100, 90]` مرتبة تنازليا، ما الأرقام التي تعطيها الدالتان `RANK()` و`DENSE_RANK()` بالترتيب؟"
    },
    correct: {
      en: "RANK gives 1, 1, 3 while DENSE_RANK gives 1, 1, 2",
      ar: "تعطي RANK القيم 1, 1, 3 بينما تعطي DENSE_RANK القيم 1, 1, 2"
    },
    distractors: [
      {
        en: "RANK gives 1, 2, 3 while DENSE_RANK gives 1, 1, 3 across ties",
        ar: "تعطي RANK القيم 1, 2, 3 بينما تعطي DENSE_RANK القيم 1, 1, 3"
      },
      {
        en: "Both window functions collapse duplicate rows merging 100s into one row",
        ar: "تدمج كلتا الدالتين الصفوف المتساوية لاختصار 100 في صف واحد"
      },
      {
        en: "RANK leaves gaps only for non-numeric NULL entries disregarding ties",
        ar: "تترك RANK فجوات فقط لقيم NULL متجاهلة تعادل الدرجات"
      }
    ],
    explanation: {
      en: "Both tie equal values at `1`, yet `RANK` skips position `2` (Olympics style `1,1,3`), whereas `DENSE_RANK` keeps dense consecutive ranks (`1,1,2`).",
      ar: "تتفقان في تساوي المركز الأول، لكن RANK تقفز للمركز الثالث لوجود متسابقين أمامه، أما DENSE_RANK فتتواصل للثاني."
    }
  },
  {
    id: "V2-DT5-010",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Turnaround vs Quantum Sensitivity",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How should a practical interactive OS size Round Robin Time Quantum `q` relative to typical context-switch latency (`~10 us`) and burst times?",
      ar: "كيف يوازن نظام التشغيل العملي اختيار الكوانتم `q` في Round Robin مقارنة بزمن تبديل السياق (`~10 us`) ومدد النبضات؟"
    },
    correct: {
      en: "Long enough so ~80% of CPU bursts finish within one quantum, minimizing switch tax",
      ar: "طويلا بما يكفي لإتمام ~80% من النبضات في شريحة واحدة مع تقليل كلفة التبديل"
    },
    distractors: [
      {
        en: "Smaller than context switch duration so threads preempt every ten instructions",
        ar: "أصغر من زمن تبديل السياق لكي تستبق الخيوط كل عشر تعليمات"
      },
      {
        en: "Ten minutes per slice preventing interactive UI frames from sharing CPU",
        ar: "عشر دقائق للشريحة لمنع إطارات الواجهة التفاعلية من التشارك في المعالج"
      },
      {
        en: "Randomly shrinking toward zero whenever thread count exceeds four cores",
        ar: "يتقلص عشوائيا نحو الصفر كلما زادت الخيوط عن أربع أنوية"
      }
    ],
    explanation: {
      en: "Classic OS heuristic: `q` (~10-100ms in desktop kernels) stays vastly larger than switch latency (tens of microseconds) while still giving crisp UI response times.",
      ar: "القاعدة العملية أن يغطي الكوانتم نحو 80% من نبضات المعالج القصيرة ويظل أضعاف كلفة التبديل بكثير."
    }
  },
  {
    id: "V2-DT5-011",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "Operating Systems",
    topic: "Virtual Memory",
    subtopic: "Effective Access Time (EAT) TLB",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Suppose RAM lookup takes `100 ns`, TLB lookup takes `1 ns` (with `99%` hit rate), and a 1-level Page Table sits in RAM. Roughly what is Effective Access Time?",
      ar: "افترض زمن قراءة الرام `100 ns` وزمن فحص TLB `1 ns` (بنسبة إصابة `99%`) وجدول صفحات بمستوى واحد في الرام. ما زمن الوصول الفعلي التقريبي؟"
    },
    correct: {
      en: "~102 ns (nearly indistinguishable from direct physical RAM speed!)",
      ar: "~102 ns (قريب جدا من سرعة الوصول المباشر للرام!)"
    },
    distractors: [
      {
        en: "~201 ns because every memory read always walks two physical RAM hops",
        ar: "~201 ns لأن كل قراءة ذاكرة تمشي حتما قفزتين كاملتين في الرام"
      },
      {
        en: "~1 ns bypassing DRAM storage cleanly via permanent register caches",
        ar: "~1 ns بتخطي الذاكرة الرئيسية نهائيا عبر مخابئ السجلات"
      },
      {
        en: "~500 ns penalized by disk swap latency on routine virtual addresses",
        ar: "~500 ns متأثرة ببطء القرص الصلب عند قراءة العناوين العادية"
      }
    ],
    explanation: {
      en: "`EAT = 0.99 * (1 + 100) + 0.01 * (1 + 100 + 100) = 99.99 + 2.01 = 102 ns`! Even a drop from 99% to 90% TLB hit jumps slowdown sharply.",
      ar: "بفضل نسبة الإصابة 99% نصل للمعلومة في قفزة رام واحدة غالبا، و1% فقط تتحمل قراءة جدول الصفحات."
    }
  },
  {
    id: "V2-DT5-012",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "Networking",
    topic: "Network Models",
    subtopic: "TCP/IP Merge of Upper OSI Layers",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Which three separate top OSI layers (`5, 6, 7`) collapse together into the Application Layer of the practical TCP/IP model?",
      ar: "أي ثلاث طبقات عليا في نموذج OSI (`5, 6, 7`) تندمج معا لتشكيل طبقة التطبيق في نموذج TCP/IP العملي؟"
    },
    correct: {
      en: "Session, Presentation, and Application",
      ar: "الجلسة (Session) والعرض (Presentation) والتطبيق (Application)"
    },
    distractors: [
      {
        en: "Network, Transport, and Data Link layers handling packet hops everywhere",
        ar: "الشبكة والنقل وربط البيانات المسؤولة عن توجيه الحزم"
      },
      {
        en: "Physical, MAC Framing, and IP Routing inside core backbone switches",
        ar: "الفيزيائية والتأطير والتوجيه داخل المبدلات المركزية"
      },
      {
        en: "Transport Sockets, Presentation Encoding, and Physical Fiber Transceivers",
        ar: "مقابس النقل وترميز العرض ووصلات الألياف الفيزيائية"
      }
    ],
    explanation: {
      en: "In real Internet protocols (`HTTP/TLS/JSON`), encoding, compression, TLS security, and app session state all live in user-space libraries above Transport.",
      ar: "عمليا يتكفل التطبيق ومكتباته (مثل TLS/JSON) بمهام العرض والجلسة فوق طبقة النقل مباشرة."
    }
  },
  {
    id: "V2-DT5-013",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Software Engineering",
    subtopic: "Deliberate vs Reckless Tech Debt",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "According to Martin Fowler's Technical Debt Quadrant, what distinguishes 'Prudent Deliberate Debt' from sloppy 'Reckless Inadvertent' hacking?",
      ar: "وفقا لمصفوفة الديون التقنية لمارتن فاولر، ما الفارق بين 'دين متعمد حكيم' و'فوضى غير مسؤولة'؟"
    },
    correct: {
      en: "Teams knowingly ship a clean shortcut to hit a hard market date and schedule payback",
      ar: "فريق يعي الاختصار المتعمد للحاق بموعد حرج مع جدولة خطة واضحة لسداده"
    },
    distractors: [
      {
        en: "Skipping unit tests and documentation permanently because deadlines never slow down",
        ar: "تجاهل الاختبارات والتوثيق للأبد لأن المواعيد تتزاحم باستمرار"
      },
      {
        en: "Developers ignoring clean design principles without knowing better modular alternatives",
        ar: "مطورون يتجاهلون المعمارية السليمة جهلا بأي بدائل أفضل"
      },
      {
        en: "Duplicating SQL connection strings blindly across dozens of React components",
        ar: "تكرار سلاسل اتصال القاعدة عشوائيا عبر عشرات مكونات الواجهة"
      }
    ],
    explanation: {
      en: "'We must ship before Monday's legal deadline; we'll store flat config now and refactor per ADR-04 next sprint' is deliberate debt; chaos is simply poor craft.",
      ar: "الدين الحقيقي قرار تجاري محسوب له فائدة وخطة سداد؛ الفوضى العشوائية ليست دينا بل إهمال هندسي."
    }
  },
  {
    id: "V2-DT5-014",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "Software Engineering",
    topic: "Design Patterns",
    subtopic: "Strategy Pattern Over Huge Switch",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "A checkout module swaps seamlessly at runtime between Flat, Percentage, and Tiered discount rules without editing the core calculator. Which pattern fits cleanly?",
      ar: "وحدة محاسبة تبدّل وقت التشغيل بسلاسة بين قواعد خصم ثابت أو نسبي أو متدرج دون تعديل الحاسبة الأساسية. أي نمط تصميمي يناسب ذلك؟"
    },
    correct: {
      en: "Strategy Pattern wrapping interchangeable algorithm implementations behind an interface",
      ar: "نمط الاستراتيجية (Strategy) بتغليف الخوارزميات القابلة للتبديل خلف واجهة واحدة"
    },
    distractors: [
      {
        en: "Singleton Pattern storing mutable cart price percentages in one global static",
        ar: "نمط Singleton لحفظ نسب السلة المتغيرة داخل متغير عام ثابت"
      },
      {
        en: "Multi-level inheritance tree subclassing Cart inside seven concrete seasonal classes",
        ar: "شجرة وراثة متعددة المستويات تشتق السلة داخل سبع فئات موسمية"
      },
      {
        en: "Facade hiding database triggers inside hardcoded SQL stored procedure branches",
        ar: "نمط Facade لإخفاء مشغلات القاعدة داخل إجراءات SQL مخزنة جامدة"
      }
    ],
    explanation: {
      en: "Strategy satisfies Open/Closed cleanly via composition (`IDiscountStrategy`), swapping algorithms effortlessly and testing each rule isolated.",
      ar: "يستبدل Strategy جمل switch المتضخمة بالتكوين وإدخال السلوك عبر واجهة متماسكة."
    }
  },
  {
    id: "V2-DT5-015",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Programming Fundamentals",
    topic: "Memory Hierarchy",
    subtopic: "Row-Major Cache Locality Trace",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "In C/C++/C#/Rust (Row-Major 2D arrays `matrix[row][col]`), why is summing `for(r) for(c) sum += m[r][c]` dramatically faster than `for(c) for(r) sum += m[r][c]` on a `4096x4096` matrix?",
      ar: "في مصفوفات الصفوف المتلاصقة Row-Major (`m[row][col]`)، لماذا يكون جمع `for(r) for(c)` أسرع بأضعاف من `for(c) for(r)` لمصفوفة `4096x4096`؟"
    },
    correct: {
      en: "Row-major traversal leverages Spatial Locality across 64-byte L1 cache lines",
      ar: "المرور بالصفوف يستغل التوطين المكاني عبر سطور مخبأ L1 المتجاورة (64 بايت)"
    },
    distractors: [
      {
        en: "Column loops force arithmetic ALUs to divide floating integers on every inner iteration",
        ar: "تجبر حلقات الأعمدة وحدة الحساب على قسمة الأعداد مع كل خطوة"
      },
      {
        en: "Compilers convert column-first scans into slower quadratic linked-list traversals",
        ar: "يحوّل المترجم المسح العمودي إلى قوائم مترابطة بطيئة تلقائيا"
      },
      {
        en: "Row indices require half as many hardware instructions as column pointer shifts",
        ar: "تحتاج فهارس الصفوف لنصف عدد تعليمات المعالج مقارنة بالأعمدة"
      }
    ],
    explanation: {
      en: "Fetching `m[r][0]` loads 64 consecutive bytes (`16` 4-byte ints `m[r][0..15]`) into L1 cache! Stepping across `r` strides `16 KB` per iteration causing constant L1/TLB misses.",
      ar: "قراءة العنصر الأول في الصف تجلب 16 عددا تاليا معه للكاش مجانا؛ القفز بين الأعمدة يهدر السطر عند كل عنصر."
    }
  },
  {
    id: "V2-DT5-016",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces & Contracts",
    subtopic: "Program to an Interface Principle",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When declaring `List<User> users = new ArrayList<>();` in Java or accepting `IEnumerable<T>` in C# method signatures instead of concrete `LinkedList<T>`, what engineering benefit applies?",
      ar: "عند استخدام الواجهة العامة في المعاملات مثل `IEnumerable<T>` أو `List<User>` بدل النوع الخرساني المحدد `LinkedList<T>`، ما الفائدة الهندسية؟"
    },
    correct: {
      en: "Callers decouple from concrete backing implementations so storage swaps cleanly later",
      ar: "فصل المستدعي عن بنية التخزين الداخلية لتسهيل تبديلها لاحقا دون كسر العقود"
    },
    distractors: [
      {
        en: "Forces virtual runtime overhead eliminating stack array allocation optimization",
        ar: "يفرض كلفة افتراضية تلغي تحسينات تخصيص المصفوفة في المكدس"
      },
      {
        en: "Allows concrete subclasses to violate method return nullability invariants freely",
        ar: "يسمح للفئات الفرعية بخرق شروط القيم الفارغة في النتائج بحرية"
      },
      {
        en: "Automatically compiles array structures directly into immutable SQL database tables",
        ar: "يترجم المصفوفات تلقائيا إلى جداول قاعدة بيانات غير قابلة للتعديل"
      }
    ],
    explanation: {
      en: "Accepting the minimal abstract contract (`IEnumerable` / `List`) avoids leaking implementation specifics and welcomes arrays, sets, or custom streams seamlessly.",
      ar: "قبول الواجهة المجردة الأوسع يحرر التطوير من ربط الواجهات بتفصيل داخلي واحد."
    }
  },
  {
    id: "V2-DT5-017",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Why Floyd Build-Heap Beats Push Loop",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 0,
    question: {
      en: "Why does Floyd's bottom-up `heapify` (calling `siftDown` from `N/2 - 1` down to `0`) build a heap in strict `O(N)` instead of `N` consecutive `siftUp` pushes (`O(N log N)`)?",
      ar: "لماذا تبني خوارزمية فلويد من أسفل لأعلى (`siftDown` من `N/2 - 1` إلى `0`) الكومة في `O(N)` بدل `O(N log N)`؟"
    },
    correct: {
      en: "75% of nodes sit near the bottom with 0-1 siftDown hops while few sit near root",
      ar: "معظم العقد (75%+) قرب القاع وتحتاج 0-1 خطوة هبوط فقط، والقلة قرب الجذر"
    },
    distractors: [
      {
        en: "Bottom-up siftDown skips checking right children whenever array size N stays odd",
        ar: "تتخطى siftDown فحص الابن الأيمن كلما كان حجم المصفوفة فرديا"
      },
      {
        en: "Repeated siftUp pushes sort the entire array lexicographically before exiting",
        ar: "عمليات الرفع المتتالية تفرز المصفوفة بالكامل تصاعديا قبل الانتهاء"
      },
      {
        en: "Floyd's algorithm allocates an auxiliary hash table accelerating swaps cleanly to O(1)",
        ar: "تحجز خوارزمية فلويد جدول تجزئة لتسريع التبديل إلى زمن ثابت"
      }
    ],
    explanation: {
      en: "Leaves (`50%`) do `0` swaps; height-1 nodes (`25%`) do `<= 1`; summing `(N/2^h)*h` converges cleanly to `<= 2N = O(N)`.",
      ar: "المجموع المتسلسل `sum(h / 2^h)` يؤول إلى ثابت 2، فالكلفة الخطية الإجمالية مؤكدة رياضيا."
    }
  },
  {
    id: "V2-DT5-018",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Algorithms",
    topic: "Heapsort & Tries",
    subtopic: "Top-K Streaming Selection Complexity",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "Given `N = 10,000,000` click events streaming sequentially, how do you maintain the `K = 100` highest values using minimal RAM and optimal speed?",
      ar: "مع تدفق `N = 10,000,000` حدث متتالٍ، كيف تحتفظ بأعلى `K = 100` قيمة بأقل ذاكرة وأفضل تعقيد زمني؟"
    },
    correct: {
      en: "Keep a Min-Heap of size K=100 evicting root when larger arrives (O(N log K), O(K) RAM)",
      ar: "الاحتفاظ بكومة صغرى حجمها K=100 وطرد جذرها متى وصلت قيمة أكبر (O(N log K))"
    },
    distractors: [
      {
        en: "Push all ten million items into a Max-Heap consuming O(N log N) sorting cost",
        ar: "إدخال جميع الملايين العشرة في كومة كبرى بتكلفة O(N log N)"
      },
      {
        en: "Run full Quicksort every thousand events dropping half of memory pages cleanly",
        ar: "تشغيل فرز سريع كامل كل ألف حدث وإسقاط نصف الصفحات"
      },
      {
        en: "Store every string inside a Trie prefix dictionary requiring zero comparisons",
        ar: "حفظ كل القيم داخل شجرة بادئات Trie بلا أي عمليات مقارنة"
      }
    ],
    explanation: {
      en: "Counter-intuitively, finding Top-K LARGEST uses a **Min-Heap** of size `K`: the smallest of your top K sits right at root `[0]` as an O(1) gatekeeper.",
      ar: "الحد الأدنى بين الـ K الكبار يقف حارسا في جذر Min-Heap؛ من يتغلّب عليه يطرده ويدخل مكانه."
    }
  },
  {
    id: "V2-DT5-019",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "Operating Systems",
    topic: "Concurrency",
    subtopic: "Mutex vs Spinlock Sleep",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Why should application threads holding a lock across slow disk I/O (10ms) use a blocking **Mutex** rather than a user-space **Spinlock** on a 2-core CPU?",
      ar: "لماذا ينبغي عند حمل قفل عبر عملية قرص بطيئة (10ms) استخدام قفل حجب **Mutex** بدل **Spinlock** على معالج ثنائي الأنوية؟"
    },
    correct: {
      en: "Waiting waiters sleep freeing CPU cores instead of spinning uselessly for 10ms",
      ar: "ينام الخيط المنتظر محررا النواة لبقية العمل بدل الدوران الفارغ وحرق 100% معالج"
    },
    distractors: [
      {
        en: "Spinlocks automatically disable hardware CAS atomic memory fences on dual cores",
        ar: "تعطل أقفال الدوران تعليمات CAS الذرية تلقائيا على الأنوية الثنائية"
      },
      {
        en: "Mutexes run lock-free critical sections allowing multiple writers in simultaneously",
        ar: "تتيح أقفال Mutex دخول عدة كاتبين للمنطقة الحرجة في آن واحد"
      },
      {
        en: "User-space spinlocks fail completely unless every core executes kernel Ring 0 drivers",
        ar: "تفشل أقفال الدوران تماما ما لم تنفذ كل نواة تعريفات النواة Ring 0"
      }
    ],
    explanation: {
      en: "Spinlocks pay off only for ultra-short nanosecond kernel critical sections on multi-core (less than ~2 context switches); sleeping Mutexes yield cores during longer waits.",
      ar: "الدوران مفيد فقط لانتظار نانو-ثوانٍ على نوى متعددة؛ غير ذلك نستخدم Mutex لينام المنتظر ولا يهدر الطاقة."
    }
  },
  {
    id: "V2-DT5-020",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "Operating Systems",
    topic: "Concurrency",
    subtopic: "Semaphore Wait Order Deadlock",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "c",
    codeSnippet: "// Producer:\nwait(mutex);\nwait(emptySlots);\n/* enqueue */\nsignal(mutex);\nsignal(fullSlots);",
    slotIndex: 3,
    question: {
      en: "In Bounded-Buffer Producer-Consumer, what catastrophic deadlock occurs here when the buffer is FULL (`emptySlots == 0`)?",
      ar: "في مشكلة المنتج والمستهلك، ما الاختناق الكارثي الذي يقع في هذا الكود عندما يمتلئ المخزن (`emptySlots == 0`)؟"
    },
    correct: {
      en: "Producer sleeps on emptySlots while holding mutex, blocking Consumer from draining it",
      ar: "ينام المنتج على emptySlots وهو يحمل mutex، فيمنع المستهلك من إفراغ الخانات"
    },
    distractors: [
      {
        en: "Consumer increments signal(fullSlots) causing buffer capacity overflow cleanly",
        ar: "يرفع المستهلك signal(fullSlots) مسببا طفحا في سعة المخزن"
      },
      {
        en: "Mutex semaphore unlocks implicitly whenever kernel threads sleep on condition queues",
        ar: "ينفك قفل mutex تلقائيا كلما نام خيط في طابور انتظار السيمافور"
      },
      {
        en: "Buffer arrays drop oldest item pointers freeing space without waiting for Consumer",
        ar: "تسقط المصفوفة أقدم مؤشر لتحرير مساحة دون انتظار المستهلك"
      }
    ],
    explanation: {
      en: "Wait on resource semaphore (`wait(empty)` / `wait(full)`) MUST strictly precede acquiring `wait(mutex)`!",
      ar: "يجب فحص السيمافور المحصِي أولا قبل الإمساك بـ mutex، وإلا نام حامل المفتاح ومنع المستهلك من الدخول!"
    }
  },
  {
    id: "V2-DT5-021",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "Networking",
    topic: "Switching & VLANs",
    subtopic: "802.1Q VLAN Trunk Isolation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does configuring VLAN 10 (Engineering) and VLAN 20 (Guest Wi-Fi) on one physical 48-port switch improve security AND network efficiency?",
      ar: "كيف يعزز إعداد شبكتين افتراضيتين VLAN 10 وVLAN 20 على مبدل واحد الأمان والكفاءة معا؟"
    },
    correct: {
      en: "Splits one switch into isolated L2 Broadcast Domains requiring an L3 Router to cross",
      ar: "يقسم المبدل إلى نطاقات بث منفصلة L2 يتطلب العبور بينها موجها في الطبقة الثالثة"
    },
    distractors: [
      {
        en: "Encrypts every Ethernet MAC frame natively using IPsec end-to-end tunnels",
        ar: "يشفر كل إطار MAC محلي تلقائيا بأنفاق IPsec من الطرف للطرف"
      },
      {
        en: "Shares single ARP broadcasts freely between Guest and Engineering host MACs",
        ar: "يشارك بث ARP بحرية بين أجهزة الضيوف وفريق الهندسة"
      },
      {
        en: "Merges all IPv4 CIDR blocks globally into one flat `/8` public LAN space",
        ar: "يدمج كافة الشبكات الفرعية في شبكة محلية واحدة مسطحة `/8`"
      }
    ],
    explanation: {
      en: "802.1Q tags isolate traffic cleanly across shared trunk links (`Trunk`), confining ARP/broadcasts strictly per VLAN and forcing L3 firewall policies between VLANs.",
      ar: "تعزل VLANs نطاقات البث بالطبقة الثانية وكأنها مبدلات منفصلة، فلا تتصل إلا عبر Router/Firewall."
    }
  },
  {
    id: "V2-DT5-022",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-ipv4-cidr",
    domain: "Networking",
    topic: "IP Subnetting",
    subtopic: "Why Subtract 2 Usable Hosts",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "For subnet `10.0.5.0/29` (`32 - 29 = 3` host bits), why are only `6` (`2^3 - 2`) IPv4 addresses assignable to actual machines, and what are the reserved two?",
      ar: "في الشبكة الفرعية `10.0.5.0/29` (`3` بتات للمضيفين)، لماذا لا يصلح للتعيين سوى `6` عناوين (`2^3 - 2`)، وما هما العنوانان المحجوزان؟"
    },
    correct: {
      en: "Network ID (all-zeros .0) and Directed Broadcast (all-ones .7) are reserved",
      ar: "عنوان الشبكة (كلها أصفار .0) وعنوان البث (كلها وحايد .7) محجوزان"
    },
    distractors: [
      {
        en: "DNS servers always claim `.1` and `.2` natively on every router subnet",
        ar: "تحجز خوادم DNS العنوانين `.1` و`.2` تلقائيا في كل شبكة فرعية"
      },
      {
        en: "Reserved two represent loopbacks `.127` and multicast group `.224` everywhere",
        ar: "يمثل المحجوزان عنوان الاسترجاع `.127` وعنوان البث المتعدد `.224`"
      },
      {
        en: "ISPs lock two addresses exclusively inside private NAT PAT lookup ports",
        ar: "يغلق المزودون عنوانين حصريا داخل جداول منافذ NAT الخاصة"
      }
    ],
    explanation: {
      en: "`10.0.5.0` identifies the subnet itself; `10.0.5.7` broadcasts to everyone in it; usable host range spans `10.0.5.1 .. 10.0.5.6`.",
      ar: "أول عنوان يحدد الشبكة وآخر عنوان للبث العام بداخلها، والمضيفون يشغلون `.1` إلى `.6`."
    }
  },
  {
    id: "V2-DT5-023",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "Networking",
    topic: "TCP Congestion & Flow",
    subtopic: "Flow Control (rwnd) vs Congestion (cwnd)",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Distinguish TCP Flow Control (`rwnd`) from Congestion Control (`cwnd`) accurately:",
      ar: "ميّز بدقة بين التحكم في التدفق (`Flow Control / rwnd`) والتحكم في الازدحام (`Congestion Control / cwnd`) في TCP:"
    },
    correct: {
      en: "rwnd protects slow receiver app buffers; cwnd prevents overloading intermediate network routers",
      ar: "يحمي rwnd مخزن المستقبل البطيء، بينما يمنع cwnd اختناق موجهات الشبكة الوسيطة"
    },
    distractors: [
      {
        en: "rwnd detects packet drops on backbone fiber while cwnd tracks browser CPU usage",
        ar: "يكشف rwnd فقد الحزم على الكابلات بينما يراقب cwnd استهلاك معالج المتصفح"
      },
      {
        en: "Sender always transmits at max(rwnd, cwnd) overriding receiver buffer limits",
        ar: "يرسل المرسل دائما وفق max(rwnd, cwnd) متجاوزا سعة مخزن المستقبل"
      },
      {
        en: "UDP enforces identical AIMD sawtooth rwnd throttling across DNS sockets",
        ar: "يطبق UDP نفس خوارزمية AIMD وتقليص rwnd على مقابس DNS"
      }
    ],
    explanation: {
      en: "Effective unacknowledged flight ceiling equals `min(rwnd, cwnd)`: honoring both the peer's advertised receive buffer AND bottleneck link capacity.",
      ar: "الحد الفعلي لما يُرسل دون تأكيد هو الأصغر بين قدرة المستقبل `rwnd` وسعة الشبكة `cwnd`."
    }
  },
  {
    id: "V2-DT5-024",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "Software Engineering",
    topic: "Git Workflows",
    subtopic: "Why --force-with-lease Beats --force",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "After rebasing your PR branch `feat/search` locally, why must you run `git push --force-with-lease` instead of raw `git push --force`?",
      ar: "بعد إجراء `rebase` محليا لفرعك `feat/search`، لماذا يُفضل `--force-with-lease` على `--force` الخام؟"
    },
    correct: {
      en: "Aborts safely if someone else pushed newer remote commits you haven't fetched",
      ar: "يتوقف بأمان إذا دفع زميل التزامات أحدث على الفرع البعيد لم تسحبها بعد"
    },
    distractors: [
      {
        en: "Converts rewritten merge commits automatically into fast-forward local tags",
        ar: "يحوّل التزامات الدمج المعادة تلقائيا إلى وسوم محلية سريعة"
      },
      {
        en: "Squashes branch commits straight onto origin main bypassing branch protection rules",
        ar: "يضغط التزامات الفرع مباشرة داخل main متجاوزا قواعد حماية الفرع"
      },
      {
        en: "Preserves original SHA commit identifiers untouched even after editing history",
        ar: "يحفظ بصمات SHA القديمة كما هي دون تغيير حتى بعد تعديل التاريخ"
      }
    ],
    explanation: {
      en: "Raw `--force` blindly overwrites the remote ref; `--force-with-lease` verifies the remote pointer still matches what you last fetched before replacing.",
      ar: "الـ force-with-lease يتحقق أن أحداً لم يسبقك بدفع تحديث على الفرع البعيد قبل الكتابة فوقه."
    }
  },
  {
    id: "V2-DT5-025",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope & WBS",
    subtopic: "Deliverable-Oriented vs Action WBS",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Following PMI's 100% Rule, should a Work Breakdown Structure (`WBS`) list NOUN deliverables (e.g., `1.2 Auth Module`, `1.2.1 OAuth Endpoint`) or random VERB actions (`Write Code`, `Hold Meeting`)?",
      ar: "وفقا لقاعدة 100% في إدارة المشاريع، هل ينبغي لهيكل تجزئة العمل (`WBS`) تفكيك المخرجات بالأسماء (مثل `وحدة المصادقة`) أم الأفعال العامة (`كتابة كود`, `عقد اجتماع`)؟"
    },
    correct: {
      en: "Noun deliverables decomposing 100% of verified project outputs without extra gold-plating",
      ar: "مخرجات اسمية تغطي 100% من نواتج المشروع القابلة للقياس بلا زيادة أو نقصان"
    },
    distractors: [
      {
        en: "Recurring daily standup meetings regardless of concrete feature completion",
        ar: "الاجتماعات اليومية الدورية بغض النظر عن المخرجات البرمجية الملموسة"
      },
      {
        en: "Optional stretch features developers silently add unrequested ('Gold Plating')",
        ar: "ميزات إضافية يضيفها المطورون صمتا دون طلب العميل (تلميع زائد)"
      },
      {
        en: "Strictly technical activities omitting QA documentation, legal audit, and rollout",
        ar: "الأنشطة البرمجية فقط مع إغفال التوثيق والاختبارات والإطلاق القانوني"
      }
    ],
    explanation: {
      en: "A deliverable-oriented WBS partitions concrete verifiable outputs summing to exact 100% scope (including QA/docs/deploy), preventing forgotten deliverables and gold-plating.",
      ar: "تجزيء المخرجات الاسمية يضمن شمول كل ما ينتظره العميل (بما في ذلك الاختبار والإطلاق) دون نسيان أو إضافات عشوائية."
    }
  },
  {
    id: "V2-DT5-026",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Project Scheduling",
    subtopic: "Crashing vs Fast-Tracking Risk",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Your launch deadline slipped by 5 days, and Finance rejects overtime budget (`$0 extra cash`). Between Crashing and Fast-Tracking Critical Path tasks, which works and what risk rises?",
      ar: "تأخر موعد الإطلاق 5 أيام ورفضت المالية أي ميزانية إضافية (`0$`). بين تقنيتي Crashing وFast-Tracking، أيهما تناسب الميزانية الصفرية وما خطرها؟"
    },
    correct: {
      en: "Fast-Tracking overlaps sequential phases in parallel raising rework risk",
      ar: "تقنية Fast-Tracking بتشغيل مراحل متتابعة بالتوازي مع ارتفاع خطر إعادة العمل"
    },
    distractors: [
      {
        en: "Crashing hires extra contractors onto non-critical paths at zero cost",
        ar: "تقنية Crashing بتوظيف مقاولين إضافيين للمهام غير الحرجة مجانا"
      },
      {
        en: "Fast-Tracking eliminates dependencies mathematically without touching quality risks",
        ar: "تقنية Fast-Tracking تلغي الاعتماديات رياضيا بلا أي تأثير على المخاطر"
      },
      {
        en: "Crashing cuts zero-float task estimates arbitrarily ignoring engineering effort",
        ar: "تقنية Crashing تختصر تقديرات المهام الحرجة اعتباطا دون جهد إضافي"
      }
    ],
    explanation: {
      en: "Crashing trades cash/resources to compress critical tasks; Fast-Tracking compresses schedule without extra budget by overlapping dependent steps (e.g., coding UI before API freezes) - risking rework.",
      ar: "الـ Crashing يكلف مالا إضافيا؛ أما Fast-Tracking فيوازي المراحل المتتابعة بغير تكلفة لكنه يخاطر بإعادة العمل لو تغير الأول."
    }
  },
  {
    id: "V2-DT5-027",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Agile Metrics",
    subtopic: "Little's Law & WIP Limit",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Using Little's Law (`Avg Cycle Time = Avg WIP / Avg Throughput`), what speeds up ticket delivery fastest if developers stay maxed out juggling 18 'In Progress' tickets?",
      ar: "وفقا لقانون ليتل (`متوسط دورة الإنجاز = العمل قيد التنفيذ / الإنتاجية`)، كيف تسرّع تسليم التذاكر عندما يكدس المطورون 18 مهمة 'قيد العمل' معا؟"
    },
    correct: {
      en: "Lower strict WIP limits (finish open work before pulling new tickets)",
      ar: "خفض حد العمل المتزامن WIP (إنهاء المفتوح قبل سحب مهام جديدة)"
    },
    distractors: [
      {
        en: "Push 10 more backlog tickets into Active Progress so workers juggle more items",
        ar: "دفع عشر تذاكر إضافية إلى عمود التنفيذ لزيادة حماس الفريق"
      },
      {
        en: "Inflate Story Point numbers on small bugs artificially to boost sprint velocity charts",
        ar: "تضخيم نقاط القصة للعلل الصغيرة اصطناعيا لرفع رسم السرعة"
      },
      {
        en: "Remove Done column definitions allowing half-tested branches to count completed",
        ar: "إلغاء معايير عمود الإنجاز لاحتساب الفروع غير المختبرة كمكتملة"
      }
    ],
    explanation: {
      en: "Lowering WIP cuts context-switching thrash and directly reduces Cycle Time proportionally without demanding longer work hours ('Stop starting, start finishing!').",
      ar: "تقليص التشتت بتخفيض WIP يخفض زمن التسليم لكل تذكرة تلقائيا ويرفع التركيز."
    }
  },
  {
    id: "V2-DT5-028",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Stakeholders & RACI",
    subtopic: "Single Accountable RACI Rule",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a RACI Responsibility Matrix, why should every single critical deliverable have **EXACTLY ONE `A` (Accountable)** person assigned?",
      ar: "في مصفوفة المسؤوليات RACI، لماذا يجب تعيين شخص واحد فقط بالضبط في خانة **المسؤول النهائي `A` (Accountable)** لكل مخرج رئيسي؟"
    },
    correct: {
      en: "Single decision owner prevents diffused blame and contradictory final sign-offs",
      ar: "وجود مالك قرار واحد يمنع تشتت المسؤولية وتضارب التوقيعات النهائية"
    },
    distractors: [
      {
        en: "Because multiple Responsible developers can never collaborate executing one task",
        ar: "لأن المطورين المنفذين يعجزون عن العمل معا على مهمة واحدة"
      },
      {
        en: "Informed executives require final veto authority on daily engineering commits",
        ar: "لأن المطلعين يجب أن يملكوا حق النقض على كل التزام يومي للكود"
      },
      {
        en: "Zero Accountable owners lets self-organizing scrum teams rotate blame smoothly",
        ar: "غياب المالك الواحد يتيح تدوير المسؤولية بسلاسة عند الإخفاق"
      }
    ],
    explanation: {
      en: "Multiple people can be `R` (doing the work), `C` (consulted), or `I` (informed), yet `'When everyone is accountable, nobody is'` - keep strictly 1 `A` per row.",
      ar: "يتعدد المنفذون والمستشارون (`R, C`)، أما صاحب القرار والمساءلة النهائية (`A`) فلا بد أن يكون واحدا."
    }
  }
];

export const SESSION_DEPTH_TOPUP_PART5_BUNDLE = buildScopedQuestions(SPECS);
