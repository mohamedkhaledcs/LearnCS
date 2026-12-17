import type { ExternalReference } from "../../schema/concept";

const r = (
  title: string,
  url: string,
  type: ExternalReference["type"],
  source: string,
  category: string,
  en: string,
  ar: string
): ExternalReference => ({
  title,
  url,
  type,
  source,
  category,
  language: "bilingual",
  description: { en, ar }
});

export const SESSION_REFS_CATALOG: Record<string, ExternalReference[]> = {
  // Pre-Programming
  "sess-cb-os-interface": [
    r("OSTEP: Introduction to Operating Systems", "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf", "documentation", "OSTEP", "OS Basics", "Virtualization, syscalls, and OS kernel abstractions.", "الافتراضية ونداءات النظام ودور النواة."),
    r("roadmap.sh: Computer Hardware & OS", "https://roadmap.sh/computer-science", "roadmap", "roadmap.sh", "Foundations", "Kernel privilege boundaries and interrupt dispatch.", "صلاحيات النواة والمقاطعات ونظام التشغيل.")
  ],
  "sess-drep-signed-overflow": [
    r("CS50: Binary & Two's Complement Guide", "https://cs50.harvard.edu/x/", "article", "Harvard CS50", "Binary", "Signed binary representation and integer wrap arithmetic.", "النظام الثنائي وتمثيل المتمم الثنائي للأعداد السالبة."),
    r("cppreference: Signed Integer Arithmetic", "https://en.cppreference.com/w/cpp/language/types", "documentation", "cppreference", "Integers", "Bit widths, signed bounds, and overflow guarantees.", "أحجام الأعداد الصحيحة وحدود التجاوز في C++.")
  ],
  "sess-drep-encoding-ieee754": [
    r("UTF-8 Everywhere Manifesto", "https://utf8everywhere.org/", "article", "UTF-8 Everywhere", "Text Encoding", "How Unicode code points encode cleanly into variable-byte UTF-8.", "لماذا يسود ترميز UTF-8 متغير الطول عالمياً."),
    r("IEEE-754 Floating Point Visualizer", "https://0.30000000000000004.com/", "article", "0.30000000000000004", "Floating Point", "Why base-2 floats round base-10 fractions like 0.1.", "توضيح دقة IEEE-754 وتقريب الكسور العشرية.")
  ],
  "sess-bin-boolean-gates": [
    r("NAND2Tetris: Boolean Logic Foundations", "https://www.nand2tetris.org/", "documentation", "NAND2Tetris", "Digital Logic", "Building AND, OR, XOR, and Mux circuits from NAND gates.", "بناء البوابات والدوائر التوافقية من الأساس."),
    r("MDN: Logical Operators Reference", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND", "documentation", "MDN", "Logic", "Truth tables, short-circuit evaluation, and boolean precedence.", "قواعد البوابات المنطقية وجداول الصواب.")
  ],
  "sess-iwb-dns-http-browser": [
    r("MDN: How the Web Works (DNS to Render)", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works", "documentation", "MDN", "Web Networking", "Tracing DNS resolution, TCP packets, HTTP verbs, and DOM painting.", "رحلة طلب الويب من استعلام DNS حتى رسم الصفحة."),
    r("MDN: Populating the Page - How Browsers Work", "https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work", "documentation", "MDN", "Browsers", "HTML parsing, CSSOM, render tree construction, and layout painting.", "كيف يحلل المتصفح الصفحات ويعرضها على الشاشة.")
  ],
  "sess-prg-compilers-interpreters": [
    r("LearnCpp: Introduction to the Compiler & Linker", "https://www.learncpp.com/cpp-tutorial/introduction-to-the-compiler-linker-and-libraries/", "documentation", "LearnCpp", "Toolchains", "How compilers, object files, and linkers assemble machine executables.", "مراحل عمل المترجم والرابط لإنتاج الملفات التنفيذية."),
    r("Python Docs: Bytecode & Interpreter Cycle", "https://docs.python.org/3/glossary.html#term-bytecode", "documentation", "Python Docs", "Interpreters", "How dynamic languages compile source to VM bytecode before execution.", "تنفيذ الشيفرة الوسطية في المفسرات الحديثة.")
  ],
  "sess-arch-instruction-cycle": [
    r("OSTEP: Limited Direct Execution", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf", "documentation", "OSTEP", "CPU & Traps", "Instruction registers, traps, and hardware mode transitions.", "دورة الجلب والتنفيذ وانتقال أوضاع الحماية."),
    r("CS50: CPU Cycle & Assembly Foundations", "https://cs50.harvard.edu/x/", "article", "Harvard CS50", "Architecture", "Registers, ALU operations, and instruction pointer decoding.", "السجلات ووحدة ALU وفك تشفير التعليمات.")
  ],
  "sess-arch-memory-cache": [
    r("Gallop Through Memory: L1/L2/RAM Caches", "https://people.freebsd.org/~lstewart/articles/cpumemory.pdf", "documentation", "Ulrich Drepper", "Memory Architecture", "Canonical deep dive on CPU cache lines, prefetching, and memory stalls.", "المرجع الأشهر لفهم الذاكرة المخبئية وسطـور الكاش."),
    r("CSES / USACO: Memory Cache Locality Impact", "https://usaco.guide/general/fast-io", "article", "USACO Guide", "Performance", "Practical impact of contiguous scans vs pointer jumping on speed.", "تأثير محلية الكاش على سرعة الخوارزميات عملياً.")
  ],
  "sess-arch-pipelining-hazards": [
    r("Wikipedia: Classic RISC Instruction Pipeline", "https://en.wikipedia.org/wiki/Instruction_pipelining", "article", "CS Reference", "Hardware Pipelining", "IF, ID, EX, MEM, WB pipeline stages and structural/data/control hazards.", "مراحل الأنابيب الخمس ومخاطر البيانات والتفرع."),
    r("roadmap.sh: Computer Architecture Roadmap", "https://roadmap.sh/computer-science", "roadmap", "roadmap.sh", "CPU Design", "Branch prediction, speculative execution, and pipelining throughput.", "خارطة التنبؤ بالتفرع وتحسين إنتاجية المعالج.")
  ],

  // Programming Fundamentals
  "sess-var-casting-expressions": [
    r("LearnCpp: Explicit Type Conversion (Casting)", "https://www.learncpp.com/cpp-tutorial/explicit-type-conversion-casting-and-static-cast/", "documentation", "LearnCpp", "Type Casting", "Why static_cast outperforms unsafe C-style casts cleanly.", "التحويل الصريح بين الأنواع وتجنب الأخطاء الصامتة."),
    r("MDN: Expressions & Operator Precedence", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence", "documentation", "MDN", "Operators", "Official precedence table preventing subtle arithmetic and modulo bugs.", "جدول أولوية المعاملات الرياضية والمنطقية.")
  ],
  "sess-cond-branching-switch": [
    r("LearnCpp: Switch Statements & Fallthrough", "https://www.learncpp.com/cpp-tutorial/switch-statement-basics/", "documentation", "LearnCpp", "Control Flow", "Switch jumps, implicit fallthrough traps, and clean enum matching.", "قواعد جملة switch وأخطاء السقوط التلقائي."),
    r("Refactoring Guru: Replace Nested Conditionals", "https://refactoring.guru/replace-nested-conditional-with-guard-clauses", "article", "Refactoring Guru", "Clean Code", "Early return guard clauses making branching flat and legible.", "تبسيط التفرعات المعقدة عبر حراس الخروج المبكر.")
  ],
  "sess-loop-for-nested": [
    r("LearnCpp: For Loops & Off-By-One Safety", "https://www.learncpp.com/cpp-tutorial/for-statements/", "documentation", "LearnCpp", "Iteration", "Choosing signed counters, loop invariants, and nested complexity traps.", "قواعد حلقات For وتفادي أخطاء الحدود ±1."),
    r("USACO Guide: Complete Search With Nested Loops", "https://usaco.guide/bronze/intro-complete", "article", "USACO Guide", "Iteration Patterns", "Bounding quadratic pairs and avoiding extra loop work.", "تطبيقات الحلقات المتداخلة وضبط تعقيدها.")
  ],
  "sess-fn-passing-scope": [
    r("LearnCpp: Pass by Reference vs Value", "https://www.learncpp.com/cpp-tutorial/pass-by-lvalue-reference/", "documentation", "LearnCpp", "Functions", "Avoiding costly deep copies with const references while protecting callers.", "الفرق بين التمرير بالقيمة والمرجع الثابت في الدوال."),
    r("MDN: Variable Scope & Hoisting Mechanics", "https://developer.mozilla.org/en-US/docs/Glossary/Scope", "documentation", "MDN", "Scope", "Lexical block scope, shadowing dangers, and cleaner helper design.", "نطاق المتغيرات ومخاطر حجب الأسماء (Shadowing).")
  ],
  "sess-fn-pure-closures": [
    r("MDN: Closures Explained With Practical Cases", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures", "documentation", "MDN", "Closures", "How inner functions capture enclosing lexical environments cleanly.", "كيف تحفظ الدوال المغلقة سياق المتغيرات المحيطة."),
    r("Martin Fowler: Side-Effect Free Functions", "https://martinfowler.com/bliki/FunctionLength.html", "article", "Martin Fowler", "Functional Craft", "Writing cohesive pure functions that are trivial to unit test.", "مزايا الدوال النقية خالية الآثار الجانبية.")
  ],
  "sess-mem-pointers-ownership": [
    r("cppreference: std::unique_ptr & RAII", "https://en.cppreference.com/w/cpp/memory/unique_ptr", "documentation", "cppreference", "Memory Ownership", "Deterministic destructors and single-owner smart pointers preventing leaks.", "إدارة الملكية الذكية وتدمير الموارد التلقائي RAII."),
    r("LearnCpp: Pointers & References Guide", "https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/", "documentation", "LearnCpp", "Pointers", "Addresses, dereferencing, null guards, and safe non-null references.", "العناوين والمؤشرات والفروقات بينها وبين المراجع.")
  ],
  "sess-mem-leaks-sanitizers": [
    r("Google Sanitizers: AddressSanitizer (ASan) Wiki", "https://github.com/google/sanitizers/wiki/AddressSanitizer", "documentation", "Sanitizers", "Memory Debugging", "Detecting use-after-free, heap overflows, and leaks instantly during runs.", "اكتشاف تسريبات الذاكرة والمؤشرات المعلقة عبر ASan."),
    r("Valgrind Documentation: Memcheck Quick Start", "https://valgrind.org/docs/manual/quick-start.html", "documentation", "Valgrind", "Profiling", "Pinpointing uninitialized reads and unfreed heap blocks accurately.", "أداة Valgrind لفحص أخطاء الذاكرة وتتبعها.")
  ],

  // Arrays, Recursion, OOP
  "sess-arr-strings-immutability": [
    r("MDN: UTF-16 & Immutable String Internals", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String", "documentation", "MDN", "Strings", "Why repeated `+` loops allocate quadratically vs StringBuilder buffers.", "ثبات النصوص ولماذا يُفضّل التجميع عبر مصفوفة أو StringBuilder."),
    r("cppreference: std::string Capacity & SSO", "https://en.cppreference.com/w/cpp/string/basic_string", "documentation", "cppreference", "Strings", "Amortized growth, Small String Optimization, and O(1) indexing.", "آليات النمو والنصوص القصيرة المحسّنة في C++.")
  ],
  "sess-arr-matrices-traversal": [
    r("LearnCpp: Multidimensional Arrays & Memory Order", "https://www.learncpp.com/cpp-tutorial/multidimensional-arrays/", "documentation", "LearnCpp", "2D Arrays", "Row-major contiguous layout vs cache-thrashing column scans.", "ترتيب الصفوف المتجاور وتأثيره على سرعة مصفوفات 2D."),
    r("CSES: Grid Paths & 2D Simulation Drills", "https://cses.fi/problemset/", "cp_platform", "CSES", "Practice", "Directional delta arrays (dr/dc) and grid traversal bounds.", "تدريبات الشبكات الثنائية ومصفوفات الاتجاه.")
  ],
  "sess-acp-diff-arrays": [
    r("USACO Guide: Prefix Sums & Difference Arrays", "https://usaco.guide/silver/prefix-sums", "article", "USACO Guide", "Range Updates", "Combining static prefix queries cleanly with O(1) offline range increments.", "المجاميع البادئة ومصفوفات الفروق لتحديث النطاقات بـ O(1)."),
    r("CP-Algorithms: Difference Array & Prefix Sum Notes", "https://cp-algorithms.com/", "cp_platform", "CP-Algorithms", "Arrays", "Multi-dimensional 2D prefix sums and range update tricks.", "تقنيات النطاقات المسبقة في المسابقات البرمجية.")
  ],
  "sess-acp-kadane-histograms": [
    r("Wikipedia: Kadane's Maximum Subarray Algorithm", "https://en.wikipedia.org/wiki/Maximum_subarray_problem", "article", "CS Reference", "Array Patterns", "Linear-time invariant tracking max ending at current index.", "خوارزمية كادان الخطية لحساب أكبر مجموع فرعي."),
    r("CSES: Maximum Subarray Sum Benchmark", "https://cses.fi/problemset/task/1643", "practice_problem", "CSES", "Practice", "Standard 10^5 benchmark validating O(N) Kadane implementation.", "مسألة قياسية لاختبار كادان على مليون عنصر.")
  ],
  "sess-rec-trees-divide-conquer": [
    r("MIT OCW: Recursion & Divide-and-Conquer Notes", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "documentation", "MIT OCW", "Algorithms", "Visualizing recursion trees, overlapping states, and recurrence sums.", "أشجار العودية واستراتيجيات فرق تسد في خوارزميات MIT."),
    r("VisuAlgo: Recursion Tree Animator", "https://visualgo.net/en/recursion", "article", "VisuAlgo", "Visualizers", "Interactive DAG/tree view exposing overlapping Fibonacci calls.", "عرض تفاعلي لشجرة الاستدعاءات والعمل المكرر.")
  ],
  "sess-rec-backtracking": [
    r("USACO Guide: Permutations, Subsets & Pruning", "https://usaco.guide/bronze/complete-rec", "article", "USACO Guide", "Backtracking", "Do-Recurse-Undo pattern for N-Queens, subsets, and Sudoku search.", "أنماط التراجع وبناء فضاء الحالات وتقليمها."),
    r("CP-Algorithms: Combinatorial Search Generation", "https://cp-algorithms.com/", "cp_platform", "CP-Algorithms", "Recursion", "Generating lexicographic subsets and pruning early invalid paths.", "توليد التوافيق والتباديل مع التقليم المبكر.")
  ],
  "sess-oop-constructors-lifecycle": [
    r("LearnCpp: Constructors & Member Initializer Lists", "https://www.learncpp.com/cpp-tutorial/constructors/", "documentation", "LearnCpp", "OOP Lifecycle", "Enforcing class invariants from object birth through destruction.", "دور المُنشئات وقوائم التهيئة في بناء كائنات صالحة دائماً."),
    r("Microsoft Learn: Constructors & Object Lifetime (.NET)", "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/constructors", "documentation", "Microsoft Learn", "OOP", "Constructor chaining, validation guards, and safe instantiation patterns.", "إدارة دورة حياة الكائن وتهيئة خصائصه.")
  ],
  "sess-oop-encapsulation": [
    r("Martin Fowler: Tell, Don't Ask Principle", "https://martinfowler.com/bliki/TellDontAsk.html", "article", "Martin Fowler", "Encapsulation", "Bundling state mutations directly inside owning cohesive methods cleanly.", "مبدأ Tell, Don't Ask لحماية تماسك الكائنات ومنع الفئات المجوفة."),
    r("Refactoring Guru: Encapsulate Collection", "https://refactoring.guru/encapsulate-collection", "article", "Refactoring Guru", "Refactoring", "Preventing external callers from bypassing list invariants via raw getters.", "منع كسر قواعد الفئة عبر إرجاع مجموعات قابلة للتعديل.")
  ],
  "sess-oop-interfaces-abstract": [
    r("Microsoft Learn: Abstract Classes vs Interfaces", "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces", "documentation", "Microsoft Learn", "Contracts", "When to share base state vs define small role capability contracts.", "الفرق المعماري بين الفئة المجردة والواجهة البرمجية."),
    r("Refactoring Guru: Interface Segregation & Adapter", "https://refactoring.guru/design-patterns/adapter", "article", "Refactoring Guru", "OOP Design", "Keeping contracts cohesive and wrapping external legacy APIs cleanly.", "فصل الواجهات وتغليف الأنظمة المتباينة بمحولات نظيفة.")
  ],
  "sess-oop-polymorphism-vtable": [
    r("LearnCpp: The Virtual Table (vtable) Mechanics", "https://www.learncpp.com/cpp-tutorial/the-virtual-table/", "documentation", "LearnCpp", "Polymorphism", "Behind-the-scenes vptr pointer lookups routing runtime overrides.", "كيف يوجّه جدول vtable الاستدعاءات الافتراضية وقت التشغيل."),
    r("Refactoring Guru: Strategy Dynamic Dispatch", "https://refactoring.guru/design-patterns/strategy", "article", "Refactoring Guru", "Design Patterns", "Replacing brittle type switches cleanly with polymorphic strategies.", "تحويل شروط التبديل المعقدة إلى كائنات متعددة الأشكال.")
  ],
  "sess-oop-abstract-classes": [
    r("Refactoring Guru: Template Method Pattern", "https://refactoring.guru/design-patterns/template-method", "article", "Refactoring Guru", "Abstract Classes", "Defining fixed skeleton algorithms inside base classes with subclass hooks.", "نمط المنهج القالب في الأصناف المجردة."),
    r("LearnCpp: Pure Virtual Functions & Abstract Base Classes", "https://www.learncpp.com/cpp-tutorial/pure-virtual-functions-abstract-base-classes-and-interface-classes/", "documentation", "LearnCpp", "C++ OOP", "Enforcing non-instantiable contracts while sharing invariant helper state.", "الدوال الافتراضية الصرفة ومنع إنشاء كائنات مجردة.")
  ],
  "sess-oop-interfaces-contracts": [
    r("Joel Spolsky: The Law of Leaky Abstractions", "https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/", "article", "Joel on Software", "Contracts", "Why interfaces must protect callers from underlying network/storage quirks.", "قانون تسرب التجريد وكيفية الحفاظ على عقود نظيفة."),
    r("Martin Fowler: Interface Segregation Principle Context", "https://martinfowler.com/bliki/RoleInterface.html", "article", "Martin Fowler", "Interfaces", "Designing focused Role Interfaces instead of bloated kitchen-sink APIs.", "تصميم واجهات الأدوار الضيقة بدلاً من الواجهات الضخمة.")
  ],

  // Discrete Math
  "sess-dm-quantifiers-predicates": [
    r("Book of Proof: Predicates & Quantifiers", "https://richardhammack.github.io/BookOfProof/", "documentation", "Book of Proof", "Discrete Math", "Negating forall/exists statements properly without logical scope errors.", "مرجع نفي المكممات الكلية والجزئية والمحمولات."),
    r("MIT OCW: Logic & Quantified Statements", "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/", "documentation", "MIT OCW", "Discrete Math", "Order sensitivity of nested quantifiers (forall x exists y vs reverse).", "تأثير ترتيب المكممات المتداخلة على معنى الجملة.")
  ],
  "sess-dm-boolean-inference": [
    r("Book of Proof: Logical Equivalences & Inference", "https://richardhammack.github.io/BookOfProof/", "documentation", "Book of Proof", "Inference", "Modus Ponens, Modus Tollens, contrapositive, and formal validity proofs.", "قواعد الاستدلال المنطقي والتكافؤ العكسي النقيض."),
    r("MDN: Boolean Truth Identities in Conditionals", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT", "documentation", "MDN", "Logic", "Simplifying compound negation predicates deterministically.", "تبسيط عبارات النفي المنطقية في البرمجة.")
  ],
  "sess-dm-relations-functions": [
    r("MIT OCW: Equivalence Relations, Partial Orders & Functions", "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/", "documentation", "MIT OCW", "Sets & Relations", "Reflexive, symmetric, transitive closure and injective/bijective maps.", "علاقات التكافؤ والترتيب والدوال المتقابلة."),
    r("Book of Proof: Sets, Relations & Functions", "https://richardhammack.github.io/BookOfProof/", "documentation", "Book of Proof", "Discrete Math", "Rigorous proofs verifying onto, one-to-one, and invertible mappings.", "براهين التباين والشمول والتقابل للدوال.")
  ],
  "sess-dm-proof-techniques": [
    r("Book of Proof: Induction & Contradiction Chapters", "https://richardhammack.github.io/BookOfProof/", "documentation", "Book of Proof", "Proofs", "Avoiding broken induction steps and framing clean proofs by contradiction.", "تقنيات البرهان المباشر والتناقض والاستقراء الرياضي."),
    r("MIT OCW: Strong Induction & State Invariants", "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/", "documentation", "MIT OCW", "Verification", "Proving algorithm termination and loop invariants using strong induction.", "توظيف الاستقراء القوي لإثبات صحة الخوارزميات.")
  ],
  "sess-dm-pigeonhole-inclusion": [
    r("CP-Algorithms: The Inclusion-Exclusion Principle", "https://cp-algorithms.com/combinatorics/inclusion-exclusion.html", "cp_platform", "CP-Algorithms", "Combinatorics", "Counting multi-set unions cleanly via alternating subset intersections.", "مبدأ التضمين والإقصاء مع أمثلة برمجية."),
    r("USACO Guide: Pigeonhole & Counting Combinatorics", "https://usaco.guide/gold/combo", "article", "USACO Guide", "Combinatorics", "Applying Pigeonhole bounds to hash collisions and subarray sums.", "تطبيقات مبدأ برج الحمام والعد.")
  ],
  "sess-dm-recurrences-master": [
    r("MIT OCW: Solving Recurrences & Master Theorem", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "documentation", "MIT OCW", "Recurrences", "Closing T(n) = aT(n/b) + f(n) across divide-and-conquer algorithms.", "حل العلاقات التكرارية بنظرية ماستر وشجرة الاستدعاء."),
    r("CP-Algorithms: Linear Recurrences & Matrix Expo", "https://cp-algorithms.com/algebra/fibonacci-numbers.html", "cp_platform", "CP-Algorithms", "Mathematics", "Accelerating Fibonacci/linear recurrences cleanly to O(log N).", "تسريع المتتاليات التكرارية بمصفوفة الأس الثنائي.")
  ],

  // Core Data Structures
  "sess-ll-doubly-circular": [
    r("cppreference: std::list Doubly Linked List", "https://en.cppreference.com/w/cpp/container/list", "documentation", "cppreference", "Linked Lists", "O(1) splicing/deletion with known iterator vs cache miss overheads.", "خوارزميات القوائم المترابطة المزدوجة وأداؤها المخبئي."),
    r("VisuAlgo: Doubly Linked List Interactive Demo", "https://visualgo.net/en/list", "article", "VisuAlgo", "Visualizers", "Visual prev/next rewiring animations during middle removals.", "محاكاة مرئية لإدراج وحذف العقد المزدوجة.")
  ],
  "sess-ll-patterns": [
    r("Wikipedia: Floyd's Tortoise & Hare Cycle Detection", "https://en.wikipedia.org/wiki/Cycle_detection", "article", "CS Reference", "Pointer Patterns", "O(1) extra-space mathematical proof for finding cycles and midpoints.", "إثبات خوارزمية الأرنب والسلحفاة لاكتشاف الدورات."),
    r("USACO Guide: Fast & Slow Two-Pointer Cycles", "https://usaco.guide/silver/two-pointers", "article", "USACO Guide", "Algorithms", "Using cycle length invariants on functional graphs and lists.", "تطبيقات المؤشر السريع والبطيء عملياً.")
  ],
  "sess-sq-queue-circular": [
    r("cppreference: std::queue FIFO Container", "https://en.cppreference.com/w/cpp/container/queue", "documentation", "cppreference", "Queues", "FIFO push/pop interface and circular ring-buffer index wrapping.", "بنية الطابور وطابور الحلقة الدائرية."),
    r("Wikipedia: Circular Ring Buffer Design", "https://en.wikipedia.org/wiki/Circular_buffer", "article", "CS Reference", "Buffers", "Why modulo circular buffers eliminate O(N) head-shift overhead.", "تجنب الإزاحة المكلفة باستخدام مؤشرات دائرية.")
  ],
  "sess-sq-deque-monotonic": [
    r("CP-Algorithms: Minimum Stack / Minimum Queue", "https://cp-algorithms.com/data_structures/stack_queue_modification.html", "cp_platform", "CP-Algorithms", "Monotonic DS", "O(N) Sliding Window Max/Min using monotonic deques cleanly derived.", "تطبيقات الطابور والمكدس الرتيب في النوافذ المنزلقة."),
    r("cppreference: std::deque Internals", "https://en.cppreference.com/w/cpp/container/deque", "documentation", "cppreference", "STL", "O(1) push/pop at both front and tail without full vector reallocs.", "مرجع الطابور ذي الطرفين O(1).")
  ],
  "sess-ht-chaining": [
    r("CP-Algorithms: String Hashing & Hash Tables", "https://cp-algorithms.com/string/string-hashing.html", "cp_platform", "CP-Algorithms", "Hashing", "Bucket distribution, load factor threshold alpha = n/m, and anti-hack salts.", "توزيع التجزئة ومعامل التحميل وحل التصادمات."),
    r("cppreference: std::unordered_map Buckets", "https://en.cppreference.com/w/cpp/container/unordered_map", "documentation", "cppreference", "Hash Maps", "Separate chaining performance vs worst-case O(N) bucket collapse.", "أداء التجزئة بالسلاسل المنفصلة وإعادة التجزئة.")
  ],
  "sess-ht-open-addressing": [
    r("Wikipedia: Open Addressing & Robin Hood Hashing", "https://en.wikipedia.org/wiki/Open_addressing", "article", "CS Reference", "Hash Probing", "Linear vs quadratic probing, tombstone deletions, and primary clustering.", "العنونة المفتوحة والفحص الخطي ومشكلة شواهد القبور."),
    r("Rust / Abseil SwissTable Engineering Notes", "https://abseil.io/about/design/swisstables", "documentation", "Abseil", "Production Hash Maps", "Why modern cache-friendly flat hash tables beat linked-list chaining.", "لماذا تتفوق الجداول المسطحة الحديثة في سرعة الكاش.")
  ],
  "sess-tr-bst-operations": [
    r("VisuAlgo: BST Search, Insert & Hibbard Delete", "https://visualgo.net/en/bst", "article", "VisuAlgo", "Trees", "Tracing three-case BST node deletion and in-order successor replacement.", "حالات الحذف الثلاث في شجرة البحث الثنائية."),
    r("MIT OCW: Binary Search Trees Lecture", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "documentation", "MIT OCW", "Data Structures", "Why skewed sorted insertions degrade BSTs toward O(N) height.", "انحراف شجرة BST غير المتوازنة وأثره على التعقيد.")
  ],
  "sess-tr-balanced-avl-rb": [
    r("Wikipedia: AVL Tree Balance Rotations", "https://en.wikipedia.org/wiki/AVL_tree", "article", "CS Reference", "Balanced Trees", "Single LL/RR and double LR/RL rotations maintaining h = O(log N).", "دورانات التوازن في أشجار AVL وRed-Black."),
    r("cppreference: std::map Red-Black Implementation", "https://en.cppreference.com/w/cpp/container/map", "documentation", "cppreference", "Balanced BST", "Ordered associative containers backed by self-balancing Red-Black trees.", "تطبيق أشجار Red-Black في std::map.")
  ],
  "sess-hp-binary-heap": [
    r("VisuAlgo: Binary Heap Sift-Up & Extract-Min", "https://visualgo.net/en/heap", "article", "VisuAlgo", "Heaps", "Visualizing flat 1-based/0-based array parent-child index arithmetic.", "تتبّع مصفوفة الكومة الثنائية وصعود وهبوط العقد."),
    r("cppreference: std::priority_queue", "https://en.cppreference.com/w/cpp/container/priority_queue", "documentation", "cppreference", "Priority Queues", "Heap invariant maintenance in O(log N) push/pop.", "مرجع رتل الأولوية القياسي.")
  ],
  "sess-hp-build-priority-queue": [
    r("MIT OCW: O(N) Floyd's Bottom-Up Build-Heap", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "documentation", "MIT OCW", "Heaps", "Mathematical proof why sift-down from n/2 runs in tight O(N) linear time.", "إثبات لماذا يعمل بناء الكومة من الأسفل في O(N)."),
    r("USACO Guide: Priority Queues in Greedy / Shortest Paths", "https://usaco.guide/silver/greedy-sorting", "article", "USACO Guide", "Applications", "Using min-heaps to track next events and Top-K streams cleanly.", "تطبيقات رتل الأولوية في الجدولة وأقصر مسار.")
  ],
  "sess-hp-heapsort-tries": [
    r("CP-Algorithms: Trie Prefix Tree", "https://cp-algorithms.com/data_structures/trie.html", "cp_platform", "CP-Algorithms", "Tries", "O(L) word/prefix lookup and memory-sharing string tries.", "شجرة البواديء Trie للبحث السريع في القواميس."),
    r("VisuAlgo: Trie & Suffix Data Structures", "https://visualgo.net/en/trie", "article", "VisuAlgo", "Visualizers", "Interactive prefix-branching autocomplete simulation.", "تمثيل بصري لشجرة Trie والبحث بالبادئة.")
  ],
  "sess-gr-representations": [
    r("VisuAlgo: Graph Adjacency Matrix vs List", "https://visualgo.net/en/graphds", "article", "VisuAlgo", "Graphs", "Comparing O(V^2) matrix memory vs O(V + E) sparse adjacency lists.", "مقارنة تمثيل الرسم البياني بالمصفوفة مقابل قائمة الجوار."),
    r("USACO Guide: Representing Graphs in C++", "https://usaco.guide/silver/graph-traversal", "article", "USACO Guide", "Graphs", "Choosing adjacency vectors cleanly over matrices for sparse 10^5 nodes.", "اختيار التمثيل الأنسب للرسوم الكثيفة والضئيلة.")
  ],
  "sess-gr-trees-bipartite": [
    r("CP-Algorithms: Check Whether a Graph Is Bipartite", "https://cp-algorithms.com/graph/bipartite-check.html", "cp_platform", "CP-Algorithms", "Graph Properties", "2-coloring graphs with BFS/DFS and proving odd-cycle obstructions.", "فحص التلوين الثنائي Bipartite واكتشاف الدورات الفردية."),
    r("CSES: Building Teams (Bipartite Practice)", "https://cses.fi/problemset/task/1668", "practice_problem", "CSES", "Practice", "Hands-on 2-coloring connected components challenge.", "مسألة عملية للتحقق من تلوين المجموعات المتعارضة.")
  ],

  // Algorithms & CP
  "sess-cmp-loops-space": [
    r("Big-O Cheat Sheet: Operations & Bounds", "https://www.bigocheatsheet.com/", "article", "Big-O Cheat Sheet", "Complexity", "Visual comparison of growth curves and container worst-case costs.", "مرجع سريع لمقارنة منحنيات التعقيد الزمني والمكاني."),
    r("USACO Guide: Time Complexity & Constraint Matching", "https://usaco.guide/bronze/time-comp", "article", "USACO Guide", "Complexity", "Mapping input N ceilings directly onto acceptable loop complexities.", "تقدير التعقيد المسموح حسب قيود المسألة.")
  ],
  "sess-cmp-amortized-master": [
    r("MIT OCW: Amortized Analysis (Potential & Aggregate)", "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/", "documentation", "MIT OCW", "Amortized Bounds", "Proving dynamic array doubling averages O(1) push via geometric series.", "التحليل الاستهلاكي وتوسع المصفوفات الديناميكية."),
    r("cppreference: std::vector Reallocation Guarantees", "https://en.cppreference.com/w/cpp/container/vector/push_back", "documentation", "cppreference", "STL Internals", "Amortized O(1) capacity doubling and iterator invalidation warning.", "ضمانات التعقيد الاستهلاكي في std::vector.")
  ],
  "sess-ls-bounds-unsorted": [
    r("cppreference: std::find_if Sequential Scan", "https://en.cppreference.com/w/cpp/algorithm/find", "documentation", "cppreference", "Linear Search", "Linear search invariants and early termination on first predicate hit.", "مرجع البحث الخطي والشرط المبكر للإيقاف."),
    r("LearnCpp: Array Indexing & Off-By-One Traps", "https://www.learncpp.com/cpp-tutorial/arrays-and-loops/", "documentation", "LearnCpp", "Safety", "Preventing out-of-bounds sentinel reads inside sequential scans.", "الوقاية من أخطاء الفهرسة خارج الحدود.")
  ],
  "sess-bs-lower-upper": [
    r("cppreference: std::lower_bound & upper_bound", "https://en.cppreference.com/w/cpp/algorithm/lower_bound", "documentation", "cppreference", "Binary Search", "Binary search bounds handling duplicates cleanly in C++ STL.", "البحث الثنائي عن أول وآخر تكرار للقيمة."),
    r("USACO Guide: Sorted Array Binary Search Patterns", "https://usaco.guide/silver/binary-search", "article", "USACO Guide", "Algorithms", "Bug-free `lo <= hi` vs half-open `lo < hi` conventions.", "قوالب بحث ثنائي خالية من الحلقات اللانهائية.")
  ],
  "sess-bs-variants": [
    r("USACO Guide: Binary Search On Real Numbers", "https://usaco.guide/silver/binary-search", "article", "USACO Guide", "Binary Search", "Handling rotated arrays, peaks, and continuous floating precision cleanly.", "تطبيقات البحث على المصفوفات المدورة والكسور العشرية."),
    r("CSES: Searching & Sorting Track", "https://cses.fi/problemset/", "cp_platform", "CSES", "Practice", "Graded monotonic array lookup exercises.", "تمارين عملية متدرجة على البحث والفرز.")
  ],
  "sess-srt-merge-quick": [
    r("VisuAlgo: Merge Sort vs Quicksort Animations", "https://visualgo.net/en/sorting", "article", "VisuAlgo", "Sorting", "Step trace of O(N log N) divide-and-conquer split vs pivot partitioning.", "محاكاة تفاعلية لفرز الدمج والفرز السريع."),
    r("MIT OCW: Quicksort Randomized Pivot Proof", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "documentation", "MIT OCW", "Sorting", "Why randomized pivots defeat O(N^2) sorted-input adversarial attacks.", "تجنب أسوأ حالة O(N^2) باستخدام المحور العشوائي.")
  ],
  "sess-srt-linear-stability": [
    r("cppreference: std::stable_sort vs std::sort", "https://en.cppreference.com/w/cpp/algorithm/stable_sort", "documentation", "cppreference", "Sorting Stability", "Why preserving relative equal-key order matters for multi-key table sorts.", "أهمية ثبات الفرز عند الترتيب بأكثر من مفتاح."),
    r("VisuAlgo: Counting & Radix Linear Sorting", "https://visualgo.net/en/sorting", "article", "VisuAlgo", "Linear Sorts", "Bypassing Omega(N log N) comparison limits for bounded integer keys.", "الفرز الخطي غير المقارن (Counting / Radix).")
  ],
  "sess-grd-scheduling-knapsack": [
    r("CLRS / MIT OCW: Greedy Activity Selection Proof", "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/", "documentation", "MIT OCW", "Greedy", "Exchange argument proof showing earliest-finish-time interval selection wins.", "إثبات صحة جدولة الفترات بالانتهاء الأبكر."),
    r("USACO Guide: Sorting & Interval Greedy Classics", "https://usaco.guide/silver/greedy-sorting", "article", "USACO Guide", "Greedy", "Spotting greedy counterexamples (0/1 vs Fractional Knapsack).", "التفريق بين جشع الكسور وفشل 0/1 دون برمجة ديناميكية.")
  ],
  "sess-grd-huffman": [
    r("Wikipedia: Huffman Prefix Code Construction", "https://en.wikipedia.org/wiki/Huffman_coding", "article", "CS Reference", "Compression", "Using min-heaps to assign short bit strings to frequent symbols.", "بناء شجرة هوفمان للضغط الأمثل الخالي من اللبس."),
    r("MIT OCW: Greedy Prefix Codes & Optimality", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "documentation", "MIT OCW", "Huffman", "Why prefix-free trees decode compressed streams uniquely in one pass.", "ضمان فك الضغط الفوري بدون رموز فاصلة.")
  ],
  "sess-dp-tabulation-states": [
    r("CSES: Dynamic Programming Core Problem Set", "https://cses.fi/problemset/", "cp_platform", "CSES", "DP", "Coin combinations, dice, grid paths, and state-space optimization.", "مسائل CSES الأساسية لإتقان بناء الجدول في DP."),
    r("CP-Algorithms: Intro to Dynamic Programming", "https://cp-algorithms.com/", "cp_platform", "CP-Algorithms", "DP", "Converting top-down memoization cleanly into bottom-up rolling arrays.", "التحويل من الاستدعاء المذكر إلى الجدولة التصاعدية وتقليص الذاكرة.")
  ],
  "sess-dp-knapsack-lcs": [
    r("CP-Algorithms: Longest Common Subsequence & Edit Distance", "https://cp-algorithms.com/sequences/longest_increasing_subsequence.html", "cp_platform", "CP-Algorithms", "Sequence DP", "2D transition tables for LCS, Edit Distance, and bounded knapsack.", "مصفوفة الانتقال لأطول سلسلة مشتركة وحقيبة الظهر."),
    r("USACO Guide: 0/1 Knapsack & Unbounded Loops", "https://usaco.guide/gold/knapsack", "article", "USACO Guide", "Knapsack", "Reverse loop order trick preventing double-taking items in 1D knapsack.", "سر اتجاه الحلقة في تحسين مساحة حقيبة 0/1.")
  ],
  "sess-ga-dfs-topo": [
    r("CP-Algorithms: Topological Sorting (Kahn & DFS)", "https://cp-algorithms.com/graph/topological-sort.html", "cp_platform", "CP-Algorithms", "DAG Algorithms", "Scheduling prerequisite tasks in linear O(V + E) and cycle traps.", "الترتيب الطوبولوجي للرسوم الموجهة واكتشاف الدورات."),
    r("USACO Guide: Flood Fill & Directed Cycles", "https://usaco.guide/silver/dfs", "article", "USACO Guide", "Graph DFS", "3-color gray/black cycle detection in directed dependency graphs.", "تمييز الدورات الموجهة بثلاث حالات للزيارة.")
  ],
  "sess-ga-dijkstra-mst": [
    r("CP-Algorithms: Dijkstra Sparse Graph Algorithm", "https://cp-algorithms.com/graph/dijkstra_sparse.html", "cp_platform", "CP-Algorithms", "Shortest Paths", "O(E log V) priority queue implementation and why negative edges break it.", "تطبيق ديكسترا وتوضيح خطورة الأوزان السالبة."),
    r("CP-Algorithms: Bellman-Ford Negative Cycle Check", "https://cp-algorithms.com/graph/bellman_ford.html", "cp_platform", "CP-Algorithms", "Shortest Paths", "Handling negative weights cleanly and detecting negative-sum cycles.", "خوارزمية بيلمان-فورد واكتشاف الدورات السالبة.")
  ],
  "sess-cpi-overflow-compression": [
    r("USACO Guide: Coordinate Compression Technique", "https://usaco.guide/silver/sorting-custom", "article", "USACO Guide", "Compression", "Mapping sparse 10^9 values cleanly into dense [0..N-1] array indexes.", "ضغط الإحداثيات لاستخدام فهارس المصفوفة بفعالية."),
    r("CP-Algorithms: Safe Modular Arithmetic Notes", "https://cp-algorithms.com/", "cp_platform", "CP-Algorithms", "CP Basics", "Fixing C++ negative modulo traps `(x % m + m) % m` cleanly.", "تصحيح باقي القسمة السالب وتفادي تجاوز 64 بت.")
  ],
  "sess-twp-sliding-window": [
    r("USACO Guide: Monotonic Sliding Window Proofs", "https://usaco.guide/silver/two-pointers", "article", "USACO Guide", "Two Pointers", "Proving O(N) amortized work when right and left move solely rightward.", "إثبات التعقيد الخطي للنافذة المنزلقة ذات المدخلات الموجبة."),
    r("CSES: Subarray Sums I vs II (Negatives Trap)", "https://cses.fi/problemset/task/1661", "practice_problem", "CSES", "Practice", "Contrast O(N) sliding window on positives vs Prefix + HashMap on negatives.", "متى نحتاج خريطة بادئة بدل النافذة المنزلقة مع الأعداد السالبة.")
  ],
  "sess-twp-subarray-merge": [
    r("CSES: Sum of Two Values & Three Values", "https://cses.fi/problemset/task/1640", "practice_problem", "CSES", "Two Pointers", "Classic opposite-end 2-pointer pair convergence after sorting.", "تلاقي المؤشرين من الأطراف لحل مسائل المجاميع."),
    r("CP-Algorithms: Two Pointers & Linear Window Tricks", "https://cp-algorithms.com/", "cp_platform", "CP-Algorithms", "Algorithms", "Counting valid subarrays cleanly in single monotonic scans.", "عدّ المصفوفات الفرعية الصالحة بمسح خطي واحد.")
  ],
  "sess-cnt-sieve-primes": [
    r("CP-Algorithms: Sieve of Eratosthenes & Optimization", "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html", "cp_platform", "CP-Algorithms", "Number Theory", "O(N log log N) prime precomputation and Lowest Prime Factor (LPF) arrays.", "غربال إراتوستينس وتحليل العوامل الأولية السريع."),
    r("USACO Guide: Divisibility & Prime Sieves", "https://usaco.guide/gold/divisibility", "article", "USACO Guide", "Math", "Fast O(log N) factorization queries via precomputed SPF.", "التحليل اللوغاريتمي للعوامل باستخدام أصغر قاسم أولي.")
  ],
  "sess-cnt-binpow-combinatorics": [
    r("CP-Algorithms: Modular Inverse & Fermat's Little Theorem", "https://cp-algorithms.com/algebra/module-inverse.html", "cp_platform", "CP-Algorithms", "Modular Math", "Computing nCr mod (10^9 + 7) safely using factorials and modular inverses.", "المعكوس الضربي الموديلاري وحساب التوافيق."),
    r("USACO Guide: Combinatorics Mod Prime", "https://usaco.guide/gold/combo", "article", "USACO Guide", "Combinatorics", "O(N) factorial tables + O(1) runtime nCr queries.", "جداول المضروب لحساب التوافيق في زمن ثابت.")
  ],
  "sess-crq-segment-lazy": [
    r("CP-Algorithms: Segment Tree & Lazy Propagation", "https://cp-algorithms.com/data_structures/segment_tree.html", "cp_platform", "CP-Algorithms", "Segment Trees", "Range updates + range queries in O(log N) without rebuilding chunks.", "أشجار القطع وتأجيل النشر لتحديث النطاقات في O(log N)."),
    r("USACO Guide: Point/Range Segment Trees", "https://usaco.guide/gold/PURS", "article", "USACO Guide", "Data Structures", "Clean iterative & recursive segment tree implementation details.", "مقارنة التمثيل التكراري والعودي لشجرة القطع.")
  ],
  "sess-crq-dsu-lca-kmp": [
    r("CP-Algorithms: Binary Lifting Lowest Common Ancestor", "https://cp-algorithms.com/graph/lca_binary_lifting.html", "cp_platform", "CP-Algorithms", "Trees & Graphs", "Jumping ancestor powers of two in O(log N) per tree query.", "خوارزمية القفز الثنائي لإيجاد الجد المشترك الأدنى."),
    r("CP-Algorithms: Prefix Function & KMP String Search", "https://cp-algorithms.com/string/prefix-function.html", "cp_platform", "CP-Algorithms", "Strings", "O(N + M) linear substring matching with failure prefix arrays.", "البحث الخطي عن الأنماط النصية بخوارزمية KMP.")
  ],

  // Databases & SQL
  "sess-db-rel-er-diagrams": [
    r("PostgreSQL Docs: Table Constraints & Keys", "https://www.postgresql.org/docs/current/ddl-constraints.html", "documentation", "PostgreSQL Docs", "Schema Modeling", "Primary keys, unique constraints, and enforcing cardinality in DDL.", "قيود المفاتيح الأساسية والفريدة في تصميم الجداول."),
    r("Vertabelo / roadmap.sh: Relational & ER Modeling", "https://roadmap.sh/postgresql-dba", "roadmap", "roadmap.sh", "Databases", "Entities, weak relationships, and clean 1:N vs M:N schema design.", "نمذجة الكيانات والعلاقات ومخططات ER.")
  ],
  "sess-db-rel-schema-mapping": [
    r("PostgreSQL Docs: Foreign Keys & ON DELETE Rules", "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK", "documentation", "PostgreSQL Docs", "Referential Integrity", "Mapping M:N junction tables with RESTRICT vs CASCADE delete safety.", "ربط الجداول الوسيطة وقواعد الحذف الآمنة."),
    r("SQLBolt: Relational Multi-Table Layout", "https://sqlbolt.com/", "article", "SQLBolt", "Databases", "Converting conceptual entities into clean normalized SQL columns.", "تحويل مخطط العلاقات إلى جداول SQL عملية.")
  ],
  "sess-sql-filter-null": [
    r("PostgreSQL Docs: Comparison & NULL Three-Valued Logic", "https://www.postgresql.org/docs/current/functions-comparison.html", "documentation", "PostgreSQL Docs", "SQL Logic", "Why `NULL = NULL` returns UNKNOWN and requires `IS NULL` / `COALESCE`.", "منطق القيم الثلاثية لـ NULL وكيفية الفلترة الدقيقة."),
    r("SQLBolt: Filtering & Boolean Predicates", "https://sqlbolt.com/lesson/select_queries_with_constraints", "article", "SQLBolt", "SQL Basics", "Interactive exercises on WHERE, IN, BETWEEN, and safe pattern filters.", "تدريبات تفاعلية على تصفية الصفوف في SQL.")
  ],
  "sess-sql-aggregations": [
    r("PostgreSQL Docs: Aggregate Functions & HAVING", "https://www.postgresql.org/docs/current/tutorial-agg.html", "documentation", "PostgreSQL Docs", "Aggregations", "Why WHERE filters raw rows prior to GROUP BY while HAVING filters buckets.", "الفرق التنفيذي بين WHERE وHAVING في التجميع."),
    r("SQLBolt: Aggregates & Grouping Drills", "https://sqlbolt.com/lesson/select_queries_with_aggregates", "article", "SQLBolt", "Practice", "Interactive practice using COUNT, SUM, AVG, and GROUP BY.", "تمارين عملية على دوال التجميع وتصنيف المجموعات.")
  ],
  "sess-jns-subqueries-ctes": [
    r("PostgreSQL Docs: WITH Queries (CTEs)", "https://www.postgresql.org/docs/current/queries-with.html", "documentation", "PostgreSQL Docs", "CTEs & Subqueries", "Structuring multi-step SQL cleanly with readable CTEs and EXISTS checks.", "تنظيم الاستعلامات المعقدة بكتل CTE ومقارنة EXISTS بـ IN."),
    r("Use The Index, Luke: EXISTS vs IN vs NOT IN NULL Traps", "https://use-the-index-luke.com/", "article", "Use The Index, Luke", "SQL Optimization", "Why NOT IN silently breaks when subqueries return even a single NULL row.", "تحذير مهم: لماذا تفشل NOT IN عند وجود NULL عكس NOT EXISTS.")
  ],
  "sess-jns-windows-setops": [
    r("PostgreSQL Docs: Window Functions Tutorial", "https://www.postgresql.org/docs/current/tutorial-window.html", "documentation", "PostgreSQL Docs", "Window Functions", "Using ROW_NUMBER(), RANK(), and OVER (PARTITION BY) without collapsing rows.", "دوال النافذة والتحليل دون فقدان تفاصيل الصفوف."),
    r("SQLBolt: UNION vs UNION ALL & Set Operations", "https://sqlbolt.com/", "article", "SQLBolt", "Set Ops", "Avoiding redundant sort deduplication when UNION ALL suffices cleanly.", "الفرق الأدائي بين UNION وUNION ALL.")
  ],
  "sess-nrm-1nf-2nf-3nf": [
    r("PostgreSQL Docs: Schema Integrity Principles", "https://www.postgresql.org/docs/current/ddl.html", "documentation", "PostgreSQL Docs", "Normalization", "Eliminating repeating CSV groups (1NF) and update anomalies (2NF/3NF).", "تطبيق 1NF و2NF و3NF لمنع تكرار البيانات وشذوذ التحديث."),
    r("roadmap.sh: Data Modeling & Normalization Guide", "https://roadmap.sh/postgresql-dba", "roadmap", "roadmap.sh", "DB Design", "Identifying partial and transitive functional dependencies accurately.", "تحديد الاعتماديات الجزئية والمتعدية بدقة.")
  ],
  "sess-nrm-bcnf-denorm": [
    r("Martin Fowler: Historical Snapshots & Temporal Data", "https://martinfowler.com/eaaDev/TemporalProperty.html", "article", "Martin Fowler", "Schema Patterns", "When freezing historical order totals intentionally breaks 3NF safely.", "متى نكسر التطبيع عمداً لحفظ لقطات الأسعار التاريخية."),
    r("PostgreSQL Docs: Materialized Views for Read Heavy Queries", "https://www.postgresql.org/docs/current/rules-materializedviews.html", "documentation", "PostgreSQL Docs", "Performance", "Precomputing controlled denormalized summaries safely.", "استخدام الجداول المحسوبة مسبقاً لتحسين قراءات التقارير.")
  ],
  "sess-idx-composite-sargable": [
    r("Use The Index, Luke: Composite Index Leftmost Prefix", "https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys", "article", "Use The Index, Luke", "Indexing", "Why column order in multi-column B-Tree indexes governs query speed.", "ترتيب الأعمدة في الفهرس المركب وقاعدة البادئة اليسرى."),
    r("Use The Index, Luke: SARGable Expressions", "https://use-the-index-luke.com/sql/where-clause/obfuscation", "article", "Use The Index, Luke", "Indexing", "Never wrap indexed columns in YEAR(created_at) or arithmetic in WHERE.", "جعل شروط الاستعلام قابلة لاستغلال الفهرس SARGable.")
  ],
  "sess-idx-explain-tradeoffs": [
    r("PostgreSQL Docs: Using EXPLAIN & EXPLAIN ANALYZE", "https://www.postgresql.org/docs/current/using-explain.html", "documentation", "PostgreSQL Docs", "Query Plans", "Reading Seq Scan vs Index Scan, actual loops, and buffer read timings.", "قراءة خطط التنفيذ وتحليل تكلفة الفحص الفعلي."),
    r("Use The Index, Luke: Write Overhead of Over-Indexing", "https://use-the-index-luke.com/sql/dml/insert", "article", "Use The Index, Luke", "Index Tradeoffs", "How every additional index slows INSERT/UPDATE/DELETE maintenance.", "موازنة سرعة القراءة مع كلفة صيانة الفهارس عند الكتابة.")
  ],
  "sess-acd-isolation-anomalies": [
    r("PostgreSQL Docs: Transaction Isolation Levels", "https://www.postgresql.org/docs/current/transaction-iso.html", "documentation", "PostgreSQL Docs", "ACID & Isolation", "Read Committed vs Repeatable Read vs Serializable and anomaly prevention.", "مستويات عزل المعاملات وحالات القراءة الشاذة."),
    r("Martin Kleppmann: Designing Data-Intensive Applications (Isolation)", "https://jepsen.io/consistency", "article", "Jepsen", "Consistency", "Formal breakdown of Dirty Read, Non-Repeatable Read, Phantom, & Write Skew.", "تحليل دقيق لشذوذ المعاملات وانحراف الكتابة.")
  ],
  "sess-acd-mvcc-locking": [
    r("PostgreSQL Docs: Multi-Version Concurrency Control (MVCC)", "https://www.postgresql.org/docs/current/mvcc-intro.html", "documentation", "PostgreSQL Docs", "MVCC Internals", "How snapshot versioning stops readers and writers from blocking each other.", "آلية اللقطات متعددة النسخ MVCC لمنع حجب القراء."),
    r("PostgreSQL Docs: Explicit Locking & Deadlocks", "https://www.postgresql.org/docs/current/explicit-locking.html", "documentation", "PostgreSQL Docs", "Row Locks", "Preventing DB lock deadlocks via consistent sorted row lock ordering.", "تجنب التوقف المميت في أقفال الصفوف بترتيب ثابت.")
  ],

  // Operating Systems
  "sess-os-proc-context-fork": [
    r("OSTEP: Process API (fork, exec, wait)", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf", "documentation", "OSTEP", "OS Processes", "How fork() clones via Copy-on-Write and wait() prevents zombie processes.", "واجهات العمليات ونسخ الصفحات عند الكتابة وعلاج العمليات الزومبي."),
    r("Linux Man Pages: fork(2) & Copy-on-Write", "https://man7.org/linux/man-pages/man2/fork.2.html", "documentation", "Linux man7", "Kernel API", "Exact POSIX semantics for parent/child PID branching and cleanup.", "توثيق نداء fork وإنهاء العمليات.")
  ],
  "sess-os-proc-threads-models": [
    r("OSTEP: Concurrency & Threads Introduction", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf", "documentation", "OSTEP", "OS Threads", "Shared process heap + separate thread stacks and registers explained.", "مشاركة الكومة مقابل استقلال المكدس والسجلات في الخيوط."),
    r("cppreference: std::thread Hardware Concurrency", "https://en.cppreference.com/w/cpp/thread/thread", "documentation", "cppreference", "Multithreading", "Managing kernel-backed OS threads and thread pools safely.", "برمجة الخيوط المتعددة وحمايتها.")
  ],
  "sess-os-sched-criteria": [
    r("OSTEP: Scheduling Introduction & Metrics", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf", "documentation", "OSTEP", "CPU Scheduling", "Definitions of Turnaround Time, Response Time, Waiting Time, and Throughput.", "معايير تقييم خوارزميات جدولة المعالج والاستجابة."),
    r("roadmap.sh: OS Scheduling Fundamentals", "https://roadmap.sh/computer-science", "roadmap", "roadmap.sh", "Operating Systems", "Interactive vs batch optimization tradeoffs on limited CPU cores.", "موازنة الأنظمة التفاعلية مقابل الدفعية في الجدولة.")
  ],
  "sess-os-sched-fcfs": [
    r("OSTEP: FIFO & The Convoy Effect", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf", "documentation", "OSTEP", "FCFS", "Demonstrating how one CPU-heavy job stalls tiny interactive tasks behind it.", "توضيح أثر القافلة عند انتظار المهام القصيرة خلف مهمة طويلة."),
    r("GeeksforGeeks / OSTEP: Scheduling Gantt Modeling", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf", "documentation", "OSTEP", "CPU Scheduling", "Computing exact waiting and turnaround bounds under non-preemptive FIFO.", "حساب زمن الانتظار والإنجاز على مخطط جانت.")
  ],
  "sess-os-sched-sjf-srtf": [
    r("OSTEP: Shortest Job First & Shortest Time-to-Completion First", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf", "documentation", "OSTEP", "SJF & SRTF", "Proof why SJF minimizes average turnaround vs real-world burst prediction limits.", "إثبات تفوّق SJF في المتوسط وصعوبة التنبؤ المسبق بالزمن."),
    r("OSDev: Preemptive Multitasking Timers", "https://wiki.osdev.org/Scheduling_Algorithms", "documentation", "OSDev Wiki", "Preemption", "Hardware timer ticks preempting long jobs cleanly for arriving short jobs.", "المقاطعات الزمنية لتطبيق الجدولة الاستباقية SRTF.")
  ],
  "sess-os-sched-priority": [
    r("Wikipedia: Priority Inversion & Mars Pathfinder", "https://en.wikipedia.org/wiki/Priority_inversion", "article", "CS Reference", "Real-Time OS", "Classic case study showing priority inheritance fixing lock inversion stalls.", "حادثة مارس باثفايندر وعلاج انقلاب الأولويات بالوراثة."),
    r("OSTEP: Preventing Starvation with Aging", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf", "documentation", "OSTEP", "Fairness", "Boosting low-priority ready tasks gradually so nothing starves indefinitely.", "تقنية التعتيق (Aging) لضمان عدم حرمان المهام الدنيا.")
  ],
  "sess-os-sched-round-robin": [
    r("OSTEP: Round Robin Time Slicing", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf", "documentation", "OSTEP", "Round Robin", "Tuning quantum q to optimize fast human response without thrashing context switches.", "ضبط الشريحة الزمنية للموازنة بين الاستجابة وتكلفة التبديل."),
    r("Linux Kernel: Completely Fair & EEVDF Scheduler", "https://www.kernel.org/doc/html/latest/scheduler/sched-design-CFS.html", "documentation", "Kernel.org", "Modern Schedulers", "How Linux tracks virtual runtime dynamically rather than fixed static ticks.", "نظرة على مجدول لينكس الحديث.")
  ],
  "sess-os-sched-mlq": [
    r("OSTEP: Multi-Level Feedback Queue (MLFQ)", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf", "documentation", "OSTEP", "MLFQ", "Learning I/O vs CPU burst behavior dynamically using priority-boost epochs.", "آلية تغذية MLFQ للتعرف الذاتي على طبيعة المهام."),
    r("Kernel.org: Process Scheduler Architecture", "https://www.kernel.org/doc/html/latest/scheduler/index.html", "documentation", "Kernel.org", "Linux Kernel", "Real-world scheduling classes balancing real-time deadlines and interactive threads.", "فئات الجدولة العملية في الأنظمة الحديثة.")
  ],
  "sess-os-sched-comparisons": [
    r("OSTEP: CPU Scheduling Review Matrix", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf", "documentation", "OSTEP", "Synthesis", "Comparing FCFS, SJF, SRTF, RR, and MLFQ across fairness and turnaround.", "مقارنة شاملة لمزايا وعيوب جميع خوارزميات الجدولة."),
    r("OSDev: Scheduler Design Benchmarks", "https://wiki.osdev.org/Scheduling_Algorithms", "documentation", "OSDev Wiki", "OS Systems", "Solving scheduling Gantt tables cleanly without arrival-time mistakes.", "إرشادات حل مسائل الجدولة وأخطاء أوقات الوصول.")
  ],
  "sess-os-intro-purpose": [
    r("OSTEP: Three Easy Pieces Architecture Overview", "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf", "documentation", "OSTEP", "OS Foundations", "Virtualization, concurrency, and persistence as OS cornerstones.", "المحاور الثلاثة الكبرى لأنظمة التشغيل: الافتراضية والتزامن والديمومة."),
    r("OSDev Wiki: Bare Metal vs OS Services", "https://wiki.osdev.org/Main_Page", "documentation", "OSDev Wiki", "Kernels", "Why multi-program sharing requires OS protection and resource arbitration.", "لماذا يحتاج تشغيل عدة برامج لإدارة وحماية النواة.")
  ],
  "sess-os-intro-modes-syscalls": [
    r("OSTEP: Dual-Mode Hardware Privilege & Trap Handlers", "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf", "documentation", "OSTEP", "System Calls", "Interrupt descriptor tables enforcing safe User -> Kernel execution gates.", "آلية المصيدة Trap في انتقال المعالج بين وضع المستخدم والنواة."),
    r("Linux Man Pages: syscalls(2) Complete Table", "https://man7.org/linux/man-pages/man2/syscalls.2.html", "documentation", "Linux man7", "Kernel Interface", "How read(), write(), mmap(), and fork() cross privilege borders safely.", "قائمة نداءات النظام الأساسية في لينكس.")
  ],
  "sess-os-intro-kernel-designs": [
    r("Wikipedia: Microkernel vs Monolithic Architecture", "https://en.wikipedia.org/wiki/Microkernel", "article", "CS Reference", "OS Architecture", "IPC isolation resilience in microkernels vs speed in Linux monolithic design.", "مقارنة النواة المتجانسة والنواة الدقيقة والنواة الهجينة."),
    r("OSDev Wiki: Modular Kernel Drivers", "https://wiki.osdev.org/Modular_Kernel", "documentation", "OSDev Wiki", "Kernel Design", "How dynamic kernel modules extend OS subsystems cleanly without full recompiles.", "تحميل وحدات النواة الديناميكية وموازنة الأداء والاستقرار.")
  ],
  "sess-os-sync-critical-section": [
    r("OSTEP: Concurrency & Race Condition Roots", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf", "documentation", "OSTEP", "Synchronization", "Mutual exclusion, progress, and bounded waiting conditions formally defined.", "شروط القسم الحرج الثلاثة وتفكك التعليمات غير الذرية."),
    r("cppreference: Memory Model & Data Races", "https://en.cppreference.com/w/cpp/language/memory_model", "documentation", "cppreference", "Concurrency", "Why unsynchronized concurrent read/write is Undefined Behavior in C++.", "لماذا يسبب سباق البيانات سلوكاً غير معرف ومخاطر خفية.")
  ],
  "sess-os-sync-mutex-atomics": [
    r("OSTEP: Locks, Test-And-Set & Futex Implementation", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf", "documentation", "OSTEP", "Locks & Atomics", "Building mutual exclusion on CPU Compare-And-Swap primitives cleanly.", "العمليات الذرية للعتاد وبناء الأقفال السليمة."),
    r("cppreference: std::atomic & std::mutex Locks", "https://en.cppreference.com/w/cpp/atomic/atomic", "documentation", "cppreference", "Synchronization", "Lock-free CAS loops vs sleeping OS mutexes and RAII lock_guard.", "مقارنة العمليات الذرية بأقفال النواة وإدارة lock_guard.")
  ],
  "sess-os-sync-semaphores-classic": [
    r("OSTEP: Semaphores & Condition Variables", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf", "documentation", "OSTEP", "Semaphores", "Solving Producer-Consumer bounded buffers and Reader-Writer fairness.", "حل مسألة المنتج والمستهلك بالسيمافور ومتغيرات الحالة."),
    r("OSTEP: Event-Based & Condition Variable Traps", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf", "documentation", "OSTEP", "Condition Vars", "Why Mesa semantics mandate `while (!ready) wait()` loops instead of `if`.", "سبب وجوب حلقة while مع متغيرات الحالة بدلاً من شرط if.")
  ],
  "sess-os-dl-coffman-rag": [
    r("OSTEP: Common Concurrency Bugs & Deadlocks", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf", "documentation", "OSTEP", "Deadlocks", "Four Coffman prerequisites and modeling wait-for cycle graphs.", "شروط كوفمان الأربعة ورسم مخططات تخصيص الموارد."),
    r("Wikipedia: Deadlock Resource Allocation Graphs", "https://en.wikipedia.org/wiki/Deadlock", "article", "CS Reference", "Concurrency", "Necessary conditions and AB-BA lock inversion failure traces.", "تحليل دورات الانتظار المتبادل وحالات التوقف المميت.")
  ],
  "sess-os-dl-prevention-banker": [
    r("cppreference: std::scoped_lock Deadlock Avoidance", "https://en.cppreference.com/w/cpp/thread/scoped_lock", "documentation", "cppreference", "Lock Ordering", "Preventing circular wait cleanly when locking multiple mutexes atomically.", "قفل عدة أقفال بأمان دون دورة انتظار باستخدام std::scoped_lock."),
    r("Wikipedia: Dijkstra's Banker's Algorithm", "https://en.wikipedia.org/wiki/Banker%27s_algorithm", "article", "CS Reference", "Deadlock Avoidance", "Verifying Safe Sequences before granting dynamic resource allocations.", "خوارزمية المصرفي والتحقق من المسار الآمن للموارد.")
  ],
  "sess-os-dl-detection-recovery": [
    r("OSTEP: Deadlock Detection vs Livelock Nuances", "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf", "documentation", "OSTEP", "Recovery", "Contrasting silent stalled deadlock with busy spinning livelock retries.", "الفرق بين التوقف المميت Deadlock والشلل النشط Livelock."),
    r("PostgreSQL Docs: Deadlock Detection Engine", "https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS", "documentation", "PostgreSQL Docs", "Real-World Recovery", "How database wait-for graph detectors abort the cheapest victim cleanly.", "كيف تكتشف قواعد البيانات التوقف المميت وتتجاوزه بتراجع معاملة.")
  ],
  "sess-os-mm-address-binding": [
    r("OSTEP: Address Spaces & Base/Bounds Translation", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-mechanism.pdf", "documentation", "OSTEP", "Memory Binding", "Dynamic hardware relocation preventing rogue processes reading OS RAM.", "ربط العناوين وحماية حدود الذاكرة عبر MMU."),
    r("OSDev Wiki: Memory Management Unit (MMU)", "https://wiki.osdev.org/Paging", "documentation", "OSDev Wiki", "Virtual Addresses", "Mapping logical CPU pointers cleanly onto physical DRAM page frames.", "ترجمة العناوين المنطقية إلى إطارات فيزيائية.")
  ],
  "sess-os-mm-contiguous-fit": [
    r("OSTEP: Free-Space Management Algorithms", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf", "documentation", "OSTEP", "Allocators", "First-Fit, Best-Fit, Worst-Fit, coalescing holes, and external fragmentation.", "استراتيجيات التسكين وتقليل التجزؤ الخارجي في الذاكرة."),
    r("Wikipedia: Buddy Memory Allocation Scheme", "https://en.wikipedia.org/wiki/Buddy_memory_allocation", "article", "CS Reference", "Memory Allocation", "Power-of-two splitting and fast neighbor coalescing inside kernels.", "تخصيص الذاكرة الثنائي لتسريع الدمج ومنع التجزؤ.")
  ],
  "sess-os-mm-segmentation": [
    r("OSTEP: Logical Segmentation & Limits", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf", "documentation", "OSTEP", "Segmentation", "Code, Heap, and Stack variable-sized segments and why paging superseded it.", "التقطيع المنطقي للذاكرة وسبب استكماله بنظام الصفحات."),
    r("OSTEP: Beyond Physical Memory Swapping", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf", "documentation", "OSTEP", "Swapping", "Backing dormant segments/pages safely onto disk swap partitions.", "مبادلة الذاكرة على القرص وكلفة الاستبدال.")
  ],
  "sess-os-vm-tlb-faults": [
    r("OSTEP: Translation Lookaside Buffers (TLBs)", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf", "documentation", "OSTEP", "TLB & Paging", "Hardware cache accelerating virtual-to-physical translation and page walks.", "ذاكرة TLB السريعة وأسباب فشل الصفحة Page Faults."),
    r("OSTEP: Multi-Level Page Tables", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf", "documentation", "OSTEP", "Page Tables", "Eliminating multi-megabyte empty page tables cleanly via hierarchical trees.", "جداول الصفحات متعددة المستويات لتوفير الذاكرة.")
  ],
  "sess-os-vm-replacement-thrashing": [
    r("OSTEP: Swapping Policies (FIFO, LRU, Clock, Thrashing)", "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf", "documentation", "OSTEP", "Page Replacement", "Belady's anomaly under FIFO, Clock approximation of LRU, and working sets.", "شذوذ بيلادي وخوارزميات استبدال الصفحات وظاهرة الاهتزاز Thrashing."),
    r("Kernel.org: Linux Page Cache & Reclaim Docs", "https://www.kernel.org/doc/html/latest/admin-guide/mm/index.html", "documentation", "Kernel.org", "Linux VM", "OOM killer triggers and active/inactive page eviction queues.", "إدارة استبدال الصفحات في نواة لينكس.")
  ],
  "sess-os-fs-files-dirs": [
    r("OSTEP: Files, Directories & Hard vs Symbolic Links", "https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf", "documentation", "OSTEP", "File Systems", "Inode link reference counts cleanly contrasting hard links vs soft symlinks.", "مواصفات الملفات والمجلدات والفرق بين Hard Link وSymlink."),
    r("Linux Man Pages: ln(1) & Inode Link Semantics", "https://man7.org/linux/man-pages/man1/ln.1.html", "documentation", "Linux man7", "POSIX FS", "Why deleting a file only unlinks names until link count hits zero.", "آلية عداد الروابط وحذف الملفات الآمن في يونكس.")
  ],
  "sess-os-fs-allocation-inodes": [
    r("OSTEP: File System Implementation & Unix Inodes", "https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf", "documentation", "OSTEP", "Inode Internals", "Direct vs indirect/double-indirect block pointers inside ext2/ext4.", "بنية المؤشرات المباشرة وغير المباشرة داخل عقدة Inode."),
    r("OSDev Wiki: FAT & Ext2 On-Disk Structures", "https://wiki.osdev.org/Ext2", "documentation", "OSDev Wiki", "Disk Structures", "Contrasting linked cluster FAT tables with indexed Unix inode trees.", "مقارنة تخصيص FAT بشجرات العقد في نظم الملفات الحديثة.")
  ],
  "sess-os-fs-freespace-journaling": [
    r("OSTEP: Crash Consistency, FSCK & Journaling (WAL)", "https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf", "documentation", "OSTEP", "Persistence", "Preventing corrupt filesystems across sudden power loss using write-ahead logs.", "حماية نظام الملفات من انقطاع الكهرباء عبر السجل الصحفي Journaling."),
    r("PostgreSQL / ext4 Metadata Journaling Overview", "https://www.kernel.org/doc/html/latest/filesystems/ext4/journal.html", "documentation", "Kernel.org", "Linux FS", "Ordered data journaling balancing crash safety with sequential write throughput.", "أوضاع السجل الصحفي وموازنة الأمان والأداء.")
  ],
  "sess-os-io-polling-interrupts-dma": [
    r("OSTEP: I/O Devices, Polling, Interrupts & DMA", "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf", "documentation", "OSTEP", "I/O Hardware", "How DMA engines offload byte transfers off the main CPU cleanly.", "آلية المتحكمات والمقاطعات والنقل المباشر DMA."),
    r("Kernel.org: Linux NAPI Polling Coalescing", "https://docs.kernel.org/networking/napi.html", "documentation", "Kernel.org", "High-Speed NICs", "Switching dynamically from IRQs to NAPI polling under gigabit floods.", "تقنية NAPI لتفادي عاصفة المقاطعات في الشبكات السريعة.")
  ],
  "sess-os-io-drivers-disk-sched": [
    r("OSTEP: Hard Disk Drives & Elevator Scheduling", "https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf", "documentation", "OSTEP", "Disk Scheduling", "Comparing FCFS, SSTF starvation, SCAN/C-LOOK, and flash SSD realities.", "جدولة رؤوس الأقراص الميكانيكية مقارنة بصلابة أقراص SSD."),
    r("OSTEP: Flash-Based SSDs & FTL", "https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf", "documentation", "OSTEP", "SSD Internals", "Flash Translation Layer, wear leveling, and why trim matters on SSDs.", "آلية عمل أقراص SSD وإدارة البلوكات وموازنة التآكل.")
  ],
  "sess-os-sec-domains-rings": [
    r("OWASP: Principle of Least Privilege & Defense in Depth", "https://owasp.org/www-community/Access_Control", "documentation", "OWASP", "Access Control", "Preventing TOCTOU symlink races and scoping user service privileges strictly.", "مبدأ أقل صلاحية ومنع سباقات الزمن TOCTOU."),
    r("Linux Kernel: Address Space Layout Randomization (ASLR)", "https://docs.kernel.org/security/self-protection.html", "documentation", "Kernel.org", "Memory Defense", "Stack canaries, NX non-executable pages, and randomized ASLR protection.", "دفاعات الذاكرة مثل ASLR وحماية NX.")
  ],
  "sess-os-sec-acl-capabilities": [
    r("Linux Man Pages: user_namespaces(7)", "https://man7.org/linux/man-pages/man7/user_namespaces.7.html", "documentation", "Linux man7", "Containers", "Access Control Lists vs Capability tokens defeating Confused Deputy bugs.", "قوائم التحكم بالوصول ACL مقابل قدرات العزل والحاويات."),
    r("OWASP: Sandboxing & Confused Deputy Pattern", "https://en.wikipedia.org/wiki/Confused_deputy_problem", "article", "CS Reference", "OS Security", "Why explicit capability handles beat ambient setuid root authority.", "حل مشكلة النائب الحائر باستخدام رموز القدرات الصريحة.")
  ],

  // Networking
  "sess-net-osi-tcpip": [
    r("Cloudflare: OSI vs TCP/IP Layers Explained", "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/", "article", "Cloudflare", "Protocols", "Comparing the 7-layer academic OSI model against the practical 4-layer TCP/IP stack.", "مقارنة نموذج OSI ذي الطبقات السبع بمجموعة TCP/IP العملية."),
    r("MDN: Overview of Internet Protocols", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", "documentation", "MDN", "Networking", "How transport streams and IP packets decouple apps from physical links.", "تكامل طبقات الشبكة وفصل التطبيقات عن العتاد.")
  ],
  "sess-net-encap-delays": [
    r("Kurose & Ross Notes: Four Packet Delay Sources", "https://beej.us/guide/bgnet/", "documentation", "Beej's Guide", "Network Delays", "Distinguishing processing, queuing, transmission (L/R), and propagation (d/s).", "التمييز بين تأخير الإرسال وتأخير الانتشار والطوابير."),
    r("Cloudflare: Encapsulation & MTU Overhead", "https://www.cloudflare.com/learning/network-layer/what-is-mtu/", "article", "Cloudflare", "Packet Framing", "Why MTU 1500 limits IP packet sizing and fragmentation penalties.", "مفهوم التغليف والحد الأقصى لحجم الحزمة MTU.")
  ],
  "sess-net-framing-crc-mac": [
    r("Cloudflare: What Is Ethernet Framing & CRC?", "https://www.cloudflare.com/learning/network-layer/what-is-a-mac-address/", "article", "Cloudflare", "Data Link", "Layer 2 MAC addressing, frame boundaries, and CRC integrity checks.", "تأطير الإطارات وعناوين MAC واكتشاف الأخطاء CRC."),
    r("Wikipedia: Cyclic Redundancy Check (CRC-32)", "https://en.wikipedia.org/wiki/Cyclic_redundancy_check", "article", "CS Reference", "Error Detection", "How polynomial remainder checksums spot burst physical wire interference.", "آلية حساب كود التحقق CRC-32 لاكتشاف تلف الإطارات.")
  ],
  "sess-net-ethernet-switching": [
    r("Cloudflare: Hub vs Switch & Collision Domains", "https://www.cloudflare.com/learning/network-layer/what-is-a-network-switch/", "article", "Cloudflare", "Switching", "How CAM MAC tables enable full-duplex per-port frame forwarding.", "كيف تفصل المبدلات نطاقات التصادم وتبني جدول MAC."),
    r("Wikipedia: Spanning Tree Protocol (STP)", "https://en.wikipedia.org/wiki/Spanning_Tree_Protocol", "article", "CS Reference", "Layer 2 Loops", "Preventing catastrophic broadcast storms cleanly in redundant switch rings.", "بروتوكول STP لمنع العواصف البثية في الشبكات المتشعبة.")
  ],
  "sess-net-arp-vlans": [
    r("Cloudflare: How ARP Resolves IP to MAC", "https://www.cloudflare.com/learning/network-layer/what-is-arp/", "article", "Cloudflare", "ARP & VLANs", "ARP broadcast request/unicast reply cycle and IEEE 802.1Q VLAN tagging.", "آلية عمل بروتوكول ARP وعزل الشبكات الافتراضية VLAN."),
    r("Beej's Guide: Link-Layer Addressing Basics", "https://beej.us/guide/bgnet/", "documentation", "Beej's Guide", "Data Link", "Practical LAN subnet framing and gateway ARP hops.", "العنونة الفيزيائية والعبور عبر البوابة الافتراضية.")
  ],
  "sess-net-ipv4-cidr": [
    r("Cloudflare: What Is CIDR & IPv4 Subnetting?", "https://www.cloudflare.com/learning/network-layer/what-is-cidr/", "article", "Cloudflare", "IP Subnetting", "Step-by-step prefix masks (`/24`, `/26`), network IDs, and broadcast math.", "تقسيم الشبكات الجزئية بـ CIDR وحساب الأقنعة."),
    r("IETF RFC 4632: Classless Inter-Domain Routing", "https://datatracker.ietf.org/doc/html/rfc4632", "documentation", "IETF", "IP Routing", "Official standard retiring wasteful legacy Class A/B/C boundaries.", "المعيار القياسي للترقيم الهرمي وتفادي نفاد العناوين.")
  ],
  "sess-net-nat-ipv6": [
    r("Cloudflare: Private IPs (RFC 1918), NAT & IPv6", "https://www.cloudflare.com/learning/network-layer/what-is-nat/", "article", "Cloudflare", "IP Evolution", "How PAT port translation saves IPv4 and why IPv6 uses 128-bit hex compression.", "الترجمة الشبكية NAT/PAT وهيكل عنونة IPv6 الحديثة."),
    r("MDN: IPv6 Addressing Overview", "https://developer.mozilla.org/en-US/docs/Glossary/IPv6", "documentation", "MDN", "IPv6", "Canonical `::` zero-block rules and giant address space advantages.", "قواعد ضغط أصفار IPv6 ومميزاته الهندسية.")
  ],
  "sess-net-routing-ospf-bgp": [
    r("Cloudflare: How BGP & Internet Routing Work", "https://www.cloudflare.com/learning/security/glossary/what-is-bgp/", "article", "Cloudflare", "Routing", "Contrasting link-state OSPF intra-AS routing vs global AS policy BGP.", "الفرق بين التوجيه الداخلي OSPF والتوجيه العالمي BGP."),
    r("Cloudflare: Forwarding vs Routing Control Plane", "https://www.cloudflare.com/learning/network-layer/how-does-the-internet-work/", "article", "Cloudflare", "Internet Core", "Longest-prefix forwarding lookups, TTL loops defense, and traceroute.", "الفرق بين جدول التوجيه وتمرير الحزم وحماية TTL.")
  ],
  "sess-net-ports-udp": [
    r("Cloudflare: TCP vs UDP Header Tradeoffs", "https://www.cloudflare.com/learning/ddos/glossary/user-datagram-protocol-udp/", "article", "Cloudflare", "Transport Layer", "Lightweight 8-byte UDP headers for DNS, gaming, and streaming media.", "بنية بروتوكول UDP السريع وتعدد المنافذ."),
    r("Beej's Guide: Ports & Socket Multiplexing", "https://beej.us/guide/bgnet/", "documentation", "Beej's Guide", "Sockets", "How the 5-tuple demultiplexes thousands of parallel app connections.", "فصل اتصالات التطبيقات عبر الخماسية والمنافذ.")
  ],
  "sess-net-tcp-handshake": [
    r("MDN / RFC 9293: TCP 3-Way Handshake & Teardown", "https://datatracker.ietf.org/doc/html/rfc9293", "documentation", "IETF", "TCP Internals", "SYN, SYN-ACK, ACK sequence synchronization and 4-way FIN/TIME_WAIT.", "مصافحة TCP الثلاثية وإغلاق الاتصال وحالة TIME_WAIT."),
    r("Cloudflare: Why Does TIME_WAIT Exist in TCP?", "https://www.cloudflare.com/learning/ddos/glossary/tcp-syn-flood/", "article", "Cloudflare", "TCP Reliability", "Protecting late duplicate packets from corrupting recycled socket ports.", "أهمية انتظار TIME_WAIT لحماية الاتصالات الجديدة.")
  ],
  "sess-net-tcp-flow-congestion": [
    r("High Performance Browser Networking: TCP Optimization", "https://hpbn.co/building-blocks-of-tcp/", "documentation", "HPBN", "Congestion Control", "Sliding window rwnd flow control vs Slow Start, cwnd, and AIMD.", "التحكم بالتدفق والازدحام والبدء البطيء في TCP."),
    r("IETF RFC 5681: TCP Congestion Control", "https://datatracker.ietf.org/doc/html/rfc5681", "documentation", "IETF", "Networking", "Formal Fast Retransmit (3 Dup ACKs) and multiplicative backoff behavior.", "إعادة الإرسال السريع وتخفيض نافذة الازدحام.")
  ],
  "sess-net-http-versions": [
    r("HPBN: HTTP/1.1, HTTP/2 & QUIC HTTP/3 Evolution", "https://hpbn.co/http2/", "documentation", "HPBN", "Web Performance", "Solving HTTP/1.1 HOL blocking with HTTP/2 framing and HTTP/3 UDP streams.", "تطور الأداء من HTTP/1.1 إلى HTTP/2 ثم QUIC."),
    r("MDN: HTTP Protocol Evolution Overview", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Evolution_of_HTTP", "documentation", "MDN", "HTTP", "Connection reuse, multiplexing, header compression, and QUIC 0-RTT.", "تعدد الإرسال وضغط الترويسات في إصدارات HTTP.")
  ],
  "sess-net-tls-https": [
    r("Cloudflare: How TLS/SSL Handshake Works", "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/", "article", "Cloudflare", "TLS Security", "Asymmetric Ephemeral Diffie-Hellman key exchange seeding symmetric AES-GCM.", "تأسيس مفاتيح الجلسة في TLS الجمع بين التشفير المتماثل واللامتماثل."),
    r("MDN: Transport Layer Security Concepts", "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security", "documentation", "MDN", "HTTPS", "Perfect Forward Secrecy and Certificate Authorities authenticating origins.", "سرية التمرير الأمامي ودور هيئات إصدار الشهادات.")
  ],
  "sess-net-sockets-lifecycle": [
    r("Beej's Guide: Client/Server Socket Calls Walkthrough", "https://beej.us/guide/bgnet/", "documentation", "Beej's Guide", "Sockets", "socket(), bind(), listen(), accept() vs epoll non-blocking event loops.", "دورة حياة المقابس وبرمجة الخوادم عالية التزامن بـ epoll."),
    r("Linux Man Pages: epoll(7) C10K Scalability", "https://man7.org/linux/man-pages/man7/epoll.7.html", "documentation", "Linux man7", "Linux Sockets", "Scaling tens of thousands of simultaneous sockets cleanly on 1 thread.", "واجهة epoll لإدارة عشرات الآلاف من الاتصالات المتزامنة.")
  ],
  "sess-net-firewalls-vpn-attacks": [
    r("Cloudflare: SYN Cookies & DDoS Mitigation", "https://www.cloudflare.com/learning/ddos/syn-flood-ddos-attack/", "article", "Cloudflare", "Defense", "Stateless cryptographic SYN responses, stateful vs WAF filtering, and VPNs.", "حماية SYN Cookies وجدران التطبيقات WAF والأنفاق المشفرة."),
    r("Cloudflare: Understanding DNSSEC Signatures", "https://www.cloudflare.com/learning/dns/dns-security/", "article", "Cloudflare", "DNS Security", "Defending against cache poisoning and amplification reflection vectors.", "توقيع استجابات DNS لمنع التزوير والهجمات التضخيمية.")
  ],

  // Software Engineering & Testing
  "sess-se-fund-discipline": [
    r("Abseil / Google SWE Book: Programming vs Engineering", "https://abseil.io/resources/swe-book", "documentation", "Google", "Engineering", "Scale, sustainability over years, and ISO-25010 software quality attributes.", "الفرق الجوهري بين كتابة سكربت سريع والهندسة المستدامة."),
    r("roadmap.sh: Software Engineering Principles", "https://roadmap.sh/software-design-architecture", "roadmap", "roadmap.sh", "SE Core", "Essential vs accidental complexity management.", "إدارة التعقيد الجوهري مقابل التعقيد العارض.")
  ],
  "sess-se-fund-complexity-debt": [
    r("Martin Fowler: Technical Debt Quadrant", "https://martinfowler.com/bliki/TechnicalDebtQuadrant.html", "article", "Martin Fowler", "Architecture", "Reckless vs prudent technical debt and avoiding premature DRY mistakes.", "مصفوفة الديون التقنية ومتى يكون التكرار أفضل من تجريد خاطئ."),
    r("John Ousterhout: Deep Modules & Information Hiding", "https://roadmap.sh/software-design-architecture", "roadmap", "roadmap.sh", "Modularity", "Maximizing functionality cleanly hidden behind tiny intuitive APIs.", "الوحدات العميقة وإخفاء التفاصيل لتقليل الاقتران.")
  ],
  "sess-sed-lsp-isp-dip": [
    r("Martin Fowler: Inversion of Control & Dependency Injection", "https://martinfowler.com/articles/injection.html", "article", "Martin Fowler", "SOLID", "Liskov behavioral contracts, segregated interfaces, and dependency inversion.", "مبادئ LSP وISP وعكس الاعتمادية عملياً."),
    r("Refactoring Guru: SOLID Principles Overview", "https://refactoring.guru/design-patterns", "article", "Refactoring Guru", "SOLID", "Concrete before/after code designs illustrating safe extensibility.", "تطبيق مبادئ SOLID لتصميم مرن قابل للتوسع.")
  ],
  "sess-sed-creational-structural": [
    r("Refactoring Guru: Creational & Structural Catalog", "https://refactoring.guru/design-patterns/catalog", "article", "Refactoring Guru", "Design Patterns", "Factory, Builder, Adapter, Decorator, and Facade cleanly illustrated.", "كتالوج أنماط البناء والهيكلة مع أمثلة واضحة."),
    r("Microsoft Learn: Dependency Injection Service Lifetimes", "https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection", "documentation", "Microsoft Learn", "DI Lifetimes", "Singleton vs Scoped vs Transient avoiding captive-dependency memory leaks.", "دورات حياة الخدمات في حاويات حقن الاعتماديات.")
  ],
  "sess-sed-behavioral-clean": [
    r("Refactoring Guru: Command, State & Observer Patterns", "https://refactoring.guru/design-patterns/behavioral-patterns", "article", "Refactoring Guru", "Behavioral Patterns", "Clean event decoupling without falling into pattern over-engineering.", "الأنماط السلوكية وتجنب الإفراط الهندسي في الشيفرات البسيطة."),
    r("Martin Fowler: YAGNI (You Aren't Gonna Need It)", "https://martinfowler.com/bliki/Yagni.html", "article", "Martin Fowler", "Simplicity", "Why speculative abstractions hurt maintainability and velocity.", "قاعدة YAGNI: لا تبنِ تعقيدات مستقبلية غير مطلوبة الآن.")
  ],
  "sess-se-sdlc-phases": [
    r("roadmap.sh: Software Engineering Lifecycle Gates", "https://roadmap.sh/software-design-architecture", "roadmap", "roadmap.sh", "SDLC", "Walking through Discovery, Design, Implementation, Verification, and Ops.", "مراحل دورة حياة البرمجيات وبوابات التحقق بينها."),
    r("Atlassian: Overview of Software Development Lifecycles", "https://www.atlassian.com/agile/software-development", "article", "Atlassian", "SDLC", "Aligning engineering deliverables cleanly with product validation.", "مواءمة مراحل التطوير الهندسية مع أهداف المنتج.")
  ],
  "sess-se-sdlc-waterfall-v": [
    r("Wikipedia: V-Model Verification vs Validation", "https://en.wikipedia.org/wiki/V-model_(software_development)", "article", "CS Reference", "SDLC Models", "Pairing every specification level directly to its acceptance verification phase.", "نموذج V والفرق بين التحقق من المواصفة والتحقق من حاجة المستخدم."),
    r("Barry Boehm: Cost-of-Change Curves in Waterfall", "https://en.wikipedia.org/wiki/Waterfall_model", "article", "CS Reference", "Waterfall", "When rigid linear gates shine (medical/aerospace) vs hurt SaaS products.", "مزايا وعيوب نموذج الشلال التقليدي.")
  ],
  "sess-se-sdlc-iterative-spiral": [
    r("Barry Boehm: Spiral Risk-Driven Development Model", "https://en.wikipedia.org/wiki/Spiral_model", "article", "CS Reference", "Risk-Driven SDLC", "Tackling riskiest architectural unknowns first in iterative prototyping cycles.", "النموذج الحلزوني القائم على معالجة المخاطر مبكراً."),
    r("Atlassian: Iterative vs Incremental Delivery", "https://www.atlassian.com/agile/agile-at-scale/iterative-development", "article", "Atlassian", "Delivery Strategy", "Refining fidelity vs shipping usable vertical slices steadily.", "الفرق بين التطوير التكراري والتزايدي.")
  ],
  "sess-se-req-func-nfr": [
    r("ISO 25010 Quality Attributes Summary", "https://iso25000.com/index.php/en/iso-25000-standards/iso-25010", "documentation", "ISO 25010", "NFRs", "Taxonomies of latency, throughput, security, recoverability, and maintainability.", "تصنيف سمات الجودة غير الوظيفية ومعايير قياسها."),
    r("roadmap.sh: Defining Quantifiable SLAs & NFRs", "https://roadmap.sh/software-architect", "roadmap", "roadmap.sh", "Requirements", "Rewriting subjective adjectives cleanly into measurable SLO thresholds.", "صياغة السمات غير الوظيفية بأرقام قابلة للاختبار.")
  ],
  "sess-se-req-elicitation-validation": [
    r("Atlassian: Story Mapping & Requirements Discovery", "https://www.atlassian.com/agile/project-management/user-stories", "article", "Atlassian", "Elicitation", "Ethnographic observation, wireframing IKIWISI, INVEST stories, and MoSCoW.", "أساليب استنباط المتطلبات الخفية وتحديد الأولويات."),
    r("Martin Fowler: Conversational User Stories", "https://martinfowler.com/bliki/UserStory.html", "article", "Martin Fowler", "Agile Specs", "Card, Conversation, and Confirmation keeping requirements collaborative.", "بطاقات القصص والحوار والتأكيد لتجنب العزلة.")
  ],
  "sess-sa-requirements-elicitation": [
    r("Martin Fowler: Ubiquitous Domain Language (DDD)", "https://martinfowler.com/bliki/UbiquitousLanguage.html", "article", "Martin Fowler", "System Analysis", "Capturing exact domain terminology during stakeholder discovery interviews.", "توحيد لغة المجال بين المطورين وأصحاب الأعمال."),
    r("Atlassian: Systems Discovery & Workshops", "https://www.atlassian.com/team-playbook", "article", "Atlassian", "Analysis", "Structuring domain workshops, pain-point mapping, and workflow shadowing.", "تقنيات المقابلات والملاحظة الميدانية لاستكشاف الأنظمة.")
  ],
  "sess-sa-srs-feasibility": [
    r("PMI / TELOS: 5-Pillar Feasibility Analysis Guide", "https://roadmap.sh/software-architect", "roadmap", "roadmap.sh", "Feasibility", "Scoring Technical, Economic, Legal, Operational, and Schedule constraints upfront.", "تقييم جدوى المشاريع قبل الاستثمار البرمجي بمصفوفة TELOS."),
    r("Wikipedia: Payback Period & ROI Basics", "https://en.wikipedia.org/wiki/Cost%E2%80%93benefit_analysis", "article", "CS Reference", "Economics", "Weighing build-vs-buy costs cleanly against measurable operational gains.", "تحليل العائد والتكلفة لدعم قرارات التنفيذ.")
  ],
  "sess-sa-dfd-process-modeling": [
    r("Wikipedia: Data Flow Diagrams (Gane & Sarson / Yourdon)", "https://en.wikipedia.org/wiki/Data-flow_diagram", "article", "CS Reference", "Structured Analysis", "Context diagrams, Level-0 DFDs, and conservation of inputs/outputs rules.", "مخططات تدفق البيانات وقواعد حفظ المدخلات والمخرجات."),
    r("Wikipedia: Decision Tables & Rule Completeness", "https://en.wikipedia.org/wiki/Decision_table", "article", "CS Reference", "Logic Modeling", "Eliminating missing edge-case combinations across multi-condition rules.", "جداول القرار لضبط كل التوليفات المنطقية.")
  ],
  "sess-se-srs-ieee-structure": [
    r("IEEE 830 / 29148 SRS Template Reference", "https://en.wikipedia.org/wiki/Software_requirements_specification", "article", "CS Reference", "SRS Standards", "Structuring Purpose, External Interfaces, Functional Behavior, and NFRs.", "هيكل وثيقة المواصفات القياسي وشروط الدقة والوضوح."),
    r("IETF RFC 2119: SHALL, SHOULD, MAY Keywords", "https://datatracker.ietf.org/doc/html/rfc2119", "documentation", "IETF", "Spec Precision", "Exact normative meaning enforcing mandatory vs optional requirements.", "قوة الكلمات المعيارية SHALL وSHOULD وMAY في العقود.")
  ],
  "sess-se-srs-traceability-criteria": [
    r("Wikipedia: Requirements Traceability Matrix (RTM)", "https://en.wikipedia.org/wiki/Traceability_matrix", "article", "CS Reference", "Traceability", "Maintaining unique atomic REQ-ID links forward to tests and backward to goals.", "مصفوفة التتبع لمنع المتطلبات المهملة أو التغييرات غير المبررة."),
    r("Martin Fowler: Given-When-Then Acceptance Focus", "https://martinfowler.com/bliki/GivenWhenThen.html", "article", "Martin Fowler", "Criteria", "Turning multi-clause prose into clean atomic testable cases.", "تفكيك الجمل المركبة إلى معايير قبول قابلة للقياس.")
  ],
  "sess-se-uml-class-component": [
    r("Martin Fowler: UML Class Diagrams Reference", "https://martinfowler.com/books/uml.html", "article", "Martin Fowler", "UML Modeling", "Distinguishing Association, Aggregation, Composition ownership, and Realization.", "توضيح علاقات التركيب والتجميع والتنفيذ في UML."),
    r("Refactoring Guru: Clean Component Boundaries", "https://refactoring.guru/design-patterns", "article", "Refactoring Guru", "Architecture", "Provided vs Required lollipop interfaces across system components.", "مخططات المكونات وتوضيح الاعتماديات المتبادلة.")
  ],
  "sess-se-uml-usecase-activity": [
    r("Martin Fowler: Use Cases vs User Stories", "https://martinfowler.com/bliki/UseCase.html", "article", "Martin Fowler", "Behavioral UML", "Clarifying mandatory `<<include>>` vs conditional `<<extend>>` arrows.", "فهم علاقة التضمين والتوسيع ورسم حدود النظام."),
    r("Wikipedia: UML Activity Diagrams & Swimlanes", "https://en.wikipedia.org/wiki/Activity_diagram", "article", "CS Reference", "Workflows", "Modeling fork/join parallel paths and cross-actor swimlane handoffs cleanly.", "نمذجة مسارات العمل المتوازية وحارات المسؤولية Swimlanes.")
  ],
  "sess-se-uml-sequence-state": [
    r("Wikipedia: Sequence Diagram Alt/Opt/Loop Fragments", "https://en.wikipedia.org/wiki/Sequence_diagram", "article", "CS Reference", "Sequence UML", "Tracing sync vs async messages across APIs, DBs, and worker queues.", "قراءة الرسائل المتزامنة وغير المتزامنة في مخططات التتابع."),
    r("Microsoft Learn: Finite State Machines & Guard Rules", "https://learn.microsoft.com/en-us/azure/architecture/patterns/choreography", "documentation", "Microsoft Learn", "State Machines", "Preventing invalid order status jumps with explicit transition guards.", "تصميم آلات الحالات المنتهية وحمايتها من القفزات غير القانونية.")
  ],
  "sess-se-arch-layered-hexagonal": [
    r("Alistair Cockburn: Hexagonal (Ports & Adapters)", "https://alistair.cockburn.us/hexagonal-architecture/", "article", "Hexagonal Arch", "Clean Architecture", "Shielding domain logic symmetrically from HTTP controllers and SQL adapters.", "عزل جوهر التطبيق بالواجهات في المعمارية السداسية."),
    r("Robert Martin / Clean Architecture Principles", "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html", "article", "Clean Coder", "Architecture", "The Dependency Rule: arrows always point strictly inward toward domain entities.", "قاعدة الاعتمادية: الأسهم تتجه دائماً نحو القلب المحوري.")
  ],
  "sess-se-arch-monolith-micro": [
    r("Martin Fowler: Monolith First Warning", "https://martinfowler.com/bliki/MonolithFirst.html", "article", "Martin Fowler", "Service Topologies", "Why Modular Monoliths beat premature microservices for most teams.", "لماذا يتفوق المتراص الموحد المهيكل في البدايات على الخدمات المصغرة."),
    r("Microsoft Learn: Microservices vs Modular Monolith", "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices", "documentation", "Microsoft Learn", "Architecture", "Measuring network serialization, distributed saga, and DevOps overhead.", "كلفة التوزيع والشبكة عند الانتقال إلى الخدمات المصغرة.")
  ],
  "sess-se-arch-adrs-quality": [
    r("AWS Prescriptive Guidance: Architecture Decision Records", "https://adr.github.io/", "documentation", "ADR Community", "Documentation", "Lightweight 1-page Context -> Decision -> Tradeoff logs inside Git.", "توثيق القرارات المعمارية بسجلات ADR المختصرة."),
    r("Wikipedia: Conway's Law & Inverse Maneuver", "https://en.wikipedia.org/wiki/Conway%27s_law", "article", "CS Reference", "Org Design", "How team communication boundaries shape module architecture directly.", "قانون كونواي وتأثير هيكل الفرق على بنية النظام.")
  ],
  "sess-se-agile-manifesto-scrum": [
    r("Agile Manifesto: Original Values & 12 Principles", "https://agilemanifesto.org/", "documentation", "Agile Manifesto", "Agile", "Evaluating responsiveness, working software, and sustainable feedback loops.", "مبادئ البيان الرشيق الإثنا عشر وقيمه الأساسية."),
    r("The Scrum Guide: Artifacts & Accountabilities", "https://scrumguides.org/scrum-guide.html", "documentation", "Scrum Guides", "Scrum", "Product Owner, Scrum Master, Developers, and Sprint Review vs Retro.", "أدوار Scrum الثلاثة والفرق بين المراجعة والاسترجاع.")
  ],
  "sess-se-agile-kanban-metrics": [
    r("DORA: Four Key Delivery Performance Metrics", "https://dora.dev/guides/dora-metrics-four-keys/", "documentation", "DORA", "Engineering Metrics", "Deployment Frequency, Lead Time for Changes, MTTR, and Change Failure Rate.", "مؤشرات DORA الأربعة لقياس سرعة واستقرار الفرق."),
    r("Atlassian: Lead Time vs Cycle Time in Kanban", "https://www.atlassian.com/agile/kanban/metrics", "article", "Atlassian", "Kanban", "Using WIP limits and Cumulative Flow Diagrams cleanly to spot queues.", "التفريق بين زمن التسليم وزمن الدورة وتطبيق حدود WIP.")
  ],
  "sess-se-tst-black-white-box": [
    r("Playwright Docs: Structuring Readable AAA Assertions", "https://playwright.dev/docs/writing-tests", "documentation", "Playwright", "Testing Design", "Equivalence partitioning, boundary values (-1/0/+1), and branch coverage.", "تقنيات الصندوق الأسود للحدود الحرجة وتغطية فروع الشيفرة."),
    r("Martin Fowler: Test Coverage Honest Limits", "https://martinfowler.com/bliki/TestCoverage.html", "article", "Martin Fowler", "White-Box QA", "Why 100% line coverage without real assertions is a dangerous illusion.", "لماذا لا تكفي تغطية 100% وحدها دون تأكيدات قوية.")
  ],
  "sess-se-tst-tdd-doubles": [
    r("Martin Fowler: Mocks Aren't Stubs Deep Dive", "https://martinfowler.com/articles/mocksArentStubs.html", "article", "Martin Fowler", "Test Doubles", "Classicist state verification (Fakes) vs Mockist interaction verification.", "مقارنة بدائل الاختبار: الفارق بين Fakes وStubs وMocks."),
    r("Martin Fowler: Test-Driven Development Red-Green-Refactor", "https://martinfowler.com/bliki/TestDrivenDevelopment.html", "article", "Martin Fowler", "TDD", "Driving clean modular designs one failing test spec at a time.", "دورة التطوير الموجه بالاختبارات لإنتاج شيفرة منضبطة.")
  ],
  "sess-se-qa-reviews-static": [
    r("Google Engineering Practices: Code Review Guide", "https://google.github.io/eng-practices/review/", "documentation", "Google", "Code Review", "Constructive PR size targets (~200 LOC), automation linters, and SAST scans.", "دليل جوجل لمراجعة الشيفرة الفعالة والسريعة."),
    r("OWASP: Static & Dynamic App Security Testing (SAST/DAST)", "https://owasp.org/www-community/Source_Code_Analysis_Tools", "documentation", "OWASP", "Security QA", "Comparing compile-time SAST pattern scanning against live DAST probing.", "التحليل الساكن والديناميكي للثغرات الأمنية.")
  ],
  "sess-se-qa-metrics-gates": [
    r("Google SRE: MTTD, MTTR & Release Readiness Reviews", "https://sre.google/sre-book/launch-coordination/", "documentation", "Google SRE", "Quality Gates", "Defect Escape Rate, SLO Error Budgets, and production launch checklists.", "قوائم فحص الجاهزية ومقاييس التسرب والإصلاح."),
    r("Atlassian: Measuring Meaningful QA Metrics", "https://www.atlassian.com/continuous-delivery/software-testing/software-testing-metrics", "article", "Atlassian", "QA Metrics", "Avoiding line-count traps cleanly in favor of escape rates and stability.", "تجنب مقاييس الجودة الوهمية والتركيز على منع أعطال الإنتاج.")
  ],
  "sess-se-git-internals-dag": [
    r("Pro Git Book: Ch. 10 Git Objects (Blob, Tree, Commit)", "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects", "documentation", "Git Docs", "Git Internals", "Content-addressable SHA-1 DAG snapshots explaining why branches are 41-byte pointers.", "نموذج كائنات Git الداخلي وبنية الفروع والمؤشرات."),
    r("Learn Git Branching Interactive Sandbox", "https://learngitbranching.js.org/", "practice_problem", "LearnGitBranching", "Git Labs", "Interactive visual DAG challenges covering HEAD moves, commits, and pointers.", "مختبر بصري تفاعلي لفهم الرسم البياني في Git.")
  ],
  "sess-se-git-branch-rebase": [
    r("Pro Git Book: Merge vs Rebase Golden Rule", "https://git-scm.com/book/en/v2/Git-Branching-Rebasing", "documentation", "Git Docs", "Branching", "Why rebasing shared public history breaks teammates + clean squash workflows.", "الفرق بين الدمج وإعادة التأسيس والقاعدة الذهبية لعدم كسر الفروع المشتركة."),
    r("Atlassian: Comparing Git Merge vs Rebase Flows", "https://www.atlassian.com/git/tutorials/merging-vs-rebasing", "article", "Atlassian", "Git Workflows", "Fast-forward, 3-way merge commits, and interactive cleanup.", "أنواع الدمج وتنظيف سجل الالتزامات.")
  ],
  "sess-se-git-prs-bisect": [
    r("Git Docs: Debugging With `git bisect`", "https://git-scm.com/docs/git-bisect", "documentation", "Git Docs", "Git Debugging", "O(log N) binary searching 1,000 commits automatically using a repro script.", "اكتشاف الالتزام المسبب للعطل بالبحث الثنائي عبر git bisect."),
    r("Git Docs: Recovery Through `git reflog`", "https://git-scm.com/docs/git-reflog", "documentation", "Git Docs", "Recovery", "Rescuing commits after accidental hard resets cleanly before GC runs.", "استعادة التغييرات المفقودة من سجل المراجع المحلي.")
  ],
  "sess-se-cicd-pipelines": [
    r("Atlassian: Continuous Integration vs Delivery vs Deployment", "https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment", "article", "Atlassian", "CI/CD", "Order fail-fast gates (lint -> unit -> build -> integration) cleanly.", "ترتيب مراحل CI لتقديم فشل مبكر وسريع وبناء حزمة واحدة."),
    r("GitHub Docs: Merge Queues & CI Caching Speedups", "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue", "documentation", "GitHub Docs", "Automation", "Eliminating post-merge broken main via serialized speculative test runs.", "حماية الفرع الرئيسي باستخدام طابور الدمج الآلي.")
  ],
  "sess-se-cicd-deploy-containers": [
    r("Docker Docs: Multi-Stage Builds & Layer Caching", "https://docs.docker.com/build/building/multi-stage/", "documentation", "Docker", "Containers", "Shrinking images safely with non-root users and dependency-layer caching.", "تسريع بناء حاويات Docker وتقليل حجمها ومخاطرها."),
    r("Kubernetes Docs: Liveness, Readiness & Rollout Probes", "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/", "documentation", "Kubernetes", "Zero-Downtime", "Distinguishing Readiness (traffic gating) from Liveness (container restart).", "فحوصات الجاهزية والحياة ونشر Blue-Green / Canary.")
  ],
  "sess-se-maint-lehman-refactor": [
    r("Martin Fowler: Refactoring & Legacy Characterization Tests", "https://martinfowler.com/books/refactoring.html", "article", "Martin Fowler", "Refactoring", "Separating behavior-preserving structural cleanups cleanly from feature changes.", "فصل إعادة الهيكلة عن إضافة الميزات واستخدام اختبارات الوصف."),
    r("Wikipedia: Lehman's Laws of Software Evolution", "https://en.wikipedia.org/wiki/Lehman%27s_laws_of_software_evolution", "article", "CS Reference", "Maintenance", "Continuing Change, Increasing Complexity, and fighting architectural entropy.", "قوانين ليمان لتطور البرمجيات وأنواع الصيانة الأربعة.")
  ],
  "sess-se-maint-observability-postmortem": [
    r("Google SRE Book: Postmortem Culture (Blameless)", "https://sre.google/sre-book/postmortem-culture/", "documentation", "Google SRE", "Postmortems", "Fixing missing systemic guardrails via 5 Whys rather than blaming humans.", "ثقافة مراجعة الحوادث الخالية من اللوم وتحليل الجذور."),
    r("OpenTelemetry: Logs, Metrics & Distributed Tracing", "https://opentelemetry.io/docs/concepts/signals/", "documentation", "OpenTelemetry", "Observability", "Linking request trace IDs across microservices to spot tail p99 stalls.", "ركائز المراقبة الثلاث وتتبّع الكمون المرتفع p99.")
  ],

  // System Design
  "sess-sys-scaling-loadbalancer": [
    r("System Design Primer: Load Balancers & Consistent Hashing", "https://github.com/donnemartin/system-design-primer", "article", "System Design Primer", "Scalability", "Layer 4 vs Layer 7 routing, health checks, and consistent hash rings.", "موازنات الأحمال والتجزئة المتسقة لفصل الخوادم."),
    r("roadmap.sh: System Design Scalability Pillars", "https://roadmap.sh/system-design", "roadmap", "roadmap.sh", "System Design", "Horizontal stateless scaling and graceful connection draining.", "التوسع الأفقي وإنهاء الاتصالات بسلاسة أثناء التحديث.")
  ],
  "sess-sys-caching-cdn": [
    r("AWS Builders Library: Caching Challenges & Stampedes", "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/", "article", "AWS Builders Library", "Caching", "Cache-Aside vs Write-Through/Back, Bloom filters, and TTL jitter defense.", "استراتيجيات الكاش والحماية من التدافع والاختراق."),
    r("Cloudflare: How Edge CDNs & Immutable Caching Work", "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/", "article", "Cloudflare", "CDN", "Serving geographically close edge caches for hashed static bundles.", "دور شبكات التوزيع العالمية في خفض الكمون.")
  ],
  "sess-sys-sharding-cap": [
    r("Designing Data-Intensive Applications / Jepsen CAP", "https://jepsen.io/consistency", "article", "Jepsen", "Distributed DB", "Understanding CP vs AP during real network partitions and PACELC tradeoffs.", "مفارقة CAP وPACELC في قواعد البيانات الموزعة."),
    r("roadmap.sh: Database Replication vs Horizontal Sharding", "https://roadmap.sh/system-design", "roadmap", "roadmap.sh", "Data Layer", "Choosing shard keys wisely to avoid hot-shard bottlenecks.", "النسخ المتماثل للقراءة مقابل التجزئة الأفقية للكتابة.")
  ],
  "sess-sys-queues-casestudies": [
    r("AWS Architecture: Idempotent Consumers & Message Queues", "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/", "article", "AWS Builders Library", "Async Systems", "Decoupling burst writes cleanly with DLQs, outbox logs, and Base62 URL/feed patterns.", "الطوابير غير المتزامنة ومنع تكرار التنفيذ وتطبيقات URL / Feed."),
    r("roadmap.sh: Rate Limiting & Feed Fanout Tradeoffs", "https://roadmap.sh/system-design", "roadmap", "roadmap.sh", "Case Studies", "Hybrid push-pull fanout balancing celebrity spikes vs read latency.", "موازنة توزيع المنشورات في الشبكات الاجتماعية وتحديد المعدل.")
  ],
  "sess-sd-scalability-load-balancing": [
    r("Cloudflare: Anycast, BGP & Global Edge Balancing", "https://www.cloudflare.com/learning/dns/what-is-anycast-dns/", "article", "Cloudflare", "Distributed Load", "Routing users globally cleanly across L4/L7 proxies with zero downtime.", "موازنة الحمل العالمية على الحافة وخوارزميات التوزيع."),
    r("System Design Primer: High-Availability Reverse Proxies", "https://github.com/donnemartin/system-design-primer", "article", "System Design Primer", "Scalability", "Active health probing, consistent session affinity pitfalls, and capacity.", "فحوصات السلامة ومخاطر تثبيت الجلسة على الخوادم.")
  ],
  "sess-sd-cap-consistency-partition": [
    r("Jepsen: Strong vs Eventual Consistency Analysis", "https://jepsen.io/consistency", "article", "Jepsen", "Consensus", "Quorum read+write R + W > N math, Raft leader elections, and split-brain.", "حسابات النصاب R + W > N وخوارزمية Raft والتناسق النهائي."),
    r("Raft Consensus Animated Visualization", "https://thesecretlivesofdata.com/raft/", "article", "Secret Lives of Data", "Visualizers", "Interactive leader election, log replication, and network partition step demo.", "محاكاة تفاعلية لخوارزمية الإجماع الموزع Raft.")
  ],
  "sess-sd-queues-observability": [
    r("Microservices.io: Transactional Outbox Pattern", "https://microservices.io/patterns/data/transactional-outbox.html", "article", "Microservices.io", "Data Reliability", "Guaranteeing dual-write consistency across SQL commit and event broker publish.", "نمط صندوق الصادر لضمان اتساق الحفظ مع نشر الرسائل."),
    r("OpenTelemetry: End-to-End Trace Context Propagation", "https://opentelemetry.io/docs/concepts/context-propagation/", "documentation", "OpenTelemetry", "Observability", "Tracing slow async consumer pipelines cleanly with W3C `traceparent` headers.", "ربط مسارات الطلب عبر الطوابير غير المتزامنة.")
  ],

  // Project Management
  "sess-pm-project-charter": [
    r("PMI: Project Charter & Iron Triangle Governance", "https://www.pmi.org/pmbok-guide-standards", "documentation", "PMI", "PM Foundations", "Separating Sponsor investment accountability from PM delivery execution.", "ميثاق المشروع وتوازن مثلث القيود ومهام الراعي والمدير."),
    r("Atlassian: Writing an Effective Project Charter", "https://www.atlassian.com/work-management/project-management/project-charter", "article", "Atlassian", "Initiation", "Aligning Business Case justification, milestones, and authority before Day 1.", "تأطير الأهداف والحدود والصلاحيات قبل بدء العمل.")
  ],
  "sess-pm-scope-wbs": [
    r("PMI / Atlassian: Work Breakdown Structure (100% Rule)", "https://www.atlassian.com/work-management/project-management/work-breakdown-structure", "article", "Atlassian", "Scope Planning", "Deliverable-oriented WBS decomposition cleanly fighting Scope Creep & Gold Plating.", "قاعدة 100% في هيكل تفكيك العمل ومكافحة زحف النطاق."),
    r("PMI: Controlling Scope Creep Formally", "https://www.pmi.org/learning/library/top-five-causes-scope-creep-6675", "article", "PMI", "Scope Governance", "Spotting silent unapproved feature additions and routing them through CCB.", "كشف زحف النطاق وتهذيب الميزات الإضافية.")
  ],
  "sess-pm-estimation-techniques": [
    r("PMI: Three-Point PERT & Contingency Reserves", "https://www.pmi.org/learning/library/pert-estimating-projects-7063", "article", "PMI", "Estimation", "Applying `(O + 4M + P)/6`, Cone of Uncertainty, and Contingency vs Management budgets.", "معادلة PERT ثلاثية النقاط ومخروط عدم اليقين والاحتياطات."),
    r("Atlassian: Story Points vs Hours Estimation Guide", "https://www.atlassian.com/agile/project-management/estimation", "article", "Atlassian", "Agile Estimating", "Comparing relative effort complexity against fragile precision guesses.", "تقدير الجهد النسبي وتفادي الانحياز الزمني.")
  ],
  "sess-pm-scheduling-critical-path": [
    r("Atlassian: Critical Path Method (CPM) Guide", "https://www.atlassian.com/agile/project-management/critical-path", "article", "Atlassian", "Scheduling", "Worked Forward/Backward Passes, Float math, Crashing vs Fast Tracking tradeoffs.", "حساب المسار الحرج والفائض الزمني وضغط الجدول."),
    r("PMI: Schedule Compression Risk Tradeoffs", "https://www.pmi.org/pmbok-guide-standards", "documentation", "PMI", "CPM Networks", "Balancing extra staffing cost (Crashing) against rework risks (Fast Tracking).", "الموازنة بين إضافة التكلفة ومخاطر العمل المتوازي.")
  ],
  "sess-pm-kanban-flow": [
    r("Kanban Guides: Pull Policies & Explicit Rules", "https://kanbanguides.org/english/", "documentation", "Kanban Guides", "Pull Systems", "Applying Little's Law (`Avg Cycle Time = WIP / Throughput`) without bottleneck bloat.", "قانون ليتل وسياسات السحب الواضحة وحدود WIP."),
    r("Atlassian: Limiting Work In Progress (WIP)", "https://www.atlassian.com/agile/kanban/wip-limits", "article", "Atlassian", "Kanban", "Swarming full QA queues instead of hiding delays by inflating WIP caps.", "علاج تكدس المراجعة بتوحيد الجهود بدلاً من رفع الحد الأقصى.")
  ],
  "sess-pm-metrics-reporting": [
    r("Atlassian: Cumulative Flow & Burnup Diagrams", "https://www.atlassian.com/agile/tutorials/cumulative-flow-diagram", "article", "Atlassian", "Flow Metrics", "Reading widening CFD bands early and exposing scope growth on Burnup lines.", "قراءة اختناقات التدفق من مخططات CFD وBurnup."),
    r("roadmap.sh: Engineering Delivery Metrics & Forecasting", "https://roadmap.sh/engineering-manager", "roadmap", "roadmap.sh", "PM Metrics", "Replacing guesswork deadlines with empirical historical cycle-time charts.", "استخدام البيانات التاريخية لدقة توقعات التسليم.")
  ],
  "sess-pm-risk-management": [
    r("PMI: Risk Register, Qualitative & EMV Scoring", "https://www.pmi.org/pmbok-guide-standards", "documentation", "PMI", "Risk Planning", "Computing `EMV = P * Impact` and choosing Avoid, Transfer, Mitigate, or Accept.", "تحليل المخاطر النوعي والكمي واستراتيجيات الاستجابة الأربع."),
    r("Atlassian: Project Risk Assessment Playbook", "https://www.atlassian.com/team-playbook/plays/pre-mortem", "article", "Atlassian", "Pre-Mortem", "Proactively surfacing hidden failure points before launch via team pre-mortems.", "اجتماع ما قبل الفشل لاكتشاف التهديدات الخفية مبكراً.")
  ],
  "sess-pm-stakeholder-communication": [
    r("Atlassian: Stakeholder Power/Interest Matrix & RACI", "https://www.atlassian.com/team-playbook/plays/raci", "article", "Atlassian", "Stakeholders", "Assigning crystal-clear Responsible/Accountable ownership without ambiguous multi-owners.", "توزيع مسؤوليات RACI ومصفوفة القوة والاهتمام."),
    r("PMI: Executive Escalation & Communications Plan", "https://www.pmi.org/pmbok-guide-standards", "documentation", "PMI", "Governance", "Keeping high-power stakeholders satisfied without flooding developers in meetings.", "تنظيم اتصالات أصحاب المصلحة وتقارير التصعيد التنفيذية.")
  ],
  "sess-boa-minimax": [
    r("CP-Algorithms: Binary Search on Answer & Ternary Search", "https://cp-algorithms.com/num_methods/ternary_search.html", "documentation", "CP-Algorithms", "Algorithms", "Solving minimax/maximin monotonic predicates and unimodal continuous extrema reliably.", "تطبيق البحث الثنائي والثلاثي على القيم القصوى والدنيا المنضبطة."),
    r("USACO Guide: Binary Search on the Answer", "https://usaco.guide/silver/binary-search", "article", "USACO Guide", "Problem Solving", "Formulating clean O(N) greedy check functions for monotonic optimization spaces.", "بناء دوال فحص رتيبة لمسائل التحسين بالبحث الثنائي.")
  ]
};
