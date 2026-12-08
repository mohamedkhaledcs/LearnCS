import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const ARCH_SPECS: ScopedQuestionSpec[] = [
  // unit-computer-basics-foundations: sess-cb-hardware-model (6)
  {
    id: "V2-ARC-001",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "Von Neumann Architecture",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What defining principle characterizes the Stored-Program (Von Neumann) computer architecture?",
      ar: "ما المبدأ الأساسي الذي يميز معمارية الحاسوب ذات البرنامج المخزن (Von Neumann)؟"
    },
    correct: {
      en: "Both machine instructions and program data reside in the same shared addressable main memory",
      ar: "تخزين كل من تعليمات البرنامج وبياناته داخل نفس الذاكرة الرئيسية المشتركة القابلة للعنونة"
    },
    distractors: [
      {
        en: "Program opcodes remain permanently etched on read-only punch cards separate from RAM variables",
        ar: "تبقى تعليمات البرنامج محفورة دائما على بطاقات مثقوبة للقراءة فقط بعيدا عن متغيرات الذاكرة"
      },
      {
        en: "Every mathematical variable receives its own independent motherboard logic board chip",
        ar: "يحصل كل متغير رياضي على شريحة منطق مستقلة خاصة به على اللوحة الأم"
      },
      {
        en: "CPUs bypass memory altogether and compute directly inside external network switch routers",
        ar: "تتجاوز المعالجات الذاكرة كليا وتحسب مباشرة داخل موجهات الشبكة الخارجية"
      }
    ],
    explanation: {
      en: "Storing code alongside data in unified memory lets a single general-purpose processor run any loaded program flexibly.",
      ar: "حفظ الشيفرة والبيانات في ذاكرة واحدة يتيح للحاسوب تشغيل أي برنامج بمجرد تحميله في الذاكرة دون إعادة توصيل العتاد."
    }
  },
  {
    id: "V2-ARC-002",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "RAM vs Persistent Storage",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do computers use BOTH fast volatile RAM and slower non-volatile NVMe/SSD drives instead of using only one memory technology?",
      ar: "لماذا تجمع الحواسيب بين ذاكرة RAM السريعة المتطايرة وأقراص التخزين الأبطأ غير المتطايرة بدلا من الاكتفاء بنوع واحد؟"
    },
    correct: {
      en: "RAM offers ns byte access while powered; SSD/HDD keeps TBs persistently offline",
      ar: "RAM للوصول الفوري بالنانوثانية طوال التشغيل؛ والأقراص للحفظ الدائم عند انطفاء الجهاز"
    },
    distractors: [
      {
        en: "Solid-state drives forget saved OS directories on reboot whereas DRAM chips preserve partitions forever",
        ar: "تنسى أقراص SSD المجلدات عند إعادة التشغيل بينما تحتفظ شرائح DRAM بأقسام النظام للأبد"
      },
      {
        en: "CPUs execute arithmetic operations natively only inside mechanical rotating platters without system buses",
        ar: "ينفذ المعالج العمليات الحسابية أصالة داخل الأقراص الدوارة الميكانيكية فقط دون نواقل"
      },
      {
        en: "Volatile memory cannot store binary zeros whereas non-volatile flash stores solely lowercase ASCII text",
        ar: "لا تستطيع الذاكرة المتطايرة تخزين الأصفار الثنائية بينما يحفظ الفلاش النصوص الإنجليزية فقط"
      }
    ],
    explanation: {
      en: "Memory hierarchy trades cost, capacity, persistence, and latency: ultra-fast volatile RAM for live execution, persistent flash/disk for long-term storage.",
      ar: "يوازن الهرم الذاكري بين السرعة والسعة والثبات والتكلفة: الـ RAM لحيوية التنفيذ الفوري، والتخزين الدائم لحفظ الملفات."
    }
  },
  {
    id: "V2-ARC-003",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "ALU and Control Unit",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Inside the CPU, how do the Control Unit (CU) and Arithmetic Logic Unit (ALU) divide work?",
      ar: "داخل المعالج المركزي (CPU)، كيف تتقاسم وحدة التحكم (CU) ووحدة الحساب والمنطق (ALU) العمل؟"
    },
    correct: {
      en: "CU decodes instructions & drives signals; ALU executes arithmetic, bitwise logic, and comparisons",
      ar: "وحدة التحكم CU تفك التعليمات وتوجه الإشارات، و ALU تنفذ الحساب والمنطق والمقارنات"
    },
    distractors: [
      {
        en: "ALU parses JSON configuration manifests from SSDs while CU draws desktop graphics vectors",
        ar: "تحلل ALU ملفات JSON من الأقراص بينما ترسم CU متجهات رسوميات سطح المكتب"
      },
      {
        en: "CU stores permanent OS backups in flash while ALU compiles source files into machine opcodes",
        ar: "تخزن CU نسخ النظام الدائمة بينما تترجم ALU الملفات المصدرية إلى شيفرة آلة"
      },
      {
        en: "ALU manages TCP port sockets directly while CU spins optical fans across motherboard chips",
        ar: "تدير ALU منافذ TCP الشبكية بينما تشغل CU مراوح التبريد عبر شرائح اللوحة"
      }
    ],
    explanation: {
      en: "The Control Unit orchestrates fetch/decode/routing across registers; the ALU computes arithmetic and boolean outputs.",
      ar: "تقود وحدة التحكم التنسيق وتوجيه المسارات، وتتولى ALU تنفيذ الجمع والمنطق الثنائي ومقارنة الأعداد."
    }
  },
  {
    id: "V2-ARC-004",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "System Bus Lines",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What are the three functional components of the classic CPU-Memory System Bus?",
      ar: "ما المكونات الوظيفية الثلاثة لناقل النظام التقليدي (System Bus) بين المعالج والذاكرة؟"
    },
    correct: {
      en: "Address Bus (where), Data Bus (bytes), Control Bus (timing/read/write)",
      ar: "ناقل العناوين، وناقل البيانات، وناقل التحكم بالتوقيت والقراءة"
    },
    distractors: [
      {
        en: "DNS Bus, HTTP Framing Bus, and Kernel Heap Compaction Bus",
        ar: "ناقل DNS، وناقل تأطير HTTP، وناقل ضغط ذاكرة Heap في النواة"
      },
      {
        en: "Stack Frame Bus, SQL Join Bus, and Recursive Base-Case Terminator",
        ar: "ناقل إطارات المكدس، وناقل ربط SQL، وموقف الاستدعاء العودي الأساسي"
      },
      {
        en: "GPU Shader Wire, Keyboard Interrupt Pipe, and HTML Layout Grid",
        ar: "سلك مظللات الشاشة، وأنبوب مقاطعة لوحة المفاتيح، وشبكة تنسيق HTML"
      }
    ],
    explanation: {
      en: "To read/write memory, the CPU puts a target location on Address lines, read/write signals on Control lines, and exchanges bytes on Data lines.",
      ar: "لتبادل أي كلمة مع الذاكرة، يرسل المعالج رقم الخانة عبر ناقل العناوين واتجاه العملية عبر التحكم وتنتقل القيمة عبر البيانات."
    }
  },
  {
    id: "V2-ARC-005",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "Clock Cycle vs IPC",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why can a 3.5 GHz modern processor execute vastly more work per second than a 3.5 GHz processor from 2002?",
      ar: "لماذا ينجز معالج حديث بتردد 3.5 GHz عملا أكبر بكثير في الثانية من معالج بتردد 3.5 GHz من عام 2002؟"
    },
    correct: {
      en: "Higher IPC via superscalar pipelines, branch prediction, SIMD, wider caches, and multi-core chips",
      ar: "ارتفاع التعليمات بكل دورة (IPC) عبر التوازي الداخلي والتنبؤ والكاش الأكبر وتعدد الأنوية"
    },
    distractors: [
      {
        en: "Modern gigahertz clock units run sixty times faster than physical megahertz oscillations in 2002",
        ar: "وحدات الغيغاهرتز الحديثة تدور أسرع بستين مرة من تذبذبات الساعة الفيزيائية قديما"
      },
      {
        en: "Newer CPUs eliminate RAM buses completely by storing whole SSD drives inside aluminum sockets",
        ar: "المعالجات الأحدث تلغي نواقل RAM تماما بتخزين أقراص SSD كاملة داخل مقبس المعالج"
      },
      {
        en: "Every modern instruction skips binary decoding by executing raw English strings directly",
        ar: "كل تعليمة حديثة تتخطى فك الشيفرة الثنائي وتنفذ سلاسل إنجليزية خام مباشرة"
      }
    ],
    explanation: {
      en: "Performance = Cores * ClockRate * IPC. Clock frequency alone stalled around 3-5 GHz due to power/heat; microarchitecture IPC and multi-core scaled performance.",
      ar: "تساوي السرعة الحقيقية (عدد الأنوية × التردد × IPC)، لذا التفوق الحديث جاء من تعميق الكاش والتنفيذ المتوازي وتعدد الأنوية."
    }
  },
  {
    id: "V2-ARC-006",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "Von Neumann Bottleneck",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What does the 'Von Neumann Bottleneck' refer to in computer systems?",
      ar: "إلى ماذا يشير مصطلح 'عنق زجاجة فون نيومان' (Von Neumann Bottleneck) في أنظمة الحاسوب؟"
    },
    correct: {
      en: "Shared CPU-RAM bus bottleneck limiting speed between fast CPU and slower RAM",
      ar: "عنق الزجاجة في الناقل المشترك بين المعالج السريع والذاكرة الأبطأ لنقل البيانات"
    },
    distractors: [
      {
        en: "Lack of free USB controller slots when laptops evaluate multiple Python web scripts concurrently",
        ar: "نقص منافذ التوصيل الخارجية USB في الحواسيب المحمولة عند تشغيل نصوص Python المتزامنة"
      },
      {
        en: "Monitor refresh rates lagging behind mouse sensor clicks inside operating system shells",
        ar: "تأخر معدل تحديث الشاشة خلف نقرات الفأرة داخل واجهات نظام التشغيل"
      },
      {
        en: "Slow hard drive magnetic rotation limiting keyboard keystroke interrupts per second",
        ar: "بطء دوران القرص المغناطيسي الذي يقيد مقاطعات ضغطات لوحة المفاتيح بالثانية"
      }
    ],
    explanation: {
      en: "CPUs run in fractions of a nanosecond while DRAM takes ~50-100 ns; CPU caches (L1/L2/L3) mitigate this bottleneck.",
      ar: "فجوة السرعة الهائلة بين المعالج والذاكرة الرئيسية تسبب هذا الاختناق، ولذلك تستخدم المعالجات ذاكرة الكاش متعددة المستويات."
    }
  },

  // unit-computer-basics-foundations: sess-cb-os-interface (8)
  {
    id: "V2-ARC-007",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Program to Process",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When you double-click `app.exe` stored on your SSD, what transformation occurs?",
      ar: "عندما تنقر لتشغيل ملف برنامج `app.exe` المحفوظ على القرص، ما التحول الذي يحدث؟"
    },
    correct: {
      en: "OS maps virtual memory, loads code into RAM, creates a PCB, and schedules threads onto CPU",
      ar: "ينشئ النظام مساحة افتراضية، يحمل الشيفرة للـ RAM، ينشئ سجل PCB، ويجدولها على المعالج"
    },
    distractors: [
      {
        en: "The CPU opens a direct Wi-Fi tunnel to the SSD sectors and runs instructions inside flash cells",
        ar: "يفتح المعالج نفقا مباشرا لقطاعات القرص وينفذ التعليمات داخل خلايا الفلاش نفسها"
      },
      {
        en: "The static binary transforms permanently into C++ source files deleted automatically after shutdown",
        ar: "يتحول الملف التنفيذي دائما إلى ملفات شيفرة مصدرية تُحذف تلقائيا عند إيقاف الجهاز"
      },
      {
        en: "BIOS flashes the whole application inside motherboard ROM overwriting the bootloader permanently",
        ar: "ينسخ BIOS التطبيق كاملا داخل ذاكرة اللوحة الدائمة مستبدلا محمل الإقلاع"
      }
    ],
    explanation: {
      en: "A static executable file on disk is passive; the OS turns it into a live running Process in RAM with isolated state.",
      ar: "الملف على القرص برنامج ساكن؛ وبمجرد تحميله في الذاكرة ومنحه موارد وجدولة من النظام يصبح عملية (Process) حية."
    }
  },
  {
    id: "V2-ARC-008",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Hardware Kernel User Modes",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why won't the Operating System allow a normal calculator or game process in User Mode to write raw disk sectors directly?",
      ar: "لماذا يمنع نظام التشغيل تطبيقا عاديا في وضع المستخدم (User Mode) من الكتابة المباشرة على قطاعات القرص الخام؟"
    },
    correct: {
      en: "Bypassing kernel file permissions and locks could corrupt the entire OS and other users' private data",
      ar: "لأن تجاوز أذونات النواة قد يخرب نظام الملفات بالكامل أو يتلف بيانات المستخدمين والبرامج الأخرى"
    },
    distractors: [
      {
        en: "User-mode code cannot execute basic integer addition unless elevated into Ring 0 supervisor space",
        ar: "شيفرة المستخدم لا تستطيع جمع الأعداد الصحيحة إلا إذا رُفعت إلى صلاحية النواة Ring 0"
      },
      {
        en: "Raw sector writes are only physically readable in uppercase hexadecimal characters",
        ar: "الكتابات المباشرة للقطاعات لا تُقرأ ماديا إلا بأحرف ست عشرية كبيرة"
      },
      {
        en: "User apps run solely inside secondary battery chips without access to system buses",
        ar: "تطبيقات المستخدم تعمل حصرا في شرائح البطارية الثانوية دون اتصال بناقل النظام"
      }
    ],
    explanation: {
      en: "Hardware protection rings keep apps safely sandboxed; they request I/O through audited OS System Calls.",
      ar: "عزل وضع المستخدم يمنع البرامج الخاطئة أو الخبيثة من تدمير العتاد، فتمر جميع الطلبات عبر استدعاءات النظام الآمنة."
    }
  },
  {
    id: "V2-ARC-009",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Virtualization vs Process",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When your browser and IDE both believe they sit at virtual memory address `0x400000` simultaneously without colliding, what makes this work?",
      ar: "عندما يظن المتصفح ومحرر الأكواد معا أنهما في العنوان `0x400000` في نفس اللحظة دون تضارب، ما الآلية التي تحقق ذلك؟"
    },
    correct: {
      en: "Virtual Memory maps identical per-process virtual addresses to distinct RAM frames via the MMU",
      ar: "تترجم الذاكرة الافتراضية نفس العنوان المنطقي لإطارات RAM فيزيائية مستقلة عبر MMU"
    },
    distractors: [
      {
        en: "The OS compresses the browser down onto disk sectors whenever the IDE runs its syntax highlighter",
        ar: "يضغط النظام المتصفح نحو القرص كلما شغل محرر الأكواد ملون الصياغة"
      },
      {
        en: "Hardware RAM physically melts duplicate address transistors dynamically after boot completion",
        ar: "تذيب الذاكرة العشوائية الترانزستورات المكررة تلقائيا بعد اكتمال الإقلاع"
      },
      {
        en: "Compilers assign hardcoded randomized addresses per computer brand inside installer packages",
        ar: "تحدد المترجمات عناوين عشوائية ثابتة لكل شركة حاسوب داخل ملفات التثبيت"
      }
    ],
    explanation: {
      en: "Virtual memory gives each process its own private address space illusion, mapped independently into distinct physical frames.",
      ar: "تمنح الذاكرة الافتراضية كل عملية مساحة عناوين مستقلة تماما، فتمنع تداخل البرامج أو قراءة أحدها لذاكرة الآخر."
    }
  },
  {
    id: "V2-ARC-010",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "System Call Interface",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When a Python script executes `open('data.txt', 'r')`, how does it actually interact with the storage hardware?",
      ar: "عندما ينفذ نص Python الأمر `open('data.txt', 'r')`، كيف يتواصل فعليا مع قرص التخزين؟"
    },
    correct: {
      en: "Python calls libc's wrapper, triggering a kernel System Call to validate ACLs and allocate an FD",
      ar: "تستدعي Python مكتبة C التي تطلق استدعاء نظام للنواة للتحقق من الأذونات وفتح واصف ملف"
    },
    distractors: [
      {
        en: "Python directly controls magnetic disk actuator arms via electrical pulses from string loops",
        ar: "يتحكم Python مباشرة بأذرع القرص المغناطيسية عبر نبضات كهربائية من حلقات النصوص"
      },
      {
        en: "The interpreter sends a DNS query over localhost UDP port 53 to ask BIOS for directory bytes",
        ar: "يرسل المفسر استعلام DNS محليا على المنفذ 53 لسؤال BIOS عن بايتات المجلد"
      },
      {
        en: "Open files copy directly into CPU Program Counter registers bypassing DRAM buffers completely",
        ar: "تنسخ الملفات المفتوحة مباشرة داخل مسجل عداد البرنامج متجاوزة ذاكرة DRAM"
      }
    ],
    explanation: {
      en: "Standard libraries wrap OS System Calls (`openat`, `read`, `write`), acting as the safe controlled doorway between user programs and kernel drivers.",
      ar: "تعمل مكتبات اللغات كواجهة تستدعي System Calls التي تمرر الطلب بأمان إلى تعريفات النواة."
    }
  },
  {
    id: "V2-ARC-011",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Multitasking Illusion",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does a single-core CPU appear to run a music player, a browser, and a compiler all at the exact same instant?",
      ar: "كيف يبدو المعالج أحادي النواة وكأنه يشغل مشغل الموسيقى والمتصفح والمترجم معا في اللحظة نفسها؟"
    },
    correct: {
      en: "Preemptive time-sharing switches processes every few milliseconds far faster than humans perceive",
      ar: "تبديل التشارك الزمني بين العمليات كل بضعة ميلي ثوان بسرعة تفوق قدرة العين البشرية"
    },
    distractors: [
      {
        en: "A single-core CPU physically duplicates silicon transistors dynamically when new windows open",
        ar: "يضاعف المعالج أحادي النواة الترانزستورات السيليكونية تلقائيا عند فتح نوافذ جديدة"
      },
      {
        en: "User programs voluntarily run one instruction at a time sequentially until shutdown completes",
        ar: "تشغل البرامج تعليمة واحدة بالتسلسل حتى إطفاء الجهاز تماما"
      },
      {
        en: "The motherboard's GPU steals audio MP3 decoding permanently into VGA display cables",
        ar: "يسحب كرت الشاشة فك تشفير الصوت دائما داخل كوابل العرض المرئي"
      }
    ],
    explanation: {
      en: "Rapid hardware timer interrupts let the OS scheduler interleave ready tasks tens/hundreds of times per second (concurrency illusion).",
      ar: "مقاطعات المؤقت السريعة تمنح كل برنامج شرائح زمنية متعاقبة، مما يخلق تجربة تعدد المهام السلسة."
    }
  },
  {
    id: "V2-ARC-012",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Shell vs Kernel",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which architectural statement accurately describes the relationship between Bash/PowerShell (or Finder/Explorer) and the OS Kernel?",
      ar: "أي عبارة تصف بدقة العلاقة المعمارية بين الصدفة (Bash/PowerShell أو مستكشف الملفات) وبين نواة نظام التشغيل؟"
    },
    correct: {
      en: "The shell/GUI is a normal User-Mode app forwarding commands as kernel System Calls",
      ar: "الصدفة والواجهة تطبيق عادي بوضع المستخدم يترجم أوامرنا إلى نداءات نظام للنواة"
    },
    distractors: [
      {
        en: "Interactive Bash shells execute permanently in Kernel Ring 0 with unrestricted raw RAM access across slots",
        ar: "تعمل صدفة Bash دائما في وضع النواة Ring 0 مع صلاحية وصول مطلقة لكل دبابيس الذاكرة العشوائية"
      },
      {
        en: "The kernel crashes immediately whenever any graphical file browser window closes",
        ar: "تنهار النواة فورا كلما أغلق المستخدم نافذة مستعرض الملفات الرسومي"
      },
      {
        en: "Shells replace device drivers directly when USB drives mount NTFS partitions",
        ar: "تحل الصدفات محل تعريفات الأجهزة مباشرة عند توصيل أقراص USB"
      }
    ],
    explanation: {
      en: "Because shells/GUIs sit cleanly in User Mode, users can swap shells (zsh, fish, explorer) safely without changing the OS kernel.",
      ar: "كون الواجهة الصدفية أو الرسومية تطبيقا في مساحة المستخدم يجعلها قابلة للاستبدال دون المساس باستقرار النواة."
    }
  },
  {
    id: "V2-ARC-013",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Memory Segments Preview",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When the OS loads an active process in memory, what are the four primary logical segments typically laid out in its address space?",
      ar: "عندما يحمل نظام التشغيل عملية نشطة في الذاكرة، ما المقاطع المنطقية الأربعة الأساسية المرتبة في مساحة عناوينها؟"
    },
    correct: {
      en: "Text (Code), Data/BSS (Globals), Heap (dynamic), and Stack (call frames)",
      ar: "الشيفرة Text، البيانات Data، الـ Heap الديناميكي، والمكدس Stack"
    },
    distractors: [
      {
        en: "Incoming HTTP Headers, Network TCP Sockets, Database B-Tree Indexes, and CSS Browser Viewports",
        ar: "ترويسات بروتوكول HTTP ومقابس TCP وفهارس قواعد البيانات SQL وعروض شاشات CSS"
      },
      {
        en: "ROM Sector, BIOS Post Table, Interrupt Vector Array, and FAT32 Journal",
        ar: "قطاع ROM، وجدول إقلاع BIOS، ومصفوفة المقاطعات، وسجل FAT32"
      },
      {
        en: "L1 Tag Cache, Bus Arbiter Pinout, ALU Carry Latch, and GPU Framebuffer",
        ar: "كاش L1، ومخارج محكم الناقل، ومسجل حمل ALU، ومخزن الشاشة"
      }
    ],
    explanation: {
      en: "Standard process memory places immutable instructions in Text, globals in Data/BSS, and leaves space for Heap & Stack to grow toward each other.",
      ar: "تقسم النواة ذاكرة العملية لحماية الشيفرة من الكتابة وتنظيم المتغيرات العامة والتخصيص الديناميكي واستدعاءات الدوال."
    }
  },
  {
    id: "V2-ARC-014",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "OS Hardware Interface",
    subtopic: "Hardware Interrupts vs Apps",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "You press a key while inside an infinite `while(true)` loop. Why can `Ctrl+C` or window closing still interrupt your program?",
      ar: "ضغطت مفتاحا أثناء علقان البرنامج في حلقة لا نهائية `while(true)`. لماذا يظل النظام قادرا على استلام `Ctrl+C` وإيقافه؟"
    },
    correct: {
      en: "Hardware timer/keyboard IRQs trap back into the kernel, preempting loops with signals",
      ar: "مقاطعات العتاد (المؤقت ولوحة المفاتيح) تعيد التحكم للنواة فتكسر الحلقة وترسل إشارة SIGINT"
    },
    distractors: [
      {
        en: "Every infinite C++ loop auto-compiles hidden background network listeners polling stdin lines async",
        ar: "يولد المترجم تلقائيا مستمعات شبكة مخفية تفحص سطر الأوامر داخل الحلقات اللانهائية دون توقف"
      },
      {
        en: "Keyboards unplug RAM power pins temporarily forcing programs to yield stack space cleanly",
        ar: "تفصل لوحة المفاتيح طاقة RAM مؤقتا لإجبار البرنامج على إخلاء المكدس"
      },
      {
        en: "Compilers limit infinite `while` blocks automatically to 10,000 iterations before returning zero",
        ar: "تقيد المترجمات كل حلقات `while` اللانهائية بـ 10,000 تكرار قبل الخروج التلقائي"
      }
    ],
    explanation: {
      en: "Hardware interrupts decouple OS control from cooperative user apps, ensuring one buggy loop never locks the computer forever.",
      ar: "المقاطعات العتادية تكسر احتكار البرنامج العالق للمعالج، وتمنح النواة سلطة السيطرة وإرسال إشارة الإيقاف."
    }
  },

  // unit-cpu-architecture-cache: 14 questions across 3 sessions
  {
    id: "V2-ARC-015",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "Fetch-Decode-Execute Cycle",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "During the Fetch-Decode-Execute cycle, what two special registers hold the address of the NEXT instruction vs the CURRENT decoded opcode bytes?",
      ar: "خلال دورة الجلب وفك التشفير والتنفيذ، ما المسجلان الخاصان اللذان يحملان عنوان التعليمة التالية مقابل بايتات التعليمة الحالية؟"
    },
    correct: {
      en: "PC/RIP holds next instruction address; IR holds fetched opcode currently being decoded",
      ar: "عداد البرنامج PC/RIP يحمل عنوان التعليمة التالية؛ و IR يحمل التعليمة المجلوبة حاليا"
    },
    distractors: [
      {
        en: "Stack Pointer (SP) holds machine opcodes while ALU Carry Flag stores virtual page directory tables",
        ar: "مؤشر المكدس يحمل شيفرات الآلة بينما يحفظ علم الحمل جداول الصفحات الافتراضية"
      },
      {
        en: "TLB Cache Register executes jumps while File Descriptor 0 points to BIOS flash memory sectors",
        ar: "سجل TLB ينفذ القفزات بينما يشير واصف الملف 0 لقطاعات ذاكرة BIOS"
      },
      {
        en: "Base Relocation Register counts finished instructions while Accumulator clears hardware IRQ pins",
        ar: "سجل الإزاحة يعد التعليمات المنجزة بينما يصفر المركم دبابيس المقاطعة"
      }
    ],
    explanation: {
      en: "PC tells the CPU where in RAM to fetch next (incremented each cycle unless branched); IR feeds control-unit decode circuitry.",
      ar: "يشير عداد البرنامج PC لموضع التعليمة القادمة ويزداد تلقائيا (أو يقفز في الشروط)، ويستقبل مسجل التعليمات IR الشيفرة لفكها."
    }
  },
  {
    id: "V2-ARC-016",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "MAR & MDR",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When the CPU reads a variable from RAM, what roles do the Memory Address Register (MAR) and Memory Data Register (MDR) play?",
      ar: "عندما يقرأ المعالج متغيرا من RAM، ما دور كل من سجل عنوان الذاكرة (MAR) وسجل بيانات الذاكرة (MDR)؟"
    },
    correct: {
      en: "CPU places target address in MAR on Address Bus; RAM sends requested word into MDR via Data Bus",
      ar: "يضع المعالج العنوان في MAR على ناقل العناوين، وترد RAM الكلمة إلى MDR عبر ناقل البيانات"
    },
    distractors: [
      {
        en: "MDR parses C++ pointers syntactically while MAR translates domain names via DNS resolvers",
        ar: "يحلل MDR مؤشرات C++ نحويا بينما يترجم MAR أسماء النطاقات عبر محللات DNS"
      },
      {
        en: "MAR holds arithmetic overflow flags while MDR sends interrupt priorities to SSD drives",
        ar: "يحتفظ MAR بأعلام فيضان الحساب بينما يرسل MDR أولويات المقاطعة للأقراص"
      },
      {
        en: "Both registers reside physically inside SATA cables buffering whole directory blocks before boot",
        ar: "يقيم السجلان ماديا داخل كابلات SATA لتخزين كتل المجلدات قبل الإقلاع"
      }
    ],
    explanation: {
      en: "MAR & MDR buffer the boundary between internal CPU clock domains and the external memory bus interface.",
      ar: "يعمل MAR و MDR كواجهة عتادية دقيقة لتسليم العنوان واستلام البيانات من ناقل الذاكرة."
    }
  },
  {
    id: "V2-ARC-017",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "ISA RISC vs CISC",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a RISC Instruction Set Architecture (like ARM / RISC-V) differ philosophically from classic CISC (like x86)?",
      ar: "كيف تختلف فلسفة معمارية التعليمات المختصرة RISC (مثل ARM / RISC-V) عن معمارية CISC التقليدية (مثل x86)؟"
    },
    correct: {
      en: "Fixed-width Load/Store instructions simplify fast pipelines and save power",
      ar: "تعليمات RISC موحدة الطول ونموذج Load/Store تسهل خط الأنابيب السريع وتوفر الطاقة"
    },
    distractors: [
      {
        en: "RISC eliminates CPU registers completely and computes integer arithmetic operands directly over SSD reads",
        ar: "تستغني RISC عن المسجلات العتادية تماما وتنفذ الحسابات مباشرة عبر قراءات وحدات التخزين SSD"
      },
      {
        en: "CISC enforces fixed 32-bit uniform opcodes everywhere whereas RISC uses variable 1-to-15 byte opcodes",
        ar: "تفرض CISC تعليمات بطول ثابت 32 بت دائما بينما تستخدم RISC أطوالا متغيرة بين 1 و 15 بايت"
      },
      {
        en: "RISC forbids compilers from optimizing code loops and prohibits conditional jump branching",
        ar: "تمنع RISC المترجمات من تحسين الحلقات وتحظر القفز الشرطي في الشيفرة"
      }
    ],
    explanation: {
      en: "Fixed-width RISC instructions simplify decode and pipeline scheduling; modern x86 internally cracks variable CISC opcodes into RISC-like micro-ops!",
      ar: "ثبات طول التعليمات وتقييد الذاكرة في Load/Store يبسط فك التشفير والأنابيب؛ واللافت أن معالجات x86 الحديثة تحول تعليماتها داخليا إلى تعليمات دقيقة شبيهة بـ RISC!"
    }
  },
  {
    id: "V2-ARC-018",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "Endianness",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a Little-Endian system (x86/ARM64), how are the 4 bytes of 32-bit hex integer `0x12345678` laid out across ascending memory addresses `[A, A+1, A+2, A+3]`?",
      ar: "في نظام Little-Endian (مثل x86/ARM64)، كيف تتوزع بايتات العدد الست عشري ذي 32 بت `0x12345678` عبر العناوين التصاعدية `[A, A+1, A+2, A+3]`؟"
    },
    correct: {
      en: "`[0x78, 0x56, 0x34, 0x12]` (Least Significant Byte stored at the lowest memory address)",
      ar: "`[0x78, 0x56, 0x34, 0x12]` (البايت الأقل أهمية يخزن عند العنوان الأصغر أولا)"
    },
    distractors: [
      {
        en: "`[0x12, 0x34, 0x56, 0x78]` (Most Significant Byte placed first everywhere across DRAM)",
        ar: "`[0x12, 0x34, 0x56, 0x78]` (البايت الأعلى أهمية يوضع أولا في كل الأنظمة)"
      },
      {
        en: "`[0x87, 0x65, 0x43, 0x21]` (Reversing every nibble order inside individual 8-bit bytes)",
        ar: "`[0x87, 0x65, 0x43, 0x21]` (عكس ترتيب أنصاف البايتات داخل كل بايت فردي)"
      },
      {
        en: "`[0x34, 0x12, 0x78, 0x56]` (Splitting high halfword first without reversing bytes inside)",
        ar: "`[0x34, 0x12, 0x78, 0x56]` (تبديل النصفين العلويين فقط دون عكس البايتات الداخلية)"
      }
    ],
    explanation: {
      en: "Little-Endian places LSB (`0x78`) at lowest address `A`; Big-Endian (Network Byte Order) puts MSB (`0x12`) first.",
      ar: "في Little-Endian يوضع البايت الأصغر قيمة (`0x78`) في العنوان الأدنى، بعكس Big-Endian المستخدم في الشبكات (`htons`/`htonl`)."
    }
  },
  {
    id: "V2-ARC-019",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "CPU Flags & Status Register",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When an assembly comparison `CMP R1, R2` evaluates `R1 - R2`, how does the immediately following conditional branch `JE` / `JZ` know whether they matched?",
      ar: "عند تنفيذ مقارنة تجميع `CMP R1, R2` بطرح `R1 - R2`، كيف تعرف تعليمة القفز التالية `JE` / `JZ` أنهما متساويان؟"
    },
    correct: {
      en: "ALU updates the Flags Register Zero Flag (`ZF = 1`), inspected next by conditional jump instructions",
      ar: "يضبط ALU علم الصفر (`ZF=1`) في سجل الحالة لتفحصه تعليمات القفز الشرطي التالية"
    },
    distractors: [
      {
        en: "`CMP` pushes boolean true/false ASCII strings onto external RAM swap partitions sequentially",
        ar: "تدفع `CMP` نصوص صح/خطأ ASCII نحو أقسام تبديل الذاكرة الفيزيائية تباعا"
      },
      {
        en: "Conditional branches jump blindly and catch kernel arithmetic faults backward after misses",
        ar: "تقفز التعليمات الشرطية عشوائيا وتستدرك أخطاء النواة الحسابية بعد فشل الشرط"
      },
      {
        en: "`JE` re-runs the entire arithmetic subtraction inside L3 data cache tags automatically",
        ar: "تعيد `JE` تنفيذ عملية الطرح بأكملها داخل وسوم كاش L3 تلقائيا"
      }
    ],
    explanation: {
      en: "ALU operations latch condition bits (Zero Z, Negative/Sign N, Carry C, Overflow V) in the Processor Status Word for branching.",
      ar: "ترفع ALU أعلام الحالة (الصفر، الإشارة، الحمل، الفيضان) لتبني عليها تعليمات التفرع قراراتها فورا."
    }
  },

  // sess-arch-memory-cache (4)
  {
    id: "V2-ARC-020",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Operating Systems",
    topic: "Memory & Cache Hierarchy",
    subtopic: "Spatial vs Temporal Locality",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does sequentially summing a contiguous `int arr[1000000]` run orders of magnitude faster than traversing a linked list of 1M scattered heap nodes?",
      ar: "لماذا يكون جمع عناصر مصفوفة متصلة `int arr[1000000]` أسرع بمرات كثيرة من تتبع قائمة مترابطة من مليون عقدة متبعثرة في الـ Heap؟"
    },
    correct: {
      en: "Spatial Locality: fetching one 64B cache line preloads neighbors hitting fast L1/L2 + prefetcher",
      ar: "المحلية المكانية: جلب سطر كاش 64 بايت يجلب الجيران تلقائيا فيضرب كاش L1 بسرعة فائقة"
    },
    distractors: [
      {
        en: "Arrays use O(1) comparison operators whereas linked list integers trigger slow system call traps",
        ar: "تستخدم المصفوفات مقارنات O(1) بينما تطلق أعداد القوائم المترابطة مقاطعات نظام بطيئة"
      },
      {
        en: "C compilers delete loop counters inside array traversals leaving zero CPU clock instructions",
        ar: "يحذف المترجم عدادات الحلقات داخل المصفوفات تاركا صفر تعليمات معالج"
      },
      {
        en: "Linked list pointers prevent virtual memory MMUs from storing nodes in DRAM modules cleanly",
        ar: "تمنع مؤشرات القوائم المترابطة وحدة MMU من حفظ العقد في الذاكرة العشوائية بنجاح"
      }
    ],
    explanation: {
      en: "Contiguous stride-1 loops hit 15/16 elements per 64B cache line! Pointer chasing causes cache misses (~100 ns RAM stall) on nearly every node.",
      ar: "المصفوفة تستفيد من كل 64 بايتا تُجلب دفعة واحدة وتسهل عمل الجلب المسبق؛ أما تتبع المؤشرات المبعثرة فيسبب إخفاق كاش متكررا."
    }
  },
  {
    id: "V2-ARC-021",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Operating Systems",
    topic: "Memory & Cache Hierarchy",
    subtopic: "Row-Major 2D Iteration",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In C/C++/Python row-major 2D matrices `M[row][col]` of size 4096x4096, why is `for row { for col { sum += M[row][col] }}` far faster than looping columns outer / rows inner?",
      ar: "في مصفوفة ثنائية 4096x4096 مرتبة صفيا `M[row][col]`، لماذا تكون الحلقة الخارجية على الصفوف والداخلية على الأعمدة أسرع بكثير من العكس؟"
    },
    correct: {
      en: "Inner `col++` reads one cache line; `row++` leaps 4096 ints causing cache misses",
      ar: "`col++` يقرأ متجاورا بسطر كاش واحد؛ `row++` يقفز آلاف البايتات مسببا إخفاقا"
    },
    distractors: [
      {
        en: "Column-first `row++` array traversal implicitly promotes integers into slower dynamic heap strings",
        ar: "الحلقات العمودية تحول الأعداد الصحيحة ضمنيا داخل المعالج إلى سلاسل نصية ديناميكية بطيئة التنفيذ"
      },
      {
        en: "CPU Branch Predictors cannot inspect outer index registers unless nested inside row order",
        ar: "لا تستطيع متنبئات التفرع فحص مسجلات الفهارس الخارجية ما لم ترتب بالصفوف"
      },
      {
        en: "OS kernel page replacement immediately evicts odd columns whenever row indices change rapidly",
        ar: "تطرد خوارزمية استبدال الصفحات الأعمدة الفردية فورا عند تغير فهرس الصف"
      }
    ],
    explanation: {
      en: "Cache-friendly row-major traversal yields sequential cache hits vs jumping 16 KB (entire cache sets) per inner step!",
      ar: "احترام الترتيب الصفي في الذاكرة يحقق أقصى استفادة من أسطر الكاش، بينما القفز العمودي يحطم المحلية المكانية."
    }
  },
  {
    id: "V2-ARC-022",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Operating Systems",
    topic: "Memory & Cache Hierarchy",
    subtopic: "Write-Through vs Write-Back",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a Write-Back CPU cache handle a store/write hit differently from a Write-Through cache?",
      ar: "كيف يتعامل كاش من نوع Write-Back عند الكتابة الناجحة (Write Hit) بشكل مختلف عن Write-Through؟"
    },
    correct: {
      en: "Write-Back updates cache (`dirty = 1`) and writes to RAM only on eviction, slashing bus writes",
      ar: "تعدل Write-Back الكاش (`dirty=1`) وتكتب للـ RAM عند الطرد فقط، مقلصة ضغط الناقل"
    },
    distractors: [
      {
        en: "Write-Back forces every individual byte store straight through to slow SSD flash blocks synchronously",
        ar: "يجبر Write-Back كل عملية كتابة بايت على الوصول إلى شرائح التخزين SSD تزامنيا"
      },
      {
        en: "Write-Through skips storing modified lines in L1 cache and deletes stale cache blocks unconditionally",
        ar: "يتجاوز Write-Through تخزين السطور المعدلة في كاش L1 ويمسح الكتل القديمة تلقائيا"
      },
      {
        en: "Write-Back disables multi-core MESI coherency protocols so sibling cores never see updated totals",
        ar: "يعطل Write-Back بروتوكولات تماسك الكاش بين الأنوية فلا ترى بقية الأنوية القيم المحدثة"
      }
    ],
    explanation: {
      en: "Repeated loop counter writes stay absorbed in L1 write-back cache rather than saturating RAM bandwidth.",
      ar: "يمتص Write-Back آلاف الكتابات المتكررة على نفس المتغير داخل L1 دون إغراق الذاكرة الرئيسية."
    }
  },
  {
    id: "V2-ARC-023",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Operating Systems",
    topic: "Memory & Cache Hierarchy",
    subtopic: "3Cs of Cache Misses",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "According to the classic '3 Cs' model of Cache Misses, what triggers a Conflict Miss (as opposed to Compulsory or Capacity)?",
      ar: "وفق نموذج الأسباب الثلاثة لإخفاق الكاش (3 Cs)، ما سبب إخفاق التضارب (Conflict Miss) مقارنة بـ Compulsory و Capacity؟"
    },
    correct: {
      en: "Active lines collide in one small cache set evicting each other despite free room in other sets!",
      ar: "تصادم عناوين نشطة بنفس المجموعة المحدودة بالكاش وطرد بعضها رغم توفر فراغ بمجموعات أخرى"
    },
    distractors: [
      {
        en: "First-ever cold read of a cache block that has never been loaded into CPU SRAM since power-on",
        ar: "أول قراءة باردة لكتلة ذاكرة لم يتم تحميلها مطلقا إلى الكاش منذ التشغيل"
      },
      {
        en: "Working dataset strictly exceeding the total byte size of the entire L1+L2+L3 hardware SRAM",
        ar: "تجاوز حجم بيانات العمل النشطة إجمالي السعة الفيزيائية الكاملة لجميع مستويات الكاش"
      },
      {
        en: "Two virtual machines running conflicting SQL transaction locks simultaneously in DRAM",
        ar: "تشغيل آلتين افتراضيتين لأقفال معاملات SQL متضاربة بالتزامن في الذاكرة العشوائية"
      }
    ],
    explanation: {
      en: "Compulsory = first touch; Capacity = cache too small; Conflict = insufficient associativity (direct-mapped or low-way set collisions). Higher set-associativity fixes Conflict misses.",
      ar: "الإلزامي يحدث عند أول وصول، والسعوي عند صغر الكاش عن حجم البيانات، أما التضارب فيحدث لتصادم الفهارس وتقلله زيادة الترابطية (Set-Associativity)."
    }
  },

  // sess-arch-pipelining-hazards (5)
  {
    id: "V2-ARC-024",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Pipeline Throughput Intuition",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What is the primary speedup mechanism of a classic 5-stage Instruction Pipeline (`IF -> ID -> EX -> MEM -> WB`)?",
      ar: "ما الآلية الأساسية لتسريع الأداء في خط أنابيب التعليمات ذي المراحل الخمس (`IF -> ID -> EX -> MEM -> WB`)؟"
    },
    correct: {
      en: "Overlaps stages across 5 sequential instructions simultaneously, lifting completion throughput ~1/cycle",
      ar: "تداخل المراحل المختلفة لـ 5 تعليمات معا لرفع الإنتاجية إلى إتمام تعليمة كل دورة تقريبا"
    },
    distractors: [
      {
        en: "Reducing the individual execution time (latency) of one single instruction five times below one stage",
        ar: "تقليص الزمن الفردي لتنفيذ تعليمة واحدة معزولة خمس مرات أقل من مرحلة واحدة"
      },
      {
        en: "Skipping Instruction Decode and Memory Access completely on conditional loop iterations",
        ar: "تخطي مرحلتي فك التشفير والوصول للذاكرة تماما في تكرارات الحلقات الشرطية"
      },
      {
        en: "Merging all user processes into one thread so context switches never enter stage pipelines",
        ar: "دمج كل عمليات المستخدم في خيط واحد كي لا تدخل تبديلات السياق خط الأنابيب"
      }
    ],
    explanation: {
      en: "Just like a laundry pipeline (wash, dry, fold): single load latency stays 5 cycles (or slightly higher due to latch delay), but throughput climbs ~5x!",
      ar: "الأنابيب لا تسرّع التعليمة الواحدة منفردة بل تزيد الإنتاجية (Throughput) عبر تشغيل 5 تعليمات بمراحل مختلفة في اللحظة نفسها."
    }
  },
  {
    id: "V2-ARC-025",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Data Hazard & Forwarding",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "asm",
    codeSnippet: "ADD R1, R2, R3   # writes R1 in stage WB (cycle 5)\nSUB R4, R1, R5   # needs R1 in stage EX (cycle 4)",
    question: {
      en: "What type of pipeline hazard occurs between `ADD` and `SUB`, and how do modern CPUs avoid stalling multiple cycles?",
      ar: "ما نوع الخطر (Pipeline Hazard) الواقع بين `ADD` و `SUB`، وكيف تتجنب المعالجات الحديثة التوقف لدورات متعددة بسببه؟"
    },
    correct: {
      en: "RAW Data Hazard; resolved mostly via direct ALU Forwarding/Bypassing paths",
      ar: "خطر بيانات RAW؛ ويُحل أساسا بمسارات التمرير المباشر (Forwarding) من مخرج ALU"
    },
    distractors: [
      {
        en: "Control Branch Hazard resolved by forcing compilers to rewrite subtraction loops as bitwise adds",
        ar: "خطر تحكم؛ ويُحل بإجبار المترجم على تحويل عمليات الطرح إلى إضافات بتية متكررة عوديا"
      },
      {
        en: "Structural Hazard; solved by rebooting TLB descriptor registers every third instruction",
        ar: "خطر هيكلي؛ ويُحل بإعادة تشغيل مسجلات TLB كل ثلاث تعليمات"
      },
      {
        en: "Belady Anomaly; solved by clearing branch prediction tables between consecutive instructions",
        ar: "شذوذ بيلادي؛ ويُحل بتصفير جداول التنبؤ بالتفرع بين التعليمات المتعاقبة"
      }
    ],
    explanation: {
      en: "Forwarding routes `ADD`'s EX result immediately back into `SUB`'s EX input without waiting for WB!",
      ar: "يربط مسار التمرير (Forwarding) ناتج مرحلة التنفيذ EX مباشرة بمدخل التعليمة التالية دون انتظار الكتابة النهائية WB."
    }
  },
  {
    id: "V2-ARC-026",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Branch Prediction",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What problem do Dynamic Branch Predictors solve in deeply pipelined processors (14-20+ stages)?",
      ar: "ما المشكلة التي تحلها وحدات التنبؤ بالتفرع (Branch Predictors) في المعالجات ذات خطوط الأنابيب العميقة (14 إلى 20+ مرحلة)؟"
    },
    correct: {
      en: "Avoids Control Hazard stalls by speculatively fetching instructions along predicted branch outcomes",
      ar: "منع توقف خط الأنابيب بالجلب التخميني للتعليمات قبل معرفة نتيجة شرط القفز/الحلقة"
    },
    distractors: [
      {
        en: "Preventing hard drive mechanical disk arm seeks whenever network routers drop UDP frames",
        ar: "منع حركة ذراع القرص الصلب الميكانيكية كلما أسقطت الموجهات رزم UDP"
      },
      {
        en: "Guaranteeing heap allocations never leak RAM even without calling `free()` in C programs",
        ar: "ضمان عدم تسرب ذاكرة الـ Heap أبدا حتى دون استدعاء `free()` في برامج C"
      },
      {
        en: "Translating virtual 64-bit addresses into physical frames without requiring an MMU TLB cache",
        ar: "ترجمة العناوين الافتراضية ذات 64 بت إلى إطارات فيزيائية دون الحاجة لكاش TLB"
      }
    ],
    explanation: {
      en: "Without prediction, stalling 15 stages on every conditional branch ruins throughput; modern >95% accurate predictors keep deep pipes full.",
      ar: "التوقف بانتظار معرفة اتجاه كل `if` سيهدر 15 دورة؛ فيخمن المعالج الاتجاه (>95% دقة) ولا يفرغ الأنبوب إلا عند الخطأ."
    }
  },
  {
    id: "V2-ARC-027",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Branch Misprediction Sorted vs Unsorted",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Famous benchmark effect: looping `if (arr[i] >= 128) sum += arr[i]` runs ~3-5x faster on a SORTED random array than an UNSORTED one. Why?",
      ar: "ظاهرة مشهورة: حلقة `if (arr[i] >= 128) sum += arr[i]` أسرع 3-5 مرات على مصفوفة عشوائية مرتبة منها على غير مرتبة. ما السبب العتادي؟"
    },
    correct: {
      en: "Sorted values turn branch outcomes into clean predictable runs (~99.9% hits), avoiding ~50% flushes",
      ar: "الفرز يصنع سلاسل منتظمة لنتائج الشرط فيصيب المتنبئ ~99.9% متجنبا تفريغ خط الأنابيب"
    },
    distractors: [
      {
        en: "Sorting reduces RAM array size by half so the data fits cleanly inside disk L1 sectors",
        ar: "الفرز يقلص حجم المصفوفة في RAM للنصف لتناسب قطاعات القرص"
      },
      {
        en: "OS schedulers raise process CPU frequency dynamically whenever ascending integers sit in heap arrays",
        ar: "يرفع مجدول النظام تردد المعالج تلقائيا كلما رتب البرنامج الأعداد تصاعديا في الذاكرة"
      },
      {
        en: "Branchless `sum += arr[i]` additions execute on SSD controllers when values are randomized",
        ar: "تنفذ عمليات الجمع على متحكم القرص الصلب عندما تكون القيم مبعثرة عشوائيا"
      }
    ],
    explanation: {
      en: "Random 50/50 branch outcomes break history-based prediction causing frequent pipeline squashes; branchless arithmetic (`-(arr[i]>=128) & arr[i]`) avoids branches too.",
      ar: "البيانات العشوائية غير المرتبة تفشل التنبؤ في كل ثانيتين وتدمر الأنابيب بتفريغ متكرر، بخلاف البيانات المرتبة المتجانسة."
    }
  },
  {
    id: "V2-ARC-028",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Structural Hazard",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What causes a Structural Hazard inside a pipelined CPU architecture?",
      ar: "ما سبب حدوث الخطر الهيكلي (Structural Hazard) داخل خط أنابيب المعالج؟"
    },
    correct: {
      en: "Two instructions simultaneously demand the same physical hardware unit (e.g. RAM port)",
      ar: "تنافس تعليمتين معا في نفس الدورة على وحدة عتادية واحدة كمنفذ الذاكرة"
    },
    distractors: [
      {
        en: "An executing loop enters unbounded infinite recursion cleanly without consuming stack bytes",
        ar: "دخول تعليمة برمجية في حلقة عودية لا نهائية دون استهلاك أي مساحة داخل إطار المكدس"
      },
      {
        en: "User source code violates object-oriented inheritance rules across C++ class headers",
        ar: "مخالفة شيفرة المستخدم لقواعد الوراثة في ترويسات أصناف C++"
      },
      {
        en: "A compiler produces invalid UTF-8 string literals inside read-only ELF binary sections",
        ar: "إصدار المترجم لسلاسل نصية غير صالحة داخل مقاطع القراءة فقط الثنائية"
      }
    ],
    explanation: {
      en: "Structural hazards arise from hardware resource conflicts; splitting I-Cache/D-Cache (Harvard L1 cache) eliminates IF vs MEM structural stalls.",
      ar: "تنشأ الأخطار الهيكلية من تنازع الموارد المادية في نفس الدورة، ولذا تفصل المعالجات كاش L1 إلى كاش تعليمات وكاش بيانات."
    }
  },

  // unit-data-representation-foundations: 3 Qs across 2 sessions
  {
    id: "V2-ARC-029",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "Programming Fundamentals",
    topic: "Number Systems",
    subtopic: "Hex to Binary Mapping",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do systems programmers and debuggers favor Hexadecimal (`base-16`) over Decimal for memory addresses and bitmasks?",
      ar: "لماذا يفضل مبرمجو النظم النظام الست عشري (`base-16`) على العشري لعناوين الذاكرة وأقنعة البتات؟"
    },
    correct: {
      en: "Each Hex digit represents exactly one 4-bit nibble (`16 = 2^4`), making bit patterns easy to read",
      ar: "كل خانة ست عشرية تمثل 4 بتات بالتمام (`16 = 2^4`) مما يجعل قراءة حدود البايتات فورية"
    },
    distractors: [
      {
        en: "Hardware DRAM capacitors physically store base-16 voltage levels instead of binary states",
        ar: "تخزن مكثفات الذاكرة العشوائية مستويات جهد عشرية ست عشرية بدلا من الحالة الثنائية"
      },
      {
        en: "Hexadecimal eliminates integer addition overflow mathematically inside 8-bit ALUs",
        ar: "يلغي النظام الست عشري فيضان جمع الأعداد الصحيحة رياضيا داخل وحدات ALU"
      },
      {
        en: "Standard C++ prohibits decimal integer literals above 255 inside header constants",
        ar: "تمنع لغة C++ القياسية ثوابت الأعداد العشرية الأكبر من 255 داخل الترويسات"
      }
    ],
    explanation: {
      en: "Two Hex digits equal exactly 1 Byte (8 bits), turning unwieldy 32-bit binary strings into concise 8-character hex values like `0x7FFF00A4`.",
      ar: "خانتان ست عشريتان تساويان بايتا كاملا (8 بتات)، مما يختصر سلاسل الأصفار والآحاد الطويلة بوضوح تام."
    }
  },
  {
    id: "V2-ARC-030",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "Programming Fundamentals",
    topic: "Number Systems",
    subtopic: "Decimal/Hex Conversion",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What are the Binary and Hexadecimal equivalents of unsigned Decimal `173`?",
      ar: "ما التمثيل الثنائي والست عشري الصحيحان للعدد العشري بدون إشارة `173`؟"
    },
    correct: {
      en: "Binary `10101101`, Hex `0xAD`",
      ar: "الثنائي `10101101` والست عشري `0xAD`"
    },
    distractors: [
      {
        en: "Binary `10110101`, Hex `0xB5`",
        ar: "الثنائي `10110101` والست عشري `0xB5`"
      },
      {
        en: "Binary `10101011`, Hex `0xAB`",
        ar: "الثنائي `10101011` والست عشري `0xAB`"
      },
      {
        en: "Binary `11001101`, Hex `0xCD`",
        ar: "الثنائي `11001101` والست عشري `0xCD`"
      }
    ],
    explanation: {
      en: "173 = 128 + 32 + 8 + 4 + 1 = `1010 1101` -> `1010=A (10)`, `1101=D (13)` -> `0xAD`.",
      ar: "173 = 128 + 32 + 8 + 4 + 1 = `1010 1101`، والنصف الأعلى `1010=10=A` والأدنى `1101=13=D` أي `0xAD`."
    }
  },
  {
    id: "V2-ARC-031",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "Programming Fundamentals",
    topic: "Data Representation",
    subtopic: "Two's Complement Negation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In 8-bit Two's Complement arithmetic, what bit pattern represents `-42`?",
      ar: "في نظام المتمم الثنائي (Two's Complement) ذي 8 بتات، ما سلسلة البتات التي تمثل العدد `-42`؟"
    },
    correct: {
      en: "`11010110`",
      ar: "`11010110`"
    },
    distractors: [
      {
        en: "`10101010`",
        ar: "`10101010`"
      },
      {
        en: "`11010101`",
        ar: "`11010101`"
      },
      {
        en: "`00101010`",
        ar: "`00101010`"
      }
    ],
    explanation: {
      en: "+42 = `00101010` (32+8+2). Flip all bits -> `11010101` (one's complement), then add 1 -> `11010110` (= -128 + 86 = -42)!",
      ar: "تمثيل +42 هو `00101010`؛ نقلب البتات فنحصل على `11010101` ثم نجمع 1 فتصبح `11010110`."
    }
  },

  // unit-binary-arithmetic-encoding: 6 Qs across 2 sessions
  {
    id: "V2-ARC-032",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "Programming Fundamentals",
    topic: "Binary & Bitwise Operations",
    subtopic: "Half & Full Adder",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In digital logic circuits inside an ALU, which two logic gates combine inside a 1-bit Half Adder to produce `Sum` and `Carry`?",
      ar: "في الدوائر المنطقية داخل وحدة ALU، أي بوابتين منطقيتين تشكلان جامع النصف (Half Adder) لإخراج المجموع `Sum` والحمل `Carry`؟"
    },
    correct: {
      en: "`Sum = A XOR B` and `Carry = A AND B`",
      ar: "`Sum = A XOR B` و `Carry = A AND B`"
    },
    distractors: [
      {
        en: "`Sum = A OR B` and `Carry = A XOR B`",
        ar: "`Sum = A OR B` و `Carry = A XOR B`"
      },
      {
        en: "`Sum = A AND B` and `Carry = A NAND B`",
        ar: "`Sum = A AND B` و `Carry = A NAND B`"
      },
      {
        en: "`Sum = A NOR B` and `Carry = A XNOR B`",
        ar: "`Sum = A NOR B` و `Carry = A XNOR B`"
      }
    ],
    explanation: {
      en: "`1+1=2 (sum=0, carry=1)` -> XOR gives 0 on equal bits (`1,1`) and 1 on `0,1`; AND gives 1 only when both inputs are 1.",
      ar: "تنتج بوابة XOR المجموع (1 إذا اختلفا فقط)، وتنتج بوابة AND الحمل (1 إذا كان كلاهما 1)."
    }
  },
  {
    id: "V2-ARC-033",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Programming Fundamentals",
    topic: "Boolean Gates & Encoding",
    subtopic: "Universal Gates",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why are `NAND` and `NOR` called 'Universal Logic Gates' in digital hardware engineering?",
      ar: "لماذا تسمى بوابتا `NAND` و `NOR` بالبوابات المنطقية الشاملة (Universal Gates) في هندسة العتاد الرقمي؟"
    },
    correct: {
      en: "Every Boolean gate and flip-flop circuit can be built purely using only NANDs or only NORs",
      ar: "لإمكانية بناء أي بوابة ودائرة منطقية وذاكرة باستخدام بوابات NAND وحدها أو NOR وحدها"
    },
    distractors: [
      {
        en: "They execute multi-core IEEE-754 floating point division faster inside 4-bit register files",
        ar: "لأنهما تنفذان قسمة الأعداد العشرية المعيارية سريعا داخل ملفات المسجلات"
      },
      {
        en: "They operate without electricity using passive optical crystals on network routers",
        ar: "لأنهما تعملان بدون كهرباء باستخدام بلورات ضوئية سلبية في موجهات الشبكة"
      },
      {
        en: "Every programming compiler turns all C++ functions straight into alternating XOR gates",
        ar: "لأن كل مترجم برمجي يحول دوال C++ مباشرة إلى بوابات XOR متناوبة"
      }
    ],
    explanation: {
      en: "In CMOS silicon manufacturing, tying inputs `NAND(A, A) = NOT(A)` lets engineers synthesize every gate and memory flip-flop using uniform NAND transistors.",
      ar: "تكفي NAND لبناء بوابة العكس `NOT(A) = NAND(A,A)` ومنها تُركّب AND و OR وسائر الدوائر، مما يوحد ويسهل تصنيع الرقائق."
    }
  },
  {
    id: "V2-ARC-034",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Programming Fundamentals",
    topic: "Boolean Gates & Encoding",
    subtopic: "De Morgan's Laws in Hardware",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Applying De Morgan's Law in digital circuit simplification, what expression is logically identical to `NOT (A AND B)`?",
      ar: "بتطبيق قانون دي مورغان (De Morgan's Law) في تبسيط الدوائر المنطقية، أي تعبير يكافئ `NOT (A AND B)`؟"
    },
    correct: {
      en: "`(NOT A) OR (NOT B)`",
      ar: "`(NOT A) OR (NOT B)`"
    },
    distractors: [
      {
        en: "`(NOT A) AND (NOT B)`",
        ar: "`(NOT A) AND (NOT B)`"
      },
      {
        en: "`A XOR B`",
        ar: "`A XOR B`"
      },
      {
        en: "`NOT (A OR B)`",
        ar: "`NOT (A OR B)`"
      }
    ],
    explanation: {
      en: "Breaking the bar flips the operator: `!(A && B) === (!A || !B)`, critical in both CPU logic reduction and `if`-condition refactoring.",
      ar: "كسر النفي يعكس المعامل المنطقي: `!(A && B)` تكافئ `(!A || !B)`."
    }
  },
  {
    id: "V2-ARC-035",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Programming Fundamentals",
    topic: "Boolean Gates & Encoding",
    subtopic: "Multiplexer Purpose",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What function does a 2-to-1 Multiplexer (MUX) perform in processor datapaths?",
      ar: "ما الوظيفة التي يؤديها الملتقط/المبدل المنطقي (2-to-1 Multiplexer - MUX) في مسارات بيانات المعالج؟"
    },
    correct: {
      en: "Routes one chosen input data line onto the single output based on selector bits",
      ar: "توجيه خط مدخل واحد مختار إلى المخرج الوحيد وفق إشارة بتات الاختيار"
    },
    distractors: [
      {
        en: "Multiplies two 64-bit unsigned integer registers modulo 2^64 inside one half-cycle",
        ar: "ضرب مسجلين ذوي 64 بت باقي القسمة على 2^64 في نصف دورة ساعة"
      },
      {
        en: "Stores dynamic RAM heap pages permanently across system power cycles",
        ar: "حفظ صفحات ذاكرة RAM الديناميكية بشكل دائم بعد إطفاء الحاسوب"
      },
      {
        en: "Converts USB audio bytes analogically directly into optical HDMI cable frames",
        ar: "تحويل بايتات صوت USB تماثليا إلى إطارات كابل عرض HDMI"
      }
    ],
    explanation: {
      en: "A MUX acts as hardware's `if-else`: `sel ? input1 : input0`, deciding whether PC gets `PC+4` or a branch target.",
      ar: "يعمل الملتقط MUX كجملة `if-else` عتادية تختار أي مسار إشارة يمر للمرحلة التالية (مثل اختيار عنوان القفز أم التعليمة التالية)."
    }
  },
  {
    id: "V2-ARC-036",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Programming Fundamentals",
    topic: "Boolean Gates & Encoding",
    subtopic: "UTF-8 Backward Compatibility",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why did UTF-8 overtake fixed-width ASCII and UTF-16 as the dominant text encoding of the Web and OS tooling?",
      ar: "لماذا هيمن ترميز UTF-8 على الويب وأنظمة التشغيل متفوقا على ASCII الثابت و UTF-16؟"
    },
    correct: {
      en: "Variable 1-4 byte width covers all Unicode scripts while keeping 100% 1-byte compatibility with ASCII",
      ar: "ترميز متغير (1-4 بايت) يغطي كل لغات العالم مع توافق عكسي تام ببايت واحد مع ASCII"
    },
    distractors: [
      {
        en: "UTF-8 forces every single character globally - English and Arabic alike - to consume strictly 4 bytes",
        ar: "يجبر UTF-8 كل حرف في العالم على استهلاك 4 بايتات ثابتة بالتساوي"
      },
      {
        en: "UTF-8 forbids byte ordering inside disk drives leaving null bytes valid inside C strings",
        ar: "يمنع UTF-8 ترتيب البايتات في القرص تاركا البايت الصفري صالحا وسط نصوص C"
      },
      {
        en: "UTF-8 runs hardware cryptographic hashing natively inside Unicode lookup registers",
        ar: "يشغل UTF-8 تجزئة تشفيرية عتادية تلقائيا داخل مسجلات Unicode"
      }
    ],
    explanation: {
      en: "Leading bits tell decoders byte length (`0xxxxxxx` for ASCII, `110xxxxx` for 2-byte Arabic/Latin extensions, `11110xxx` for emoji) with zero endianness confusion.",
      ar: "UTF-8 يجمع كفاءة ASCII للنصوص الإنجليزية مع تمثيل كل محارف Unicode العالمية بلا مشاكل ترتيب بايتات (Endianness)."
    }
  },
  {
    id: "V2-ARC-037",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Programming Fundamentals",
    topic: "Boolean Gates & Encoding",
    subtopic: "Combinational vs Sequential",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What separates a Sequential Logic circuit (Flip-Flops/Registers) from a Combinational Logic circuit (Adders/MUXes)?",
      ar: "ما الفرق الجوهري بين الدوائر المنطقية التتابعية (Sequential Logic كالمسجلات) والدوائر التوافقية (Combinational Logic كالجوامع)؟"
    },
    correct: {
      en: "Sequential circuits hold clocked state so outputs depend on inputs AND history",
      ar: "الدوائر التتابعية تحفظ حالة بساعة فيعتمد خرجها على المدخلات الحالية والذاكرة معا"
    },
    distractors: [
      {
        en: "Combinational gate circuits execute opcodes across multi-core Ethernet chips strictly in serial steps",
        ar: "تنفذ البوابات التوافقية التعليمات عبر شرائح الشبكة متعددة الأنوية بالتسلسل الزمني دائما"
      },
      {
        en: "Sequential circuits lack AND/OR gates entirely and operate strictly using software variables",
        ar: "تفتقر الدوائر التتابعية لبوابات AND/OR تماما وتعمل حصرا بمتغيرات برمجية"
      },
      {
        en: "Combinational circuits preserve variables safely across battery power disconnection overnight",
        ar: "تحفظ الدوائر التوافقية المتغيرات بأمان طوال الليل حتى بعد فصل الكهرباء"
      }
    ],
    explanation: {
      en: "Combinational output = pure function `f(inputs)`. Sequential circuits include D-Flip-Flop state latched on clock edges to build registers and FSMs.",
      ar: "التوافقية بلا ذاكرة (خرجها دالة في مدخلها الآني فقط)، أما التتابعية فتتضمن قلابات Flip-Flops تحفظ الحالة بين دورات الساعة."
    }
  }
];

export const ARCH_V2_BUNDLE = buildScopedQuestions(ARCH_SPECS);
