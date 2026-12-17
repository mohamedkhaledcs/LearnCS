import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 43. sess-os-vm-paging-tables (need 2)
  {
    id: "V2-D10E-001",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Page Size Internal Fragmentation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "What main memory-efficiency tradeoff hits when an OS enlarges virtual pages from 4 KB up to 2 MB HugePages across tiny processes?",
      ar: "ما التضحية الرئيسية في كفاءة الذاكرة عند تكبير حجم الصفحة الافتراضية من 4 KB إلى 2 MB مع العمليات الصغيرة؟"
    },
    correct: {
      en: "Larger pages slash page table/TLB overhead yet bloat internal waste",
      ar: "الصفحات الأكبر تقلص جدول الصفحات وتضاعف الهدر الداخلي داخل آخر صفحة"
    },
    distractors: [
      {
        en: "Larger virtual page allocations increase external fragmentation gaps between contiguous frames",
        ar: "تزيد الصفحات الأكبر من فجوات التجزؤ الخارجي بين الإطارات المتجاورة في الذاكرة الفيزيائية"
      },
      {
        en: "2 MB pages force user processes to rebuild static binaries whenever DRAM size expands",
        ar: "تجبر صفحات 2 MB برامج المستخدم على إعادة بناء الملفات التنفيذية عند توسعة الذاكرة"
      },
      {
        en: "Operating systems disable hardware dirty bits completely on pages larger than 4096 bytes",
        ar: "تعطل أنظمة التشغيل بتات التعديل كلياً على الصفحات الأكبر من 4096 بايت في العتاد"
      }
    ],
    explanation: {
      en: "Zero external fragmentation remains under paging, yet on average half a page (~1 MB for a tiny 20 KB binary!) goes unused internally per process.",
      ar: "كلما كبرت الصفحة قل عدد مدخلات جدول الصفحات وزادت تغطية TLB، مقابل زيادة التجزؤ الداخلي في آخر صفحة."
    }
  },
  {
    id: "V2-D10E-002",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-paging-tables",
    domain: "Operating Systems",
    topic: "Virtual Memory & Paging",
    subtopic: "Zero-Fill On Demand",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When an application allocates a 100 MB anonymous buffer (`mmap` / `malloc`), why does RSS physical memory stay near 0 MB until written?",
      ar: "عند حجز مخزن افتراضي بحجم 100 MB، لماذا يبقى استهلاك الذاكرة الفيزيائية الفعلي RSS قريباً من الصفر حتى يُكتب فيها؟"
    },
    correct: {
      en: "Demand allocation assigns zeroed frames lazily on first page fault",
      ar: "التخصيص عند الطلب يربط إطارات مملوءة بالأصفار كسولاً عند أول عطل صفحة"
    },
    distractors: [
      {
        en: "Malloc compresses large contiguous heap slabs down inside L1 cache SRAM before DRAM",
        ar: "تضغط malloc شرائح الكومة الكبيرة داخل ذاكرة L1 السريعة قبل نقلها للذاكرة الرئيسية"
      },
      {
        en: "Operating system compilers convert 100 MB virtual slices directly into read-only stack frames",
        ar: "تحول مترجمات النظام المقاطع الافتراضية مباشرة إلى إطارات مكدس للقراءة فقط"
      },
      {
        en: "Hardware DMA controllers defer memory paging allocation strictly until swap disks spin down",
        ar: "تؤجل متحكمات DMA تخصيص صفحات الذاكرة حتى يتوقف قرص التبديل كلياً"
      }
    ],
    explanation: {
      en: "Kernels map PTEs lazily or read a shared zero page until first write fault populates a private zeroed frame.",
      ar: "تؤجّل النواة ربط الإطار الفيزيائي الفعلي حتى يلمس البرنامج تلك الصفحة لأول مرة (Minor Page Fault)."
    }
  },

  // 44. sess-os-vm-tlb-faults (need 2)
  {
    id: "V2-D10E-003",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "Operating Systems",
    topic: "TLB & Page Faults",
    subtopic: "Page Walk Latency Overhead",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 2,
    question: {
      en: "With a 4-level page table on x86-64 (`PML4 -> PDPT -> PD -> PT`), how many extra RAM reads occur on ONE single TLB miss before reading the target byte?",
      ar: "مع جدول صفحات من 4 مستويات في x86-64، كم قراءة إضافية من RAM تقع عند إخفاق TLB واحد قبل قراءة البايت المطلوب؟"
    },
    correct: {
      en: "4 extra memory reads to walk page table levels (plus target)",
      ar: "4 قراءات إضافية لمستويات جدول الصفحات في الذاكرة قبل الوصول للبيان"
    },
    distractors: [
      {
        en: "Only one single memory fetch because all four levels stay mirrored inside static BIOS ROM",
        ar: "قراءة ذاكرة واحدة فقط لأن المستويات الأربعة تبقى محفوظة في ذاكرة ROM الثابتة"
      },
      {
        en: "Zero extra DRAM accesses whenever hardware executes User Mode instruction fetch calls",
        ar: "صفر وصولات إضافية للذاكرة متى نفذ العتاد جلب تعليمات في وضع المستخدم"
      },
      {
        en: "Sixteen sequential swap disk checks whenever virtual memory exceeds physical RAM bars",
        ar: "ستة عشر فحصاً متتالياً لقرص التبديل متى تجاوزت الذاكرة الافتراضية شرائح RAM"
      }
    ],
    explanation: {
      en: "Every TLB miss triggers hardware page-table walks reading 4 PTE levels in memory, explaining why TLB hit rates >99% matter so deeply!",
      ar: "كل إخفاق TLB يجبر العتاد على اجتياز المستويات الأربعة في الذاكرة، لذا تكون إصابة TLB حاسمة للسرعة."
    }
  },
  {
    id: "V2-D10E-004",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-tlb-faults",
    domain: "Operating Systems",
    topic: "TLB & Page Faults",
    subtopic: "Invalid Protection Page Fault",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does dereferencing a `NULL` pointer or writing into a Read-Only `.text` code page terminate the process with `SIGSEGV` instead of silently zeroing a page?",
      ar: "لماذا يؤدي لمس مؤشر `NULL` أو الكتابة في صفحة الشيفرة للقراءة فقط إلى إنهاء العملية بـ `SIGSEGV`؟"
    },
    correct: {
      en: "MMU checks VMA metadata/permission bits and finds an illegal access",
      ar: "تفحص النواة صلاحيات الخريطة وتكتشف وصولاً غير مصرح به فتطلق إشارة خطأ"
    },
    distractors: [
      {
        en: "The Translation Lookaside Buffer crashes whenever any pointer holds strictly binary zero bits",
        ar: "تتعطل ذاكرة TLB كلياً متى حمل أي مؤشر بتات صفرية خالصة في السجل"
      },
      {
        en: "Hard drives automatically reject writes arriving from CPU Ring 3 user stack offsets",
        ar: "ترفض الأقراص الصلبة تلقائياً أي كتابة واردة من إزاحات مكدس وضع المستخدم"
      },
      {
        en: "Page fault traps run purely inside user libraries before kernel mode permission bits load",
        ar: "تعمل مصائد أعطال الصفحات داخل مكتبات المستخدم قبل تحميل بتات صلاحيات النواة"
      }
    ],
    explanation: {
      en: "The page fault handler inspects the process's VMA table: missing mapping (`NULL`) or write-to-RO (`R-only`) fails checks and raises `SIGSEGV`.",
      ar: "يتحقق معالج العطل من نطاقات الذاكرة المسموحة؛ فإذا خالف العنوان الصلاحيات أو الخريطة أوقف العملية."
    }
  },

  // 45. sess-os-vm-replacement-thrashing (need 2)
  {
    id: "V2-D10E-005",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "Operating Systems",
    topic: "Page Replacement",
    subtopic: "Working Set Locality",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "What does Denning's **Working Set `WS(t, Delta)`** represent for an actively executing process?",
      ar: "ماذا تمثل **مجموعة العمل Working Set `WS(t, Delta)`** لعملية قيد التنفيذ؟"
    },
    correct: {
      en: "The set of distinct pages actively referenced over recent window Delta",
      ar: "مجموعة الصفحات المميزة التي احتاجتها العملية فعلياً في آخر نافذة زمنية"
    },
    distractors: [
      {
        en: "Total virtual heap and disk swap limits compiled statically into the ELF header",
        ar: "إجمالي حدود الكومة الافتراضية والتبديل المخزنة ساكناً داخل ترويسة الملف التنفيذي"
      },
      {
        en: "Every physical frame currently pinned by kernel device drivers inside DMA rings",
        ar: "كافة الإطارات الفيزيائية المحجوزة حالياً من مشغلات الأجهزة داخل حلقات DMA"
      },
      {
        en: "The sequence of evicted dirty swap blocks queued asynchronously onto NVMe channels",
        ar: "سلسلة كتل التبديل المتسخة المطرودة والمصطفة غير متزامناً عبر قنوات القرص"
      }
    ],
    explanation: {
      en: "If available physical frames < sum of active Working Sets, the system collapses into nonstop page-fault Thrashing.",
      ar: "عندما يقل عدد الإطارات الفيزيائية عن مجموع Working Sets للعمليات النشطة تدخل الآلة دوامة Thrashing."
    }
  },
  {
    id: "V2-D10E-006",
    unitId: "unit-os-virtual-memory",
    sessionId: "sess-os-vm-replacement-thrashing",
    domain: "Operating Systems",
    topic: "Page Replacement",
    subtopic: "Global vs Local Frame Allocation",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "How does **Local** page replacement protect mission-critical services differently from **Global** replacement during a rogue process memory leak?",
      ar: "كيف يحمي استبدال الصفحات **المحلي Local** الخدمات الحرجة مقارنة بالاستبدال **العام Global** عند تسرب ذاكرة عملية أخرى؟"
    },
    correct: {
      en: "Local evicts strictly own frames, preventing one hog stealing neighbors' RAM",
      ar: "المحلي يطرد من إطارات العملية نفسها فقط فلا تسرق ذاكرة جيرانها"
    },
    distractors: [
      {
        en: "Global replacement pins background batch daemons permanently blocking interactive foreground tasks",
        ar: "يثبّت الاستبدال العام مهام الخلفية دائماً مانعاً المهام التفاعلية الأمامية من الإطارات"
      },
      {
        en: "Local replacement eliminates physical disk swap completely even when RAM hits 100% usage",
        ar: "يلغي الاستبدال المحلي استخدام قرص التبديل نهائياً حتى عند بلوغ استهلاك الذاكرة 100%"
      },
      {
        en: "Global replacement guarantees exact O(1) LRU eviction with zero hardware reference bits",
        ar: "يضمن الاستبدال العام طرداً مضبوطاً بزمن O(1) دون أي بتات مرجعية من العتاد"
      }
    ],
    explanation: {
      en: "With Global eviction, a noisy process steals frames from stable peers; Local allocation bounds thrashing impact inside its own quota.",
      ar: "الاستبدال المحلي يعزل التزاحم ضمن حصة العملية المسرّبة نفسها دون تدمير أداء بقية العمليات."
    }
  },

  // 46. sess-net-layered-why (need 2)
  {
    id: "V2-D10E-007",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Header-Payload Isolation",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why can your web browser load an identical HTTPS website smoothly over both Fiber Ethernet and Wi-Fi without rewriting HTTP/TLS code?",
      ar: "لماذا يفتح المتصفح الموقع نفسه عبر شبكة Wi-Fi أو كابل Ethernet دون تعديل كود HTTP أو TLS؟"
    },
    correct: {
      en: "Layer abstraction isolates Transport/App protocols from link media below",
      ar: "فصل الطبقات يعزل بروتوكولات التطبيق والنقل عن وسط الربط الفيزيائي"
    },
    distractors: [
      {
        en: "Chrome dynamically compiles custom wireless packet framing binaries inside every router switch",
        ar: "يولّد المتصفح برامج تأطير لاسلكية مخصصة ديناميكياً داخل كل موجه ومبدل"
      },
      {
        en: "HTTP headers carry IEEE 802.11 Wi-Fi radio frequency channels directly inside User-Agent fields",
        ar: "تحمل ترويسات HTTP ترددات شبكات Wi-Fi مباشرةً داخل حقل تعريف المتصفح"
      },
      {
        en: "Optical ISPs convert wireless packets to raw raw Ethernet voltages prior to TCP checks",
        ar: "تحوّل مزودات الألياف الرزم اللاسلكية لجهود كهربائية خام قبل فحص بروتوكول TCP"
      }
    ],
    explanation: {
      en: "Each layer serves a crisp interface cleanly to the layer above, letting physical links evolve independently.",
      ar: "تقدم كل طبقة خدمة مجردة للطبقة الأعلى منها، ما يتيح تبديل طبقة الوصلة الفيزيائية بسلاسة."
    }
  },
  {
    id: "V2-D10E-008",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Circuit vs Packet Switching",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does the Internet use **Packet Switching (statistical multiplexing)** rather than dedicated phone-line **Circuit Switching**?",
      ar: "لماذا يعتمد الإنترنت على **تبديل الرزم (Packet Switching)** بدل **تبديل الدارات (Circuit Switching)** المحجوزة؟"
    },
    correct: {
      en: "Statistical sharing avoids idle waste on bursty traffic across routers",
      ar: "المشاركة الإحصائية للروابط تمنع هدر السعة أثناء فترات صمت البيانات المتقطعة"
    },
    distractors: [
      {
        en: "Packet switching requires zero headers leaving 100% of link capacity for pure audio bytes",
        ar: "لا يحتاج تبديل الرزم لأي ترويسات تاركاً كامل سعة الخط لبيانات الصوت النقية"
      },
      {
        en: "Circuit switching rejects fiber-optic cabling whenever simultaneous connections exceed sixty-four",
        ar: "يرفض تبديل الدارات كابلات الألياف الضوئية متى تجاوزت الاتصالات المتزامنة أربعة وستين"
      },
      {
        en: "Statistical packet networks guarantee fixed zero-jitter latency without queuing buffers",
        ar: "تضمن شبكات الرزم الإحصائية تأخيراً صفري التذبذب دون أي مخازن طوابير مؤقتة"
      }
    ],
    explanation: {
      en: "Web traffic is spiky (fetch, then read quietly); packet switching lets millions share backbone fiber dynamically at high utilization.",
      ar: "حركة الويب متقطعة (طلب ثم سكون)؛ تقسيمها لرزم يتيح لملايين المستخدمين تقاسم الألياف بكفاءة عالية."
    }
  },

  // 47. sess-net-osi-tcpip (need 2)
  {
    id: "V2-D10E-009",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "Networking",
    topic: "OSI & TCP/IP",
    subtopic: "OSI Layer 2 vs Layer 3",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Which exact responsibility distinguishes OSI **Layer 2 (Data Link)** from **Layer 3 (Network)**?",
      ar: "ما المسؤولية الدقيقة التي تميز **الطبقة الثانية (Data Link)** عن **الطبقة الثالثة (Network)** في OSI؟"
    },
    correct: {
      en: "Layer 2 moves frames hop-by-hop on local LAN; Layer 3 routes end-to-end",
      ar: "الثانية تنقل الإطارات بين عقد الشبكة المحلية؛ والثالثة توجّه عبر الشبكات"
    },
    distractors: [
      {
        en: "Layer 2 establishes encrypted TLS certificates whereas Layer 3 assigns transport port numbers",
        ar: "تنشئ الثانية شهادات TLS المشفرة بينما توزع الثالثة أرقام منافذ النقل"
      },
      {
        en: "Layer 3 transmits unframed analog radio signals while Layer 2 buffers JSON HTTP bodies",
        ar: "تبث الثالثة إشارات راديوية تماثلية بينما تخزّن الثانية أجسام HTTP بصيغة JSON"
      },
      {
        en: "Layer 2 routes globally via BGP prefixes while Layer 3 tracks MAC switches only",
        ar: "توجّه الثانية عالمياً عبر بادئات BGP بينما تتبع الثالثة مبدلات MAC فقط"
      }
    ],
    explanation: {
      en: "Data Link (MAC) handles one hop on the same link; Network (IP) hops across multiple heterogeneous networks end-to-end.",
      ar: "طبقة الوصلة محلية من قفزة واحدة (MAC)، أما طبقة الشبكة فعابرة للموجهات والشبكات (IP)."
    }
  },
  {
    id: "V2-D10E-010",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "Networking",
    topic: "OSI & TCP/IP",
    subtopic: "TLS Position in Stack",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Where does HTTPS's **TLS encryption/session establishment** map conceptually in the classic 7-layer OSI vs TCP/IP models?",
      ar: "أين يتموضع تشفير **TLS** في بروتوكول HTTPS ذهنياً في نموذجي OSI و TCP/IP؟"
    },
    correct: {
      en: "OSI Session/Presentation layers (TCP/IP Application tier above TCP)",
      ar: "طبقتا الجلسة/التقديم في OSI (وعلى مستوى التطبيق فوق TCP في TCP/IP)"
    },
    distractors: [
      {
        en: "Layer 1 Physical radio transceivers wrapping baseband Wi-Fi bits before MAC headers",
        ar: "الطبقة الفيزيائية الأولى فوق الترددات اللاسلكية قبل ترويسات عناوين MAC"
      },
      {
        en: "OSI Layer 2 Data Link switches decrypting payloads before Ethernet FCS checksums",
        ar: "مبدلات الطبقة الثانية التي تفك التشفير قبل التحقق من صحة الإطارات"
      },
      {
        en: "Layer 3 Network IP headers rewritten dynamically by every public ISP router hop",
        ar: "ترويسات الطبقة الثالثة IP المعاد كتابتها عند كل موجه إنترنت عام في المسار"
      }
    ],
    explanation: {
      en: "TLS negotiates sessions & encrypts presentation payloads directly over reliable Transport (TCP), merged into Application in TCP/IP.",
      ar: "يدير TLS الجلسات والتشفير فوق النقل مباشرة، لذا يقع ضمن طبقات الجلسة/التقديم التي دُمجت بتطبيق TCP/IP."
    }
  },

  // 48. sess-net-encap-delays (need 2)
  {
    id: "V2-D10E-011",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-encap-delays",
    domain: "Networking",
    topic: "Delays & Encapsulation",
    subtopic: "Transmission vs Propagation Delay",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 2,
    question: {
      en: "When pushing a `10 MB` file across a `10,000 km` fiber link at `100 Gbps` vs `10 Mbps`, which delay component shrinks `10,000x` with higher bandwidth?",
      ar: "عند إرسال ملف `10 MB` عبر ليف طوله `10,000 km` بسرعة `100 Gbps` مقابل `10 Mbps`، أي مكون تأخير ينكمش مباشرة بزيادة السعة؟"
    },
    correct: {
      en: "Transmission delay (`L / R`), while propagation (`d / s`) stays fixed",
      ar: "تأخير الإرسال Transmission (`L / R`) بينما يبقى الانتشار ثابتاً مع المسافة"
    },
    distractors: [
      {
        en: "Propagation delay drops by 10,000x because photons travel faster on wider 100 Gbps cables",
        ar: "ينخفض تأخير الانتشار 10,000 مرة لأن الفوتونات تسير أسرع في كابلات 100 Gbps"
      },
      {
        en: "Speed-of-light latency halves when upgrading transport frames from HTTP/1.1 up to HTTP/3",
        ar: "ينخفض زمن سرعة الضوء إلى النصف عند ترقية أطر النقل من HTTP/1.1 إلى HTTP/3"
      },
      {
        en: "Router queue processing disappears completely regardless of competing network bursts",
        ar: "يختفي تأخير المعالجة والطوابير في الموجهات كلياً بصرف النظر عن ذروات الشبكة"
      }
    ],
    explanation: {
      en: "Bandwidth `R` accelerates dumping bits onto the wire (`L/R`), whereas speed of light in fiber (`~2e8 m/s`, propagation `d/s`) never speeds up!",
      ar: "زيادة السعة تُسرّع ضخ البيانات على الخط (`L/R`)، أما زمن سفر الإشارة في الفضاء/الليف (`d/s`) فيحكمه الضوء."
    }
  },
  {
    id: "V2-D10E-012",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-encap-delays",
    domain: "Networking",
    topic: "Delays & Encapsulation",
    subtopic: "Queuing Congestion Spike",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Which of the four nodal packet delays fluctuates MOST unpredictably and grows toward infinity as link utilization `La/R` approaches `1.0`?",
      ar: "أي مكونات التأخير الأربعة يتذبذب بأعلى عشوائية ويتضخم بشدة مع اقتراب تشبع الخط `La/R` من `1.0`؟"
    },
    correct: {
      en: "Queuing delay (dropping/stalling in full router buffers)",
      ar: "تأخير الانتظار في الطابور (Queuing Delay) داخل ذاكرة الموجه"
    },
    distractors: [
      {
        en: "Propagation delay shifting dramatically as optical fiber temperature changes overnight",
        ar: "تأخير الانتشار الذي يتبدل دراماتيكياً تبعاً لحرارة كابلات الألياف ليلاً"
      },
      {
        en: "Static transmission delay doubling on empty queues even for fixed 64-byte TCP ACKs",
        ar: "تأخير الإرسال الثابت المتضاعف على الطوابير الفارغة حتى لرزم ACK الصغيرة"
      },
      {
        en: "Ethernet CRC checksum verification growing exponentially with idle router connections",
        ar: "فحص المجموع الاختباري CRC الذي يتضخم أسياً مع ازدياد الاتصالات الخاملة"
      }
    ],
    explanation: {
      en: "Processing/Transmission/Propagation stay roughly deterministic per link, while Queuing explodes non-linearly under congestion.",
      ar: "بقية التأخيرات شبه ثابتة، أما تأخير الطابور فينفجر لا خطياً عند الازدحام وقد يمتلئ وتسقط الرزم."
    }
  },

  // 49. sess-net-dns-hierarchy (need 1)
  {
    id: "V2-D10E-013",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-dns-hierarchy",
    domain: "Networking",
    topic: "DNS Architecture",
    subtopic: "NS vs A Record Delegation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "During recursive DNS lookup, which record type tells a `.com` TLD server to hand off authority to Cloudflare or AWS Route53?",
      ar: "أثناء حل DNS التكراري، أي نوع سجل يخبر خادم `.com` العلوي بأن ينسب الصلاحية إلى مزود مثل Cloudflare؟"
    },
    correct: {
      en: "NS (Name Server) delegation record",
      ar: "سجل تفويض خادم الأسماء `NS` (Name Server)"
    },
    distractors: [
      {
        en: "PTR reverse pointer record resolving IPv4 octets back toward hostnames",
        ar: "سجل PTR العكسي الذي يحوّل عناوين IPv4 إلى أسماء نطاقات عكسياً"
      },
      {
        en: "MX mail exchanger priority entry routing HTTPS packets safely to SMTP relays",
        ar: "سجل البريد MX الذي يوجّه حزم HTTPS بأمان نحو مرحّلات البريد"
      },
      {
        en: "AAAA 128-bit record forcing recursive resolvers to drop IPv4 root queries",
        ar: "سجل AAAA ذو 128 بت الذي يجبر المفسر على إسقاط استعلامات الجذر IPv4"
      }
    ],
    explanation: {
      en: "Root delegates `.com` TLDs via NS records, and `.com` TLD delegates `example.com` to its authoritative nameservers via NS records.",
      ar: "يستخدم تفويض الصلاحية عبر التسلسل الهرمي لـ DNS سجلات `NS` مع العناوين المرفقة."
    }
  },

  // 50. sess-net-http-versions (need 2)
  {
    id: "V2-D10E-014",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-http-versions",
    domain: "Networking",
    topic: "HTTP Evolution",
    subtopic: "HTTP/2 Multiplexing Fix",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How did **HTTP/2** eliminate HTTP-level Head-of-Line (HoL) blocking compared to **HTTP/1.1** over a single TCP connection?",
      ar: "كيف عالج **HTTP/2** مشكلة توقف الطابور (Head-of-Line Blocking) على مستوى التطبيق مقارنة بـ **HTTP/1.1**؟"
    },
    correct: {
      en: "Binary interleaved Streams multiplex parallel requests over 1 connection",
      ar: "تعدد إرسال التدفقات الثنائية المتداخلة عبر اتصال TCP واحد"
    },
    distractors: [
      {
        en: "Opening fifty separate unencrypted TCP handshakes per domain automatically inside browsers",
        ar: "فتح خمسين مصافحة TCP منفصلة غير مشفرة تلقائياً لكل نطاق داخل المتصفح"
      },
      {
        en: "Switching underlying HTTP/2 browser packets directly from TCP onto raw Ethernet frames",
        ar: "تحويل حزم HTTP/2 مباشرةً من TCP إلى إطارات Ethernet خام بدون طبقة نقل"
      },
      {
        en: "Dropping all TLS cipher negotiations cleanly on persistent keep-alive requests",
        ar: "إلغاء مفاوضات تشفير TLS تماماً في الاتصالات المستمرة لإزالة التأخير"
      }
    ],
    explanation: {
      en: "HTTP/2 breaks requests/responses into binary frames tagged by `stream_id`, letting slow JSON queries never block interleaved CSS/images.",
      ar: "يقطّع HTTP/2 الطلبات لإطارات ثنائية مرقمة بالتدفق فتتشارك اتصالاً واحداً بالتوازي دون انتظار تتابعي."
    }
  },
  {
    id: "V2-D10E-015",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-http-versions",
    domain: "Networking",
    topic: "HTTP Evolution",
    subtopic: "HTTP/3 QUIC Over UDP",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why did **HTTP/3** replace TCP with **QUIC over UDP** even after HTTP/2 already introduced binary stream multiplexing?",
      ar: "لماذا استبدل **HTTP/3** بروتوكول TCP ببروتوكول **QUIC فوق UDP** رغم امتلاك HTTP/2 تعدد التدفقات؟"
    },
    correct: {
      en: "Removes TCP transport HoL blocking and adds fast 0-RTT/1-RTT mobility",
      ar: "إزالة حجب فقدان الحزم عند طبقة النقل TCP ودعم انتقال الشبكات وسرعة الاتصال"
    },
    distractors: [
      {
        en: "HTTP/3 stops performing reliability checks and intentionally drops corrupt web images silently",
        ar: "يتخلى HTTP/3 عن التحقق من الوصول الصحيح ويسقط الصور التالفة دون إعادة إرسال"
      },
      {
        en: "UDP ports bypass HTTPS encryption completely making CDN edge routers process unencrypted JS",
        ar: "تتجاوز منافذ UDP تشفير HTTPS تماماً فتتعامل خوادم الحافة مع نصوص برمجية مكشوفة"
      },
      {
        en: "Browsers disallowed HTTP/2 connections cleanly whenever client ports switched IPv4 subnets",
        ar: "منعت المتصفحات اتصالات HTTP/2 نهائياً متى تغيرت الشبكة الفرعية لعميل IPv4"
      }
    ],
    explanation: {
      en: "In HTTP/2 over TCP, 1 dropped TCP packet freezes ALL independent streams in kernel buffer; QUIC handles independent stream recovery + TLS 1.3 handshake + Connection ID migration!",
      ar: "في HTTP/2 لو سقطت رزمة TCP واحدة تتجمد كل التدفقات في النواة؛ أما QUIC فيسترجع كل تدفق باستقلال."
    }
  },

  // 51. sess-net-tls-https (need 1)
  {
    id: "V2-D10E-016",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-tls-https",
    domain: "Networking",
    topic: "TLS & HTTPS",
    subtopic: "ALPN & SNI Extensions",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How can one single Nginx/Cloudflare server IP host TLS certificates for 1,000 different domain names simultaneously on port `443`?",
      ar: "كيف يستضيف عنوان IP واحد على المنفذ `443` شهادات TLS لألف نطاق مختلف معاً في الخادم نفسه؟"
    },
    correct: {
      en: "Client sends plaintext target hostname inside TLS `SNI` ClientHello",
      ar: "يرسل العميل اسم النطاق المطلوب في امتداد `SNI` بأول رسالة ClientHello"
    },
    distractors: [
      {
        en: "Server decrypts the encrypted HTTP Host header first without possessing any private keys",
        ar: "يفك الخادم تشفير ترويسة HTTP Host أولاً دون امتلاك أي مفاتيح خاصة للشهادة"
      },
      {
        en: "One wildcard root certificate signs every domain globally across unrelated organizations",
        ar: "توقّع شهادة جذر شاملة واحدة كل النطاقات عالمياً عبر مؤسسات غير مترابطة"
      },
      {
        en: "DNS servers embed TLS RSA signatures directly inside initial UDP packet headers",
        ar: "تُدرج خوادم DNS تواقيع RSA مباشرةً داخل ترويسات حزم استعلامات UDP"
      }
    ],
    explanation: {
      en: "Server Name Indication (SNI) tells the server in ClientHello which site certificate (`learncs.dev` vs `api.site.com`) to present cleanly.",
      ar: "يتيح SNI للعميل إعلان اسم الموقع في بداية المصافحة قبل التشفير فيرسل الخادم الشهادة المطابقة."
    }
  },

  // 52. sess-se-fund-discipline (need 2)
  {
    id: "V2-D10E-017",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Discipline",
    subtopic: "Cost of Late Defects",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does IEEE/Boehm defect analysis show fixing a misunderstood requirement bug in Production costs 50x-100x more than in Design?",
      ar: "لماذا تكلف معالجة خلل في فهم المتطلبات بعد الإطلاق الحي أضعافاً مضاعفة مقارنةً باكتشافه في التصميم المبكر؟"
    },
    correct: {
      en: "Requires DB migrations, rework across modules, QA retest, and outage mitigation",
      ar: "تستلزم تهجير قواعد البيانات وإعادة بناء الشيفرة وإعادة الاختبار ومعالجة الأضرار"
    },
    distractors: [
      {
        en: "Compiler licenses charge escalating enterprise CPU fees once compiled binaries cross launch gates",
        ar: "تفرض تراخيص المترجمات رسوماً متصاعدة بمجرد عبور الملفات التنفيذية بوابات الإطلاق"
      },
      {
        en: "Version control tools lock branches permanently after tags preventing fast patch reverts cleanly",
        ar: "تقفل أدوات إدارة الشيفرة الفروع نهائياً بعد الوسوم مما يمنع التراجع عن الأخطاء"
      },
      {
        en: "Frontend layout engines double CSS bundle footprints every month software runs untouched",
        ar: "تضاعف محركات واجهة المتصفح حجم ملفات التنسيق شهرياً عند إبقاء البرمجيات دون تعديل"
      }
    ],
    explanation: {
      en: "Shifting Left (reviewing requirements, prototypes, schema invariants early) avoids cascading downstream rework across all teams.",
      ar: "كلما تأخر اكتشاف العيب تضاعفت الطبقات المتأثرة به من قاعدة البيانات والواجهة ودعم المستخدمين."
    }
  },
  {
    id: "V2-D10E-018",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Discipline",
    subtopic: "Non-Functional Precision",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Which revision turns the vague requirement `'System should be secure and fast'` into a valid testable **Non-Functional Requirement (NFR)**?",
      ar: "أي صياغة تحوّل الجملة الغامضة `'يجب أن يكون النظام آمناً وسريعاً'` إلى متطلب غير وظيفي قابل للاختبار؟"
    },
    correct: {
      en: "GET /units p95 < 150ms at 500 RPS; pass OWASP ASVS L2 auth gates",
      ar: "زمن استجابة p95 دون 150ms تحت 500 طلب/ث واجتياز فحوص OWASP ASVS"
    },
    distractors: [
      {
        en: "Engineers agree verbally to utilize clean modular patterns throughout core backend controllers",
        ar: "يتفق المطورون شفهياً على استخدام أنماط معيارية نظيفة داخل متحكمات الخادم الأساسية"
      },
      {
        en: "Pages load instantly for every user regardless of mobile cellular packet loss worldwide",
        ar: "تُحمَّل الصفحات فورياً لجميع المستخدمين بصرف النظر عن انقطاع شبكة الجوال عالمياً"
      },
      {
        en: "Administrators inspect server console logs daily ensuring database latency feels comfortable",
        ar: "يفحص المديرون سجلات الخادم يومياً لضمان أن يبدو تأخير القاعدة مريحاً للمستخدمين"
      }
    ],
    explanation: {
      en: "Actionable NFRs specify measurable thresholds (percentiles, throughput, security standard) verifiable via load & security tests.",
      ar: "المتطلب غير الوظيفي الاحترافي يحمل أرقاماً ومقاييس دقيقة يمكن التحقق منها بالاختبارات الآلية."
    }
  },

  // 53. sess-se-fund-complexity-debt (need 2)
  {
    id: "V2-D10E-019",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Coupling",
    subtopic: "Connascence & Coupling Types",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why is **Temporal / Content Coupling** (relying on global mutable static flags or hidden call ordering) far more dangerous than **Data Coupling**?",
      ar: "لماذا يُعد **اقتران المحتوى/الزمني** (تعديل متغيرات عامة مخفية أو ترتيب استدعاء سري) أخطر بكثير من **اقتران البيانات الصريح**؟"
    },
    correct: {
      en: "Hidden implicit dependencies break silently when callers refactor safely",
      ar: "الاعتماديات المخفية غير الظاهرة في التوقيع تنكسر صامتاً عند أي إعادة هيكلة"
    },
    distractors: [
      {
        en: "Passing explicit arguments through function parameters allocates twice as much stack memory",
        ar: "تمرير المعاملات صراحةً في الدوال يستهلك ضعف حجم ذاكرة المكدس أثناء النداء"
      },
      {
        en: "Static typing languages forbid global constants from optimizing inside release builds cleanly",
        ar: "تمنع اللغات ذات الأنواع الثابتة تحسين الثوابت العامة تلقائياً في نسخ الإنتاج"
      },
      {
        en: "High cohesion forces modules strictly into sharing private instance variables externally",
        ar: "يجبر التماسك العالي الوحدات البرمجية على مشاركة حقولها الخاصة خارجياً بانتظام"
      }
    ],
    explanation: {
      en: "Explicit Data Coupling passes strictly needed inputs in parameters; hidden global state or undocumented statefulness leaks side effects everywhere.",
      ar: "اقتران البيانات واضح ومحصور في المعاملات؛ أما الحالة العالمية الخفية فتولد أعطالاً مفاجئة عبر النظام."
    }
  },
  {
    id: "V2-D10E-020",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Coupling",
    subtopic: "Rule of Three vs Premature DRY",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Two endpoints happen to share 5 lines of similar field names right now (`Order` vs `SupportTicket`), though their lifecycles diverge sharply. Why hold off merging them immediately?",
      ar: "نقطتا API تتشابهان الآن في 5 أسطر (الطلب vs تذكرة الدعم) لكن سلوكهما المستقبلي يختلف. لماذا تتريث قبل دمجهما بـ DRY مبكر؟"
    },
    correct: {
      en: "Wrong shared abstraction is far harder to maintain than slight duplication",
      ar: "التجريد المشترك الخاطئ أسوأ صيانةً وأشد تعقيداً من تكرار محدود مؤقت"
    },
    distractors: [
      {
        en: "Dry principles forbid extracting helper functions shorter than twenty executable source lines",
        ar: "يمنع مبدأ عدم التكرار استخراج أي دالة مساعدة يقل طولها عن عشرين سطراً برمجياً"
      },
      {
        en: "Adding conditional boolean flags inside shared helpers improves type inference automatically",
        ar: "إضافة معاملات منطقية متشعبة داخل الدوال المشتركة يحسّن استنتاج الأنواع تلقائياً"
      },
      {
        en: "Compiler inlining drops duplicated pure helper branches causing missing symbol link errors",
        ar: "يحذف المترجم التضمين المكرر مما يسبب أخطاء ربط رموز مفقودة عند البناء"
      }
    ],
    explanation: {
      en: "As Sandi Metz noted: 'Prefer duplication over the wrong abstraction.' Wait for the Rule of Three true shared domain behavior before unifying.",
      ar: "دمج مفاهيم مختلفة متشابهة شكلاً يمتلئ لاحقاً بشروط `if/else` معقدة؛ انتظر اتضاح النمط المشترك الفعلي."
    }
  },

  // 54. sess-sed-srp-ocp (need 1)
  {
    id: "V2-D10E-021",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-srp-ocp",
    domain: "Object-Oriented Programming",
    topic: "SOLID Principles",
    subtopic: "SRP Actor Separation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Under SRP, why separate `calculatePay(emp)` (CFO rules), `reportHours(emp)` (HR rules), and `saveEmployee(emp)` (DBA SQL) out of one `Employee` class?",
      ar: "بحسب مبدأ المسؤولية الواحدة SRP، لماذا نفصل حساب الراتب وتقرير الساعات والحفظ بالقاعدة عن صنف `Employee` واحد؟"
    },
    correct: {
      en: "Each method changes for a distinct business actor risking unintended breaks",
      ar: "كل دالة تتغير لسبب يخص جهة مختلفة، مما يقلل خطر كسر الآخرين عند التعديل"
    },
    distractors: [
      {
        en: "Object-oriented compilers restrict classes strictly to containing at most one public method",
        ar: "تُقيّد المترجمات كائنية التوجه الأصناف بوجود دالة عامة واحدة فقط كحد أقصى"
      },
      {
        en: "Entity Framework refuses persisting classes that implement any computational helper method",
        ar: "يرفض إطار العمل حفظ أي صنف يحتوي على دوال حسابية مساعدة داخل قاعدته"
      },
      {
        en: "Separating methods into Facades removes polymorphism overhead from virtual vtable lookups",
        ar: "فصل الدوال في واجهات يزيل الحمل الإضافي لجداول التعدد الشكلي الافتراضية"
      }
    ],
    explanation: {
      en: "Uncle Bob defines SRP around 'reason to change / stakeholder actor': CFO overtime tweaks shouldn't break HR shared helper math.",
      ar: "SRP يعني وجود محور مسؤولية واحد (جهة واحدة تطلب التغيير) لكل وحدة برمجية مستقلة."
    }
  },

  // 55. sess-sed-lsp-isp-dip (need 2)
  {
    id: "V2-D10E-022",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-lsp-isp-dip",
    domain: "Object-Oriented Programming",
    topic: "SOLID Principles",
    subtopic: "LSP Pre/Post Conditions",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Behavioral Subtyping (Liskov Substitution): When overriding `Base.process(amount)`, which change in a Subclass **VIOLATES LSP**?",
      ar: "وفق مبدأ استبدال ليسكوف (LSP) عند إعادة تعريف دالة `Base.process(amount)` في صنف فرعي، أي تعديل ينتهك المبدأ؟"
    },
    correct: {
      en: "Strengthening preconditions or throwing unexpected exception types",
      ar: "تشديد شروط المدخلات أو إطلاق استثناءات جديدة لم يتوقعها الأب"
    },
    distractors: [
      {
        en: "Accepting a wider range of valid non-negative inputs cleanly inside overridden logic",
        ar: "قبول نطاق أوسع من المدخلات الصالحة غير السالبة بسلاسة داخل الدالة الفرعية"
      },
      {
        en: "Returning a narrower more specific subtype of the base return contract safely",
        ar: "إرجاع نوع أكثر تحديداً يندرج بأمان تحت نوع الإرجاع المعرّف في الأب"
      },
      {
        en: "Logging diagnostic latency counters internally without altering domain output guarantees",
        ar: "تسجيل عدادات الأداء داخلياً دون تغيير أي ضمانات أو مخرجات للمنطق الأصلي"
      }
    ],
    explanation: {
      en: "Callers coded to `Base` expect preconditions no stricter and postconditions/invariants at least as strong from any `Subtype`.",
      ar: "الصنف الابن لا يجوز أن يشترط قيوداً أشد ولا أن يضعف ضمانات الإرجاع أو يفاجئ المستدعي بأخطاء جديدة."
    }
  },
  {
    id: "V2-D10E-023",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-lsp-isp-dip",
    domain: "Object-Oriented Programming",
    topic: "SOLID Principles",
    subtopic: "ISP Role Interfaces",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Your notification interface has 9 methods covering Push, SMS, Slack, and Email, yet `EmailAuditService` only needs `sendEmail()`. How does **ISP** fix this?",
      ar: "واجهة إشعارات ضخمة تحوي 9 دوال للبريد والرسائل وSlack، وخدمتك لا تحتاج غير `sendEmail()`. كيف يطبق مبدأ ISP؟"
    },
    correct: {
      en: "Split into small client-focused interfaces (`IEmailSender`, `ISmsSender`)",
      ar: "تقسيمها لواجهات صغيرة مخصصة حسب احتياج العميل (`IEmailSender`)"
    },
    distractors: [
      {
        en: "Leave empty stub methods throwing NotImplementedException across unrelated client implementations",
        ar: "ترك دوال فارغة تطلق استثناء عدم التنفيذ عبر الأصناف غير المعنية بها"
      },
      {
        en: "Merge every notification handler into one singleton class bypassing interfaces completely",
        ar: "دمج كافة معالجات الإشعارات في صنف وحيد ضخم متجاوزاً الواجهات نهائياً"
      },
      {
        en: "Duplicate the monolith class once per microservice copying all nine unused signatures",
        ar: "نسخ الصنف الضخم كما هو داخل كل خدمة صغيرة مع كافة التوقيعات التسعة غير المستخدمة"
      }
    ],
    explanation: {
      en: "ISP prevents rebuilding/redeploying Email consumers whenever SMS gateway parameters evolve.",
      ar: "تجزئة الواجهات تمنع إجبار أي عميل على الاعتماد على دوال لا يستخدمها ولا يعلم عنها."
    }
  },

  // 56. sess-sed-creational-structural (need 1)
  {
    id: "V2-D10E-024",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-creational-structural",
    domain: "Software Engineering",
    topic: "Design Patterns",
    subtopic: "Decorator vs Inheritance Explosion",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why choose the **Decorator Pattern** (e.g., `BufferedStream(GzipStream(FileStream))`) over subclassing (`BufferedGzipEncryptedFileStream`)?",
      ar: "لماذا يفضَّل **نمط Decorator** لتركيب المزايا (`ضغط + تشفير + تخزين مؤقت`) على الوراثة المباشرة؟"
    },
    correct: {
      en: "Composes N behaviors dynamically at runtime avoiding 2^N subclasses",
      ar: "يركّب السلوكيات ديناميكياً وقت التشغيل بدلاً من انفجار 2^N صنفاً فرعياً"
    },
    distractors: [
      {
        en: "Decorator forces all stream features directly into one base abstract constructor signature",
        ar: "يجبر Decorator كافة مزايا التدفقات داخل توقيع مشيّد صنف مجرد واحد"
      },
      {
        en: "Static compile-time inheritance prohibits nesting more than two polymorphic wrappers",
        ar: "تمنع الوراثة الساكنة في وقت الترجمة تغليف أكثر من طبقتين من السلوكيات"
      },
      {
        en: "Decorators bypass interface contracts completely reducing runtime virtual dispatch steps",
        ar: "تتجاوز المزخرفات عقود الواجهات كلياً لتقليص خطوات الاستدعاء الافتراضي"
      }
    ],
    explanation: {
      en: "Wrapping objects implementing the same `Stream` interface stacks features in any order flexibly at runtime.",
      ar: "تغليف الكائنات بالواجهة نفسها يسمح بتكديس الخصائص بالترتيب المطلوب دون تضخم هرمية الوراثة."
    }
  },

  // 57. sess-sed-behavioral-clean (need 2)
  {
    id: "V2-D10E-025",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "Software Engineering",
    topic: "Behavioral Patterns",
    subtopic: "State Pattern Cleanliness",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "An `Order` entity goes through `Draft -> Paid -> Shipped -> Refunded`, each blocking different actions. Which pattern eliminates sprawling `switch (order.status)` blocks?",
      ar: "تمر الطلبية بحالات `مسودة -> مدفوعة -> مشحونة -> مستردة` وتختلف المسموحات في كل حالة. أي نمط يزيل سلاسل `switch` المكررة؟"
    },
    correct: {
      en: "State Pattern delegating transitions to polymorphic state objects",
      ar: "نمط الحالة State Pattern بتفويض كل حالة لصنف مستقل مسؤول عن انتقالاتها"
    },
    distractors: [
      {
        en: "Singleton Pattern sharing one global static transition boolean across all customer orders",
        ar: "نمط Singleton بمشاركة متغير انتقال وحيد ثابت بين كافة طلبات العملاء"
      },
      {
        en: "Flyweight Pattern sharing identical database primary keys among canceled invoice entities",
        ar: "نمط Flyweight بمشاركة المفاتيح الأساسية نفسها بين الفواتير الملغاة"
      },
      {
        en: "Adapter Pattern wrapping SQL transaction blocks inside frontend CSS layout utilities",
        ar: "نمط Adapter بتغليف معاملات SQL داخل أدوات تنسيق الواجهة الأمامية"
      }
    ],
    explanation: {
      en: "Each state class handles allowed actions cleanly and delegates invalid ones instead of repeating switch/if-else across 10 methods.",
      ar: "يحصر State Pattern قواعد كل حالة في صنفها، مما يلغي تشعب الشروط المتكررة مع نمو الحالات."
    }
  },
  {
    id: "V2-D10E-026",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "Software Engineering",
    topic: "Clean Code Judgment",
    subtopic: "YAGNI vs Speculative Abstractions",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When an engineer builds a 4-tier pluggable database-driver factory 'just in case we ever switch away from PostgreSQL in 5 years', which principle is violated?",
      ar: "عندما يبني مطور منظومة مصانع معقدة من 4 طبقات 'فقط تحسباً لتغيير قاعدة البيانات بعد 5 سنوات'، أي مبدأ ينتهكه؟"
    },
    correct: {
      en: "YAGNI ('You Aren't Gonna Need It') / KISS",
      ar: "مبدأ YAGNI (لن تحتاجها غالباً) ومبدأ البساطة KISS"
    },
    distractors: [
      {
        en: "DRY principle because repeating one connection string twice corrupts dependency graphs",
        ar: "مبدأ DRY لأن تكرار نص الاتصال مرتين يفسد رسوم الاعتماديات تلقائياً"
      },
      {
        en: "Single Responsibility Principle demanding every SQL table hold a dedicated abstract factory",
        ar: "مبدأ SRP الذي يشترط لكل جدول قاعدة بيانات مصنعاً مجرداً مستقلاً"
      },
      {
        en: "Arrange-Act-Assert unit testing convention prohibiting direct SQL driver injection cleanly",
        ar: "اصطلاح Arrange-Act-Assert الذي يمنع حقن موجهات القاعدة في الاختبارات"
      }
    ],
    explanation: {
      en: "Speculative complexity slows every current PR for hypothetical requirements; keep interfaces simple and evolve when real need arrives.",
      ar: "التعقيد الاستباقي لمطالب افتراضية يبطئ العمل اليومي؛ ابدأ بسيطاً واجعل البنية مرنة للتطور عند اللزوم."
    }
  },

  // 58. sess-arch-instruction-cycle (need 2)
  {
    id: "V2-D10E-027",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "Load-Store RISC Architecture",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why do RISC ISAs (`ARM64` / `RISC-V`) follow a strict **Load-Store Architecture**?",
      ar: "لماذا تتبع معماريات RISC (مثل ARM و RISC-V) تصميم **Load-Store Architecture** الصارم؟"
    },
    correct: {
      en: "Only LOAD/STORE touch RAM while ALU ops act strictly on fast registers",
      ar: "فقط تعليمات Load/Store تصل للذاكرة؛ وعمليات ALU تعمل على السجلات فقط"
    },
    distractors: [
      {
        en: "It bans register allocation completely forcing every arithmetic sum onto DRAM bus cycles",
        ar: "تمنع حجز السجلات كلياً مجبرةً كل عملية جمع على عبور ناقل الذاكرة"
      },
      {
        en: "Every instruction varies arbitrarily from 1 to 15 bytes squeezing CISC microcode ROMs",
        ar: "يتراوح طول كل تعليمة عشوائياً بين بايت و15 بايت لتقليص ذاكرة التحكم"
      },
      {
        en: "Load-Store designs prevent hardware pipelines from decoding instructions across clock cycles",
        ar: "يمنع تصميم Load-Store خطوط الأنابيب من فك شفرة التعليمات عبر الدورات"
      }
    ],
    explanation: {
      en: "Fixed-width 32-bit instructions operating strictly on registers keep instruction decoding and pipelining blazingly fast and uniform.",
      ar: "فصل حسابات السجلات السريعة عن القراءة/الكتابة للذاكرة يبسط فك الشفرة ويسرّع خط الأنابيب."
    }
  },
  {
    id: "V2-D10E-028",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-instruction-cycle",
    domain: "Operating Systems",
    topic: "CPU Architecture",
    subtopic: "ISA vs Microarchitecture",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Intel Core Ultra and AMD Ryzen both execute the same `x86-64` binaries cleanly despite different internal caches and pipelines. Which abstraction enables this?",
      ar: "يشغّل معالجا Intel و AMD البرامج التنفيذية نفسها (`x86-64`) رغم اختلاف بناهما الداخلية. ما التجريد الذي يحقق ذلك؟"
    },
    correct: {
      en: "Instruction Set Architecture (ISA) separating contract from microarchitecture",
      ar: "معمارية طقم التعليمات ISA التي تفصل العقد البرمجي عن التصميم الداخلي"
    },
    distractors: [
      {
        en: "Hardware Translation Lookaside Buffer rewriting ELF machine opcodes dynamically at boot",
        ar: "ذاكرة TLB التي تعيد كتابة رموز الآلة في الملفات التنفيذية لحظة الإقلاع"
      },
      {
        en: "Identical physical silicon transistor layouts mandated by POSIX operating system rules",
        ar: "تصاميم الترانزستورات الفيزيائية المتطابقة التي يفرضها معيار POSIX"
      },
      {
        en: "Ahead-of-time JavaScript bytecode interpretation inside CPU Microcode control ROMs",
        ar: "ترجمة شفرة JavaScript المسبقة داخل وحدات تحكم المعالج المصغرة"
      }
    ],
    explanation: {
      en: "The ISA defines the programmer-visible opcodes, registers, and semantics; each CPU vendor implements a distinct faster microarchitecture underneath.",
      ar: "ISA هي العقد المشترك بين المترجم والعتاد، بينما يتنافس المصنعون في تسريع المعمارية الدقيقة أسفلها."
    }
  },

  // 59. sess-arch-memory-cache (need 2)
  {
    id: "V2-D10E-029",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Programming Fundamentals",
    topic: "Memory & Cache Hierarchy",
    subtopic: "False Sharing on Multi-Core",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "Two threads on separate cores increment unrelated variables `counters[0]` and `counters[1]` tightly, yet scale terribly due to **False Sharing**. Why?",
      ar: "خيطان على نواتين يزيدان عنصرين منفصلين `counters[0]` و `counters[1]` فيتساقط الأداء بسبب **False Sharing**، لماذا؟"
    },
    correct: {
      en: "Both variables share one 64-byte cache line bouncing MESI ownership",
      ar: "يقع المتغيران في سطر كاش 64-بايت نفسه فتتقاذف النواتان ملكيته باستمرار"
    },
    distractors: [
      {
        en: "Hardware locks entire DRAM virtual memory tables whenever adjacent integer indices update",
        ar: "يقفل العتاد جداول الذاكرة الافتراضية كاملةً متى حُدّث فهران متجاوران"
      },
      {
        en: "C++ atomics convert non-contiguous heap objects automatically into single sequential mutexes",
        ar: "تحول العمليات الذرية الكائنات المتفرقة تلقائياً إلى قفل تتابعي وحيد"
      },
      {
        en: "Branch predictors stall instruction queues whenever thread array indexes stay strictly even",
        ar: "تُعطل متوقعات الفروع الطوابير متى ظلت فهارس مصفوفة الخيوط زوجية"
      }
    ],
    explanation: {
      en: "Cache coherence operates per 64B cache line, not per variable; pad per-thread accumulators (`alignas(64)`) to stop cache-line ping-pong.",
      ar: "تُدار صلاحية الكاش على مستوى سطر 64 بايت؛ الفصل بمحاذاة `alignas(64)` يوقف تنافس النواتين."
    }
  },
  {
    id: "V2-D10E-030",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Programming Fundamentals",
    topic: "Memory & Cache Hierarchy",
    subtopic: "Inclusive vs Temporal Locality",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Keeping loop counter `i` and running sum `acc` hot repeatedly in CPU registers / L1 cache exploits which type of Locality?",
      ar: "إبقاء عداد الحلقة والمجموع في السجلات وكاش L1 أثناء الدوران المتكرر يستثمر أي نوع من المحلية؟"
    },
    correct: {
      en: "Temporal Locality (same address reused closely in time)",
      ar: "المحلية الزمنية Temporal Locality (تكرار استخدام الموقع نفسه قريباً في الزمن)"
    },
    distractors: [
      {
        en: "Spatial Locality shifting instruction decoders across dispersed virtual heap segments",
        ar: "المحلية المكانية التي تنقل فاك الشفرة عبر مقاطع كومة متباعدة افتراضياً"
      },
      {
        en: "Write-Through persistence flushing registers into SSD swap pages after every summation",
        ar: "الكتابة المباشرة التي تفرغ السجلات في قرص التبديل بعد كل عملية جمع"
      },
      {
        en: "NUMA Interconnect Coherence duplicating stack integers across distant sockets preemptively",
        ar: "اتساق NUMA الذي ينسخ متغيرات المكدس استباقياً عبر المقابس المتباعدة"
      }
    ],
    explanation: {
      en: "Temporal locality means recently accessed data/instructions are likely needed again soon; Spatial locality favors nearby addresses.",
      ar: "المحلية الزمنية تعني الرجوع السريع لنفس البيان، بينما المحلية المكانية تعني طلب البيانات المجاورة له."
    }
  },

  // 60. sess-arch-pipelining-hazards (need 2)
  {
    id: "V2-D10E-031",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Pipeline Misprediction Flush",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In a modern 14-stage deep CPU pipeline, what expensive penalty hits when the Branch Predictor guesses the wrong `if` target?",
      ar: "في معالج ذي خط أنابيب عميق من 14 مرحلة، ما الكلفة العالية التي تقع عندما يخطئ متوقع الفروع في تخمين مسار `if`؟"
    },
    correct: {
      en: "Speculative wrong-path stages flush, wasting ~14+ cycles refilling",
      ar: "تفريغ كافة المراحل التي نفذت المسار الخاطئ وإضاعة ~14+ دورة لإعادة الملء"
    },
    distractors: [
      {
        en: "Hardware drops the running thread straight into kernel mode killing process memory safely",
        ar: "يسقط العتاد الخيط إلى وضع النواة منهياً ذاكرة العملية بأمان تام"
      },
      {
        en: "The OS disables branch execution permanently dropping the thread onto idle spinlocks",
        ar: "يعطّل النظام تنفيذ التفرعات نهائياً محيلاً الخيط إلى أقفال الانتظار"
      },
      {
        en: "ALU execution stages bypass Instruction Fetch reading opcodes directly off NVMe swap",
        ar: "تتجاوز وحدة الحساب جلب التعليمات وتقرأها مباشرةً من ذاكرة التبديل"
      }
    ],
    explanation: {
      en: "Deeper pipelines boost clock frequency yet amplify Branch Misprediction flush penalties, making BTB/TAGE predictors critical.",
      ar: "كلما زاد عمق الخط زادت الخسارة عند فشل التخمين، لذا تعتمد المعالجات على متنبئات دقيقة."
    }
  },
  {
    id: "V2-D10E-032",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-pipelining-hazards",
    domain: "Operating Systems",
    topic: "Pipelining & Hazards",
    subtopic: "Out-of-Order vs False Name Dep",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In modern Out-of-Order superscalar CPUs, how does **Register Renaming** eliminate false WAW and WAR hazards?",
      ar: "في المعالجات الحديثة ذات التنفيذ خارج الترتيب، كيف يقضي **تغيير أسماء السجلات (Register Renaming)** على مخاطر WAW و WAR الزائفة؟"
    },
    correct: {
      en: "Maps architectural names onto a larger physical pool, breaking reuse ties",
      ar: "ربط أسماء السجلات بعدد أكبر من السجلات الفيزيائية لفصل التبعيات الزائفة"
    },
    distractors: [
      {
        en: "Forces compiler passes strictly into emitting single-register RISC-V assembly sequences",
        ar: "يُلزم المترجم بإصدار سلاسل تجميعية تستخدم سجلاً وحيداً فقط طوال التنفيذ"
      },
      {
        en: "Halts pipeline instruction dispatch completely until every older branch retires cleanly",
        ar: "يوقف تمرير التعليمات كلياً حتى تتقاعد كل تعليمات التفرع الأقدم تماماً"
      },
      {
        en: "Duplicates L1 cache physical ways per clock edge discarding hardware forwarding buses",
        ar: "يضاعف مسارات كاش L1 مع كل نبضة ساعة معطلاً نواقل التمرير المباشر"
      }
    ],
    explanation: {
      en: "Because `WAW` and `WAR` only arise from reusing the same architectural name (`R1`), renaming to fresh physical registers unlocks parallel execution.",
      ar: "المخاطر الزائفة تنشأ فقط من إعادة استخدام الاسم نفسه؛ تخصيص سجل فيزيائي خفي لكل كتابة يحرر التوازي."
    }
  },

  // 61. sess-oop-abstract-classes (need 2)
  {
    id: "V2-D10E-033",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Concrete Default Hooks",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Inside an abstract base class `Exporter`, what combination of concrete and abstract methods defines a clean Template Method workflow?",
      ar: "داخل الصنف المجرد `Exporter`، كيف يُصمم نمط Template Method باستخدام دوال ملموسة ومجردة؟"
    },
    correct: {
      en: "Final `export()` skeleton calling abstract subclass steps cleanly",
      ar: "دالة `export()` ثابتة تنظم الخطوات وتستدعي خطوات فرعية مجردة"
    },
    distractors: [
      {
        en: "Mark the top workflow method pure virtual so subclasses rewrite identical boilerplate loops",
        ar: "جعل دالة سير العمل الرئيسية مجردة لتعيد كل الأصناف الفرعية كتابة الهيكل نفسه"
      },
      {
        en: "Instantiate `new Exporter()` inside base constructors to bypass runtime subclass resolution",
        ar: "إنشاء كائن من الصنف المجرد مباشرةً داخل الباني لتجاوز التعدد الشكلي"
      },
      {
        en: "Forbid private fields in abstract bases forcing callers to mutate global state arrays",
        ar: "منع الحقول الخاصة في الصنف المجرد لإجبار المستدعين على استخدام مصفوفات عامة"
      }
    ],
    explanation: {
      en: "The base class owns the invariant sequence (open -> format -> flush -> close) while deferring `format()` to concrete subclasses.",
      ar: "يثبت الأب التسلسل الثابت للخوارزمية ويترك فقط الخطوات المتغيرة للأصناف الوارثة."
    }
  },
  {
    id: "V2-D10E-034",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Base Constructor Invocation Order",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "When instantiating concrete subclass `new PdfReport()` extending abstract class `BaseReport`, in what order do their constructors execute?",
      ar: "عند إنشاء كائن من صنف ملموس `PdfReport` يرث من صنف مجرد `BaseReport`، بأي ترتيب يعمل المشيّدان؟"
    },
    correct: {
      en: "Abstract base `BaseReport()` runs first, then `PdfReport()`",
      ar: "يعمل مشيّد الأب المجرد `BaseReport()` أولاً ثم مشيّد `PdfReport()`"
    },
    distractors: [
      {
        en: "Only `PdfReport()` runs since abstract base classes cannot be instantiated with `new`",
        ar: "يعمل `PdfReport()` وحده فقط لأن الأصناف المجردة لا تقبل الاستنساخ بـ `new`"
      },
      {
        en: "`PdfReport()` completes entirely before base shared instance fields initialize afterwards",
        ar: "يكتمل مشيّد الابن كلياً أولاً ثم تُهيّأ حقول الأب المشتركة بعده لاحقاً"
      },
      {
        en: "Compilers reject constructors inside abstract classes at syntax parse time automatically",
        ar: "يرفض المترجم وجود أي مشيّدات داخل الأصناف المجردة وقت التحليل النحوي"
      }
    ],
    explanation: {
      en: "Shared inherited invariants and `BaseReport` fields must initialize cleanly before `PdfReport`'s own constructor executes.",
      ar: "تهيئة حالة الأب أولاً تضمن سلامة الحقول الموروثة قبل بدء منطق مشيّد الابن."
    }
  },

  // 62. sess-oop-interfaces-contracts (need 2)
  {
    id: "V2-D10E-035",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces & Contracts",
    subtopic: "Avoiding Leaky Abstractions",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why does returning a raw `SqlDataReader` or PostgreSQL exception code from an `IUserRepository` interface create a **Leaky Abstraction**?",
      ar: "لماذا يسبب إرجاع `SqlDataReader` أو رموز خطأ Postgres من واجهة `IUserRepository` **تجريداً متسرباً (Leaky Abstraction)**؟"
    },
    correct: {
      en: "Exposes storage driver internals forcing callers to couple to SQL details",
      ar: "يكشف تفاصيل مشغّل القاعدة الداخلي ويجبر المنادي على الارتباط بـ SQL"
    },
    distractors: [
      {
        en: "Interfaces prohibit async Tasks or generic domain return lists under strict OOP rules",
        ar: "تمنع الواجهات الدوال غير المتزامنة أو القوائم العامة وفق قواعد البرمجة الكائنية"
      },
      {
        en: "Returning clean domain DTO models breaks Dependency Inversion across service boundaries",
        ar: "إرجاع نماذج مجال نظيفة يكسر مبدأ عكس الاعتمادية عبر حدود الخدمات"
      },
      {
        en: "Data readers automatically close network connection sockets prior to interface polymorphism",
        ar: "تغلق قارئات البيانات مقابس الشبكة تلقائياً قبل عمل التعدد الشكلي"
      }
    ],
    explanation: {
      en: "A clean Port/Interface expresses domain concepts (`User?`, `FindByIdAsync`) so callers stay blind to whether storage is Postgres, Redis, or InMemory.",
      ar: "الواجهة الجيدة تعبر بلغة المجال لا بلغة المحرك، وإلا تعذر تبديل قاعدة البيانات أو محاكاتها في الاختبار."
    }
  },
  {
    id: "V2-D10E-036",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces & Contracts",
    subtopic: "Composition Over Inheritance",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When modeling abilities shared across unrelated types (`User`, `Document`, `Notification`), why favor implementing `ISerializable` interface + composition over deep inheritance?",
      ar: "عند مشاركة قدرات بين أصناف غير مترابطة (`مستخدم`, `مستند`, `إشعار`)، لماذا تفضل الواجهات والتركيب على الوراثة العميقة؟"
    },
    correct: {
      en: "Interfaces model 'can-do' capabilities across disjoint trees safely",
      ar: "تمثل الواجهات قدرات 'يمكنه فعل كذا' عبر أنواع غير متقاربة بأمان"
    },
    distractors: [
      {
        en: "Deep single inheritance merges separate business behaviors automatically without coupling",
        ar: "تدمج الوراثة العميقة السلوكيات المنفصلة تلقائياً دون أي اقتران أو تعارض"
      },
      {
        en: "Composition disables garbage collection cleanups on injected collaborator field pointers",
        ar: "يعطّل التركيب تنظيف الذاكرة الحرة لمؤشرات الكائنات المحقونة"
      },
      {
        en: "Interfaces guarantee shared mutable instance state arrays across unrelated concrete peers",
        ar: "تضمن الواجهات مشاركة مصفوفات حالة قابلة للتعديل بين أصناف متباعدة"
      }
    ],
    explanation: {
      en: "Inheritance locks tight 'is-a' taxonomy; interfaces attach orthogonal roles (`ILogger`, `IComparable`) cleanly without rigid parent coupling.",
      ar: "الوراثة تحصر الشجرة في علاقة 'هو نوع من'، بينما تضيف الواجهات قدرات مرنة لأي صنف."
    }
  },

  // 63. sess-hp-binary-heap (need 2)
  {
    id: "V2-D10E-037",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Binary Heaps",
    subtopic: "Parent Index Formula",
    difficulty: "easy",
    type: "code-output",
    slotIndex: 0,
    question: {
      en: "In a 0-indexed Binary Heap array, node `i` has `i = 13`. What exact array index holds `node 13`'s Parent and Left Child?",
      ar: "في مصفوفة كومة ثنائية تبدأ من الفهرس `0`، ما فهرس الأب والابن الأيسر للعقدة عند الفهرس `13`؟"
    },
    correct: {
      en: "Parent = 6 (`floor((13-1)/2)`), Left = 27 (`2*13 + 1`)",
      ar: "الأب = 6 (`(13-1)/2`)، والابن الأيسر = 27 (`2*13 + 1`)"
    },
    distractors: [
      {
        en: "Parent = 7 (`ceil(13/2)`), Left Child = 26 (`2 * 13`) inside standard contiguous slots",
        ar: "الأب = 7 (`ceil(13/2)`) والابن الأيسر = 26 (`2 * 13`) في الفهرسة الصفرية"
      },
      {
        en: "Parent = 6 and Left Child = 28 because odd nodes always skip even left-slot pairs",
        ar: "الأب = 6 والابن الأيسر = 28 لأن العقد الفردية تتخطى الخانات الزوجية دائماً"
      },
      {
        en: "Parent = 12 and Left Child = 14 since heaps store sorted inorder elements adjacently",
        ar: "الأب = 12 والابن الأيسر = 14 لأن الأكوام ترتب العناصر تتابعياً بتجاور مباشر"
      }
    ],
    explanation: {
      en: "In 0-indexed heaps: `parent(i) = floor((i-1)/2)`, `left(i) = 2i + 1`, `right(i) = 2i + 2`.",
      ar: "في الكومة ذات البداية 0: الأب `(i-1)/2` والأيسر `2i+1` والأيمن `2i+2`."
    }
  },
  {
    id: "V2-D10E-038",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Binary Heaps",
    subtopic: "SecondSmallest Location",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a distinct-element Min-Heap with `N >= 3` elements, where MUST the **2nd smallest** element reside?",
      ar: "في كومة صغرى عناصرها مختلفة وعددها `N >= 3`، أين يجب أن يقع **ثاني أصغر** عنصر بالضرورة؟"
    },
    correct: {
      en: "Either index 1 or index 2 (one of root's two children)",
      ar: "إما في الفهرس 1 أو الفهرس 2 (أحد ابني الجذر المباشرين)"
    },
    distractors: [
      {
        en: "Always at index 1 strictly because left heap children hold smaller priorities than right peers",
        ar: "دائماً في الفهرس 1 حصراً لأن الابن الأيسر أصغر من الابن الأيمن دائماً"
      },
      {
        en: "At any arbitrary leaf slot across `floor(N/2) .. N - 1` depending on recent pushes",
        ar: "في أي ورقة عشوائية ضمن النصف الثاني من المصفوفة تبعاً لآخر عمليات الإدراج"
      },
      {
        en: "Always at index 2 assuming balanced subtree rotations enforce left > right ordering",
        ar: "دائماً في الفهرس 2 بافتراض أن الدورانات تفرض كون اليسار أكبر من اليمين"
      }
    ],
    explanation: {
      en: "Every deeper descendant (`idx >= 3`) is strictly greater than its parent (`idx 1 or 2`), so the 2nd smallest must be one of root's immediate children.",
      ar: "أي عقدة في مستوى أعمق تكون أكبر من أبيها الموجود عند 1 أو 2، لذا ثاني أصغر قيمة حتماً أحدهما."
    }
  },

  // 64. sess-hp-build-priority-queue (need 2)
  {
    id: "V2-D10E-039",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Priority Queues",
    subtopic: "Leaf Indices Skip in Heapify",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In Floyd's `buildHeap(arr, N)` on a 0-indexed array, why does the `for` loop start `siftDown(i)` at `floor(N / 2) - 1` rather than `N - 1`?",
      ar: "في خوارزمية `buildHeap` على مصفوفة صفرية الفهرسة بطول `N`، لماذا تبدأ الحلقة من `N/2 - 1` وليس من `N - 1`؟"
    },
    correct: {
      en: "Indices >= N/2 are leaves (trivial 1-node valid heaps already)",
      ar: "العناصر من N/2 فصاعداً هي أوراق لا تملك أبناء وتُعد أكواماً صالحة أصلاً"
    },
    distractors: [
      {
        en: "Odd leaf slots above N/2 fail arithmetic integer shifts causing negative array bounds errors",
        ar: "تفشل الفهارس الورقية فوق N/2 في الإزاحات الصحيحة فتتعدى حدود المصفوفة سلباً"
      },
      {
        en: "Floyd's algorithm drops the upper half of raw items directly to preserve O(log N) runtime",
        ar: "تتجاهل خوارزمية فلويد النصف الأعلى من العناصر للحفاظ على زمن O(log N)"
      },
      {
        en: "Nodes above N/2 hold temporary min-max median pivots reserved strictly for Heap Sort",
        ar: "تحمل العقد فوق N/2 محاور وسيط مؤقتة محجوزة لفرز الكومة فقط"
      }
    ],
    explanation: {
      en: "Leaves have no children (`2i + 1 >= N`), so calling `siftDown` on leaves is a no-op; starting at the last internal node saves half the iterations.",
      ar: "الأوراق بلا أبناء فلا حاجة لخفضها؛ البدء بآخر عقدة داخلية يوفر نصف التكرارات ويحقق زمن O(N)."
    }
  },
  {
    id: "V2-D10E-040",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Priority Queues",
    subtopic: "Merge K Sorted Lists",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "You need to merge `K` sorted streams totaling `N` items into one sorted stream cleanly. What complexity does a Min-Heap of size `K` achieve?",
      ar: "لدمج `K` قوائم مرتبة تحوي إجمالاً `N` عنصر في قائمة مرتبة واحدة، ما التعقيد المحقق بكومة صغرى حجمها `K`؟"
    },
    correct: {
      en: "O(N log K) time and O(K) extra heap space",
      ar: "زمن O(N log K) ومساحة كومة إضافية O(K) فقط"
    },
    distractors: [
      {
        en: "O(N log N) minimum space copying all N stream elements inside the heap beforehand",
        ar: "O(N log N) مع إلزام نسخ جميع العناصر N داخل الكومة منذ البداية"
      },
      {
        en: "O(N * K) time identical to scanning all K array heads sequentially at every pop step",
        ar: "زمن O(N * K) مساوٍ لفحص رؤوس القوائم التسلسلي في كل خطوة سحب"
      },
      {
        en: "O(K log N) space allocating balanced Red-Black index maps per incoming stream cursor",
        ar: "مساحة O(K log N) لحجز خرائط Red-Black لكل مؤشر تدفق قادم"
      }
    ],
    explanation: {
      en: "Keep strictly the 1 smallest head element per list (K entries total) in a Min-Heap: each of N pops/pushes costs O(log K).",
      ar: "نضع رأس كل قائمة فقط في الكومة (الحجم K دائماً)، وبذلك تكلف كل إزالة وإدخال O(log K)."
    }
  },

  // 65. sess-hp-heapsort-tries (need 2)
  {
    id: "V2-D10E-041",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Algorithms",
    topic: "Heapsort & Tries",
    subtopic: "HeapSort Uses Max-Heap Ascending",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does ascending in-place **Heapsort** build a **Max-Heap** rather than a **Min-Heap**?",
      ar: "لماذا يبني فرز الكومة التصاعدي (In-place ascending **Heapsort**) **كومة عظمى Max-Heap** وليس كومة صغرى؟"
    },
    correct: {
      en: "Puts largest at root 0 so swapping to sorted tail frees the end in-place",
      ar: "تضع الأكبر في الجذر 0 ليتبدل مع نهاية المصفوفة فيترتب الذيل تصاعدياً مكانياً"
    },
    distractors: [
      {
        en: "Building a bottom-up Min-Heap takes O(N log N) time whereas Max-Heapify builds in O(N)",
        ar: "بناء الكومة الصغرى يأخذ O(N log N) بينما تُبنى العظمى في O(N) فقط"
      },
      {
        en: "Min-Heaps forbid swapping element `[0]` with shrinking array tails due to negative indices",
        ar: "تمنع الكومة الصغرى تبديل العنصر الصفر مع ذيل المصفوفة المتقلص"
      },
      {
        en: "Max-Heaps guarantee stable sort ordering keeping equal keys identically aligned throughout",
        ar: "تضمن الكومة العظمى استقرار الفرز بحفظ ترتيب العناصر المتساوية تماماً"
      }
    ],
    explanation: {
      en: "Swapping max root[0] to `arr[end]` fixes the sorted suffix backward from `n-1` down to `0` using O(1) extra space.",
      ar: "نقل أكبر عنصر للنهاية يبني المقطع المرتب من الخلف للأمام دون مصفوفة مساعدة؛ أما الكومة الصغرى فتعكس المصفوفة أو تستلزم عكسها لاحقاً."
    }
  },
  {
    id: "V2-D10E-042",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Algorithms",
    topic: "Heapsort & Tries",
    subtopic: "Trie Lookup vs Word Length",
    difficulty: "easy",
    type: "complexity",
    slotIndex: 1,
    question: {
      en: "In an English-lowercase Trie storing `N = 1,000,000` words, what determines the lookup time for word `w` of length `L`?",
      ar: "في شجرة Trie لحروف إنجليزية تخزن `1,000,000` كلمة، علامَ يعتمد زمن البحث عن كلمة طولها `L`؟"
    },
    correct: {
      en: "O(L) word length, independent of dictionary size N",
      ar: "يعتمد على طول الكلمة O(L) فقط، مستقلاً عن عدد كلمات القاموس N"
    },
    distractors: [
      {
        en: "O(log N) binary comparisons down balanced sibling linked lists at each node depth",
        ar: "O(log N) من المقارنات الثنائية عبر قوائم الإخوة المتوازنة في كل عمق"
      },
      {
        en: "O(N / 26) prefix fanout scans checking every stored suffix string against the root",
        ar: "O(N / 26) لفحص البادئات بمقارنة كل لاحقة مخزنة عند الجذر"
      },
      {
        en: "O(L * N) pointer traversals whenever multiple strings share long identical root prefixes",
        ar: "O(L * N) تتبع مؤشرات متى اشتركت نصوص كثيرة في بادئات متطابقة"
      }
    ],
    explanation: {
      en: "Walking 1 child edge per character finishes in <= L hops cleanly whether N is 100 or 100 million words (no hash collisions either).",
      ar: "تنتقل خطوة لكل حرف فقط فتنتهي في `O(L)` أياً كان حجم القاموس `N`."
    }
  },

  // 66. sess-os-intro-purpose (need 2)
  {
    id: "V2-D10E-043",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Convenience & Efficiency Roles",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does an Operating System fulfill BOTH user convenience and hardware efficiency simultaneously?",
      ar: "كيف يحقق نظام التشغيل معاً سهولة الاستخدام للمطور وكفاءة استغلال العتاد؟"
    },
    correct: {
      en: "Exposes clean abstractions (files/sockets) while scheduling & isolating devices",
      ar: "يوفّر تجريدات مريحة كالملفات بينما يوزع العتاد ويعزل العمليات بأمان"
    },
    distractors: [
      {
        en: "Allows every application raw direct I/O port writes eliminating all kernel driver abstraction",
        ar: "يسمح لكل تطبيق بالكتابة الخام المباشرة لمنافذ العتاد مع إلغاء تجريدات النواة"
      },
      {
        en: "Recompiles all desktop applications daily from source code optimizing register pins cleanly",
        ar: "يعيد بناء كافة البرامج يومياً من الشيفرة المصدرية لتحسين تثبيت السجلات"
      },
      {
        en: "Locks physical RAM exclusively to one active desktop window blocking background threads",
        ar: "يقفل الذاكرة الفيزيائية حصراً لنافذة واحدة نشطة مانعاً عمل أي خيوط خلفية"
      }
    ],
    explanation: {
      en: "User programs use high-level syscalls (`open/send`), while the kernel multiplexes CPU, RAM, and disks fairly & safely.",
      ar: "يخفي النظام تعقيد الأقراص والمعالجات خلف واجهات قياسية ويدير التقاسم الآمن بين الجميع."
    }
  },
  {
    id: "V2-D10E-044",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-purpose",
    domain: "Operating Systems",
    topic: "OS Fundamentals",
    subtopic: "Kernel Image Boot Load",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "During computer startup, what role does the **Bootloader** (e.g., GRUB / Windows Boot Manager) perform right after UEFI/BIOS hardware checks?",
      ar: "أثناء إقلاع الحاسوب، ما وظيفة **محمّل الإقلاع (Bootloader)** بعد فحص UEFI/BIOS للعتاد؟"
    },
    correct: {
      en: "Loads the OS kernel into RAM and jumps CPU execution to it",
      ar: "يحمل نواة نظام التشغيل من القرص إلى الذاكرة RAM ويسلّمها التنفيذ"
    },
    distractors: [
      {
        en: "Compiles user graphical desktop drivers dynamically inside BIOS flash EEPROM chips",
        ar: "يترجم مشغلات الواجهة الرسومية ديناميكياً داخل رقاقة BIOS flash"
      },
      {
        en: "Authenticates every internet web cookie before user application login windows appear",
        ar: "يتحقق من كافة ملفات تعريف الويب عبر الإنترنت قبل ظهور شاشة تسجيل الدخول"
      },
      {
        en: "Allocates all page swap files permanently inside L1 CPU instruction cache registers",
        ar: "يخصص ملفات التبديل نهائياً داخل سجلات كاش تعليمات المعالج L1"
      }
    ],
    explanation: {
      en: "UEFI initializes hardware and starts the bootloader, which loads the OS kernel + initramfs into memory and hands off execution.",
      ar: "ينقل محمّل الإقلاع النواة للذاكرة لتتولى تهيئة المشغلات وبدء العمليات."
    }
  },

  // 67. sess-os-intro-modes-syscalls (need 1)
  {
    id: "V2-D10E-045",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-modes-syscalls",
    domain: "Operating Systems",
    topic: "Modes & System Calls",
    subtopic: "Copy_from_user Buffer Validation",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why MUST the kernel validate pointers passed by User Mode inside `write(fd, userBuf, count)` instead of trusting `userBuf` directly?",
      ar: "لماذا تتحقق النواة بصرامة من المؤشر `userBuf` القادم من وضع المستخدم في `write()` قبل قراءته؟"
    },
    correct: {
      en: "Prevents user programs reading/corrupting privileged kernel RAM addresses",
      ar: "منع البرامج من خداع النواة لقراءة أو إتلاف عناوين ذاكرة النواة المحمية"
    },
    distractors: [
      {
        en: "User-space string buffers use little-endian UTF-16 encoding incompatible with disk drivers",
        ar: "تستخدم نصوص المستخدم ترميز UTF-16 غير المتوافق إطلاقاً مع مشغلات الأقراص"
      },
      {
        en: "System call wrappers pass arrays purely inside 8-bit hardware register strings directly",
        ar: "تمرر أغلفة نداء النظام المصفوفات حصراً عبر سجلات عتاد من 8 بت مباشرةً"
      },
      {
        en: "Hardware CPU traps zero out user heap buffers whenever interrupts trigger ring changes",
        ar: "تصفر مصائد المعالج كومة المستخدم كلما غيرت المقاطعة حلقة الصلاحيات"
      }
    ],
    explanation: {
      en: "Since kernel Ring 0 can access all RAM, failing to check `userBuf < TASK_SIZE` lets malicious code steal/overwrite kernel secrets via syscalls (`copy_from_user`).",
      ar: "في وضع النواة تكون الذاكرة كلها مكشوفة، فبدون فحص حدود عنوان المستخدم سيسرب نداء النظام أسرار النواة."
    }
  },

  // 68. sess-os-intro-kernel-designs (need 2)
  {
    id: "V2-D10E-046",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "Microkernel Safety Tradeoff",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why are certified safety-critical avionics & medical OSes (`seL4` / `QNX`) frequently built as **Microkernels** despite IPC latency?",
      ar: "لماذا تُبنى أنظمة الطيران والطب الحرجة (`seL4 / QNX`) غالباً بنواة **Microkernel** رغم عبء تواصل IPC؟"
    },
    correct: {
      en: "Tiny trusted core shrinks kernel bug surface; crashed drivers restart cleanly",
      ar: "صغر حجم النواة الموثوقة يقلص الثغرات، وتعطل المشغلات لا يسقط النظام"
    },
    distractors: [
      {
        en: "Microkernels bundle GUI desktop compositors and database engines directly inside Ring 0",
        ar: "تدمج النواة المجهرية الواجهة الرسومية ومحركات البيانات مباشرةً داخل الحلقة صفر"
      },
      {
        en: "IPC message passing outperforms monolithic direct C function pointer calls on every syscall",
        ar: "يتفوق تمرير رسائل IPC سرعةً على استدعاء دوال C المباشرة في النواة المتكاملة"
      },
      {
        en: "Pure Microkernels avoid virtual memory hardware MMUs allowing raw single-ring execution",
        ar: "تستغني النواة المجهرية عن وحدة الذاكرة الافتراضية MMU لتشغيل موحد السرعة"
      }
    ],
    explanation: {
      en: "Formal verification of ~10k lines (`seL4`) is mathematically feasible vs 30M lines of monolithic kernel drivers in Linux.",
      ar: "عزل التعريفات كعمليات مستخدم يمكّن إثبات صواب النواة الصغيرة رياضياً ويمنع انهياراً شاملاً من عطل تعريف."
    }
  },
  {
    id: "V2-D10E-047",
    unitId: "unit-os-intro-architecture",
    sessionId: "sess-os-intro-kernel-designs",
    domain: "Operating Systems",
    topic: "Kernel Architecture",
    subtopic: "LKM Ring Execution",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When Linux loads a third-party GPU or NVMe driver as a `.ko` Loadable Kernel Module, what protection isolates that module from corrupting core kernel memory?",
      ar: "عندما يحمّل Linux مشغلاً كـ وحدة نواة قابلة للتحميل `.ko`، ما الحماية التي تمنعه من إتلاف ذاكرة النواة؟"
    },
    correct: {
      en: "None in hardware - modules run inside privileged Ring 0 address space",
      ar: "لا حماية عتادية؛ الوحدة تعمل داخل فضاء و امتيازات النواة Ring 0 نفسها"
    },
    distractors: [
      {
        en: "Each LKM gets isolated cleanly behind separate user-space MMU page tables automatically",
        ar: "تحصل كل وحدة نواة محملة على جدول صفحات معزول في وضع المستخدم تلقائياً"
      },
      {
        en: "Kernel switches cleanly via IPC pipes before calling any loaded module function pointer",
        ar: "تمر النواة عبر أنابيب IPC قبل استدعاء أي مؤشر دالة داخل الوحدة المحملة"
      },
      {
        en: "The CPU executes dynamically loaded modules purely inside Ring 3 sandbox traps",
        ar: "يشغّل المعالج الوحدات المحملة حصراً داخل قيود وضع المستخدم في الحلقة الثالثة"
      }
    ],
    explanation: {
      en: "LKMs offer modularity & smaller boot images cleanly, yet a null pointer bug inside an `.ko` module still crashes the whole Monolithic kernel.",
      ar: "الوحدات القابلة للتحميل تسهل الصيانة دون إعادة بناء النواة، لكنها تملك صلاحيات النواة الكاملة داخل Ring 0."
    }
  },

  // 69. sess-os-sync-critical-section (need 2)
  {
    id: "V2-D10E-048",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Critical Section",
    subtopic: "Missing Mutual Exclusion Consequence",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Thread A reads `bal = 500`, gets preempted; Thread B adds `100` writing `600`; Thread A resumes adding `50` overwriting `550`! What concurrency anomaly occurred?",
      ar: "قرأ الخيط A قيمة `500` ثم توقف؛ وأضاف B مئة فكتب `600`؛ ثم أكمل A وكتب `550`! ما خطأ التزامن الحاصل؟"
    },
    correct: {
      en: "Lost Update Race Condition (check-and-write was non-atomic)",
      ar: "سباق تحديث ضائع (Lost Update Race Condition) لعدم ذرية القراءة والتعديل"
    },
    distractors: [
      {
        en: "Coffman Circular Wait Deadlock freezing both threads permanently on shared lock A",
        ar: "اختناق دائري وفق شروط كوفمان جمّد الخيطين للأبد على قفل مشترك"
      },
      {
        en: "Starvation Violation holding Thread A outside the Ready Queue forever cleanly",
        ar: "تجويع حاد أبقى الخيط A خارج طابور الجاهزية طوال فترة التشغيل"
      },
      {
        en: "CPU Branch Misprediction flushing both hardware cache lines back to disk swap",
        ar: "إخفاق توقع فرع فرّغ خطي كاش المعالج معاً نحو قرص التبديل"
      }
    ],
    explanation: {
      en: "Read-modify-write splits into separate machine instructions unless guarded inside a Mutual Exclusion lock or hardware atomic (`fetch_add`).",
      ar: "تداخل خطوات القراءة والجمع والكتابة بين خيطين دون حماية أضاع إضافة الخيط B نهائياً."
    }
  },
  {
    id: "V2-D10E-049",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-critical-section",
    domain: "Operating Systems",
    topic: "Critical Section",
    subtopic: "Strict Alternation Progress Violation",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In a naive two-thread `turn` lock (`while (turn != me) {}`), why does **Progress** fail even when **Mutual Exclusion** holds perfectly?",
      ar: "في قفل تناوب صارم لخيطين `while (turn != me) {}`، لماذا يفشل شرط **التقدم (Progress)** رغم تحقق العزل التام؟"
    },
    correct: {
      en: "If T1 rests outside, T0 cannot re-enter twice until T1 enters again",
      ar: "إذا توقف T1 بالخارج، يُمنع T0 من دخول المنطقة الحرجة مرة ثانية بلا مبرر"
    },
    distractors: [
      {
        en: "Both threads enter the critical section together simultaneously whenever `turn` overflows zero",
        ar: "يدخل كلا الخيطين المنطقة الحرجة في الآن ذاته كلما التفت قيمة المتغير `turn`"
      },
      {
        en: "Bounded Waiting guarantees strictly zero waiting cycles regardless of outside CPU priority",
        ar: "يضمن الانتظار المحدود صفر دورات انتظار دائماً بصرف النظر عن أولوية المعالج"
      },
      {
        en: "Shared hardware memory barriers disable spinlocks automatically on modern dual-core chips",
        ar: "تعطّل حواجز الذاكرة أقفال الدوران تلقائياً في المعالجات الحديثة ثنائية النوى"
      }
    ],
    explanation: {
      en: "Progress states that threads OUTSIDE the critical section must NOT block threads wanting to enter cleanly.",
      ar: "الخيط البعيد عن المنطقة الحرجة لا يجوز أن يعرقل خيطاً جاهزاً يرغب في الدخول المتكرر."
    }
  },

  // 70. sess-os-sync-mutex-atomics (need 2)
  {
    id: "V2-D10E-050",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "Operating Systems",
    topic: "Mutexes & Atomics",
    subtopic: "ABA Problem With CAS",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "In lock-free concurrent stacks using `Compare-And-Swap(ptr, expectedA, newC)`, what subtle bug is the **ABA Problem**?",
      ar: "في هياكل غير مقفلة تستخدم `Compare-And-Swap`، ما الخطأ الخفي المعروف بـ **مشكلة ABA**؟"
    },
    correct: {
      en: "Pointer swapped A->B->A tricking CAS into thinking nothing changed",
      ar: "تبدلت القيمة من A إلى B وعادت إلى A فتُخدع CAS وتظن أنه لم يحدث أي تعديل"
    },
    distractors: [
      {
        en: "Two CPU cores invert byte endianness automatically whenever exchanging 64-bit integers",
        ar: "تعكس نواتا المعالج ترتيب البايتات تلقائياً عند تبادل أعداد 64 بت"
      },
      {
        en: "Mutex sleepers wake permanently twice inside Mesa condition variable queues",
        ar: "تستيقظ الخيوط النائمة مرتين دائماً داخل طوابير متغيرات الشرط"
      },
      {
        en: "CAS locks degrade strictly into non-preemptive single-core busy loops after two retries",
        ar: "تنهار أقفال CAS إلى حلقات انشغال لنواة مفردة بعد محاولتي إعادة فقط"
      }
    ],
    explanation: {
      en: "If pointer A was popped, freed/mutated underneath, and pushed back as A, naive CAS succeeds falsely; fix with tagged version stamps (`(ptr, version)`).",
      ar: "ربما حُذفت العقدة وتغير محتوى أبنائها ثم عادت للمؤشر نفسه؛ الحل إقران المؤشر برقم نسخة يتزايد."
    }
  },
  {
    id: "V2-D10E-051",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-mutex-atomics",
    domain: "Operating Systems",
    topic: "Mutexes & Atomics",
    subtopic: "RAII Scoped Lock Safety",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why should C++/Rust/C# code wrap mutex acquisition in RAII / `using` (`std::lock_guard` / `try-finally`) rather than raw `mu.lock(); ... mu.unlock();`?",
      ar: "لماذا نستخدم RAII / `try-finally` (`lock_guard`) لقفل الـ Mutex بدلاً من نداءات `lock()` و `unlock()` اليدوية المجردة؟"
    },
    correct: {
      en: "Early return or exception still invokes unlock leaving zero zombie locks",
      ar: "أي عودة مبكرة أو استثناء سيحرر القفل تلقائياً دون نسيانه مقفولاً للأبد"
    },
    distractors: [
      {
        en: "RAII locks convert expensive kernel mutexes cleanly into zero-overhead atomic cache counters",
        ar: "تحوّل حراس RAII أقفال النواة الثقيلة إلى عدادات ذرية صفرية الكلفة تلقائياً"
      },
      {
        en: "Calling unlock explicitly inside modern runtimes disables multi-core CPU memory barriers",
        ar: "استدعاء unlock يدوياً يعطّل حواجز الذاكرة متعددة النوى في أوقات التشغيل"
      },
      {
        en: "Scoped guards prevent deadlocks even when two threads acquire locks in opposite sequences",
        ar: "تمنع الحراس المحدودة بالنطاق الاختناقات حتى عند عكس ترتيب أخذ الأقفال بين خيطين"
      }
    ],
    explanation: {
      en: "Destructor / `finally` cleanup guarantees mutex release on every control path (return, throw, break).",
      ar: "التحرير المضمون عند انتهاء النطاق أو حدوث خطأ يحمي النظام من أقفال عالقة لا تفتح."
    }
  },

  // 71. sess-os-sync-semaphores-classic (need 2)
  {
    id: "V2-D10E-052",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "Operating Systems",
    topic: "Semaphores",
    subtopic: "Bounded Buffer Initial Values",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In the classic Bounded-Buffer Producer-Consumer with `N` slots, what initial values belong on `mutex`, `empty`, and `full` semaphores?",
      ar: "في مسألة المنتج والمستهلك بمخزن سعته `N`، ما القيم الابتدائية للسيمافورات `mutex` و `empty` و `full`؟"
    },
    correct: {
      en: "mutex = 1, empty = N, full = 0",
      ar: "mutex = 1, empty = N, full = 0"
    },
    distractors: [
      {
        en: "mutex = N, empty = 1, full = N so multiple producers enter slot arrays together initially",
        ar: "mutex = N, empty = 1, full = N للسماح لعدة منتجين بالدخول معاً منذ البداية"
      },
      {
        en: "mutex = 0, empty = 0, full = N waking consumers before any item gets pushed cleanly",
        ar: "mutex = 0, empty = 0, full = N لإيقاظ المستهلكين قبل إدراج أي عنصر"
      },
      {
        en: "mutex = 1, empty = 0, full = 0 leaving buffer access locked until timer boosts unlock",
        ar: "mutex = 1, empty = 0, full = 0 مع بقاء المخزن مغلقاً حتى تدخل المؤقتات"
      }
    ],
    explanation: {
      en: "All N buffer slots start empty (`empty=N`), 0 hold data (`full=0`), and 1 binary guard protects index mutations (`mutex=1`).",
      ar: "المخزن يبدأ وبداخله N خانات فارغة و0 خانات ممتلئة، وحارس أحادي `mutex=1` للتعديل الآمن."
    }
  },
  {
    id: "V2-D10E-053",
    unitId: "unit-os-synchronization",
    sessionId: "sess-os-sync-semaphores-classic",
    domain: "Operating Systems",
    topic: "Semaphores",
    subtopic: "Barrier N-Thread Sync",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why should a Semaphore's `wait()` (P) operation NEVER be implemented simply with a busy `while (S <= 0) {}` spin loop on a single-core OS?",
      ar: "لماذا لا ينبغي تنفيذ عملية `wait()` للسيمافور بحلقة انتظار نشطة `while (S <= 0)` في أنظمة التشغيل العامة؟"
    },
    correct: {
      en: "Burns CPU cycles wasting power (and deadlocks single-core unpreempted)",
      ar: "يهدر طاقة المعالج وقد يسبب اختناقاً تاماً إذا لم تُسبق الحلقة بمجدول"
    },
    distractors: [
      {
        en: "Counting integer decrements inside while loops silently wrap signed bits to positive counts",
        ar: "تلتف عمليات إنقاص العد الصحيح داخل الحلقة تلقائياً إلى أعداد موجبة ضخمة"
      },
      {
        en: "Hardware interrupts fail triggering signal wakeups unless sleep states stay explicitly absent",
        ar: "تفشل مقاطعات العتاد في إرسال إشارات الإيقاظ ما لم تغب حالات السكون تماماً"
      },
      {
        en: "Busy-waiting guarantees strict FIFO release order across waiting consumer processes unfairly",
        ar: "تضمن حلقات الدوران ترتيباً صارماً لإطلاق المستهلكين بشكل غير عادل"
      }
    ],
    explanation: {
      en: "Real OS semaphores move blocked threads off the Ready Queue into a wait queue cleanly until `signal()` (V) wakes them.",
      ar: "السيمافور الفعلي ينيم الخيط ويسلمه المجدول حتى ترفعه عملية `signal` دون حرق المعالج."
    }
  },

  // 72. sess-os-dl-coffman-rag (need 2)
  {
    id: "V2-D10E-054",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "Operating Systems",
    topic: "Deadlocks & RAG",
    subtopic: "Circular Wait Ordering Cure",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Service A locks `[User -> Wallet]`; Service B locks `[Wallet -> User]`. Which Coffman condition is broken if BOTH enforce alphabetical lock acquisition `[User then Wallet]`?",
      ar: "خدمة A تقفل `[User -> Wallet]` وخدمة B تقفل `[Wallet -> User]`. أي شرط من كوفمان يُكسر عند توحيد الترتيب الأبجدي؟"
    },
    correct: {
      en: "Circular Wait (cycle in lock dependency graph becomes impossible)",
      ar: "الانتظار الدائري (يستحيل تشكّل حلقة في رسم الاعتماديات)"
    },
    distractors: [
      {
        en: "Mutual Exclusion forcing database rows to accept simultaneous conflicting schema edits",
        ar: "الاستبعاد المتبادل مما يجبر الصفوف على قبول تعديلات متعارضة في الآن ذاته"
      },
      {
        en: "No Preemption allowing idle cron jobs to seize locks forcibly mid-SQL transaction cleanly",
        ar: "منع الاستباق بالسماح للمهام الدورية بنزع الأقفال قسراً في وسط المعاملة"
      },
      {
        en: "Hold and Wait because acquiring alphabetical sequence eliminates holding any lock first",
        ar: "الامساك والانتظار لأن الترتيب الأبجدي يلغي إمكانية الاحتفاظ بأي قفل أولاً"
      }
    ],
    explanation: {
      en: "Strict total lock ordering (`lock_id_A < lock_id_B`) guarantees a DAG wait graph, making cycles mathematically impossible.",
      ar: "الترتيب العالمي الصارم لأخذ الأقفال يحوّل شبكة الاعتماد إلى DAG خالٍ من الدورات تماماً."
    }
  },
  {
    id: "V2-D10E-055",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-coffman-rag",
    domain: "Operating Systems",
    topic: "Deadlocks & RAG",
    subtopic: "RAG Cycle Sufficient vs Necessary",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In a Resource Allocation Graph where Resource `R` holds **2 identical instances**, P1 holds R1 waiting on R2, and P2 holds R2 waiting on R1 while independent P3 holds the 2nd instance of R1 (planning to exit). Is the cycle a Deadlock?",
      ar: "في رسم RAG لموارد ذات **نسختين متطابقتين**، هناك دورة بين P1 و P2 بينما P3 تحمل النسخة الثانية وستحررها قريباً. هل هذه الدورة اختناق حتمي؟"
    },
    correct: {
      en: "No - with multiple instances, a cycle is necessary yet NOT sufficient",
      ar: "لا؛ مع تعدد النسخ تكون الدورة لازمة ولكنها غير كافية لوقوع الاختناق"
    },
    distractors: [
      {
        en: "Yes - ANY cycle inside ANY Resource Allocation Graph always proves permanent kernel deadlock",
        ar: "نعم، أي دورة مغلقة في أي رسم لتخصيص الموارد تثبت اختناق النواة الدائم فوراً"
      },
      {
        en: "Yes unless P3 forces preemptive context switches dropping mutual exclusion everywhere",
        ar: "نعم، ما لم تفرض P3 تبديل سياق استباقياً يسقط العزل المتبادل كلياً"
      },
      {
        en: "No because multi-instance edges reverse direction turning wait arrows into free offers",
        ar: "لا، لأن الحواف متعددة النسخ تعكس اتجاهها محوّلة أسهم الانتظار لعروض حرة"
      }
    ],
    explanation: {
      en: "Once P3 finishes and releases its extra instance, P2 receives it, completes, and breaks the cycle! Only single-instance RAGs prove deadlock on cycle.",
      ar: "عند خروج P3 تحصل P2 على نسختها وتنهي العمل فتنكسر الحلقة؛ الدورة تحسم الاختناق فقط مع الموارد أحادية النسخة."
    }
  },

  // 73. sess-os-dl-prevention-banker (need 2)
  {
    id: "V2-D10E-056",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "Operating Systems",
    topic: "Deadlock Avoidance",
    subtopic: "Need Matrix Formula",
    difficulty: "easy",
    type: "code-output",
    slotIndex: 3,
    question: {
      en: "In Banker's Algorithm, Process P2 declared `Max = (6, 4)` and currently holds `Allocation = (2, 1)`. What is P2's remaining `Need` vector?",
      ar: "في خوارزمية المصرفي (Banker)، العملية P2 حدها `Max = (6, 4)` وتمسك الآن `Allocation = (2, 1)`. ما متجه حاجتها المتبقية `Need`؟"
    },
    correct: {
      en: "Need = Max - Allocation = (4, 3)",
      ar: "Need = Max - Allocation = (4, 3)"
    },
    distractors: [
      {
        en: "Need = Max + Allocation = (8, 5) representing lifetime cumulative kernel allocations",
        ar: "Need = (8, 5) ممثلةً مجموع التخصيصات التراكمية للعملية عبر عمرها"
      },
      {
        en: "Need = Allocation / Max ratio scaled up linearly against current idle Available resources",
        ar: "نسبة التخصيص إلى الحد الأقصى مضروبة خطياً في الموارد المتاحة حالياً"
      },
      {
        en: "Need = (2, 1) assuming already held locks equal future requests until termination",
        ar: "Need = (2, 1) بافتراض تساوي المحجوز حالياً مع الطلبات المستقبلية حتى الخروج"
      }
    ],
    explanation: {
      en: "`Need[i] = Max[i] - Allocation[i]` tells Banker's safety check how many more resources process `i` might request to finish.",
      ar: "الحاجة المتبقية `Need` تساوي أقصى احتياج مطروحاً منه المخصص فعلياً الآن."
    }
  },
  {
    id: "V2-D10E-057",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-prevention-banker",
    domain: "Operating Systems",
    topic: "Deadlock Avoidance",
    subtopic: "TryLock Preemption Alternative",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "When locks MUST be acquired in unpredictable dynamic orders (e.g., arbitrary tree transfers), how does `tryLock()` + backoff break Coffman's deadlock rules?",
      ar: "عند تعذر فرض ترتيب ثابت للأقفال، كيف يكسر استخدام `tryLock()` مع التراجع والانتظار العشوائي شروط الاختناق؟"
    },
    correct: {
      en: "Breaks Hold-and-Wait / No-Preemption by releasing locks on failure",
      ar: "يكسر الامساك والانتظار بتحرير القفل الأول عند الفشل وإعادة المحاولة"
    },
    distractors: [
      {
        en: "Deletes mutual exclusion permanently permitting two threads inside shared critical regions",
        ar: "يلغي الاستبعاد المتبادل نهائياً مسموحاً بخيطين معاً داخل المنطقة الحرجة"
      },
      {
        en: "Runs Banker's safety matrix on every memory read before entering any C# lock statement",
        ar: "يشغّل مصفوفة أمان المصرفي عند كل قراءة ذاكرة قبل دخول أي قفل"
      },
      {
        en: "Upgrades threads to kernel Ring 0 so OS interrupt timers never preempt critical code",
        ar: "يرقّي الخيوط إلى حلقة النواة صفر حتى لا تقاطعها مؤقتات الاستباق أبداً"
      }
    ],
    explanation: {
      en: "If acquiring the 2nd lock via `tryLock()` fails, releasing the 1st lock avoids deadlocks cleanly (pair with jittered backoff to avoid livelock).",
      ar: "التنازل عن الأقفال المحجوزة فور تعذر أخذ التالي يمنع التشابك الدائري مع عشوائية تأخير تمنع الـ Livelock."
    }
  },

  // 74. sess-os-dl-detection-recovery (need 2)
  {
    id: "V2-D10E-058",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Rollback Starvation Guard",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When an OS/DBMS breaks deadlocks by repeatedly aborting & rolling back a selected victim process, what new danger must Victim Selection avoid?",
      ar: "عند كسر الاختناقات بإنهاء عملية ضحية والتراجع عنها، ما الخطر الجديد الذي يجب أن تتجنبه خوارزمية اختيار الضحية؟"
    },
    correct: {
      en: "Starvation if the exact same cheapest process always gets picked as victim",
      ar: "التجويع (Starvation) إذا جرى اختيار الضحية الأرخص نفسها في كل مرة"
    },
    distractors: [
      {
        en: "Virtual page tables converting contiguous kernel allocations straight to swap files automatically",
        ar: "تحوّل جداول الصفحات تخصيصات النواة المتجاورة تلقائياً نحو ملفات التبديل"
      },
      {
        en: "FIFO scheduling ignoring all CPU bursts until all background services finish safely",
        ar: "تجاهل FIFO لجميع نبضات المعالج حتى انتهاء كافة خدمات الخلفية بأمان"
      },
      {
        en: "Mutex counters wrapping below zero breaking POSIX semaphore signal bounds permanently",
        ar: "التفاف عدادات Mutex تحت الصفر معطلاً حدود إشارات سيمافور للأبد"
      }
    ],
    explanation: {
      en: "Include `numberOfRollbacks` inside the victim cost formula so a repeatedly aborted job eventually wins protection and completes.",
      ar: "تضمين عدد مرات التراجع السابقة في دالة الكلفة يمنع ظلم العملية نفسها إلى ما لا نهاية."
    }
  },
  {
    id: "V2-D10E-059",
    unitId: "unit-os-deadlocks",
    sessionId: "sess-os-dl-detection-recovery",
    domain: "Operating Systems",
    topic: "Deadlock Recovery",
    subtopic: "Detection Frequency Tradeoff",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why don't systems execute full Deadlock Detection (`O(m * n^2)`) on EVERY single resource request?",
      ar: "لماذا لا تشغّل الأنظمة خوارزمية اكتشاف الاختناق الكاملة عند كل طلب مورد منفرد؟"
    },
    correct: {
      en: "Frequent graph detection burns heavy CPU overhead vs periodic or idle checks",
      ar: "كلفة التحقق المستمر باهظة على المعالج مقارنة بتشغيلها دورياً أو عند هبوط الإنتاجية"
    },
    distractors: [
      {
        en: "Cycle algorithms mutate active page tables requiring cold host reboots after scans",
        ar: "تعدّل خوارزميات الدورات جداول الصفحات مما يستلزم إعادة إقلاع النظام بعد المسح"
      },
      {
        en: "Resource allocation matrices shrink invisibly whenever processes enter sleeping I/O waits",
        ar: "تتقلص مصفوفات الموارد خفيةً كلما دخلت العمليات في انتظار الإدخال والإخراج"
      },
      {
        en: "Single-instance Wait-For checks cannot inspect locks allocated across multi-core processors",
        ar: "لا تستطيع فحوص الانتظار أحادية النسخة فحص الأقفال عبر المعالجات متعددة النوى"
      }
    ],
    explanation: {
      en: "Running cycle checks periodically (e.g. every few seconds or after lock wait timeouts) recovers rare deadlocks at negligible overhead.",
      ar: "تشغيل الاكتشاف دورياً أو بعد مهلة انتظار قفل يعالج الحالات النادرة دون إبطاء المسار الاعتيادي."
    }
  },

  // 75. sess-os-mm-address-binding (need 2)
  {
    id: "V2-D10E-060",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Address Binding",
    subtopic: "Logical vs Physical Equality",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In **Compile-Time** and **Load-Time** address binding vs **Execution-Time** binding, when do the process's Logical Address and Physical Address differ?",
      ar: "في ربط العناوين أثناء الترجمة والتحميل مقابل **أثناء التنفيذ (Execution-Time)**، متى يختلف العنوان المنطقي عن الفيزيائي؟"
    },
    correct: {
      en: "Only Execution-Time binding separates Logical vs Physical via MMU",
      ar: "فقط عند الربط وقت التنفيذ يختلف المنطقي عن الفيزيائي عبر وحدة MMU"
    },
    distractors: [
      {
        en: "Compile-time binding creates separate physical offsets dynamically on every RAM fetch",
        ar: "ينشئ ربط وقت الترجمة إزاحات فيزيائية منفصلة ديناميكياً عند كل قراءة ذاكرة"
      },
      {
        en: "Logical addresses always exceed 64-bit physical DRAM bars under all binding strategies",
        ar: "تتجاوز العناوين المنطقية دائماً شرائح الذاكرة الفيزيائية في كل استراتيجيات الربط"
      },
      {
        en: "Load-time relocations automatically encrypt pointer segments per clock tick afterwards",
        ar: "تشفّر إعادة التموضع وقت التحميل مقاطع المؤشرات تلقائياً مع كل نبضة ساعة"
      }
    ],
    explanation: {
      en: "Compile/Load binding bakes fixed RAM addresses before runtime; Execution-time lets the MMU map virtual -> physical dynamically on every load.",
      ar: "ربط وقت التنفيذ بفضل MMU يسمح بنقل العملية وتغيير مكانها الفيزيائي دون تغيير عناوينها البرمجية."
    }
  },
  {
    id: "V2-D10E-061",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-address-binding",
    domain: "Operating Systems",
    topic: "Address Binding",
    subtopic: "ASLR & Shared Code",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How does Position-Independent Code (`-fPIC`) allow 200 processes to share ONE physical copy of `libc.so` even with ASLR placing it at different virtual addresses?",
      ar: "كيف تسمح الشيفرة المستقلة عن الموضع (`-fPIC`) لمئتي عملية بمشاركة نسخة فيزيائية واحدة من `libc.so` رغم تفعيل ASLR بعناوين افتراضية مختلفة؟"
    },
    correct: {
      en: "Relative PC offsets let read-only text pages map cleanly at any VA",
      ar: "العنونة النسبية لعداد البرنامج تتيح ربط صفحات الكود بأي عنوان افتراضي"
    },
    distractors: [
      {
        en: "ASLR forces the loader to recompile distinct copies of `libc` in RAM for each process",
        ar: "يجبر ASLR المحمّل على إعادة ترجمة نسخ مستقلة من المكتبة في الذاكرة لكل عملية"
      },
      {
        en: "Dynamic linkers restrict every shared library strictly below physical address zero",
        ar: "تُقيّد الروابط الديناميكية كل مكتبة مشتركة حصراً تحت العنوان الفيزيائي صفر"
      },
      {
        en: "Static compilation bakes identical user stack addresses permanently across OS installations",
        ar: "يثبت البناء الساكن عناوين المكدس ذاتها دائماً عبر كافة تثبيتات نظام التشغيل"
      }
    ],
    explanation: {
      en: "PIC references code/data relative to the instruction pointer (plus a small per-process GOT/PLT), keeping text pages read-only and shared!",
      ar: "استعمال إزاحات نسبية يحرر الكود من الارتباط بعنوان مطلق فتتشارك العمليات الصفحات الفيزيائية نفسها."
    }
  },

  // 76. sess-os-mm-contiguous-fit (need 2)
  {
    id: "V2-D10E-062",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Best vs First vs Worst Numerical",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "Free memory holes sit in order: `[300 KB, 600 KB, 350 KB, 200 KB, 750 KB, 125 KB]`. Under **Best-Fit**, which hole satisfies a `320 KB` request?",
      ar: "توجد فراغات الذاكرة بالترتيب `[300, 600, 350, 200, 750, 125]` KB. وفق **الأفضل ملاءمة Best-Fit**، أي خانة تُعطى لطلب `320 KB`؟"
    },
    correct: {
      en: "350 KB hole (smallest free hole >= 320 KB)",
      ar: "الفراغ ذو 350 KB (أصغر خانة تسع الطلب >= 320 KB)"
    },
    distractors: [
      {
        en: "600 KB hole because Best-Fit halts immediately at the earliest sufficiently large segment",
        ar: "الفراغ 600 KB لأن Best-Fit يتوقف فوراً عند أول قطعة حرة تكفي الحجم المطلوب"
      },
      {
        en: "750 KB hole to leave the largest remaining usable splinter gap for subsequent requests",
        ar: "الفراغ 750 KB لترك أكبر جزء متبقٍ قابل للاستعمال لطلبات قادمة لاحقاً"
      },
      {
        en: "300 KB hole paired with coalesced 600 KB neighbors prior to checking sizes cleanly",
        ar: "الفراغ 300 KB مدمجاً مع جاره 600 KB قبل فحص الأحجام بدقة"
      }
    ],
    explanation: {
      en: "First-Fit takes 600 KB, Worst-Fit takes 750 KB, and Best-Fit scans the whole list picking the tightest fit (350 KB, leaving 30 KB fragment).",
      ar: "First-Fit يأخذ 600، وWorst-Fit يأخذ 750، أما Best-Fit فيبحث عن أصغر خانة كافية وهي 350 KB."
    }
  },
  {
    id: "V2-D10E-063",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-contiguous-fit",
    domain: "Operating Systems",
    topic: "Contiguous Allocation",
    subtopic: "Buddy System Power-of-2",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does Linux's physical **Buddy Allocator** quickly find adjacent free blocks to coalesce into bigger powers of 2?",
      ar: "كيف يعثر مخصص **Buddy Allocator** في نواة Linux بسرعة على الكتل المتجاورة الحرة لدمجها في قوى 2 أكبر؟"
    },
    correct: {
      en: "Splits/merges blocks in size 2^k, finding buddy via single XOR bit flip",
      ar: "يقسم ويدمج بكتل `2^k` ويجد القرين المتجاور بعملية XOR بتية واحدة"
    },
    distractors: [
      {
        en: "Compactly slides all running processes across physical RAM on every kernel `free()`",
        ar: "يزيح كافة العمليات الجارية في الذاكرة الفيزيائية عند كل تحرير `free()`"
      },
      {
        en: "Forces hardware page tables strictly into storing exact 10-byte linked heap headers",
        ar: "يجبر جداول الصفحات على حفظ ترويسات ربط طولها 10 بايتات لكل كتلة"
      },
      {
        en: "Maintains one single global B+Tree indexing every individual free byte sequentially",
        ar: "يدير شجرة B+Tree عالمية وحيدة تفهرس كل بايت فارغ على حدة"
      }
    ],
    explanation: {
      en: "Flipping bit `k` in block address yields its exact partner buddy address in O(1) time, keeping coalescing ultra-fast.",
      ar: "عكس البت رقم `k` من العنوان يعطي عنوان التوأم المباشر بزمن O(1) فيتم الدمج الفوري بكفاءة عالية."
    }
  },

  // 77. sess-os-mm-segmentation (need 2)
  {
    id: "V2-D10E-064",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Per-Segment Protection Rings",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why was sharing libraries or enforcing Read/Write/Execute rights semantically natural under **Segmentation** before pure flat Paging?",
      ar: "لماذا كانت مشاركة المكتبات وضبط صلاحيات القراءة/الكتابة/التنفيذ طبيعية منطقياً في **Segmentation**؟"
    },
    correct: {
      en: "Each logical region (Code/Stack/Data) lives in its own named segment",
      ar: "كل منطقة منطقية (شيفرة/مكدس/بيانات) تقع في مقطع مستقل بذاته"
    },
    distractors: [
      {
        en: "Fixed 4 KB pages enforce uniform execute permissions across entire heap tables automatically",
        ar: "تفرض صفحات 4 KB الثابتة صلاحية تنفيذ شاملة على كامل جداول الكومة تلقائياً"
      },
      {
        en: "Segments eliminate hardware limit checks completely assuming programmers calculate offsets safely",
        ar: "تلغي المقاطع فحص حدود العتاد كلياً بافتراض حساب المبرمجين للإزاحات بأمان"
      },
      {
        en: "Pure variable segmentation suffers strictly zero external fragmentation regardless of allocation churn",
        ar: "يخلو التقسيم المتغير كلياً من أي تجزؤ خارجي مهما تكرر الحجز والتحرير"
      }
    ],
    explanation: {
      en: "Putting Code (`R-X`), Data (`RW-`), and Stack (`RW-`) in separate segments lets stacks grow cleanly without colliding into heap code.",
      ar: "عزل الشيفرة والبيانات والمكدس في مقاطع منفصلة يسمح بنمو كل مقطع وحمايته بصلاحيته المناسبة."
    }
  },
  {
    id: "V2-D10E-065",
    unitId: "unit-os-memory-management",
    sessionId: "sess-os-mm-segmentation",
    domain: "Operating Systems",
    topic: "Segmentation",
    subtopic: "Flat x86-64 vs Paging",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How does modern `x86-64` Linux/Windows treat hardware CS/DS Memory Segments in standard 64-bit User Mode?",
      ar: "كيف تتعامل أنظمة `x86-64` الحديثة (Linux/Windows) مع مقاطع CS/DS التقليدية في وضع المستخدم ذي 64 بت؟"
    },
    correct: {
      en: "Uses flat base-0 model, relying almost entirely on Paging for protection",
      ar: "تستخدم نموذجاً مسطحاً ببداية صفر، معتمدةً على نظام الصفحات Paging للحماية"
    },
    distractors: [
      {
        en: "Compacts variable physical segments linearly every ten milliseconds via DMA relocation engines",
        ar: "تضغط المقاطع الفيزيائية المتغيرة خطياً كل عشر ملي ثوانٍ عبر محركات النقل"
      },
      {
        en: "Disables 4-level page tables cleanly whenever user threads declare local stack arrays",
        ar: "تعطّل جداول الصفحات رباعية المستويات متى عرّفت الخيوط مصفوفات مكدس محلية"
      },
      {
        en: "Restricts every user application tightly to at most four isolated 64 KB code segments",
        ar: "تحصر كل تطبيق مستخدم في أربعة مقاطع شيفرة بحجم 64 KB كحد أقصى"
      }
    ],
    explanation: {
      en: "Paging handles dynamic growth, COW, swapping, and NX/RX protection cleanly without external fragmentation, making segmented relocation obsolete.",
      ar: "أغنى التصحيف الحديث بمرونته ومنعه للتجزؤ الخارجي عن الحاجة لإدارة مقاطع متغيرة الأطوال."
    }
  },

  // 78. sess-os-fs-files-dirs (need 1)
  {
    id: "V2-D10E-066",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-files-dirs",
    domain: "Operating Systems",
    topic: "File Systems",
    subtopic: "Cross-Filesystem Symlink Advantage",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why do **Symbolic (Soft) Links** (`ln -s`) work across different mounted disks/partitions and directories, whereas **Hard Links** (`ln`) cannot?",
      ar: "لماذا تعمل **الروابط الرمزية (`ln -s`)** عبر الأقسام المختلفة والمجلدات، بينما ترفض **الروابط الصلبة (`ln`)** ذلك؟"
    },
    correct: {
      en: "Symlinks store target path strings; hard links bind filesystem-local inodes",
      ar: "الرابط الرمزي يخزّن نص المسار؛ أما الصلب فيربط رقم Inode خاص بنفس القسم"
    },
    distractors: [
      {
        en: "Hard links duplicate all file bytes into a secondary inode every time a file closes",
        ar: "تنسخ الروابط الصلبة كافة بايتات الملف إلى عقدة Inode ثانية عند كل إغلاق للملف"
      },
      {
        en: "Symlinks enforce ring-0 permission overrides converting read-only mounts into writable shares",
        ar: "تتجاوز الروابط الرمزية صلاحيات القراءة فقط لتحول الأقسام المحمية لمجلدات كتابة"
      },
      {
        en: "Linux forbids Hard Links from keeping inode reference counters above one single entry",
        ar: "يمنع نظام Linux الروابط الصلبة من رفع عداد مراجع العقدة فوق قيمة واحدة"
      }
    ],
    explanation: {
      en: "Inode numbers are unique only inside a single filesystem partition; symlinks hold path text so VFS can resolve across mounts cleanly (and link dirs safely without cycles).",
      ar: "رقم العقدة Inode خاص بقسم واحد، كما أن ربط المجلدات بالروابط الصلبة قد يخلق دورات لا نهائية."
    }
  },

  // 79. sess-os-fs-allocation-inodes (need 2)
  {
    id: "V2-D10E-067",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "Disk Allocation & Inodes",
    subtopic: "Extents in ext4/NTFS/XFS",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why do modern filesystems (`ext4`, `XFS`, `NTFS`) use **Extents** (`(startBlock, blockCount)`) instead of pure single block-by-block Unix pointers for a 4 GB video file?",
      ar: "لماذا تستعمل الأنظمة الحديثة (`ext4/XFS/NTFS`) مقاطع **Extents** بدل مؤشرات الكتل الفردية لملف فيديو بحجم 4 GB؟"
    },
    correct: {
      en: "One extent covers thousands of contiguous blocks, slashing metadata size",
      ar: "يصف Extent واحد آلاف الكتل المتجاورة فيقلص حجم البيانات الوصفية بشدة"
    },
    distractors: [
      {
        en: "Extents eliminate Free-Space Bitmaps completely forcing files sequentially across magnetic cylinders",
        ar: "تلغي Extents خريطة المساحة الحرة كلياً مجبرةً الملفات على الالتصاق بتتابع ميكانيكي"
      },
      {
        en: "Listing individual indirect arrays compresses random unlinked 512-byte sectors into SRAM",
        ar: "تضغط المصفوفات غير المباشرة القطاعات غير المترابطة ذات 512 بايت داخل ذاكرة المعالج"
      },
      {
        en: "Operating systems forbid files larger than 2 GB under contiguous sector extent schemes",
        ar: "تمنع أنظمة التشغيل أي ملف يفوق 2 GB ضمن مخططات مقاطع القطاعات المتجاورة"
      }
    ],
    explanation: {
      en: "Representing 100,000 contiguous blocks via `(start=50000, len=100000)` replaces hundreds of indirect tree pointer blocks with 12 bytes!",
      ar: "وصف سلسلة متصلة من الكتل ببداية وطول يغني عن آلاف المؤشرات الفردية في مستويات غير مباشرة متعددة."
    }
  },
  {
    id: "V2-D10E-068",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-allocation-inodes",
    domain: "Operating Systems",
    topic: "Disk Allocation & Inodes",
    subtopic: "FAT Single-Table Corruption Risk",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a classic **FAT (File Allocation Table)** filesystem, why is losing or corrupting the central FAT table region catastrophic compared to Unix inodes?",
      ar: "في نظام ملفات **FAT**، لماذا يكون تلف جدول التخصيص المركزي كارثياً مقارنة بنظام Inodes في Unix؟"
    },
    correct: {
      en: "All next-block chains for every file reside exclusively in that table",
      ar: "لأن سلاسل ربط كتل كافة الملفات على القرص محفوظة في ذلك الجدول المركزي"
    },
    distractors: [
      {
        en: "FAT embeds encryption keys directly inside RAM cache flushing user files at shutdown",
        ar: "تخزّن FAT مفاتيح التشفير داخل كاش الذاكرة فتمسح ملفات المستخدم عند الإيقاف"
      },
      {
        en: "Disk heads must seek continuously across adjacent file clusters failing SATA CRC parity checks",
        ar: "تتجاوز رؤوس القرص المجموع الاختباري أثناء القفز بين الكتل المتجاورة في الملف"
      },
      {
        en: "Directory entries store binary executable flags only leaving file byte lengths inside SRAM",
        ar: "تحفظ المجلدات أعلام التنفيذ فقط مع ترك أطوال الملفات داخل ذاكرة المعالج"
      }
    ],
    explanation: {
      en: "That's why FAT stores two backup table copies (`FAT1`, `FAT2`), because if the chain map dies, multi-fragment files lose block order.",
      ar: "تتبع كل كتلة تالية في أي ملف متفرق يعتمد كلياً على هذا الجدول، لذا يحتفظ النظام بنسخة احتياطية ثانية منه."
    }
  },

  // 80. sess-os-fs-freespace-journaling (need 2)
  {
    id: "V2-D10E-069",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "Free Space & Journaling",
    subtopic: "Fsync Write Barrier Durability",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why do PostgreSQL WAL commits and safe text-editor saves explicitly call `fsync(fd)` after `write()` returns cleanly?",
      ar: "لماذا يستدعي PostgreSQL وبرامج الحفظ الآمن دالة `fsync(fd)` بعد نجاح `write()`؟"
    },
    correct: {
      en: "Flushes dirty OS Page Cache buffers down onto non-volatile storage",
      ar: "تدفع المخازن المتسخة من كاش الذاكرة في النظام لتستقر فعلياً على القرص"
    },
    distractors: [
      {
        en: "Compresses open file descriptors into contiguous extents eliminating all future fragmentation",
        ar: "تضغط واصفات الملفات المفتوحة إلى مقاطع متجاورة لتفادي أي تجزؤ مستقبلي"
      },
      {
        en: "Unlinks temporary symbolic references from active directory cache inode hash tables immediately",
        ar: "تفك ارتباط المراجع الرمزية المؤقتة من جداول عقد الدليل الفعالة فوراً"
      },
      {
        en: "Grants exclusive read-write Linux permissions (`chmod 777`) bypassing UMASK defaults cleanly",
        ar: "تمنح صلاحيات القراءة والكتابة الكاملة للجميع متجاوزةً إعدادات الحماية الافتراضية"
      }
    ],
    explanation: {
      en: "`write()` only copies bytes into volatile OS RAM Page Cache; `fsync()` blocks until persistent SSD/HDD media acknowledges durability.",
      ar: "`write` تنقل البيانات لكاش النظام في الذاكرة فقط؛ أما `fsync` فتضمن وصولها وتثبيتها على الوسط الدائم."
    }
  },
  {
    id: "V2-D10E-070",
    unitId: "unit-os-file-systems",
    sessionId: "sess-os-fs-freespace-journaling",
    domain: "Operating Systems",
    topic: "Free Space & Journaling",
    subtopic: "Atomic Save Write-Rename Pattern",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does saving settings safely via `write temp -> fsync temp -> rename(temp, target)` protect against a power failure mid-write?",
      ar: "كيف يحمي نمط الحفظ الآمن (`الكتابة في ملف مؤقت -> fsync -> rename للهدف`) من تلف الملف إذا انقطع التيار أثناء الكتابة؟"
    },
    correct: {
      en: "POSIX `rename()` swaps directory pointers atomically leaving old or full new file",
      ar: "عملية `rename()` ذرية فتترك للمستخدم إما النسخة القديمة سليمة أو الجديدة مكتملة"
    },
    distractors: [
      {
        en: "Renaming unlocks battery-backed SRAM capacitors persisting partial buffers during zero voltage",
        ar: "تفعّل إعادة التسمية مكثفات الذاكرة الساكنة لحفظ المقاطع الجزئية أثناء انقطاع الكهرباء"
      },
      {
        en: "Truncation updates direct inode byte pointers in place avoiding extra disk cluster writes",
        ar: "يحدّث البتر مؤشرات الكتل المباشرة موضعياً لتفادي أي كتابة إضافية على القرص"
      },
      {
        en: "OS filesystems disable Page Cache buffering permanently for every temporary dotfile name",
        ar: "تعطل أنظمة الملفات التخزين المؤقت كلياً لأي ملف يبدأ باسم مؤقت"
      }
    ],
    explanation: {
      en: "Overwriting directly via `O_TRUNC` risks an empty/torn 0-byte file on crash; atomic `rename()` never leaves half-written target files.",
      ar: "تعديل الملف الأصلي مباشرةً قد يتركه فارغاً أو مبتوراً عند العطل؛ التبديل الذري بالاسم يضمن سلامة إحدى النسختين."
    }
  },

  // 81. sess-os-io-polling-interrupts-dma (need 2)
  {
    id: "V2-D10E-071",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Scatter-Gather DMA Chaining",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does **Scatter-Gather DMA** eliminate extra memory copies when transferring a fragmented user buffer across non-contiguous physical pages?",
      ar: "كيف يتفادى **Scatter-Gather DMA** النسخ الإضافي عند نقل مخزن مستخدم موزع على صفحات فيزيائية غير متجاورة؟"
    },
    correct: {
      en: "DMA engine walks a descriptor list reading/writing fragmented pages directly",
      ar: "يتبع محرك DMA قائمة واصفات فيقرأ أو يكتب مباشرة في الصفحات المتفرقة"
    },
    distractors: [
      {
        en: "OS kernels compact every running process heap onto one contiguous low-RAM slot before I/O",
        ar: "تضغط النواة كومات كل العمليات في شريحة متجاورة واحدة قبل أي نقل للقرص"
      },
      {
        en: "User programs stall executing tight polling register writes per single byte bus cycle",
        ar: "تنتظر برامج المستخدم عبر استطلاع السجلات بايتاً ببايت في كل دورة ناقل"
      },
      {
        en: "Hardware MMUs map external PCI device drives strictly inside single 4 KB fixed rings",
        ar: "تربط وحدة MMU مشغلات أجهزة PCI حصراً ضمن حلقات ثابتة بحجم 4 كيلوبايت"
      }
    ],
    explanation: {
      en: "With chained `(physAddr, length)` descriptors, the NIC or NVMe controller streams directly from scattered virtual frames without a scratch buffer!",
      ar: "قائمة الواصفات تمكن العتاد من تجميع أو تفريق البيانات مباشرةً من الصفحات دون حجز مخزن وسط متصل."
    }
  },
  {
    id: "V2-D10E-072",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-polling-interrupts-dma",
    domain: "Operating Systems",
    topic: "I/O Management",
    subtopic: "Interrupt Mitigation (NAPI)",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "On a busy 100 Gbps server NIC receiving millions of tiny packets per second, why does pure interrupt-per-packet trigger **Receive Livelock**?",
      ar: "على بطاقة شبكة 100 Gbps تتلقى ملايين الرزم بالثانية، لماذا يسبب إطلاق مقاطعة لكل رزمة ظاهرة **Receive Livelock**؟"
    },
    correct: {
      en: "CPU spends 100% of time handling IRQs leaving zero cycles for user apps",
      ar: "تستهلك المقاطعات 100% من وقت المعالج فلا يتبقى وقت لمعالجة الرزم في التطبيق"
    },
    distractors: [
      {
        en: "Fast NIC buses exceed 64-bit IPv4 header checksums causing hardware link disconnects",
        ar: "تتجاوز النواقل السريعة سعة تدقيق IPv4 فتفصل بطاقة الشبكة الرابط عتادياً"
      },
      {
        en: "Polling loops allocate unbounded PCB kernel descriptors consuming total virtual RAM",
        ar: "تحجز حلقات الاستطلاع واصفات PCB لا محدودة تستهلك كامل الذاكرة الافتراضية"
      },
      {
        en: "DMA controllers invert Ethernet CRC bits whenever NIC buffers cross L3 cache rings",
        ar: "تعكس متحكمات DMA بتات التدقيق متى عبرت البيانات حلقات كاش المستوى الثالث"
      }
    ],
    explanation: {
      en: "Linux NAPI adapts cleanly: take 1st IRQ, temporarily mask further IRQs, and drain batches via polling until quiet again!",
      ar: "النهج الهجين (NAPI): مقاطعة واحدة توقظ المعالج ليسحب الدفعات المتراكمة بالاستطلاع ثم يعيد تفعيل المقاطعة."
    }
  },

  // 82. sess-os-io-drivers-disk-sched (need 2)
  {
    id: "V2-D10E-073",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "I/O Drivers & Disk",
    subtopic: "Character vs Block Abstraction",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does the OS allow random `seek(offset)` + Kernel Buffer Caching on a **Block Device** (`/dev/nvme0n1`) differently from a **Character Device** (`/dev/tty` keyboard)?",
      ar: "لماذا يدعم النظام التموضع العشوائي والتخزين المؤقت لأجهزة الكتل `/dev/nvme0n1` بخلاف أجهزة المحارف `/dev/tty`؟"
    },
    correct: {
      en: "Block devices store addressable fixed blocks; char devices stream bytes",
      ar: "أجهزة الكتل تخزّن مقاطع ثابتة معنونة عشوائياً؛ وأجهزة المحارف تتدفق كبايتات"
    },
    distractors: [
      {
        en: "Character devices transfer multi-megabyte contiguous chunks directly over PCIe DMA buses",
        ar: "تنقل أجهزة المحارف مقاطع ميجابايت متصلة مباشرةً عبر ناقل PCIe DMA"
      },
      {
        en: "Block devices omit hardware device drivers bypassing Virtual File System `open()` wrappers",
        ar: "تستغني أجهزة الكتل عن برامج التشغيل متجاوزةً واجهة نظام الملفات الافتراضي"
      },
      {
        en: "Keyboards store historical keystrokes linearly on persistent sector logs inside SRAM caches",
        ar: "تحتفظ لوحات المفاتيح بالضغطات السابقة تتابعياً في سجلات قطاعات دائمة"
      }
    ],
    explanation: {
      en: "Storage devices expose addressable sectors you can seek/cache cleanly, while serial ports/mice/terminals generate real-time unseekable byte streams.",
      ar: "القرص له عناوين ثابتة يمكن الرجوع لها وتخزينها، بينما لوحة المفاتيح تيار آني متتابع فقط."
    }
  },
  {
    id: "V2-D10E-074",
    unitId: "unit-os-io-management",
    sessionId: "sess-os-io-drivers-disk-sched",
    domain: "Operating Systems",
    topic: "I/O Drivers & Disk",
    subtopic: "SSTF Disk Starvation Risk",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "On a spinning HDD, why can **SSTF (Shortest Seek Time First)** starve requests located at outer edge cylinder `195` indefinitely?",
      ar: "على قرص HDD الميكانيكي، لماذا قد يسبب **أقصر زمن بحث SSTF** تجويع طلب في الأسطوانة الطرفية `195`؟"
    },
    correct: {
      en: "New requests arriving near the head's middle keep beating distant tracks",
      ar: "وصول طلبات جديدة قرب الرأس في المنتصف يؤجل الأسطوانات البعيدة باستمرار"
    },
    distractors: [
      {
        en: "Outer magnetic disk tracks spin vastly slower forcing mechanical platters to pause rotation",
        ar: "تدور المسارات الخارجية أبطأ بكثير فتجبر الأقراص الميكانيكية على إيقاف الدوران"
      },
      {
        en: "Direct Memory Access restricts cylinder addresses strictly below value one hundred twenty",
        ar: "يقصر الوصول المباشر للذاكرة عناوين الأسطوانات تحت المئة وعشرين فقط"
      },
      {
        en: "SSTF processes all write queues using strict non-preemptive FCFS order ignoring tracks",
        ar: "تعالج SSTF كافة طوابير الكتابة بترتيب FCFS متجاهلةً مواقع المسارات تماماً"
      }
    ],
    explanation: {
      en: "Just like SJF starves long CPU jobs, SSTF favors nearby cylinders endlessly; Elevator SCAN/C-SCAN bounds max wait cleanly.",
      ar: "كما يجوّع SJF المهام الطويلة، يظل الرأس يخدم المسارات القريبة ويهمل الأطراف؛ بينما تعالجها SCAN بمسح منظم."
    }
  },

  // 83. sess-os-sec-domains-rings (need 2)
  {
    id: "V2-D10E-075",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "Need-to-Know vs Ambient",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does running your web API backend under a dedicated non-root user (`appuser`) embody the **Principle of Least Privilege**?",
      ar: "كيف يجسد تشغيل خادم الويب بحساب محدود الصلاحيات (`appuser`) بدل `root` **مبدأ أقل صلاحية (Least Privilege)**؟"
    },
    correct: {
      en: "If RCE hits the web app, attackers cannot wipe system files or steal DB keys",
      ar: "لو اختُرق التطبيق فلن يستطيع المهاجم تدمير ملفات النظام أو قراءة مفاتيح الجذر"
    },
    distractors: [
      {
        en: "Non-root Linux processes receive elevated Ring 0 CPU scheduling slices ahead of system daemons",
        ar: "تنال عمليات غير الجذر شرائح جدولة حلقة النواة صفر متقدمةً على خدمات النظام"
      },
      {
        en: "Dropping root prevents application code completely from ever triggering outbound HTTPS API calls",
        ar: "إسقاط الجذر يمنع التطبيق كلياً من إجراء أي اتصالات API صادرة عبر HTTPS"
      },
      {
        en: "Linux forbids unprivileged worker accounts from opening virtual user-heap allocations over 64 MB",
        ar: "يمنع Linux الحسابات غير المميزة من حجز كومة ذاكرة تفوق 64 ميجابايت"
      }
    ],
    explanation: {
      en: "Constraining each daemon solely to its required files, ports, and privileges strictly contains blast radius upon compromise.",
      ar: "قصر كل خدمة على ما تحتاجه فقط يحصر الضرر عند وقوع ثغرة أمنية دون امتداده لكامل الخادم."
    }
  },
  {
    id: "V2-D10E-076",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-domains-rings",
    domain: "Operating Systems",
    topic: "Protection & Security",
    subtopic: "SMEP & SMAP Hardware Defenses",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What protection do modern x86 CPU extensions **SMEP** & **SMAP** enforce when the OS Kernel executes in Ring 0?",
      ar: "ما الحماية التي تفرضها ميزات **SMEP و SMAP** في معالجات x86 الحديثة أثناء عمل النواة في الحلقة صفر؟"
    },
    correct: {
      en: "Stops compromised Ring 0 kernel from jumping to or reading user RAM pages",
      ar: "تمنع النواة من تنفيذ أو قراءة صفحات ذاكرة وضع المستخدم إلا عبر بوابات آمنة"
    },
    distractors: [
      {
        en: "Encrypts all TCP HTTP session cookies directly inside L1 instruction registers automatically",
        ar: "تشفّر كافة ملفات تعريف الويب تلقائياً داخل سجلات تعليمات كاش المستوى الأول"
      },
      {
        en: "Allows Ring 3 user debuggers to rewrite shared kernel Page Tables without triggering IRQs",
        ar: "تسمح لمصححات وضع المستخدم بتعديل جداول صفحات النواة مباشرة دون مقاطعة"
      },
      {
        en: "Drops hardware memory paging checks completely on trusted root-owned executable binaries",
        ar: "تسقط فحوص صفحات الذاكرة كلياً للبرامج التنفيذية المملوكة لحساب الجذر"
      }
    ],
    explanation: {
      en: "SMEP blocks executing user-space shellcode in Ring 0; SMAP blocks unexpected Ring-0 data reads/writes to user pages unless explicitly allowed.",
      ar: "تمنع SMEP استغلال ثغرة نواة لتشغيل شيفرة مزروعة في مساحة المستخدم، وتمنع SMAP قراءتها عرضاً."
    }
  },

  // 84. sess-os-sec-acl-capabilities (need 2)
  {
    id: "V2-D10E-077",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "ACLs & Sandboxing",
    subtopic: "Linux Cgroups vs Namespaces",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Inside a Docker container on Linux, how do **Namespaces** and **Cgroups** divide responsibilities?",
      ar: "داخل حاويات Docker على Linux، كيف تتقاسم **Namespaces** و **Cgroups** المسؤوليات؟"
    },
    correct: {
      en: "Namespaces isolate what you SEE (PID/net/fs); Cgroups cap CPU/RAM quotas",
      ar: "تعزل Namespaces ما تراه العملية، وتحدّد Cgroups حصص الموارد كالذاكرة والمعالج"
    },
    distractors: [
      {
        en: "Namespaces reserve physical RAM quotas while Cgroups assign private VLAN MAC IPv4 links",
        ar: "تحجز Namespaces حصص الذاكرة بينما تعطي Cgroups عناوين شبكة MAC و IPv4 معزولة"
      },
      {
        en: "Both boot a completely independent Linux kernel binary per container cleanly via hypervisors",
        ar: "تشغّل الاثنتان نواة Linux مستقلة تماماً لكل حاوية عبر مراقب أجهزة افتراضية"
      },
      {
        en: "Cgroups strip Linux file descriptor syscalls cleanly while Namespaces encrypt swap pages",
        ar: "تجرد Cgroups نداءات واصفات الملفات بينما تشفر Namespaces صفحات التبديل"
      }
    ],
    explanation: {
      en: "Namespaces isolate view (PIDs, mounts, network stack) and Control Groups (`cgroups`) stop one noisy container starving host CPU/RAM.",
      ar: "الأولى توهم الحاوية بعزلتها الخاصة في الرؤية (عمليات، شبكة)، والثانية تمنعها من التهام موارد الخادم."
    }
  },
  {
    id: "V2-D10E-078",
    unitId: "unit-os-protection-security",
    sessionId: "sess-os-sec-acl-capabilities",
    domain: "Operating Systems",
    topic: "ACLs & Sandboxing",
    subtopic: "W^X Memory Policy (NX)",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What security principle does the OS **W^X (Write XOR Execute)** page policy enforce on virtual memory segments?",
      ar: "ما القاعدة الأمنية التي تفرضها سياسة **W^X (الكتابة أو التنفيذ لا كلاهما معاً)** على صفحات الذاكرة الافتراضية؟"
    },
    correct: {
      en: "A memory page is NEVER simultaneously writable AND executable",
      ar: "لا تكون أي صفحة ذاكرة قابلة للكتابة والتنفيذ معاً في الوقت نفسه أبداً"
    },
    distractors: [
      {
        en: "All user variables get XOR-encrypted dynamically with kernel PIDs on every swap page fetch",
        ar: "تُشفَّر كل متغيرات المستخدم عبر XOR برقم العملية عند كل جلب من التبديل"
      },
      {
        en: "Writable heap buffers automatically gain hardware ring-0 privilege bits after mmap",
        ar: "تنال مخازن الكومة القابلة للكتابة بتات صلاحية الحلقة صفر تلقائياً بعد الحجز"
      },
      {
        en: "Code pages must be writable continuously so JIT engines run without mprotect flips",
        ar: "يجب إبقاء صفحات الشيفرة قابلة للكتابة دائماً لعمل المترجمات دون تغيير الصلاحيات"
      }
    ],
    explanation: {
      en: "If stack/heap is RW- (never X) and code is R-X (never W), attackers injecting payload bytes via buffer overflows cannot execute them as CPU instructions.",
      ar: "منع التنفيذ من الصفحات القابلة للكتابة يوقف هجمات حقن الشيفرة مباشرة في المكدس أو الكومة."
    }
  }
];

export const SESSION_DEPTH10_PART5_BUNDLE = buildScopedQuestions(SPECS);
