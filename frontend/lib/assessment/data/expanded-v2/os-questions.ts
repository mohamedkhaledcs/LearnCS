import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const OS_SPECS: ScopedQuestionSpec[] = [
  // unit-os-intro-architecture: sess-os-intro-purpose (5)
  {
    id: "V2-OS-INT-001",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Bare Hardware vs OS",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What happens if an ordinary application runs directly on bare hardware without an Operating System?",
      ar: "ماذا يحدث إذا تم تشغيل تطبيق عادي مباشرة على العتاد الخام (Bare Hardware) بدون نظام تشغيل؟"
    },
    correct: {
      en: "The program must implement its own device drivers, memory layout, and CPU sharing without isolation",
      ar: "يجب أن ينفذ البرنامج بنفسه تعريفات الأجهزة وتوزيع الذاكرة ومشاركة المعالج دون أي عزل"
    },
    distractors: [
      {
        en: "The CPU hardware automatically creates virtual memory and process tables for every compiled binary",
        ar: "يقوم المعالج تلقائيا بإنشاء ذاكرة افتراضية وجداول عمليات لكل ملف تنفيذي مترجم"
      },
      {
        en: "Programs run faster because hardware firmware compiles high-level instructions directly on disk",
        ar: "تعمل البرامج بشكل أسرع لأن البرامج الثابتة تترجم التعليمات عالية المستوى مباشرة على القرص"
      },
      {
        en: "Multiple applications share sockets and disk blocks safely using compiler-inserted runtime headers",
        ar: "تتشارك التطبيقات المتعددة المقابس وكتل القرص بأمان عبر ترويسات يضيفها المترجم"
      }
    ],
    explanation: {
      en: "Without an OS, every application would need raw hardware drivers, physical memory coordination, and no hardware-enforced isolation from crashes.",
      ar: "بدون نظام تشغيل سيحتاج كل تطبيق إلى إدارة تعريفات الأجهزة والعناوين الفيزيائية بنفسه دون عزل يحمي النظام عند تعطل برنامج."
    }
  },
  {
    id: "V2-OS-INT-002",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Resource Allocation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why is the Operating System described as both a Resource Allocator and a Control Program?",
      ar: "لماذا يوصف نظام التشغيل (Operating System) بأنه موزع موارد (Resource Allocator) وبرنامج تحكم (Control Program) معا؟"
    },
    correct: {
      en: "It arbitrates finite CPU, memory, and I/O among competing tasks while preventing illegal hardware access",
      ar: "لأنه يوزع وقت المعالج والذاكرة والإدخال بين المهام المتنافسة ويمنع الوصول غير المصرح للعتاد"
    },
    distractors: [
      {
        en: "It translates Python source code into machine opcodes and schedules remote database backups",
        ar: "لأنه يترجم شيفرات Python إلى تعليمات آلة ويجدول النسخ الاحتياطية لقواعد البيانات البعيدة"
      },
      {
        en: "It statically assigns fixed physical RAM addresses during compilation and locks out all I/O ports",
        ar: "لأنه يعين عناوين RAM الفيزيائية بشكل ثابت وقت الترجمة ويغلق جميع منافذ الإدخال والإخراج"
      },
      {
        en: "It verifies software licenses at boot and runs single-user batch scripts without timers",
        ar: "لأنه يتحقق من تراخيص البرمجيات عند الإقلاع ويشغل نصوصا متسلسلة لمستخدم واحد فقط"
      }
    ],
    explanation: {
      en: "The OS mediates fair, conflict-free sharing of limited physical hardware (allocation) and enforces safety policies and error handling (control).",
      ar: "يدير نظام التشغيل التوزيع العادل للموارد المادية المحدودة ويفرض في الوقت ذاته قواعد الحماية ومنع الأخطاء."
    }
  },
  {
    id: "V2-OS-INT-003",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Hardware-Kernel-App Boundary",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In the layered architecture between hardware, kernel, and user programs, what role does the Kernel perform?",
      ar: "في البنية الطبقية بين العتاد والنواة وبرامج المستخدم، ما الدور الذي تؤديه النواة (Kernel)؟"
    },
    correct: {
      en: "A core privileged component resident in memory that mediates hardware control on behalf of apps",
      ar: "مكون نواة ذو صلاحية عالية مقيم في الذاكرة يتوسط للتحكم في العتاد بالنيابة عن التطبيقات"
    },
    distractors: [
      {
        en: "An optional graphical shell utility that renders application windows and manages desktop themes",
        ar: "أداة واجهة رسومية اختيارية تعرض نوافذ التطبيقات وتنسق مظاهر سطح المكتب للمستخدم"
      },
      {
        en: "A compiler pass running in user space that rewrites file paths into TCP network socket handles",
        ar: "مرحلة ترجمة تعمل في مساحة المستخدم لتحويل مسارات الملفات إلى مقابض شبكة TCP"
      },
      {
        en: "A hardware logic unit soldered inside the SSD controller to compress stale filesystem blocks",
        ar: "وحدة منطق عتادية ملحومة داخل متحكم SSD لضغط كتل نظام الملفات غير المستخدمة"
      }
    ],
    explanation: {
      en: "The kernel stays memory-resident throughout operation, providing privileged scheduling, memory mapping, interrupts, and syscall handlers.",
      ar: "تظل النواة مقيمة في الذاكرة طوال وقت التشغيل وتوفر الجدولة وإدارة الذاكرة ومعالجة المقاطعات واستدعاءات النظام."
    }
  },
  {
    id: "V2-OS-INT-004",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Bootstrap Process",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "During computer startup, what sequence correctly describes transitioning from power-on to running user apps?",
      ar: "أثناء بدء تشغيل الحاسوب، ما التسلسل الصحيح للانتقال من التشغيل الكهربائي إلى تشغيل تطبيقات المستخدم؟"
    },
    correct: {
      en: "BIOS/UEFI checks hardware and loads the bootloader, which loads and launches the OS kernel",
      ar: "BIOS/UEFI يهيئ العتاد ويحمّل محمل الإقلاع، الذي يحمّل النواة ويسلمها التحكم بالمعالج"
    },
    distractors: [
      {
        en: "Desktop browsers launch first inside DRAM, mount disk partitions, and configure motherboard chip IRQs",
        ar: "يفتح متصفح الويب أولا في RAM ثم يوصل أقسام القرص ويهيئ مقاطعات العتاد على اللوحة الأم مباشرة"
      },
      {
        en: "User applications directly probe PCI buses to register hardware IRQ handlers before loading the kernel",
        ar: "تفحص تطبيقات المستخدم ناقلات PCI مباشرة لتسجيل معالجات المقاطعات قبل تحميل النواة"
      },
      {
        en: "CPU cache initializes file permissions on disk before firmware verifies memory power stability",
        ar: "يهيئ كاش المعالج أذونات الملفات على القرص قبل أن تتحقق البرامج الثابتة من استقرار الذاكرة"
      }
    ],
    explanation: {
      en: "BIOS/UEFI performs POST and locates the bootloader, which loads the OS kernel into RAM and starts user-space init processes.",
      ar: "تقوم البرامج الثابتة بفحص العتاد ثم تشغيل محمل الإقلاع الذي ينسخ النواة للذاكرة ويبدأ عمليات مساحة المستخدم."
    }
  },
  {
    id: "V2-OS-INT-005",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Abstractions",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which triad summarizes the fundamental abstractions an Operating System presents to software developers?",
      ar: "أي ثلاثية تلخص التجريدات الأساسية التي يقدمها نظام التشغيل (Operating System) لمطوري البرمجيات؟"
    },
    correct: {
      en: "Processes/Threads virtualizing CPU, Virtual Memory for RAM, and Files/Directories for persistent I/O",
      ar: "العمليات والخيوط لتجريد المعالج، والذاكرة الافتراضية للـ RAM، والملفات والمجلدات للتخزين الدائم"
    },
    distractors: [
      {
        en: "HTML tags for rendering screens, SQL indexes for sorting rows, and routers for IP hops",
        ar: "وسوم HTML لعرض الشاشات، وفهارس SQL لفرز الصفوف، والموجهات لتمرير حزم IP"
      },
      {
        en: "Registers for syntax trees, HTTP headers for RAM blocks, and compilers for network NICs",
        ar: "المسجلات لأشجار الصياغة، وترويسات HTTP لكتل الذاكرة، والمترجمات لبطاقات الشبكة"
      },
      {
        en: "Static BIOS sectors for CPU bursts, CSS rules for interrupt masks, and JSON for system traps",
        ar: "قطاعات BIOS الثابتة لنوبات المعالج، وقواعد CSS لأقنعة المقاطعة، و JSON لاعتراضات النظام"
      }
    ],
    explanation: {
      en: "Operating Systems virtualize the CPU into processes, virtualize physical RAM into isolated address spaces, and abstract disk sectors into files.",
      ar: "يجرد نظام التشغيل المعالج إلى عمليات، والذاكرة الفيزيائية إلى مساحات عناوين معزولة، وقطاعات القرص إلى ملفات."
    }
  },

  // unit-os-intro-architecture: sess-os-intro-modes-syscalls (1)
  {
    id: "V2-OS-INT-006",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-modes-syscalls",
    domain: "Operating Systems",
    topic: "Dual Mode & System Calls",
    subtopic: "Mode Switch Mechanism",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does calling read() in a C application trigger a software trap instead of a normal function jump?",
      ar: "لماذا يؤدي استدعاء الدالة read() في تطبيق C إلى إطلاق فخ برمجي (Software Trap) بدلا من قفزة دالة عادية؟"
    },
    correct: {
      en: "Reading hardware devices requires switching the CPU mode bit into Kernel Mode via a controlled trap gate",
      ar: "قراءة أجهزة العتاد تتطلب تحويل بت وضع المعالج إلى Kernel Mode عبر بوابة Trap محكومة وآمنة"
    },
    distractors: [
      {
        en: "Normal function calls cannot pass integer parameters or string buffer pointers across stack frames",
        ar: "استدعاءات الدوال العادية لا تستطيع تمرير الأعداد الصحيحة أو مؤشرات المخازن المؤقتة عبر المكدس"
      },
      {
        en: "User-space programs disable CPU caches permanently and must flush L1 cache on every library call",
        ar: "برامج مساحة المستخدم تعطل الكاش دائما ويجب أن تفرغ كاش L1 عند كل استدعاء مكتبي"
      },
      {
        en: "Trap instructions execute disk reads synchronously inside ALU hardware registers without drivers",
        ar: "تعليمات Trap تنفذ قراءة القرص تزامنيا داخل مسجلات وحدة ALU بدون الحاجة إلى تعريفات"
      }
    ],
    explanation: {
      en: "Direct I/O instructions are privileged; only a CPU trap (syscall/svc) switches to ring 0 at a trusted kernel entry table.",
      ar: "تعليمات الإدخال والإخراج مميزة الصلاحية، لذا يجب استخدام تعليمة Trap/syscall للانتقال لنقطة دخول موثوقة في النواة."
    }
  },

  // unit-os-intro-architecture: sess-os-intro-kernel-designs (5)
  {
    id: "V2-OS-INT-007",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Monolithic Kernel",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What is the primary performance advantage and main stability risk of a Monolithic Kernel design such as classic Linux?",
      ar: "ما الميزة الأساسية للأداء والخطر الرئيسي للاستقرار في تصميم النواة الأحادية (Monolithic Kernel) مثل Linux؟"
    },
    correct: {
      en: "Fast intra-kernel calls between subsystems without IPC overhead, though a buggy driver can crash the entire kernel",
      ar: "استدعاءات سريعة داخل النواة بدون عبء IPC، لكن خطأ في تعريف جهاز قد يسقط النواة بأكملها"
    },
    distractors: [
      {
        en: "Drivers stay isolated in separate user-space address spaces, eliminating kernel panics at minor IPC cost",
        ar: "تظل التعريفات معزولة في مساحات مستخدم منفصلة مما يمنع انهيار النواة بتكلفة IPC طفيفة"
      },
      {
        en: "User applications directly modify hardware page tables without needing trap gates or system calls",
        ar: "تعدل تطبيقات المستخدم جداول الصفحات الفيزيائية مباشرة دون الحاجة لبوابات Trap أو استدعاءات نظام"
      },
      {
        en: "Every filesystem write triggers full virtualization hypervisor exits across separate hardware VMs",
        ar: "كل كتابة على نظام الملفات تطلق خروج محاكي فائق عبر آلات افتراضية عتادية منفصلة"
      }
    ],
    explanation: {
      en: "In monolithic kernels, scheduling, VFS, networking, and drivers share one privileged address space: zero-copy speed at higher fault radius.",
      ar: "في النواة الأحادية تتشارك الأنظمة الفرعية مساحة عنوان واحدة عالية الصلاحية، مما يعطي سرعة فائقة لكن خطأ التعريف يهدد النظام كله."
    }
  },
  {
    id: "V2-OS-INT-008",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Microkernel Design",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do Microkernels typically suffer more performance overhead than Monolithic Kernels during heavy I/O?",
      ar: "لماذا تعاني النواة المصغرة (Microkernel) عادة من عبء أداء أكبر من النواة الأحادية أثناء عمليات I/O الكثيفة؟"
    },
    correct: {
      en: "Services run in isolated user-space processes requiring frequent context switches and message-passing IPC",
      ar: "الخدمات تعمل كعمليات مستخدم معزولة مما يتطلب تبديل سياق وتمرير رسائل IPC بشكل متكرر"
    },
    distractors: [
      {
        en: "Microkernels forbid virtual memory hardware and force every program to compute CRC checks in software",
        ar: "النواة المصغرة تمنع عتاد الذاكرة الافتراضية وتجبر كل برنامج على حساب فحص CRC برمجيا"
      },
      {
        en: "Microkernels execute all device interrupts exclusively on secondary efficiency cores with disabled caches",
        ar: "النواة المصغرة تنفذ جميع مقاطعات الأجهزة حصرا على أنوية كفاءة معطلة الكاش المؤقت"
      },
      {
        en: "Microkernels recompile driver binaries on every system call instead of caching pages in RAM",
        ar: "النواة المصغرة تعيد ترجمة تعريفات الأجهزة عند كل استدعاء نظام بدلا من تخزين الصفحات"
      }
    ],
    explanation: {
      en: "Keeping filesystems and drivers in user space maximizes isolation and reliability, but forces client->kernel->server IPC hops.",
      ar: "عزل التعريفات وأنظمة الملفات في مساحة المستخدم يزيد الأمان والاستقرار لكنه يفرض تنقل رسائل IPC وتبديلات سياق متكررة."
    }
  },
  {
    id: "V2-OS-INT-009",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Hybrid Kernels",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a Hybrid Kernel (used in Windows NT and macOS XNU) balance monolithic speed with microkernel modularity?",
      ar: "كيف توازن النواة الهجينة (Hybrid Kernel مثل Windows NT و macOS) بين سرعة الأحادية ونمطية المصغرة؟"
    },
    correct: {
      en: "Runs speed-critical IPC/drivers in kernel while keeping higher OS services cleanly modular",
      ar: "تبقي الجدولة والتعريفات الحساسة بالنواة وتعزل الخدمات العليا بأمان لمرونة التصميم"
    },
    distractors: [
      {
        en: "Alternates booting between legacy Real Mode on odd CPU ticks and Protected Mode on even ticks cleanly",
        ar: "تتناوب التشغيل بين وضع Real Mode في النبضات الفردية ووضع Protected Mode في النبضات الزوجية"
      },
      {
        en: "It delegates CPU scheduling algorithms completely to web browser workers executing JavaScript bundles",
        ar: "تفوض خوارزميات جدولة المعالج بالكامل إلى عمال متصفح الويب التي تنفذ حزم JavaScript"
      },
      {
        en: "It forces every graphics draw command to reboot a nested hypervisor guest per display frame",
        ar: "تجبر كل أمر رسم رسومي على إعادة تشغيل آلة ضيف متداخلة عند كل إطار شاشة"
      }
    ],
    explanation: {
      en: "Hybrid architectures retain modular clean interfaces inside kernel space for critical paths to avoid IPC bottlenecks.",
      ar: "تحتفظ البنى الهجينة بواجهات نمطية مع إبقاء المسارات الحرجة في مساحة النواة لتجنب اختناق تمرير الرسائل."
    }
  },
  {
    id: "V2-OS-INT-010",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Loadable Kernel Modules",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What capability do Loadable Kernel Modules (LKMs) provide to modern Operating Systems?",
      ar: "ما القدرة التي توفرها وحدات النواة القابلة للتحميل (Loadable Kernel Modules) لأنظمة التشغيل الحديثة؟"
    },
    correct: {
      en: "Load drivers or filesystems live at runtime without recompiling the kernel or rebooting",
      ar: "إضافة تعريفات أو أنظمة ملفات وقت التشغيل دون إعادة بناء النواة أو إعادة تشغيل الجهاز"
    },
    distractors: [
      {
        en: "Execute untrusted third-party device code cleanly in Ring 3 completely isolated from kernel RAM",
        ar: "تشغيل تعريفات جهات خارجية غير موثوقة في Ring 3 دون أي إمكانية للوصول إلى ذاكرة النواة"
      },
      {
        en: "Compressing process page tables onto network drives during high RAM allocation pressure",
        ar: "ضغط جداول صفحات العمليات على أقراص الشبكة عند ارتفاع ضغط تخصيص الذاكرة العشوائية"
      },
      {
        en: "Translating POSIX system calls directly into x86 BIOS 16-bit interrupts for legacy compatibility",
        ar: "ترجمة استدعاءات POSIX مباشرة إلى مقاطعات BIOS ذات 16 بت للتوافق مع العتاد القديم"
      }
    ],
    explanation: {
      en: "LKMs give monolithic kernels plug-and-play extensibility at runtime while still running natively in kernel space.",
      ar: "تمنح وحدات LKMs النواة الأحادية مرونة التحميل الديناميكي للتعريفات أثناء العمل دون التضحية بأداء مساحة النواة."
    }
  },
  {
    id: "V2-OS-INT-011",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Fault Isolation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which system property most benefits when a disk driver or network stack crashes in a pure Microkernel OS?",
      ar: "أي خاصية في النظام تستفيد بشكل أكبر عند تعطل تعريف قرص أو مكدس شبكة في نظام نواة مصغرة خالص (Microkernel)؟"
    },
    correct: {
      en: "Reliability and recovery, because an isolated user-mode service can be restarted without halting the kernel",
      ar: "الموثوقية والتعافي، لأنه يمكن إعادة تشغيل الخدمة المعزولة في مساحة المستخدم دون إيقاف النواة"
    },
    distractors: [
      {
        en: "Zero-latency DMA throughput, because hardware controllers bypass page tables during crash dumps",
        ar: "إنتاجية DMA منعدمة الكمون لأن متحكمات الأجهزة تتجاوز جداول الصفحات أثناء تفريغ الأعطال"
      },
      {
        en: "Smaller binary compilation sizes, because C compilers eliminate pointer validation inside microkernels",
        ar: "صغر حجم الترجمة التنفيذية لأن المترجمات تلغي فحص المؤشرات داخل النواة المصغرة"
      },
      {
        en: "Lower TLB pressure, because user-space drivers share the exact same single virtual page table",
        ar: "انخفاض ضغط TLB لأن تعريفات مساحة المستخدم تتشارك تماما نفس جدول الصفحات الافتراضي"
      }
    ],
    explanation: {
      en: "Fault isolation prevents a driver dereferencing an invalid pointer from panicking the entire OS kernel.",
      ar: "عزل الأعطال يمنع خطأ مؤشر في تعريف جهاز من إسقاط النواة كاملة ويتيح إعادة تشغيل الخدمة."
    }
  },

  // unit-os-processes-threads: sess-os-proc-context-fork (4)
  {
    id: "V2-OS-PRC-001",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Processes",
    subtopic: "fork() Semantics",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "c",
    codeSnippet: "int pid = fork();\nif (pid == 0) printf(\"C\");\nelse if (pid > 0) printf(\"P\");",
    question: {
      en: "After calling fork() successfully, what values does fork() return to the Parent and Child processes respectively?",
      ar: "بعد استدعاء fork() بنجاح، ما القيمتان اللتان تعيدهما الدالة للعملية الأب (Parent) والعملية الابن (Child) على التوالي؟"
    },
    correct: {
      en: "Parent receives the Child's positive PID; Child receives 0",
      ar: "تستقبل العملية الأب معرف PID الموجب للابن؛ وتستقبل العملية الابن القيمة 0"
    },
    distractors: [
      {
        en: "Parent receives 0 for master ownership; Child receives the Parent's positive PID",
        ar: "تستقبل العملية الأب 0 لتمثيل الملكية الرئيسية؛ وتستقبل العملية الابن معرف الأب الموجب"
      },
      {
        en: "Both Parent and Child receive identical positive PIDs copied via Copy-on-Write",
        ar: "تستقبل العمليتان الأب والابن نفس معرف PID الموجب المنسوخ عبر تقنية النسخ عند الكتابة"
      },
      {
        en: "Parent receives -1 until wait() runs; Child receives the kernel address pointer",
        ar: "تستقبل العملية الأب -1 حتى تعمل wait()؛ وتستقبل العملية الابن مؤشر عنوان النواة"
      }
    ],
    explanation: {
      en: "fork() returns once in each process: PID of child (>0) to parent, and 0 to the newly created child process.",
      ar: "تعود fork() مرتين: تحمل معرف الابن للعملية الأب، والقيمة 0 داخل العملية الابن المنشأة حديثا."
    }
  },
  {
    id: "V2-OS-PRC-002",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Processes",
    subtopic: "Context Switch Overhead",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is Context Switching considered pure overhead by the Operating System?",
      ar: "لماذا يعتبر تبديل السياق (Context Switching) عبئا خالصا (Pure Overhead) في نظام التشغيل؟"
    },
    correct: {
      en: "The CPU stops executing user instructions while saving/restoring PCB registers and flushing TLB state",
      ar: "لأن المعالج يتوقف عن تنفيذ تعليمات التطبيقات أثناء حفظ واستعادة مسجلات PCB وتفريغ حالة TLB"
    },
    distractors: [
      {
        en: "Context switches erase all dynamically allocated heap buffers and force files back to disk",
        ar: "تبديل السياق يمسح جميع مخازن الـ Heap المخصصة ديناميكيا ويجبر الملفات على العودة للقرص"
      },
      {
        en: "Every context switch disables virtual memory hardware temporarily and copies code pages on PCIe",
        ar: "كل تبديل سياق يعطل عتاد الذاكرة الافتراضية مؤقتا وينسخ صفحات الشيفرة عبر ناقل PCIe"
      },
      {
        en: "Processes must re-run their main() entrypoint whenever the OS resumes them from Ready queue",
        ar: "يجب على العمليات إعادة تشغيل دالة main() في كل مرة يستأنفها النظام من طابور الجاهزية"
      }
    ],
    explanation: {
      en: "During a context switch, no useful application computation occurs; cycles go into saving state, loading the new PCB, and warming caches.",
      ar: "أثناء تبديل السياق لا ينفذ المعالج عملا تطبيقيا مفيدا بل يستهلك الدورات في الحفظ والاسترجاع وإعادة تدفئة الكاش."
    }
  },
  {
    id: "V2-OS-PRC-003",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Processes",
    subtopic: "Zombie vs Orphan Processes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What distinguishes a Zombie process from an Orphan process in Unix-like Operating Systems?",
      ar: "ما الفرق بين العملية الزومبي (Zombie Process) والعملية اليتيمة (Orphan Process) في أنظمة شبيهة Unix؟"
    },
    correct: {
      en: "Zombie exited awaiting parent `wait()` (PCB remains); Orphan runs on cleanly after parent died",
      ar: "الزومبي انتهت وبقي سجلها بانتظار `wait()` من الأب؛ واليتيمة ما زالت حية بعد موت الأب"
    },
    distractors: [
      {
        en: "A Zombie consumes 100% CPU in kernel mode spinning locks, while an Orphan blocks forever on disk DMA",
        ar: "الزومبي تستهلك 100% من المعالج في وضع النواة، بينما اليتيمة تتوقف للأبد في انتظار قرص DMA"
      },
      {
        en: "An Orphan retains a dead PCB table entry forever until reboot, while PID 1 automatically kills Zombies",
        ar: "اليتيمة تحتفظ بمدخل PCB ميت للأبد حتى إعادة التشغيل، بينما تقتل العملية 1 الزومبي فورا"
      },
      {
        en: "Zombies are user threads that lost stack memory, whereas Orphans are detached daemon processes in swap",
        ar: "الزومبي هي خيوط مستخدم فقدت ذاكرة المكدس، بينما اليتيمة عمليات خلفية منقولة لمساحة التبديل"
      }
    ],
    explanation: {
      en: "Zombies keep an exit-status entry in the process table until reaped with wait(); Orphans are reparented to init/PID 1.",
      ar: "تحتفظ الزومبي بحالة الخروج في جدول العمليات حتى يحصدها الأب بـ wait()، أما اليتيمة فتتبناها عملية init."
    }
  },
  {
    id: "V2-OS-PRC-004",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-context-fork",
    domain: "Operating Systems",
    topic: "Processes",
    subtopic: "exec() Behavior",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When a child process invokes execvp() successfully after fork(), what happens to its PID and address space?",
      ar: "عندما تستدعي عملية ابن الدالة execvp() بنجاح بعد fork()، ماذا يحدث لمعرف PID ومساحة العناوين؟"
    },
    correct: {
      en: "Code, heap, and stack swap to the new executable image while the PID stays unchanged",
      ar: "يُستبدل كود العملية والـ Heap والمكدس بالبرنامج الجديد مع بقاء نفس رقم PID ثابتا دون تغيير"
    },
    distractors: [
      {
        en: "It keeps all parent functions intact in RAM while generating brand new kernel PIDs per text segment",
        ar: "تحتفظ بدوال الأب القديمة في RAM وتخصص معرف PID جديدا مختلفا تماما لكل مقطع شيفرة وتنفيذ"
      },
      {
        en: "execvp() suspends execution and returns exit status 0 directly to the caller's next statement",
        ar: "تعلق execvp() التنفيذ وتعيد حالة الخروج 0 مباشرة إلى السطر البرمجي التالي للمستدعي"
      },
      {
        en: "It creates an identical sibling process sharing stack frames while deleting open file descriptors",
        ar: "تنشئ عملية شقيقة مطابقة تتشارك إطارات المكدس مع حذف جميع واصفات الملفات المفتوحة"
      }
    ],
    explanation: {
      en: "exec replaces the current process memory image with a new program binary; upon success it never returns under the same code.",
      ar: "تستبدل exec صورة الذاكرة بالبرنامج الجديد ولا تعود للتنفيذ القديم عند النجاح، مع بقاء نفس معرف العملية PID."
    }
  },

  // unit-os-processes-threads: sess-os-proc-threads-models (2)
  {
    id: "V2-OS-PRC-005",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "Operating Systems",
    topic: "Threads",
    subtopic: "Shared vs Private State",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which resources are private to each Thread within the same Process rather than shared across peer threads?",
      ar: "أي من الموارد التالية يظل خاصا بكل خيط (Thread) داخل نفس العملية ولا تتم مشاركته بين الخيوط الزميلة؟"
    },
    correct: {
      en: "Program Counter, CPU Registers, and its own call Stack",
      ar: "عداد البرنامج (Program Counter) ومسجلات المعالج ومكدس الاستدعاءات الخاص (Stack)"
    },
    distractors: [
      {
        en: "Code segment, global static variables, and dynamically allocated Heap objects",
        ar: "مقطع الشيفرة والمتغيرات العامة الثابتة وكائنات الذاكرة الديناميكية Heap"
      },
      {
        en: "Open file descriptors, virtual address page directory, and signal masks globally",
        ar: "واصفات الملفات المفتوحة ودليل صفحات العناوين الافتراضية وجداول الموارد المشتركة"
      },
      {
        en: "Socket handles, shared memory mapped files, and process working directory paths",
        ar: "مقابض مقابس الشبكة والملفات المربوطة بالذاكرة ومسار مجلد العمل الخاص بالعملية"
      }
    ],
    explanation: {
      en: "Threads share code, data, heap, and open files of their process, but maintain private registers, PC, and call stack.",
      ar: "تتشارك الخيوط الشيفرة والبيانات والملفات والـ Heap، لكن كل خيط يملك مسجلاته وعداد برنامجه ومكدسه المستقل."
    }
  },
  {
    id: "V2-OS-PRC-006",
    unitId: "unit-os-processes-threads",
    sessionId: "sess-os-proc-threads-models",
    domain: "Operating Systems",
    topic: "Threads",
    subtopic: "Many-to-One vs One-to-One",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What major limitation occurs in a Many-to-One user-level threading model when one thread makes a blocking read() syscall?",
      ar: "ما القيد الرئيسي الذي يحدث في نموذج الخيوط متعدد-إلى-واحد (Many-to-One) عندما ينفذ خيط واحد استدعاء read() حاجزا؟"
    },
    correct: {
      en: "The entire process blocks in the kernel and cannot utilize multiple CPU cores concurrently",
      ar: "تتوقف العملية بأكملها في النواة ولا يمكنها الاستفادة من تعدد أنوية المعالج بالتوازي"
    },
    distractors: [
      {
        en: "The kernel spawns extra hidden kernel threads automatically on every unblocked CPU core",
        ar: "تولد النواة خيوط نواة إضافية خفية تلقائيا على كل نواة معالج غير مشغولة"
      },
      {
        en: "Each user thread retains a private virtual address page directory to prevent race bugs",
        ar: "يحتفظ كل خيط مستخدم بجدول صفحات ذاكرة افتراضية خاص به لمنع أخطاء التسابق"
      },
      {
        en: "The blocking syscall raises a segmentation fault unless wrapped inside a POSIX semaphore",
        ar: "يطلق استدعاء الحجز خطأ تجزئة ما لم يغلف داخل سيمافور POSIX قبل التنفيذ"
      }
    ],
    explanation: {
      en: "Because the OS kernel sees only one kernel-schedulable thread per process, blocking it stalls every user thread multiplexed onto it.",
      ar: "لأن النواة لا ترى سوى خيط نواة واحد للعملية بأكملها، فإن توقفه لانتظار الإدخال يعطل جميع خيوط المستخدم."
    }
  },

  // unit-os-cpu-scheduling: 6 sessions -> 24 questions total!
  // sess-os-sched-fundamentals (5)
  {
    id: "V2-OS-SCH-001",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Dispatcher Role",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In CPU Scheduling, what specific responsibility belongs to the Dispatcher rather than the Short-Term Scheduler?",
      ar: "في جدولة المعالج، ما المسؤولية المحددة التي تقع على عاتق الموزع (Dispatcher) وليس المجدول قصير المدى؟"
    },
    correct: {
      en: "Switching context, restoring User Mode, and jumping to the selected process's next instruction",
      ar: "تبديل السياق، والعودة لوضع المستخدم، والقفز إلى التعليمة التالية للعملية المختارة"
    },
    distractors: [
      {
        en: "Evaluating Ready queue formulas to decide which waiting thread earns highest priority next",
        ar: "تقييم معادلات طابور الجاهزية لاختيار الخيط المنتظر الذي يستحق الأولوية التالية"
      },
      {
        en: "Admitting brand-new user jobs from long-term disk queues into system physical memory",
        ar: "قبول المهام الجديدة من طوابير القرص طويلة المدى وإدخالها إلى الذاكرة الفيزيائية للنظام"
      },
      {
        en: "Partitioning hard drive sectors across inodes and writing metadata journal commit blocks",
        ar: "تقسيم قطاعات القرص الصلب عبر عقد inodes وكتابة كتل الالتزام في سجل النظام"
      }
    ],
    explanation: {
      en: "The Short-Term Scheduler chooses WHICH ready thread runs next; the Dispatcher performs the low-level switch so it actually runs.",
      ar: "المجدول يختار العملية التالية، بينما يتولى الموزع (Dispatcher) تنفيذ التبديل الفعلي والقفز لموضع تشغيلها."
    }
  },
  {
    id: "V2-OS-SCH-002",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Scheduling Trigger Points",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which two state transitions ALWAYS force a scheduling decision even in strictly Non-Preemptive kernels?",
      ar: "أي انتقالين في حالة العملية يفرضان دائما قرار جدولة حتى في النوى غير الاستباقية (Non-Preemptive)؟"
    },
    correct: {
      en: "Running -> Waiting (I/O wait) and Running -> Terminated",
      ar: "من قيد التنفيذ إلى الانتظار (Running -> Waiting) ومن قيد التنفيذ إلى منتهية (Terminated)"
    },
    distractors: [
      {
        en: "Running -> Ready on timer interrupt and Waiting -> Ready upon I/O completion",
        ar: "من قيد التنفيذ إلى جاهز عند مقاطعة المؤقت ومن الانتظار إلى جاهز عند اكتمال الإدخال"
      },
      {
        en: "New -> Ready on fork() and Suspended -> Swapped during memory compaction passes",
        ar: "من جديد إلى جاهز عند fork() ومن معلق إلى مبدل أثناء تمريرات ضغط الذاكرة"
      },
      {
        en: "Waiting -> Ready when signals arrive and Ready -> Waiting if mutexes contend",
        ar: "من الانتظار إلى جاهز عند وصول الإشارات ومن جاهز إلى الانتظار عند تنازع الأقفال"
      }
    ],
    explanation: {
      en: "When a running thread blocks for I/O or terminates, it has no choice but to yield the CPU; timer/wakeup yields are preemptive decisions.",
      ar: "عندما تنتظر العملية إدخالا أو تنتهي فإنها تخلي المعالج طوعا، أما استباقية المؤقت فتحدث فقط في الجدولة الاستباقية."
    }
  },
  {
    id: "V2-OS-SCH-003",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "CPU vs IO Bound",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does the CPU-burst profile of an I/O-bound application differ from that of a CPU-bound workload?",
      ar: "كيف يختلف نمط نوبات المعالج (CPU-burst) في تطبيق مقيد بالإدخال (I/O-bound) مقارنة بحمل مقيد بالمعالج (CPU-bound)؟"
    },
    correct: {
      en: "An I/O-bound job exhibits many very short CPU bursts interspersed with long device waits",
      ar: "يتميز المقيد بالإدخال بنوبات معالج كثيرة وقصيرة جدا تتخللها فترات انتظار طويلة للأجهزة"
    },
    distractors: [
      {
        en: "An I/O-bound job executes long uninterrupted mathematical loops using minimal kernel syscalls",
        ar: "ينفذ المقيد بالإدخال حلقات رياضية طويلة غير منقطعة باستخدام أقل قدر من استدعاءات النواة"
      },
      {
        en: "A CPU-bound job blocks on socket packets after every 2 assembly instructions in user mode",
        ar: "يتوقف المقيد بالمعالج عند حزم الشبكة بعد كل تعليمتين تجميع في مساحة المستخدم"
      },
      {
        en: "Both workloads trigger identical interrupt frequencies regardless of burst duration distribution",
        ar: "يطلق كلا الحملين نفس تردد المقاطعات بصرف النظر عن توزيع مدد نوبات المعالج"
      }
    ],
    explanation: {
      en: "Interactive and I/O-bound tasks need quick short bursts (e.g., handling keystrokes or packets) before blocking again on I/O.",
      ar: "تحتاج المهام المقيدة بالإدخال إلى استجابة سريعة لنوبات معالج قصيرة قبل أن تعود لانتظار القرص أو الشبكة."
    }
  },
  {
    id: "V2-OS-SCH-004",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Preemptive Tradeoffs",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What kernel concurrency hazard is introduced when an OS adopts Preemptive Scheduling instead of cooperative scheduling?",
      ar: "ما خطر التزامن الذي يظهر في النواة عند اعتماد الجدولة الاستباقية (Preemptive Scheduling) بدلا من التعاونية؟"
    },
    correct: {
      en: "Shared kernel data structures can be left inconsistent if a thread is preempted mid-update",
      ar: "قد تترك هياكل بيانات النواة المشتركة غير متسقة إذا تم إيقاف خيط قسرا في منتصف التعديل"
    },
    distractors: [
      {
        en: "User programs lose virtual address translation and must compute physical offsets manually",
        ar: "تفقد برامج المستخدم ترجمة العناوين الافتراضية وتضطر لحساب الإزاحات الفيزيائية يدويا"
      },
      {
        en: "Hardware timer chips stop generating clock interrupts once more than two threads enter Ready state",
        ar: "تتوقف شرائح المؤقت عن توليد مقاطعات الساعة بمجرد دخول أكثر من خيطين لحالة الجاهزية"
      },
      {
        en: "Files opened in read-only mode become permanently locked across subsequent user logins",
        ar: "تصبح الملفات المفتوحة للقراءة فقط مقفلة للأبد عبر جلسات تسجيل الدخول اللاحقة"
      }
    ],
    explanation: {
      en: "Preemption inside kernel routines requires mutexes, spinlocks, or temporarily disabling interrupts around critical kernel updates.",
      ar: "يتطلب الاستباق داخل النواة استخدام أقفال ومزامنة لحماية التعديلات الجارية على جداول النواة."
    }
  },
  {
    id: "V2-OS-SCH-005",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-fundamentals",
    domain: "Operating Systems",
    topic: "CPU Scheduling",
    subtopic: "Dispatch Latency",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What does the term 'Dispatch Latency' measure in Operating System scheduling?",
      ar: "ماذا يقيس مصطلح 'كمون الإرسال' (Dispatch Latency) في جدولة أنظمة التشغيل؟"
    },
    correct: {
      en: "The elapsed time between stopping one process and starting execution of the newly selected process",
      ar: "الزمن المنقضي بين إيقاف عملية واحدة والبدء الفعلي لتنفيذ العملية المختارة الجديدة"
    },
    distractors: [
      {
        en: "The total clock time from clicking an executable icon until the process deletes its temporary files",
        ar: "الزمن الكلي من النقر على أيقونة البرنامج حتى حذفه لملفاته المؤقتة عند الإغلاق"
      },
      {
        en: "The duration a hard disk platter needs to spin beneath the magnetic read-write head sector",
        ar: "المدة التي يحتاجها قرص التخزين للدوران تحت رأس القراءة والكتابة المغناطيسي"
      },
      {
        en: "The average idle CPU percentage observed while all processes block simultaneously on sockets",
        ar: "متوسط نسبة خمول المعالج المرصودة عندما تحجز كل العمليات في وقت واحد على المقابس"
      }
    ],
    explanation: {
      en: "Dispatch latency is the end-to-end context switch time spent by the dispatcher stopping thread A and launching thread B.",
      ar: "يمثل كمون الإرسال الوقت الفعلي الذي يستغرقه الموزع لإيقاف عملية وتشغيل أخرى، ويجب تقليله لأدنى حد."
    }
  },

  // sess-os-sched-criteria (4)
  {
    id: "V2-OS-SCH-006",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "CPU Scheduling Criteria",
    subtopic: "Metric Formulas",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Process P1 arrives at t=2, has CPU burst 6, and finishes at t=14. What are P1's Turnaround Time and Waiting Time?",
      ar: "وصلت العملية P1 عند t=2، ومده تنفيذها 6، وانتهت عند t=14. ما زمن الاستدارة (Turnaround) وزمن الانتظار (Waiting)؟"
    },
    correct: {
      en: "Turnaround = 12, Waiting = 6",
      ar: "زمن الاستدارة = 12، وزمن الانتظار = 6"
    },
    distractors: [
      {
        en: "Turnaround = 14, Waiting = 8",
        ar: "زمن الاستدارة = 14، وزمن الانتظار = 8"
      },
      {
        en: "Turnaround = 6, Waiting = 12",
        ar: "زمن الاستدارة = 6، وزمن الانتظار = 12"
      },
      {
        en: "Turnaround = 8, Waiting = 2",
        ar: "زمن الاستدارة = 8، وزمن الانتظار = 2"
      }
    ],
    explanation: {
      en: "Turnaround = Completion - Arrival = 14 - 2 = 12. Waiting = Turnaround - Burst = 12 - 6 = 6.",
      ar: "زمن الاستدارة = وقت الانتهاء - وقت الوصول = 14 - 2 = 12. وزمن الانتظار = الاستدارة - مدة التنفيذ = 12 - 6 = 6."
    }
  },
  {
    id: "V2-OS-SCH-007",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "CPU Scheduling Criteria",
    subtopic: "Response Time vs Turnaround",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do interactive desktop and GUI systems optimize Response Time even more than minimal Turnaround Time?",
      ar: "لماذا تركز أنظمة سطح المكتب التفاعلية على تقليل زمن الاستجابة (Response Time) حتى لو لم يكن زمن الاستدارة في الحد الأدنى؟"
    },
    correct: {
      en: "Interactive users judge responsiveness by time to first reaction, not just full batch completion",
      ar: "يحكم المستخدم على السلاسة بسرعة الرد الأولي لا بانتظار انتهاء العملية بأكملها"
    },
    distractors: [
      {
        en: "Response time counts only disk seek latencies and ignores all CPU queue preemption delays completely",
        ar: "زمن الاستجابة يحسب فقط كمون بحث القرص ويتجاهل تأخيرات طابور المعالج بالكامل"
      },
      {
        en: "Lower response time mathematically increases total disk capacity across mirrored RAID partitions",
        ar: "تقليل زمن الاستجابة يزيد رياضيا من سعة القرص الكلية عبر أقسام التخزين المتطابقة"
      },
      {
        en: "Response time can be negative whenever multi-core hyperthreading doubles virtual instruction counts",
        ar: "يمكن أن يكون زمن الاستجابة سالبا عندما يضاعف التعدد الفائق عدد التعليمات الافتراضية"
      }
    ],
    explanation: {
      en: "Response Time = First CPU Run - Arrival. Quick first reaction feels snappy even if total runtime completes later.",
      ar: "زمن الاستجابة يقيس المدة حتى أول تنفيذ، وهو المقياس الأهم في الواجهات التفاعلية."
    }
  },
  {
    id: "V2-OS-SCH-008",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "CPU Scheduling Criteria",
    subtopic: "Throughput & Utilization",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which pair correctly reflects the system-oriented maximization metrics in CPU Scheduling?",
      ar: "أي زوج يعكس بشكل صحيح المقاييس الموجهة للنظام التي نسعى لتعظيمها في جدولة المعالج؟"
    },
    correct: {
      en: "Maximize CPU utilization & throughput; minimize turnaround, wait, and response times",
      ar: "تعظيم استغلال المعالج والإنتاجية، وتقليل أزمنة الاستدارة والانتظار والاستجابة"
    },
    distractors: [
      {
        en: "Maximize Waiting Time and Page Faults while minimizing CPU Utilization and System Calls",
        ar: "تعظيم زمن الانتظار وأخطاء الصفحات مع تقليل استغلال المعالج واستدعاءات النظام"
      },
      {
        en: "Maximize Context Switches per second while locking Throughput at one thread per hour",
        ar: "تعظيم عدد تبديلات السياق بالثانية مع تثبيت الإنتاجية عند خيط واحد كل ساعة"
      },
      {
        en: "Maximize Dispatch Latency and Starvation while minimizing I/O DMA bus bandwidth",
        ar: "تعظيم كمون الإرسال والتجويع مع تقليل عرض نطاق ناقل DMA للإدخال والإخراج"
      }
    ],
    explanation: {
      en: "Schedulers aim to keep hardware busy and finish many jobs per second (max utilization & throughput) while keeping delays low.",
      ar: "الهدف زيادة كفاءة العمل المنجز بالثانية واستثمار المعالج مع تقليص انتظار كل عملية."
    }
  },
  {
    id: "V2-OS-SCH-009",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-criteria",
    domain: "Operating Systems",
    topic: "CPU Scheduling Criteria",
    subtopic: "FCFS Convoy Effect",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Suppose 3 short CPU processes (burst = 2 ms each) arrive just after 1 long CPU process (burst = 30 ms) at t=0 under FCFS. What phenomenon hurts average waiting time?",
      ar: "إذا وصلت 3 عمليات قصيرة (2 ms لكل منها) مباشرة بعد عملية طويلة (30 ms) عند t=0 تحت خوارزمية FCFS، ما الظاهرة التي ترفع متوسط الانتظار؟"
    },
    correct: {
      en: "Convoy Effect: short interactive jobs queue stuck behind one long CPU hog",
      ar: "تأثير القافلة: تتكدس المهام القصيرة التفاعلية منتظرة مهمة طويلة مما يرفع زمن الانتظار"
    },
    distractors: [
      {
        en: "Belady Anomaly: giving a process extra hardware CPU cores counter-intuitively lowers net throughput",
        ar: "شذوذ بيلادي: تخصيص أنوية معالج أكثر للعملية يؤدي بصورة عكسية إلى هبوط إنتاجية النظام كليا"
      },
      {
        en: "Priority Inversion: lower-priority threads acquire timer preemption slots ahead of drivers",
        ar: "انقلاب الأولوية: تحصل الخيوط ذات الأولوية الدنيا على فترات استباق المؤقت قبل التعريفات"
      },
      {
        en: "False Sharing: separate processes thrash each other's disk sector caching pointers in RAM",
        ar: "المشاركة الزائفة: تدمر العمليات المنفصلة مؤشرات تخزين قطاعات القرص لبعضها في الذاكرة"
      }
    ],
    explanation: {
      en: "Wait times become [0, 30, 32, 34] -> avg 24 ms, whereas running short jobs first yields [0, 2, 4, 6] -> avg 3 ms!",
      ar: "في FCFS تنتظر العمليات القصيرة 30 و32 و34 ميلي ثانية، مما يوضح تأثير القافلة مقارنة بجدولة الأقصر أولا."
    }
  },

  // sess-os-sched-sjf-srtf (4)
  {
    id: "V2-OS-SCH-010",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "SRTF Gantt Trace",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Jobs arrive as P1(arrival=0, burst=8), P2(arrival=1, burst=4), P3(arrival=2, burst=2). Using preemptive SRTF, what is P1's Completion Time?",
      ar: "تصل العمليات كالتالي: P1(وصول=0، تنفيذ=8)، P2(وصول=1، تنفيذ=4)، P3(وصول=2، تنفيذ=2). باستخدام SRTF الاستباقية، متى تنتهي P1؟"
    },
    correct: {
      en: "t = 14",
      ar: "عند الزمن t = 14"
    },
    distractors: [
      {
        en: "t = 8",
        ar: "عند الزمن t = 8"
      },
      {
        en: "t = 10",
        ar: "عند الزمن t = 10"
      },
      {
        en: "t = 12",
        ar: "عند الزمن t = 12"
      }
    ],
    explanation: {
      en: "P1 runs [0..1] (rem=7). At t=1, P2(4)<P1(7) runs [1..2] (rem=3). At t=2, P3(2)<P2(3) runs [2..4] (finishes). Then P2 finishes [4..7], and P1 finishes [7..14]!",
      ar: "تعمل P1 ثانية واحدة [0..1] ثم تسبقها P2 [1..2] ثم P3 الأقصر [2..4] ثم تكمل P2 [4..7] وأخيرا تنجز P1 المتبقي [7..14]."
    }
  },
  {
    id: "V2-OS-SCH-011",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "Burst Length Prediction",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Since the OS cannot know a process's future CPU burst in advance, how do practical SJF approximations estimate it?",
      ar: "بما أن نظام التشغيل لا يعرف مدة نوبة المعالج المستقبلية سلفا، كيف يقدرها عمليا لتقريب خوارزمية SJF؟"
    },
    correct: {
      en: "Exponential weighted average: `tau(n+1) = alpha * t_n + (1 - alpha) * tau_n`",
      ar: "المتوسط المتحرك الأسي: `tau(n+1) = alpha * t_n + (1 - alpha) * tau_n` لنوبات المعالج"
    },
    distractors: [
      {
        en: "Dividing compiled ELF binary byte sizes cleanly by hardware L1 instruction cache line dimensions",
        ar: "قسمة حجم الملف التنفيذي بالبايتات على عرض سطر ذاكرة التعليمات الفيزيائي L1 بالمعالج"
      },
      {
        en: "Reading exact runtime cycle bounds embedded statically inside IEEE ELF symbol sections",
        ar: "قراءة حدود الدورات الزمنية الدقيقة المضمنة ثابتا داخل مقاطع رموز ELF القياسية"
      },
      {
        en: "Sampling hardware PCIe interrupt rates and setting burst length equal to page fault counts",
        ar: "أخذ عينات من تردد مقاطعات PCIe ومساواة مدة النوبة بعدد أخطاء الصفحات"
      }
    ],
    explanation: {
      en: "Exponential averaging weights recent observed bursts (t_n) alongside past history (tau_n), typically with alpha around 0.5.",
      ar: "يعطي المتوسط الأسي وزنا للنبضة الأخيرة مع الحفاظ على سجل التقديرات السابقة بتحكم المعامل alpha."
    }
  },
  {
    id: "V2-OS-SCH-012",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "Optimality Proof & Starvation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is SJF/SRTF provably optimal for average waiting time, yet unsafe without mitigation in real OS kernels?",
      ar: "لماذا تعد SJF/SRTF مثالية رياضيا لتقليل متوسط الانتظار، لكنها غير آمنة دون تعديل في النوى الحقيقية؟"
    },
    correct: {
      en: "Short tasks cut total wait time, yet steady streams of short jobs can starve long CPU tasks forever",
      ar: "تقديم القصيرة يخفض الانتظار، لكن تواليها المستمر قد يجوع المهام الطويلة بلا نهاية"
    },
    distractors: [
      {
        en: "SJF duplicates PCB entries in kernel tables causing stack overflows once threads exceed physical RAM",
        ar: "SJF تكرر مدخلات PCB في جداول النواة مما يسبب فيضان المكدس عند تجاوز عدد الخيوط لحجم RAM"
      },
      {
        en: "SRTF requires non-maskable interrupts on every memory dereference instruction inside user space",
        ar: "تتطلب SRTF مقاطعات غير قابلة للقناع عند كل تعليمة قراءة مؤشر داخل مساحة المستخدم"
      },
      {
        en: "Long processes always starve short processes unless time quantums exceed 5 seconds per thread",
        ar: "المهام الطويلة تجوع القصيرة دائما ما لم يتجاوز شطر الزمن 5 ثوان لكل خيط"
      }
    ],
    explanation: {
      en: "Placing shorter jobs first strictly reduces the wait delay suffered by subsequent waiting processes, but creates starvation risk for long jobs.",
      ar: "تأخير عملية قصيرة يضر بعدد أكبر من المنتظرين، لذا تقدم SJF الأقصر أولا، لكن استمرار المهام القصيرة قد يحرم الطويلة (Starvation)."
    }
  },
  {
    id: "V2-OS-SCH-013",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-sjf-srtf",
    domain: "Operating Systems",
    topic: "SJF & SRTF",
    subtopic: "Non-preemptive SJF vs SRTF",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When all processes arrive simultaneously at t = 0, how do Non-Preemptive SJF and Preemptive SRTF compare?",
      ar: "عندما تصل جميع العمليات معا في اللحظة t = 0، كيف تقارن بين SJF غير الاستباقية و SRTF الاستباقية؟"
    },
    correct: {
      en: "They produce the exact same execution order because no shorter new job arrives mid-burst",
      ar: "تنتجان نفس ترتيب التنفيذ تماما لعدم وصول أي عملية جديدة أقصر أثناء تشغيل عملية حالية"
    },
    distractors: [
      {
        en: "SRTF still preempts every 10ms quantum just like Round Robin scheduling across equal queues",
        ar: "تظل SRTF تقاطع التنفيذ كل 10ms تماما مثل خوارزمية Round Robin عبر الطوابير المتساوية"
      },
      {
        en: "Non-preemptive SJF lowers average wait below SRTF by reordering processes after completion",
        ar: "تخفض SJF غير الاستباقية متوسط الانتظار دون SRTF بإعادة ترتيب العمليات بعد انتهائها"
      },
      {
        en: "SRTF converts CPU-bound processes into daemon zombies once their burst reaches half completion",
        ar: "تحول SRTF العمليات المقيدة بالمعالج إلى عمليات زومبي بمجرد بلوغ نوبتها منتصف التنفيذ"
      }
    ],
    explanation: {
      en: "As a running process executes, its remaining time strictly shrinks, so without later arrivals nothing already waiting can beat it.",
      ar: "أثناء عمل العملية ينقص زمنها المتبقي باستمرار؛ وبدون وصول مهام جديدة لاحقا لن تصبح أي عملية أخرى أقصر منها."
    }
  },

  // sess-os-sched-round-robin (3)
  {
    id: "V2-OS-SCH-014",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "Operating Systems",
    topic: "Round Robin",
    subtopic: "Time Quantum Choice",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What occurs if the Round Robin Time Quantum (q) is configured to be extremely large (larger than every process's burst)?",
      ar: "ماذا يحدث إذا تم ضبط شطر الزمن (Time Quantum q) في Round Robin ليكون كبيرا جدا (أكبر من نوبة كل عملية)؟"
    },
    correct: {
      en: "Round Robin degenerates cleanly into First-Come, First-Served (FCFS) scheduling",
      ar: "تتحول Round Robin فعليا إلى جدولة القادم أولا يخدم أولا (FCFS)"
    },
    distractors: [
      {
        en: "Round Robin degrades into constant processor thrashing due to millions of timer interrupts",
        ar: "تنهار Round Robin إلى تخبط مستمر للمعالج بسبب ملايين مقاطعات المؤقت"
      },
      {
        en: "Short interactive processes automatically jump ahead of waiting batches as in SRTF",
        ar: "تقفز العمليات التفاعلية القصيرة تلقائيا أمام المهام الطويلة كما في خوارزمية SRTF"
      },
      {
        en: "Every ready thread executes simultaneously via hyper-threading on a single physical core",
        ar: "يتنفذ كل خيط جاهز بالتوازي في نفس اللحظة عبر التعدد الفائق على نواة واحدة"
      }
    ],
    explanation: {
      en: "When q exceeds maximum burst length, each job finishes in one slice without timer preemption, identical to FIFO/FCFS.",
      ar: "إذا تجاوز شطر الزمن مدة كل نوبة، ستكمل كل عملية تنفيذها دفعة واحدة قبل انتهاء المؤقت فتطابق FCFS."
    }
  },
  {
    id: "V2-OS-SCH-015",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "Operating Systems",
    topic: "Round Robin",
    subtopic: "Time Quantum Lower Bound",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "If context switching takes 1 ms and Round Robin sets Time Quantum q = 1 ms, what efficiency problem arises?",
      ar: "إذا كان تبديل السياق يستغرق 1 ms وتم ضبط شطر الزمن q = 1 ms في Round Robin، ما مشكلة الكفاءة الناتجة؟"
    },
    correct: {
      en: "Up to 50% of CPU time is lost to pure context-switch overhead instead of executing user code",
      ar: "يضيع ما يصل إلى 50% من وقت المعالج كعبء تبديل سياق خالص بدلا من تنفيذ شيفرة التطبيقات"
    },
    distractors: [
      {
        en: "Timer hardware resets virtual page flags and forces full disk snapshots on every slice",
        ar: "يعيد عتاد المؤقت ضبط أعلام الصفحات الافتراضية ويجبر لقطات القرص عند كل شريحة"
      },
      {
        en: "Average turnaround time automatically reaches the strict mathematical lower bound of SRTF",
        ar: "يصل متوسط زمن الاستدارة تلقائيا إلى الحد الأدنى الرياضي الصارم لخوارزمية SRTF"
      },
      {
        en: "Child processes stop inheriting environment blocks across subsequent fork() system calls",
        ar: "تتوقف العمليات الابنة عن وراثة كتل البيئة عبر استدعاءات fork() اللاحقة"
      }
    ],
    explanation: {
      en: "For every 1 ms of useful work, 1 ms is wasted switching: q must stay much larger than context-switch latency (e.g., 10-100 ms).",
      ar: "للحفاظ على كفاءة عالية، يجب أن يكون شطر الزمن q أكبر بأضعاف من زمن تبديل السياق (غالبا 10-100 ms مقابل ميكروثوان للتبديل)."
    }
  },
  {
    id: "V2-OS-SCH-016",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-round-robin",
    domain: "Operating Systems",
    topic: "Round Robin",
    subtopic: "Gantt Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "At t=0, P1(burst=5), P2(burst=3), and P3(burst=2) sit in Ready order. With Round Robin q=2, at what time does P1 finish completely?",
      ar: "عند t=0 توجد بالترتيب: P1(مدة=5)، P2(مدة=3)، P3(مدة=2). بجدولة Round Robin و q=2، متى تنتهي P1 كليا؟"
    },
    correct: {
      en: "t = 10",
      ar: "عند الزمن t = 10"
    },
    distractors: [
      {
        en: "t = 8",
        ar: "عند الزمن t = 8"
      },
      {
        en: "t = 9",
        ar: "عند الزمن t = 9"
      },
      {
        en: "t = 6",
        ar: "عند الزمن t = 6"
      }
    ],
    explanation: {
      en: "Trace: P1[0..2](rem=3), P2[2..4](rem=1), P3[4..6](done), P1[6..8](rem=1), P2[8..9](done), P1[9..10](done)!",
      ar: "التتبع: P1[0..2] ثم P2[2..4] ثم P3[4..6](انتهت) ثم P1[6..8] ثم P2[8..9](انتهت) ثم P1[9..10](انتهت)."
    }
  },

  // sess-os-sched-mlq (4)
  {
    id: "V2-OS-SCH-017",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "MLQ Starvation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a strict Multilevel Queue (MLQ) scheduler where processes stay fixed in their assigned class queues, what flaw occurs?",
      ar: "في مجدول الطوابير متعددة المستويات الثابتة (MLQ) حيث لا تنتقل العمليات بين الطوابير، ما العيب الرئيسي الذي قد يظهر؟"
    },
    correct: {
      en: "Lower batch queues starve whenever higher interactive queues stay busy",
      ar: "الطوابير الدنيا (كالمهام الخلفية) تتجوع إذا استمر امتلاء الطوابير التفاعلية العليا"
    },
    distractors: [
      {
        en: "Waiting batch processes promote upward dynamically every time they finish prolonged disk seek bursts cleanly",
        ar: "ترتقي العمليات تلقائيا نحو الطوابير العليا كلما أمضت وقتا طويلا في انتظار عمليات القرص الصلب"
      },
      {
        en: "The dispatcher forbids Round Robin inside separate queues and forces FCFS everywhere",
        ar: "يمنع الموزع خوارزمية Round Robin داخل الطوابير المنفصلة ويفرض FCFS في جميع المستويات"
      },
      {
        en: "Foreground GUI jobs get pushed automatically below batch analytics workloads every timer interrupt",
        ar: "تدفع المهام التفاعلية الأمامية تلقائيا أسفل مهام التحليلات الخلفية عند كل مقاطعة مؤقت"
      }
    ],
    explanation: {
      en: "Static priority MLQ without time-slicing between queues or promotion risks starving low queues indefinitely.",
      ar: "عندما تبقى العمليات محصورة في طابور ذي أولوية دنيا، لا تعمل أبدا ما دامت هناك مهام في الطابور الأعلى."
    }
  },
  {
    id: "V2-OS-SCH-018",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "MLFQ Demotion Rule",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does a Multilevel Feedback Queue (MLFQ) learn to separate CPU-bound hogs from interactive tasks automatically?",
      ar: "كيف يتعلم مجدول الطوابير الارتجاعية (MLFQ) التمييز تلقائيا بين المهام المستهلكة للمعالج والمهام التفاعلية؟"
    },
    correct: {
      en: "Jobs exhausting their full quantum drop priority; jobs yielding early for I/O keep high priority",
      ar: "تُخفض أولوية من يستنفد شطره كاملا، بينما تحتفظ مهام الإدخال المتنازلة مبكرا بالأولوية العالية"
    },
    distractors: [
      {
        en: "Developers annotate exact floating-point burst lengths inside manifest files uploaded before boot",
        ar: "يحدد المطورون مدة نوبات المعالج بدقة داخل ملفات بيانات وصفية قبل إقلاع النظام"
      },
      {
        en: "The kernel randomly promotes half of all background processes once every 60 seconds regardless of behavior",
        ar: "ترقي النواة عشوائيا نصف المهام الخلفية كل 60 ثانية بصرف النظر عن سلوكها التنفيذي"
      },
      {
        en: "Every process enters at the lowest batch priority and rises only after computing 1 million operations",
        ar: "تدخل كل عملية في أدنى طابور خلفي وترتفع فقط بعد تنفيذ مليون عملية حسابية متواصلة"
      }
    ],
    explanation: {
      en: "MLFQ rewards brief I/O-yielding tasks with top responsiveness while dropping long CPU bursts to longer-slice lower queues.",
      ar: "يكافئ MLFQ المهام القصيرة سريعة التوقف ببقائها في القمة، وينقل العمليات الشرهة للمعالج لطوابير ذات أولوية أقل وشرائح أطول."
    }
  },
  {
    id: "V2-OS-SCH-019",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "Priority Boost & Gaming Defense",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What dual purpose does Periodic Priority Boost (or Aging) serve in MLFQ schedulers?",
      ar: "ما الهدف المزدوج للترقية الدورية للأولوية (Priority Boost / Aging) في مجدولات MLFQ؟"
    },
    correct: {
      en: "Stops lower-queue starvation and lets former CPU bursts turning interactive regain snappy service",
      ar: "يمنع تجويع الطوابير الدنيا ويسمح لعملية تحولت من حسابية لتفاعلية باستعادة سرعتها"
    },
    distractors: [
      {
        en: "It resets user file ownership permissions and flushes dirty buffer pages cleanly to disk",
        ar: "يعيد ضبط أذونات ملكية ملفات المستخدم ويفرغ صفحات المخزن المتسخة بأمان إلى القرص"
      },
      {
        en: "It lowers dispatch latency by locking high-priority threads permanently inside hardware L2 cache",
        ar: "يقلل كمون الإرسال بتثبيت الخيوط عالية الأولوية دائما داخل ذاكرة L2 الفيزيائية"
      },
      {
        en: "It lets malicious jobs game the scheduler by calling sleep(0) right before quantum expiration",
        ar: "يسمح للمهام التحايل على المجدول باستدعاء sleep(0) قبل نفاد الشطر الزمني مباشرة"
      }
    ],
    explanation: {
      en: "Resetting waiting processes back to the top queue periodically defeats starvation and adapts to workload phase transitions.",
      ar: "ترقية جميع العمليات دوريا إلى الطابور الأعلى تمنع التجويع وتتيح إعادة تصنيف البرامج التي تغير نمط عملها."
    }
  },
  {
    id: "V2-OS-SCH-020",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-mlq",
    domain: "Operating Systems",
    topic: "MLQ & MLFQ",
    subtopic: "Gaming Mitigation",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a modern MLFQ close the loophole where a process stays top-priority forever by issuing a tiny I/O right before its quantum ends?",
      ar: "كيف يسد MLFQ الحديث ثغرة بقاء عملية في أعلى أولوية للأبد عبر إصدار عملية I/O ضئيلة قبل انتهاء شطرها مباشرة؟"
    },
    correct: {
      en: "Accumulate total CPU budget spent per priority level instead of resetting on early I/O yields",
      ar: "حساب مجموع وقت المعالج المستهلك بالمستوى الحالي بدلا من تصفير العداد عند تنازل الإدخال"
    },
    distractors: [
      {
        en: "Force every process holding open file descriptors into the lowest batch priority immediately",
        ar: "إجبار كل عملية تحتفظ بواصفات ملفات مفتوحة على النزول لأدنى طابور خلفي فورا"
      },
      {
        en: "Turn off preemptive timer interrupts whenever more than two threads enter the Waiting state",
        ar: "تعطيل مقاطعات المؤقت الاستباقية عندما يدخل أكثر من خيطين إلى حالة الانتظار"
      },
      {
        en: "Disable all asynchronous non-blocking syscalls inside user-space runtimes during high load",
        ar: "تعطيل جميع استدعاءات النظام غير الحاجزة في بيئات التشغيل عند ارتفاع الحمل"
      }
    ],
    explanation: {
      en: "Accounting total CPU allotment per level prevents gaming: once a thread uses up its level budget (even across pieces), it demotes.",
      ar: "احتساب الميزانية الكلية للمعالج داخل كل مستوى يمنع التحايل، فتنهبط العملية بمجرد استنفاد حصتها التراكمية."
    }
  },

  // sess-os-sched-comparisons (4)
  {
    id: "V2-OS-SCH-021",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Workload Selection",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "An interactive multi-user SSH server runs 40 terminal sessions and 1 nightly video-encoding job. Which scheduler fits best?",
      ar: "خادم SSH تفاعلي يشغل 40 جلسة طرفية ووظيفة ترميز فيديو ليلية واحدة. أي مجدول يناسب هذا الحمل بشكل أفضل؟"
    },
    correct: {
      en: "MLFQ or fair-share CFS keeps keystrokes snappy without starving long encoding",
      ar: "MLFQ أو الحصص العادلة CFS لضمان استجابة تفاعلية فورية مع حماية مهمة الترميز الطويلة"
    },
    distractors: [
      {
        en: "Strict non-preemptive FCFS allowing overnight encoding tasks to monopolize cores indefinitely",
        ar: "FCFS غير الاستباقية حتى تنهي مهمة الترميز الطويلة عملها بالكامل قبل طباعة أي حرف بالطرفية"
      },
      {
        en: "Strict static non-preemptive SJF without Aging so 2-hour batch jobs permanently wait for idle nights",
        ar: "SJF غير الاستباقية الصارمة دون تقادم بحيث تحرم المهام الطويلة للأبد أثناء نشاط الطرفيات"
      },
      {
        en: "Last-In First-Out stack scheduling ignoring process arrival order across SSH forks",
        ar: "جدولة المكدس LIFO مع تجاهل أزمنة الوصول عبر جميع الجلسات الطرفية المفتوحة"
      }
    ],
    explanation: {
      en: "Mixed interactive + batch servers require preemptive time-sharing with responsiveness bias and anti-starvation protection.",
      ar: "تتطلب الخوادم المختلطة استباقية سريعة للجلسات التفاعلية مع آلية تضمن تقدم المهام الخلفية دون تجويع."
    }
  },
  {
    id: "V2-OS-SCH-022",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Priority Inversion",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Priority Scheduling, what causes Priority Inversion and how do kernels resolve it?",
      ar: "في الجدولة حسب الأولوية (Priority Scheduling)، ما سبب انقلاب الأولوية (Priority Inversion) وكيف تعالجه النواة؟"
    },
    correct: {
      en: "Low task holding high task's mutex gets preempted by medium; fix via Inheritance",
      ar: "خيط أدنى يمسك قفلا لعالٍ فتقاطعه متوسطة؛ وتحل عبر وراثة الأولوية"
    },
    distractors: [
      {
        en: "High-priority user threads trigger page faults repeatedly until locked permanently into CPU L1 cache lines",
        ar: "يطلق خيط عالي الأولوية أخطاء صفحات متكررة ويُعالج بتثبيت صفحاته دائما داخل كاش المعالج L1"
      },
      {
        en: "Medium-priority threads hold too many file descriptors; fixed by switching the kernel to FCFS queues",
        ar: "تمتلك الخيوط متوسطة الأولوية الكثير من واصفات الملفات؛ ويحل بتحويل النواة إلى طوابير FCFS"
      },
      {
        en: "Two processes fork simultaneously with matching PIDs; fixed by disabling virtual address relocation",
        ar: "تتفرع عمليتان في نفس اللحظة بنفس معرف PID؛ ويحل بتعطيل إعادة توجيه العناوين الافتراضية"
      }
    ],
    explanation: {
      en: "Priority Inheritance temporarily boosts the lock-holding low-priority task to the waiting high-priority task's level until it unlocks.",
      ar: "يرفع بروتوكول وراثة الأولوية مستوى مالك القفل مؤقتا لمستوى المنتظر الأعلى حتى يفرج عن القفل بسرعة."
    }
  },
  {
    id: "V2-OS-SCH-023",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Batch Avg Waiting Calc",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "At t=0, P1=10, P2=2, P3=4 arrive simultaneously. Compare Avg Waiting Time under FCFS order (P1,P2,P3) vs Non-preemptive SJF.",
      ar: "عند t=0 تصل P1=10 و P2=2 و P3=4 معا. قارن متوسط زمن الانتظار في FCFS بترتيب (P1,P2,P3) مقابل SJF."
    },
    correct: {
      en: "FCFS avg wait = 7.33 vs SJF avg wait = 2.67",
      ar: "متوسط انتظار FCFS هو 7.33 مقابل 2.67 في SJF"
    },
    distractors: [
      {
        en: "FCFS avg wait = 2.67 vs SJF avg wait = 7.33",
        ar: "متوسط انتظار FCFS هو 2.67 مقابل 7.33 في SJF"
      },
      {
        en: "Both algorithms tie at exactly 5.00 ms wait time",
        ar: "تتساوى الخوارزميتان تماما عند متوسط انتظار 5.00"
      },
      {
        en: "FCFS avg wait = 11.0 vs SJF avg wait = 6.00",
        ar: "متوسط انتظار FCFS هو 11.0 مقابل 6.00 في SJF"
      }
    ],
    explanation: {
      en: "FCFS waits: P1=0, P2=10, P3=12 -> 22/3 = 7.33. SJF runs P2(2), P3(4), P1(10) -> waits: 0, 2, 6 -> 8/3 = 2.67!",
      ar: "انتظار FCFS: (0+10+12)/3 = 7.33. وفي SJF الترتيب P2 ثم P3 ثم P1: (0+2+6)/3 = 2.67."
    }
  },
  {
    id: "V2-OS-SCH-024",
    unitId: "unit-os-cpu-scheduling",
    sessionId: "sess-os-sched-comparisons",
    domain: "Operating Systems",
    topic: "Scheduling Comparisons",
    subtopic: "Linux CFS Intuition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In fair-share scheduling such as Linux CFS (Completely Fair Scheduler), what value determines which runnable thread runs next?",
      ar: "في الجدولة العادلة مثل Linux CFS، أي قيمة تحدد الخيط القابل للتشغيل الذي يحصل على الدور التالي؟"
    },
    correct: {
      en: "The thread with the lowest accumulated virtual runtime (vruntime) stored leftmost in a Red-Black tree",
      ar: "الخيط صاحب أقل زمن تنفيذ افتراضي متراكم (vruntime) في أقصى يسار شجرة Red-Black"
    },
    distractors: [
      {
        en: "The thread with the largest raw executable size on disk measured during process creation",
        ar: "الخيط ذو الحجم التنفيذي الأكبر على القرص والمقاس عند إنشاء العملية"
      },
      {
        en: "The thread whose Process ID modulo total core count yields zero at each clock interrupt",
        ar: "الخيط الذي يعطي باقي قسمة معرف PID الخاص به على عدد الأنوية صفرا عند المقاطعة"
      },
      {
        en: "The thread that most recently blocked on a swap partition disk read during paging",
        ar: "الخيط الذي توقف أحدث مرة على قراءة قسم التبديل أثناء إدارة الذاكرة"
      }
    ],
    explanation: {
      en: "CFS orders runnable tasks by vruntime (weighted by nice priority) in an RB-tree and picks the leftmost node in O(log N) / O(1) cached.",
      ar: "يرتب CFS المهام حسب vruntime داخل شجرة Red-Black ويختار المهمة الأقل استهلاكا في أقصى اليسار لضمان العدالة."
    }
  },

  // unit-os-synchronization: 9 questions across 3 sessions
  {
    id: "V2-OS-SYN-001",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Process Synchronization",
    subtopic: "Race Condition Trace",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Two threads concurrently run `count++` on shared variable `count = 10` without locks. Why can the final value become `11` instead of `12`?",
      ar: "ينفذ خيطان `count++` بالتزامن على متغير مشترك `count = 10` دون أقفال. لماذا قد تصبح النتيجة النهائية `11` بدلا من `12`؟"
    },
    correct: {
      en: "Both threads load 10 into private registers before either stores 11 back, losing one increment update",
      ar: "يقرأ كلا الخيطين القيمة 10 في مسجلاتهما الخاصة قبل أن يكتب أي منهما 11 فتضيع زيادة واحدة"
    },
    distractors: [
      {
        en: "Modern C compilers optimize away shared static integers unless marked asynchronous inside main()",
        ar: "تحذف المترجمات الحديثة المتغيرات الساكنة المشتركة ما لم تعلم بأنها غير متزامنة داخل main()"
      },
      {
        en: "CPU caches isolate stack registers permanently across processes, turning arithmetic into zero-ops",
        ar: "تعزل ذاكرة الكاش مسجلات المكدس دائما عبر العمليات محولة العمليات الحسابية إلى لا-عملية"
      },
      {
        en: "The second thread traps in Kernel Mode and rolls back register state upon seeing an unaligned word",
        ar: "يقع الخيط الثاني في فخ وضع النواة ويتراجع عن حالة المسجل عند رؤية كلمة ذاكرة غير محاذاة"
      }
    ],
    explanation: {
      en: "`count++` is 3 machine ops (Load-Add-Store); interleaving both Loads before Stores loses an increment (lost update race condition).",
      ar: "عملية الزيادة تتحول لثلاث خطوات آلة (قراءة، جمع، كتابة) وتداخل القراءتين قبل الكتابتين يسبب ضياع أحد التحديثين."
    }
  },
  {
    id: "V2-OS-SYN-002",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Process Synchronization",
    subtopic: "Critical Section Criteria",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What does the 'Bounded Waiting' requirement mandate for a valid Critical-Section solution?",
      ar: "ماذا يشترط مبدأ 'الانتظار المحدود' (Bounded Waiting) في الحل الصحيح لمشكلة المقطع الحرج (Critical Section)؟"
    },
    correct: {
      en: "There is an upper limit on how many times competing threads may enter after a thread has requested entry",
      ar: "وجود حد أقصى لعدد المرات التي يسمح فيها للخيوط المنافسة بالدخول بعد طلب خيط ما الدخول للمقطع الحرج"
    },
    distractors: [
      {
        en: "Every critical section body must complete inside one millisecond without allocating heap memory",
        ar: "يجب أن ينتهي جسم كل مقطع حرج خلال ميلي ثانية واحدة دون تخصيص أي ذاكرة Heap"
      },
      {
        en: "Threads waiting outside the lock keep physical registers frozen without timer interrupts",
        ar: "تبقي الخيوط المنتظرة خارج القفل مسجلاتها الفيزيائية مجمدة دون تلقي مقاطعات المؤقت"
      },
      {
        en: "At least two threads may read shared global variables concurrently provided neither clears pointers",
        ar: "يسمح لخيطين على الأقل بقراءة المتغيرات المشتركة بالتزامن ما دام كلاهما لا يمسح المؤشرات"
      }
    ],
    explanation: {
      en: "Together with Mutual Exclusion (at most 1 inside) and Progress (no idle postponement), Bounded Waiting rules out starvation.",
      ar: "بجانب الاستبعاد المتبادل والتقدم، يضمن الانتظار المحدود عدم تجويع أي خيط طالب للدخول إلى الأبد."
    }
  },
  {
    id: "V2-OS-SYN-003",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Process Synchronization",
    subtopic: "Progress Criterion",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which condition breaks the 'Progress' rule even if Mutual Exclusion holds?",
      ar: "أي حالة تكسر شرط 'التقدم' (Progress) حتى مع تحقق شرط الاستبعاد المتبادل؟"
    },
    correct: {
      en: "Threads outside their remainder sections prevent eager idle threads from deciding who enters next",
      ar: "تحكم خيوط غير مهتمة بدخول المقطع الحرج أو تأخير الاختيار رغم خلو المقطع الحرج من أي منفذ"
    },
    distractors: [
      {
        en: "Two threads accidentally execute inside the critical section concurrently causing dirty writes",
        ar: "دخول خيطين معا بالخطأ إلى داخل المقطع الحرج مما ينتج كتابات متضاربة"
      },
      {
        en: "A process terminates normally inside its remainder section while another enters cleanly",
        ar: "إنهاء عملية تنفيذها طبيعيا في القسم المتبقي بينما تدخل عملية أخرى بأمان"
      },
      {
        en: "CPU clock scaling boosts thread frequency on single-core embedded boards without timers",
        ar: "رفع تردد ساعة المعالج لسرعة الخيوط على لوحات مدمجة أحادية النواة بدون مؤقتات"
      }
    ],
    explanation: {
      en: "Progress forbids strict turn-taking locks where Thread A idle in remainder blocks Thread B twice in a row.",
      ar: "يمنع التقدم آليات التناوب الصارمة التي تعطل خيطا جاهزا لمجرد أن الخيط الآخر غير محتاج للدخول."
    }
  },
  {
    id: "V2-OS-SYN-004",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "Operating Systems",
    topic: "Mutex & Atomics",
    subtopic: "Spinlock vs Mutex",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When is a busy-wait Spinlock preferable over a sleeping Mutex lock on a multi-core CPU?",
      ar: "متى يفضل استخدام قفل الدوران (Spinlock) بدلا من القفل المعلق (Sleeping Mutex) على معالج متعدد الأنوية؟"
    },
    correct: {
      en: "When lock hold lasts shorter than two OS context switches (microsecond kernel updates)",
      ar: "عندما تكون مدة إمساك القفل أقصر من تبديلي سياق (تحديثات بميكروثوان داخل النواة)"
    },
    distractors: [
      {
        en: "Exclusively on single-core machines whenever critical sections perform blocking network reads",
        ar: "على المعالجات أحادية النواة كلما كان المقطع الحرج ينفذ عمليات قراءة متزامنة بطيئة من الشبكة"
      },
      {
        en: "When multiple background threads contend on a lock held across network socket waits",
        ar: "عندما تتنافس خيوط خلفية متعددة على قفل محتجز طوال مدة انتظار حزم الشبكة"
      },
      {
        en: "Whenever virtual memory is disabled and threads operate without hardware atomic instructions",
        ar: "عندما تكون الذاكرة الافتراضية معطلة وتعمل الخيوط بدون تعليمات عتاد ذرية"
      }
    ],
    explanation: {
      en: "Spinlocks avoid sleep/wakeup scheduling cost on another core when wait < switch latency; single-core spinning stalls the holder!",
      ar: "يتجنب Spinlock تكلفة تعليق وإيقاظ الخيوط إذا كانت مدة الانتظار ضئيلة جدا، لكنه ضار في النواة الواحدة والانتظار الطويل."
    }
  },
  {
    id: "V2-OS-SYN-005",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "Operating Systems",
    topic: "Mutex & Atomics",
    subtopic: "Hardware Atomics",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What hardware property makes `Compare-and-Swap (CAS)` immune to multi-core race conditions?",
      ar: "ما الخاصية العتادية التي تجعل تعليمة `Compare-and-Swap (CAS)` محصنة ضد حالات التسابق بين الأنوية؟"
    },
    correct: {
      en: "Read, compare, and conditional write run atomically as one hardware instruction",
      ar: "القراءة والمقارنة والكتابة المشروطة تنفذ كتعليمة عتادية واحدة غير قابلة للتجزئة"
    },
    distractors: [
      {
        en: "Compare-And-Swap freezes all running machine processes simultaneously using a full kernel trap call",
        ar: "توقف تعليمة CAS كل عمليات المستخدم عبر الجهاز بالكامل عبر استدعاء فخ نظام كامل داخل النواة"
      },
      {
        en: "CAS stores copies of local stack variables permanently on NVMe SSD sectors for locking",
        ar: "تخزن CAS نسخا من متغيرات المكدس المحلية دائما على قطاعات NVMe SSD لأغراض القفل"
      },
      {
        en: "CAS forces the compiler to convert recursive calls into pure mathematical expressions",
        ar: "تجبر CAS المترجم على تحويل الاستدعاءات العودية إلى تعابير رياضية خالصة"
      }
    ],
    explanation: {
      en: "Hardware cache-coherency / bus locking guarantees no other core interleaves between compare and swap.",
      ar: "يضمن العتاد (ببروتوكولات تماسك الكاش) عدم تداخل أي نواة أخرى بين خطوة القراءة والمقارنة والكتابة."
    }
  },
  {
    id: "V2-OS-SYN-006",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "Operating Systems",
    topic: "Mutex & Atomics",
    subtopic: "Condition Variables while loop",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why should a thread waiting on a Condition Variable check its predicate inside `while (!ready) wait(&cond, &mtx)` rather than `if (!ready)`?",
      ar: "لماذا يجب فحص الشرط حول متغير الحالة بـ `while (!ready) wait(...)` بدلا من `if (!ready)`؟"
    },
    correct: {
      en: "Another thread can consume the condition before woken thread re-locks (Mesa/spurious)",
      ar: "قد يسبق خيط آخر ويستهلك الشرط قبل استعادة الخيط للقفل (دلالات Mesa والاستيقاظ الزائف)"
    },
    distractors: [
      {
        en: "Standard `if` conditional statements raise syntax compiler errors inside mutex critical sections",
        ar: "جمل `if` العادية في لغة C++ تطلق أخطاء ترجمة نحوية داخل المقاطع المحمية بالأقفال"
      },
      {
        en: "`while` automatically grants higher CPU scheduling priority than foreground kernel tasks",
        ar: "تمنح حلقة `while` تلقائيا أولوية جدولة معالج أعلى من مهام النواة الأمامية"
      },
      {
        en: "`wait()` skips releasing the mutex on the first check unless wrapped inside a loop body",
        ar: "تتجاوز دالة `wait()` تحرير القفل في الفحص الأول ما لم توضع داخل جسم حلقة"
      }
    ],
    explanation: {
      en: "Under Mesa semantics and POSIX spurious wakeups, returning from wait() does not prove the predicate STILL holds once mutex is reacquired.",
      ar: "قد تتغير الحالة بين لحظة الإيقاظ ولحظة استلام القفل مجددا أو يحدث استيقاظ زائف، لذا نعيد التحقق بالـ while."
    }
  },
  {
    id: "V2-OS-SYN-007",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "Operating Systems",
    topic: "Semaphores",
    subtopic: "Producer Consumer Ordering",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Bounded-Buffer Producer-Consumer, what disaster happens if a producer calls `wait(mutex)` BEFORE `wait(empty)`?",
      ar: "في مشكلة المنتج والمستهلك بمخزن محدود، ما الكارثة التي تقع إذا استدعى المنتج `wait(mutex)` قبل `wait(empty)`؟"
    },
    correct: {
      en: "Deadlock: full buffer sends producer to sleep on `empty` while holding `mutex`, blocking consumers",
      ar: "اختناق Deadlock: ينام المنتج ممسكا بـ `mutex` عند امتلاء المخزن فيمنع المستهلك من الإفراغ"
    },
    distractors: [
      {
        en: "Buffer overflow: producers write past array bounds because `mutex` zero-initializes array indices",
        ar: "فيضان المخزن: يكتب المنتجون خارج حدود المصفوفة لأن `mutex` يصفر فهارس المصفوفة"
      },
      {
        en: "False sharing: multiple CPU cores invalidate cache lines on `empty` until consumers terminate",
        ar: "مشاركة زائفة: تبطل الأنوية المتعددة أسطر الكاش على `empty` حتى يتوقف المستهلكون"
      },
      {
        en: "Infinite busy spinning: consumers continuously decrement negative counts in the kernel slab",
        ar: "دوران لا نهائي مشغول: ينقص المستهلكون العدادات السالبة باستمرار في ذاكرة النواة"
      }
    ],
    explanation: {
      en: "Always acquire counting resource semaphores (`empty` / `full`) BEFORE locking mutual-exclusion `mutex` to preserve lock ordering.",
      ar: "يجب دائما الانتظار على سيمافور المورد (`empty`/`full`) قبل أخذ القفل الحصري `mutex` حتى لا ينغلق طريق المستهلك."
    }
  },
  {
    id: "V2-OS-SYN-008",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "Operating Systems",
    topic: "Semaphores",
    subtopic: "Semaphore vs Mutex Ownership",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What key semantic ownership rule separates a Mutex from a Counting/Binary Semaphore?",
      ar: "ما قاعدة الملكية الأساسية التي تفرق القفل الحصري (Mutex) عن السيمافور (Semaphore)؟"
    },
    correct: {
      en: "Only the thread that locked a Mutex should unlock it, whereas any thread (or ISR) may call signal/post on a Semaphore",
      ar: "الخيط الذي قفل الـ Mutex فقط يجب أن يفتحه، بينما يمكن لأي خيط إرسال signal/post على السيمافور"
    },
    distractors: [
      {
        en: "Semaphores allow unlimited simultaneous writes inside critical sections while Mutexes execute spin loops",
        ar: "تسمح السيمافورات بكتابات متزامنة غير محدودة داخل المقطع الحرج بينما تدور الـ Mutexes دائما"
      },
      {
        en: "Mutexes support negative integer initial values while Semaphores are restricted solely to boolean flags",
        ar: "تدعم الـ Mutexes قيما ابتدائية سالبة بينما تقتصر السيمافورات حصرا على أعلام منطقية ثنائية"
      },
      {
        en: "Semaphores operate strictly in user space without syscalls while Mutexes require supervisor BIOS calls",
        ar: "تعمل السيمافورات في مساحة المستخدم فقط دون استدعاءات نظام بينما تتطلب الـ Mutexes استدعاءات BIOS"
      }
    ],
    explanation: {
      en: "Because semaphores serve cross-thread signaling (producer waits empty, consumer posts empty), ownership does not apply to them.",
      ar: "السيمافور أداة إشارات وتنسيق عددي بين خيوط مختلفة (أحدها ينتظر والآخر يطلق)، بخلاف الـ Mutex ذي الملكية الحصرية."
    }
  },
  {
    id: "V2-OS-SYN-009",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "Operating Systems",
    topic: "Semaphores",
    subtopic: "Dining Philosophers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In the Dining Philosophers problem, how does making one philosopher pick up the right chopstick before the left prevent deadlock?",
      ar: "في مشكلة الفلاسفة المتعشين (Dining Philosophers)، كيف يمنع قلب ترتيب أخذ العيدان عند فيلسوف واحد وقوع الاختناق؟"
    },
    correct: {
      en: "Breaks Circular Wait symmetry so at least one philosopher finishes and releases",
      ar: "يكسر الانتظار الدائري ليتمكن فيلسوف واحد على الأقل من الأكل والإفراج عن العودين"
    },
    distractors: [
      {
        en: "Grants all 5 philosophers matching priority inheritance locks orchestrated via PCI DMA ring controllers",
        ar: "يمنح الفلاسفة الخمسة رموز وراثة أولوية متطابقة تدار مركزيا عبر متحكمات النقل المباشر DMA"
      },
      {
        en: "It disables mutual exclusion on forks so neighbors can hold the same shared chopstick simultaneously",
        ar: "يعطل الاستبعاد المتبادل على العيدان ليتمكن الجيران من إمساك نفس العود في الوقت نفسه"
      },
      {
        en: "It converts every blocking `wait()` operation into a non-preemptive kernel termination signal",
        ar: "يحول كل عملية `wait()` حاجزة إلى إشارة إنهاء فورية غير استباقية داخل النواة"
      }
    ],
    explanation: {
      en: "Breaking cyclic resource-acquisition order guarantees a global total order (low-index lock first), preventing circular chains.",
      ar: "كسر التماثل يفرض ترتيبا لا يوجد فيه مسار دائري من الانتظار، وهو ما يلغي أحد شروط الاختناق الأربعة."
    }
  },

  // unit-os-deadlocks: 10 questions across 3 sessions
  {
    id: "V2-OS-DLK-001",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "Operating Systems",
    topic: "Deadlocks",
    subtopic: "Coffman Conditions",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which set lists ALL FOUR necessary Coffman conditions for a Deadlock to arise?",
      ar: "أي مجموعة تسرد جميع شروط كوفمان الأربعة الضرورية لحدوث الاختناق (Deadlock)؟"
    },
    correct: {
      en: "Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait",
      ar: "الاستبعاد المتبادل، الاحتجاز والانتظار، عدم الاستباق، والانتظار الدائري"
    },
    distractors: [
      {
        en: "Mutual Exclusion Guarantees, Guaranteed Progress, Bounded Waiting Limits, and Priority Inheritance",
        ar: "الاستبعاد المتبادل، شرط التقدم، الانتظار المحدود الزمني، وآلية وراثة الأولوية للخيوط"
      },
      {
        en: "Starvation, Context Switching, External Fragmentation, Belady's Anomaly",
        ar: "التجويع، تبديل السياق، التجزئة الخارجية، وشذوذ بيلادي"
      },
      {
        en: "Spatial Locality, Temporal Locality, Cache Coherency, Copy-on-Write",
        ar: "المحلية المكانية، المحلية الزمنية، تماسك الكاش، والنسخ عند الكتابة"
      }
    ],
    explanation: {
      en: "All four Coffman conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) must hold simultaneously for deadlock.",
      ar: "يجب اجتماع الشروط الأربعة معا (الاستبعاد المتبادل، الاحتجاز والانتظار، منع الاستيلاء، الانتظار الدائري) كي يقع الاختناق."
    }
  },
  {
    id: "V2-OS-DLK-002",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "Operating Systems",
    topic: "Deadlocks",
    subtopic: "RAG Multi-Instance",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a Resource Allocation Graph (RAG), when does a directed cycle PROVE a deadlock rather than merely indicating a risk?",
      ar: "في رسم تخصيص الموارد (Resource Allocation Graph)، متى يثبت وجود حلقة مفرغة حدوث اختناق فعلي لا مجرد احتمال؟"
    },
    correct: {
      en: "Whenever every resource type involved in the cycle has only a single instance",
      ar: "عندما يحتوي كل نوع مورد مشارك في الحلقة على نسخة واحدة فقط (Single Instance)"
    },
    distractors: [
      {
        en: "Whenever all processes in the cycle run under Round Robin scheduling with quantum > 10 ms",
        ar: "عندما تعمل كل العمليات في الحلقة بجدولة Round Robin بشطر زمني أكبر من 10 ms"
      },
      {
        en: "Whenever multiple free instances exist for every resource type outside the directed edges",
        ar: "عندما تتوفر نسخ حرة متعددة من كل نوع مورد خارج الحواف الموجهة في الرسم"
      },
      {
        en: "Whenever no process holds any assigned resource edge and edges are only requests",
        ar: "عندما لا تمتلك أي عملية حافة تخصيص بعد وتكون جميع الحواف عبارة عن طلبات فقط"
      }
    ],
    explanation: {
      en: "Single-instance cycles = necessary & sufficient for deadlock. Multi-instance cycles may resolve if an external process releases an instance.",
      ar: "في الموارد أحادية النسخة تعني الحلقة اختناقا أكيدا؛ أما في متعددة النسخ فقد تحرر عملية خارج الحلقة نسخة فتنفك الدورة."
    }
  },
  {
    id: "V2-OS-DLK-003",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "Operating Systems",
    topic: "Deadlocks",
    subtopic: "Circular vs Hold&Wait",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Two processes P1 and P2 each hold lock A or B exclusively: P1 holds A and waits for B; P2 holds B and waits for C (held by free exiting P3). Is this a deadlock?",
      ar: "العملية P1 تمسك A وتنتظر B، و P2 تمسك B وتنتظر C الذي تمسكه P3 وتوشك على إنهائه وإطلاقه. هل هذه حالة اختناق؟"
    },
    correct: {
      en: "No deadlock: once P3 frees C, P2 acquires C, finishes and frees B, unblocking P1 cleanly",
      ar: "لا يوجد اختناق: بمجرد تحرير P3 لـ C تكمل P2 وتطلق B، فتتقدم P1 دون عائق"
    },
    distractors: [
      {
        en: "Yes, deadlock exists because P1 holds A while requesting B without releasing prior locks",
        ar: "نعم يوجد اختناق لأن P1 تمسك A بينما تطلب B دون تحرير أقفالها السابقة"
      },
      {
        en: "Yes, deadlock exists permanently unless P3 sends a SIGKILL interrupt signal to P1",
        ar: "نعم يوجد اختناق دائم ما لم ترسل P3 إشارة قتل SIGKILL إلى P1"
      },
      {
        en: "It turns immediately into thrashing because three locks exceed L1 cache line counts",
        ar: "تتحول فورا إلى تخبط لأن ثلاثة أقفال تتجاوز عدد أسطر ذاكرة L1 المؤقتة"
      }
    ],
    explanation: {
      en: "Circular Wait does not exist (P1 -> P2 -> P3 terminates cleanly), proving all 4 Coffman conditions are required.",
      ar: "السلسلة تنتهي عند P3 غير المحجوزة، فشرط الانتظار الدائري غائب لذا لا يوجد اختناق."
    }
  },
  {
    id: "V2-OS-DLK-004",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "Operating Systems",
    topic: "Deadlock Avoidance",
    subtopic: "Lock Ordering",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which Deadlock Prevention discipline is most widely used in real-world multithreaded codebases because it is practical and starvation-free?",
      ar: "أي أسلوب لمنع الاختناق هو الأكثر استخداما عمليا في البرمجيات متعددة الخيوط لبساطته وأمانه؟"
    },
    correct: {
      en: "Breaking Circular Wait by enforcing a strict global ascending lock-acquisition order across threads",
      ar: "كسر الانتظار الدائري بفرض ترتيب عالمي صارم ومتصاعد للحصول على الأقفال عبر كل الخيوط"
    },
    distractors: [
      {
        en: "Breaking Mutual Exclusion on database balance updates so concurrent threads overwrite balances freely",
        ar: "إلغاء الاستبعاد المتبادل على تحديثات الأرصدة المالية لتكتب الخيوط فوق بعضها بحرية"
      },
      {
        en: "Preempting memory mutexes halfway through linked-list pointer swaps without cleanup handlers",
        ar: "انتزاع أقفال الذاكرة في منتصف تعديل مؤشرات القائمة المترابطة دون استعادة"
      },
      {
        en: "Requiring every client thread to reboot before acquiring a second TCP connection handle",
        ar: "إلزام كل خيط بإعادة التشغيل قبل طلب مقبض اتصال TCP ثانٍ"
      }
    ],
    explanation: {
      en: "Enforcing lock(min(idA, idB)) before lock(max(idA, idB)) breaks Circular Wait cleanly with negligible runtime overhead.",
      ar: "ترتيب الأقفال تصاعديا (مثلا قفل الأصغر معرفا ثم الأكبر) يمنع تشكل الدوائر بكلفة تنفيذ شبه معدومة."
    }
  },
  {
    id: "V2-OS-DLK-005",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "Operating Systems",
    topic: "Deadlock Avoidance",
    subtopic: "Banker's Algorithm Trace",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Banker's Algorithm with 1 resource type: Available=2, P0 holds 2 (Max=4), P1 holds 3 (Max=5), P2 holds 1 (Max=5). Is the state SAFE?",
      ar: "في خوارزمية المصرفي بمورد واحد: Available=2، و P0 تحجز 2 (أقصى=4)، و P1 تحجز 3 (أقصى=5)، و P2 تحجز 1 (أقصى=5). هل الحالة آمنة (SAFE)؟"
    },
    correct: {
      en: "Safe: P0 or P1 can finish first (Need=2 <= Available=2), returning enough instances to complete all",
      ar: "آمنة: تستطيع P0 أو P1 الانتهاء أولا (تحتاج 2 <= المتاح 2)، ثم إرجاع مواردها لإكمال البقية"
    },
    distractors: [
      {
        en: "Unsafe: Available=2 cannot simultaneously satisfy the combined Need (2+2+4=8) of all three",
        ar: "غير آمنة: المتاح 2 لا يكفي لتلبية إجمالي احتياجات العمليات الثلاث (2+2+4=8) في لحظة واحدة"
      },
      {
        en: "Deadlocked: because P2 holds 1 unit and has Need=4 exceeding currently Available=2",
        ar: "مختنقة: لأن P2 تحجز وحدة واحدة وتحتاج 4 وهي أكبر من المتاح 2 حاليا"
      },
      {
        en: "Unsafe: unless P2 preemptively surrenders its currently allocated instance immediately",
        ar: "غير آمنة: ما لم تتنازل P2 استباقيا عن نسختها المخصصة حاليا فورا"
      }
    ],
    explanation: {
      en: "Safe sequence <P0, P1, P2>: Avail=2 satisfies P0(Need=2)->Avail=4; then P1(Need=2)->Avail=7; then P2(Need=4) runs cleanly!",
      ar: "المتسلسلة الآمنة <P0, P1, P2>: يغطي المتاح 2 احتياج P0 ثم يرتفع إلى 4 ليغطي P1 ثم 7 ليغطي P2."
    }
  },
  {
    id: "V2-OS-DLK-006",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Detection",
    subtopic: "Wait-For Graph",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How is a Wait-For Graph constructed from a single-instance Resource Allocation Graph for periodic deadlock detection?",
      ar: "كيف يتم بناء رسم الانتظار (Wait-For Graph) من رسم تخصيص الموارد أحادي النسخة لاكتشاف الاختناق دوريا؟"
    },
    correct: {
      en: "Drop resource vertices and link `Pi -> Pj` when `Pi` waits on a resource `Pj` holds",
      ar: "حذف عقد الموارد ورسم سهم `Pi -> Pj` كلما انتظرت `Pi` موردا تحتجزه العملية `Pj` حاليا"
    },
    distractors: [
      {
        en: "Strip all process vertices and connect resources solely by CPU burst completion arrival epochs",
        ar: "حذف عقد العمليات كلها وربط الموارد المشتركة زمنيا حسب لحظات انتهاء نوبات المعالج الفردية"
      },
      {
        en: "Draw bidirectional undirected edges between threads running on the same physical CPU socket",
        ar: "رسم حواف غير موجهة ثنائية الاتجاه بين الخيوط التي تعمل على نفس مقبس المعالج"
      },
      {
        en: "Count maximum memory page faults per process and sort PIDs descending in an AVL tree",
        ar: "إحصاء أخطاء الصفحات القصوى لكل عملية وفرز معرفاتها تنازليا في شجرة AVL"
      }
    ],
    explanation: {
      en: "Wait-for graph edges Pi->Pj summarize 'Pi waits on Pj'; running DFS cycle detection in O(V+E) identifies any current deadlock.",
      ar: "رسم الانتظار يربط العملية المنتظرة بالمالكة مباشرة، وأي حلقة مغلقة فيه تعني وجود اختناق حالي."
    }
  },
  {
    id: "V2-OS-DLK-007",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Detection",
    subtopic: "Detection vs Avoidance",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What operational information does Banker's Deadlock Avoidance require up front that Deadlock Detection does NOT?",
      ar: "ما المعلومة المسبقة التي تشترطها خوارزمية المصرفي (Avoidance) ولا يحتاجها كشف الاختناق (Detection)؟"
    },
    correct: {
      en: "Every process must declare its maximum future resource claim (`Max` vector) before execution begins",
      ar: "وجوب تصريح كل عملية سلفا بأقصى احتياج مستقبلي لها من الموارد قبل بدء التنفيذ"
    },
    distractors: [
      {
        en: "Every process must declare its virtual base physical RAM frame index at compile time",
        ar: "وجوب تصريح كل عملية بعنوان إطار الذاكرة الفيزيائية الأساسي وقت الترجمة"
      },
      {
        en: "Detection requires fixed CPU burst predictions whereas Avoidance measures wait-for cycles retroactively",
        ar: "الكشف يتطلب توقع نوبات المعالج الثابتة بينما يقيس التجنب دورات الانتظار بأثر رجعي"
      },
      {
        en: "Avoidance assumes unlimited hardware resource clones whereas Detection requires single-core timers",
        ar: "التجنب يفترض نسخ موارد غير محدودة بينما يتطلب الكشف مؤقتات أحادية النواة"
      }
    ],
    explanation: {
      en: "Banker's checks safety against Max claims proactively; Detection checks Request vectors against Allocation/Available as they currently stand.",
      ar: "التجنب يتطلب معرفة الحد الأقصى المستقبلي (Max)، بينما يفحص الكشف حالة التخصيص والطلبات الفعلية الراهنة فقط."
    }
  },
  {
    id: "V2-OS-DLK-008",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Process Termination & Rollback",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When an OS or DBMS recovers from an active deadlock via Victim Selection (aborting processes or transactions), what factors guide victim choice?",
      ar: "عند التعافي من اختناق نشط عبر اختيار ضحية (إنهاء عملية أو تراجع معاملة)، ما العوامل التي توجه اختيار الضحية؟"
    },
    correct: {
      en: "Lowest priority, least work done so far, fewest resources held, and cheap rollback (avoid starving)",
      ar: "أدنى أولوية، وأقل عمل منجز، وأقل موارد محتجزة، وأرخص كلفة تراجع مع منع التجويع"
    },
    distractors: [
      {
        en: "Always killing PID 1 (init) first because root parent termination clears all user sockets safely",
        ar: "قتل العملية 1 (init) دائما أولا لأن إنهاء الأب الجذري ينظف مقابس المستخدم بأمان"
      },
      {
        en: "Abandoning whichever job holds the smallest executable binary size on the root ext4 filesystem",
        ar: "إلغاء المهمة التي تملك أصغر حجم ملف تنفيذي على نظام الملفات الجذري ext4"
      },
      {
        en: "Increasing the time quantum to infinity so threads finish out of order without releasing mutexes",
        ar: "زيادة شطر الزمن إلى ما لا نهاية لتنهي الخيوط عملها دون تحرير الأقفال المحتجزة"
      }
    ],
    explanation: {
      en: "Recovery balances work lost vs resources freed, and must track victim count so the same job isn't aborted endlessly (starvation).",
      ar: "المعايير تقلل الخسارة وتسرع فك الحلقة، مع مراعاة عدم اختيار نفس المهمة ضحية باستمرار لئلا تجوع."
    }
  },
  {
    id: "V2-OS-DLK-009",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Deadlock vs Livelock",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does Livelock differ from Deadlock at the CPU and thread-state level?",
      ar: "كيف يختلف الإغلاق الحي (Livelock) عن الاختناق (Deadlock) على مستوى حالة الخيط واستهلاك المعالج؟"
    },
    correct: {
      en: "Livelock threads remain runnable burning CPU retrying polite backoff loops without real progress",
      ar: "في Livelock تبقى الخيوط نشطة تستهلك المعالج في التنازل وإعادة المحاولة دون إحراز تقدم"
    },
    distractors: [
      {
        en: "In Livelock all threads sleep permanently in kernel wait queues with 0% CPU consumption",
        ar: "في Livelock تنام كل الخيوط للأبد في طوابير الانتظار باستهلاك 0% من المعالج"
      },
      {
        en: "Livelock only impacts secondary NVMe SSD controllers while Deadlock happens inside ALU pipelines",
        ar: "يصيب Livelock متحكمات القرص فقط بينما يقع الاختناق داخل خطوط أنابيب المعالج"
      },
      {
        en: "Deadlock allows threads to recover spontaneously after 50ms whereas Livelock freezes power rails",
        ar: "يسمح الاختناق للخيوط بالتعافي تلقائيا بعد 50ms بينما يجمد Livelock خطوط الطاقة"
      }
    ],
    explanation: {
      en: "Like two people stepping left/right together in a hallway forever, livelocked threads are not blocked - they stay busy failing.",
      ar: "الخيوط في Livelock ليست عالقة في النوم، بل تتحرك وتستهلك طاقة المعالج بتكرار التنازل وإعادة المحاولة بلا فائدة."
    }
  },
  {
    id: "V2-OS-DLK-010",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Ostrich Algorithm",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do general-purpose OS kernels like Linux and Windows often apply the 'Ostrich Algorithm' to rare user-space deadlocks?",
      ar: "لماذا تتبنى أنظمة التشغيل العامة مثل Linux و Windows غالبا 'خوارزمية النعامة' (Ostrich Algorithm) تجاه اختناقات مساحة المستخدم النادرة؟"
    },
    correct: {
      en: "Continuous overhead of strict deadlock prevention hurts throughput far more than rare manual kills",
      ar: "كلفة المنع الصارم المستمرة تبطئ الأداء دوما أكثر بكثير من احتمال اختناقات نادرة يقتلها المستخدم"
    },
    distractors: [
      {
        en: "Modern x86 CPUs include hardware lock-break units that automatically bypass mutexes after 1 second",
        ar: "تحتوي معالجات x86 الحديثة على وحدات كسر أقفال تتجاوز الأقفال تلقائيا بعد ثانية واحدة"
      },
      {
        en: "User-space programs cannot legally create two concurrent threads inside the same address space",
        ar: "لا تستطيع برامج مساحة المستخدم قانونيا إنشاء خيطين متزامنين داخل نفس مساحة العناوين"
      },
      {
        en: "Ignoring deadlocks compresses process page tables cleanly without flushing TLB entries",
        ar: "تجاهل الاختناقات يضغط جداول صفحات العمليات بأمان دون تفريغ مدخلات TLB"
      }
    ],
    explanation: {
      en: "Whereas safety-critical aviation/DBMS enforce strict deadlock handling, general OSes leave user lock ordering to app programmers.",
      ar: "الموازنة الهندسية تفضل عدم إبطاء كل البرامج بفحوصات مستمرة ما دامت الاختناقات نادرة ويمكن قتل العملية العالقة."
    }
  },

  // unit-os-memory-management: 14 questions across 3 sessions
  {
    id: "V2-OS-MM-001",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Logical vs Physical Address",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What hardware component translates a process's Logical (Virtual) Address into a Physical RAM Address at runtime?",
      ar: "أي مكون عتادي يترجم العنوان المنطقي (Logical/Virtual) للعملية إلى عنوان فيزيائي (Physical) في الـ RAM وقت التشغيل؟"
    },
    correct: {
      en: "The Memory Management Unit (MMU)",
      ar: "وحدة إدارة الذاكرة (Memory Management Unit - MMU)"
    },
    distractors: [
      {
        en: "The Direct Memory Access (DMA) Arbiter",
        ar: "حكم الوصول المباشر للذاكرة (DMA Arbiter)"
      },
      {
        en: "The Short-Term Dispatcher Queue",
        ar: "طابور الموزع قصير المدى"
      },
      {
        en: "The Interrupt Vector Controller (PIC)",
        ar: "متحكم متجه المقاطعات (PIC)"
      }
    ],
    explanation: {
      en: "The CPU issues logical addresses; the MMU translates and bounds-checks them into physical RAM addresses transparently.",
      ar: "يصدر المعالج عناوين منطقية، وتتولى وحدة MMU العتادية فحص حدودها وترجمتها إلى عناوين RAM فعلية فورا."
    }
  },
  {
    id: "V2-OS-MM-002",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Base and Limit Protection",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A process has Relocation (Base) Register = 24000 and Limit Register = 4000. What happens if it reads logical address 4150?",
      ar: "عملية سجلها الأساسي Base=24000 وسجل الحد Limit=4000. ماذا يحدث إذا حاولت قراءة العنوان المنطقي 4150؟"
    },
    correct: {
      en: "The MMU detects `4150 >= 4000` and traps to the OS with a fatal addressing/protection error",
      ar: "تكتشف وحدة MMU أن `4150 >= 4000` وتطلق مقاطعة خطأ حماية/عنونة إلى نظام التشغيل"
    },
    distractors: [
      {
        en: "The MMU wraps around modularly and safely accesses physical memory location 24150",
        ar: "تلتف وحدة MMU حسابيا وتصل بأمان إلى موقع الذاكرة الفيزيائي 24150"
      },
      {
        en: "The MMU expands the process's Limit Register automatically to accommodate 4150 bytes",
        ar: "توسع وحدة MMU سجل الحد تلقائيا لاستيعاب عنوان بطول 4150 بايت"
      },
      {
        en: "It resolves directly to physical address 28150 belonging seamlessly to the shared kernel stack",
        ar: "يُترجم مباشرة إلى العنوان الفيزيائي 28150 التابع لمكدس النواة المشترك"
      }
    ],
    explanation: {
      en: "Valid logical offsets are `[0 .. Limit-1]`. Since 4150 exceeds Limit (4000), the MMU aborts before touching RAM at 28150.",
      ar: "النطاق القانوني يبدأ من 0 حتى Limit-1؛ وتجاوز 4150 للحد 4000 يمنع اختراق ذاكرة عمليات أخرى ويطلق خطأ حماية."
    }
  },
  {
    id: "V2-OS-MM-003",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Address Binding Times",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which Address Binding time is essential for a multitasking OS that may relocate a process in RAM during execution?",
      ar: "أي توقيت لربط العناوين (Address Binding) يعد ضروريا لنظام تشغيل متعدد المهام قد ينقل موقع العملية في RAM أثناء عملها؟"
    },
    correct: {
      en: "Execution-time binding (delayed until runtime via MMU hardware relocation)",
      ar: "الربط وقت التنفيذ (Execution-time Binding) المؤجل لوقت التشغيل بفضل عتاد MMU"
    },
    distractors: [
      {
        en: "Compile-time binding emitting hardcoded absolute physical RAM numbers directly",
        ar: "الربط وقت الترجمة الذي يكتب أرقام عناوين RAM الفيزيائية ثابتة في الملف"
      },
      {
        en: "Pre-boot BIOS ROM binding fixed solely during OS kernel installation",
        ar: "الربط في ذاكرة ROM قبل الإقلاع والمثبت فقط عند تنصيب نظام التشغيل"
      },
      {
        en: "Source-lexing binding hardcoded inside textual comments by C header preprocessors",
        ar: "ربط التحليل النصي المكتوب داخل الترويسات المسبقة للغة C قبل الترجمة"
      }
    ],
    explanation: {
      en: "Compile-time and load-time bindings break if swapped/relocated mid-run; execution-time MMU mapping supports dynamic relocation.",
      ar: "الربط عند الترجمة أو التحميل يمنع تغيير موقع العملية لاحقا في الذاكرة، أما الربط وقت التنفيذ فيتيح الترحيل والذاكرة الافتراضية."
    }
  },
  {
    id: "V2-OS-MM-004",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Dynamic Loading vs Linking",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does Dynamic Linking (`.so` / `.dll` shared libraries) save physical RAM across 20 concurrent running applications?",
      ar: "كيف يوفر الربط الديناميكي (Dynamic Linking مثل `.so`/`.dll`) ذاكرة RAM الفيزيائية عند تشغيل 20 تطبيقا معا؟"
    },
    correct: {
      en: "Only ONE read-only copy of library code stays in RAM, mapped virtually across all 20 processes",
      ar: "نسخة واحدة للقراءة فقط من كود المكتبة تقيم في RAM وتتشاركها جميع العمليات العشرون"
    },
    distractors: [
      {
        en: "Dynamic linking prevents programs from making kernel syscalls until disk files close",
        ar: "يمنع الربط الديناميكي البرامج من إجراء استدعاءات نظام حتى إغلاق ملفات القرص"
      },
      {
        en: "Dynamic linking duplicates every function statically into each executable's heap segment",
        ar: "ينسخ الربط الديناميكي كل دالة ثابتا داخل مقطع الـ Heap الخاص بكل ملف تنفيذي"
      },
      {
        en: "Shared libraries automatically bypass MMU relocation checks during function jumps",
        ar: "تتجاوز المكتبات المشتركة فحوصات نقل وحدة MMU تلقائيا أثناء قفزات الدوال"
      }
    ],
    explanation: {
      en: "Without shared libraries (static linking), libc would be duplicated in RAM 20 times; dynamic linking shares code pages.",
      ar: "بدلا من تكرار نسخة libc داخل كل برنامج، يتشارك الجميع نفس صفحات الشيفرة الفيزيائية للقراءة فقط."
    }
  },
  {
    id: "V2-OS-MM-005",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Memory Management",
    subtopic: "Logical Relocation Calculation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "With Relocation Register = 16384 and Limit Register = 8192, what physical address corresponds to legal logical address 1024?",
      ar: "إذا كان سجل الإزاحة Relocation = 16384 وسجل الحد Limit = 8192، ما العنوان الفيزيائي المقابل للعنوان المنطقي القانوني 1024؟"
    },
    correct: {
      en: "17408",
      ar: "17408"
    },
    distractors: [
      {
        en: "15360",
        ar: "15360"
      },
      {
        en: "24576",
        ar: "24576"
      },
      {
        en: "9216",
        ar: "9216"
      }
    ],
    explanation: {
      en: "First check `1024 < 8192` (legal), then add relocation offset: `16384 + 1024 = 17408`.",
      ar: "أولا نتحقق أن `1024 < 8192` (ضمن الحد)، ثم نجمع: `16384 + 1024 = 17408`."
    }
  },
  {
    id: "V2-OS-MM-006",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Fit Strategies Trace",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Memory holes stand in order: `[100 KB, 500 KB, 200 KB, 300 KB, 600 KB]`. A 212 KB process arrives. Which hole do First-Fit and Best-Fit pick?",
      ar: "فراغات الذاكرة بالترتيب: `[100 KB, 500 KB, 200 KB, 300 KB, 600 KB]`. وصلت عملية تحتاج 212 KB. أي فراغ يختاره First-Fit و Best-Fit؟"
    },
    correct: {
      en: "First-Fit chooses 500 KB; Best-Fit chooses 300 KB",
      ar: "يختار First-Fit فراغ 500 KB؛ ويختار Best-Fit فراغ 300 KB"
    },
    distractors: [
      {
        en: "First-Fit chooses 300 KB; Best-Fit chooses 600 KB",
        ar: "يختار First-Fit فراغ 300 KB؛ ويختار Best-Fit فراغ 600 KB"
      },
      {
        en: "First-Fit chooses 600 KB; Best-Fit chooses 500 KB",
        ar: "يختار First-Fit فراغ 600 KB؛ ويختار Best-Fit فراغ 500 KB"
      },
      {
        en: "Both algorithms pick 200 KB and leave 12 KB fragmented externally",
        ar: "تختار الخوارزميتان 200 KB وتتركان 12 KB مجزأة خارجيا"
      }
    ],
    explanation: {
      en: "100 KB is too small, so First-Fit grabs the first sufficient hole (500 KB); Best-Fit finds the tightest fit (300 KB).",
      ar: "الفراغ الأول 100 لا يكفي، لذا يأخذ First-Fit أول فراغ كافٍ (500 KB) بينما يبحث Best-Fit عن أصغر فراغ كافٍ (300 KB)."
    }
  },
  {
    id: "V2-OS-MM-007",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Internal vs External Frag",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which comparison accurately contrasts Internal Fragmentation from External Fragmentation?",
      ar: "أي مقارنة تفرق بدقة بين التجزئة الداخلية (Internal Fragmentation) والتجزئة الخارجية (External Fragmentation)؟"
    },
    correct: {
      en: "Internal = wasted bytes INSIDE an allocated block; External = fragmented free holes BETWEEN blocks",
      ar: "الداخلية مساحة ضائعة داخل كتلة مخصصة، والخارجية فراغات متقطعة مبعثرة بين الكتل المخصصة"
    },
    distractors: [
      {
        en: "Internal fragmentation only happens in SSD disk swap files whereas External happens solely inside CPU registers",
        ar: "التجزئة الداخلية تحدث في ملفات تبديل القرص فقط بينما تقع الخارجية حصرا داخل مسجلات المعالج"
      },
      {
        en: "External fragmentation disappears automatically without compaction once variable-size partitions are used",
        ar: "تختفي التجزئة الخارجية تلقائيا دون ضغط بمجرد استخدام تقسيمات الذاكرة متغيرة الحجم"
      },
      {
        en: "Internal fragmentation causes segmentation traps whereas External fragmentation corrupts pointer values",
        ar: "التجزئة الداخلية تسبب أخطاء تجزئة بينما تفسد التجزئة الخارجية قيم المؤشرات المخزنة"
      }
    ],
    explanation: {
      en: "Fixed-block rounding wastes space inside allocated chunks (internal), while variable-size allocation leaves non-adjacent gaps (external).",
      ar: "التجزئة الداخلية تهدر داخل الحصة المخصصة لعدم مرونة الحجم الثابت، أما الخارجية فتعجز عن تلبية طلب رغم كفاية المجموع الحر لتبعثره."
    }
  },
  {
    id: "V2-OS-MM-008",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Worst Fit Intuition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does Worst-Fit pick the largest available free hole rather than the smallest sufficient hole?",
      ar: "لماذا تختار خوارزمية أسوأ ملاءمة (Worst-Fit) أكبر فجوة حرة متاحة بدلا من أصغر فجوة كافية؟"
    },
    correct: {
      en: "Leaves a larger reusable free chunk rather than creating tiny unusable slivers",
      ar: "يترك بقية فراغ كبيرة قابلة للاستخدام لاحقا بدلا من إنتاج شظايا صغيرة عديمة الجدوى"
    },
    distractors: [
      {
        en: "Forces immediate kernel memory compaction sweeps immediately following every third `malloc` request",
        ar: "يجبر نواة نظام التشغيل على ضغط الذاكرة بالكامل بعد كل ثالث استدعاء لتخصيص `malloc` دائما"
      },
      {
        en: "To eliminate the need for MMU limit registers across dynamic user heap chunks",
        ar: "لإلغاء الحاجة إلى سجلات حدود وحدة MMU عبر قطع الـ Heap الديناميكية للمستخدم"
      },
      {
        en: "To guarantee lower external fragmentation than virtual demand paging systems",
        ar: "لضمان تجزئة خارجية أقل من أنظمة التصفح الافتراضي عند الطلب"
      }
    ],
    explanation: {
      en: "Best-Fit creates tiny useless slivers; Worst-Fit hopes leftover splits stay usable, though in practice First-Fit and Best-Fit usually outperform it.",
      ar: "تحاول Worst-Fit تجنب إنتاج فجوات مجهرية مهملة كما في Best-Fit، رغم أنها غالبا أضعف كفاءة في الاختبارات العملية."
    }
  },
  {
    id: "V2-OS-MM-009",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "50 Percent Rule",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Under First-Fit contiguous dynamic allocation in equilibrium, what does Knuth's '50-percent rule' state about wasted memory?",
      ar: "في التخصيص المتجاور بـ First-Fit في حالة التوازن، ماذا تنص 'قاعدة الخمسين بالمئة' (50-percent rule) عن الذاكرة المهدرة؟"
    },
    correct: {
      en: "For N allocated chunks, ~`0.5 * N` blocks turn into unusable free holes (~1/3 of RAM lost)",
      ar: "مقابل N كتلة مخصصة، يتشتت قرابة `0.5 * N` كتلة كفجوات فارغة غير مستفاد منها (~ثلث الذاكرة)"
    },
    distractors: [
      {
        en: "At least 50% of every fixed page frame is wasted internally regardless of program size",
        ar: "يهدر ما لا يقل عن 50% من كل إطار صفحة ثابت داخليا بغض النظر عن حجم البرنامج"
      },
      {
        en: "The kernel always reserves 50% of physical RAM strictly for uninterruptible DMA ring buffers",
        ar: "تحجز النواة دائما 50% من RAM الفيزيائية حصرا لمخازن DMA غير القابلة للمقاطعة"
      },
      {
        en: "Half of all user page tables must reside statically on SSD swap partitions after fork()",
        ar: "يجب أن يقيم نصف جداول صفحات المستخدم ثابتا على أقسام تبديل القرص بعد fork()"
      }
    ],
    explanation: {
      en: "Because contiguous allocation splits and coalesces unevenly, ~0.5N holes accumulate alongside N blocks, driving external fragmentation.",
      ar: "تحلل قاعدة الخمسين بالمئة تراكم الفجوات غير المتصلة في التخصيص المتجاور وتبرر الانتقال لاحقا للتصفح (Paging)."
    }
  },
  {
    id: "V2-OS-MM-010",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Fixed Partitioning",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A system uses fixed 8 MB memory partitions. A 3 MB process is loaded into one partition. Which type of fragmentation occurs?",
      ar: "يستخدم نظام تقسيما ثابتا للذاكرة بحجم 8 MB لكل قسم، وتم تحميل عملية بحجم 3 MB في أحد الأقسام. ما نوع التجزئة الناتج؟"
    },
    correct: {
      en: "5 MB of Internal Fragmentation inside that assigned partition",
      ar: "5 MB من التجزئة الداخلية (Internal Fragmentation) داخل ذلك القسم المخصص"
    },
    distractors: [
      {
        en: "5 MB of External Fragmentation shared globally with adjacent heap jobs",
        ar: "5 MB من التجزئة الخارجية المشتركة عالميا مع مهام الـ Heap المجاورة"
      },
      {
        en: "Zero fragmentation because the MMU immediately releases the unused 5 MB to other processes",
        ar: "تجزئة معدومة لأن وحدة MMU تحرر الـ 5 MB غير المستخدمة فورا لعمليات أخرى"
      },
      {
        en: "8 MB of Thrashing Faults requiring hardware disk elevator compaction",
        ar: "8 MB من أخطاء التخبط التي تتطلب ضغط مصعد القرص العتادي"
      }
    ],
    explanation: {
      en: "Because the whole fixed 8 MB partition is assigned exclusively to the 3 MB process, the leftover 5 MB inside cannot serve others.",
      ar: "حجز قسم ثابت كامل بحجم 8 MB لعملية لا تستخدم سوى 3 MB يترك الـ 5 MB مهدرة داخل القسم نفسه (تجزئة داخلية)."
    }
  },
  {
    id: "V2-OS-MM-011",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Segment Table Check",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Given Segment Table entry 2: Base = 4300, Limit = 400. What physical address does `<segment=2, offset=310>` resolve to?",
      ar: "إذا كان مدخل Segment 2 في جدول المقاطع: Base=4300 و Limit=400، ما العنوان الفيزيائي المقابل للعنوان `<segment=2, offset=310>`؟"
    },
    correct: {
      en: "4610",
      ar: "4610"
    },
    distractors: [
      {
        en: "Illegal Trap because offset > Limit",
        ar: "خطأ حماية (Trap) لأن الإزاحة تتجاوز الحد"
      },
      {
        en: "4700",
        ar: "4700"
      },
      {
        en: "3990",
        ar: "3990"
      }
    ],
    explanation: {
      en: "Check `offset (310) < Limit (400)` -> valid! Physical = `Base (4300) + offset (310) = 4610`.",
      ar: "نتحقق أن الإزاحة 310 أقل من الحد 400 (قانونية)، ثم نجمع `4300 + 310 = 4610`."
    }
  },
  {
    id: "V2-OS-MM-012",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Segmentation Trap",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Using Segment Table entry 1 (Base=1400, Limit=500), what occurs when software accesses `<segment=1, offset=520>`?",
      ar: "بجدول مقاطع فيه Segment 1 (Base=1400, Limit=500)، ماذا يحدث عند الوصول للعنوان `<segment=1, offset=520>`؟"
    },
    correct: {
      en: "Trap to Operating System (Segmentation Fault) because offset 520 >= Limit 500",
      ar: "فخ لنظام التشغيل (Segmentation Fault) لأن الإزاحة 520 تبلغ أو تتجاوز الحد 500"
    },
    distractors: [
      {
        en: "Reads physical address 1920 belonging safely to adjacent code bytes",
        ar: "يقرأ العنوان الفيزيائي 1920 التابع بأمان لبايتات الشيفرة المجاورة"
      },
      {
        en: "Overflow wraps around cleanly to offset 20 yielding physical address 1420",
        ar: "يلتف الفيضان بسلاسة إلى الإزاحة 20 معطيا العنوان الفيزيائي 1420"
      },
      {
        en: "Triggers DMA swapping from NVMe storage to double segment capacity",
        ar: "يطلق تبديل DMA من قرص NVMe لمضاعفة سعة المقطع تلقائيا"
      }
    ],
    explanation: {
      en: "Every segment offset must be strictly `< limit`; violating that boundary triggers a hardware protection trap (SIGSEGV).",
      ar: "يجب أن تكون الإزاحة أصغر من Limit؛ وتجاوزه يمنع الوصول غير المشروع لبقية الذاكرة ويطلق خطأ تجزئة."
    }
  },
  {
    id: "V2-OS-MM-013",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Memory Compaction",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is Memory Compaction (sliding all allocated blocks together to remove external fragmentation) rarely performed frequently at runtime?",
      ar: "لماذا نادرا ما يتم تنفيذ ضغط الذاكرة (Memory Compaction) لتجميع الكتل المخصصة وإزالة التجزئة الخارجية بكثرة وقت التشغيل؟"
    },
    correct: {
      en: "Requires dynamic runtime relocation hardware and wastes huge memory bandwidth copying GBs around",
      ar: "يتطلب ربطا ديناميكيا وقت التنفيذ ويستهلك وقتا ونطاقا هائلا لنسخ الغيغابايتات وتجميد البرامج"
    },
    distractors: [
      {
        en: "Compaction deletes TLB entries permanently and forces programs to recompile machine opcodes",
        ar: "يمسح الضغط مدخلات TLB للأبد ويجبر البرامج على إعادة ترجمة تعليمات الآلة"
      },
      {
        en: "Physical RAM chips prohibit writing byte blocks sequentially inside adjacent capacitor banks",
        ar: "تمنع شرائح RAM الفيزيائية كتابة كتل البايتات تتابعيا داخل صفوف المكثفات المتجاورة"
      },
      {
        en: "Compaction converts logical code segments automatically into writeable stack data blocks",
        ar: "يحول الضغط مقاطع الشيفرة المنطقية تلقائيا إلى كتل بيانات مكدس قابلة للكتابة"
      }
    ],
    explanation: {
      en: "Moving active memory regions costs enormous copy bandwidth; Paging avoids external fragmentation altogether without copying blocks!",
      ar: "تحريك كتل الذاكرة الحية باهظ الكلفة زمنيا، ولهذا حل التصفح (Paging) مشكلة التجزئة الخارجية بتقسيم ثابت غير متجاور."
    }
  },
  {
    id: "V2-OS-MM-014",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Why Segmentation Persisted",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What logical benefit made Segmentation attractive to OS designers before pure flat Paging dominated modern 64-bit designs?",
      ar: "ما الميزة المنطقية التي جعلت التقسيم (Segmentation) جذابا لمصممي الأنظمة قبل سيطرة التصفح المسطح (Flat Paging) الحديث؟"
    },
    correct: {
      en: "Aligns read/exec vs stack protection & sharing cleanly with program modules",
      ar: "مواءمة أذونات الحماية والمشاركة مباشرة مع وحدات البرنامج المنطقية كالشيفرة والمكدس"
    },
    distractors: [
      {
        en: "Guarantees zero external fragmentation across variable-sized regions without needing disk swap space",
        ar: "ضمان انعدام التجزئة الخارجية للمناطق متغيرة الأحجام كليا دون الحاجة لأقراص التبديل"
      },
      {
        en: "Eliminating page faults completely even when physical RAM is smaller than process images",
        ar: "إزالة أخطاء الصفحات تماما حتى عندما تكون RAM أصغر من أحجام العمليات"
      },
      {
        en: "Mapping logical bytes straight into hard drive cylinders without an MMU",
        ar: "ربط البايتات المنطقية مباشرة بأسطوانات القرص الصلب دون وحدة MMU"
      }
    ],
    explanation: {
      en: "Segments match logical units (code, heap, stack, shared lib) cleanly, whereas modern OSes enforce R/W/X permissions at page level.",
      ar: "يعكس التقسيم النظرة المنطقية للمبرمج (شيفرة/مكدس/مكتبة) لحمايتها، لكنه يظل عرضة للتجزئة الخارجية لعدم ثبات الأحجام."
    }
  },

  // unit-os-virtual-memory: 9 questions across 3 sessions
  {
    id: "V2-OS-VM-001",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Page Offset Splitting",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a 32-bit virtual address system with 4 KB (`2^12` bytes) pages, how are the 32 bits split between Page Number and Page Offset?",
      ar: "في نظام بعناوين افتراضية 32 بت وحجم صفحة 4 KB (`2^12` بايت)، كيف تنقسم الـ 32 بت بين رقم الصفحة والإزاحة؟"
    },
    correct: {
      en: "Upper 20 bits for Virtual Page Number (`p`), lower 12 bits for Page Offset (`d`)",
      ar: "أعلى 20 بت لرقم الصفحة الافتراضية (`p`)، وأدنى 12 بت لإزاحة الصفحة (`d`)"
    },
    distractors: [
      {
        en: "Upper 12 bits for Virtual Page Number (`p`), lower 20 bits for Page Offset (`d`)",
        ar: "أعلى 12 بت لرقم الصفحة الافتراضية (`p`)، وأدنى 20 بت لإزاحة الصفحة (`d`)"
      },
      {
        en: "Upper 16 bits for Virtual Page Number (`p`), lower 16 bits for Page Offset (`d`)",
        ar: "أعلى 16 بت لرقم الصفحة الافتراضية (`p`)، وأدنى 16 بت لإزاحة الصفحة (`d`)"
      },
      {
        en: "All 32 bits form a direct physical frame index without byte-level offset bits",
        ar: "تشكل جميع الـ 32 بت فهرس إطار فيزيائي مباشر دون بتات إزاحة للبايتات"
      }
    ],
    explanation: {
      en: "4 KB = 4096 = 2^12 -> 12 bits needed to address every byte inside a page; remaining `32 - 12 = 20` bits identify the page.",
      ar: "حجم 4 KB يساوي 2^12 بايت، فتخصص الـ 12 بت الدنيا للإزاحة داخل الصفحة وتبقى الـ 20 بت العليا لرقم الصفحة."
    }
  },
  {
    id: "V2-OS-VM-002",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Multi-Level Page Tables",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do 64-bit OS kernels use Multi-Level Hierarchical Page Tables instead of a single flat Page Table per process?",
      ar: "لماذا تستخدم النوى ذات 64 بت جداول صفحات هرمية متعددة المستويات (Multi-Level) بدلا من جدول واحد مسطح لكل عملية؟"
    },
    correct: {
      en: "Flat page tables waste gigabytes on mostly-empty address spaces; hierarchical trees map only used pages",
      ar: "الجدول المسطح يهدر غيغابايتات على فراغات العناوين؛ أما الهرمية فتخصص للمستخدم فقط"
    },
    distractors: [
      {
        en: "Hierarchical tables eliminate the need for hardware TLB caches on modern Intel and ARM processors",
        ar: "الجداول الهرمية تلغي الحاجة لذاكرة TLB العتادية في معالجات Intel و ARM الحديثة"
      },
      {
        en: "Flat page tables restrict physical RAM installations strictly below 4 megabytes per motherboard",
        ar: "الجداول المسطحة تقيد سعة RAM الفيزيائية المسموحة دون 4 ميغابايت لكل لوحة أم"
      },
      {
        en: "Multi-level tables speed up single uncached page lookups from 1 memory read down to zero reads",
        ar: "الجداول متعددة المستويات تسرع قراءة الصفحة غير المخزنة من قراءة ذاكرة واحدة إلى صفر قراءة"
      }
    ],
    explanation: {
      en: "Multi-level page tables trade extra walk steps (amortized away by the TLB) for dramatic space savings on sparse address spaces.",
      ar: "توفر الجداول الهرمية الذاكرة عبر عدم إنشاء الجداول الفرعية إلا لمناطق الشيفرة والمكدس المأهولة فعليا."
    }
  },
  {
    id: "V2-OS-VM-003",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Frame Mapping Calculation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "With 1 KB (1024 B) pages, logical address `2500` maps to Page 2 with Offset 452. If Page 2 sits in Frame 6, what is the physical address?",
      ar: "مع صفحات 1 KB (1024 بايت)، العنوان المنطقي `2500` يقع في الصفحة 2 بإزاحة 452. إذا كانت الصفحة 2 في الإطار Frame 6، ما العنوان الفيزيائي؟"
    },
    correct: {
      en: "6596",
      ar: "6596"
    },
    distractors: [
      {
        en: "2500",
        ar: "2500"
      },
      {
        en: "6144",
        ar: "6144"
      },
      {
        en: "6520",
        ar: "6520"
      }
    ],
    explanation: {
      en: "Physical address = `Frame * PageSize + Offset = 6 * 1024 + 452 = 6144 + 452 = 6596`.",
      ar: "العنوان الفيزيائي = `رقم الإطار * حجم الصفحة + الإزاحة = 6 * 1024 + 452 = 6596`."
    }
  },
  {
    id: "V2-OS-VM-004",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Inverted Page Tables",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does an Inverted Page Table bound kernel page-table memory usage proportionally to Physical RAM instead of running process count?",
      ar: "كيف يقيد جدول الصفحات المعكوس (Inverted Page Table) استهلاك ذاكرة النواة ليكون متناسبا مع حجم RAM الفيزيائية لا عدد العمليات؟"
    },
    correct: {
      en: "Maintains ONE global table holding 1 entry per physical frame `<pid, virtualPage>`",
      ar: "يحتفظ بجدول عالمي واحد فيه مدخل لكل إطار فيزيائي يخزن `<pid, virtualPage>`"
    },
    distractors: [
      {
        en: "Compresses individual process page directories using gzip passes directly inside motherboard flash",
        ar: "يضغط جداول صفحات كل عملية منفردة بخوارزميات ضغط داخل ذاكرة BIOS الوميضية في اللوحة الأم"
      },
      {
        en: "It allocates virtual memory solely from L3 CPU caches without backing pages in RAM frames",
        ar: "يخصص الذاكرة الافتراضية من كاش المعالج L3 فقط دون ربط صفحات في إطارات RAM"
      },
      {
        en: "It removes protection bits (`valid`, `dirty`, `read/write`) from all user virtual entries",
        ar: "يحذف بتات الحماية والصلاحيات من كل مدخلات الصفحات الافتراضية للمستخدم"
      }
    ],
    explanation: {
      en: "One global table of `NumPhysicalFrames` entries saves huge RAM on large process counts, using hash lookup + TLB to translate.",
      ar: "جدول واحد بحجم عدد إطارات RAM الفعلية فقط، وتستخدم جداول التجزئة مع TLB لتسريع البحث فيه."
    }
  },
  {
    id: "V2-OS-VM-005",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "Operating Systems",
    topic: "TLB & Page Faults",
    subtopic: "EAT Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "TLB lookup takes 10 ns and RAM access takes 100 ns (single-level page table). With a 90% TLB hit rate, what is Effective Access Time (EAT)?",
      ar: "زمن فحص TLB هو 10 ns وزمن قراءة RAM هو 100 ns (بجدول مستوى واحد). مع نسبة إصابة TLB 90%، ما زمن الوصول الفعلي EAT؟"
    },
    correct: {
      en: "120 ns",
      ar: "120 ns"
    },
    distractors: [
      {
        en: "100 ns",
        ar: "100 ns"
      },
      {
        en: "110 ns",
        ar: "110 ns"
      },
      {
        en: "210 ns",
        ar: "210 ns"
      }
    ],
    explanation: {
      en: "EAT = `0.90*(10 + 100) + 0.10*(10 + 100 + 100) = 99 + 21 = 120 ns` (miss reads both page table and target byte).",
      ar: "عند الإصابة (90%): 10+100=110ns، وعند الإخفاق (10%): 10+100(للجدول)+100(للبيانات)=210ns. المجموع: 99 + 21 = 120 ns."
    }
  },
  {
    id: "V2-OS-VM-006",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "Operating Systems",
    topic: "TLB & Page Faults",
    subtopic: "Page Fault Steps",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When hardware traps on an invalid-bit Page Table Entry during a valid virtual address read, what happens at the final step of handling the Page Fault?",
      ar: "عند وقوع Page Fault أثناء قراءة عنوان افتراضي قانوني صفحته غير مقيمة حاليا، ما الخطوة الأخيرة التي تنفذها النواة بعد تحميل الصفحة من القرص؟"
    },
    correct: {
      en: "Update Page Table entry (`valid=1`, frame) and replay the exact machine instruction that faulted",
      ar: "تحديث مدخل جدول الصفحات (`valid=1` والإطار) وإعادة تنفيذ نفس التعليمة المسببة للفخ"
    },
    distractors: [
      {
        en: "Terminate the offending user process cleanly with SIGSEGV after recording a core dump",
        ar: "إنهاء العملية المسببة للخطأ بإشارة SIGSEGV بعد تسجيل تفريغ الذاكرة"
      },
      {
        en: "Skip the trapped assembly instruction completely and advance Program Counter to main() return",
        ar: "تخطي تعليمة التجميع المسببة للفخ بالكامل وتقديم عداد البرنامج لنهاية الدالة"
      },
      {
        en: "Flush every dirty block across all filesystems on the machine and reboot the MMU bridge",
        ar: "تفريغ كل الكتل المتسخة عبر كافة أنظمة الملفات وإعادة تشغيل جسر وحدة MMU"
      }
    ],
    explanation: {
      en: "Demand paging brings the missing page from backing store, sets valid=1, and re-executes the instruction cleanly as if nothing missed.",
      ar: "بعد جلب الصفحة وإثبات إطارها في الجدول، تُعاد التعليمة المعلقة لتقرأ البيانات بسلاسة تامة."
    }
  },
  {
    id: "V2-OS-VM-007",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "Operating Systems",
    topic: "TLB & Page Faults",
    subtopic: "Copy-on-Write fork",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does Copy-on-Write (CoW) make `fork()` followed quickly by `exec()` ultra-fast in Unix/Linux kernels?",
      ar: "كيف تجعل تقنية النسخ عند الكتابة (Copy-on-Write) استدعاء `fork()` المتبوع سريعا بـ `exec()` فائق السرعة في Unix/Linux؟"
    },
    correct: {
      en: "Both share identical physical RAM pages marked Read-Only; copies happen only when a page gets edited",
      ar: "يتشاركان نفس إطارات RAM للقراءة فقط، ولا تُنسخ فعليا إلا الصفحات التي يتم تعديلها"
    },
    distractors: [
      {
        en: "Child processes run directly inside the kernel page table using shared user-mode stack pointers",
        ar: "تعمل العمليات الابنة مباشرة داخل جدول صفحات النواة باستخدام مؤشرات مكدس مشتركة"
      },
      {
        en: "CoW writes the parent's entire address space compressed asynchronously onto SSD swap sectors",
        ar: "تنسخ CoW كامل مساحة عناوين الأب مضغوطة غير متزامنة إلى قطاعات تبديل القرص"
      },
      {
        en: "exec() merges child changes back into the parent's heap variables automatically without syscalls",
        ar: "تدمج exec() تعديلات الابن داخل متغيرات Heap الأب تلقائيا دون استدعاءات نظام"
      }
    ],
    explanation: {
      en: "Because exec() discards most cloned address space right away, copying all RAM at fork() would be completely wasted work!",
      ar: "نظرا لأن exec() تستبدل الذاكرة فورا غالبا، تتجنب CoW نسخ عشرات الميغابايتات بلا طائل إلا إذا كُتب على صفحة."
    }
  },
  {
    id: "V2-OS-VM-008",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "Operating Systems",
    topic: "Page Replacement",
    subtopic: "FIFO vs LRU Trace",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "With 3 empty frames and reference string `1, 2, 3, 4, 1, 2`, how many total page faults occur under LRU replacement?",
      ar: "بثلاثة إطارات فارغة وسلسلة مراجع `1, 2, 3, 4, 1, 2`، كم عدد أخطاء الصفحات (Page Faults) تحت خوارزمية LRU؟"
    },
    correct: {
      en: "6 page faults",
      ar: "6 أخطاء صفحات"
    },
    distractors: [
      {
        en: "4 page faults",
        ar: "4 أخطاء صفحات"
      },
      {
        en: "3 page faults",
        ar: "3 أخطاء صفحات"
      },
      {
        en: "5 page faults",
        ar: "5 أخطاء صفحات"
      }
    ],
    explanation: {
      en: "1(miss)[1], 2(miss)[1,2], 3(miss)[1,2,3], 4(miss evicts 1->[2,3,4]), 1(miss evicts 2->[3,4,1]), 2(miss evicts 3->[4,1,2]) -> all 6 fault!",
      ar: "الأولى 1,2,3 إخفاق؛ ثم 4 يطرد 1؛ ثم 1 يطرد 2؛ ثم 2 يطرد 3. كل الـ 6 طلبات سببت Page Fault."
    }
  },
  {
    id: "V2-OS-VM-009",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "Operating Systems",
    topic: "Page Replacement",
    subtopic: "Working Set & Thrashing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does CPU Utilization collapse sharply when the sum of active processes' Working Sets exceeds available physical RAM frames?",
      ar: "لماذا ينهار استغلال المعالج بشدة عندما يتجاوز مجموع مجموعات العمل (Working Sets) للعمليات النشطة عدد إطارات RAM المتاحة؟"
    },
    correct: {
      en: "Thrashing: CPU stalls constantly paging frames between disk and RAM instead of making progress",
      ar: "التخبط (Thrashing): تقضي العمليات معظم الوقت في استبدال الصفحات بالقرص بدلا من الحساب"
    },
    distractors: [
      {
        en: "CPU clock multiplier registers cut clock speeds to avoid thermal saturation during page hits",
        ar: "تخفض مسجلات مضاعفة ساعة المعالج التردد لتجنب التشبع الحراري أثناء إصابات الصفحات"
      },
      {
        en: "Hardware MMU turns off all virtual page tables and swaps straight into 16-bit Real Mode",
        ar: "تعطل وحدة MMU كل جداول الصفحات الافتراضية وتتحول إلى الوضع الحقيقي 16 بت"
      },
      {
        en: "The short-term dispatcher elevates batch jobs to real-time priority causing Belady's Anomaly",
        ar: "يرفع الموزع المهام الخلفية إلى أولوية الوقت الحقيقي مسببا شذوذ بيلادي"
      }
    ],
    explanation: {
      en: "If every runnable process lacks its active working set, each steals frames from peers and immediately faults; OS must suspend some jobs.",
      ar: "عدم توفر مجموعة العمل النشطة يجعل كل عملية تطرد صفحات غيرها وتقع في أخطاء مستمرة (Thrashing) فيجب تعليق بعض العمليات."
    }
  },

  // unit-os-file-systems: 10 questions across 3 sessions
  {
    id: "V2-OS-FS-001",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-files-dirs",
    domain: "Operating Systems",
    topic: "File Systems",
    subtopic: "Hard Links vs Symbolic Links",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Suppose `B` is a Hard Link to file `A` (same inode 402), and `C` is a Symbolic (Soft) Link pointing to path `A`. If you delete `A`, what happens when reading `B` and `C`?",
      ar: "بافتراض `B` رابط صلب (Hard Link) للملف `A` (نفس inode 402)، و `C` رابط رمزي (Symlink) يشير للمسار `A`. بعد حذف `A`، ما وضع قراءة `B` و `C`؟"
    },
    correct: {
      en: "`B` keeps working (link count `2->1`); `C` breaks into a dangling symlink",
      ar: "`B` يستمر بالعمل لبقاء عداد الروابط 1؛ بينما ينكسر الرابط الرمزي `C` (Dangling)"
    },
    distractors: [
      {
        en: "Both `B` and `C` break immediately because unlinking name `A` unconditionally erases inode 402 blocks",
        ar: "ينكسر كلا الاسمين `B` و `C` فورا لأن حذف الاسم `A` يمسح كتل العقدة 402 من القرص حتما"
      },
      {
        en: "`C` keeps reading intact data via absolute path caching while `B` drops invalid inode pointers",
        ar: "يواصل `C` قراءة البيانات عبر تخزين المسار بينما يفقد `B` مؤشر الـ inode"
      },
      {
        en: "Deleting `A` is rejected with EPERM unless all symbolic links on the machine are unlinked first",
        ar: "يرفض حذف `A` بخطأ EPERM ما لم يتم فك جميع الروابط الرمزية على الجهاز أولا"
      }
    ],
    explanation: {
      en: "Hard links share the underlying inode refcount (data freed only when link count hits 0 and no process holds an FD); symlinks store text paths.",
      ar: "الرابط الصلب يشترك في نفس الـ inode ولا تُحرر البيانات حتى يصبح عدد المراجع صفرا، أما الرمزي فيخزن اسم المسار كنص فيتعطل عند غيابه."
    }
  },
  {
    id: "V2-OS-FS-002",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-files-dirs",
    domain: "Operating Systems",
    topic: "File Systems",
    subtopic: "Open File Tables",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does the kernel keep BOTH a per-process File Descriptor (FD) table AND a system-wide Open-File Table alongside an inode cache?",
      ar: "لماذا تحتفظ النواة بجدول واصفات خاص بكل عملية (Per-process FD Table) وجدول ملفات مفتوحة على مستوى النظام معا؟"
    },
    correct: {
      en: "Each `open()` tracks its own read/write file offset & mode, while `fork()`/`dup()` can share one entry",
      ar: "يتتبع كل `open()` مؤشر الموضع الخاص به، ويمكن مشاركة نفس المدخل عبر `fork()` أو `dup()`"
    },
    distractors: [
      {
        en: "Per-process FDs store raw physical SATA sector geometry whereas system tables hold NTFS compression keys",
        ar: "تخزن واصفات العمليات هندسة قطاعات SATA الفيزيائية بينما تحفظ جداول النظام مفاتيح الضغط"
      },
      {
        en: "Splitting the tables prevents two unrelated users from opening the same read-only config file concurrently",
        ar: "يمنع فصل الجدولين مستخدمين مختلفين من فتح نفس ملف الإعدادات للقراءة معا بالتزامن"
      },
      {
        en: "It allows processes to execute `lseek()` calls directly on disk hardware without triggering Kernel Mode traps",
        ar: "يسمح للعمليات بتنفيذ `lseek()` مباشرة على عتاد القرص دون المرور بمقاطعة وضع النواة"
      }
    ],
    explanation: {
      en: "Three layers: FD -> System-wide Open-File entry (cursor offset + flags + inode ptr) -> In-memory Vnode/Inode (file metadata & lock count).",
      ar: "الفصل يدعم امتلاك عمليتين مؤشرا مستقلا لنفس الملف (عبر open مستقل) أو تشاركهما مؤشرا واحدا (عبر fork أو dup)."
    }
  },
  {
    id: "V2-OS-FS-003",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "Disk Allocation",
    subtopic: "Contiguous vs Linked vs Inode",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does plain Linked Allocation perform poorly on random access (`lseek` to block 500), whereas Unix Indexed Inodes perform well?",
      ar: "لماذا يضعف أداء التخصيص المتسلسل المرتبط (Linked) عند الوصول العشوائي (`lseek` للكتلة 500)، بينما تتفوق عقد Inode المفهرسة في Unix؟"
    },
    correct: {
      en: "Linked blocks chase sequential disk pointers; inodes index target blocks directly via pointer arrays",
      ar: "الكتل المرتبطة تجبر تتبع المؤشرات تسلسليا؛ بينما تصل عقد inode للكتل مباشرة بالفهرسة"
    },
    distractors: [
      {
        en: "Linked allocation wastes huge internal blocks whenever filenames contain fewer than 8 ASCII characters",
        ar: "يهدر التخصيص المرتبط كتلا داخلية ضخمة كلما قلت أسماء الملفات عن 8 محارف ASCII"
      },
      {
        en: "Inodes store every multi-gigabyte video file contiguously inside a single contiguous memory partition",
        ar: "تخزن عقد inode كل ملف فيديو ضخما متجاورا داخل قسم ذاكرة متصل وحيد"
      },
      {
        en: "FAT/Linked tables encrypt directory names automatically preventing direct block pointer calculations",
        ar: "تشفر جداول المرتبطة أسماء المجلدات تلقائيا مما يمنع حساب مؤشرات الكتل المباشرة"
      }
    ],
    explanation: {
      en: "Inodes store direct pointers for small files plus indirect/double-indirect trees for huge files -> O(1) depth block lookup without fragmentation!",
      ar: "مؤشرات inode المباشرة وغير المباشرة تحقق وصولا سريعا عشوائيا لأي كتلة مع عدم معاناة التجزئة الخارجية للتخصيص المتجاور."
    }
  },
  {
    id: "V2-OS-FS-004",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "Disk Allocation",
    subtopic: "Indirect Pointer Capacity",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "An inode has 12 direct pointers, 1 single-indirect, and 1 double-indirect pointer. With 4 KB blocks and 4-byte pointers (1024 ptrs/block), how many blocks does the single-indirect pointer address?",
      ar: "يملك inode 12 مؤشرا مباشرا، ومؤشرا غير مباشر أحاديا، ومؤشرا مزدوجا. بحجم كتلة 4 KB ومؤشر 4 بايت (1024 مؤشرا/كتلة)، كم كتلة بيانات يعنونها المؤشر الأحادي غير المباشر؟"
    },
    correct: {
      en: "1024 blocks (4 MB)",
      ar: "1024 كتلة (4 MB)"
    },
    distractors: [
      {
        en: "12 blocks (48 KB)",
        ar: "12 كتلة (48 KB)"
      },
      {
        en: "1,048,576 blocks (4 GB)",
        ar: "1,048,576 كتلة (4 GB)"
      },
      {
        en: "4096 blocks (16 MB)",
        ar: "4096 كتلة (16 MB)"
      }
    ],
    explanation: {
      en: "One 4 KB pointer block holds `4096 / 4 = 1024` block addresses, addressing `1024 * 4 KB = 4 MB` of data.",
      ar: "كتلة الفهرسة غير المباشرة تسع `4096 / 4 = 1024` عنوان كتلة بيانات، أي `1024 * 4 KB = 4 MB`."
    }
  },
  {
    id: "V2-OS-FS-005",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "Disk Allocation",
    subtopic: "FAT vs Linked",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does MS-DOS FAT (File Allocation Table) improve upon naive Linked Disk Allocation?",
      ar: "كيف يحسن جدول تخصيص الملفات (FAT) على التخصيص المتسلسل المرتبط البسيط؟"
    },
    correct: {
      en: "Moves next-block links out into one centralized FAT table cacheable in RAM for fast random seeks",
      ar: "تجمع مؤشرات الكتلة التالية بجدول FAT مركزي يسهل تخزينه في RAM لتسريع البحث العشوائي"
    },
    distractors: [
      {
        en: "FAT completely forbids file fragmentation by rewriting entire partitions synchronously on every append",
        ar: "يمنع FAT تجزئة الملفات تماما بإعادة كتابة الأقسام بأكملها تزامنيا عند كل إضافة"
      },
      {
        en: "FAT embeds Unix permission bits and triple-indirect extents directly inside directory names",
        ar: "يدمج FAT أذونات Unix والامتدادات غير المباشرة الثلاثية داخل أسماء المجلدات مباشرة"
      },
      {
        en: "FAT compresses small files automatically into BIOS sectors sparing disk block metadata writes",
        ar: "يضغط FAT الملفات الصغيرة تلقائيا داخل قطاعات BIOS لتوفير كتابات البيانات الوصفية"
      }
    ],
    explanation: {
      en: "Keeping pointers inside one cacheable table leaves full power-of-2 bytes inside every data block and skips 500 slow disk hops on seeks.",
      ar: "عزل المؤشرات في جدول FAT واحد قابل للتخزين في الذاكرة يحرر كامل حجم كتلة البيانات ويسرع تتبع السلاسل دون قراءات قرص متكررة."
    }
  },
  {
    id: "V2-OS-FS-006",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Journaling Crash Recovery",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "If power fails halfway through deleting or creating a file in ext4 or NTFS, how does Metadata Journaling avoid slow multi-hour full-disk `fsck` scans?",
      ar: "إذا انقطعت الكهرباء في منتصف إنشاء أو حذف ملف في ext4 أو NTFS، كيف يتفادى سجل المعاملات (Journaling) فحص القرص الكامل البطيء؟"
    },
    correct: {
      en: "Kernel appends metadata updates to a WAL first; crash recovery safely replays or drops incomplete logs",
      ar: "تكتب النواة تعديلات البيانات الوصفية بسجل WAL أولا لتعيد المكتملة أو تهمل الناقص"
    },
    distractors: [
      {
        en: "Journaling keeps a complete byte-for-byte duplicate OS image on GPU VRAM across reboot cycles",
        ar: "يحتفظ السجل بنسخة مطابقة كاملة لنظام التشغيل داخل ذاكرة كرت الشاشة عبر دورات الإقلاع"
      },
      {
        en: "Hardware SSD batteries pause RAM clocks for hours until user apps exit their main loops cleanly",
        ar: "توقف بطاريات القرص ساعات المعالج لساعات حتى تغلق تطبيقات المستخدم حلقاتها بأمان"
      },
      {
        en: "Metadata journaling marks all partially written directories world-readable so users delete files manually",
        ar: "يسم السجل كل المجلدات المكتوبة جزئيا بأنها مقروءة للجميع ليمسحها المستخدمون يدويا"
      }
    ],
    explanation: {
      en: "Write-ahead logging restores structural consistency (bitmap, directory entry, inode) in seconds instead of scanning millions of inodes.",
      ar: "كتابة المعاملة في السجل أولا تعيد تناسق البتات والمجلدات والعقد في ثوان بدلا من مسح كل القرص."
    }
  },
  {
    id: "V2-OS-FS-007",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Free-Space Bitmaps",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How big is a Free-Space Bitmap needed to track allocation status (`0=free`, `1=used`) for a 1 TB (`2^40` B) disk using 4 KB (`2^12` B) blocks?",
      ar: "كم حجم خريطة البتات للمساحة الحرة (Free-Space Bitmap) لتتبع حالة كتل بحجم 4 KB (`2^12` B) على قرص 1 TB (`2^40` B)؟"
    },
    correct: {
      en: "32 MB (`2^28` blocks = `2^28` bits = `2^25` bytes)",
      ar: "32 MB (`2^28` كتلة = `2^28` بت = `2^25` بايت)"
    },
    distractors: [
      {
        en: "256 MB (`2^31` bits stored across redundant directory entries)",
        ar: "256 MB (`2^31` بت مخزنة عبر مدخلات المجلدات المكررة)"
      },
      {
        en: "4 GB (one full 4-byte integer stored per block on disk)",
        ar: "4 GB (عدد صحيح كامل من 4 بايتات مخزن لكل كتلة على القرص)"
      },
      {
        en: "512 KB because NVMe controllers compress bit vectors inside TLB entries",
        ar: "512 KB لأن متحكمات NVMe تضغط متجهات البتات داخل مدخلات TLB"
      }
    ],
    explanation: {
      en: "Total blocks = `2^40 / 2^12 = 2^28`. At 1 bit/block (`8 bits/byte = 2^3`), size = `2^28 / 2^3 = 2^25` bytes = `32 MB`!",
      ar: "عدد الكتل = `2^28`. وبمعدل 1 بت لكل كتلة نقسم على 8 (`2^3`) لنحصل على `2^25` بايت = `32 MB` فقط، لذا يسهل إيجاد كتل متجاورة."
    }
  },
  {
    id: "V2-OS-FS-008",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Buffer / Page Cache",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why might calling `write()` return success immediately while data is NOT yet durable on the physical SSD until `fsync()` runs?",
      ar: "لماذا قد تعود الدالة `write()` بنجاح فوري بينما البيانات لم تستقر فعليا على قرص SSD بعد حتى يتم استدعاء `fsync()`؟"
    },
    correct: {
      en: "OS buffers dirty writes in RAM Page Cache for delayed batch flushing unless `fsync()` runs",
      ar: "يؤجل النظام كتابة الكتل المعدلة داخل كاش الصفحات في RAM لتجميعها ما لم يُستدعَ `fsync()`"
    },
    distractors: [
      {
        en: "Because `write()` triggers asynchronous compiler optimizations that reorder bytes alphabetically before writing",
        ar: "لأن `write()` تطلق تحسينات مترجم غير متزامنة تعيد ترتيب البايتات أبجديا قبل الكتابة"
      },
      {
        en: "Because Linux file descriptors drop dirty bytes deliberately whenever the CPU scheduler preempts a thread",
        ar: "لأن واصفات الملفات في Linux تسقط البايتات المعدلة عمدا عند مقاطعة مجدول المعالج للخيط"
      },
      {
        en: "Because NVMe drives prohibit writing non-contiguous user buffers under 64 megabytes per system call",
        ar: "لأن أقراص NVMe تمنع كتابة مخازن مستخدم غير متجاورة تقل عن 64 ميغابايت في استدعاء واحد"
      }
    ],
    explanation: {
      en: "Delayed write-back drastically improves I/O speed, which is why ACID databases call `fsync()` before committing durable WAL records.",
      ar: "التأجيل في Page Cache يسرع الإدخال والإخراج كثيرا، ولذا تستدعي قواعد البيانات `fsync()` لضمان حفظ السجل ماديا قبل التأكيد."
    }
  },
  {
    id: "V2-OS-FS-009",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "Extents & Fragmentation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How do modern filesystems (ext4, XFS, NTFS) improve large-file metadata overhead compared to classic ext2 block pointers?",
      ar: "كيف تحسن أنظمة الملفات الحديثة (مثل ext4 و XFS و NTFS) عبء البيانات الوصفية للملفات الكبيرة مقارنة بمؤشرات الكتل التقليدية في ext2؟"
    },
    correct: {
      en: "Replaces millions of single block numbers with Extents (`<startBlock, length>`) covering long runs",
      ar: "استبدال ملايين أرقام الكتل بـ Extents مدمجة (`<بداية الكتلة، الطول>`) للمناطق المتجاورة"
    },
    distractors: [
      {
        en: "By forcing all userspace logs into fixed 512-byte FAT arrays inside ROM firmware chips",
        ar: "بإجبار جميع سجلات المستخدم على مصفوفات FAT ثابتة بحجم 512 بايت داخل شرائح ROM"
      },
      {
        en: "By storing large video payloads straight inside directory name strings bypassing inodes",
        ar: "بتخزين ملفات الفيديو الكبيرة مباشرة داخل سلاسل أسماء المجلدات متجاوزة عقد inode"
      },
      {
        en: "By disabling metadata bitmaps and relying exclusively on sequential `fsck` passes after reboots",
        ar: "بتعطيل خرائط البتات الوصفية والاعتماد كليا على مسح `fsck` المتسلسل بعد كل إقلاع"
      }
    ],
    explanation: {
      en: "One single extent record can point to 128 MB of consecutive blocks instead of needing 32,768 separate 4 KB pointers.",
      ar: "سجل Extent واحد يصف مسارا متصلا كاملا بدلا من حفظ آلاف المؤشرات المستقلة، فيسرع القراءة ويقلل حجم الشجرة الوصفية."
    }
  },
  {
    id: "V2-OS-FS-010",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "File System Reliability",
    subtopic: "VFS Abstraction",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What enables Linux `open()`, `read()`, and `write()` system calls to work uniformly across ext4 SSDs, FAT32 USB drives, and NFS network mounts?",
      ar: "ما الذي يتيح لاستدعاءات `open()` و `read()` و `write()` في Linux العمل بنفس الطريقة على ext4 و FAT32 و NFS الشبكي؟"
    },
    correct: {
      en: "Virtual File System (VFS) exposes uniform ops (inode, superblock, file) to apps",
      ar: "طبقة نظام الملفات الافتراضي VFS التي تقدم واجهة موحدة تخفي اختلاف أنظمة الأقراص"
    },
    distractors: [
      {
        en: "USB bus controllers dynamically reformat FAT32 partitions into ext4 journal logs right on insertion",
        ar: "تحول متحكمات USB العتادية كتل FAT32 ديناميكيا إلى سجلات ext4 متكاملة فور التوصيل"
      },
      {
        en: "Compilers generate separate CPU binary versions of `stdio.h` matching each target partition format",
        ar: "يولد المترجم نسخا ثنائية منفصلة من `stdio.h` تطابق كل صيغة قسم قرص"
      },
      {
        en: "Network switches rewrite FAT directory clusters into virtual PCI DMA ring buffers",
        ar: "تعيد مبدلات الشبكة كتابة عناقيد FAT إلى مخازن حلقية افتراضية لناقل DMA"
      }
    ],
    explanation: {
      en: "VFS defines a polymorphic kernel contract implemented by each filesystem driver so user programs remain FS-agnostic.",
      ar: "طبقة VFS تفصل واجهة التطبيق الموحدة عن التعريف الخاص بكل نوع تخزين سواء أكان محليا أم شبكيا."
    }
  },

  // unit-os-io-management: 16 questions across 2 sessions (8 + 8)
  {
    id: "V2-OS-IO-001",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Device Controller Registers",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which three hardware registers do device drivers inspect or write inside a typical Device Controller interface?",
      ar: "ما السجلات العتادية الثلاثة الرئيسية التي تقرأها أو تكتبها التعريفات داخل واجهة متحكم الجهاز (Device Controller)؟"
    },
    correct: {
      en: "Status Register, Command/Control Register, and Data-In / Data-Out Buffers",
      ar: "سجل الحالة Status، سجل الأوامر والتحكم، وسجلات البيانات الداخلة/الخارجة"
    },
    distractors: [
      {
        en: "Program Counter, TLB Associative Cache, and Floating-Point Mantissa Unit",
        ar: "عداد البرنامج (PC)، وكاش الارتباط TLB، ووحدة الأرقام العشرية العائمة"
      },
      {
        en: "Page Table Base Pointer, User Limit Bound, and Compiler Symbol Offset Table",
        ar: "مؤشر جدول الصفحات الأساسي، وحد المستخدم، وجدول إزاحات رموز المترجم"
      },
      {
        en: "DNS Resolver Cache, TLS Symmetric Session Key, and Kernel Journal Ring",
        ar: "ذاكرة محلل DNS، ومفتاح الجلسة المتناظر TLS، وحلقة سجل النواة"
      }
    ],
    explanation: {
      en: "Drivers poll/check Status (Busy/Ready/Error), issue instructions to Control/Command, and exchange payload via Data registers.",
      ar: "تتفقد النواة سجل الحالة Status، وترسل العمليات عبر سجل التحكم Command، وتتبادل البيانات في مخزن Data."
    }
  },
  {
    id: "V2-OS-IO-002",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Polling vs Interrupts",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why is Busy-Wait Polling usually wasteful for slow I/O devices like keyboards or disks, yet sometimes used in ultra-fast NVMe polling?",
      ar: "لماذا يعد الاستقصاء المشغول (Busy-Wait Polling) مبددا للمعالج مع الأجهزة البطيئة، لكنه يفيد أحيانا مع أقراص NVMe فائقة السرعة؟"
    },
    correct: {
      en: "Spinning wastes CPU on slow I/O, while microsecond hardware polling beats interrupt context-switch costs",
      ar: "الدوران يهدر المعالج بالأجهزة البطيئة، ومع السريعة جدا يتفادى كلفة تبديل سياق المقاطعة"
    },
    distractors: [
      {
        en: "Keyboard controllers lack status bits altogether whereas NVMe drives write straight into CPU registers via Wi-Fi",
        ar: "تفتقر متحكمات لوحة المفاتيح لبتات الحالة بينما تكتب أقراص NVMe لمسجلات المعالج عبر الشبكة"
      },
      {
        en: "Polling switches CPUs permanently into Real Mode bypassing virtual memory page permissions",
        ar: "ينقل الاستقصاء المعالج دائما للوضع الحقيقي متجاوزا أذونات صفحات الذاكرة الافتراضية"
      },
      {
        en: "Interrupt lines fail physically whenever packet sizes exceed 512 bytes on PCIe Root Hubs",
        ar: "تتعطل خطوط المقاطعة عتاديا كلما تجاوز حجم الحزمة 512 بايتا على موزعات PCIe"
      }
    ],
    explanation: {
      en: "Interrupts win when I/O latency >> ISR switch cost; tight polling wins when wait time is smaller than handling an interrupt (adaptive hybrid polling).",
      ar: "المقاطعات مثالية عند بطء الجهاز (كي ينجز المعالج مهام أخرى)، بينما الاستقصاء القصير أسرع إذا انتهى I/O في زمن أصغر من تبديل المقاطعة."
    }
  },
  {
    id: "V2-OS-IO-003",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "DMA Engine",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does Direct Memory Access (DMA) cut CPU overhead drastically when transferring a 64 MB file from SSD to RAM?",
      ar: "كيف يقلص الوصول المباشر للذاكرة (DMA) عبء المعالج جذريا عند نقل ملف بحجم 64 MB من قرص SSD إلى الـ RAM؟"
    },
    correct: {
      en: "CPU sets source, dest, and count once; DMA moves the full block alone then sends 1 completion IRQ",
      ar: "يضبط المعالج النقل مرة واحدة؛ وينقل DMA الكتلة كاملة في الخلفية بمقاطعة واحدة بالنهاية"
    },
    distractors: [
      {
        en: "The CPU loops in User Mode transferring 1 byte per assembly instruction while halting interrupts",
        ar: "يدور المعالج في وضع المستخدم ناقلا بايت واحد في كل تعليمة تجميع مع تعطيل المقاطعات"
      },
      {
        en: "The SSD bypasses DRAM entirely and compiles disk sectors directly into CPU L1 instruction cache",
        ar: "يتجاوز قرص SSD الذاكرة الرئيسية تماما ويترجم قطاعات القرص مباشرة إلى كاش تعليمات L1"
      },
      {
        en: "DMA allocates a dedicated virtual machine hypervisor per sector without touching memory bus cycles",
        ar: "يخصص DMA آلة افتراضية مستقلة لكل قطاع دون استهلاك أي دورة من ناقل الذاكرة"
      }
    ],
    explanation: {
      en: "Instead of interrupting per byte/word (Programmed I/O), DMA takes 1 setup + 1 completion interrupt for megabytes of transfer.",
      ar: "بدلا من مقاطعة المعالج لنقل كل كلمة بايتات، يدير DMA التدفق كاملا محررا المعالج لحساب مهام أخرى."
    }
  },
  {
    id: "V2-OS-IO-004",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Memory-Mapped I/O vs Port I/O",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What characterizes Memory-Mapped I/O (MMIO) compared to legacy Special Port-Mapped I/O (`in`/`out` opcodes)?",
      ar: "بماذا يتميز الإدخال/الإخراج المعنون بالذاكرة (Memory-Mapped I/O) مقارنة بالمنافذ الخاصة (`in`/`out`)؟"
    },
    correct: {
      en: "Device registers sit inside reserved physical addresses accessed via normal load/store guarded by MMU",
      ar: "تأخذ سجلات العتاد عناوين فيزيائية ويُوصل لها بتعليمات الذاكرة المعتادة تحت حماية MMU"
    },
    distractors: [
      {
        en: "User-space JavaScript loops read PCI graphics registers directly without MMU translation rules",
        ar: "تقرأ حلقات JavaScript في مساحة المستخدم سجلات كرت الشاشة مباشرة دون قواعد ترجمة MMU"
      },
      {
        en: "MMIO forces the CPU to copy every pixel first to disk swap space before reaching VRAM",
        ar: "يجبر MMIO المعالج على نسخ كل بكسل أولا لمساحة تبديل القرص قبل وصوله لذاكرة الشاشة"
      },
      {
        en: "Port-Mapped I/O shares cacheable L3 cache lines seamlessly with device DMA burst writes",
        ar: "تتشارك المنافذ الخاصة أسطر كاش L3 بسلاسة تامة مع كتابات الدفق لمتحكم DMA"
      }
    ],
    explanation: {
      en: "MMIO maps hardware registers into address space so no dedicated I/O CPU instructions are required; caching must be disabled/uncacheable for MMIO.",
      ar: "يربط MMIO السجلات بخريطة العناوين لاستخدام تعليمات الذاكرة نفسها (مع تعطيل التخزين المؤقت لتلك الصفحات لتصل للأجهزة فورا)."
    }
  },
  {
    id: "V2-OS-IO-005",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Interrupt Vector Table",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When an external hardware controller asserts an Interrupt Request (IRQ), how does the CPU locate the correct kernel handler routine?",
      ar: "عندما يطلق متحكم عتادي خارجي طلب مقاطعة (IRQ)، كيف يحدد المعالج موضع روتين المعالجة الصحيح داخل النواة؟"
    },
    correct: {
      en: "IRQ number indexes an Interrupt Vector Table holding trusted kernel ISR addresses",
      ar: "رقم المقاطعة يفهرس جدول متجهات المقاطعات الذي يضم عناوين دوال ISR الموثوقة"
    },
    distractors: [
      {
        en: "Kernel runs linear string scans across every open process stack searching for matching callback handlers",
        ar: "يمسح نظام التشغيل خطيا جميع مكدسات العمليات المفتوحة بحثا عن عناوين دوال استجابة نصية مطابقة"
      },
      {
        en: "The device controller reads `/etc/drivers.conf` straight off disk and sends an HTTP request to localhost",
        ar: "يقرأ متحكم الجهاز ملف الإعدادات من القرص مباشرة ويرسل طلب HTTP محليا"
      },
      {
        en: "The compiler injects static `while` loops after every semicolon to inspect controller hardware pins",
        ar: "يدس المترجم حلقات `while` ثابتة بعد كل فاصلة منقوطة لفحص دبابيس متحكم الجهاز"
      }
    ],
    explanation: {
      en: "Hardware switches into kernel mode, saves state, looks up `IVT[irq]` (or IDT on x86), runs the ISR, and returns cleanly via `iret`.",
      ar: "يستخدم المعالج رقم المقاطعة للفهرسة الفورية O(1) داخل جدول النواة والانتقال لمعالج المقاطعة دون بحث."
    }
  },
  {
    id: "V2-OS-IO-006",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "DMA Cycle Stealing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What does 'Cycle Stealing' mean during a DMA transfer?",
      ar: "ماذا يعني مصطلح 'سرقة الدورات' (Cycle Stealing) أثناء عملية نقل DMA؟"
    },
    correct: {
      en: "DMA borrows one memory bus cycle briefly pausing CPU RAM hits while CPU keeps running from cache",
      ar: "يستعير DMA دورة ناقل ذاكرة واحدة مؤجلا وصول RAM مع استمرار عمل المعالج من الكاش"
    },
    distractors: [
      {
        en: "Malicious background user threads forge interrupt signals to steal CPU scheduling quanta from init",
        ar: "تزور خيوط مستخدم خبيثة إشارات مقاطعة لسرقة شرائح زمن الجدولة من العملية 1"
      },
      {
        en: "The DMA controller pauses all clock crystals motherboard-wide and drops CPU frequency down to zero",
        ar: "يوقف متحكم DMA بلورات الساعة عبر اللوحة الأم كلها ويخفض تردد المعالج إلى الصفر"
      },
      {
        en: "Network switches overwrite Ethernet frames whenever PCIe lanes transmit disk read bursts concurrently",
        ar: "تكتب مبدلات الشبكة فوق إطارات Ethernet كلما نقلت خطوط PCIe قراءات قرص بالتزامن"
      }
    ],
    explanation: {
      en: "Memory bus arbitration grants the DMA brief memory cycles between CPU RAM bursts so both coexist smoothly.",
      ar: "يتناوب DMA مع المعالج على ناقل الذاكرة بدورات سريعة بحيث لا تتعطل بقية البرامج أثناء النقل الضخم."
    }
  },
  {
    id: "V2-OS-IO-007",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Blocking vs Non-blocking vs Async I/O",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does Asynchronous I/O (`io_uring` / IOCP) differ from Non-Blocking I/O (`O_NONBLOCK` + `read`)?",
      ar: "كيف يختلف الإدخال/الإخراج غير المتزامن الحقيقي (Asynchronous I/O مثل `io_uring`) عن غير الحاجز (Non-Blocking `O_NONBLOCK`)؟"
    },
    correct: {
      en: "Async I/O completes the full transfer in background and notifies when bytes are ready in buffer",
      ar: "غير المتزامن ينهي النقل بالخلفية كاملا ويبلغ التطبيق عند جاهزية البيانات داخل مخزنه فعليا"
    },
    distractors: [
      {
        en: "Non-blocking `read()` stalls inside an interrupt loop until all megabytes copy completely into user arrays",
        ar: "`read()` غير الحاجزة تنتظر في حلقة مقاطعة حتى يتم نسخ كل الميغابايتات لمصفوفات المستخدم"
      },
      {
        en: "Asynchronous I/O forbids multiple pending requests whereas Non-blocking queues thousands per ring buffer",
        ar: "الإدخال غير المتزامن يمنع تعدد الطلبات المعلقة بينما يطوبر غير الحاجز آلاف الطلبات معا"
      },
      {
        en: "Non-blocking calls bypass the kernel completely whereas Asynchronous calls disable DMA hardware engines",
        ar: "الاستدعاءات غير الحاجزة تتجاوز النواة كليا بينما غير المتزامنة تعطل محركات عتاد DMA"
      }
    ],
    explanation: {
      en: "Non-blocking returns `EAGAIN` immediately or copies whatever is already cached; Async initiates the full deferred I/O operation for you.",
      ar: "الوضع غير الحاجز يعود فورا إن لم تتوفر البيانات أو ينسخ المتاح فقط، أما غير المتزامن فيستلم الطلب وينجزه حتى الاكتمال ويبلغك لاحقا."
    }
  },
  {
    id: "V2-OS-IO-008",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Interrupt Coalescing",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "On a 100 Gbps network interface card receiving millions of packets per second, what prevents the CPU from drowning in Interrupt Livlock?",
      ar: "على بطاقة شبكة بسرعة 100 Gbps تستقبل ملايين الحزم بالثانية، ما الذي يمنع غرق المعالج في دوامة مقاطعات متواصلة (Interrupt Livelock)؟"
    },
    correct: {
      en: "Interrupt Coalescing & NAPI polling: batch many packet completions into fewer IRQs/polls",
      ar: "تجميع المقاطعات واستقصاء NAPI لدمج عشرات الحزم بمقاطعة واحدة أو جولة سحب واحدة"
    },
    distractors: [
      {
        en: "Converting the network card driver into a pure FIFO round-robin batch queue stored on disk",
        ar: "تحويل تعريف بطاقة الشبكة إلى طابور FIFO متسلسل مخزن بالكامل على القرص الصلب"
      },
      {
        en: "Disabling virtual memory translation whenever NIC queues contain more than 4 incoming frames",
        ar: "تعطيل ترجمة الذاكرة الافتراضية كلما احتوت طوابير الشبكة على أكثر من 4 إطارات قادمة"
      },
      {
        en: "Forcing User Mode apps to toggle physical GPIO motherboard jumper interrupts on every TCP ACK",
        ar: "إجبار تطبيقات المستخدم على تبديل مقاطعات الدبابيس المادية عند كل إقرار استلام TCP"
      }
    ],
    explanation: {
      en: "Triggering 10M ISRs/sec freezes a CPU; batching interrupts (NAPI switches NIC IRQ off while draining ring batches) sustains wire speed.",
      ar: "مليون مقاطعة بالثانية يشل المعالج، لذا تدمج الأنظمة الحديثة الإشعارات وتفرغ المخازن بدفعات عبر آلية NAPI."
    }
  },

  // sess-os-io-drivers-disk-sched (8)
  {
    id: "V2-OS-IO-009",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "Block vs Character Devices",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does the OS kernel classify a Block Device (such as an SSD/HDD) differently from a Character Device (such as a keyboard or serial port)?",
      ar: "كيف تصنف النواة جهاز الكتل (Block Device مثل القرص) مقارنة بجهاز المحارف (Character Device مثل لوحة المفاتيح)؟"
    },
    correct: {
      en: "Block devices move fixed random-seek blocks (`lseek`); character devices stream sequential bytes",
      ar: "أجهزة الكتل تنقل قطعا عشوائية الوصول (`lseek`)، وأجهزة المحارف تبث سيل بايتات متسلسل فقط"
    },
    distractors: [
      {
        en: "Character devices always require DMA scatter-gather lists while block devices forbid kernel buffering",
        ar: "تتطلب أجهزة المحارف دائما قوائم DMA بينما تمنع أجهزة الكتل التخزين المؤقت في النواة"
      },
      {
        en: "Block devices can only transmit ASCII characters up to 7 bits wide during active login shells",
        ar: "أجهزة الكتل لا تنقل سوى محارف ASCII ذات 7 بتات فقط أثناء جلسات تسجيل الدخول النشطة"
      },
      {
        en: "Character devices support mounting ext4 directory trees whereas block devices exclusively run user GUIs",
        ar: "تدعم أجهزة المحارف تركيب أنظمة ملفات ext4 بينما تشغل أجهزة الكتل واجهات المستخدم حصرا"
      }
    ],
    explanation: {
      en: "Block abstractions cache/seek random blocks (disk partitions); character streams consume/emit sequential streams without seeking.",
      ar: "أجهزة الكتل تدعم العنونة والانتقال الحر والتخزين المؤقت كالأقراص، أما المحارف فتُقرأ وتُكتب كتدفق متتابع."
    }
  },
  {
    id: "V2-OS-IO-010",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "Spooling vs Buffering",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does an Operating System perform Spooling (Simultaneous Peripheral Operation Online) for shared printers?",
      ar: "لماذا يستخدم نظام التشغيل التخزين المتسلسل (Spooling) مع الطابعات المشتركة؟"
    },
    correct: {
      en: "Queues full print jobs on disk so apps move on without interleaving pages on one slow printer",
      ar: "حفظ مهام الطباعة الكاملة بطابور القرص فتتابع التطبيقات دون تداخل صفحات عدة مستخدمين معا"
    },
    distractors: [
      {
        en: "To convert USB serial streams directly into hardware L2 CPU cache lines skipping disk drivers",
        ar: "لتحويل تدفقات USB التسلسلية مباشرة إلى أسطر كاش المعالج L2 متجاوزة تعريفات القرص"
      },
      {
        en: "To force applications to sleep indefinitely until paper trays finish rendering ink on physical sheets",
        ar: "لإجبار التطبيقات على النوم للأبد حتى تنتهي الطابعة من طباعة كل الورق ماديا"
      },
      {
        en: "To encrypt PostScript graphics into TCP handshakes inside the BIOS boot partition",
        ar: "لتشفير رسوميات الطباعة إلى مصافحات TCP داخل قسم إقلاع الـ BIOS"
      }
    ],
    explanation: {
      en: "A dedicated device (printer) cannot interleave raw lines from 3 processes; the spooler buffers full jobs to disk and feeds one by one.",
      ar: "تمنع تقنية Spooling احتكار تطبيق واحد للطابعة البطيئة أو اختلاط مستندين ببعضهما عبر جدولة الطابور على القرص."
    }
  },
  {
    id: "V2-OS-IO-011",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "HDD Access Components",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a rotating magnetic Hard Disk Drive (HDD), which mechanical delay typically dominates random small-block I/O latency?",
      ar: "في القرص الصلب المغناطيسي الدوار (HDD)، أي تأخير ميكانيكي يسيطر عادة على زمن الوصول العشوائي للكتل الصغيرة؟"
    },
    correct: {
      en: "Seek Time (arm movement across cylinders) + Rotational Latency (spinning sector under head)",
      ar: "زمن البحث (تحريك الذراع نحو المسار) + زمن الدوران (انتظار دوران القطاع تحت الرأس)"
    },
    distractors: [
      {
        en: "TLB Translation Walk across RAM descriptors before invoking the system call interrupt",
        ar: "فحص ترجمة TLB عبر واصفات RAM قبل إطلاق مقاطعة استدعاء النظام"
      },
      {
        en: "Electrical electron velocity traversing the SATA copper ribbon wire between motherboard and controller",
        ar: "سرعة انتقال الإلكترونات الكهربائية داخل سلك SATA النحاسي بين اللوحة والمتحكم"
      },
      {
        en: "Time spent calculating MD5 cryptographic signatures inside the CPU arithmetic logic unit",
        ar: "الزمن المستغرق في حساب توقيعات MD5 التشفيرية داخل وحدة الحساب والمنطق في المعالج"
      }
    ],
    explanation: {
      en: "Mechanical seeks take milliseconds (~4-9 ms), millions of times slower than nanoseconds in RAM, motivating disk scheduling algorithms.",
      ar: "الحركة الميكانيكية للذراع والدوران تستغرق عدة ميلي ثوان، وهي أبطأ بملايين المرات من الذاكرة، لذا صممت خوارزميات جدولة القرص."
    }
  },
  {
    id: "V2-OS-IO-012",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "SSTF Head Movement & Starvation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Disk head sits at cylinder 50. Request queue has `[98, 183, 37, 122, 14]`. Under SSTF (Shortest Seek Time First), which two requests are served FIRST?",
      ar: "يقع رأس القرص عند الأسطوانة 50، والطلبات في الطابور `[98, 183, 37, 122, 14]`. تحت SSTF، أي طلبين يخدمان أولا بالترتيب؟"
    },
    correct: {
      en: "37 first (dist 13), then 14 (dist 23)",
      ar: "37 أولا (مسافة 13) ثم 14 (مسافة 23)"
    },
    distractors: [
      {
        en: "98 served first (arrival queue head order), then 183 handled immediately second next",
        ar: "الطلب 98 أولا وفق ترتيب الوصول الأول في الطابور ثم الطلب 183 مباشرة ثانيا"
      },
      {
        en: "14 first (smallest cylinder number), then 37 second",
        ar: "الطلب 14 أولا (أصغر رقم أسطوانة)، ثم 37 ثانيا"
      },
      {
        en: "37 first (distance 13), then 98 second (distance 61)",
        ar: "الطلب 37 أولا (مسافة 13)، ثم 98 ثانيا (مسافة 61)"
      }
    ],
    explanation: {
      en: "From 50: `|50-37|=13` beats `|50-98|=48`. Then from 37: `|37-14|=23` beats `|37-98|=61`! Notice how `183` waits if inner requests keep arriving (starvation).",
      ar: "الأقرب لـ 50 هو 37 (بفارق 13)؛ ومن 37 الأقرب هو 14 (بفارق 23). ومع توافد طلبات قريبة قد يتعرض الطلب البعيد 183 للتجويع."
    }
  },
  {
    id: "V2-OS-IO-013",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "SCAN vs C-SCAN Fairness",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does C-SCAN (Circular SCAN) improve waiting-time uniformity compared to bidirectional SCAN (Elevator)?",
      ar: "كيف تحسن خوارزمية C-SCAN (المسح الدائري) انتظام زمن الانتظار مقارنة بـ SCAN الثنائية الاتجاه؟"
    },
    correct: {
      en: "Serves strictly along ONE sweep direction then resets directly to start, yielding uniform wait times",
      ar: "تخدم باتجاه واحد فقط ثم تعود سريعا للبداية بلا خدمة في الرجعة فتضمن عدالة الانتظار"
    },
    distractors: [
      {
        en: "It reverses direction instantaneously every 2 sectors to keep outer cylinders prioritized twice as often",
        ar: "تعكس اتجاهها فورا كل قطاعين لمنح الأسطوانات الخارجية أولوية مضاعفة"
      },
      {
        en: "It replaces elevator arm movement completely by spinning the metallic platters backward on alternate passes",
        ar: "تستغني عن حركة الذراع تماما بعكس دوران الأقراص المعدنية في التمريرات المتناوبة"
      },
      {
        en: "It sorts pending disk reads solely by process priority PID ignoring physical track proximity altogether",
        ar: "ترتب القراءات المعلقة حسب أولوية PID فقط متجاهلة التقارب الفيزيائي للمسارات"
      }
    ],
    explanation: {
      en: "In ordinary SCAN, when the arm sweeps near the rim and bounces back, newly arrived middle tracks get double-service while far tracks wait longer; C-SCAN equalizes wait distribution.",
      ar: "في SCAN العادية تحظى المسارات الوسطى بخدمة مزدوجة سريعة عند الارتداد مقارنة بالأطراف، بينما تعامل C-SCAN كل الأسطوانات بعدالة دائرية."
    }
  },
  {
    id: "V2-OS-IO-014",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "LOOK vs SCAN",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What refinement distinguishes LOOK / C-LOOK disk scheduling from raw SCAN / C-SCAN?",
      ar: "ما التحسين الذي يميز خوارزميتي LOOK / C-LOOK عن SCAN / C-SCAN التقليديتين؟"
    },
    correct: {
      en: "Stops at the furthest queued request in each direction instead of rolling pointlessly to track 0/Max",
      ar: "تقف عند أبعد طلب منتظر فقط ولا تقطع المسافة الفارغة نحو حافتي القرص 0 أو Max"
    },
    distractors: [
      {
        en: "LOOK always jumps directly to track 0 after servicing each single sector read instruction",
        ar: "تقفز LOOK دائما إلى المسار 0 مباشرة بعد خدمة كل تعليمة قراءة قطاع واحدة"
      },
      {
        en: "LOOK inspects file contents semantically to bypass directory inodes in kernel space",
        ar: "تفحص LOOK محتوى الملفات دلاليا لتتجاوز عقد المجلدات في مساحة النواة"
      },
      {
        en: "C-LOOK disables DMA transfers completely whenever NVMe namespaces replace SATA spinning disks",
        ar: "تعطل C-LOOK نقل DMA كليا عندما تحل مساحات NVMe محل أقراص SATA الدوارة"
      }
    ],
    explanation: {
      en: "If requests stop at track 183 out of 199, LOOK reverses right at 183, saving needless head sweeps to 199.",
      ar: "إذا انتهت الطلبات عند المسار 183 من أصل 199، يعكس LOOK حركته هناك فورا موفرا مشوار الفراغ حتى 199."
    }
  },
  {
    id: "V2-OS-IO-015",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "Double Buffering",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does the OS kernel use Double Buffering during continuous streaming I/O (such as audio/video playback or big sequential reads)?",
      ar: "لماذا تستخدم النواة التخزين المؤقت المزدوج (Double Buffering) أثناء التدفق المستمر للإدخال/الإخراج؟"
    },
    correct: {
      en: "DMA fills Buffer B concurrently in background while CPU processes Buffer A cleanly with zero stall",
      ar: "يملأ DMA المخزن B بالخلفية بالتوازي أثناء معالجة التطبيق للمخزن A دون انتظار"
    },
    distractors: [
      {
        en: "To store every read file twice on mirrored hard drive cylinders automatically on read syscalls",
        ar: "لحفظ كل ملف مقروء مرتين على أسطوانات قرص متطابقة تلقائيا عند استدعاء القراءة"
      },
      {
        en: "To verify cryptographic checksums across two independent user-space TCP sockets simultaneously",
        ar: "للتحقق من المجاميع الاختبارية التشفيرية عبر مقبسي TCP مستقلين بالتزامن"
      },
      {
        en: "To halve physical RAM utilization by discarding odd bytes prior to MMU relocation",
        ar: "لتقليص استهلاك RAM الفيزيائية للنصف بإسقاط البايتات الفردية قبل ترجمة MMU"
      }
    ],
    explanation: {
      en: "Two alternating ping-pong buffers hide I/O vs compute latency via pipeline overlap.",
      ar: "التناوب بين مخزنين يتيح تداخل عمل الجهاز مع عمل التطبيق فينساب التدفق بسلاسة دون تقطيع."
    }
  },
  {
    id: "V2-OS-IO-016",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "Drivers & Disk Scheduling",
    subtopic: "SSD I/O Scheduling",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why have modern Linux NVMe SSD queues moved away from seek-minimizing elevator algorithms (like classic CFQ) toward multi-queue (`blk-mq`) or `none`?",
      ar: "لماذا تخلت طوابير أقراص NVMe SSD الحديثة في Linux عن خوارزميات المصعد لتقليل البحث واتجهت لـ multi-queue (`blk-mq`) أو `none`؟"
    },
    correct: {
      en: "SSDs have no mechanical arm seeks and parallel flash lanes, making CPU seek sorting pure overhead",
      ar: "أقراص SSD بلا ذراع ميكانيكي ولها قنوات متوازية، فيصبح فرز المسارات عبئا معالجيا بلا فائدة"
    },
    distractors: [
      {
        en: "NVMe drives strictly enforce single-threaded synchronous access eliminating concurrent I/O submission",
        ar: "تفرض أقراص NVMe وصولا متزامنا أحادي الخيط مانعة إرسال طلبات متزامنة"
      },
      {
        en: "Solid-state memory suffers severe rotational platter latency requiring FIFO ordering inside BIOS SRAM",
        ar: "تعاني الذاكرة الجامدة من كمون دوران القرص الشديد مما يتطلب ترتيب FIFO في BIOS"
      },
      {
        en: "Elevator schedulers corrupt NAND flash wear-leveling tables unless disk sectors spin at 7200 RPM",
        ar: "تفسد مجدولات المصعد جداول توازن التآكل ما لم تدر قطاعات القرص بسرعة 7200 دورة"
      }
    ],
    explanation: {
      en: "With uniform random-read flash latency and thousands of deep hardware submission queues, lockless per-core queues (`blk-mq`) scale cleanly.",
      ar: "غياب الحركة الميكانيكية وتعدد الطوابير العتادية تجعل خوارزميات تقريب المسارات قديمة، وتتفوق الطوابير المتوازية لكل نواة."
    }
  },

  // unit-os-protection-security: 16 questions across 2 sessions (8 + 8)
  {
    id: "V2-OS-SEC-001",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Least Privilege",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does the Principle of Least Privilege protect an Operating System when a web server process is compromised via a bug?",
      ar: "كيف يحمي مبدأ أقل صلاحية (Principle of Least Privilege) نظام التشغيل عند اختراق عملية خادم ويب عبر ثغرة برمجية؟"
    },
    correct: {
      en: "Running as a restricted non-root user keeps hijackers away from kernel configs and sibling tenants",
      ar: "التشغيل كمستخدم مقيد غير جذري يحصر ضرر المخترق بعيدا عن ملفات النواة وبقية المستخدمين"
    },
    distractors: [
      {
        en: "Compromised servers automatically patch C buffer overflows at runtime using BIOS signature resets",
        ar: "تصلح الخوادم المخترقة فيضان المخازن في C تلقائيا وقت التشغيل عبر إعادة ضبط توقيعات BIOS"
      },
      {
        en: "Least privilege compiles all system libraries as static unprivileged batch scripts without memory pointers",
        ar: "يترجم مبدأ أقل صلاحية كل مكتبات النظام كنصوص دفعية غير مميزة دون مؤشرات ذاكرة"
      },
      {
        en: "Least privilege grants root capabilities temporarily to every HTTP GET socket to accelerate TLS",
        ar: "يمنح صلاحيات الجذر مؤقتا لكل مقبس HTTP GET لتسريع مصافحة TLS"
      }
    ],
    explanation: {
      en: "A program (and any attacker hijacking it) should possess only the minimal files, syscalls, and ports strictly needed for its task.",
      ar: "لا ينبغي منح أي برنامج أو مستخدم إلا الحد الأدنى الدقيق من الأذونات اللازمة لعمله لتقليص أثر الاختراق."
    }
  },
  {
    id: "V2-OS-SEC-002",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Protection Domains",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Operating System security models, what precisely defines a Protection Domain?",
      ar: "في نماذج حماية نظام التشغيل، ما الذي يعرف بدقة 'نطاق الحماية' (Protection Domain)؟"
    },
    correct: {
      en: "Collection of `(object, rights)` pairs defining accessible resources & modes",
      ar: "أزواج `(كائن، صلاحية)` تحدد الموارد وعمليات الوصول المسموحة لعملية ذلك النطاق"
    },
    distractors: [
      {
        en: "A publicly registered Internet DNS domain alias routing toward internal cloud load balancers behind NAT",
        ar: "اسم نطاق إنترنت مسجل رسميا في خوادم DNS يوجه نحو موازن أحمال سحابي خلف ترجمة NAT"
      },
      {
        en: "The physical range of CPU clock frequencies bounded by motherboard voltage regulators",
        ar: "النطاق الفيزيائي لترددات ساعة المعالج المحدود بمنظمات جهد اللوحة الأم"
      },
      {
        en: "A dedicated FAT32 backup partition mirroring `/home` user files once nightly",
        ar: "قسم نسخ احتياطي مستقل بنظام FAT32 يعكس ملفات المستخدمين ليليا"
      }
    ],
    explanation: {
      en: "Objects include files, segments, sockets, printers; rights include read, write, execute, own. Domains can be tied to users, roles, or processes.",
      ar: "يمثل النطاق مجموعة الصلاحيات الحالية (مثل قراءة ملف معين أو تعديل مقبس) وتتنقل العملية بين النطاقات بضوابط صارمة."
    }
  },
  {
    id: "V2-OS-SEC-003",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Hardware Rings",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In x86 hardware privilege architecture, which ring hosts the monolithic OS Kernel versus typical User Applications?",
      ar: "في بنية الحلقات الامتيازية (Privilege Rings) في x86، أي حلقة تستضيف نواة نظام التشغيل مقارنة بتطبيقات المستخدم العادية؟"
    },
    correct: {
      en: "Kernel runs in Ring 0 (full privilege); User apps execute in Ring 3 (restricted)",
      ar: "النواة تعمل بوضع Ring 0 الأعلى صلاحية؛ وتطبيقات المستخدم في Ring 3 الأدنى"
    },
    distractors: [
      {
        en: "User desktop applications execute inside Ring 0 for GPU speed while OS kernels run unprivileged in Ring 3",
        ar: "تعمل تطبيقات المستخدم في Ring 0 لسرعة الرسوميات بينما تنزل نواة النظام إلى Ring 3 الأقل"
      },
      {
        en: "Hardware CPUs execute both kernel drivers and user browsers inside shared Ring 1 queues",
        ar: "تشغل المعالجات تعريفات النواة ومتصفحات المستخدم معا داخل طوابير Ring 1 المشتركة"
      },
      {
        en: "Ring 0 stores filesystem filenames whereas Ring 3 performs raw SATA DMA controller interrupts",
        ar: "تخزن Ring 0 أسماء الملفات بينما تتولى Ring 3 مقاطعات متحكم SATA DMA الخام"
      }
    ],
    explanation: {
      en: "Ring 0 allows privileged MMU/IRQ control; modern OSes mostly rely on Ring 0 (Kernel) and Ring 3 (User) mapped to paging U/S bits.",
      ar: "تملك الحلقة 0 كامل صلاحيات العتاد والذاكرة، والحلقة 3 تعزل البرامج العادية التي لا تدخل النواة إلا عبر بوابات system call."
    }
  },
  {
    id: "V2-OS-SEC-004",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Controlled Domain Switch",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does Unix `passwd` use a controlled `setuid` root domain switch rather than granting normal users permanent write access to `/etc/shadow`?",
      ar: "لماذا يستخدم أمر `passwd` في Unix تبديل نطاق محكوم بـ `setuid` إلى الجذر بدلا من منح المستخدمين حق الكتابة الدائم لملف `/etc/shadow`؟"
    },
    correct: {
      en: "Users may update ONLY their own verified password hash rather than freely overwriting others'",
      ar: "كي يعدل المستخدم كلمة مروره فقط عبر منطق متحقق منه، لا الكتابة فوق كلمات مرور الآخرين"
    },
    distractors: [
      {
        en: "`/etc/shadow` resides inside volatile CPU registers inaccessible without executing setuid instructions",
        ar: "يقيم `/etc/shadow` داخل مسجلات المعالج المتطايرة التي لا تُقرأ إلا بتعليمة setuid"
      },
      {
        en: "`setuid` removes ASLR and DEP hardware flags temporarily while hashing strings in User Mode",
        ar: "يلغي `setuid` أعلام ASLR و DEP العتادية مؤقتا أثناء تجزئة السلاسل في وضع المستخدم"
      },
      {
        en: "Direct writes to `/etc/shadow` bypass NTFS permissions and deadlock VFS open-file counters",
        ar: "الكتابة المباشرة على `/etc/shadow` تتجاوز أذونات الملفات وتغلق عدادات جدول الملفات المفتوحة"
      }
    ],
    explanation: {
      en: "Domain switching amplifies privileges strictly within the verified logic of a trusted binary instead of exposing raw file write rights.",
      ar: "يسمح تبديل النطاق بتنفيذ عملية محددة مصرح بها (تغيير كلمة مروري بعد التحقق) مع بقاء الملف محميا عن التعديل المباشر."
    }
  },
  {
    id: "V2-OS-SEC-005",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "TOCTOU Vulnerability",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What security bug occurs when a privileged program calls `access('/tmp/out', W_OK)` and THEN `open('/tmp/out', O_WRONLY)`?",
      ar: "ما الثغرة الأمنية التي تقع إذا استدعى برنامج ذو صلاحية `access('/tmp/out', W_OK)` ثم استدعى بعدها `open('/tmp/out', O_WRONLY)`؟"
    },
    correct: {
      en: "TOCTOU race: attacker swaps `/tmp/out` with a symlink to `/etc/passwd` between both syscalls",
      ar: "سباق TOCTOU: يستبدل المهاجم الملف بين النداءين برابط رمزي يشير لملف حساس مثل `/etc/passwd`"
    },
    distractors: [
      {
        en: "Buffer Underflow: `access()` frees the pathname buffer before `open()` allocates virtual pages",
        ar: "نقصان المخزن المؤقت: تحرر `access()` مسار الملف قبل أن تخصص `open()` الصفحات الافتراضية"
      },
      {
        en: "Belady's Anomaly: calling two syscalls on `/tmp` duplicates TLB cache lines causing thrashing",
        ar: "شذوذ بيلادي: استدعاء نظامين على `/tmp` يكرر أسطر كاش TLB مسببا التخبط"
      },
      {
        en: "Priority Inversion: unprivileged disk drivers elevate `/tmp` permissions silently inside VFS",
        ar: "انقلاب الأولوية: ترفع تعريفات القرص غير المميزة أذونات `/tmp` بصمت داخل طبقة VFS"
      }
    ],
    explanation: {
      en: "Between non-atomic path checks and open, attackers swap targets; safe code opens once cleanly or uses `openat`/`O_NOFOLLOW` on file descriptors.",
      ar: "أي فجوة زمنية بين فحص المسار وفتحه تتيح تبديل المسار برابط رمزي؛ والحل فتح الواصف مرة واحدة واستخدام عمليات ترتكز على FD."
    }
  },
  {
    id: "V2-OS-SEC-006",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Protection vs Security",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Operating Systems terminology, how does internal Protection differ from broader system Security?",
      ar: "في مصطلحات نظم التشغيل، كيف تختلف الحماية الداخلية (Protection) عن أمن النظام الأشمل (Security)؟"
    },
    correct: {
      en: "Protection regulates internal resource access mechanisms; Security also defends against external attacks/spoofing",
      ar: "الحماية تضبط آليات وصول العمليات للموارد؛ بينما الأمن يواجه الهجوم الخارجي وانتحال الهوية"
    },
    distractors: [
      {
        en: "Protection relies strictly on external firewall routers while Security handles local memory page permissions",
        ar: "تعتمد الحماية حصرا على جدران الحماية الخارجية بينما يتولى الأمن أذونات صفحات الذاكرة المحلية"
      },
      {
        en: "Security only concerns physical motherboard locks whereas Protection refers strictly to RAID disk parity",
        ar: "يهتم الأمن بأقفال الصندوق المادية فقط بينما تشير الحماية حصرا لتكافؤ أقراص RAID"
      },
      {
        en: "Both concepts apply strictly to hardware CPU rings and exclude file access matrices completely",
        ar: "ينطبق كلا المفهومين حصرا على حلقات المعالج العتادية ويستثنيان مصفوفات الوصول للملفات تماما"
      }
    ],
    explanation: {
      en: "Authentication and intrusion defense verify WHO is asking (Security); Protection enforces what authenticated entities are allowed to touch.",
      ar: "الحماية هي السياسة الداخلية لتوزيع الصلاحيات بين الكيانات، بينما يضم الأمن المصادقة والتشفير وصد التهديدات الخارجية."
    }
  },
  {
    id: "V2-OS-SEC-007",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Covert Channels",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Even when two isolated processes are forbidden from sharing files, pipes, or sockets, how can a Covert Timing Channel leak secret bits?",
      ar: "حتى عندما يُمنع عمليتان معزولتان من مشاركة الملفات والأنابيب والمقابس، كيف يمكن لقناة توقيت خفية (Covert Channel) تسريب بتات سرية؟"
    },
    correct: {
      en: "Sender contends a shared CPU/L3 cache resource while Receiver measures latency shifts to read bits",
      ar: "يزاحم المرسل موردا مشتركا كالمعالج أو كاش L3 ويقيس المستقبل تغير الزمن لقراءة البتات"
    },
    distractors: [
      {
        en: "The sender invokes `fork()` forcing the OS to copy all private secrets into global BIOS variables",
        ar: "تستدعي العملية المرسلة `fork()` لإجبار النظام على نسخ كل الأسرار لمتغيرات BIOS العالمية"
      },
      {
        en: "Receiver reads sender virtual RAM pages directly by disabling MMU limit checks from Ring 3",
        ar: "تقرأ العملية المستقبلة صفحات ذاكرة المرسل مباشرة بتعطيل فحوصات MMU من الحلقة Ring 3"
      },
      {
        en: "Covert channels use encrypted NTFS alternate data streams embedded inside public user desktops",
        ar: "تستخدم القنوات الخفية تدفقات NTFS البديلة المشفرة المدمجة داخل أسطح مكتب المستخدمين العامة"
      }
    ],
    explanation: {
      en: "Shared physical timing effects (CPU load, cache evictions like Spectre/Flush+Reload, disk seek locks) transfer info across strict domain boundaries.",
      ar: "تستغل القنوات الخفية موارد عتادية مشتركة لم تقصد للتواصل (مثل الكاش أو ازدحام المعالج) لتمرير إشارات زمنية بين نطاقات معزولة."
    }
  },
  {
    id: "V2-OS-SEC-008",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Multiplexed Domains",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why must system call entry gates flush or restrict user-controlled pointers (`copy_from_user`) instead of trusting raw user addresses in Kernel Mode?",
      ar: "لماذا يجب أن تتحقق بوابات استدعاء النظام من مؤشرات المستخدم (`copy_from_user`) بدلا من الثقة بعناوين المستخدم الخام داخل وضع النواة؟"
    },
    correct: {
      en: "A hostile process could pass a kernel-RAM pointer to `read()`, tricking Ring 0 into leaking/corrupting it",
      ar: "قد يمرر برنامج خبيث عنوانا بذاكرة النواة فتسرب النواة أسرارها أو تفسدها عند القراءة أو الكتابة"
    },
    distractors: [
      {
        en: "User-space pointers use big-endian hexadecimal notation incompatible with little-endian kernel instructions",
        ar: "تستخدم مؤشرات المستخدم ترميزا سداسي عشري معكوسا غير متوافق مع تعليمات النواة"
      },
      {
        en: "Calling `copy_from_user` encrypts system payloads using RSA public keys before entering L1 cache",
        ar: "يشفر استدعاء `copy_from_user` بيانات النظام بمفاتيح RSA قبل دخولها كاش L1"
      },
      {
        en: "Raw pointers disable TLB hardware entries permanently until all DMA channels finish flushing",
        ar: "تعطل المؤشرات الخام مدخلات TLB العتادية دائما حتى تنتهي كل قنوات DMA من التفريغ"
      }
    ],
    explanation: {
      en: "Ring 0 sees both user and kernel memory, so checking that user buffers lie strictly inside user-space bounds prevents confused kernel overwrite attacks.",
      ar: "بما أن النواة تستطيع قراءة وكتابة كل الذاكرة، يجب التحقق دوما أن المؤشر المرسل من التطبيق يقع ضمن نطاق مساحة المستخدم."
    }
  },

  // sess-os-sec-acl-capabilities (8)
  {
    id: "V2-OS-SEC-009",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "ACL vs Capabilities",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In the Access Control Matrix model (rows = Domains, columns = Objects), how are Access Control Lists (ACLs) and Capability Lists derived?",
      ar: "في نموذج مصفوفة التحكم بالوصول (صفوف = النطاقات، أعمدة = الكائنات)، كيف تشتق قوائم ACL وقوائم Capabilities؟"
    },
    correct: {
      en: "ACLs attach user lists per resource (columns); Capabilities give unforgeable domain tokens (rows)",
      ar: "قوائم ACL مرفقة بكل ملف (الأعمدة)، بينما Capabilities رموز غير مزورة يحملها النطاق (الصفوف)"
    },
    distractors: [
      {
        en: "ACLs track CPU scheduling bursts while Capabilities manage page replacement algorithms in RAM",
        ar: "تتتبع قوائم ACL نوبات جدولة المعالج بينما تدير Capabilities خوارزميات استبدال الصفحات في RAM"
      },
      {
        en: "Capabilities attach permission metadata strictly inside disk filenames while ACLs run in user-space shells",
        ar: "ترفق Capabilities بيانات الأذونات داخل أسماء ملفات القرص بينما تعمل ACLs في أصداف المستخدم"
      },
      {
        en: "Both structures keep duplicated plaintext passwords across every open file descriptor on the OS",
        ar: "تحتفظ البنيتان بكلمات مرور نصية مكررة عبر كل واصف ملف مفتوح على نظام التشغيل"
      }
    ],
    explanation: {
      en: "Files carry ACLs (`chmod`/NTFS ACL) making 'who can access X' easy; processes hold Capabilities (like Unix file descriptors/tokens) making delegation natural.",
      ar: "ACL تقترن بالمورد (العمود) وتسهل المراجعة والمنع، بينما Capability تقترن بالعملية (الصف) مثل مقبض ملف مفتوح فتسهل التفويض الآمن."
    }
  },
  {
    id: "V2-OS-SEC-010",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "Confused Deputy Problem",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do Capability-based designs naturally prevent the 'Confused Deputy' vulnerability compared to ambient ACL checks?",
      ar: "لماذا تمنع الأنظمة المعتمدة على Capabilities ثغرة 'الوكيل المرتبك' (Confused Deputy) بطبيعتها مقارنة بفحوصات ACL التقليدية؟"
    },
    correct: {
      en: "Service runs strictly with the unforgeable handle passed by caller instead of broad ambient rights",
      ar: "تعمل الخدمة فقط بمقبض الصلاحية المحدد الممرر لها بدلا من استغلال صلاحياتها الواسعة"
    },
    distractors: [
      {
        en: "Capabilities recompile external binary inputs in an isolated Ring 3 JavaScript sandbox automatically",
        ar: "تعيد Capabilities ترجمة المدخلات الثنائية الخارجية تلقائيا داخل صندوق رمل JavaScript في Ring 3"
      },
      {
        en: "ACL files automatically delete billing logs whenever compilers invoke privileged system open calls",
        ar: "تحذف ملفات ACL سجلات الفواتير تلقائيا كلما استدعى المترجم دوال فتح نظام مميزة"
      },
      {
        en: "Capabilities allow ordinary user strings to grant root privileges across network mounts safely",
        ar: "تسمح Capabilities لسلاسل المستخدم العادية بمنح صلاحيات الجذر بأمان عبر توصيلات الشبكة"
      }
    ],
    explanation: {
      en: "If a privileged compiler writes a debug file named by the user (`/etc/bill`), ACL checks the compiler's own identity (privileged!). Passing an open FD/capability eliminates that confusion.",
      ar: "في مشكلة الوكيل المرتبك تخدع خدمة ذات صلاحية عالية بالكتابة في ملف حساس باسم يمرره المستخدم؛ تسليم مقبض مفتوح مسبقا (Capability) يحل المشكلة جذريا."
    }
  },
  {
    id: "V2-OS-SEC-011",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "ASLR & DEP/NX",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How do OS kernel defenses ASLR (Address Space Layout Randomization) and DEP/NX (No-Execute) protect against stack buffer-overflow exploits?",
      ar: "كيف تحمي تقنيتا نواة التشغيل ASLR و DEP/NX (عدم التنفيذ) ضد هجمات فيضان مخزن المكدس (Stack Buffer Overflow)؟"
    },
    correct: {
      en: "ASLR randomizes virtual stack/heap/lib bases per run; NX blocks executing data pages cleanly",
      ar: "ASLR تبعثر عناوين الذاكرة كل تشغيل؛ و NX تمنع تنفيذ التعليمات داخل صفحات البيانات"
    },
    distractors: [
      {
        en: "ASLR converts all recursive C functions into fixed arrays while NX encrypts CPU L1 registers",
        ar: "تحول ASLR كل دوال C العودية إلى مصفوفات ثابتة بينما تشفر NX مسجلات كاش L1"
      },
      {
        en: "NX expands stack limit boundaries dynamically to infinity whenever `strcpy` exceeds buffer length",
        ar: "توسع NX حدود المكدس ديناميكيا إلى ما لا نهاية كلما تجاوزت `strcpy` طول المخزن المؤقت"
      },
      {
        en: "ASLR moves every user program into Ring 0 privileged space so page faults never interrupt callers",
        ar: "تنقل ASLR كل برامج المستخدم إلى Ring 0 عالية الصلاحية كي لا تقاطعها أخطاء الصفحات أبدا"
      }
    ],
    explanation: {
      en: "NX hardware PTE bit stops executing bytes on stack/heap; ASLR makes guessing return/gadget addresses (ROP) fail or crash safely.",
      ar: "البت NX في جدول الصفحات يمنع تنفيذ البيانات كتعليمات، و ASLR تمنع المهاجم من معرفة العناوين الدقيقة مسبقا."
    }
  },
  {
    id: "V2-OS-SEC-012",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "Linux Containers Isolation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What pair of Linux kernel isolation mechanisms powers OS containers (Docker/OCI) so processes share one kernel while remaining isolated?",
      ar: "أي ثنائي من آليات عزل نواة Linux يشغل الحاويات (Docker/OCI) بحيث تتشارك العمليات النواة الواحدة مع بقائها معزولة؟"
    },
    correct: {
      en: "Namespaces (isolate PIDs, mounts, net, users) and cgroups (enforce CPU, RAM, I/O quotas)",
      ar: "Namespaces (عزل رؤية العمليات والشبكة والملفات) و cgroups (تحديد حصص المعالج والذاكرة)"
    },
    distractors: [
      {
        en: "Type-1 bare-metal VM hypervisors booting a full independent BIOS and kernel binary per container",
        ar: "محاكيات Type-1 العتادية التي تقلع BIOS ونواة مستقلة كاملة لكل حاوية"
      },
      {
        en: "FAT32 hidden directories coupled with disabling virtual memory paging inside user libraries",
        ar: "مجلدات FAT32 المخفية مع تعطيل تصفح الذاكرة الافتراضية داخل مكتبات المستخدم"
      },
      {
        en: "Mandatory swap partitions combined with FIFO disk elevator scheduling across containers",
        ar: "أقسام التبديل الإلزامية مقترنة بجدولة مصعد القرص FIFO عبر الحاويات"
      }
    ],
    explanation: {
      en: "Namespaces govern what you can SEE; cgroups govern how much hardware you can USE (plus seccomp-BPF filtering syscalls).",
      ar: "تعزل Namespaces ما تراه العملية (كأنها الجهاز كله)، وتضبط cgroups استهلاك الموارد، وتصفي seccomp استدعاءات النظام."
    }
  },
  {
    id: "V2-OS-SEC-013",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "seccomp Syscall Filtering",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do browser renderers and container runtimes apply `seccomp-BPF` syscall filters around untrusted workloads?",
      ar: "لماذا تطبق عارضات المتصفح والحاويات فلاتر `seccomp-BPF` حول المهام غير الموثوقة؟"
    },
    correct: {
      en: "Shrinks kernel attack surface by permitting only needed syscalls and blocking `mount`",
      ar: "يقلص سطح هجوم النواة بقصر المسموح على الاستدعاءات اللازمة ومنع `mount` و `ptrace`"
    },
    distractors: [
      {
        en: "Elevates client browser tabs temporarily to kernel Ring 0 letting WebAssembly bypass hardware MMU",
        ar: "يرفع تبويبات متصفح الويب مؤقتا إلى صلاحية Ring 0 كي تتجاوز WebAssembly وحدة إدارة الذاكرة"
      },
      {
        en: "To deduplicate dynamic libraries automatically across independent remote virtual servers",
        ar: "لإزالة تكرار المكتبات الديناميكية تلقائيا عبر خوادم افتراضية بعيدة مستقلة"
      },
      {
        en: "To convert TCP packets into UDP datagrams before entering local loopback network drivers",
        ar: "لتحويل حزم TCP إلى رزم UDP قبل دخولها تعريفات الشبكة المحلية"
      }
    ],
    explanation: {
      en: "Even if an attacker hijacks user-space memory inside a sandboxed renderer, `seccomp` cuts off kernel syscalls needed to escape.",
      ar: "حتى لو نجح المهاجم في السيطرة على التطبيق داخل الصندوق الرملي، يمنعه seccomp من استدعاء وظائف النواة للهروب."
    }
  },
  {
    id: "V2-OS-SEC-014",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "Unix rwx Bits on Directories",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "On a Unix directory (not a plain file), what permissions do the `r` (read) and `x` (execute/search) bits actually control?",
      ar: "على مجلد في Unix (وليس ملفا عاديا)، ما الصلاحيات التي يتحكم بها البتان `r` (قراءة) و `x` (تنفيذ/بحث) فعليا؟"
    },
    correct: {
      en: "`r` permits listing directory names; `x` (traverse) lets you `cd` through and resolve files inside",
      ar: "`r` يسرد أسماء الملفات بالمجلد؛ و `x` يسمح بالعبور عبره (`cd`) وفتح الملفات المعروف اسمها"
    },
    distractors: [
      {
        en: "`r` compiles scripts stored in the folder whereas `x` mounts the folder permanently into RAM swap",
        ar: "`r` يترجم النصوص المخزنة في المجلد بينما يربط `x` المجلد دائما في ذاكرة التبديل"
      },
      {
        en: "`x` enables deleting subfiles even without write bit `w`, whereas `r` grants root ownership",
        ar: "`x` يتيح حذف الملفات الفرعية حتى دون بت الكتابة `w` بينما يمنح `r` ملكية الجذر"
      },
      {
        en: "`r` and `x` carry no OS meaning on directories and only color directory entries in terminal shells",
        ar: "`r` و `x` لا يحملان أي معنى وظيفي في النواة للمجلدات بل لتلوين الأسماء في الطرفية فقط"
      }
    ],
    explanation: {
      en: "Directory `x` gives traversal (reaching `dir/file.txt` if you know the name); `r` lists directory entries (`ls`); `w` adds/renames/deletes directory entries.",
      ar: "بدون `x` لا يمكنك دخول المجلد أو فتح ملف بداخله حتى لو عرفت اسمه؛ وبدون `r` لا تستطيع استعراض القائمة بـ `ls`."
    }
  },
  {
    id: "V2-OS-SEC-015",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "Sticky Bit /tmp",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In shared Unix temporary directory `/tmp` (mode `1777` = `drwxrwxrwt`), what security problem does the Sticky Bit (`t`) solve?",
      ar: "في المجلد المؤقت المشترك `/tmp` ذي الإذن `1777` (`drwxrwxrwt`)، ما المشكلة الأمنية التي يعالجها بت التثبيت (Sticky Bit `t`)؟"
    },
    correct: {
      en: "Only the file owner, dir owner, or root may delete or rename entries inside `/tmp`",
      ar: "لا يُسمح بالحذف أو التسمية داخل `/tmp` إلا لمالك الملف أو المجلد أو الجذر رغم كتابة الجميع"
    },
    distractors: [
      {
        en: "It locks all temporary files permanently in kernel DRAM cache stopping automated reboot cleanup scripts",
        ar: "يقفل كل الملفات المؤقتة دائما في ذاكرة النواة مانعا أي نص برمجي من مسحها عند الإقلاع"
      },
      {
        en: "It forces every executable file dropped in `/tmp` to execute silently with Ring 0 root rights",
        ar: "يجبر كل ملف تنفيذي يوضع في `/tmp` على العمل بصمت بصلاحيات الجذر Ring 0"
      },
      {
        en: "It prevents creation of files smaller than 4 KB inside `/tmp` partitions",
        ar: "يمنع إنشاء ملفات أصغر من 4 KB داخل أقسام `/tmp` المشتركة"
      }
    ],
    explanation: {
      en: "Normally directory `w` lets any user unlink any entry inside it; the Sticky Bit overrides that so users can't erase each other's `/tmp` files.",
      ar: "الأصل أن صلاحية `w` على مجلد تسمح بحذف أي ملف فيه، فيأتي Sticky Bit ليحمي ملفات كل مستخدم من حذف الآخرين لها في المجلدات المشتركة."
    }
  },
  {
    id: "V2-OS-SEC-016",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "Access Control & Sandboxing",
    subtopic: "Revocation Tradeoff",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is instant permission revocation much easier in an ACL-based filesystem than in a pure distributed Capability-token system?",
      ar: "لماذا يعد سحب الصلاحية الفوري (Immediate Revocation) أسهل بكثير في نظام يعتمد على ACL مقارنة بنظام Capabilities موزع نقي؟"
    },
    correct: {
      en: "ACLs list rights centrally on the object (edit 1 list); capabilities can be copied across domains",
      ar: "ACL تحفظ الأذونات مركزيا عند المورد (تعديل موضع واحد) بخلاف رموز Capabilities المنسوخة"
    },
    distractors: [
      {
        en: "ACLs stay immutable inside BIOS firmware whereas Capability strings live on magnetic platters",
        ar: "تظل قوائم ACL ثابتة في ذاكرة BIOS بينما تعيش سلاسل Capabilities على الأقراص المغناطيسية"
      },
      {
        en: "Pure ACL files require manual physical disk swaps before rejecting unauthenticated read requests",
        ar: "تتطلب ملفات ACL تبديل الأقراص ماديا قبل رفض أي طلب قراءة غير مصرح"
      },
      {
        en: "Capability tokens expire every 10 microseconds synchronously via hardware timer traps",
        ar: "تنتهي صلاحية رموز Capabilities كل 10 ميكروثوان تزامنيا عبر مقاطعات المؤقت العتادي"
      }
    ],
    explanation: {
      en: "Revoking from an ACL means updating one list on the file; revoking distributed capabilities requires selective indirection tables, leases, or epochs.",
      ar: "في ACL المورد نفسه يفحص القائمة المركزية عند كل وصول، بينما في Capabilities الموزعة قد يضطر النظام لجداول وسيطة أو أزمنة انتهاء (Leases)."
    }
  }
];

export const OS_V2_BUNDLE = buildScopedQuestions(OS_SPECS);
