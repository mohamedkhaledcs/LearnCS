import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 56. sess-hp-binary-heap (need 3)
  {
    id: "V2-DT3-001",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Complete Tree Storage",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why can a Binary Heap sit tightly inside a flat array without child or parent node pointers?",
      ar: "لماذا يمكن تخزين الكومة الثنائية داخل مصفوفة مسطحة دون أي مؤشرات للآباء أو الأبناء؟"
    },
    correct: {
      en: "Shape Invariant fills levels contiguously left-to-right permitting O(1) index math",
      ar: "ملء المستويات بتلاصق من اليسار لليمين يتيح حساب الآباء والأبناء بالمعادلات"
    },
    distractors: [
      {
        en: "Heaps permit duplicate parent values strictly sorted alphabetically from index zero",
        ar: "تسمح الأكوام بقيم آباء متكررة مرتبة أبجديا من الفهرس صفر"
      },
      {
        en: "Array elements resize dynamically at arbitrary empty slots inside tree leaves",
        ar: "تتوسع المصفوفة عشوائيا في خانات فارغة متفرقة داخل أوراق الشجرة"
      },
      {
        en: "Each heap subtree keeps left children smaller than right children everywhere",
        ar: "تحفظ كل شجرة فرعية الابن الأيسر أصغر من الابن الأيمن دوما"
      }
    ],
    explanation: {
      en: "A Complete Binary Tree leaves no interior gaps, so `left = 2i + 1`, `right = 2i + 2`, and `parent = floor((i - 1) / 2)` locate neighbors directly.",
      ar: "الشجرة الكاملة خالية من الفجوات، مما يلغي كلفة المؤشرات ويحفظ التوطين المخبئي."
    }
  },
  {
    id: "V2-DT3-002",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Min-Heap Search Time",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "What is the worst-case time complexity to check whether an arbitrary target value `x` exists inside an N-element Binary Min-Heap?",
      ar: "ما أسوأ زمن بحث عن قيمة عشوائية `x` (ليست بالضرورة الأصغر) داخل كومة صغرى تحوي N عنصرا؟"
    },
    correct: {
      en: "O(N), because Heap-Order provides zero ordering guarantee between sibling subtrees",
      ar: "O(N) لأن خاصية الكومة لا ترتب الأشجار الفرعية الشقيقة يمينا ويسارا"
    },
    distractors: [
      {
        en: "O(log N), walking strictly one root-to-leaf binary search path cleanly",
        ar: "O(log N) بسلوك مسار ثنائي واحد من الجذر نحو الأوراق فقط"
      },
      {
        en: "O(1), computing target array position mathematically from element key hashes",
        ar: "O(1) بحساب موقع العنصر مباشرة عبر تجزئة قيمة المفتاح"
      },
      {
        en: "O(sqrt(N)), stopping automatically whenever level indices exceed half length",
        ar: "O(sqrt(N)) بالتوقف تلقائيا متى تجاوزت المستويات نصف الطول"
      }
    ],
    explanation: {
      en: "Unlike a Binary Search Tree (`left < root < right`), a Min-Heap only guarantees `parent <= children`; `x` can hide inside any subtree with root `< x`.",
      ar: "في الكومة يُعرف فقط أن الأب <= الأبناء، وقد توجد القيمة في أي فرع متأخر؛ لذا تحتاج O(N)."
    }
  },
  {
    id: "V2-DT3-003",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Trees",
    subtopic: "Push & Sift-Up Trace",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "Pushing `3` into Min-Heap `[5, 10, 8, 15, 20]` (0-indexed) triggers Sift-Up swaps. What final array order results?",
      ar: "إدراج `3` في الكومة الصغرى `[5, 10, 8, 15, 20]` يفعّل الرفع Sift-Up. ما ترتيب المصفوفة النهائي؟"
    },
    correct: {
      en: "[3, 10, 5, 15, 20, 8]",
      ar: "[3, 10, 5, 15, 20, 8]"
    },
    distractors: [
      {
        en: "[3, 5, 8, 10, 15, 20] sorting all remaining array elements ascending",
        ar: "[3, 5, 8, 10, 15, 20] بترتيب كافة عناصر المصفوفة تصاعديا"
      },
      {
        en: "[3, 5, 10, 15, 20, 8] replacing index one before moving original minimum",
        ar: "[3, 5, 10, 15, 20, 8] باستبدال الفهرس واحد قبل تحريك الجذر القديم"
      },
      {
        en: "[5, 3, 8, 15, 20, 10] leaving the old root fixed during insertion checks",
        ar: "[5, 3, 8, 15, 20, 10] مع إبقاء الجذر القديم ثابتا أثناء الفحص"
      }
    ],
    explanation: {
      en: "`3` appends at idx 5 (`parent = floor((5-1)/2) = 2` -> value `8`), swaps with `8` to idx 2, then checks parent idx 0 (`5`) and swaps with `5` to idx 0!",
      ar: "يدخل 3 بالفهرس 5 (أبوه 2 وقيمته 8) فيتبدل معه، ثم أبوه 0 (وقيمته 5) فيصعد للقمة."
    }
  },

  // 57. sess-os-intro-purpose (need 3)
  {
    id: "V2-DT3-004",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Dual-Mode Execution Protection",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why do CPUs implement a hardware Mode Bit distinguishing User Mode (Ring 3) from Kernel Mode (Ring 0)?",
      ar: "لماذا توفر المعالجات بتّ وضع مادي (Mode Bit) يفصل وضع المستخدم (Ring 3) عن وضع النواة (Ring 0)؟"
    },
    correct: {
      en: "To block user apps from directly hitting raw disk I/O or page tables",
      ar: "لمنع برامج المستخدم من تنفيذ تعليمات القرص وجداول الصفحات الحرجة مباشرة"
    },
    distractors: [
      {
        en: "To speed up floating-point loops by halving clock latency inside User Mode",
        ar: "لتسريع العمليات العشرية بتنصيف زمن دورة الساعة في وضع المستخدم"
      },
      {
        en: "So compilers switch programming languages between C and Python at runtime",
        ar: "لتمكين المترجمات من التبديل بين لغات C وPython وقت التشغيل"
      },
      {
        en: "To guarantee multi-threaded processes share identical global variable scopes",
        ar: "لضمان اشتراك جميع العمليات المتعددة في نفس نطاق المتغيرات العامة"
      }
    ],
    explanation: {
      en: "Privileged instructions (interrupts, MMU base registers, raw device ports) trap immediately to OS error handlers if attempted in User Mode.",
      ar: "التعليمات المميزة ممنوعة في وضع المستخدم وتُطلق استثناء حماية إذا حاولها تطبيق عادي."
    }
  },
  {
    id: "V2-DT3-005",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "System Call Trap Flow",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does an ordinary program safely trigger `read()` or `open()` without having Ring 0 privileges itself?",
      ar: "كيف ينفذ تطبيق عادي استدعاءات مثل `read()` أو `open()` بأمان دون امتلاك صلاحيات Ring 0؟"
    },
    correct: {
      en: "Executes a Trap / Syscall instruction transferring control to a vetted kernel handler",
      ar: "ينفذ تعليمة مقاطعة نظام (Trap / Syscall) تنقل التحكم لمعالج النواة الموثوق"
    },
    distractors: [
      {
        en: "Flips the CPU hardware Mode Bit temporarily inside C standard library headers",
        ar: "يقلب بتّ الوضع في المعالج مؤقتا مباشرة من ترويسات مكتبة C القياسية"
      },
      {
        en: "Writes device commands directly into L1 data caches bypassing virtual memory",
        ar: "يكتب أوامر الأجهزة مباشرة إلى مخبأ L1 متجاوزا الذاكرة الافتراضية"
      },
      {
        en: "Pauses timer hardware globally until NVMe sectors finish DMA disk reads",
        ar: "يوقف مؤقت العتاد عالميا حتى تكتمل قراءة القرص مباشرة للذاكرة"
      }
    ],
    explanation: {
      en: "A `syscall` / software interrupt elevates privilege solely while entering predetermined kernel jump-table entry points (`sys_read`), returning to User Mode afterward.",
      ar: "تعليمة syscall تقفز لنقطة دخول آمنة محددة في النواة تتحقق من الصلاحيات ثم تعود لوضع المستخدم."
    }
  },
  {
    id: "V2-DT3-006",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Polling vs Interrupt-Driven I/O",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why does an Operating System prefer hardware Interrupts over CPU Polling (`busy-wait`) when waiting on slow SSD/Network packets?",
      ar: "لماذا تفضل أنظمة التشغيل المقاطعات المادية (Interrupts) على الاستطلاع المتكرر (Polling) مع أجهزة التخزين والشبكة البطيئة؟"
    },
    correct: {
      en: "CPU executes other runnable apps instead of burning cycles spinning on status bits",
      ar: "يستغل المعالج الوقت في تشغيل برامج أخرى بدل الدوران الفارغ لفحص الحالة"
    },
    distractors: [
      {
        en: "Interrupt hardware compresses network payloads automatically before writing RAM",
        ar: "تضغط وحدة المقاطعات حزم الشبكة تلقائيا قبل كتابتها في الذاكرة"
      },
      {
        en: "Busy-waiting forbids DMA controllers from transferring sectors cleanly",
        ar: "يمنع الانتظار النشط وحدات DMA من نقل قطاعات البيانات بنظافة"
      },
      {
        en: "Polling forces single-core chips to disable virtual address translation caches",
        ar: "يجبر الاستطلاع المعالجات أحادية النواة على تعطيل مخابئ ترجمة العناوين"
      }
    ],
    explanation: {
      en: "Wait times for disk/NIC (microseconds to milliseconds) equal millions of CPU cycles; interrupts sleep idle waiters and notify the kernel only on completion.",
      ar: "أجهزة الإدخال أبطأ بآلاف المرات؛ المقاطعة تتيح للمعالج إنجاز عمل مفيد حتى يجهز الجهاز."
    }
  },

  // 58. sess-os-intro-kernel-designs (need 3)
  {
    id: "V2-DT3-007",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "User-Space Fault Isolation",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Inside a pure Microkernel (`seL4` / `MINIX 3`), what happens if the Audio Driver process dereferences a `NULL` pointer and crashes?",
      ar: "في نواة مجهرية خالصة (`seL4` أو `MINIX 3`)، ماذا يحدث إذا أخطأ تعريف الصوت وقام بفك مرجع لمؤشر فارغ `NULL`؟"
    },
    correct: {
      en: "Only that user-space driver exits and restarts without crashing the kernel",
      ar: "تسقط عملية التعريف المعزولة في وضع المستخدم وتُعاد دون سقوط النواة"
    },
    distractors: [
      {
        en: "The entire operating system suffers an immediate Blue Screen Kernel Panic",
        ar: "ينهار نظام التشغيل بأكمله فورا بشاشة زرقاء وتوقف شامل للنواة"
      },
      {
        en: "Microkernels silently repair invalid pointers inside Ring 0 function calls",
        ar: "تصلح النوى المجهرية المؤشرات الفاسدة صمتا داخل دوال Ring 0"
      },
      {
        en: "All user-space GUI applications merge into one shared Ring 0 address space",
        ar: "تندمج جميع تطبيقات الواجهة في فضاء عناوين مشترك داخل Ring 0"
      }
    ],
    explanation: {
      en: "Running device drivers and filesystems in isolated unprivileged Ring 3 servers prevents a single driver bug from corrupting kernel memory.",
      ar: "عزل التعريفات كعمليات مستقلة يعني أن تعطل أحدها لا يدمر باقي النظام."
    }
  },
  {
    id: "V2-DT3-008",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Why Loadable Modules Run Ring 0",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Does adding Loadable Kernel Modules (`.ko`) make Linux a Microkernel? Why or why not?",
      ar: "هل وجود الوحدات القابلة للتحميل (`.ko`) في Linux يجعله نواة مجهرية Microkernel؟ ولماذا؟"
    },
    correct: {
      en: "No, loaded .ko modules still link and execute in privileged Ring 0",
      ar: "لا، لأن الوحدات المحملة تظل تعمل داخل فضاء النواة المميز Ring 0"
    },
    distractors: [
      {
        en: "Yes, every dynamic kernel module runs inside isolated user-space processes",
        ar: "نعم، كل وحدة نواة ديناميكية تعمل داخل عملية معزولة بوضع المستخدم"
      },
      {
        en: "Yes, communicating with modules exclusively uses cross-process IPC pipes",
        ar: "نعم، التخاطب مع الوحدات يعتمد حصرا على أنابيب IPC بين العمليات"
      },
      {
        en: "No, because .ko files compile statically into BIOS ROM firmware at startup",
        ar: "لا، لأن ملفات .ko تُترجم ثابتا داخل ذاكرة BIOS عند الإقلاع"
      }
    ],
    explanation: {
      en: "Modules grant runtime modularity and smaller disk kernels, yet they live inside the single monolithic Ring 0 address space (a bug in one still panics Linux).",
      ar: "رغم مرونة تحميلها لاحقا، تعمل تلك الوحدات داخل Ring 0 مباشرة، لذا فهي معمارية متكاملة مرنة لا مجهرية."
    }
  },
  {
    id: "V2-DT3-009",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "L4 / Exo / Microkernel IPC Cost",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "What exact extra step slows down serving an HTTP socket read inside a pure Microkernel compared to Monolithic Linux?",
      ar: "ما الكلفة الإضافية التي تبطئ قراءة مقبس HTTP في النواة المجهرية الخالصة مقارنة بنواة Linux المتكاملة؟"
    },
    correct: {
      en: "Repeated IPC message passes and Ring-0/Ring-3 context switches across servers",
      ar: "تعدد رسائل IPC وتبديلات السياق بين التطبيق وخوادم الشبكة والنظام"
    },
    distractors: [
      {
        en: "Microkernels encrypt every local memory bus wire using symmetric AES ciphers",
        ar: "تشفر النوى المجهرية كل خطوط ناقل الذاكرة المحلي بخوارزميات AES"
      },
      {
        en: "User-space device servers lack access to virtual memory allocation offsets",
        ar: "تفتقر خوادم الأجهزة في وضع المستخدم للوصول إلى إزاحات الذاكرة"
      },
      {
        en: "Network interface cards forbid Ethernet frames larger than 64 bytes under Ring 3",
        ar: "تمنع بطاقات الشبكة الإطارات الأكبر من 64 بايت تحت وضع المستخدم"
      }
    ],
    explanation: {
      en: "App -> Microkernel IPC -> Net Server -> Microkernel IPC -> Driver Server replaces fast in-kernel direct function calls.",
      ar: "تمرير الرسائل ذهابا وإيابا بين عمليات منفصلة يستبدل استدعاء الدوال المباشر داخل النواة."
    }
  },

  // 59. sess-os-sync-critical-section (need 2)
  {
    id: "V2-DT3-010",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Process Synchronization",
    subtopic: "Strict Alternation Progress Failure",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Two threads use strict `while (turn != me) {}` lock: T0 enters, exits, and goes idle for 1 hour (`turn = 1`). Now T0 urgently wants back in while T1 isn't interested! Which Critical Section rule breaks?",
      ar: "خيطان يستعملان التناوب الصارم `while (turn != me) {}`: أنهى T0 وأسند الدور لـ T1 ثم نام T1 لساعة، ويريد T0 الدخول مجددا الآن! أي شرط ينكسر؟"
    },
    correct: {
      en: "Progress, because uninterested thread T1 blocks waiting thread T0",
      ar: "شرط التقدم (Progress) لأن T1 غير المهتم يعطل T0 الراغب في الدخول"
    },
    distractors: [
      {
        en: "Mutual Exclusion, because both threads enter the critical section concurrently",
        ar: "الاستبعاد المتبادل، لأن كلا الخيطين سيدخلان المنطقة الحرجة معا"
      },
      {
        en: "Memory Coherence, because registers flush integer turns across L2 cache",
        ar: "تماسك الذاكرة، لأن السجلات تفرغ قيم التناوب عبر مخبأ L2"
      },
      {
        en: "Wait-Free Starvation Freedom fails only when three or more cores run loops",
        ar: "تفشل حرية المجاعة فقط عند تشغيل ثلاث أنوية متوازية أو أكثر"
      }
    ],
    explanation: {
      en: "Mutual Exclusion holds (`turn` is 0 or 1), yet Progress requires that a thread OUTSIDE its critical/remainder decision never prevents an interested thread from entering.",
      ar: "شرط التقدم ينص على أن الخيط غير الراغب في الدخول لا يجوز أن يعطل الآخر."
    }
  },
  {
    id: "V2-DT3-011",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Concurrency",
    subtopic: "Non-Atomic Increment Interleaving",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Thread A and B each run `x = x + 1` ONCE on shared `x = 10` without locking (3 machine steps: Load, Add, Store). What SMALLEST value can `x` hold afterward?",
      ar: "ينفذ الخيطان A وB التعليمة `x = x + 1` مرة واحدة لكل منهما دون قفل على `x = 10`. ما أصغر قيمة نهائية ممكنة لـ `x`؟"
    },
    correct: {
      en: "11 (both read 10, compute 11, and overwrite each other)",
      ar: "11 (يقرأ كلاهما 10 ويكتبان 11 فوق بعضهما)"
    },
    distractors: [
      {
        en: "10 (CPU hardware discards conflicting store operations cleanly on race conditions)",
        ar: "10 (يتجاهل عتاد المعالج عمليات الكتابة المتصادمة في حالات السباق)"
      },
      {
        en: "12 (sequential pipeline forwarding enforces atomic increments automatically)",
        ar: "12 (التمرير التلقائي يضمن ذرية الزيادة في خط الأنابيب دائما)"
      },
      {
        en: "9 (race writes subtract uncommitted differences inside ALU registers)",
        ar: "9 (تطرح الكتابات المتسابقة الفروقات غير المثبتة في السجلات)"
      }
    ],
    explanation: {
      en: "A loads 10, B loads 10 -> A adds -> A stores 11 -> B adds -> B stores 11 (losing one increment!). Even for N = 2 runs, minimum possible on multi-step increments can be surprising in longer loops.",
      ar: "إذا قرأ الاثنان القيمة 10 قبل أن يكتب أحدهما فسينتج عنهما 11 فقط فتضيع زيادة!"
    }
  },

  // 60. sess-os-dl-detection-recovery (need 3)
  {
    id: "V2-DT3-012",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Detection",
    subtopic: "Multiple-Instance Cycle False Positive",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a Resource Allocation Graph where resource `R` has MULTIPLE identical instances (e.g., 2 printers), does a cycle ALWAYS prove deadlock?",
      ar: "في رسم تخصيص الموارد حيث يضم المورد `R` عدة نسخ متطابقة (كطابعتين)، هل وجود دورة يثبت الاختناق حتما؟"
    },
    correct: {
      en: "No, a non-cycle holder can release an instance breaking the wait",
      ar: "لا، فقد ينتهي حامل نسخة خارج الدورة ويحررها فيفك الانتظار"
    },
    distractors: [
      {
        en: "Yes, any directed graph cycle guarantees permanent process freeze always",
        ar: "نعم، أي دورة موجهة في الرسم تضمن تجمد العمليات للأبد دوما"
      },
      {
        en: "Only when Wait-For edges omit resource vertices across multi-core locks",
        ar: "فقط حين تحذف حواف الانتظار عقد الموارد عبر أقفال الأنوية المتعددة"
      },
      {
        en: "No, because multi-instance deadlocks stay strictly impossible regardless of demand",
        ar: "لا، لأن الاختناق في تعدد النسخ مستحيل نظريا مهما كان حجم الطلب"
      }
    ],
    explanation: {
      en: "Cycle is Necessary AND Sufficient ONLY for single-instance resources; for multi-instance resources, a cycle is necessary yet NOT sufficient unless Banker-like reduction fails.",
      ar: "الدورة شرط كافٍ فقط عند وجود نسخة وحيدة من كل مورد؛ مع تعدد النسخ قد ينهي طرف خارجي عمله ويفك العقدة."
    }
  },
  {
    id: "V2-DT3-013",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Lock Ordering Prevention vs Victim",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "How does PostgreSQL/MySQL detect and resolve transaction deadlocks (`TX1 locks row A awaits B`, `TX2 locks row B awaits A`) at runtime?",
      ar: "كيف تكتشف قواعد مثل PostgreSQL اختناق المعاملات (`TX1 ينتظر B` و`TX2 ينتظر A`) وتعالجه وقت التشغيل؟"
    },
    correct: {
      en: "Builds a Wait-For graph after timeout and rolls back one victim transaction",
      ar: "تنشئ رسم انتظار بعد مهلة قصيرة وتلغي إحدى المعاملتين كضحية لتمر الأخرى"
    },
    distractors: [
      {
        en: "Freezes both client TCP connections forever relying strictly on manual DBA kills",
        ar: "تجمد اتصالات العملاء للأبد معتمدة على تدخل مدير القاعدة يدويا"
      },
      {
        en: "Silently drops row locks on both transactions letting dirty uncommitted reads pass",
        ar: "تسقط أقفال الصفوف صمتا وتسمح بقراءة البيانات غير المثبتة"
      },
      {
        en: "Pauses all new database queries globally while rebooting OS disk caches",
        ar: "توقف كل الاستعلامات الجديدة وتعيد تشغيل مخبأ القرص في النظام"
      }
    ],
    explanation: {
      en: "DBMS engines run deadlock detection over Wait-For cycles (after `deadlock_timeout`), aborting the cheapest victim cleanly with an application-retryable error.",
      ar: "تنفذ قاعدة البيانات كاشف دورات الانتظار وتتراجع عن المعاملة الأرخص (Victim) مع إعادة رمز خطأ للتطبيق."
    }
  },
  {
    id: "V2-DT3-014",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Repeated Victim Starvation",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "When aborting deadlocked processes by 'youngest / least work done', how do systems prevent the SAME transaction from being aborted 50 times in a row?",
      ar: "عند اختيار 'الأحدث أو الأقل عملا' كضحية لفك الاختناق، كيف يمنع النظام إلغاء المعاملة نفسها 50 مرة متتالية؟"
    },
    correct: {
      en: "Factor prior rollback count into victim scoring so older retries survive",
      ar: "إدراج عدد مرات الإلغاء السابقة في تقييم الضحية لحماية المعاد محاولتها"
    },
    distractors: [
      {
        en: "Grant infinite CPU priority boosts permanently after every database crash",
        ar: "منح أولوية معالج لانهائية دائمة بعد كل انهيار في قاعدة البيانات"
      },
      {
        en: "Commit half-finished partial SQL queries even when deadlock aborts trigger",
        ar: "تثبيت الاستعلامات نصف المكتملة رغم إطلاق أوامر الإلغاء"
      },
      {
        en: "Disable all four Coffman conditions automatically inside TCP retry clients",
        ar: "تعطيل شروط كوفمان الأربعة تلقائيا داخل عملاء إعادة المحاولة"
      }
    ],
    explanation: {
      en: "Wait-Die / rollback-count weighting ensures a repeatedly restarted transaction eventually accumulates highest seniority and finishes.",
      ar: "احتساب عدد الإجهاضات أو طابع الزمن الأصلي يمنع مجاعة الضحية المتكررة."
    }
  },

  // 61. sess-os-mm-address-binding (need 3)
  {
    id: "V2-DT3-015",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Static vs Dynamic Linking",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What security AND disk maintenance benefit do dynamically linked `.dll` / `.so` system libraries hold over Static Linking?",
      ar: "ما الميزة الأمنية والصيانية للمكتبات الديناميكية `.dll`/`.so` مقارنة بالربط الثابت (Static Linking)؟"
    },
    correct: {
      en: "Patching OpenSSL once updates every app using the shared library without recompiling",
      ar: "ترقيع ثغرة في OpenSSL يحدّث كل البرامج المعتمدة عليها دون إعادة ترجمتها"
    },
    distractors: [
      {
        en: "Static binaries avoid sharing memory pages eliminating RAM address translation checks",
        ar: "تتجنب الملفات الساكنة مشاركة الصفحات فتزيل فحوصات ترجمة العناوين"
      },
      {
        en: "Dynamic libraries compile directly inside user app stack frames skipping kernel loaders",
        ar: "تُترجم المكتبات الديناميكية داخل إطارات المكدس متجاوزة محمل النواة"
      },
      {
        en: "Dynamically linked executables need zero external runtime libraries on clean servers",
        ar: "لا تحتاج الملفات المربوطة ديناميكيا لأي مكتبات خارجية على الخوادم النظيفة"
      }
    ],
    explanation: {
      en: "Shared libraries map ONE read-only Text segment across 50 processes (saving RAM) and deliver OS security updates independently of app rebuilds.",
      ar: "توفر الذاكرة بمشاركة نسخة واحدة في الرام وتسهل تحديثات الأمان مركزيا."
    }
  },
  {
    id: "V2-DT3-016",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Boundary Limit Check Edge",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Process has Relocation Register = `10000` and Limit Register = `2000`. What happens when accessing exact logical address `2000`?",
      ar: "لعملية سجل إزاحتها (Base) `10000` وسجل حدها (Limit) `2000`. ماذا يحدث عند محاولة الوصول للعنوان المنطقي `2000` بالضبط؟"
    },
    correct: {
      en: "Hardware MMU traps with addressing error since valid offsets span [0..1999]",
      ar: "توقف وحدة MMU التنفيذ بخطأ حماية لأن النطاق الصالح [0..1999] (< Limit)"
    },
    distractors: [
      {
        en: "Translates cleanly to physical address 12000 as the final inclusive byte",
        ar: "يُترجم بنظافة للعنوان الفيزيائي 12000 باعتباره البايت الأخير المسموح"
      },
      {
        en: "Wraps silently back around to physical byte 10000 via modular offset indexing",
        ar: "يلتف صمتا عائدا للعنوان الفيزيائي 10000 عبر حساب باقي القسمة"
      },
      {
        en: "Allocates one extra heap page extending Limit automatically up to 4096",
        ar: "يخصص صفحة إضافية تمدد الحد تلقائيا نحو 4096 بايتا"
      }
    ],
    explanation: {
      en: "A size-2000 block starts at offset 0 and ends at `Limit - 1 = 1999`, so hardware checks strict inequality `0 <= L < Limit`.",
      ar: "مقاس 2000 بايت يغطي من 0 إلى 1999؛ العنوان 2000 يساوي Limit لذا يقع خارج الحد."
    }
  },
  {
    id: "V2-DT3-017",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Relocation vs Load-Time Limit",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "If a kernel swaps a suspended process out to disk and reloads it later at a DIFFERENT physical RAM region, which binding mode handles that seamlessly?",
      ar: "إذا أخرجت النواة عملية نائمة للقرص ثم أعادتها لاحقا إلى موقع فيزيائي مختلف في الرام، أي نمط ربط يدعم ذلك؟"
    },
    correct: {
      en: "Execution-time Address Binding via MMU",
      ar: "الربط وقت التنفيذ (Execution-Time) عبر وحدة MMU"
    },
    distractors: [
      {
        en: "Compile-time absolute binary offsets fixed ahead of process launch",
        ar: "العناوين الثابتة وقت الترجمة المحددة سلفا قبل تشغيل العملية"
      },
      {
        en: "Load-time static relocation baked permanently into RAM instructions once",
        ar: "إعادة التوطين الساكنة وقت التحميل المحفورة مرة واحدة في التعليمات"
      },
      {
        en: "Preprocessor macro substitutions patching memory addresses before linking",
        ar: "استبدالات الماكرو المسبقة قبل خطوة الربط البرمجي"
      }
    ],
    explanation: {
      en: "Because instructions continue issuing unchanged logical addresses, simply updating Base/Page-Table on resume lets the OS move processes freely in RAM.",
      ar: "تحتفظ العملية بعناوينها المنطقية وتكتفي النواة بتحديث مسجل الأساس أو جدول الصفحات."
    }
  },

  // 62. sess-os-mm-contiguous-fit (need 3)
  {
    id: "V2-DT3-018",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Best Fit vs First Fit Trace",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Free memory holes exist in order: `[150 KB, 500 KB, 240 KB, 300 KB]`. Which holes do FIRST Fit vs BEST Fit pick for a `220 KB` request?",
      ar: "فجوات حرة بالترتيب `[150 KB, 500 KB, 240 KB, 300 KB]`. أي فجوة يختارها First Fit وأيها Best Fit لطلب `220 KB`؟"
    },
    correct: {
      en: "First Fit picks 500 KB while Best Fit picks 240 KB",
      ar: "First Fit يختار 500 KB بينما Best Fit يختار 240 KB"
    },
    distractors: [
      {
        en: "First Fit picks 240 KB while Best Fit picks 500 KB overall",
        ar: "First Fit يختار 240 KB بينما Best Fit يختار 500 KB إجمالا"
      },
      {
        en: "Both algorithms pick 300 KB after scanning all contiguous lists cleanly",
        ar: "كلاهما يختار 300 KB بعد مسح قائمة الفجوات المتجاورة بالكامل"
      },
      {
        en: "First Fit picks 150 KB while Best Fit merges 150 KB and 300 KB",
        ar: "First Fit يختار 150 KB وBest Fit يدمج 150 KB مع 300 KB"
      }
    ],
    explanation: {
      en: "First Fit stops at the first hole >= 220 (500 KB); Best Fit checks every hole finding the tightest fit (240 KB, leaving a tiny 20 KB sliver).",
      ar: "أول ملائم يتوقف عند أول فجوة كافية (500)، وأفضل ملائم يبحث عن الأصغر الكافية (240)."
    }
  },
  {
    id: "V2-DT3-019",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Best Fit Microscopic Slivers",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Counter-intuitively, why does Best Fit often perform WORSE in practice than First Fit for contiguous memory allocation?",
      ar: "على عكس الاسم، لماذا يكون أداء Best Fit أسوأ عمليا في كثير من الأحيان من First Fit في التخصيص المتجاور؟"
    },
    correct: {
      en: "Scans the whole list and creates tiny unusable leftover fragments",
      ar: "يمسح القائمة كاملة ويخلّف فتاتات مجهرية عديمة الفائدة"
    },
    distractors: [
      {
        en: "Reserves fixed 4 KB hardware alignment slack forcing internal waste every page",
        ar: "يفرض محاذاة صفحات ثابتة 4 KB مسببا هدرا داخليا بكل كتلة"
      },
      {
        en: "Best Fit prevents OS kernels from coalescing two adjacent freed blocks cleanly",
        ar: "يمنع النواة من دمج كتلتين متجاورتين محررتين بفعالية"
      },
      {
        en: "Best Fit forbids processes from swapping out while CPU stays idle",
        ar: "يمنع العمليات من الانتقال للتخزين المساعد وقت خمول المعالج"
      }
    ],
    explanation: {
      en: "Unless free blocks are kept in sorted trees, Best Fit scans O(N) holes AND tight leftovers like 8 KB almost always remain unallocatable garbage.",
      ar: "اختيار أقرب حجم يترك بقايا ضئيلة جدا لا تكفي لأي عملية مستقبلية فيكثر التجزؤ الخارجي."
    }
  },
  {
    id: "V2-DT3-020",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Hole Coalescing on Free",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When a middle allocated block `[B]` frees up between two ALREADY free blocks `[A]` and `[C]`, what must the allocator do to stop permanent splitting?",
      ar: "عند تحرير الكتلة `[B]` الواقعة بين كتلتين حرتين `[A]` و`[C]`، ما الإجراء الضروري لمنع بقاء الذاكرة ممزقة؟"
    },
    correct: {
      en: "Coalesce [A], [B], and [C] immediately into one larger contiguous free hole",
      ar: "دمج الكتل الثلاث [A] و[B] و[C] فورا في فجوة واحدة متصلة أكبر"
    },
    distractors: [
      {
        en: "Mark block B with an immutable tombstone blocking nearby future allocations",
        ar: "وسم الكتلة B بشاهد دائم يمنع أي تخصيص مجاور مستقبلا"
      },
      {
        en: "Trigger global Compaction sliding all active processes down to index zero",
        ar: "إطلاق ضغط الذاكرة الشامل بإزاحة كل العمليات الحية نحو العنوان صفر"
      },
      {
        en: "Split block B statically across two fixed virtual 4 KB swap buffers",
        ar: "تقسيم الكتلة B ثابتا على مخزنين افتراضيين بحجم 4 KB"
      }
    ],
    explanation: {
      en: "Free-list coalescing (using boundary tags or address-ordered lists) merges adjacent free regions immediately in O(1) or fast pass.",
      ar: "الدمج الفوري للفجوات المتجاورة عند التحرير يعيد تجميع الكتل الكبيرة تلقائيا."
    }
  },

  // 63. sess-os-mm-segmentation (need 2)
  {
    id: "V2-DT3-021",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Per-Segment R/W/X Isolation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Unlike arbitrary fixed-byte pages, why did logical Segmentation align naturally with modular program protection and sharing?",
      ar: "بخلاف الصفحات ذات الحجم الثابت، لماذا تناغم التقسيم المنطقي Segmentation طبيعيا مع الحماية ومشاركة الشيفرة؟"
    },
    correct: {
      en: "Each logical unit (Code, Data, Stack) gets dedicated R/W/X bits and sharing",
      ar: "كل وحدة منطقية (شيفرة، بيانات، مكدس) تنال صلاحيات R/W/X وحماية مستقلة"
    },
    distractors: [
      {
        en: "Segmentation eliminates all external fragmentation holes across physical DRAM permanently",
        ar: "يزيل التقسيم التجزؤ الخارجي تماما من الذاكرة الفيزيائية للأبد"
      },
      {
        en: "Segments skip address translation checks during privileged User-Mode subroutine calls",
        ar: "تتخطى القطاعات فحوص ترجمة العناوين أثناء استدعاءات وضع المستخدم"
      },
      {
        en: "Hardware stacks never overflow when isolated inside segment index zero",
        ar: "لا يطفح المكدس أبدا متى عُزل داخل القطاع ذي الفهرس صفر"
      }
    ],
    explanation: {
      en: "A compiler never mixes half of Code and half of mutable Stack in one logical segment, so setting Code Read+Execute/Shared is cleaner conceptually (modern x86-64 pairs flat paging with per-page NX flags!).",
      ar: "فصل الكود عن المكدس كوحدات منطقية يسهل مشاركة الكود وحماية الذاكرة القابلة للتنفيذ."
    }
  },
  {
    id: "V2-DT3-022",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Paged Segmentation Hybrid",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In classic hybrid Paged Segmentation (e.g., 32-bit IA-32), how does splitting each variable-length Segment into fixed 4 KB Pages cure Segmentation's flaw?",
      ar: "في التقسيم المصفّح الهجين (Paged Segmentation)، كيف يعالج تقسيم كل قطاع إلى صفحات ثابتة 4 KB عيب Segmentation؟"
    },
    correct: {
      en: "Removes external fragmentation so large segments scatter cleanly across RAM frames",
      ar: "يقضي على التجزؤ الخارجي فيتوزع القطاع الكبير على إطارات غير متلاصقة"
    },
    distractors: [
      {
        en: "Allows processes to bypass MMU page tables completely for array access",
        ar: "يسمح للعمليات بتجاوز جداول صفحات MMU تماما عند قراءة المصفوفات"
      },
      {
        en: "Shrinks per-page allocation slack down to zero bytes on every file tail",
        ar: "يخفض هدر المساحة الداخلية في آخر صفحة إلى صفر بايت دوما"
      },
      {
        en: "Combines Code and writable Stack back into single executable physical slots",
        ar: "يدمج الشيفرة والمكدس القابل للكتابة في خانات تنفيذية متصلة واحدة"
      }
    ],
    explanation: {
      en: "Logical views stay segmented while physical allocation occurs in uniform 4 KB page frames (zero external fragmentation or compaction needed).",
      ar: "التصفيح يتولى التوزيع الفيزيائي في إطارات متساوية فيمنع التجزؤ الخارجي مع بقاء التقسيم المنطقي."
    }
  },

  // 64. sess-os-fs-allocation-inodes (need 2)
  {
    id: "V2-DT3-023",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "Disk Allocation",
    subtopic: "Hard Link vs Symlink Deletion",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In Linux, `fileA.txt` has 1 Hard Link (`ln fileA.txt fileB.txt`) AND 1 Symbolic Link (`ln -s fileA.txt fileC.txt`). After `rm fileA.txt`, what opens cleanly vs fails?",
      ar: "في Linux، للملف `fileA.txt` رابط صلب `fileB.txt` ورابط رمزي `fileC.txt`. بعد حذف `rm fileA.txt`، أيهما يفتح البيانات وأيهما يفشل؟"
    },
    correct: {
      en: "Hard link fileB keeps the data alive; symlink fileC dangles broken",
      ar: "يبقى الرابط الصلب fileB سليما بالبيانات بينما ينكسر الرابط الرمزي fileC"
    },
    distractors: [
      {
        en: "Both fileB and fileC fail immediately because inode bytes erase on first unlink",
        ar: "يفشل كل من fileB وfileC فورا لأن بيانات الـ inode تمحى بأول حذف"
      },
      {
        en: "Symlink fileC redirects transparently to fileB maintaining identical original content",
        ar: "يتحول الرابط الرمزي fileC تلقائيا إلى fileB محتفظا بالمحتوى الأصلي"
      },
      {
        en: "Both links keep working safely because OS directories embed full file bytes",
        ar: "يبقى كلا الرابطين سليمين لأن الأدلة تخزن محتوى الملفات كاملا"
      }
    ],
    explanation: {
      en: "Hard links point directly to the Inode (which stays allocated until `link_count == 0`); symlinks store a string pathname that breaks if the target path vanishes.",
      ar: "الرابط الصلب يشارك نفس رقم الـ Inode فلا يُحذف المحتوى حتى يبلغ عداد الروابط صفرا؛ الرمزي يخزن مسارا نصيا فقط."
    }
  },
  {
    id: "V2-DT3-024",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "File Systems",
    subtopic: "FAT Random Seek Benefit vs Size",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does keeping File Allocation Table (`FAT`) pointers in a RAM-cached array beat pure Linked Disk Allocation on random `lseek()`, and what limits FAT on giant 10 TB drives?",
      ar: "كيف يتفوق جدول `FAT` على التخصيص المترابط الخالص في القفز العشوائي `lseek()`، وما الذي يقيّده في الأقراص الضخمة 10 TB؟"
    },
    correct: {
      en: "Pointer hops run fast in RAM cache, yet whole-disk FAT table consumes huge RAM",
      ar: "تتبع المؤشرات سريع في الذاكرة لكن جدول القرص الضخم يبتلع راما هائلا"
    },
    distractors: [
      {
        en: "FAT forbids splitting large files into scattered physical blocks across disk partitions",
        ar: "يمنع FAT تجزئة الملفات الكبيرة إلى كتل متفرقة عبر أقسام القرص"
      },
      {
        en: "Every FAT file wastes an entire 4 KB indirect metadata inode block even at 1 byte",
        ar: "يهدر كل ملف FAT كتلة inode غير مباشرة كاملة 4 KB حتى لحجم بايت واحد"
      },
      {
        en: "FAT cannot represent sequentially contiguous disk runs without hardware defragmenters",
        ar: "يعجز FAT عن قراءة المسارات المتجاورة دون برامج إلغاء التجزئة المادية"
      }
    ],
    explanation: {
      en: "Walking chain links in RAM avoids disk seeks, yet a 10 TB volume with 4 KB clusters needs 2.5 billion entries (~10 GB RAM just for the table!).",
      ar: "التنقل في الجدول سريع داخل الذاكرة، لكن القرص الملياري يتطلب جدولا ضخما بعشرات الجيجابايت."
    }
  },

  // 65. sess-os-fs-freespace-journaling (need 3)
  {
    id: "V2-DT3-025",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Ordered vs Writeback Journaling",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why does `ext4` default to `data=ordered` journaling instead of faster `data=writeback` or heavier `data=journal`?",
      ar: "لماذا يعتمد `ext4` افتراضيا وضع `data=ordered` بدل الأسرع `writeback` أو الأثقل `journal`؟"
    },
    correct: {
      en: "Flushes file data blocks before committing metadata journal stopping stale leaks",
      ar: "يكتب بيانات الملف أولا قبل تثبيت سجل البيانات الوصفية لمنع تسرب بيانات قديمة"
    },
    distractors: [
      {
        en: "Writes every user video byte twice into both disk journal and main blocks",
        ar: "يكتب كل بايت فيديو مرتين في السجل والموقع الدائم لضمان التطابق"
      },
      {
        en: "Skips writing inode metadata journals altogether reducing SSD wear cleanly",
        ar: "يتخطى كتابة سجل البيانات الوصفية تماما لتقليل تآكل أقراص SSD"
      },
      {
        en: "Forces synchronous disk spin-downs after every single 4-byte user printf call",
        ar: "يجبر القرص على مزامنة فورية بعد كل استدعاء كتابة صغير من أربعة بايتات"
      }
    ],
    explanation: {
      en: "Under `writeback`, metadata could point to uninitialized blocks holding another deleted user's secrets after a crash; `ordered` writes data first, then journals metadata once.",
      ar: "بكتابة البيانات قبل تثبيت الـ Metadata لا يشير الملف الجديد أبدا لكتل قديمة منسية عند انقطاع الكهرباء."
    }
  },
  {
    id: "V2-DT3-026",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Atomic Rename Configuration Pattern",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "To prevent a half-written corrupted `config.json` if power fails mid-save, what atomic POSIX file-saving pattern should applications use?",
      ar: "لتفادي تلف ملف `config.json` نصف المكتوب عند انقطاع التيار، ما النمط الصحيح للحفظ الذري في POSIX؟"
    },
    correct: {
      en: "Write `config.tmp`, call fsync(), then atomic rename() over target",
      ar: "الكتابة في `config.tmp` ثم `fsync()` ثم `rename()` ذرية لاستبدال الأصلي"
    },
    distractors: [
      {
        en: "Truncate config.json in place first then append fresh lines via fast buffered writes",
        ar: "مسح config.json في مكانه أولا ثم كتابة الأسطر الجديدة بالمخبأ السريع"
      },
      {
        en: "Open config.json with read-only permissions and wait ten seconds before closing",
        ar: "فتح config.json للقراءة فقط والانتظار عشر ثوان قبل إغلاق الملف"
      },
      {
        en: "Split JSON settings across twenty symbolic links refreshed iteratively in place",
        ar: "توزيع الإعدادات على عشرين رابطا رمزيا يتم تحديثها واحدا تلو الآخر"
      }
    ],
    explanation: {
      en: "`rename()` within the same filesystem atomically switches the directory entry pointer so readers see either old or complete new `config.json`.",
      ar: "عملية rename على نفس القرص ذرية تماما: يرى القارئ إما النسخة القديمة كاملة أو الجديدة كاملة."
    }
  },
  {
    id: "V2-DT3-027",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Fsck Slowness vs Journal Replay",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does booting an ext4 journaling server after a power outage take seconds instead of hours running full `fsck` on legacy ext2?",
      ar: "لماذا يستغرق تعافي خادم `ext4` ذي السجل الصحفي ثوانٍ بعد انقطاع الكهرباء بدل ساعات فحص `fsck` الكامل في `ext2`؟"
    },
    correct: {
      en: "Replays only recent unfinished journal records instead of scanning whole disks",
      ar: "يعيد تنفيذ معاملات السجل الأخيرة فقط بدل مسح ملايين الكتل على القرص"
    },
    distractors: [
      {
        en: "Journaling automatically discards recently saved directories restoring yesterday's backup",
        ar: "يحذف السجل الأدلة المحدثة تلقائيا مستعيدا نسخة احتياطية من الأمس"
      },
      {
        en: "Unjournaling legacy drives compress bitmaps inside CPU BIOS flash storage",
        ar: "الأقراص القديمة تضغط خرائط البتات داخل ذاكرة BIOS المعالجية"
      },
      {
        en: "Power failures bypass kernel storage buffers keeping files untouched continuously",
        ar: "انقطاع الكهرباء يتخطى مخبأ النواة فيبقي الملفات سليمة دوما"
      }
    ],
    explanation: {
      en: "Journal replay inspects O(recent writes) active log entries (a few MBs) cleanly rather than crawling every inode and bitmap block across multi-TB volumes.",
      ar: "يعالج السجل آخر بضعة ميجابايتات قيد التنفيذ فقط بدلا من تفتيش القرص كله."
    }
  },

  // 66. sess-net-framing-crc-mac (need 3)
  {
    id: "V2-DT3-028",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "MAC Spoof & OUI Scope",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When your laptop sends an HTTPS request to a distant web server across 12 routers, how far does your laptop's source MAC address travel?",
      ar: "عندما يرسل حاسوبك طلب HTTPS لخادم بعيد عبر 12 موجها، إلى أي مدى يصل عنوان MAC المصدري لحاسوبك؟"
    },
    correct: {
      en: "Strictly one hop to your default router gateway, stripped/reframed every hop",
      ar: "قفزة واحدة فقط نحو موجه بوابتك المحلية ثم يُعاد تغليف الإطار بكل قفزة"
    },
    distractors: [
      {
        en: "Remains embedded end-to-end all the way into the remote server's TLS socket",
        ar: "يظل مرافقا للحزمة من البداية حتى مقبس الخادم البعيد عبر كل الموجهات"
      },
      {
        en: "Automatically overwrites destination IP headers inside public DNS resolvers",
        ar: "يكتب فوق ترويسة IP الوجهة تلقائيا داخل خوادم DNS العامة"
      },
      {
        en: "Changes globally to broadcast FF:FF:FF:FF:FF:FF upon entering ISP backbone routers",
        ar: "يتحول عالميا إلى عنوان البث FF:FF:FF:FF:FF:FF عند دخول موجهات المزود"
      }
    ],
    explanation: {
      en: "IP addresses stay end-to-end (modulo NAT), while L2 MAC addresses rewrite per local physical link hop (`Client -> Router1 -> Router2 -> Server`).",
      ar: "عناوين MAC محلية للوصلة الواحدة فقط، فيستبدلها كل موجه بعناوين الوصلة التالية."
    }
  },
  {
    id: "V2-DT3-029",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "Bit Stuffing vs Byte Stuffing",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In HDLC bit-oriented framing delimited by flag `01111110` (six consecutive `1`s), how does Bit Stuffing stop user payload bits from mimicking a false end flag?",
      ar: "في التأطير المعتمد على البتات (علامة البداية والنهاية `01111110` بستة وحايد متصلة)، كيف يمنع حشو البتات تزييف العلامة؟"
    },
    correct: {
      en: "Sender inserts a `0` bit after any five consecutive `1` bits in payload",
      ar: "يدرج المرسل بتّ `0` بعد كل خمسة وحايد `1` متتالية في الحمولة"
    },
    distractors: [
      {
        en: "Replaces every `0x7E` byte with two alternating ASCII hexadecimal escape bytes",
        ar: "يستبدل كل بايت `0x7E` ببايتين متعاقبين من رموز الهروب النصية"
      },
      {
        en: "Pads every frame payload statically out to 1500 bytes eliminating zero runs",
        ar: "يحشو كل إطار إلى 1500 بايت ثابتة مانعا تتابع الأصفار"
      },
      {
        en: "Encrypts physical copper signal voltages with XOR keys ahead of preamble bytes",
        ar: "يشفر الجهد الكهربائي على السلك عبر مفتاح XOR قبل بايتات المزامنة"
      }
    ],
    explanation: {
      en: "After 5 consecutive 1s inside data, sender stuffs a `0` (`11111` -> `111110`) and receiver destuffs it; hence 6 consecutive 1s ONLY appear in genuine delimiters!",
      ar: "حشو صفر بعد خمسة وحايد يمنع ظهور ستة وحايد في البيانات؛ والمستقبل يزيل الصفر المحشو تلقائيا."
    }
  },
  {
    id: "V2-DT3-030",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "CRC Drop Without L2 Ack",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In wired Ethernet, what happens after a switch detects a corrupted frame via CRC-32 mismatch?",
      ar: "في شبكات Ethernet السلكية، ماذا يفعل المبدل أو بطاقة الشبكة بعد كشف إطار تالف عبر فحص CRC-32؟"
    },
    correct: {
      en: "Silently drops the bad frame leaving retransmission to upper layers like TCP",
      ar: "يسقط الإطار التالف بصمت تاركا إعادة الإرسال للطبقات العليا مثل TCP"
    },
    distractors: [
      {
        en: "Uses forward error-correction polynomials to repair multi-bit bursts automatically",
        ar: "يصلح الأخطاء المتعددة تلقائيا في المكان عبر كثيرات حدود التصحيح"
      },
      {
        en: "Floods an ICMP Negative-Ack broadcast packet across every switch VLAN port",
        ar: "يبث حزمة ICMP رفض عكسي عبر جميع منافذ المبدل"
      },
      {
        en: "Forwards the corrupted bits anyway delegating checksum math to browser JavaScript",
        ar: "يمرر البتات الفاسدة رغم ذلك تاركا التحقق لكود المتصفح"
      }
    ],
    explanation: {
      en: "Ethernet prioritizes ultra-low switching latency via detection-and-drop (unlike noisy Wi-Fi 802.11 which runs L2 ACKs); TCP reliably retransmits drops.",
      ar: "إيثرنت يكتفي بالاكتشاف والإسقاط السريع ليحفظ البساطة، ويعوض TCP أو البروتوكولات الأعلى ما يُفقد."
    }
  },

  // 67. sess-net-ethernet-switching (need 3)
  {
    id: "V2-DT3-031",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Broadcast Storm & STP",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "How does Spanning Tree Protocol (`STP` / `RSTP`) prevent redundant looped switches from melting a LAN with Broadcast Storms?",
      ar: "كيف يمنع بروتوكول الشجرة الممتدة (`STP` / `RSTP`) عواصف البث عند ربط المبدلات في حلقة احتياطية؟"
    },
    correct: {
      en: "Elects a Root Bridge and blocks redundant loop ports logically unless links fail",
      ar: "ينتخب جسرا جذريا ويعطل المنافذ الحلقية المكررة منطقيا كاحتياط"
    },
    distractors: [
      {
        en: "Decrements an 8-bit Layer-2 TTL counter inside Ethernet MAC frames per hop",
        ar: "ينقص عداد TTL داخل إطارات MAC في كل قفزة بالشبكة المحلية"
      },
      {
        en: "Drops all ARP resolution requests globally once switch MAC tables exceed 100",
        ar: "يسقط جميع طلبات ARP بمجرد تجاوز جدول العناوين مئة مدخل"
      },
      {
        en: "Converts Layer-2 broadcast frames into point-to-point TCP connections automatically",
        ar: "يحوّل إطارات البث المحلية إلى اتصالات TCP موجهة تلقائيا"
      }
    ],
    explanation: {
      en: "Ethernet headers have NO TTL field! Without STP pruning loops into a loop-free spanning tree, one broadcast circulates endlessly at line rate.",
      ar: "إطار Ethernet يخلو من TTL، لذا يكسر STP الحلقة منطقيا ويعيد فتح المنفذ الاحتياطي تلقائيا عند انقطاع وصلة."
    }
  },
  {
    id: "V2-DT3-032",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "MAC Table Learning & Aging",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "A Switch already knows `<MAC_B -> Port 4>`. Now Port 1 receives a frame from `MAC_A` addressed to `MAC_B`. What does the Switch do?",
      ar: "يعلم المبدل أن `<MAC_B -> Port 4>`. وصل الآن للمنفذ 1 إطار من `MAC_A` موجه نحو `MAC_B`. ماذا يفعل المبدل؟"
    },
    correct: {
      en: "Learns <MAC_A -> Port 1> and forwards the frame ONLY out Port 4",
      ar: "يتعلم <MAC_A -> Port 1> ويمرر الإطار عبر المنفذ 4 وحده فقط"
    },
    distractors: [
      {
        en: "Floods the frame out all active ports except Port 1 so MAC_A replies cleanly",
        ar: "يبث الإطار في كل المنافذ عدا 1 لتأكيد استقبال الوجهة"
      },
      {
        en: "Drops the frame immediately until ARP broadcasts refresh Router Gateway MACs",
        ar: "يسقط الإطار فورا حتى تعيد طلبات ARP تحديث عناوين البوابة"
      },
      {
        en: "Forwards back out Port 1 so sender verifies link duplex stability locally",
        ar: "يرجع الإطار عبر المنفذ 1 للتحقق من سلامة الوصلة المزدوجة"
      }
    ],
    explanation: {
      en: "Switches always learn SOURCE MAC from arrival port first, then check DESTINATION MAC: known unicast goes directly to that port without flooding.",
      ar: "يتعلم المبدل دوما من عنوان المصدر، وبما أنه يعرف منفذ الوجهة سلفا فيرسله حصرا عبر المنفذ 4."
    }
  },
  {
    id: "V2-DT3-033",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Wi-Fi CSMA/CA vs Wired",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does Wi-Fi (802.11) require Collision AVOIDANCE (`CSMA/CA` + link ACKs + RTS/CTS) instead of wired Ethernet's Collision DETECTION (`CSMA/CD`)?",
      ar: "لماذا تعتمد شبكات Wi-Fi تجنب التصادم (`CSMA/CA`) وتأكيدات الإرسال بدل كشف التصادم (`CSMA/CD`) المستخدم في الكابلات قديما؟"
    },
    correct: {
      en: "Radios cannot easily hear collisions while transmitting and suffer hidden nodes",
      ar: "تعجز الهوائيات عن السماع أثناء البث كما تعاني من العقد المخفية"
    },
    distractors: [
      {
        en: "Wireless routers assign every laptop an independent full-duplex copper wire",
        ar: "تخصص موجهات الواي فاي لكل حاسوب خط إرسال واستقبال منفردا مزدوجا"
      },
      {
        en: "Wi-Fi frames omit MAC source addresses disabling switch MAC table updates",
        ar: "تغفل إطارات الواي فاي عناوين المصدر فتتعطل جداول المبدلات"
      },
      {
        en: "RF waves prohibit packets smaller than 4 KB jumbo payloads across channels",
        ar: "تمنع الموجات اللاسلكية نقل حزم أصغر من 4 KB عبر القنوات"
      }
    ],
    explanation: {
      en: "Outgoing Wi-Fi TX signal drowns out faint incoming RX signals (no listen-while-talk), and Node A and C may hear Access Point B without hearing each other (Hidden Node Problem).",
      ar: "صوت الإرسال العالي يغطي على الاستقبال الضعيف، كما قد لا تسمع عقدتان بعيدتان إحداهما الأخرى رغم تداخلهما عند الموزع."
    }
  },

  // 68. sess-net-nat-ipv6 (need 3)
  {
    id: "V2-DT3-034",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "Router NAT Port Collision Rewrite",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Laptop A (`192.168.1.10`) and Phone B (`192.168.1.25`) BOTH happen to open HTTPS connections using ephemeral local source port `51200`. How does Home Router PAT avoid colliding replies?",
      ar: "فتح الحاسوب (`192.168.1.10`) والهاتف (`192.168.1.25`) اتصال HTTPS بالمنفذ المصدري المحلي `51200` نفسه. كيف يمنع راوتر المنزل تصادم الردود؟"
    },
    correct: {
      en: "Maps each internal tuple to a unique public source port in its NAT table",
      ar: "يربط كل منهما بمنفذ مصدري عام مختلف في جدول NAT الخاص بالراوتر"
    },
    distractors: [
      {
        en: "Drops Phone B packets permanently forcing applications to switch onto IPv6 only",
        ar: "يسقط حزم الهاتف نهائيا مجبرا التطبيقات على التحول نحو IPv6 وحده"
      },
      {
        en: "Appends raw private LAN IP strings directly inside remote DNS TXT queries",
        ar: "يلحق العناوين الخاصة مباشرة داخل استعلامات DNS النصية البعيدة"
      },
      {
        en: "Splits public ISP IPv4 leases dynamically giving each device half-second turns",
        ar: "يقسم العنوان العام زمنيا مانحا كل جهاز دورة نصف ثانية متناوبة"
      }
    ],
    explanation: {
      en: "PAT allocates distinct external source ports (e.g., `61001` for A, `61002` for B) and rewrites return packets' destination IP + port cleanly backward.",
      ar: "يعيد الراوتر ترجمة المنافذ المتطابقة إلى منفذين عامين متمايزين ويحفظ القيد في جدوله."
    }
  },
  {
    id: "V2-DT3-035",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "NAT Breaks Unsolicited Inbound",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why can't an external cloud peer initiate a direct inbound TCP connection to a laptop behind a typical home PAT router unless Port Forwarding or hole punching runs?",
      ar: "لماذا يعجز خادم سحابي عن بدء اتصال TCP مباشر نحو جهازك خلف راوتر منزلي إلا عبر Port Forwarding أو تجاوز NAT؟"
    },
    correct: {
      en: "NAT has no mapping entry showing which private LAN host owns that port",
      ar: "يفتقر جدول NAT لمدخل يحدد أي جهاز خاص يستقبل ذلك الاتصال الوارد"
    },
    distractors: [
      {
        en: "RFC 1918 routers physically block TCP port 80 across residential fiber modems",
        ar: "تحظر موجهات RFC 1918 المنفذ 80 ماديا على وصلات الألياف المنزلية"
      },
      {
        en: "Home Wi-Fi lacks MAC addresses until clients initiate outbound UDP DNS",
        ar: "تفتقر أجهزة الواي فاي المنزلية لعناوين MAC قبل بدء اتصال DNS"
      },
      {
        en: "IPv4 headers drop all SYN segments containing external server source addresses",
        ar: "تسقط ترويسات IPv4 أي حزمة SYN تحمل عنوان خادم خارجي"
      }
    ],
    explanation: {
      en: "An outbound packet creates the ephemeral PAT state entry; unsolicited inbound traffic hitting the shared public IP is ambiguous across LAN hosts and drops.",
      ar: "العنوان العام يخدم عشرات الأجهزة؛ بدون قيد مسبق في جدول NAT لا يعرف الموجه لمن يوجه الطلب القادم من الخارج."
    }
  },
  {
    id: "V2-DT3-036",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "IPv6 Single Double-Colon Rule",
    difficulty: "easy",
    type: "debugging",
    slotIndex: 2,
    question: {
      en: "Why is `2001:db8::85a3::8a2e:370:7334` an INVALID IPv6 address syntax?",
      ar: "لماذا تُعد صيغة عنوان IPv6 التالية `2001:db8::85a3::8a2e:370:7334` غير صالحة؟"
    },
    correct: {
      en: "Double-colon :: compression can appear at most once to avoid ambiguity",
      ar: "الاختصار `::` يُسمح به مرة واحدة فقط وإلا استحال معرفة طول كل فجوة"
    },
    distractors: [
      {
        en: "Hexadecimal letter digits above index four require full uppercase formatting rules",
        ar: "تتطلب الأحرف الست عشرية فوق الخانة الرابعة كتابتها بأحرف كبيرة دوما"
      },
      {
        en: "IPv6 standards forbid compressing leading zeroes unless addresses stay private",
        ar: "يمنع معيار IPv6 اختصار الأصفار البادئة إلا في الشبكات الخاصة"
      },
      {
        en: "Every valid IPv6 address must contain eight distinct nonzero colon segments",
        ar: "يشترط كل عنوان IPv6 صالح احتواء ثماني مجموعات غير صفرية متميزة"
      }
    ],
    explanation: {
      en: "An 8-group IPv6 address cannot tell how many 0000 groups each `::` expands into if written twice (`::` appears once max, on the longest zero run).",
      ar: "لو سمح بـ `::` مرتين لما عرف المفكك كم مجموعة أصفار توضع في الأولى وكم في الثانية من أصل 8."
    }
  },

  // 69. sess-net-routing-ospf-bgp (need 3)
  {
    id: "V2-DT3-037",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "BGP Policy Beyond Hop Count",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Unlike OSPF picking minimum link-cost latency inside one company, what mainly drives BGP route selection between different ISPs?",
      ar: "بخلاف OSPF الذي يختار أقل تكلفة/تأخير داخل المؤسسة، ما العامل الأساسي في اختيار مسار BGP بين مزودي الإنترنت؟"
    },
    correct: {
      en: "Business peering agreements, commercial policy, and AS-Path rules",
      ar: "الاتفاقيات التجارية وسياسات الربط بين الأنظمة المستقلة وطول مسار AS"
    },
    distractors: [
      {
        en: "Pure Dijkstra millisecond latency polling run over every global router link",
        ar: "تشغيل خوارزمية ديكسترا لحساب التأخير بالملي ثانية على كل وصلات العالم"
      },
      {
        en: "Static MAC address tables synchronized every second across regional exchanges",
        ar: "مزامنة جداول عناوين MAC الساكنة كل ثانية عبر نقاط التبادل الإقليمية"
      },
      {
        en: "Strictly smallest 15-hop RIP counter limits ignoring business contracts completely",
        ar: "حد الـ 15 قفزة في RIP متجاهلا العقود التجارية بين الشبكات كليا"
      }
    ],
    explanation: {
      en: "An ISP refuses to pay transit fees carrying rival traffic for free even along a shorter physical cable; BGP is a policy-based path-vector protocol carrying loop-preventing AS paths.",
      ar: "الشركات لا تمرر مرور منافسيها مجانا؛ لذلك يبني BGP قراراته على السياسات والـ AS-Path لمنع الحلقات."
    }
  },
  {
    id: "V2-DT3-038",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "ARP Request Mechanics",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Host A needs to deliver a local LAN packet to `192.168.1.50`, but its ARP cache has no entry. How does ARP discover the target MAC?",
      ar: "يريد جهاز إرسال حزمة محلية إلى `192.168.1.50` ولا يملك عنوان MAC الخاص به. كيف يكتشفه بروتوكول ARP؟"
    },
    correct: {
      en: "Broadcasts an Ethernet ARP Who-Has frame and caches the target's unicast reply",
      ar: "يبث إطار ARP لـ FF:FF:FF:FF:FF:FF فيرد صاحب IP بعنوان MAC الخاص به"
    },
    distractors: [
      {
        en: "Queries an external public cloud DNS A-record database storing hardware MACs",
        ar: "يستعلم من خوادم DNS السحابية العامة عن سجلات MAC الأجهزة"
      },
      {
        en: "Transmits packets straight onto MAC 00:00:00:00:00:00 waiting for TCP retries",
        ar: "يرسل الحزمة للعنوان الصفري منتظرا إعادة المحاولة من طبقة TCP"
      },
      {
        en: "Asks BGP autonomous system neighbors worldwide to locate local subnet ports",
        ar: "يسأل موجهات BGP العالمية لتحديد المنفذ المحلي على المبدل"
      }
    ],
    explanation: {
      en: "ARP broadcasts `Who has 192.168.1.50? Tell 192.168.1.10` across the local Layer-2 Broadcast Domain (`FF:FF:FF:FF:FF:FF`); only `.50` answers with its MAC.",
      ar: "يبث ARP سؤاله لكل الشبكة المحلية فيرد الجهاز المطابق بعنوِان شبكته الفيزيائي ويُحفظ مؤقتا."
    }
  },
  {
    id: "V2-DT3-039",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "TTL Prevents Routing Loops",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What stops a misconfigured two-router routing loop (`R1 -> R2 -> R1`) from forwarding an IPv4 packet forever at gigabit speed?",
      ar: "ما الآلية التي تمنع دوران حزمة IPv4 للأبد بين موجهين أُعدّا خطأً في حلقة (`R1 -> R2 -> R1`)؟"
    },
    correct: {
      en: "Each hop decrements IP TTL and drops the packet at TTL = 0",
      ar: "ينقص كل موجه قيمة TTL ويسقط الحزمة مع إرسال تنبيه ICMP عند بلوغ الصفر"
    },
    distractors: [
      {
        en: "Ethernet CRC checksums invert whenever packets revisit identical router interfaces",
        ar: "تنعكس قيم CRC تلقائيا كلما زارت الحزمة نفس واجهة الموجه مرتين"
      },
      {
        en: "BGP deletes local subnet LAN tables after two consecutive IP checks match",
        ar: "يحذف BGP جداول الشبكة المحلية عند تطابق فحصين متتاليين للوجهة"
      },
      {
        en: "Routers hash HTTP request payloads rejecting duplicate bytes across interfaces",
        ar: "يجزئ الموجه بيانات HTTP لرفض البايتات المكررة عبر المنافذ"
      }
    ],
    explanation: {
      en: "Every L3 hop decrements `TTL` (IPv6 `Hop Limit`); reaching 0 drops the packet and returns ICMP Time Exceeded (which `traceroute` also leverages!).",
      ar: "العداد TTL يضمن ألا تدوم الحزم الحلقية للأبد، وتعتمد أداة traceroute على هذا السلوك نفسه."
    }
  },

  // 70. sess-net-tcp-handshake (need 2)
  {
    id: "V2-DT3-040",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "TIME_WAIT 2*MSL Reason",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When closing a TCP connection cleanly, why does the active closer wait `2 * MSL` (~60-120s) in `TIME_WAIT` before reusing that exact 4-tuple?",
      ar: "عند الإغلاق المنظم لاتصال TCP، لماذا ينتظر المُغلق النشط مدة `2 * MSL` في حالة `TIME_WAIT` قبل إعادة استخدام نفس الرباعية؟"
    },
    correct: {
      en: "Lets delayed old segments expire and allows resending lost final ACKs",
      ar: "يضمن موت الحزم الضالة القديمة وإعادة إرسال آخر ACK إذا فُقد"
    },
    distractors: [
      {
        en: "Waits for OS kernel garbage collectors to free encrypted TLS certificate keys",
        ar: "ينتظر جامع القمامة في النواة لتحرير مفاتيح شهادات TLS المشفرة"
      },
      {
        en: "Synchronizes DNS cache TTL counters globally across upstream client resolvers",
        ar: "يزامن عدادات كاش DNS عالميا عبر خوادم الحل الوسيطة للعملاء"
      },
      {
        en: "Slows down hacker login guesses artificially via mandatory transport socket pauses",
        ar: "يبطئ تخمينات الاختراق قسرا بتجميد مقابس النقل الزمنية"
      }
    ],
    explanation: {
      en: "Without `TIME_WAIT`, reconnecting quickly on the same ports could accept stale late packets from the dead connection OR leave the peer stuck retrying its `FIN`.",
      ar: "المهلة تحمي الاتصال التالي من حزم قديمة متأخرة في الشبكة وتسمح بتأكيد آخر FIN."
    }
  },
  {
    id: "V2-DT3-041",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Connection Management",
    subtopic: "Half-Close FIN Semantics",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "After the Client finishes sending its request and sends `FIN` (`shutdown(WR)`), can the Server still transmit the full HTTP response before sending its own `FIN`?",
      ar: "بعد أن يرسل العميل `FIN` لإنهاء إرساله، هل يستطيع الخادم الاستمرار في إرسال بقية الاستجابة قبل إرسال `FIN` الخاص به؟"
    },
    correct: {
      en: "Yes, TCP teardown is independent per direction enabling valid Half-Close",
      ar: "نعم، لأن إغلاق TCP مستقل لكل اتجاه مما يسمح بالإغلاق النصفي الآمن"
    },
    distractors: [
      {
        en: "No, sending one FIN destroys receive socket buffers symmetrically immediately",
        ar: "لا، إرسال FIN يغلق ويمسح مخازن الاستقبال لكلا الاتجاهين فورا"
      },
      {
        en: "Only when switching transport mid-flight from TCP segments over to UDP datagrams",
        ar: "فقط عند تحويل النقل في منتصف الاتصال من TCP إلى رزم UDP"
      },
      {
        en: "Servers must reopen an entire second 3-way handshake solely to answer replies",
        ar: "يجب على الخادم بدء مصافحة ثلاثية ثانية كاملة لمجرد إرسال الرد"
      }
    ],
    explanation: {
      en: "A TCP connection is full-duplex with two independent byte streams; `FIN` closes only the sender->receiver direction (unlike abrupt `RST` which kills both).",
      ar: "قناة TCP ثنائية الاتجاه مستقلة؛ فإشارة FIN تنهي جهة الإرسال فقط وتسمح باستلام بقية الردود."
    }
  },

  // 71. sess-se-sdlc-phases (need 3)
  {
    id: "V2-DT3-042",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "1-10-100 Cost Amplification",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does the Software Engineering '1-10-100 Rule' stress catching ambiguous requirements BEFORE coding starts?",
      ar: "لماذا تؤكد قاعدة '1-10-100' في هندسة البرمجيات على اكتشاف غموض المتطلبات قبل بدء البرمجة؟"
    },
    correct: {
      en: "Fixing flaws multiplies in cost across design, coding, migrations, and outages",
      ar: "تتضاعف كلفة تصحيح الخطأ عشرات المرات بين التحليل والتصميم والإنتاج"
    },
    distractors: [
      {
        en: "Early unit tests eliminate 100% of future scaling or hardware maintenance costs",
        ar: "تلغي اختبارات الوحدة المبكرة 100% من تكاليف التوسع والصيانة مستقبلا"
      },
      {
        en: "Documenting 100-page plans completely guarantees zero requirement changes later",
        ar: "كتابة خطط من مئة صفحة تضمن انعدام أي تغييرات لاحقة تماما"
      },
      {
        en: "Production cloud servers charge 100x higher database query billing per defect",
        ar: "تفرض الخوادم السحابية فاتورة مضاعفة مئة مرة لكل استعلام معيب"
      }
    ],
    explanation: {
      en: "Fixing a misunderstood rule during requirements costs ~1 unit (editing a paragraph); after launch it requires data backfills, patches, QA cycles, and customer support (~100x).",
      ar: "تعديل سطر في المواصفات أرخص بمئات المرات من إصلاح جداول إنتاجية وتوقف خدمة بعد الإطلاق."
    }
  },
  {
    id: "V2-DT3-043",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Operations & Maintenance Reality",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why is SDLC Phase 7 (Operations & Maintenance) far more than passive bug-fixing?",
      ar: "لماذا تمثل مرحلة التشغيل والصيانة في دورة حياة البرمجيات ما هو أبعد بكثير من مجرد إصلاح الأعطال؟"
    },
    correct: {
      en: "Encompasses observability, security patches, dependency upgrades, and evolution",
      ar: "تشمل الرصد والترقيعات الأمنية وتحديث الاعتماديات وتطوير الميزات"
    },
    distractors: [
      {
        en: "Software engineers archive all Git source repositories permanently upon v1 launch",
        ar: "يؤرشف المهندسون مستودعات الكود نهائيا بمجرد إطلاق النسخة الأولى"
      },
      {
        en: "Systems run untouched indefinitely unless physical server drives fail electrically",
        ar: "تعمل الأنظمة دون تدخل للأبد ما لم تتلف أقراص الخادم كهربائيا"
      },
      {
        en: "Maintenance restricts edits purely to CSS typography leaving database engines untouched",
        ar: "تقتصر الصيانة على تعديلات الخطوط دون المساس بمحركات قواعد البيانات"
      }
    ],
    explanation: {
      en: "Once live, software requires ongoing telemetry monitoring, CVE patching, schema migrations, and feature adaptation over ~60-80% of lifecycle TCO.",
      ar: "تستغرق المرحلة التشغيلية النسبة الأكبر من عمر النظام لمواكبة الثغرات وتوسع الاستخدام وتحديث البيئة."
    }
  },
  {
    id: "V2-DT3-044",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Design vs Implementation Boundary",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "An SRS says 'Users reset passwords via timed email tokens.' Picking `HMAC-SHA256`, `15m expiry`, and `Redis invalidation table` belongs to which SDLC artifact?",
      ar: "تقول وثيقة SRS 'يستعيد المستخدم كلمته عبر رابط بريد مؤقت'. اختيار `HMAC-SHA256` و`15m` وجدول `Redis` يخص أي مرحلة ووثيقة؟"
    },
    correct: {
      en: "System & Architecture Design (SDD / Technical ADRs)",
      ar: "مرحلة تصميم النظام والمعمارية (SDD / وثائق ADR التقنية)"
    },
    distractors: [
      {
        en: "Initial Business Feasibility Analysis calculating pure TCO payback months",
        ar: "دراسة الجدوى الاقتصادية لحساب أشهر استرداد رأس المال"
      },
      {
        en: "Post-production DevOps Incident Postmortem after user login outages",
        ar: "تقرير ما بعد الحادث التشغيلي عقب تعطل تسجيل الدخول بالإنتاج"
      },
      {
        en: "Functional Stakeholder User Story interviews capturing non-technical wishes",
        ar: "مقابلات أصحاب المصلحة الأولية لجمع الرغبات غير التقنية"
      }
    ],
    explanation: {
      en: "SRS defines WHAT the system must guarantee (timed single-use recovery + rate limits); Design / ADRs define HOW via specific algorithms, schemas, and stores.",
      ar: "المتطلبات تحدد 'ماذا' نريد، أما التصميم المعماري فيحسم 'كيف' بالخوارزميات والتقنيات."
    }
  },

  // 72. sess-se-sdlc-waterfall-v (need 2)
  {
    id: "V2-DT3-045",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "Validation Check Example",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Every single unit test passes against our written SRS spec, yet doctors reject the clinic portal in beta saying the 7-screen triage form stalls emergencies. Which check failed?",
      ar: "اجتاز النظام كل اختبارات المواصفات SRS، لكن الأطباء رفضوه في التجربة لأن نموذج الفرز من 7 شاشات يبطئ الطوارئ. أي فحص فشل؟"
    },
    correct: {
      en: "Validation ('Did we build the RIGHT product for real users?')",
      ar: "التحقق من الصلاحية (Validation: هل بنينا المنتج الصحيح للواقع؟)"
    },
    distractors: [
      {
        en: "Verification ('Do code commits pass syntax linters and compiler warnings?')",
        ar: "التثبت من المطابقة (Verification: هل يطابق الكود قواعد المترجم؟)"
      },
      {
        en: "Code Coverage completeness across internal helper module loops",
        ar: "اكتمال تغطية الأسطر داخل الدوال المساعدة الداخلية للنظام"
      },
      {
        en: "Continuous Deployment container image caching checksums on CI",
        ar: "تطابق بصمات صور الحاويات في خط النشر المستمر"
      }
    ],
    explanation: {
      en: "Verification asks 'Did we build the system right (matching written specs)?' Validation asks 'Did we build the RIGHT system (solving the real human problem)?'",
      ar: "التثبت يراجع مطابقة الوثيقة، بينما الصلاحية تفحص هل يلبي المنتج حاجة المستخدم الفعلية."
    }
  },
  {
    id: "V2-DT3-046",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "V-Model Early Test Planning",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "What key operational improvement does the V-Model add over pure sequential Waterfall?",
      ar: "ما التحسين العملي الأساسي الذي أضافه نموذج V-Model مقارنة بنموذج الشلال التتابعي البحت؟"
    },
    correct: {
      en: "Test plans and acceptance criteria are designed alongside early requirements/design",
      ar: "تصمم خطط الاختبار ومعايير القبول مبكرا بالتوازي مع كتابة المواصفات والتصميم"
    },
    distractors: [
      {
        en: "Allows deploying incomplete features straight to users weekly without acceptance testing",
        ar: "يسمح بنشر ميزات ناقصة للمستخدمين أسبوعيا دون اختبارات قبول"
      },
      {
        en: "Drops architectural design documentation completely saving early planning months",
        ar: "يلغي توثيق التصميم المعماري كليا لتوفير شهور التخطيط الأولى"
      },
      {
        en: "Eliminates formal milestone sign-offs allowing requirements to shift daily",
        ar: "يلغي التوقيعات الرسمية للمراحل كي تتغير المتطلبات يوميا بحرية"
      }
    ],
    explanation: {
      en: "Writing System/Acceptance Test specs immediately while reviewing SRS catches vague untestable requirements right at Month 1 instead of Month 9.",
      ar: "ربط كل مرحلة تطوير بمقابلتها الاختبارية مبكرا يكشف التناقض والغموض قبل بدء البرمجة."
    }
  },

  // 73. sess-se-sdlc-iterative-spiral (need 3)
  {
    id: "V2-DT3-047",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Evolutionary vs Throwaway Prototype",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Contrast a Throwaway Prototype vs an Evolutionary Prototype cleanly:",
      ar: "ميّز بدقة بين النموذج الأولي المهمل (Throwaway) والتطوري (Evolutionary):"
    },
    correct: {
      en: "Throwaway explores risky UX/assumptions and gets discarded; Evolutionary refines cleanly to prod",
      ar: "المهمل يختبر الفكرة والواجهة ثم يُرمى؛ التطوري يُبنى متينا ويُصقل نحو الإنتاج"
    },
    distractors: [
      {
        en: "Evolutionary skips writing automated tests whereas Throwaway requires full CI pipelines",
        ar: "يتجاهل التطوري كتابة الاختبارات بينما يشترط المهمل خطوط CI كاملة"
      },
      {
        en: "Throwaway compiles exclusively in statically typed C# while Evolutionary stays uncompiled",
        ar: "يُبنى المهمل بلغات مترجمة صارمة بينما يبقى التطوري دون بناء"
      },
      {
        en: "Both models strictly forbid real end-user interviews until release 1.0 finishes",
        ar: "يمنع كلا النموذجين مقابلة المستخدمين الفعليين حتى يكتمل الإصدار الأول"
      }
    ],
    explanation: {
      en: "A Throwaway prototype uses shortcuts intentionally solely to clarify requirements fast, then gets rewritten cleanly; shipping hacky prototype code straight to prod breeds lifelong debt.",
      ar: "المهمل أداة استكشاف سريعة تُعاد صياغتها لاحقا، أما شحن مسودته للإنتاج فكارثة ديون تقنية."
    }
  },
  {
    id: "V2-DT3-048",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Spiral Quadrants Order",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In each loop of Boehm's Spiral Model, what happens immediately AFTER determining objectives/alternatives?",
      ar: "في كل دورة من النموذج الحلزوني لبوهم (Spiral Model)، ما الخطوة المباشرة بعد تحديد الأهداف والبدائل؟"
    },
    correct: {
      en: "Evaluate alternatives explicitly for technical/cost risks and prototype to resolve them",
      ar: "تقييم المخاطر التقنية والمالية لكل بديل وبناء نماذج استكشافية لحلها"
    },
    distractors: [
      {
        en: "Publish final production binaries immediately bypassing all QA integration testing",
        ar: "نشر الحزم النهائية للإنتاج مباشرة متجاوزا اختبارات التكامل والضبط"
      },
      {
        en: "Lock database columns permanently across all future remaining spiral cycles",
        ar: "تجميد أعمدة قاعدة البيانات نهائيا عبر جميع الدورات المستقبلية"
      },
      {
        en: "Run postmortem retrospectives solely at project termination years later",
        ar: "إجراء مراجعات الأداء حصرا عند إنهاء المشروع بعد سنوات"
      }
    ],
    explanation: {
      en: "Spiral's 4 quadrants per cycle: (1) Objectives & Alternatives -> (2) Risk Analysis & Prototyping -> (3) Develop & Verify next slice -> (4) Plan next phase.",
      ar: "التركيز المميز للحلزوني هو كشف المخاطر الأعلى ومعالجتها بالنمذجة في كل لفة قبل التوسع في التنفيذ."
    }
  },
  {
    id: "V2-DT3-049",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Incremental vs Iterative Visual",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "A team first launches ugly plain-text Auth + Catalog + Checkout (`working v0.5`), then polishes design, speed, and analytics over 3 sprints. What delivery mode is this?",
      ar: "أطلق فريق نسخة أولى بسيطة وشاملة للتسجيل والمنتجات والدفع معا، ثم حسّن التصميم والسرعة على 3 دورات. ما اسم هذا الأسلوب؟"
    },
    correct: {
      en: "Iterative delivery refining quality over successive full-loop releases",
      ar: "التسليم التكراري (Iterative) بصقل الجودة عبر إصدارات متتابعة"
    },
    distractors: [
      {
        en: "Strict non-iterative Waterfall delaying all UI code until database freeze",
        ar: "الشلال الصارم الذي يؤجل برمجة الواجهات حتى إقفال القاعدة"
      },
      {
        en: "Horizontal component-silo delivery finishing 100% UI before 0% backend exists",
        ar: "التسليم الأفقي بإنهاء الواجهة 100% قبل وجود أي شيفرة خلفية"
      },
      {
        en: "Clean-room non-interactive batch compilation without user runtime feedback",
        ar: "الترجمة الدفعية الصامتة دون أي تغذية راجعة من المستخدمين"
      }
    ],
    explanation: {
      en: "Iterative adds fidelity/polish progressively around a working core (`sketch -> refined -> polished`), while Incremental delivers distinct complete pieces one by one (best combined together!).",
      ar: "التكراري يطور نفس النظام تدريجيا بالتحسين، والتدريجي يسلم أجزاء جديدة متكاملة، ودمجهما معا هو الأقوى."
    }
  }
];

export const SESSION_DEPTH_TOPUP_PART3_BUNDLE = buildScopedQuestions(SPECS);
