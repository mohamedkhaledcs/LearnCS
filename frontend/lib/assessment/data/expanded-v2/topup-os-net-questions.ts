import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const specs: ScopedQuestionSpec[] = [
  // =========================================================================
  // OS TOPUPS (37 questions)
  // =========================================================================

  // unit-os-intro-architecture: sess-os-intro-modes-syscalls (4)
  {
    id: "V2-T2-001",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-modes-syscalls",
    domain: "operating-systems",
    topic: "Dual-Mode Operation",
    subtopic: "Hardware Mode Bit",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does the CPU enforce a hardware Mode Bit (User Mode vs Kernel Mode) rather than relying solely on compilers to forbid privileged instructions?",
      ar: "لماذا يفرض المعالج بت الوضع (Mode Bit) على مستوى العتاد بدلا من الاعتماد على المترجمات لمنع التعليمات ذات الصلاحيات العليا؟"
    },
    correct: {
      en: "Hardware checks privilege at runtime so buggy or malicious binaries cannot touch kernel memory or devices",
      ar: "العتاد يتحقق من الصلاحية وقت التشغيل لمنع البرامج المعطوبة أو الخبيثة من المساس بذاكرة النواة والأجهزة"
    },
    distractors: [
      {
        en: "Compilers cannot parse assembly syntax unless the CPU sets the Mode Bit inside the BIOS firmware before boot",
        ar: "لا تستطيع المترجمات تحليل لغة التجميع ما لم يضبط المعالج بت الوضع داخل BIOS قبل إقلاع النظام"
      },
      {
        en: "The Mode Bit compresses user-space instructions automatically so they consume half as many L1 cache lines during execution",
        ar: "يقوم بت الوضع بضغط تعليمات مساحة المستخدم تلقائيا لتستهلك نصف عدد أسطر الكاش L1 أثناء التنفيذ"
      },
      {
        en: "User-mode programs run at half the CPU clock frequency until the compiler inserts an interrupt descriptor entry",
        ar: "تعمل برامج المستخدم بنصف تردد ساعة المعالج إلى أن يدرج المترجم مدخلا في جدول المقاطعات"
      }
    ],
    explanation: {
      en: "Any arbitrary machine code can be loaded into memory at runtime; only hardware privilege enforcement stops user code from executing privileged instructions or modifying page tables.",
      ar: "يمكن تحميل أي شيفرة آلية عشوائية إلى الذاكرة وقت التشغيل، ولذلك يضمن فحص العتاد للصلاحية عزل النواة والعتاد مهما كان سلوك البرنامج."
    }
  },
  {
    id: "V2-T2-002",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-modes-syscalls",
    domain: "operating-systems",
    topic: "System Calls",
    subtopic: "Syscall ABI & Registers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When a C wrapper function invokes a system call such as `write(fd, buf, count)`, how does the OS kernel identify which syscall was requested and read its arguments?",
      ar: "عندما تستدعي دالة غلاف بلغة C نداء نظام مثل `write(fd, buf, count)`، كيف تعرف النواة نوع النداء وتقرأ معاملاته؟"
    },
    correct: {
      en: "The wrapper places the syscall number and arguments into ABI-defined CPU registers before trapping",
      ar: "تضع الدالة رقم نداء النظام ومعاملاته في مسجلات محددة من المعالج قبل تنفيذ تعليمة المصيدة"
    },
    distractors: [
      {
        en: "The user process writes an XML descriptor file to `/proc/syscalls` and polls until the kernel parses it",
        ar: "يكتب برنامج المستخدم ملف XML داخل `/proc/syscalls` وينتظر في حلقة حتى تنتهي النواة من تحليله"
      },
      {
        en: "The CPU automatically pushes the C function's symbolic string name onto the kernel interrupt vector table",
        ar: "يدفع المعالج اسم الدالة النصي تلقائيا إلى جدول متجهات المقاطعات الخاص بالنواة"
      },
      {
        en: "The linker patches every `write()` call site directly to the physical kernel function address at compile time",
        ar: "يربط المجمع كل استدعاء `write()` مباشرة بالعنوان الفيزيائي لدالة النواة أثناء وقت الترجمة"
      }
    ],
    explanation: {
      en: "The syscall ABI specifies registers for the syscall ID (e.g., `rax` on x86-64) and arguments (`rdi`, `rsi`, `rdx`), which the kernel trap handler inspects safely.",
      ar: "تحدد واجهة النظام الثنائية (ABI) مسجلات مخصصة لرقم النداء والمعاملات ليقرأها معالج المصيدة في النواة بأمان."
    }
  },
  {
    id: "V2-T2-003",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-modes-syscalls",
    domain: "operating-systems",
    topic: "Interrupts & Traps",
    subtopic: "Async Interrupt vs Sync Trap",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What fundamentally distinguishes an asynchronous hardware interrupt (e.g., disk controller IRQ) from a synchronous trap (e.g., syscall or division by zero)?",
      ar: "ما الفرق الجوهري بين المقاطعة العتادية غير المتزامنة (مثل مقاطعة القرص) والمصيدة المتزامنة (مثل نداء النظام أو القسمة على صفر)؟"
    },
    correct: {
      en: "Hardware interrupts arrive from external devices independent of the current instruction, whereas traps are caused by it",
      ar: "المقاطعة العتادية تأتي من جهاز خارجي بشكل مستقل عن التعليمة الحالية، بينما المصيدة ناتجة عنها مباشرة"
    },
    distractors: [
      {
        en: "Hardware interrupts always execute in User Mode on a spare core, whereas traps switch the CPU to real 16-bit mode",
        ar: "تعمل المقاطعات العتادية دائما في وضع المستخدم على نواة احتياطية بينما تعيد المصائد المعالج إلى وضع 16 بت"
      },
      {
        en: "Traps never save the instruction pointer because the interrupted user program always terminates immediately afterward",
        ar: "لا تحفظ المصائد مؤشر التعليمة أبدا لأن برنامج المستخدم الذي أطلقها يتم إنهاؤه فورا في كل الحالات"
      },
      {
        en: "Hardware interrupts can only be triggered by C++ exceptions, while traps come strictly from network cards",
        ar: "لا تنطلق المقاطعات العتادية إلا من استثناءات C++ بينما تأتي المصائد حصرا من بطاقات الشبكة"
      }
    ],
    explanation: {
      en: "An external device asserts an IRQ line at any cycle regardless of what instruction is executing; a trap is synchronously triggered by the executing instruction itself.",
      ar: "تصل إشارة المقاطعة من الأجهزة الخارجية في أي لحظة دون ارتباط بالتعليمة الجارية، على عكس المصيدة التي تنشأ من تنفيذ التعليمة نفسها."
    }
  },
  {
    id: "V2-T2-004",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-modes-syscalls",
    domain: "operating-systems",
    topic: "OS Structure",
    subtopic: "Monolithic vs Microkernel",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What is the primary architectural trade-off of a Microkernel design (like L4 or Mach) compared to a traditional Monolithic Kernel (like Linux)?",
      ar: "ما المقايضة المعمارية الرئيسية في تصميم النواة المصغرة (Microkernel) مقارنة بالنواة المتكاملة (Monolithic Kernel)؟"
    },
    correct: {
      en: "Fault isolation improves by running drivers in user space, at the cost of extra IPC and context-switch overhead",
      ar: "يتحسن عزل الأعطال بتشغيل التعريفات في مساحة المستخدم، مقابل تكلفة إضافية للتواصل بين العمليات وتبديل السياق"
    },
    distractors: [
      {
        en: "Microkernels eliminate virtual memory entirely because user-space drivers share one flat physical address buffer",
        ar: "تلغي النوى المصغرة الذاكرة الافتراضية تماما لأن تعريفات المستخدم تتشارك نطاق عنوان فيزيائي واحد مسطح"
      },
      {
        en: "Monolithic kernels cannot run preemptive multithreading since every driver blocks all CPU cores globally",
        ar: "لا تستطيع النوى المتكاملة تشغيل خيوط استباقية لأن كل تعريف يحجز جميع نوى المعالج بشكل عام"
      },
      {
        en: "Microkernels execute user applications in Ring 0 so system calls become zero-cycle inline function calls",
        ar: "تشغل النوى المصغرة تطبيقات المستخدم في الحلقة Ring 0 لتصبح نداءات النظام مجرد استدعاءات دوال بدون تكلفة"
      }
    ],
    explanation: {
      en: "Moving filesystems and drivers into isolated user-space processes prevents a buggy driver from crashing the whole OS, but services must communicate via kernel IPC.",
      ar: "فصل أنظمة الملفات والتعريفات في عمليات مستخدم معزولة يحمي النظام من انهيار النواة، لكنه يزيد كلفة تبادل الرسائل وتبديل الوضع."
    }
  },

  // unit-os-processes-threads: sess-os-proc-context-fork (1)
  {
    id: "V2-T2-005",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "operating-systems",
    topic: "Process Lifecycle",
    subtopic: "Process States & PCB",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When a running process invokes `read()` on an empty pipe and must wait for another process to write data, what state transition and PCB update occur?",
      ar: "عندما تستدعي عملية قيد التشغيل الدالة `read()` على أنبوب فارغ وتنتظر بيانات من عملية أخرى، ما الانتقال في الحالة وتحديث كتلة PCB؟"
    },
    correct: {
      en: "It transitions from Running to Blocked (Waiting) and the kernel saves its CPU state in its PCB",
      ar: "تنتقل من حالة التشغيل إلى الانتظار (Blocked) وتحفظ النواة حالة مسجلاتها داخل كتلة التحكم PCB"
    },
    distractors: [
      {
        en: "It remains in the Ready queue spinning continuously on the pipe descriptor until the scheduler kills it",
        ar: "تبقى في طابور الجاهزية وتدور في حلقة انتظار نشطة على الأنبوب حتى يقوم المجدول بإنهائها"
      },
      {
        en: "It enters the Zombie state immediately while its parent process copies the open file descriptors into swap",
        ar: "تدخل فورا في حالة Zombie بينما تنسخ العملية الأب واصفات الملفات المفتوحة إلى مساحة التبديل"
      },
      {
        en: "It transitions directly from Running to Terminated and relies on `fork()` to recreate the pipe buffer",
        ar: "تنتقل مباشرة من التشغيل إلى الإنهاء وتعتمد على استدعاء `fork()` لإعادة بناء مخزن الأنبوب"
      }
    ],
    explanation: {
      en: "Blocking I/O removes the process from the CPU and places its PCB on the pipe's wait queue until data arrives, freeing the core for Ready processes.",
      ar: "عند انتظار الإدخال تنتقل العملية إلى قائمة الانتظار وتحفظ حالتها في PCB كي يتمكن المعالج من تشغيل عملية جاهزة أخرى."
    }
  },

  // unit-os-processes-threads: sess-os-proc-threads-models (3)
  {
    id: "V2-T2-006",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "operating-systems",
    topic: "Threading Models",
    subtopic: "Multi-Core Parallelism",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why can a process using the One-to-One kernel threading model scale across 4 CPU cores while a Many-to-One user-level threading library cannot?",
      ar: "لماذا يستطيع برنامج يستخدم نموذج الخيوط واحد-إلى-واحد (One-to-One) الاستفادة من 4 نوى معالج معا بينما يعجز نموذج متعدد-إلى-واحد عن ذلك؟"
    },
    correct: {
      en: "The OS scheduler sees each thread as a separate schedulable entity and dispatches them onto different cores",
      ar: "يرى مجدول نظام التشغيل كل خيط كوحدة جدولة مستقلة ويوزعها على نوى مختلفة في وقت واحد"
    },
    distractors: [
      {
        en: "User-level thread libraries are restricted by POSIX to allocating stack frames only inside L1 instruction cache",
        ar: "مكتبات الخيوط على مستوى المستخدم مقيدة بمعيار POSIX بحجز إطارات المكدس داخل ذاكرة التعليمات L1 فقط"
      },
      {
        en: "One-to-One threads bypass virtual memory translation so multiple cores never contend on shared heap pointers",
        ar: "تتجاوز خيوط واحد-إلى-واحد ترجمة الذاكرة الافتراضية كي لا تتنافس النوى على مؤشرات الكومة المشتركة"
      },
      {
        en: "Many-to-One libraries lock all CPU timer interrupts globally until every spawned thread finishes execution",
        ar: "تقفل مكتبات متعدد-إلى-واحد جميع مقاطعات ساعة المعالج كليا حتى ينتهي كل خيط تم إنشاؤه من التنفيذ"
      }
    ],
    explanation: {
      en: "In Many-to-One, the kernel only knows about a single kernel thread, so only one core can execute the process at any instant.",
      ar: "في نموذج متعدد-إلى-واحد لا ترى النواة سوى خيط نواة واحد للعملية، لذا لا يمكن تنفيذ أكثر من خيط واحد فعليا على النوى في نفس اللحظة."
    }
  },
  {
    id: "V2-T2-007",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "operating-systems",
    topic: "Threads vs Processes",
    subtopic: "Thread Context Switch Cost",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why is switching between two threads of the same process significantly cheaper than switching between two distinct processes?",
      ar: "لماذا يكون التبديل بين خيطين داخل العملية نفسها أقل تكلفة بكثير من التبديل بين عمليتين مختلفتين؟"
    },
    correct: {
      en: "Same-process threads share the virtual address space, avoiding page-table switching and TLB invalidation",
      ar: "تشترك خيوط العملية الواحدة في فضاء العناوين، مما يتجنب تبديل جدول الصفحات وإبطال محتويات TLB"
    },
    distractors: [
      {
        en: "Threads never use CPU registers or stack pointers, so the kernel skips saving hardware context altogether",
        ar: "لا تستخدم الخيوط مسجلات المعالج أو مؤشرات المكدس، لذا تتخطى النواة حفظ السياق العتادي تماما"
      },
      {
        en: "Process switches always flush the entire disk page cache and re-read executable binaries from SSD storage",
        ar: "تبديل العمليات يفرغ ذاكرة الكاش للقرص بالكامل ويعيد قراءة الملفات التنفيذية من وحدة التخزين SSD"
      },
      {
        en: "Threads execute exclusively in kernel Ring 0 and therefore skip user-to-kernel privilege transitions completely",
        ar: "تعمل الخيوط حصرا في وضع النواة Ring 0 ولذلك تتجنب الانتقال بين وضعي المستخدم والنواة نهائيا"
      }
    ],
    explanation: {
      en: "A thread switch still saves/restores registers and stack pointers, but keeping the same `CR3`/page-table root preserves cached address translations in the TLB and caches.",
      ar: "التبديل بين خيوط العملية نفسها يحافظ على جدول الصفحات ذاته، فلا تضيع ترجمات العناوين المخزنة في TLB."
    }
  },
  {
    id: "V2-T2-008",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "operating-systems",
    topic: "Concurrency Patterns",
    subtopic: "Thread Pools",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do high-throughput servers use a bounded Thread Pool instead of spawning a new kernel thread for every incoming request?",
      ar: "لماذا تعتمد الخوادم عالية الأداء على مجمع خيوط محدود (Thread Pool) بدلا من إنشاء خيط نواة جديد لكل طلب وارد؟"
    },
    correct: {
      en: "Reusing a capped set of workers eliminates per-request thread creation overhead and prevents memory exhaustion under traffic spikes",
      ar: "إعادة استخدام عدد محدود من الخيوط يلغي كلفة الإنشاء المتكرر ويمنع استنفاد الذاكرة عند ذروة الطلبات"
    },
    distractors: [
      {
        en: "Thread pools guarantee strict mutual exclusion on global variables without requiring mutex locks or atomic instructions",
        ar: "تضمن مجمعات الخيوط الاستبعاد المتبادل على المتغيرات العامة تلقائيا دون الحاجة لأقفال أو عمليات ذرية"
      },
      {
        en: "Spawning a thread per request violates TCP specifications by forcing the kernel to allocate a new IPv4 address per socket",
        ar: "إنشاء خيط لكل طلب يخالف مواصفات TCP لأنه يجبر النواة على تخصيص عنوان IPv4 جديد لكل مقبس"
      },
      {
        en: "Thread pools convert blocking disk reads into zero-latency operations by pinning worker stacks inside CPU registers",
        ar: "تحول مجمعات الخيوط قراءة القرص البطيئة إلى عمليات فورية عبر تثبيت مكدسات العمال داخل مسجلات المعالج"
      }
    ],
    explanation: {
      en: "Unbounded thread creation causes huge stack-memory consumption and severe scheduler thrashing during bursts; a pool bounds concurrency and amortizes creation cost.",
      ar: "إنشاء آلاف الخيوط عند ارتفاع الضغط يستهلك مكدسات الذاكرة ويرهق المجدول، بينما يضبط مجمع الخيوط التزامن ويعيد استخدام الخيوط الجاهزة."
    }
  },

  // unit-os-cpu-scheduling: sess-os-sched-criteria (1)
  {
    id: "V2-T2-009",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "operating-systems",
    topic: "CPU Scheduling Criteria",
    subtopic: "Preemptive vs Non-Preemptive",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which scheduling transition requires a Preemptive scheduler and never occurs in a strictly Non-Preemptive scheduler?",
      ar: "أي انتقال لحالة العملية يتطلب مجدولا استباقيا (Preemptive) ولا يحدث في المجدول غير الاستباقي؟"
    },
    correct: {
      en: "Moving a process from Running to Ready upon a timer interrupt or higher-priority wakeup",
      ar: "نقل عملية من حالة التشغيل إلى الجاهزية عند انتهاء مؤقت الساعة أو استيقاظ مهمة أعلى أولوية"
    },
    distractors: [
      {
        en: "Moving a process from Running to Terminated after it invokes `exit(0)` at the end of `main()`",
        ar: "نقل عملية من حالة التشغيل إلى الإنهاء بعد استدعائها `exit(0)` في نهاية الدالة الرئيسية"
      },
      {
        en: "Moving a process from Running to Waiting when it blocks on an empty socket `recv()` call",
        ar: "نقل عملية من التشغيل إلى الانتظار عندما تتوقف على استدعاء `recv()` لمقبس فارغ"
      },
      {
        en: "Moving a process from Waiting to Ready when the disk controller raises an I/O completion IRQ",
        ar: "نقل عملية من الانتظار إلى الجاهزية عندما يرسل متحكم القرص مقاطعة اكتمال الإدخال"
      }
    ],
    explanation: {
      en: "Non-preemptive schedulers only switch when a process voluntarily yields, blocks, or exits; forcibly taking the CPU via Running -> Ready is preemption.",
      ar: "في الجدولة غير الاستباقية لا تترك العملية المعالج إلا طوعا أو عند الانتظار أو الانتهاء، أما انتزاع المعالج وإعادتها لطابور الجاهزية فهو جوهر الاستباق."
    }
  },

  // unit-os-cpu-scheduling: sess-os-sched-sjf-srtf (1)
  {
    id: "V2-T2-010",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "operating-systems",
    topic: "SJF & SRTF",
    subtopic: "Exponential Averaging Alpha",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In the SJF CPU-burst predictor `tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n`, what effect does setting `alpha = 0.9` have compared to `alpha = 0.1`?",
      ar: "في معادلة التنبؤ بطول دفعة المعالج `tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n`، ما أثر اختيار `alpha = 0.9` مقارنة بـ `alpha = 0.1`؟"
    },
    correct: {
      en: "The prediction reacts rapidly to the latest observed burst `t_n` and discounts older history",
      ar: "يستجيب التقدير بسرعة لأحدث دفعة مقاسة `t_n` ويقلل وزن التاريخ القديم بسرعة"
    },
    distractors: [
      {
        en: "The prediction ignores the latest burst almost completely and locks onto the initial boot-time estimate forever",
        ar: "يتجاهل التقدير الدفعة الأخيرة تقريبا ويثبت على القيمة الابتدائية منذ إقلاع النظام"
      },
      {
        en: "It disables preemption in SRTF so a running process always finishes its entire exponential loop before switching",
        ar: "يعطل الاستباق في خوارزمية SRTF لتنهي العملية الحالية دورتها كاملة قبل أي تبديل"
      },
      {
        en: "It forces every process's future CPU burst to shrink geometrically by 90% after each context switch",
        ar: "يجبر دفعة المعالج المستقبلية لكل عملية على التقلص بنسبة 90% بعد كل تبديل سياق"
      }
    ],
    explanation: {
      en: "`alpha` weights the most recent actual burst `t_n`, while `(1 - alpha)` weights past predictions `tau_n`; a high `alpha` tracks sudden phase changes quickly.",
      ar: "المعامل `alpha` يحدد وزن أحدث قياس فعلي مقارنة بالتقديرات السابقة، فالقيمة الكبيرة تجعل المتنبئ سريع التكيف مع تغير سلوك البرنامج."
    }
  },

  // unit-os-cpu-scheduling: sess-os-sched-round-robin (2)
  {
    id: "V2-T2-011",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "operating-systems",
    topic: "Round Robin Scheduling",
    subtopic: "Waiting Time Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Two processes arrive at `t = 0` in order: `P1 (burst = 4 ms)` and `P2 (burst = 3 ms)`. Using Round Robin with time quantum `q = 2 ms` (zero context-switch cost), what is the Average Waiting Time?",
      ar: "تصل عمليتان عند `t = 0` بالترتيب: `P1 (burst = 4 ms)` و `P2 (burst = 3 ms)`. باستخدام Round Robin بكم زمني `q = 2 ms` (وبدون كلفة تبديل)، ما متوسط زمن الانتظار؟"
    },
    correct: {
      en: "3.0 ms",
      ar: "3.0 مللي ثانية"
    },
    distractors: [
      {
        en: "1.5 ms (counting only P1's initial queue delay before its first quantum starts)",
        ar: "1.5 مللي ثانية (بحساب انتظار P1 الأولي فقط قبل بدء شريحتها الأولى)"
      },
      {
        en: "5.5 ms",
        ar: "5.5 مللي ثانية"
      },
      {
        en: "6.5 ms (assuming P2 waits until P1 completes all 4 ms consecutively first)",
        ar: "6.5 مللي ثانية (بافتراض انتظار P2 حتى تنهي P1 كامل 4 مللي ثانية أولا)"
      }
    ],
    explanation: {
      en: "Gantt chart: `P1 [0..2]`, `P2 [2..4]`, `P1 [4..6]`, `P2 [6..7]`. Turnaround: `P1 = 6`, `P2 = 7`. Waiting = Turnaround - Burst: `P1 = 6 - 4 = 2`, `P2 = 7 - 3 = 4`. Average = `(2 + 4) / 2 = 3.0 ms`.",
      ar: "التنفيذ: `P1 [0..2]` ثم `P2 [2..4]` ثم `P1 [4..6]` ثم `P2 [6..7]`. زمن الانتظار: `P1 = 6 - 4 = 2` و `P2 = 7 - 3 = 4`، والمتوسط `(2 + 4) / 2 = 3.0 ms`."
    }
  },
  {
    id: "V2-T2-012",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "operating-systems",
    topic: "Round Robin Scheduling",
    subtopic: "Worst-Case Response Bound",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "With `n` runnable processes in the Ready queue and time quantum `q`, what is the maximum time any process waits before getting its next CPU turn under Round Robin (ignoring switch overhead)?",
      ar: "مع وجود `n` عملية جاهزة في الطابور وكم زمني `q`، ما أقصى زمن تنتظره أي عملية قبل حصولها على دورها التالي في Round Robin (بإهمال زمن التبديل)؟"
    },
    correct: {
      en: "(n - 1) * q",
      ar: "(n - 1) * q"
    },
    distractors: [
      {
        en: "n * q^2 because each preemption doubles the remaining queue penalty",
        ar: "n * q^2 لأن كل استباق يضاعف عقوبة الانتظار في الطابور"
      },
      {
        en: "q / n as the kernel divides a single quantum across all n processes simultaneously",
        ar: "q / n لأن النواة تقسم الشريحة الزمنية الواحدة على جميع العمليات بالتوازي"
      },
      {
        en: "Unbounded infinity if a long CPU-bound job stays ahead in the FIFO ring",
        ar: "زمن غير محدود إذا بقيت مهمة طويلة حسابيا في مقدمة الحلقة"
      }
    ],
    explanation: {
      en: "In the worst case, all other `n - 1` processes each consume their full quantum `q` before the target process is dispatched, bounding wait time to `(n - 1) * q`.",
      ar: "في أسوأ حالة تستهلك العمليات الـ `n - 1` الأخرى كامل شريحتها `q` قبل دور العملية، ولذلك يظل زمن الانتظار للدور التالي محصورا بـ `(n - 1) * q`."
    }
  },

  // unit-os-cpu-scheduling: sess-os-sched-mlq (1)
  {
    id: "V2-T2-013",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "operating-systems",
    topic: "MLQ & MLFQ",
    subtopic: "Per-Level Quantum Sizing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do Multilevel Feedback Queue (MLFQ) schedulers typically assign shorter time quanta to high-priority queues and longer quanta to lower-priority queues?",
      ar: "لماذا تخصص مجدولات الطوابير متعددة المستويات المرتدة (MLFQ) شرائح زمنية أقصر للطوابير العليا وشرائح أطول للطوابير الدنيا؟"
    },
    correct: {
      en: "Interactive tasks react fast in top queues; heavy CPU jobs stay low with fewer swaps",
      ar: "التفاعلية تستجيب سريعا بالطوابير العليا بينما تتكبد المهام الثقيلة بالدنى تبديل سياق أقل"
    },
    distractors: [
      {
        en: "Bottom priority queues throttle onto slower memory clock buses causing long RAM register delays",
        ar: "الطوابير الدنيا تعمل على نواقل ذاكرة أبطأ ترددا، فتحتاج الخيوط دورات إضافية لقراءة السجلات"
      },
      {
        en: "Hardware CPU timers physically double their tick interval each time a process pointer moves down a queue",
        ar: "مؤقتات المعالج العتادية تضاعف فاصل النبضة فيزيائيا كلما نزل مؤشر العملية إلى طابور أدنى"
      },
      {
        en: "Shorter quanta in top queues prevent processes from ever issuing blocking system calls during user input",
        ar: "الشرائح الأقصر في الطوابير العليا تمنع العمليات من إطلاق أي نداء نظام متوقف أثناء إدخال المستخدم"
      }
    ],
    explanation: {
      en: "I/O-bound interactive tasks need quick, short bursts to stay responsive; once a batch job proves CPU-bound and sinks to the bottom, a larger quantum maximizes throughput.",
      ar: "المهام التفاعلية تحتاج استجابة سريعة بدفعات قصيرة، أما المهام الحسابية الطويلة فبعد هبوطها للمستويات الدنيا تستفيد من شرائح أطول لتقليل ضياع التبديل."
    }
  },

  // unit-os-cpu-scheduling: sess-os-sched-comparisons (1)
  {
    id: "V2-T2-014",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "operating-systems",
    topic: "Multiprocessor Scheduling",
    subtopic: "Processor Affinity",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "On a multi-core SMP system, why do OS schedulers favor Processor Affinity (keeping a runnable thread on the same core it last ran on) instead of migrating threads every quantum?",
      ar: "في الأنظمة متعددة النوى (SMP)، لماذا يفضل المجدول الحفاظ على ألفة المعالج (Processor Affinity) بإبقاء الخيط على النواة نفسها بدل نقله باستمرار؟"
    },
    correct: {
      en: "Keeping the thread on the same core preserves warm private L1/L2 cache lines and avoids cold cache misses",
      ar: "إبقاء الخيط على النواة نفسها يحفظ بياناته الساخنة في الكاش الخاص L1/L2 ويقلل إخفاقات الكاش الباردة"
    },
    distractors: [
      {
        en: "Migrating a thread across cores requires recompiling its stack frames for a different instruction set",
        ar: "نقل خيط بين النوى يتطلب إعادة ترجمة إطارات مكدسه لتتوافق مع طقم تعليمات مختلف"
      },
      {
        en: "Linux and Windows only allow one physical core to access main DRAM at a time via a single hardware bus",
        ar: "تسمح أنظمة Linux و Windows لنواة فيزيائية واحدة فقط بالوصول إلى DRAM في كل لحظة عبر ناقل وحيد"
      },
      {
        en: "Processor affinity prevents deadlocks automatically because threads pinned to one core cannot acquire mutexes",
        ar: "تمنع ألفة المعالج الجمود تلقائيا لأن الخيوط المثبتة على نواة واحدة لا تستطيع حجز الأقفال"
      }
    ],
    explanation: {
      en: "Each core holds private L1/L2 caches; moving a thread to another core invalidates its warm cache footprint and forces slow reloads from L3 or RAM.",
      ar: "كل نواة تمتلك ذاكرة كاش L1/L2 خاصة، وعند نقل الخيط لنواة أخرى يفقد محتوى الكاش الساخن ويضطر لإعادة جلبه ببطء."
    }
  },

  // unit-os-synchronization: sess-os-sync-critical-section (2)
  {
    id: "V2-T2-015",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "operating-systems",
    topic: "Critical Section",
    subtopic: "Mutual Exclusion",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What does the Mutual Exclusion requirement strictly guarantee for processes sharing a Critical Section?",
      ar: "ماذا يضمن شرط الاستبعاد المتبادل (Mutual Exclusion) بدقة للعمليات التي تتشارك مقطعا حرجا (Critical Section)؟"
    },
    correct: {
      en: "At most one process or thread may execute inside that critical section at any instant",
      ar: "لا يُسمح لأكثر من عملية أو خيط واحد بالتنفيذ داخل ذلك المقطع الحرج في أي لحظة"
    },
    distractors: [
      {
        en: "Every waiting thread is guaranteed to enter the critical section in exact FIFO arrival order",
        ar: "يضمن كل خيط منتظر دخول المقطع الحرج بترتيب وصوله الدقيق وفق FIFO"
      },
      {
        en: "Threads executing outside their critical sections are still blocked whenever another thread holds any lock",
        ar: "تتوقف الخيوط العاملة خارج مقاطعها الحرجة تلقائيا طالما يوجد خيط آخر يحمل أي قفل"
      },
      {
        en: "Shared variables inside the critical section are automatically flushed to non-volatile SSD blocks on exit",
        ar: "تُحفظ المتغيرات المشتركة داخل المقطع الحرج تلقائيا على وحدات SSD عند الخروج منه"
      }
    ],
    explanation: {
      en: "Mutual Exclusion forbids simultaneous entry into the critical section protecting shared state; fairness/ordering falls under Bounded Waiting.",
      ar: "يمنع الاستبعاد المتبادل تداخل خيطين داخل المقطع الحرج في الوقت ذاته، بينما يخص الترتيب وعدم التأجيل الأبدي شرط الانتظار المحدود."
    }
  },
  {
    id: "V2-T2-016",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "operating-systems",
    topic: "Critical Section",
    subtopic: "Peterson's Algorithm & Reordering",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why can a textbook software implementation of Peterson's two-thread lock fail on modern multi-core CPUs unless explicit memory fences are used?",
      ar: "لماذا قد تفشل خوارزمية بيترسون البرمجية التقليدية لقفل خيطين على المعالجات الحديثة متعددة النوى ما لم تُضف حواجز ذاكرة (Memory Fences)؟"
    },
    correct: {
      en: "CPU store buffers and compiler reordering can make one core observe `turn` or `flag` updates out of program order",
      ar: "مخازن الكتابة في المعالج وإعادة ترتيب المترجم قد تجعل نواة أخرى ترى تحديثات `flag` و `turn` بغير ترتيب البرنامج"
    },
    distractors: [
      {
        en: "Modern x86 and ARM CPUs disallow boolean arrays from being shared across threads without kernel syscalls",
        ar: "تمنع معماريات x86 و ARM الحديثة مشاركة المصفوفات المنطقية بين الخيوط دون نداء نظام"
      },
      {
        en: "Peterson's algorithm assumes both threads execute on the exact same hardware thread simultaneously via Hyper-Threading",
        ar: "تفترض خوارزمية بيترسون أن الخيطين يعملان على خيط عتادي واحد في اللحظة ذاتها عبر Hyper-Threading"
      },
      {
        en: "Hardware caches drop integer `turn` assignments randomly whenever two cores share an L3 bus",
        ar: "تسقط ذاكرة الكاش تعيينات المتغير الصحيح `turn` عشوائيا كلما تشاركت نواتان ناقل L3"
      }
    ],
    explanation: {
      en: "Peterson's correctness relies on sequential consistency; hardware store-load reordering lets both cores read stale `flag` values and enter the critical section together.",
      ar: "تفترض خوارزمية بيترسون الترتيب التسلسلي للذاكرة، ولكن إعادة ترتيب القراءة والكتابة في المعالجات الحديثة قد تسمح بدخول الخيطين معا دون حواجز ذاكرة."
    }
  },

  // unit-os-synchronization: sess-os-sync-mutex-atomics (2)
  {
    id: "V2-T2-017",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "operating-systems",
    topic: "Locks & Atomics",
    subtopic: "Single-Core Spinlock Hazard",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is holding a busy-waiting Spinlock across a non-preemptive execution path fatal on a single-core (uniprocessor) CPU?",
      ar: "لماذا يؤدي استخدام قفل الدوران النشط (Spinlock) في مسار غير استباقي على معالج أحادي النواة إلى شلل فوري؟"
    },
    correct: {
      en: "The spinning waiter monopolizes the only CPU core, so the lock holder can never run to release it",
      ar: "يستحوذ الخيط المنتظر بالدوران على النواة الوحيدة، فلا يجد مالك القفل فرصة للتنفيذ وإطلاق القفل"
    },
    distractors: [
      {
        en: "Single-core CPUs lack the `LOCK` bus prefix, causing every atomic Test-and-Set opcode to raise an illegal-instruction fault",
        ar: "تفتقر المعالجات أحادية النواة إلى تعليمة Test-and-Set الذرية مما يسبب خطأ تعليمة غير صالحة"
      },
      {
        en: "Spinlocks automatically disable RAM refresh cycles on uniprocessors until the `while` loop terminates",
        ar: "تعطل أقفال الدوران دورات إنعاش ذاكرة RAM على المعالجات أحادية النواة حتى تنتهي حلقة الانتظار"
      },
      {
        en: "A uniprocessor kernel converts every spinlock into a recursive semaphore that increments without upper bound",
        ar: "تحول النواة أحادية النواة كل قفل دوران إلى سيمافور متكرر يتزايد بلا حد أعلى"
      }
    ],
    explanation: {
      en: "Spinlocks rely on another core (or preemption) making forward progress while one core spins; on a single non-preemptive core, spinning guarantees deadlock.",
      ar: "تعتمد أقفال الدوران على وجود نواة أخرى أو استباق يسمح لمالك القفل بالاستمرار؛ أما في نواة واحدة دون استباق فالدوران يوقف النظام تماما."
    }
  },
  {
    id: "V2-T2-018",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "operating-systems",
    topic: "Locks & Atomics",
    subtopic: "Futex & Hybrid Mutexes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a modern hybrid mutex (such as a Linux `futex`) achieve both low uncontended overhead and zero busy-waiting under long contention?",
      ar: "كيف يحقق القفل الهجين الحديث (مثل `futex` في Linux) سرعة عالية عند غياب التنافس وتجنب الدوران المهدر عند طول الانتظار؟"
    },
    correct: {
      en: "Tries fast user-space atomic CAS first, entering kernel sleep only upon contention",
      ar: "يحصل على القفل المتاح بتعليمة CAS ذرية في مساحة المستخدم، ولا يدخل النواة إلا عند التنافس"
    },
    distractors: [
      {
        en: "Issues two synchronous blocking `read()` & `write()` kernel traps even with zero competing threads",
        ar: "يصدر نداءي نظام حاجزين في كل محاولة قفل حتى عندما لا يوجد أي خيط آخر ينافس على المورد"
      },
      {
        en: "It lowers the thread's nice value to `-20` during contention so the scheduler skips saving its CPU registers",
        ar: "يخفض أولوية الخيط أثناء التنافس كي يتخطى المجدول حفظ مسجلات المعالج الخاصة به"
      },
      {
        en: "It pins the mutex variable inside GPU shared memory where warp schedulers serialize threads automatically",
        ar: "يثبت متغير القفل داخل ذاكرة GPU المشتركة حيث ترتب وحدة الجدولة الخيوط تلقائيا"
      }
    ],
    explanation: {
      en: "In the common uncontended case, a `futex` stays completely in user space (one atomic instruction); only on contention does it trap to sleep on a kernel wait queue.",
      ar: "في الحالة الشائعة دون تنافس يكفي فحص ذري واحد في مساحة المستخدم دون نداء نواة، وعند التنافس فقط ينام الخيط في طابور النواة."
    }
  },

  // unit-os-synchronization: sess-os-sync-semaphores-classic (2)
  {
    id: "V2-T2-019",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "operating-systems",
    topic: "Classic Synchronization",
    subtopic: "Readers-Writers Problem",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In the First Readers-Writers semaphore solution, why does only the FIRST arriving reader execute `wait(rw_mutex)` and only the LAST exiting reader execute `signal(rw_mutex)`?",
      ar: "في الحل الأول لمشكلة القراء والكتاب (Readers-Writers) بالسيمافورات، لماذا ينفذ أول قارئ يدخل فقط `wait(rw_mutex)` وآخر قارئ يخرج فقط `signal(rw_mutex)`؟"
    },
    correct: {
      en: "Multiple readers can read simultaneously while still locking out writers until `read_count` drops to zero",
      ar: "ليتمكن عدة قراء من القراءة معا مع إبقاء الكتاب محجوبين حتى يعود عداد القراء `read_count` إلى الصفر"
    },
    distractors: [
      {
        en: "So that each reader modifies `read_count` without holding any mutex around the counter increment itself",
        ar: "كي يعدل كل قارئ العداد `read_count` مباشرة دون الحاجة لأي قفل حماية حول زيادة العداد نفسها"
      },
      {
        en: "Because binary semaphores automatically convert into read-only memory pages after the first `wait()` completes",
        ar: "لأن السيمافور الثنائي يتحول تلقائيا إلى صفحة ذاكرة للقراءة فقط بعد انتهاء أول عملية `wait()`"
      },
      {
        en: "To guarantee that waiting writers always preempt active readers immediately in the middle of reading",
        ar: "لضمان أن يقطع الكتاب المنتظرون القراء النشطين فورا في منتصف عملية القراءة"
      }
    ],
    explanation: {
      en: "Readers do not conflict with each other. The first reader locks `rw_mutex` against writers; subsequent readers increment `read_count` (protected by `mutex`) and share access until the last reader unlocks `rw_mutex`.",
      ar: "القراء لا يتعارضون معا؛ لذا يحجز أول قارئ القفل لمنع الكتاب، ويتشارك الباقون القراءة حتى يفرجه آخر قارئ خارج."
    }
  },
  {
    id: "V2-T2-020",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "operating-systems",
    topic: "Semaphores",
    subtopic: "Execution Ordering",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How can a semaphore `s` initialized to `0` enforce that statement `B` in Thread 2 executes strictly AFTER statement `A` in Thread 1?",
      ar: "كيف يضمن سيمافور `s` مهيأ بقيمة `0` أن تُنفذ العبارة `B` في الخيط 2 بعد انتهاء العبارة `A` في الخيط 1 حتما؟"
    },
    correct: {
      en: "Thread 1 executes `A; signal(s);` and Thread 2 executes `wait(s); B;`",
      ar: "ينفذ الخيط 1: `A; signal(s);` وينفذ الخيط 2: `wait(s); B;`"
    },
    distractors: [
      {
        en: "Thread 1 executes `wait(s); A;` and Thread 2 executes `B; signal(s);` so both block symmetrically first",
        ar: "ينفذ الخيط 1: `wait(s); A;` وينفذ الخيط 2: `B; signal(s);` ليتوقفا بالتناظر أولا"
      },
      {
        en: "Both threads call `wait(s)` before `A` and `B`, relying on the OS scheduler to wake Thread 1 first",
        ar: "يستدعي الخيطان `wait(s)` قبل `A` و `B` اعتمادا على إيقاظ المجدول للخيط 1 أولا"
      },
      {
        en: "Thread 1 initializes `s` to `2` and Thread 2 spins until `s` overflows back to zero",
        ar: "يهيئ الخيط 1 السيمافور بالقيمة `2` ويدور الخيط 2 في حلقة حتى يعود العداد إلى الصفر"
      }
    ],
    explanation: {
      en: "Because `s` starts at `0`, if Thread 2 reaches `wait(s)` early it blocks until Thread 1 finishes `A` and calls `signal(s)`, guaranteeing `A` happens-before `B`.",
      ar: "لأن `s` يبدأ من `0`، يتوقف الخيط 2 عند `wait(s)` إذا وصل مبكرا ولا يتابع لتنفيذ `B` إلا بعد أن يطلق الخيط 1 الإشارة إثر إنهاء `A`."
    }
  },

  // unit-os-deadlocks: sess-os-dl-coffman-rag (2)
  {
    id: "V2-T2-021",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "operating-systems",
    topic: "Deadlocks",
    subtopic: "Deadlock vs Starvation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What fundamentally differentiates Deadlock from Starvation?",
      ar: "ما الفرق الأساسي بين الجمود (Deadlock) والمجاعة (Starvation)؟"
    },
    correct: {
      en: "Deadlocked threads wait cyclically forever; starved threads are ready to run when granted turns",
      ar: "الخيوط في الجمود تنتظر بعضها للأبد؛ الخيط الجائع مستعد للعمل لو نال دورا بالجدولة"
    },
    distractors: [
      {
        en: "Deadlock occurs strictly inside disk drivers, whereas starvation only happens in network TCP buffers",
        ar: "يحدث الجمود حصرا في تعريفات الأقراص بينما تقع المجاعة فقط في مخازن شبكة TCP"
      },
      {
        en: "Starvation breaks all four Coffman conditions simultaneously, whereas deadlock requires only Mutual Exclusion",
        ar: "تكسر المجاعة شروط كوفمان الأربعة معا بينما يكتفي الجمود بشرط الاستبعاد المتبادل فقط"
      },
      {
        en: "Deadlock always resolves automatically within two timer quanta, whereas starvation crashes the motherboard",
        ar: "يُحل الجمود تلقائيا خلال شريحتين زمنيتين بينما تؤدي المجاعة لتعطل اللوحة الأم"
      }
    ],
    explanation: {
      en: "In deadlock, no member of the waiting cycle can ever proceed without external intervention; in starvation, progress is possible in principle but unfair policies keep bypassing a thread.",
      ar: "في الجمود تستحيل مواصلة التنفيذ دون تدخل خارجي لأن كل طرف ينتظر الآخر، أما في المجاعة فالعملية جاهزة لكن السياسة الظالمة تؤجلها باستمرار."
    }
  },
  {
    id: "V2-T2-022",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "operating-systems",
    topic: "Deadlocks",
    subtopic: "Single-Instance RAG Cycle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a Resource Allocation Graph (RAG) where EVERY resource type has exactly one instance, what does the existence of a directed cycle mean?",
      ar: "في رسم تخصيص الموارد (RAG) حيث يملك كل نوع مورد نسخة واحدة فقط، على ماذا يدل وجود دورة موجهة (Cycle)؟"
    },
    correct: {
      en: "A deadlock is both necessary and sufficient - the cycle proves a deadlock exists",
      ar: "شرط لازم وكاف - وجود الدورة يثبت وقوع الجمود يقينا"
    },
    distractors: [
      {
        en: "Deadlock is impossible because single-instance resources automatically preempt themselves when a cycle forms",
        ar: "الجمود مستحيل لأن الموارد وحيدة النسخة تنتزع نفسها تلقائيا بمجرد تشكل دورة"
      },
      {
        en: "A cycle merely indicates high CPU utilization and never blocks processes unless instance counts exceed two",
        ar: "تشير الدورة فقط إلى ارتفاع استهلاك المعالج ولا تعطل العمليات إلا إذا تجاوز عدد النسخ اثنتين"
      },
      {
        en: "The OS can resolve the cycle without killing any process simply by reversing the direction of every assignment edge",
        ar: "تستطيع النواة حل الدورة دون إنهاء أي عملية بمجرد عكس اتجاه أسهم التخصيص"
      }
    ],
    explanation: {
      en: "With one instance per resource, every process in the cycle waits on a resource exclusively held by the next process in the cycle, with no alternate instance available to break the wait.",
      ar: "مع وجود نسخة واحدة فقط لكل مورد، ينتظر كل طرف موردا محجوزا بالكامل عند الطرف التالي في الدورة دون أي نسخة بديلة تفك الانتظار."
    }
  },

  // unit-os-deadlocks: sess-os-dl-prevention-banker (3)
  {
    id: "V2-T2-023",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "operating-systems",
    topic: "Deadlock Prevention",
    subtopic: "Breaking Hold and Wait",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Requiring every process to request and acquire all its needed resources atomically before beginning execution prevents deadlock by negating which Coffman condition?",
      ar: "إلزام كل عملية بطلب وحجز جميع مواردها المطلوبة دفعة واحدة قبل بدء التنفيذ يمنع الجمود عبر كسر أي شرط من شروط كوفمان؟"
    },
    correct: {
      en: "Hold and Wait",
      ar: "الاحتجاز والانتظار (Hold and Wait)"
    },
    distractors: [
      {
        en: "Mutual Exclusion (since multiple processes now share the same non-shareable printer simultaneously)",
        ar: "الاستبعاد المتبادل (لأن عدة عمليات تتشارك الطابعة غير القابلة للمشاركة في الوقت نفسه)"
      },
      {
        en: "Preemptive Priority Inversion across multi-level kernel scheduler queues",
        ar: "انعكاس الأولوية الاستباقي عبر طوابير المجدول متعددة المستويات"
      },
      {
        en: "Time Quantum Exhaustion during interactive user-space system calls",
        ar: "استنفاد الشريحة الزمنية أثناء نداءات النظام التفاعلية"
      }
    ],
    explanation: {
      en: "If a process holds zero resources while waiting for its full set (or releases held ones before requesting more), it can never hold one resource while blocked on another.",
      ar: "عندما لا تحتفظ العملية بأي مورد أثناء انتظار بقية مواردها، ينتفي شرط الاحتجاز والانتظار فلا يقع الجمود."
    }
  },
  {
    id: "V2-T2-024",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "operating-systems",
    topic: "Banker's Algorithm",
    subtopic: "Safety Sequence Check",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Banker's Algorithm with `Available = (3, 2)`, suppose `P0` has `Alloc=(1,0), Need=(4,2)`, `P1` has `Alloc=(2,1), Need=(2,1)`, and `P2` has `Alloc=(0,1), Need=(3,3)`. Which process can be scheduled first in a Safe Sequence?",
      ar: "في خوارزمية المصرفي مع `Available = (3, 2)`، إذا كان `P0: Alloc=(1,0), Need=(4,2)` و `P1: Alloc=(2,1), Need=(2,1)` و `P2: Alloc=(0,1), Need=(3,3)`، أي عملية يمكن تشغيلها أولا في تسلسل آمن؟"
    },
    correct: {
      en: "P1 only, raising Available to (5, 3) so P0 and P2 can finish afterward",
      ar: "P1 فقط، مما يرفع المتاح إلى (5, 3) ليتمكن P0 و P2 من الإكمال بعدها"
    },
    distractors: [
      {
        en: "P0 only, because its second resource need of 2 fits inside Available[1] = 2",
        ar: "P0 فقط لأن حاجته من المورد الثاني (2) تطابق المتاح الثاني (2)"
      },
      {
        en: "P2 first, because it currently holds the smallest total allocation across both resources",
        ar: "P2 أولا لأنه يحجز حاليا أصغر مجموع تخصيص عبر الموردين"
      },
      {
        en: "None of them; the system is already in an unsafe deadlocked state",
        ar: "لا أحد؛ النظام بالفعل في حالة غير آمنة وفيه جمود"
      }
    ],
    explanation: {
      en: "Check `Need <= Available (3, 2)`: `P0 (4,2)` fails (`4 > 3`), `P2 (3,3)` fails (`3 > 2`), only `P1 (2,1) <= (3,2)` succeeds. After `P1` completes, `Work = (3,2) + (2,1) = (5,3)`, which satisfies both `P0` and `P2`.",
      ar: "بمقارنة الحاجة بالمتاح `(3, 2)` نجد أن `P1 (2, 1)` هي الوحيدة المتوافقة؛ وبعد إنهائها يصبح المتاح `(5, 3)` فيكفي لإكمال `P0` و `P2` بأمان."
    }
  },
  {
    id: "V2-T2-025",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "operating-systems",
    topic: "Deadlock Avoidance",
    subtopic: "Safe vs Unsafe State",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Deadlock Avoidance, what does entering an 'unsafe' state imply?",
      ar: "في تجنب الجمود (Deadlock Avoidance)، ماذا يعني دخول النظام في حالة 'غير آمنة' (Unsafe State)؟"
    },
    correct: {
      en: "OS loses any guaranteed safe finish sequence across max claims (not yet deadlocked)",
      ar: "لم يعد النظام يضمن تسلسل إكمال آمنا للحد الأقصى، لكن الاختناق لم يقع حتما بعد"
    },
    distractors: [
      {
        en: "Every active runnable process is instantaneously deadlocked at that cycle and must be killed right away",
        ar: "جميع العمليات الجارية دخلت فعلا في جمود تام في تلك الدورة ويجب على النواة قتلها وإنهاؤها فورا"
      },
      {
        en: "The system has broken Mutual Exclusion, allowing two threads to corrupt the same hardware mutex simultaneously",
        ar: "لقد كسر النظام شرط الاستبعاد المتبادل مما يسمح لخيطين بإفساد نفس القفل العتادي في آن واحد"
      },
      {
        en: "Banker's Algorithm switches to Round Robin preemption to force-release held disk files from processes",
        ar: "تتحول خوارزمية المصرفي إلى Round Robin لنزع الملفات المحتجزة قسرا من العمليات"
      }
    ],
    explanation: {
      en: "Unsafe states are a superset of deadlocked states: if processes release resources early without requesting their declared maximums, the system may still finish without deadlocking.",
      ar: "الحالة غير الآمنة أوسع من الجمود؛ فهي تعني وجود خطر جمود إذا طلبت العمليات حدها الأقصى، لكنها قد تمر بسلام إذا حررت مواردها قبل ذلك."
    }
  },

  // unit-os-memory-management: sess-os-mm-segmentation (1)
  {
    id: "V2-T2-026",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "operating-systems",
    topic: "Memory Management",
    subtopic: "External vs Internal Fragmentation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does variable-length Segmentation suffer from External Fragmentation while pure fixed-size Paging avoids it?",
      ar: "لماذا يعاني التجزئة المتغيرة الطول (Segmentation) من التشتت الخارجي (External Fragmentation) بينما يتفاداه التصفح ثابت الحجم (Paging)؟"
    },
    correct: {
      en: "Variable segments leave non-contiguous free holes too small for new segments, whereas any free frame fits any page",
      ar: "تترك القطع المتغيرة فجوات حرة متناثرة قد تصغر عن القطع الجديدة، بينما يصلح أي إطار حر لأي صفحة"
    },
    distractors: [
      {
        en: "Paging stores every user array inside CPU L3 cache lines so physical RAM frames never remain unallocated",
        ar: "يخزن التصفح جميع مصفوفات المستخدم داخل أسطر الكاش L3 فلا تبقى إطارات الذاكرة الفعلية غير مخصصة أبدا"
      },
      {
        en: "Segmentation disables virtual addresses completely and forces compilers to emit contiguous 64 MB blocks",
        ar: "يعطل التجزئة العناوين الافتراضية كليا ويجبر المترجمات على إخراج كتل متجاورة بحجم 64 ميغابايت"
      },
      {
        en: "Paging automatically compacts physical RAM every 10 ms inside the hardware MMU without OS involvement",
        ar: "يقوم التصفح بضغط الذاكرة الفعلية تلقائيا كل 10 مللي ثانية داخل وحدة MMU دون تدخل نظام التشغيل"
      }
    ],
    explanation: {
      en: "Because all pages and frames have identical fixed size (e.g., 4 KB), non-contiguous free frames can always be allocated to a process; variable segments require contiguous runs of physical RAM.",
      ar: "تساوي أحجام الصفحات والإطارات يسمح بتوزيع الصفحات على أي إطارات حرة متفرقة، بعكس القطع التي تتطلب مساحات متصلة من الذاكرة."
    }
  },

  // unit-os-virtual-memory: sess-os-vm-paging-tables (1)
  {
    id: "V2-T2-027",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "operating-systems",
    topic: "Paging & Page Tables",
    subtopic: "Page Table Size Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A 32-bit virtual address space uses 4 KB (`2^12` bytes) pages, and each Page Table Entry (PTE) is 4 bytes. How much memory does a single-level flat page table require for ONE process?",
      ar: "في فضاء عناوين افتراضي بحجم 32 بت وصفحات بحجم 4 كيلوبايت (`2^12` بايت) وحجم مدخل جدول الصفحات (PTE) يساوي 4 بايت، كم يبلغ حجم جدول الصفحات الأحادي لعملية واحدة؟"
    },
    correct: {
      en: "4 MB",
      ar: "4 ميغابايت"
    },
    distractors: [
      {
        en: "4 KB (because only one page frame is allocated to store all active virtual mappings)",
        ar: "4 كيلوبايت (لأنه يُخصص إطار صفحة واحد فقط لتخزين جميع تعيينات العناوين النشطة)"
      },
      {
        en: "1 MB",
        ar: "1 ميغابايت"
      },
      {
        en: "16 MB (multiplying 2^22 pages by 4-byte physical bus addresses)",
        ar: "16 ميغابايت (بضرب 2^22 صفحة في عناوين ناقل فيزيائي بحجم 4 بايت)"
      }
    ],
    explanation: {
      en: "Number of virtual pages = `2^32 / 2^12 = 2^20` (1,048,576 entries). Multiplying `2^20` entries by `4` bytes per PTE yields `4 * 2^20` bytes = `4 MB` per process.",
      ar: "عدد الصفحات الافتراضية = `2^32 / 2^12 = 2^20` مدخل، وبضربها في 4 بايت لكل مدخل ينتج `4 * 2^20` بايت أي `4 MB` لكل عملية."
    }
  },

  // unit-os-virtual-memory: sess-os-vm-tlb-faults (2)
  {
    id: "V2-T2-028",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "operating-systems",
    topic: "TLB & Address Translation",
    subtopic: "TLB Flush vs ASID",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why must the OS either flush non-global TLB entries or tag them with an Address Space Identifier (ASID) on a process context switch?",
      ar: "لماذا يجب على نظام التشغيل إما مسح مدخلات TLB غير العامة أو تمييزها بمعرف فضاء العناوين (ASID) عند التبديل بين عمليتين؟"
    },
    correct: {
      en: "Different processes reuse identical virtual addresses pointing to distinct RAM frames; stale entries leak/corrupt",
      ar: "تعيد العمليات نفس العناوين الافتراضية لإطارات مختلفة، فبقاء المدخلات القديمة يفسد القراءة والكتابة"
    },
    distractors: [
      {
        en: "The TLB physically stores the actual 4 KB data payload of each page and would otherwise leak heap strings across users",
        ar: "يخزن TLB محتوى البيانات الفعلي بحجم 4 كيلوبايت لكل صفحة وقد يسرب نصوص الذاكرة بين المستخدمين"
      },
      {
        en: "Flushing the TLB resets the CPU clock counter so the newly scheduled process receives a fresh Round Robin quantum",
        ar: "مسح TLB يعيد ضبط عداد ساعة المعالج كي تحصل العملية الجديدة على شريحة Round Robin كاملة"
      },
      {
        en: "Without an ASID tag, the disk DMA engine writes filesystem metadata directly over user-space stack frames",
        ar: "بدون وسم ASID يكتب محرك DMA للقرص بيانات نظام الملفات فوق إطارات مكدس المستخدم"
      }
    ],
    explanation: {
      en: "Virtual address `0x400000` in Process A maps to a completely different physical frame than `0x400000` in Process B; ASIDs let both translations coexist safely in the TLB.",
      ar: "العنوان الافتراضي نفسه يترجم لإطار فيزيائي مختلف في كل عملية، لذا تمنع وسوم ASID أو مسح TLB استخدام ترجمة خاطئة لعملية سابقة."
    }
  },
  {
    id: "V2-T2-029",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "operating-systems",
    topic: "Page Faults",
    subtopic: "Minor vs Major Page Fault",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What distinguishes a Minor (Soft) Page Fault from a Major (Hard) Page Fault?",
      ar: "ما الذي يميز خطأ الصفحة الثانوي (Minor Page Fault) عن خطأ الصفحة الرئيسي (Major Page Fault)؟"
    },
    correct: {
      en: "A minor fault resolves without disk I/O because the page already sits in RAM, whereas a major fault requires reading from disk",
      ar: "خطأ الصفحة الثانوي يُحل دون قراءة من القرص لأن الصفحة موجودة في RAM أصلا، بينما الرئيسي يتطلب جلبها من القرص"
    },
    distractors: [
      {
        en: "A minor fault terminates only the offending thread via `SIGSEGV`, whereas a major fault triggers an immediate kernel panic",
        ar: "ينهي الخطأ الثانوي الخيط المخطئ بإشارة `SIGSEGV` فقط، بينما يسبب الخطأ الرئيسي انهيار النواة كليا"
      },
      {
        en: "Minor faults happen exclusively on L1 cache misses, whereas major faults occur on L3 cache misses",
        ar: "تحدث الأخطاء الثانوية عند إخفاق كاش L1 فقط بينما تحدث الرئيسية عند إخفاق كاش L3"
      },
      {
        en: "A major fault updates only the TLB entry in 10 ns, while a minor fault re-formats the swap partition",
        ar: "يحدث الخطأ الرئيسي مدخل TLB فقط خلال 10 نانو ثانية بينما يعيد الثانوي تهيئة قسم التبديل"
      }
    ],
    explanation: {
      en: "Examples of minor faults include mapping a shared library page already loaded in the page cache or allocating a zero-filled anonymous page; major faults incur millisecond-scale storage I/O.",
      ar: "في الخطأ الثانوي تكون الصفحة في الذاكرة (مثل مكتبة مشتركة محملة أو صفحة جديدة) ويكفي تحديث جدول الصفحات، أما الخطأ الرئيسي فيتطلب إدخالا بطيئا من القرص."
    }
  },

  // unit-os-virtual-memory: sess-os-vm-replacement-thrashing (3)
  {
    id: "V2-T2-030",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "operating-systems",
    topic: "Page Replacement",
    subtopic: "Belady's Anomaly",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is Belady's Anomaly in virtual memory page replacement?",
      ar: "ما المقصود بشذوذ بيلادي (Belady's Anomaly) في خوارزميات استبدال الصفحات؟"
    },
    correct: {
      en: "Giving a process MORE physical frames can paradoxically cause MORE page faults under non-stack algorithms like FIFO",
      ar: "تخصيص إطارات ذاكرة أكثر للعملية قد يؤدي أحيانا إلى زيادة عدد أخطاء الصفحات في خوارزميات مثل FIFO"
    },
    distractors: [
      {
        en: "LRU replacement requires hardware timestamps that overflow every 64 frames and double TLB miss latency",
        ar: "تتطلب خوارزمية LRU أختاما زمنية عتادية تفيض كل 64 إطارا وتضاعف زمن إخفاق TLB"
      },
      {
        en: "Optimal (OPT) replacement incurs more page faults than FIFO whenever the reference string contains sequential array scans",
        ar: "تسجل الخوارزمية المثلى (OPT) أخطاء صفحات أكثر من FIFO عند مسح المصفوفات المتسلسل"
      },
      {
        en: "Increasing swap partition size shrinks the physical address bus width and triggers Segmentation Faults",
        ar: "توسيع قسم التبديل يقلص عرض ناقل العناوين الفيزيائية ويسبب أخطاء تجزئة"
      }
    ],
    explanation: {
      en: "Stack algorithms (like LRU and OPT) guarantee the inclusion property so more frames never cause more faults; FIFO lacks this property and exhibits Belady's Anomaly on strings like `1,2,3,4,1,2,5,1,2,3,4,5`.",
      ar: "خوارزميات المكدس مثل LRU و OPT تحافظ على خاصية الاحتواء فلا تزيد أخطاءها بزيادة الإطارات، بخلاف FIFO التي قد تزداد أخطاؤها عند إضافة إطار."
    }
  },
  {
    id: "V2-T2-031",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "operating-systems",
    topic: "Page Replacement",
    subtopic: "Clock / Second-Chance Algorithm",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does the Clock (Second-Chance) replacement algorithm approximate LRU cheaply in real OS kernels?",
      ar: "كيف تقرب خوارزمية الساعة (Clock / Second-Chance) سلوك LRU بتكلفة منخفضة في نوى أنظمة التشغيل الفعلية؟"
    },
    correct: {
      en: "A circular hand clears hardware Reference bits (`1 -> 0`) on scanned pages and evicts the first page found with bit `0`",
      ar: "يمسح مؤشر دائري بت المرجع العتادي (`1 -> 0`) عن الصفحات التي مر بها ويطرد أول صفحة يجد بتها `0`"
    },
    distractors: [
      {
        en: "It sorts all physical frames in a balanced binary search tree on every single CPU memory instruction",
        ar: "يرتب جميع الإطارات الفيزيائية داخل شجرة بحث ثنائية متوازنة عند كل تعليمة قراءة من الذاكرة"
      },
      {
        en: "It always evicts the lowest-numbered physical frame index regardless of whether the page was recently accessed",
        ar: "يطرد دائما الإطار ذا الرقم الفيزيائي الأصغر بغض النظر عن حداثة استخدام الصفحة"
      },
      {
        en: "It disables dirty-bit tracking on SSD swap pages so modified pages never need to be written back before eviction",
        ar: "يعطل تتبع بت التعديل على صفحات التبديل كي لا يحتاج النظام لكتابة الصفحات المعدلة قبل طردها"
      }
    ],
    explanation: {
      en: "Hardware sets the PTE Reference bit on access with zero OS overhead; the Clock sweep only runs when a victim frame is needed, giving recently referenced pages a second chance.",
      ar: "يضبط العتاد بت المرجع تلقائيا عند الوصول، وعند الحاجة لإطار بديل يدور مؤشر الساعة ليعطي الصفحات المستخدمة حديثا فرصة ثانية."
    }
  },
  {
    id: "V2-T2-032",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "operating-systems",
    topic: "Thrashing Control",
    subtopic: "Page-Fault Frequency (PFF)",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Under Page-Fault Frequency (PFF) frame allocation, what should the kernel do if a process's page-fault rate climbs above the upper threshold and no free frames remain?",
      ar: "تحت سياسة ضبط معدل أخطاء الصفحات (PFF)، ماذا يجب أن تفعل النواة إذا ارتفع معدل أخطاء عملية فوق الحد الأعلى ولم تتبق إطارات حرة؟"
    },
    correct: {
      en: "Suspend (swap out) a process to free frames for the active working sets instead of thrashing all processes",
      ar: "تعليق عملية وإخراجها مؤقتا لتحرير إطارات تكفي مجموعات العمل النشطة بدل انهيار النظام بالتخبط"
    },
    distractors: [
      {
        en: "Take frames away from the faulting process and give them to idle sleeping daemons to lower its fault rate",
        ar: "سحب إطارات إضافية من العملية المتعثرة ومنحها لعمليات نائمة لخفض معدل أخطائها"
      },
      {
        en: "Increase the Round Robin time quantum to 10 seconds so page faults complete synchronously inside L1 cache",
        ar: "رفع الشريحة الزمنية إلى 10 ثوان لتكتمل أخطاء الصفحات تزامنيا داخل كاش L1"
      },
      {
        en: "Disable the virtual memory MMU globally and merge all running processes into one shared flat heap",
        ar: "تعطيل وحدة MMU كليا ودمج جميع العمليات الجارية في فضاء ذاكرة مسطح واحد"
      }
    ],
    explanation: {
      en: "When total working-set demand exceeds physical RAM, adding more processes worsens thrashing; suspending one or more processes lets the remaining processes hold their working sets in RAM.",
      ar: "عندما يتجاوز مجموع متطلبات الذاكرة المتاحة، يؤدي تعليق بعض العمليات إلى تحرير إطارات تكفي بقية العمليات للعمل دون تخبط (Thrashing)."
    }
  },

  // unit-os-file-systems: sess-os-fs-files-dirs (3)
  {
    id: "V2-T2-033",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-files-dirs",
    domain: "operating-systems",
    topic: "File Systems",
    subtopic: "Inodes vs Directories",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a traditional Unix-like filesystem, where are a file's permissions, owner UID, size, and disk block pointers stored versus its human-readable filename?",
      ar: "في أنظمة الملفات الشبيهة بـ Unix، أين تُخزن صلاحيات الملف ومالكه وحجمه ومؤشرات كتله مقابل اسمه المقروء؟"
    },
    correct: {
      en: "Metadata and block pointers live in the inode, while the directory stores `(filename, inode_number)` pairs",
      ar: "تُحفظ البيانات الوصفية ومؤشرات الكتل في الـ inode، بينما يحوي الدليل أزواج `(اسم الملف، رقم inode)`"
    },
    distractors: [
      {
        en: "Both the full path string and all file data blocks are stored inline inside the parent directory's 512-byte boot sector",
        ar: "يُخزن المسار الكامل وجميع كتل بيانات الملف مباشرة داخل قطاع الإقلاع للدليل الأب بحجم 512 بايت"
      },
      {
        en: "Filenames are stored inside the kernel's per-process File Descriptor table, while permissions sit in the ELF executable header",
        ar: "تُخزن أسماء الملفات في جدول واصفات الملفات الخاص بالعملية بينما تقبع الصلاحيات في ترويسة الملف التنفيذي"
      },
      {
        en: "Each inode stores every hard link's full ASCII directory path so directories only contain raw timestamps",
        ar: "يحفظ كل inode المسار النصي الكامل لكل رابط صلب بينما تحتوي الأدلة على الأختام الزمنية فقط"
      }
    ],
    explanation: {
      en: "Separating names (in directory entries) from file identity/metadata (in the inode) allows multiple directory entries (hard links) to reference the same file cleanly.",
      ar: "فصل الأسماء في الأدلة عن هوية الملف وبياناته في الـ inode يسمح بوجود عدة أسماء (روابط صلبة) تشير إلى الملف نفسه بمرونة."
    }
  },
  {
    id: "V2-T2-034",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-files-dirs",
    domain: "operating-systems",
    topic: "File Systems",
    subtopic: "Path Resolution",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When an application calls `open(\"/var/log/app.log\", O_RDONLY)`, how does the filesystem locate the target file's inode?",
      ar: "عندما يستدعي تطبيق `open(\"/var/log/app.log\", O_RDONLY)`، كيف يعثر نظام الملفات على الـ inode الخاص بالملف المطلوب؟"
    },
    correct: {
      en: "It starts at the root inode (`/`) and traverses directory entries step by step (`var` -> `log` -> `app.log`)",
      ar: "يبدأ من الـ inode الجذر (`/`) ويتتبع مدخلات الأدلة خطوة بخطوة (`var` ثم `log` ثم `app.log`)"
    },
    distractors: [
      {
        en: "It computes a SHA-256 hash of the path string and indexes directly into a single flat sector array on disk",
        ar: "يحسب بصمة SHA-256 لنص المسار ليقفز مباشرة إلى مصفوفة قطاعات مسطحة على القرص"
      },
      {
        en: "It scans every data block on the partition sequentially until it matches the string `app.log` in file contents",
        ar: "يمسح كل كتل البيانات في القسم تسلسليا حتى يعثر على النص `app.log` داخل محتوى الملفات"
      },
      {
        en: "It asks the hardware MMU to translate the ASCII path into a physical disk cylinder number in one cycle",
        ar: "يطلب من وحدة MMU العتادية ترجمة المسار النصي إلى رقم أسطوانة القرص الفيزيائية في دورة واحدة"
      }
    ],
    explanation: {
      en: "Absolute path lookup begins at the known root directory inode (e.g., inode 2 in ext2/ext4) and resolves each path component sequentially (accelerated by the kernel dentry cache).",
      ar: "يبدأ تحليل المسار المطلق من رقم الـ inode المعروف للجذر ثم يقرأ كل دليل مرحليا للوصول إلى رقم الـ inode النهائي (مع تسريعه عبر كاش الأدلة)."
    }
  },
  {
    id: "V2-T2-035",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-files-dirs",
    domain: "operating-systems",
    topic: "File Systems",
    subtopic: "Journaling & Crash Consistency",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do journaling filesystems (such as ext4 or NTFS) log updates to a write-ahead journal before applying them to on-disk metadata structures?",
      ar: "لماذا تسجل أنظمة الملفات ذات السجل (مثل ext4 أو NTFS) التحديثات في سجل مسبق الكتابة (Journal) قبل تعديل بنى البيانات الوصفية على القرص؟"
    },
    correct: {
      en: "On crash, replaying the WAL restores metadata consistency in seconds, no full scan",
      ar: "عند الانقطاع المفاجئ يعيد السجل اتساق البيانات الوصفية خلال ثوان دون مسح القرص كله"
    },
    distractors: [
      {
        en: "Journal logs compress every user video clip 50% smaller before flashing onto physical SSD pages",
        ar: "تضغط كتابة السجل ملفات الفيديو كلها بنسبة النصف قبل تخزينها فعليا في شرائح القرص"
      },
      {
        en: "Journaling allows multiple processes to bypass OS file permissions without calling `chmod` or `open()`",
        ar: "يسمح السجل للعمليات بتجاوز صلاحيات الملفات دون استدعاء `chmod` أو `open()`"
      },
      {
        en: "It eliminates the need for RAM page caching by routing every `read()` syscall straight to the journal ring",
        ar: "يلغي الحاجة لذاكرة التخزين المؤقت في RAM عبر توجيه كل عمليات `read()` مباشرة إلى حلقة السجل"
      }
    ],
    explanation: {
      en: "A power failure mid-operation can leave bitmaps, inodes, and directories inconsistent; replaying committed journal transactions (or discarding uncommitted ones) makes recovery fast and atomic.",
      ar: "الانقطاع أثناء تعديل عدة بنيات مترابطة قد يترك القرص غير متسق؛ السجل يضمن استعادة التعديلات المكتملة وتجاهل الناقصة بسرعة فائقة."
    }
  },

  // unit-os-file-systems: sess-os-fs-allocation-inodes (2)
  {
    id: "V2-T2-036",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "operating-systems",
    topic: "Disk Allocation",
    subtopic: "Double-Indirect Inode Capacity",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "An inode uses 4 KB disk blocks and 4-byte block pointers (`1024` pointers per block). How much file data can ONLY its single `double-indirect` pointer address?",
      ar: "يستخدم inode كتلا بحجم 4 كيلوبايت ومؤشرات بحجم 4 بايت (`1024` مؤشر لكل كتلة). ما مقدار البيانات التي يعنونها المؤشر `مزدوج غير المباشر (Double-Indirect)` وحده؟"
    },
    correct: {
      en: "4 GB (1024 * 1024 blocks * 4 KB)",
      ar: "4 غيغابايت (1024 * 1024 كتلة * 4 كيلوبايت)"
    },
    distractors: [
      {
        en: "4 MB (addressing 1024 data blocks of 4 KB each through one indirection level)",
        ar: "4 ميغابايت (بعنونة 1024 كتلة بيانات بحجم 4 كيلوبايت عبر مستوى غير مباشر واحد)"
      },
      {
        en: "48 KB (matching the 12 direct pointers multiplied by 4 KB blocks)",
        ar: "48 كيلوبايت (مطابقا لـ 12 مؤشرا مباشرا مضروبة في كتل 4 كيلوبايت)"
      },
      {
        en: "4 TB (because double indirection multiplies 1024 cubed by 4 KB)",
        ar: "4 تيرابايت (لأن التوجيه المزدوج يضرب 1024 مكعب في 4 كيلوبايت)"
      }
    ],
    explanation: {
      en: "The double-indirect block holds `1024` pointers to single-indirect blocks, each holding `1024` data block pointers: `1024 * 1024 = 2^20` blocks * `4 KB (2^12 B)` = `2^32 B = 4 GB`.",
      ar: "تشير الكتلة مزدوجة التوجيه إلى `1024` كتلة مفردة التوجيه، وكل منها تشير إلى `1024` كتلة بيانات: `1024 * 1024 * 4 KB = 4 GB`."
    }
  },
  {
    id: "V2-T2-037",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "operating-systems",
    topic: "Disk Allocation",
    subtopic: "Contiguous Allocation Growth",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What major practical drawback makes strict Contiguous Disk Allocation poorly suited for general-purpose files that grow unpredictably?",
      ar: "ما العيب العملي الرئيسي الذي يجعل التخصيص المتجاور الصارم (Contiguous Allocation) غير مناسب للملفات العامة التي ينمو حجمها بشكل غير متوقع؟"
    },
    correct: {
      en: "Adjacent trailing blocks may already be occupied, forcing costly relocation and causing external fragmentation",
      ar: "الكتل المجاورة اللاحقة قد تكون محجوزة لملفات أخرى، مما يفرض نقل الملف كليا ويسبب تشتتا خارجيا"
    },
    distractors: [
      {
        en: "Sequential reads under contiguous allocation require O(n) pointer chasing across scattered disk cylinders",
        ar: "تتطلب القراءة المتسلسلة في التخصيص المتجاور تتبع مؤشرات O(n) عبر أسطوانات قرص متفرقة"
      },
      {
        en: "Contiguous files cannot store more than 12 blocks because directories lack space for an indirect pointer",
        ar: "لا تستطيع الملفات المتجاورة تخزين أكثر من 12 كتلة لأن الأدلة تفتقر لمساحة مؤشر غير مباشر"
      },
      {
        en: "It prevents the kernel from caching file blocks in RAM because disk blocks lack unique numeric addresses",
        ar: "يمنع النواة من تخزين كتل الملف مؤقتا في RAM لأن الكتل لا تملك عناوين رقمية فريدة"
      }
    ],
    explanation: {
      en: "Contiguous allocation excels at fast sequential and random reads (`start + offset`), but dynamic file growth fails whenever the next adjacent disk block belongs to another file.",
      ar: "يتفوق التخصيص المتجاور في سرعة القراءة العشوائية والمتسلسلة، لكنه يعاني عند نمو الملفات إذا كانت المساحة المجاورة مشغولة فيضطر لنقل الملف."
    }
  },

  // =========================================================================
  // NETWORKING TOPUPS (17 questions)
  // =========================================================================

  // unit-networking-protocols: sess-net-osi-tcpip (2)
  {
    id: "V2-T2-038",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "networking",
    topic: "Protocol Layering",
    subtopic: "Encapsulation Order",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When a web server sends an HTTP payload over TCP/IP and Ethernet, in what order are protocol headers wrapped around the data as it moves down the stack?",
      ar: "عندما يرسل خادم ويب بيانات HTTP عبر TCP/IP و Ethernet، بأي ترتيب تُغلف البيانات بالترويسات أثناء نزولها عبر الطبقات؟"
    },
    correct: {
      en: "TCP header -> IP header -> Ethernet frame header (plus FCS trailer)",
      ar: "ترويسة TCP ثم ترويسة IP ثم ترويسة إطار Ethernet (مع ذيل التدقيق FCS)"
    },
    distractors: [
      {
        en: "Ethernet frame header -> IP header -> TCP header -> HTTP payload placed outermost on the wire",
        ar: "ترويسة Ethernet ثم IP ثم TCP بحيث يكون محتوى HTTP هو الغلاف الخارجي على السلك"
      },
      {
        en: "IP header -> TCP header -> TLS record -> Ethernet header added only after passing through the first router",
        ar: "ترويسة IP ثم TCP ثم TLS، وتُضاف ترويسة Ethernet فقط بعد عبور أول موجه"
      },
      {
        en: "TCP and IP headers are stripped before transmission and reconstructed from DNS records at the receiver",
        ar: "تُزال ترويستا TCP و IP قبل الإرسال ويُعاد بناؤهما من سجلات DNS عند المستقبل"
      }
    ],
    explanation: {
      en: "Encapsulation wraps inner application data with Transport (TCP), then Network (IP), then Link-layer framing (Ethernet header and trailer) before physical transmission.",
      ar: "التغليف يبدأ من الأعلى للأسفل: تغلف بيانات التطبيق بترويسة النقل (TCP)، ثم الشبكة (IP)، ثم إطار الربط (Ethernet) قبل البث الفيزيائي."
    }
  },
  {
    id: "V2-T2-039",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "networking",
    topic: "Protocol Layering",
    subtopic: "Hop-by-Hop vs End-to-End Headers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Assuming no NAT, as an IP packet crosses three Layer 3 routers between client and server, which addresses change at every hop versus staying unchanged end-to-end?",
      ar: "بافتراض عدم وجود NAT، عند مرور حزمة IP عبر ثلاثة موجهات (Layer 3) بين العميل والخادم، أي العناوين يتغير عند كل قفزة وأيها يبقى ثابتا من البداية للنهاية؟"
    },
    correct: {
      en: "Source/Destination MAC addresses rewrite at every hop, while Source/Destination IP addresses stay end-to-end",
      ar: "تتغير عناوين MAC المصدر والوجهة عند كل قفزة، بينما تبقى عناوين IP المصدر والوجهة ثابتة من الطرف للطرف"
    },
    distractors: [
      {
        en: "Source/Destination IP addresses rewrite at every router hop, while Ethernet MAC addresses stay unchanged across the Internet",
        ar: "تتغير عناوين IP عند كل موجه بينما تبقى عناوين MAC ثابتة عبر الإنترنت بأكمله"
      },
      {
        en: "TCP source and destination port numbers are replaced by each router to match its local switch VLAN ID",
        ar: "تستبدل الموجهات أرقام منافذ TCP عند كل قفزة لتطابق رقم VLAN الخاص بالمبدل المحلي"
      },
      {
        en: "Neither MAC nor IP addresses change because routers forward frames directly at Layer 1 physical repeaters",
        ar: "لا تتغير عناوين MAC ولا IP لأن الموجهات تمرر الإطارات مباشرة على مستوى الطبقة الفيزيائية الأولى"
      }
    ],
    explanation: {
      en: "Routers strip the incoming Layer 2 frame, inspect the Layer 3 destination IP to pick the next hop, and wrap the IP packet in a fresh Layer 2 frame for that link.",
      ar: "يفك الموجه الإطار المحلي، ويقرأ عنوان IP النهائي لتحديد القفزة التالية، ثم يغلف الحزمة بإطار MAC جديد يناسب الوصلة التالية."
    }
  },

  // unit-net-datalink-switching: sess-net-arp-vlans (2)
  {
    id: "V2-T2-040",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "networking",
    topic: "Address Resolution Protocol",
    subtopic: "ARP Request vs Reply",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "On an Ethernet LAN, how are standard ARP Request and ARP Reply frames addressed at Layer 2?",
      ar: "في شبكة محلية Ethernet، كيف يتم توجيه إطاري طلب ARP والرد عليه على مستوى الطبقة الثانية (Layer 2)؟"
    },
    correct: {
      en: "ARP Request is broadcast (`FF:FF:FF:FF:FF:FF`) to the subnet, and ARP Reply is unicast to the requester's MAC",
      ar: "طلب ARP يكون بثا عاما (`FF:FF:FF:FF:FF:FF`) للشبكة المحلية، والرد يكون إرسالا أحاديا لعنوان MAC الطالب"
    },
    distractors: [
      {
        en: "Both ARP Request and ARP Reply are routed via UDP port 53 to the Internet's global root ARP server",
        ar: "يُرسل كل من طلب ARP والرد عليه عبر منفذ UDP 53 إلى خادم ARP الجذري العالمي على الإنترنت"
      },
      {
        en: "ARP Request is unicast to the target MAC address (already known), while ARP Reply is broadcast across all VLANs",
        ar: "يكون طلب ARP أحاديا لعنوان MAC الهدف، بينما يُبث الرد على جميع شبكات VLAN"
      },
      {
        en: "ARP frames carry a Layer 3 IPv4 header with TTL=255 so switches forward them across public WAN links",
        ar: "تحمل إطارات ARP ترويسة IPv4 بقيمة TTL=255 كي تمررها المبدلات عبر شبكات WAN العامة"
      }
    ],
    explanation: {
      en: "The sender does not yet know the target's MAC, so it broadcasts 'Who has IP X?'; only the owner replies directly (unicast) using the sender's MAC from the request.",
      ar: "لا يعرف المرسل عنوان MAC الهدف بعد، فيبث سؤالا للجميع؛ ويجيب صاحب الـ IP مباشرة بعنوان MAC أحادي الوجهة نحو المرسل."
    }
  },
  {
    id: "V2-T2-041",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "networking",
    topic: "Layer 2 Switching",
    subtopic: "MAC Learning & Unknown Unicast",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What action does a Layer 2 Ethernet switch take when a frame arrives on port 3 and the destination MAC address is NOT yet in its MAC table?",
      ar: "ماذا يفعل مبدل Ethernet من الطبقة الثانية عند وصول إطار على المنفذ 3 إذا لم يكن عنوان MAC الوجهة مسجلا بعد في جدول MAC لديه؟"
    },
    correct: {
      en: "Learns source MAC on port 3 and floods frame out all other active ports in that VLAN",
      ar: "يتعلم MAC المصدر بالمنفذ 3 ويغمر الإطار عبر كل المنافذ النشطة الأخرى في شبكة VLAN نفسها"
    },
    distractors: [
      {
        en: "Silently drops the Ethernet frame and generates an ICMP Destination Unreachable packet backward",
        ar: "يسقط إطار الإيثرنت فورا ويرسل حزمة ICMP تعذر الوصول نحو عنوان IP المصدر على الشبكة"
      },
      {
        en: "It queries an external BGP routing table over TCP port 179 to discover which switch port owns the MAC",
        ar: "يستعلم جدول توجيه BGP خارجيا عبر منفذ TCP 179 لمعرفة المنفذ المالك لعنوان MAC"
      },
      {
        en: "It buffers the frame permanently on disk and sends an ARP Request spoofing the destination MAC back out port 3",
        ar: "يحتجز الإطار دائما على القرص ويرسل طلب ARP ينتحل عنوان الوجهة عبر المنفذ 3"
      }
    ],
    explanation: {
      en: "Switches build their forwarding table passively from incoming source MACs and use unknown-unicast flooding (excluding the ingress port) until the destination responds.",
      ar: "يتعلم المبدل مواقع الأجهزة من عناوين المصدر الواردة، وعندما يجهل الوجهة يبث الإطار لبقية منافذ الـ VLAN باستثناء منفذ الدخول."
    }
  },

  // unit-net-transport-tcp-udp: sess-net-ports-udp (2)
  {
    id: "V2-T2-042",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "networking",
    topic: "UDP Transport",
    subtopic: "UDP Header Structure",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How large is a standard UDP header, and which four fields does it contain?",
      ar: "ما حجم ترويسة UDP القياسية، وما الحقول الأربعة التي تحتويها؟"
    },
    correct: {
      en: "8 bytes: Source Port, Destination Port, Length, and Checksum",
      ar: "8 بايت: منفذ المصدر، منفذ الوجهة، الطول، ومجموع التدقيق (Checksum)"
    },
    distractors: [
      {
        en: "20 bytes: Sequence Number, Acknowledgment Number, Receive Window, and SYN/FIN Control Flags",
        ar: "20 بايت: رقم التسلسل، رقم الإقرار، نافذة الاستقبال، وأعلام التحكم SYN/FIN"
      },
      {
        en: "12 bytes: Source IP, Destination IP, TTL Hop Limit, and Protocol Version Number",
        ar: "12 بايت: عنوان IP المصدر، عنوان IP الوجهة، حد القفزات TTL، ورقم إصدار البروتوكول"
      },
      {
        en: "4 bytes: Congestion Window Scale Factor and Congestion Avoidance Threshold",
        ar: "4 بايت: معامل تحجيم نافذة الازدحام وحد تجنب الازدحام"
      }
    ],
    explanation: {
      en: "UDP adds only an 8-byte header (four 16-bit fields: Source Port, Dest Port, Length, Checksum) on top of IP, compared to TCP's minimum 20-byte header.",
      ar: "تضيف UDP ترويسة خفيفة جدا من 8 بايت فقط (أربعة حقول كل منها 16 بت)، مقارنة بحد أدنى 20 بايت في ترويسة TCP."
    }
  },
  {
    id: "V2-T2-043",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "networking",
    topic: "Transport Demultiplexing",
    subtopic: "UDP 2-Tuple Socket",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Unlike connection-oriented TCP sockets (identified by a 4-tuple), how does a standard listening UDP server socket demultiplex datagrams from many clients arriving on port `53`?",
      ar: "بخلاف مقابس TCP المميزة برباعية (4-tuple)، كيف يوزع مقبس خادم UDP المنصت حزم البيانات الواردة من عدة عملاء على المنفذ `53`؟"
    },
    correct: {
      en: "By the destination `(IP, port)` 2-tuple, delivering datagrams from all clients to that same socket",
      ar: "وفقا لثنائية الوجهة `(IP, port)`، فتصل حزم جميع العملاء إلى المقبس نفسه"
    },
    distractors: [
      {
        en: "The OS kernel automatically runs a 3-way handshake per client and spawns a distinct connected socket for every packet",
        ar: "تجري النواة مصافحة ثلاثية تلقائيا لكل عميل وتنشئ مقبسا متصلا مستقلا لكل حزمة"
      },
      {
        en: "UDP demultiplexes strictly by Ethernet source MAC address, dropping datagrams that crossed any Layer 3 router",
        ar: "يوزع UDP الحزم بناء على عنوان MAC المصدر فقط ويسقط أي حزمة عبرت موجها من الطبقة الثالثة"
      },
      {
        en: "The server requires each client to send traffic to a different random destination port between `49152` and `65535`",
        ar: "يجبر الخادم كل عميل على الإرسال إلى منفذ وجهة عشوائي مختلف بين `49152` و `65535`"
      }
    ],
    explanation: {
      en: "A connectionless UDP socket is bound to a local `(dest_IP, dest_port)` pair; the server reads `(payload, client_addr)` via `recvfrom()` and uses `client_addr` to reply.",
      ar: "يرتبط مقبس UDP بثنائية الوجهة فقط، ويقرأ الخادم الحزم مع عنوان المرسل عبر `recvfrom()` ثم يستخدمه للرد."
    }
  },

  // unit-net-transport-tcp-udp: sess-net-tcp-handshake (1)
  {
    id: "V2-T2-044",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "networking",
    topic: "TCP Connection Management",
    subtopic: "SYN Flood & SYN Cookies",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How do SYN Cookies mitigate SYN-flood denial-of-service attacks on a TCP server?",
      ar: "كيف تحمي تقنية كعكات SYN (SYN Cookies) خادم TCP من هجمات إغراق SYN؟"
    },
    correct: {
      en: "Server encodes state cryptographically into `SYN+ACK` ISN and keeps zero RAM until final `ACK` arrives",
      ar: "تشفر النواة الحالة في رقم تسلسل `SYN+ACK` ولا تحجز ذاكرة إلا عند وصول `ACK` الأخير"
    },
    distractors: [
      {
        en: "The server embeds an HTTP browser cookie inside the Ethernet preamble to block spoofed packets at Layer 1",
        ar: "تُدرج النواة ملف ارتباط HTTP داخل مقدمة إطار Ethernet لحجب الحزم المزورة في الطبقة الأولى"
      },
      {
        en: "It replaces TCP's 3-way handshake with stateless UDP transmission whenever the half-open queue exceeds 50% capacity",
        ar: "تستبدل المصافحة الثلاثية بإرسال UDP عديم الحالة كلما تجاوز طابور الاتصالات نصف السعة"
      },
      {
        en: "The server drops every incoming `SYN` packet from unknown IPs until the client first completes a TLS certificate upload",
        ar: "تسقط كل حزمة `SYN` من عناوين مجهولة حتى يرفع العميل شهادة TLS مسبقا"
      }
    ],
    explanation: {
      en: "In a SYN flood, spoofed `SYN` packets fill the `SYN_RCVD` backlog queue. SYN cookies compute a cryptographic ISN from the 4-tuple and MSS, freeing the server from storing half-open TCB state.",
      ar: "في إغراق SYN تملأ الحزم المزورة طابور الانتظار؛ تحفظ SYN Cookies المعلومات مشفرة داخل رقم تسلسل `SYN+ACK` فتستغني عن حجز الذاكرة قبل التحقق من `ACK`."
    }
  },

  // unit-net-transport-tcp-udp: sess-net-tcp-flow-congestion (2)
  {
    id: "V2-T2-045",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "networking",
    topic: "TCP Flow & Congestion Control",
    subtopic: "Effective Window Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "During an active TCP transfer, the receiver advertises `rwnd = 64 KB` while the sender's congestion window is `cwnd = 24 KB`. What is the maximum unacknowledged data the sender may keep in flight?",
      ar: "أثناء نقل TCP نشط، أعلن المستقبل نافذة استقبال `rwnd = 64 KB` بينما نافذة الازدحام لدى المرسل `cwnd = 24 KB`. ما الحد الأقصى للبيانات غير المؤكدة المسموح بإرسالها؟"
    },
    correct: {
      en: "24 KB, because TCP bounds in-flight bytes by `min(cwnd, rwnd)`",
      ar: "24 كيلوبايت، لأن TCP يقيد البيانات المرسلة دون إقرار بالحد الأدنى `min(cwnd, rwnd)`"
    },
    distractors: [
      {
        en: "64 KB, because the receiver's advertised buffer always overrides network congestion estimates",
        ar: "64 كيلوبايت، لأن سعة مخزن المستقبل تتغلب دائما على تقدير ازدحام الشبكة"
      },
      {
        en: "88 KB (adding `cwnd + rwnd` together across both flow and congestion control loops)",
        ar: "88 كيلوبايت (بجمع `cwnd + rwnd` معا عبر حلقتي التحكم بالتدفق والازدحام)"
      },
      {
        en: "40 KB (`rwnd - cwnd` reserved as emergency retransmission headroom)",
        ar: "40 كيلوبايت (طرح `rwnd - cwnd` كهامش طوارئ لإعادة الإرسال)"
      }
    ],
    explanation: {
      en: "TCP must neither overwhelm the receiver's buffer (`rwnd`) nor overload intermediate routers (`cwnd`), so the effective send window is `min(24 KB, 64 KB) = 24 KB`.",
      ar: "يجب ألا يتجاوز المرسل قدرة المستقبل (`rwnd`) ولا قدرة الشبكة (`cwnd`)، ولذلك يلتزم دائما بالأقل منهما `min(cwnd, rwnd)`."
    }
  },
  {
    id: "V2-T2-046",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "networking",
    topic: "TCP Flow & Congestion Control",
    subtopic: "BDP & Window Scaling",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does the classic 16-bit TCP Receive Window (capped at `65,535` bytes) bottleneck throughput on a `1 Gbps` link with `100 ms` RTT unless the TCP Window Scale option is used?",
      ar: "لماذا يحد حقل نافذة الاستقبال التقليدي بحجم 16 بت (بحد أقصى `65,535` بايت) من السرعة على وصلة `1 Gbps` بزمن ذهاب وإياب `100 ms` دون خيار Window Scale؟"
    },
    correct: {
      en: "The link's Bandwidth-Delay Product (~12.5 MB) far exceeds 64 KB, so the sender stalls waiting for ACKs",
      ar: "ناتج النطاق والتأخير (BDP ~12.5 MB) أكبر بكثير من 64 KB، فيتوقف المرسل منتظرا وصول الإقرارات"
    },
    distractors: [
      {
        en: "16-bit TCP sequence numbers wrap around every 64 KB, causing routers to drop all packets above 100 Mbps",
        ar: "تلتف أرقام تسلسل TCP ذات 16 بت كل 64 كيلوبايت مما يدفع الموجهات لإسقاط الحزم فوق 100 ميغابت"
      },
      {
        en: "Gigabit Ethernet frames cannot carry payloads smaller than 64 KB unless Window Scale shrinks the MSS to 64 bytes",
        ar: "لا تستطيع إطارات Gigabit Ethernet حمل بيانات أقل من 64 KB ما لم يقلص Window Scale حجم MSS"
      },
      {
        en: "Without Window Scale, TCP reverts to stop-and-wait UDP packets with zero retransmission timers",
        ar: "بدون خيار Window Scale يتراجع TCP إلى حزم UDP بتوقف وانتظار دون أي مؤقتات إعادة إرسال"
      }
    ],
    explanation: {
      en: "At `1 Gbps` (`125 MB/s`) and `0.1 s` RTT, keeping the pipe full requires `12.5 MB` in flight. Capped at `64 KB` per RTT, throughput drops to ~`5.2 Mbps`.",
      ar: "لإبقاء وصلة `1 Gbps` بزمن `100 ms` ممتلئة يلزم وجود `12.5 MB` قيد النقل، بينما حصرها في `64 KB` لكل دورة RTT يهبط بالسرعة الفعلية بشدة."
    }
  },

  // unit-networking-http-dns: sess-net-dns-hierarchy (4)
  {
    id: "V2-T2-047",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-dns-hierarchy",
    domain: "networking",
    topic: "DNS Architecture",
    subtopic: "Resolution Hierarchy",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "With an empty cache, in what order does a recursive DNS resolver contact servers to resolve `api.example.com`?",
      ar: "عند خلو الذاكرة المؤقتة (Cache)، بأي ترتيب يتصل المحلل التكراري (Recursive Resolver) بالخوادم لتحليل النطاق `api.example.com`؟"
    },
    correct: {
      en: "Root server -> `.com` TLD server -> `example.com` authoritative nameserver",
      ar: "الخادم الجذري (Root) ثم خادم نطاق المستوى الأعلى `.com` (TLD) ثم الخادم الموثوق لنطاق `example.com`"
    },
    distractors: [
      {
        en: "`example.com` authoritative server -> `.com` TLD server -> Root server to verify IPv4 ownership",
        ar: "الخادم الموثوق `example.com` أولا ثم خادم `.com` TLD ثم الخادم الجذري للتحقق من ملكية IPv4"
      },
      {
        en: "Local DHCP gateway -> ARP broadcast server -> `api.example.com` HTTP port 80",
        ar: "بوابة DHCP المحلية ثم خادم البث ARP ثم المنفذ 80 للخادم `api.example.com`"
      },
      {
        en: "TLD `.com` server -> Root server -> browser TLS Certificate Authority",
        ar: "خادم `.com` TLD ثم الخادم الجذري ثم سلطة شهادات TLS في المتصفح"
      }
    ],
    explanation: {
      en: "DNS resolves right-to-left down the tree: Root refers to `.com` TLD, `.com` TLD refers to `example.com`'s NS, which returns the record for `api.example.com`.",
      ar: "يتبع DNS الشجرة من اليمين لليسار: الجذر يدل على `.com`، وخادم `.com` يدل على الخادم الموثوق لـ `example.com` الذي يملك الإجابة النهائية."
    }
  },
  {
    id: "V2-T2-048",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-dns-hierarchy",
    domain: "networking",
    topic: "DNS Architecture",
    subtopic: "Recursive vs Iterative Queries",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In typical Internet DNS resolution, how do the client-to-resolver query and the resolver-to-Root/TLD queries differ?",
      ar: "في تحليل DNS المعتاد على الإنترنت، كيف يختلف استعلام العميل لمحلله عن استعلامات المحلل مع الخوادم الجذرية وخوادم TLD؟"
    },
    correct: {
      en: "Client sends recursive query (wants final IP); resolver runs iterative hops",
      ar: "العميل يطلب استعلاما تكراريا للنتيجة؛ والمحلل يتتبع الإحالات تردديا"
    },
    distractors: [
      {
        en: "End-user browser clients query Root & TLD servers iteratively on their own while ISP resolvers stay silent",
        ar: "يتصل متصفح العميل بالخوادم الجذرية وخوادم TLD تردديا بنفسه بينما يظل محلل المزود خاملا تماما"
      },
      {
        en: "Root servers run recursive queries on behalf of every browser worldwide to keep local resolvers stateless",
        ar: "تنفذ الخوادم الجذرية استعلامات تكرارية نيابة عن كل متصفح في العالم لتبقى المحللات المحلية بلا حالة"
      },
      {
        en: "Recursive queries always travel over encrypted HTTPS while iterative queries use raw Layer 2 Ethernet broadcasts",
        ar: "تسافر الاستعلامات التكرارية دائما عبر HTTPS المشفر بينما تستخدم الترددية بث الطبقة الثانية Ethernet"
      }
    ],
    explanation: {
      en: "Stub resolvers on end hosts offload the multi-step lookup to a recursive resolver (`RD=1`); Root and TLD servers would melt under recursive work, so they only return iterative referrals.",
      ar: "تفوض الأجهزة الطرفية مهمة البحث الكاملة للمحلل التكراري، أما خوادم الجذر و TLD فترد بإحالات ترددية خفيفة دون تتبع السلسلة بنفسها."
    }
  },
  {
    id: "V2-T2-049",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-dns-hierarchy",
    domain: "networking",
    topic: "DNS Caching",
    subtopic: "TTL Trade-Off",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What operational trade-off occurs when configuring a very short DNS TTL (e.g., `30 s`) instead of a long TTL (e.g., `86400 s`)?",
      ar: "ما المقايضة التشغيلية عند ضبط زمن بقاء DNS (TTL) على قيمة قصيرة جدا (`30 s`) بدلا من قيمة طويلة (`86400 s`)؟"
    },
    correct: {
      en: "Failover & IP edits propagate faster across caches, at the cost of higher authoritative DNS load",
      ar: "تنتشر تغييرات الـ IP والتعافي أسرع بالكاش، مقابل زيادة حمل الاستعلامات على الخادم الموثوق"
    },
    distractors: [
      {
        en: "Short TTL encrypts DNS responses with AES-GCM, whereas long TTL leaves records readable in plaintext",
        ar: "القيمة القصيرة تشفر ردود DNS بخوارزمية AES-GCM بينما القيمة الطويلة تبقيها نصا مكشوفا"
      },
      {
        en: "Long TTL forces every HTTP request to perform a fresh TCP 3-way handshake with the Root nameserver",
        ar: "يجبر TTL الطويل كل طلب HTTP على إجراء مصافحة TCP ثلاثية جديدة مع خادم الأسماء الجذري"
      },
      {
        en: "Short TTL shrinks the IPv4 header's hop-limit counter so packets cannot cross more than 30 routers",
        ar: "يقلص TTL القصير عداد القفزات في ترويسة IPv4 فلا تعبر الحزم أكثر من 30 موجها"
      }
    ],
    explanation: {
      en: "Resolvers cache DNS records for `TTL` seconds. A 30-second TTL minimizes stale-IP downtime during migrations or load-balancer failovers, while a 24-hour TTL maximizes cache hit rate.",
      ar: "تحتفظ المحللات بالرد مدة `TTL`؛ المدة القصيرة تسرع تحديث العناوين عند الأعطال والانتقال لكنها ترفع عدد الطلبات الواصلة للخادم الموثوق."
    }
  },
  {
    id: "V2-T2-050",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-dns-hierarchy",
    domain: "networking",
    topic: "DNS Transport",
    subtopic: "UDP vs TCP Port 53",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Although standard DNS lookups default to UDP port 53 for low latency, when does DNS switch to TCP port 53?",
      ar: "رغم اعتماد استعلامات DNS الاعتيادية على منفذ UDP 53 لسرعتها، متى يتحول DNS إلى استخدام منفذ TCP 53؟"
    },
    correct: {
      en: "When replies exceed UDP MTU (`TC=1` truncated flag) or during zone transfers (AXFR)",
      ar: "عند تجاوز الرد حد حجم UDP (علم `TC=1`) أو أثناء نقل المناطق الكاملة بين الخوادم (AXFR)"
    },
    distractors: [
      {
        en: "Every time a client host requests an `AAAA` IPv6 record instead of requesting a standard `A` record",
        ar: "في كل مرة يطلب فيها المتصفح سجل `AAAA` لعنوان IPv6 بدلا من طلب سجل `A` التقليدي للمضيف"
      },
      {
        en: "For every recursive query sent by a home router because UDP cannot cross NAT gateways",
        ar: "في كل استعلام تكراري يرسله موجه منزلي لأن بروتوكول UDP لا يستطيع عبور بوابات NAT"
      },
      {
        en: "Only when the authoritative domain lacks an MX mail exchanger record in its zone file",
        ar: "فقط عندما يفتقر النطاق الموثوق إلى سجل بريد MX في ملف المنطقة الخاص به"
      }
    ],
    explanation: {
      en: "Large DNSSEC/TXT responses that exceed UDP's 512-byte (or EDNS0) limit return `TC=1`, prompting the resolver to retry over TCP; primary-secondary zone transfers also use TCP.",
      ar: "عند ضخامة الرد (مثل سجلات DNSSEC) يعود الجواب بعلامة الاقتطاع `TC=1` فيعيد المحلل الطلب عبر TCP، كما يُستخدم TCP لنقل ملفات المناطق."
    }
  },

  // unit-networking-http-dns: sess-net-tls-https (4)
  {
    id: "V2-T2-051",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-tls-https",
    domain: "networking",
    topic: "TLS & HTTPS",
    subtopic: "Core Security Guarantees",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What three core security guarantees does TLS provide for HTTPS traffic compared to plain HTTP?",
      ar: "ما الضمانات الأمنية الثلاث الأساسية التي يوفرها بروتوكول TLS لحركة HTTPS مقارنة ببروتوكول HTTP غير المشفر؟"
    },
    correct: {
      en: "Confidentiality (encryption), Integrity (tamper detection), and Authentication (verifying server identity)",
      ar: "السرية (التشفير)، وسلامة البيانات (كشف التلاعب)، والمصادقة (التحقق من هوية الخادم)"
    },
    distractors: [
      {
        en: "Automatic DDoS absorption, lossless packet compression, and elimination of IP routing tables",
        ar: "امتصاص هجمات DDoS تلقائيا، وضغط الحزم بدون فقد، والاستغناء عن جداول توجيه IP"
      },
      {
        en: "Server-side SQL injection sanitization, browser cookie expiration, and stateless UDP framing",
        ar: "تنقية حقن SQL على الخادم، وإنهاء صلاحية ملفات الارتباط، وتغليف UDP عديم الحالة"
      },
      {
        en: "Client anonymity from the destination server, zero-RTT DNS caching, and hardware MAC encryption",
        ar: "إخفاء هوية العميل عن الخادم الوجهة، وتخزين DNS بصفر زمن، وتشفير عناوين MAC العتادية"
      }
    ],
    explanation: {
      en: "TLS encrypts payloads (confidentiality), protects records with AEAD authentication tags (integrity), and validates the server via X.509 certificates (authentication).",
      ar: "يمنع TLS التنصت عبر التشفير، ويكشف أي تعديل في الطريق عبر وسوم المصادقة، ويثبت هوية الخادم عبر الشهادات الرقمية."
    }
  },
  {
    id: "V2-T2-052",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-tls-https",
    domain: "networking",
    topic: "TLS & PKI",
    subtopic: "Certificate Chain Verification",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a web browser verify that the TLS certificate presented by `shop.example.com` is authentic and not forged by an attacker?",
      ar: "كيف يتحقق متصفح الويب من أن شهادة TLS التي يقدمها الموقع `shop.example.com` أصلية وليست مزورة من مهاجم؟"
    },
    correct: {
      en: "Verifies SAN hostname, valid dates, and cryptographic signature chain to a trusted Root CA",
      ar: "يتحقق من مطابقة اسم النطاق وتاريخ الصلاحية وسلسلة التواقيع وصولا لشهادة جذر موثوقة"
    },
    distractors: [
      {
        en: "Transmits the web server's private RSA key plaintext via HTTP GET to registrar WHOIS public servers",
        ar: "يرسل المفتاح الخاص للخادم بنص صريح داخل طلب HTTP GET نحو خادم WHOIS العام لدى مسجل النطاق"
      },
      {
        en: "It checks that the server's IPv4 address matches the hardcoded subnet mask stored inside the TLS header",
        ar: "يتأكد من تطابق عنوان IPv4 للخادم مع قناع الشبكة الثابت المخزن داخل ترويسة TLS"
      },
      {
        en: "It trusts any self-signed certificate automatically as long as the RSA modulus is at least 2048 bits long",
        ar: "يثق في أي شهادة موقعة ذاتيا تلقائيا طالما يبلغ طول مفتاح RSA فيها 2048 بت على الأقل"
      }
    ],
    explanation: {
      en: "OSes and browsers ship with a curated Root CA trust store. A valid leaf certificate must match the requested hostname, be within its validity window, and chain cryptographically to a trusted Root CA.",
      ar: "يعتمد المتصفح على مخزن شهادات جذرية موثوقة؛ فيتأكد من أن الشهادة صادرة للاسم الصحيح وسارية المفعول وموقعة بسلسلة تنتهي لسلطة جذرية موثوقة."
    }
  },
  {
    id: "V2-T2-053",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-tls-https",
    domain: "networking",
    topic: "TLS Cryptography",
    subtopic: "Forward Secrecy (ECDHE)",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why did TLS 1.3 remove static RSA key transport in favor of ephemeral Diffie-Hellman (`ECDHE`) key exchange?",
      ar: "لماذا أزال معيار TLS 1.3 تبادل المفاتيح الثابت عبر RSA وفرض التبادل المؤقت عبر ديفي-هيلمان (`ECDHE`)؟"
    },
    correct: {
      en: "Guarantees Forward Secrecy so future server key theft cannot decrypt past captured sessions",
      ar: "ضمان السرية الأمامية حتى لا يفك تسرب مفتاح الخادم مستقبلا تشفير الجلسات المسجلة سابقا"
    },
    distractors: [
      {
        en: "Because RSA encryption cannot operate over IPv6 networks without breaking TCP checksum calculations",
        ar: "لأن تشفير RSA لا يستطيع العمل فوق شبكات IPv6 دون إفساد حساب مجموع التدقيق في TCP"
      },
      {
        en: "Because `ECDHE` eliminates the need for X.509 server certificates and Certificate Authorities entirely",
        ar: "لأن خوارزمية `ECDHE` تلغي الحاجة إلى شهادات X.509 وسلطات الشهادات نهائيا"
      },
      {
        en: "Static RSA key transport forces browsers to re-encrypt every packet twice using Triple-DES",
        ar: "نقل المفاتيح الثابت بـ RSA يجبر المتصفح على تشفير كل حزمة مرتين باستخدام Triple-DES"
      }
    ],
    explanation: {
      en: "With static RSA key transport, an eavesdropper who records ciphertext today and steals the server's private key years later can decrypt everything. Ephemeral `ECDHE` keys are discarded right after the session.",
      ar: "في RSA الثابت يتيح سرقة المفتاح الخاص لاحقا فك تشفير كل حركة مسجلة في الماضي، أما `ECDHE` فينشئ مفاتيح مؤقتة تُتلف بعد الجلسة فتتحقق السرية الأمامية."
    }
  },
  {
    id: "V2-T2-054",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-tls-https",
    domain: "networking",
    topic: "TLS 1.3",
    subtopic: "1-RTT Handshake Optimization",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does TLS 1.3 cut standard handshake latency in half (from 2-RTT in TLS 1.2 down to 1-RTT)?",
      ar: "كيف يخفض بروتوكول TLS 1.3 زمن المصافحة القياسية إلى النصف (من دورتين 2-RTT في TLS 1.2 إلى دورة واحدة 1-RTT)؟"
    },
    correct: {
      en: "The client sends its supported cipher suites and guessed `ECDHE` key shares right inside `ClientHello`",
      ar: "يرسل العميل حزم التشفير المدعومة ونصيبه من مفتاح `ECDHE` مباشرة داخل رسالة `ClientHello` الأولى"
    },
    distractors: [
      {
        en: "TLS 1.3 skips the TCP 3-way handshake completely by running encrypted HTTP frames inside ICMP Echo packets",
        ar: "يتخطى TLS 1.3 مصافحة TCP الثلاثية كليا عبر تشغيل إطارات HTTP المشفرة داخل حزم ICMP"
      },
      {
        en: "The server broadcasts its symmetric AES session key inside its DNS `TXT` record prior to any TCP connection",
        ar: "يبث الخادم مفتاح الجلسة المتماثل AES داخل سجل `TXT` في DNS قبل بدء أي اتصال TCP"
      },
      {
        en: "TLS 1.3 removes server certificate authentication altogether on initial connections to save a network round trip",
        ar: "يلغي TLS 1.3 مصادقة شهادة الخادم تماما في الاتصالات الأولى لتوفير دورة شبكة"
      }
    ],
    explanation: {
      en: "In TLS 1.2, key-exchange shares waited for a second round trip after cipher negotiation. TLS 1.3 bundles the client's `key_share` into `ClientHello`, letting the server reply with `ServerHello`, encrypted certificate, and `Finished` in 1-RTT.",
      ar: "بدلا من انتظار جولة ثانية لاختيار الخوارزمية ثم تبادل المفتاح، يضمّن TLS 1.3 حصة المفتاح في `ClientHello` فتكتمل المصافحة في دورة واحدة 1-RTT."
    }
  }
];

export const TOPUP_OS_NET_V2_BUNDLE = buildScopedQuestions(specs);
