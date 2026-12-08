import { CanonicalConcept } from "../../schema/concept";
import { defineConcept, defineUnit } from "./helpers";

export const EXISTING_CONCEPTS_PART1: Record<string, CanonicalConcept> = {
  "concept-computer-basics": defineConcept({
    id: "concept-computer-basics",
    title: {"en":"Computer Basics & Architecture","ar":"أساسيات الحاسوب والمعمارية"},
    description: {"en":"How CPU hardware, RAM, SSD storage, I/O devices, and the OS cooperate to run software.","ar":"كيف تتكامل وحدات المعالج والذاكرة والتخزين والإدخال/الإخراج ونظام التشغيل لتنفيذ البرامج."},
    units: [
defineUnit({
  "id": "unit-computer-basics-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Hardware, RAM & Operating Systems",
    "ar": "مكونات الحاسوب والذاكرة ونظام التشغيل"
  },
  "description": {
    "en": "Von Neumann architecture, Fetch-Decode-Execute CPU cycle, volatile RAM vs persistent SSD, and OS layers.",
    "ar": "معمارية فون نيومان، دورة عمل المعالج Fetch-Decode-Execute، الفرق بين RAM و SSD، ودور نظام التشغيل."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 35,
  "tags": [
    "hardware",
    "os",
    "architecture"
  ],
  "prerequisites": [],
  "objectives": {
    "en": [
      "Explain the role of the CPU Control Unit, ALU, Registers, RAM, and Secondary Storage.",
      "Trace the Fetch-Decode-Execute hardware cycle inside a modern processor.",
      "Distinguish User Mode applications from Kernel Mode services managed by the Operating System."
    ],
    "ar": [
      "فهم دور وحدة التحكم ووحدة الحساب والمنطق والمسجلات والذاكرة العشوائية والتخزين الدائم.",
      "تتبع خطوات دورة الجلب وفك الشفرة والتنفيذ (Fetch-Decode-Execute) داخل المعالج.",
      "التمييز بين وضع المستخدم ووضع النواة الذي يديره نظام التشغيل."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "cpu-cycle-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CrashCourse Computer Science: CPU & Memory",
      "url": "https://www.youtube.com/watch?v=FZGugFqDr60",
      "type": "video",
      "source": "Other"
    },
    {
      "title": "Operating Systems: Three Easy Pieces (Intro)",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      "type": "documentation",
      "source": "Other"
    },
    {
      "title": "roadmap.sh: Computer Science Roadmap",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Curriculum Roadmap",
      "language": "en",
      "description": {
        "en": "Visual architecture & computer systems overview map.",
        "ar": "خريطة تعلم شاملة لعلوم الحاسوب وهندسة المعالجات."
      }
    },
    {
      "title": "MDN: How the Web & Operating Hardware Interact",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
      "type": "documentation",
      "source": "MDN",
      "category": "Systems",
      "language": "en",
      "description": {
        "en": "Client/server hardware execution overview.",
        "ar": "نظرة عامة على تنفيذ الطلبات والعتاد."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-cb-hardware-model",
      "displayOrder": 1,
      "title": {
        "en": "Von Neumann Architecture, CPU, RAM & Storage",
        "ar": "معمارية فون نيومان والمعالج والذاكرة والتخزين"
      },
      "description": {
        "en": "Focused session covering Von Neumann Architecture, CPU, RAM & Storage inside Hardware, RAM & Operating Systems.",
        "ar": "جلسة مركزة تغطي معمارية فون نيومان والمعالج والذاكرة والتخزين ضمن وحدة مكونات الحاسوب والذاكرة ونظام التشغيل."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain the role of the CPU Control Unit, ALU, Registers, RAM, and Secondary Storage.",
          "Distinguish User Mode applications from Kernel Mode services managed by the Operating System."
        ],
        "ar": [
          "فهم دور وحدة التحكم ووحدة الحساب والمنطق والمسجلات والذاكرة العشوائية والتخزين الدائم.",
          "التمييز بين وضع المستخدم ووضع النواة الذي يديره نظام التشغيل."
        ]
      },
      "externalReferences": [
        {
          "title": "CrashCourse Computer Science: CPU & Memory",
          "url": "https://www.youtube.com/watch?v=FZGugFqDr60",
          "type": "video",
          "source": "Other"
        },
        {
          "title": "Operating Systems: Three Easy Pieces (Intro)",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
          "type": "documentation",
          "source": "Other"
        },
        {
          "title": "roadmap.sh: Computer Science Roadmap",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Curriculum Roadmap",
          "language": "en",
          "description": {
            "en": "Visual architecture & computer systems overview map.",
            "ar": "خريطة تعلم شاملة لعلوم الحاسوب وهندسة المعالجات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PRE-CPU-E-001",
        "PRE-RAM-E-004"
      ],
      "sections": [
        {
          "id": "sec-hw-intro",
          "type": "theory",
          "title": {
            "en": "The Von Neumann Architecture & Memory Hierarchy",
            "ar": "معمارية فون نيومان وهرمية الذاكرة"
          },
          "isRequired": true,
          "content": {
            "en": "Every modern computer builds upon three core hardware pillars connected via motherboard buses:\n\n1. CPU (Central Processing Unit): Contains the Control Unit (coordinating instruction flow), ALU (Arithmetic Logic Unit doing math/logic), and tiny ultra-fast Registers.\n2. RAM (Primary Volatile Memory): Stores active programs and data in fast random-access cells, cleared when power turns off.\n3. Secondary Storage (SSD/HDD): Non-volatile persistent drives preserving files and programs even without electricity.\n4. Input/Output & Operating System: Keyboard, display, network card, and disk interact safely through Kernel system calls rather than raw hardware writes.\n\n### Concrete Memory & Latency Walkthrough\n1. Program binary opens from NVMe SSD (~50 microseconds latency) into DDR DRAM (~80 nanoseconds).\n2. The CPU prefetcher pulls hot 64-byte cache lines into L1 Cache (~1 nanosecond) before execution.\n3. Registers sit directly inside ALU execution ports (~0.3 nanoseconds), holding active operands while the Program Counter increments instruction by instruction.",
            "ar": "يقوم الحاسوب الحديث على ركائز عتادية مترابطة عبر اللوحة الأم:\n\n1. المعالج (CPU): يضم وحدة التحكم، ووحدة الحساب والمنطق (ALU)، ومسجلات سريعة جداً (Registers).\n2. الذاكرة العشوائية (RAM): ذاكرة عمل سريعة لكنها متطايرة (تُمسح عند انقطاع الكهرباء).\n3. التخزين الثانوي (SSD/HDD): ذاكرة دائمة تحفظ البرامج والملفات بعد الإغلاق.\n4. نظام التشغيل (OS) والمدخلات والمخرجات: يدير الأجهزة والذاكرة عبر استدعاءات النظام (System Calls) بأمان.\n\n### تتبع عملي لتدرج الذاكرة والسرعة\n1. يُحمَّل ملف البرنامج من قرص SSD (بزمن وصول ~50 ميكروثانية) إلى ذاكرة DRAM (~80 نانوثانية).\n2. يجلب المعالج خطوط بيانات بحجم 64 بايت إلى L1 Cache (~1 نانوثانية) لتسريع الوصول المتتالي.\n3. تحتفظ الـ Registers بالمعاملات النشطة مباشرة بجوار وحدة ALU (~0.3 نانوثانية) مع تقدم عداد البرنامج PC."
          },
          "questions": [
            {
              "id": "q-hw-ram-ssd",
              "question": {
                "en": "Why must programs on an SSD be loaded into RAM before the CPU executes them efficiently?",
                "ar": "لماذا يتم تحميل البرامج من قرص SSD إلى الذاكرة العشوائية RAM قبل أن ينفذها المعالج بكفاءة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "RAM stores data forever after unplugging the PC",
                    "ar": "لأن RAM تحفظ البيانات للأبد"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "RAM provides orders-of-magnitude lower latency random byte access for the CPU's instruction pipeline",
                    "ar": "لأن RAM أسرع بمراحل هائلة في الوصول العشوائي لتزويد المعالج بالتعليمات والبيانات لحظياً"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "SSDs can only store images, not program bytes",
                    "ar": "لأن أقراص SSD تخزن الصور فقط"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "RAM latency is measured in nanoseconds (~50-100 ns) whereas SSDs operate in microseconds (~10-100 us); the CPU fetches active code/data from RAM.",
                "ar": "زمن الوصول إلى RAM بالنانو ثانية بينما القرص أبطأ بألف مرة، لذا تُحمل التعليمات والبيانات النشطة في RAM."
              }
            }
          ]
        },
        {
          "id": "sec-hw-mechanics",
          "type": "theory",
          "title": {
            "en": "Memory Hierarchy, Cache Hits & User vs Kernel Mode",
            "ar": "هرمية الذاكرة والـ Cache ووضع المستخدم والنواة"
          },
          "isRequired": true,
          "content": {
            "en": "Modern processors are orders of magnitude faster than RAM. To avoid stalling for hundreds of clock cycles on every memory read, hardware places tiny SRAM caches between registers and main DRAM:\n\n1. Registers (~1 cycle): Dozens of 64-bit slots directly inside the CPU core.\n2. L1 / L2 / L3 Cache (1 to 40 cycles): High-speed SRAM holding recently used contiguous cache lines (typically 64 bytes).\n3. Main Memory / RAM (~100 to 200 cycles): Gigabytes of DRAM storing running executables, stack frames, and heap allocations.\n4. Privilege Rings (Ring 0 Kernel vs Ring 3 User): Normal programs run in restricted User Mode. Reading a file or opening a socket invokes a System Call, safely handing control to the OS kernel.",
            "ar": "المعالجات الحديثة أسرع بمئات المرات من الذاكرة العشوائية RAM. ولتجنب انتظار المعالج طويلاً عند كل قراءة، توجد ذاكرة مخبئية سريعة (Cache) بين المسجلات وRAM:\n\n1. المسجلات Registers (~دورة واحدة): خانات فائقة السرعة داخل نواة المعالج.\n2. ذاكرة Cache (L1/L2/L3): ذاكرة SRAM صغيرة تحتفظ بالبيانات المستخدمة حديثاً ومجاوراتها (Cache Line بحجم 64 بايت).\n3. الذاكرة الرئيسية RAM: تخزن البرامج المفتوحة وبيانات Stack وHeap.\n4. وضع المستخدم ووضع النواة (User Mode vs Kernel Mode): لا يسمح للتطبيقات بلمس القرص أو الشبكة مباشرة؛ بل تطلب ذلك عبر System Call إلى نواة نظام التشغيل."
          },
          "questions": [
            {
              "id": "q-hw-cache-hit",
              "question": {
                "en": "Why does traversing contiguous array elements sequentially execute much faster than chasing random heap pointers?",
                "ar": "لماذا يكون المرور المتسلسل على عناصر مصفوفة متجاورة أسرع بكثير من تتبع مؤشرات عشوائية في الذاكرة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Arrays bypass the OS kernel completely when allocated",
                    "ar": "لأن المصفوفات لا تحتاج لحجز ذاكرة من النظام"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Heap pointers skip the ALU",
                    "ar": "لأن مؤشرات الذاكرة تتجاوز وحدة ALU"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Contiguous elements share 64-byte L1/L2 cache lines, giving high spatial locality and fewer RAM stalls",
                    "ar": "العناصر المتجاورة تشترك في Cache Line واحد (64 بايت)، مما يرفع نسبة الـ Cache Hits ويقلل انتظار RAM"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Fetching one cache line preloads neighboring bytes into L1 cache, so sequential loops hit warm cache instead of paying DRAM latency.",
                "ar": "عند قراءة عنصر في المصفوفة تجلب وحدة الذاكرة كامل خط Cache المجاور، مما يجعل القراءات التالية فورية."
              }
            }
          ]
        },
        {
          "id": "sec-hw-code",
          "type": "code",
          "title": {
            "en": "Simulating the Fetch-Decode-Execute Cycle",
            "ar": "نموذج برمجي لدورة الجلب وفك الشفرة والتنفيذ"
          },
          "isRequired": true,
          "content": {
            "en": "### How to Explore This Simulation\n- Notice how each instruction moves cleanly through **Fetch** -> **Decode** -> **Execute**.\n- Try modifying variables inside **Live JS Sandbox** to observe sequential execution step by step and measure loop timing in milliseconds.",
            "ar": "### خطوات تطبيق العملي وتعديل التجربة\n- راقب مرور كل تعليمة بمراحل الجلب ثم فك التشفير ثم التنفيذ.\n- جرّب تبويب **Live JS Sandbox** لتعديل عدد الدورات وملاحظة تأثير التكرار على الزمن."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "This loop captures the heartbeat of every processor: billions of times per second (Hz), the CPU fetches a binary word from RAM at `pc`, decodes what operation to perform, executes it on registers, and advances `pc`.",
            "ar": "تلخص هذه الحلقة نبض المعالج: مليارات المرات في الثانية يجلب تعليمة من الذاكرة عند المؤشر pc، ويفك شفرتها، وينفذها في المسجلات وALU، ثم ينتقل للتعليمة التالية."
          },
          "expectedOutput": "Cycles continuously until HALT opcode sets cpuRunning = false",
          "questions": [
            {
              "id": "q-hw-pc-step",
              "question": {
                "en": "In the Fetch-Decode-Execute loop above, what happens immediately after the ALU executes the current instruction?",
                "ar": "في حلقة Fetch-Decode-Execute أعلاه، ما الخطوة التي تلي تنفيذ التعليمة في ALU؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "RAM is cleared before the next cycle",
                    "ar": "تُفرّغ الذاكرة العشوائية RAM بالكامل"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "The OS shuts down the process",
                    "ar": "يغلق نظام التشغيل البرنامج فوراً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "The Program Counter (pc) advances to locate the next instruction address",
                    "ar": "يتقدم عداد البرنامج (pc) للإشارة إلى عنوان التعليمة التالية"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Advancing pc (or updating it on branches/jumps) ensures the Fetch stage loads the right next instruction word.",
                "ar": "تحديث عداد البرنامج pc يوجّه المعالج إلى العنوان الصحيح للتعليمة القادمة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cb-os-interface",
      "displayOrder": 2,
      "title": {
        "en": "Operating System Role, Kernel Modes & Syscalls",
        "ar": "دور نظام التشغيل ووضع النواة ونداءات النظام"
      },
      "description": {
        "en": "Focused session covering Operating System Role, Kernel Modes & Syscalls inside Hardware, RAM & Operating Systems.",
        "ar": "جلسة مركزة تغطي دور نظام التشغيل ووضع النواة ونداءات النظام ضمن وحدة مكونات الحاسوب والذاكرة ونظام التشغيل."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace the Fetch-Decode-Execute hardware cycle inside a modern processor."
        ],
        "ar": [
          "تتبع خطوات دورة الجلب وفك الشفرة والتنفيذ (Fetch-Decode-Execute) داخل المعالج."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-hw-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive CPU Cycle & Register Lab",
            "ar": "مختبر محاكاة دورة المعالج والذاكرة التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Fetch, Decode, Execute Cycle\nInspect how the Program Counter (PC), Instruction Register, Control Unit, ALU, and DRAM bus coordinate step by step.\n\n**Experiments to Run:**\n1. Step forward through `LOAD`, `ADD`, and `STORE` instructions while watching the PC increment.\n2. Notice how register reads operate in a single clock beat whereas RAM lookups stall longer.\n3. Compare Control Unit decoding against ALU arithmetic output.",
            "ar": "### المعمل التفاعلي: دورة الجلب وفك التشفير والتنفيذ\nتتبّع تفاعل عداد البرنامج PC ووحدة التحكم ووحدة الحساب والمنطق ALU وذاكرة RAM خطوة بخطوة.\n\n**تجارب مقترحة:**\n1. انتقل عبر تعليمات الجلب والجمع والتخزين مع مراقبة تغير قيمة PC.\n2. لاحظ سرعة قراءة المسجلات مقارنة بتأخير الوصول إلى RAM.\n3. قارن بين فك التشفير المنطقي ونتيجة وحدة ALU."
          },
          "interactiveModuleId": "cpu-cycle-visualizer"
        },
        {
          "id": "sec-hw-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Common Beginner Misconceptions & Summary",
            "ar": "مفاهيم مغلوطة شائعة وملخص الوحدة"
          },
          "isRequired": true,
          "content": {
            "en": "• RAM vs Storage confusion: Saving a file writes to persistent disk (SSD), while running a variable/app resides in volatile RAM.\n• Hardware protection: Ordinary apps cannot directly access another app's physical RAM thanks to the OS & MMU memory isolation.\n\n### Diagnostic Checklist Before Optimization\n- **Don't treat SSD speed like RAM speed:** Frequent unbuffered disk writes bottleneck orders of magnitude worse than pure CPU math.\n- **Verify privilege boundaries:** Hardware ports and raw memory belong exclusively to Kernel Mode; user apps interact via OS System Calls.",
            "ar": "• الخلط بين RAM و SSD: حفظ الملف يخزن على SSD الدائم، أما تشغيل المتغيرات والتطبيقات فيحدث داخل RAM المؤقتة.\n• عزل الذاكرة: لا تستطيع البرامج العادية العبث بذاكرة برامج أخرى بفضل حماية نظام التشغيل.\n\n### قائمة تحقق هندسية قبل التحسين\n- **لا تخلط بين سرعة القرص و RAM:** الكتابة المتكررة للقرص تبطئ النظام بآلاف المرات مقارنة بعمليات الـ CPU.\n- **احترم حدود الصلاحيات:** إدارة العتاد حكر على Kernel Mode بينما تطلب البرامج الخدمات عبر System Calls."
          },
          "questions": [
            {
              "id": "q-hw-pitfall-perf",
              "question": {
                "en": "A student runs a program twice: once reading 10 MB sequentially from a fast buffer, and once making 100,000 tiny unbuffered disk writes. Why is the second run vastly slower?",
                "ar": "لماذا يكون تنفيذ 100,000 عملية كتابة صغيرة غير مجمّعة على القرص أبطأ بكثير من كتابة 10 ميجابايت دفعة واحدة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Every unbuffered write triggers a User-to-Kernel mode switch and SSD I/O overhead",
                    "ar": "لأن كل عملية كتابة صغيرة تفرض انتقالاً مكلفاً إلى وضع النواة (System Call) وانتظاراً لإدخال/إخراج القرص"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "SSDs reject small buffers cleanly",
                    "ar": "لأن أقراص SSD لا تدعم الحجوم الصغيرة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "10 MB buffers always stay inside L1 registers",
                    "ar": "لأن 10 ميجابايت تُخزن داخل مسجلات CPU"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Buffering batches data in RAM so the program makes far fewer system calls and disk round-trips.",
                "ar": "التخزين المؤقت (Buffering) يجمّع البيانات في RAM لتقليل عدد استدعاءات النظام والوصول الفعلي للقرص."
              }
            }
          ]
        },
        {
          "id": "sec-hw-summary",
          "type": "summary",
          "title": {
            "en": "Hardware & OS Foundations Checklist",
            "ar": "ملخص ومراجعة معمارية الحاسوب ونظام التشغيل"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- CPU = Control Unit + ALU + Registers driving the Fetch-Decode-Execute heartbeat.\n- Memory Hierarchy trades size for speed: Registers -> L1/L2/L3 Cache -> RAM (volatile) -> SSD/HDD (persistent).\n- OS kernels isolate processes, manage virtual memory, and broker safe I/O through System Calls.\n\nReview Question: Remember why keeping data contiguous matters when you study Arrays vs Linked Lists later!\n\n### Hands-On Mastery Exercise\nTrace one full program startup from clicking an executable icon to executing its first `ADD` instruction inside the CPU, naming all 4 storage tiers crossed.",
            "ar": "أهم النقاط الأساسية:\n- المعالج يجمع وحدة التحكم وALU والمسجلات لتنفيذ دورة الجلب وفك الشفرة والتنفيذ.\n- هرمية الذاكرة توازن بين السرعة والسعة: المسجلات ثم Cache ثم RAM المتطايرة ثم التخزين الدائم.\n- نظام التشغيل يعزل العمليات ويوفر بوابة آمنة للعتاد عبر استدعاءات النظام.\n\n### تمرين تطبيقي عملي\nتتبّع خطوات تشغيل برنامج من لحظة النقر عليه في القرص حتى تنفيذ أول عملية `ADD` بالمعالج مع تسمية طبقات التخزين الأربع."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OS-CONC-E-001",
    "OS-SYSC-E-001",
    "PF-MEM-H-001",
    "PRE-BIN-E-001",
    "PRE-CPU-M-002",
    "PRE-OS-E-002",
    "PRE-CPU-E-003",
    "PRE-BUS-H-005",
    "EXP-CPU-101",
    "EXP-CPU-102",
    "EXP-CPU-103",
    "EXP-CPU-104",
    "EXP-CPU-105"
  ]
})
    ]
  }),
  "concept-data-representation": defineConcept({
    id: "concept-data-representation",
    title: {"en":"Data Representation & Encoding","ar":"تمثيل البيانات والترميز"},
    description: {"en":"Bits, bytes, base-2/8/10/16 number systems, ASCII, Unicode UTF-8, and Boolean logic.","ar":"البتات والبايتات، أنظمة العد الثنائي والثماني والعشري والست عشري، ترميز النصوص والمنطق الرقمي."},
    units: [
defineUnit({
  "id": "unit-data-representation-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Bits, Bytes & Number Systems (Bin/Dec/Oct/Hex)",
    "ar": "البتات والبايتات وأنظمة العدّ"
  },
  "description": {
    "en": "Converting between Decimal, Binary, Octal, and Hexadecimal and representing text via ASCII & Unicode.",
    "ar": "التحويل بين العشري والثنائي والثماني والست عشري وتمثيل النصوص عبر ASCII و Unicode."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 35,
  "tags": [
    "binary",
    "bits",
    "encoding"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-computer-basics-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Convert positive integers cleanly between Decimal, Binary, Octal, and Hexadecimal.",
      "Explain why 2 hexadecimal digits encode 1 full 8-bit Byte.",
      "Contrast 7-bit ASCII with variable-width UTF-8 Unicode encoding."
    ],
    "ar": [
      "التحويل بدقة بين النظام العشري والثنائي والثماني والست عشري.",
      "فهم سبب تمثيل كل بايت (8 بت) بخانتين في النظام الست عشري Hex.",
      "المقارنة بين ترميز ASCII وترميز Unicode UTF-8 متعدد اللغات."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "binary-converter-visualizer"
  ],
  "externalReferences": [
    {
      "title": "Unicode & UTF-8 Explained",
      "url": "https://home.unicode.org/",
      "type": "documentation",
      "source": "Other"
    },
    {
      "title": "MDN: Number & UTF-8 Text Encoding Overview",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/UTF-8",
      "type": "documentation",
      "source": "MDN",
      "category": "Web Standards",
      "language": "en",
      "description": {
        "en": "How UTF-8 variable-length byte sequences encode Unicode.",
        "ar": "شرح آلية ترميز UTF-8 متغير الطول."
      }
    },
    {
      "title": "cppreference: Fundamental Types & Limits",
      "url": "https://en.cppreference.com/w/cpp/language/types",
      "type": "documentation",
      "source": "cppreference",
      "category": "Language Reference",
      "language": "en",
      "description": {
        "en": "Fixed width integer sizes, ranges, and floating-point limits.",
        "ar": "مرجع أحجام الأنواع الأساسية وحدود الأعداد الصحيحة والعشرية."
      }
    },
    {
      "title": "MDN: Bitwise Representation & Operators",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators",
      "type": "documentation",
      "source": "MDN",
      "category": "Encoding",
      "language": "en",
      "description": {
        "en": "JavaScript number encoding and bitwise representation reference.",
        "ar": "مرجع تمثيل الأرقام والعمليات البتية."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-drep-number-systems",
      "displayOrder": 1,
      "title": {
        "en": "Bits, Bytes & Base Conversions (Bin/Oct/Dec/Hex)",
        "ar": "البتات والبايتات والتحويل بين أنظمة العد"
      },
      "description": {
        "en": "Focused session covering Bits, Bytes & Base Conversions (Bin/Oct/Dec/Hex) inside Bits, Bytes & Number Systems (Bin/Dec/Oct/Hex).",
        "ar": "جلسة مركزة تغطي البتات والبايتات والتحويل بين أنظمة العد ضمن وحدة البتات والبايتات وأنظمة العدّ."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Convert positive integers cleanly between Decimal, Binary, Octal, and Hexadecimal."
        ],
        "ar": [
          "التحويل بدقة بين النظام العشري والثنائي والثماني والست عشري."
        ]
      },
      "externalReferences": [
        {
          "title": "Unicode & UTF-8 Explained",
          "url": "https://home.unicode.org/",
          "type": "documentation",
          "source": "Other"
        },
        {
          "title": "MDN: Number & UTF-8 Text Encoding Overview",
          "url": "https://developer.mozilla.org/en-US/docs/Glossary/UTF-8",
          "type": "documentation",
          "source": "MDN",
          "category": "Web Standards",
          "language": "en",
          "description": {
            "en": "How UTF-8 variable-length byte sequences encode Unicode.",
            "ar": "شرح آلية ترميز UTF-8 متغير الطول."
          }
        },
        {
          "title": "cppreference: Fundamental Types & Limits",
          "url": "https://en.cppreference.com/w/cpp/language/types",
          "type": "documentation",
          "source": "cppreference",
          "category": "Language Reference",
          "language": "en",
          "description": {
            "en": "Fixed width integer sizes, ranges, and floating-point limits.",
            "ar": "مرجع أحجام الأنواع الأساسية وحدود الأعداد الصحيحة والعشرية."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PRE-REP-E-002",
        "PRE-BIN-E-001",
        "EXP-REP-101"
      ],
      "sections": [
        {
          "id": "sec-bin-theory",
          "type": "theory",
          "title": {
            "en": "Base-2, Base-16 & Character Encoding (ASCII/UTF-8)",
            "ar": "النظام الثنائي والست عشري وترميز الأحرف"
          },
          "isRequired": true,
          "content": {
            "en": "Transistors represent two voltage states: 0 (OFF) and 1 (ON), called a Bit. Grouping 8 bits forms 1 Byte (2⁸ = 256 combinations: 0..255).\n\nBecause raw binary is hard to read (`01000001`), engineers use Hexadecimal (Base-16: digits 0-9, A-F) since 4 bits fit cleanly into 1 Hex digit (`0100 0001` -> `0x41`).\n\nText Characters map integers to glyphs: ASCII assigns 65 (`0x41`) -> `'A'`, while UTF-8 expands cleanly across Arabic letters (`'أ'`), CJK scripts, and emojis without breaking ASCII.\n\n### Worked Conversion & UTF-8 Precision Example\n- Convert decimal `173` to binary: `128 + 32 + 8 + 4 + 1 = 10101101` (`0xAD` in hex).\n- ASCII letter `'B'` uses 1 byte `0x42` (`66`); Arabic `'م'` (`U+0645`) spans 2 bytes in UTF-8 (`D9 85`), while emojis consume 4 UTF-8 bytes.",
            "ar": "تعتمد المعالجات على حالتين للتيار الكهربائي (0 و 1) تُعرفان بالبت (Bit). كل 8 بتات تشكل بايت (Byte) يتسع لـ 256 قيمة.\n\nلتسهيل القراءة نستخدم النظام الست عشري (Hexadecimal) لأن كل خانة فيه (من 0 إلى F) تعادل 4 بتات بالضبط، فيُمثَّل البايت بخانتين مثل `0x41`.\n\nلتمثيل النصوص: يخصص معيار ASCII الرقم 65 لحرف `'A'`، بينما يدعم معيار UTF-8/Unicode جميع اللغات العالمية بما فيها العربية والإيموجي.\n\n### مثال تحويل رقمي وتمثيل UTF-8\n- تحويل العدد العشري `173` للثنائي: `128 + 32 + 8 + 4 + 1 = 10101101` أي `0xAD` بالست عشري.\n- الحرف `'B'` يأخذ بايتاً واحداً `0x42` (`66`) في ASCII، بينما يأخذ الحرف العربي في UTF-8 بايتين، وتأخذ الرموز التعبيرية 4 بايتات."
          },
          "questions": [
            {
              "id": "q-bin-dec-42",
              "question": {
                "en": "What is the hexadecimal representation of decimal 255 (binary 1111 1111)?",
                "ar": "ما التمثيل الست عشري (Hex) للرقم العشري 255 (1111 1111 بالثنائي)؟"
              },
              "options": [
                {
                  "id": "fe",
                  "text": {
                    "en": "0xFE",
                    "ar": "0xFE"
                  }
                },
                {
                  "id": "a5",
                  "text": {
                    "en": "0xA5",
                    "ar": "0xA5"
                  }
                },
                {
                  "id": "ff",
                  "text": {
                    "en": "0xFF",
                    "ar": "0xFF"
                  }
                }
              ],
              "correctAnswerId": "ff",
              "explanation": {
                "en": "Each nibble `1111` equals 8+4+2+1 = 15, which is digit `F` in hexadecimal, giving `0xFF`.",
                "ar": "كل مجموعة 4 بتات `1111` تساوي 15 أي الرمز `F`، فيكون الناتج `0xFF`."
              }
            }
          ]
        },
        {
          "id": "sec-bin-mechanics",
          "type": "theory",
          "title": {
            "en": "Signed Two's Complement, IEEE 754 & UTF-8 Precision",
            "ar": "التمثيل المتمم الثنائي والأعداد العشرية وUTF-8"
          },
          "isRequired": true,
          "content": {
            "en": "Unsigned binary only stores zero and positive values. Real systems represent negatives, decimals, and multilingual text uniformly in bits:\n\n1. Two's Complement (Signed Integers): Flip all bits and add 1 to negate a number. An 8-bit signed byte spans -128 to +127 cleanly with one single zero (`00000000`) and identical addition hardware.\n2. IEEE 754 Floating Point: Splits bits into Sign, Exponent, and Mantissa. Binary fractions like `0.1` are repeating in base-2, which is why `0.1 + 0.2 === 0.30000000000000004` in floats (never use float for money; use integer cents or decimal!).\n3. ASCII (7-bit) vs UTF-8 (1 to 4 bytes): ASCII fits English characters (`'A' = 65`) in 1 byte, while UTF-8 remains backwards compatible with ASCII and encodes Arabic, emojis, and all Unicode cleanly.",
            "ar": "الأعداد الثنائية غير المؤشرة تمثل الموجب والصفر فقط، لذا طُوّرت أنظمة موحدة للأعداد السالبة والعشرية والنصوص:\n\n1. المتمم الثنائي (Two's Complement): لعكس إشارة رقم صحيح نعكس كل البتات ونضيف 1، مما يمنح صفراً واحداً ويجعل دارة الجمع واحدة للموجب والسالب.\n2. الفاصلة العائمة IEEE 754: تقسّم البتات إلى إشارة وأسّ ومقدار عشري؛ ولأن الرقم `0.1` دوري في النظام الثنائي تحدث فروق دقيقة في الحساب العشري، لذا لا نستخدم Float للمبالغ المالية.\n3. ترميز النصوص ASCII وUTF-8: يغطي ASCII الحروف الإنجليزية في بايت واحد، بينما يتوافق UTF-8 معه ويدعم العربية والرموز كافة باستخدام 1 إلى 4 بايت."
          },
          "questions": [
            {
              "id": "q-bin-float-trap",
              "question": {
                "en": "Why should financial totals (like $19.99 + $0.01) be stored as integer cents or fixed decimal rather than binary `float`/`double`?",
                "ar": "لماذا يُفضّل تخزين المبالغ المالية كأعداد صحيحة بالقرش/السنت أو Decimal بدلاً من `float`/`double`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Base-2 floating point rounds decimal tenths like 0.1 slightly, accumulating penny rounding drift",
                    "ar": "لأن الفاصلة العائمة بالأساس 2 تُقرّب كسوراً عشرية مثل 0.1، مما يسبب أخطاء تقريب في المعاملات المالية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "CPUs refuse division on double types",
                    "ar": "لأن المعالجات لا تقبل قسمة نوع double"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Floats cannot represent integers at all",
                    "ar": "لأن نوع float لا يخزن الأعداد الصحيحة نهائياً"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Exact base-10 fractions like 1/10 become non-terminating binary fractions in IEEE 754, causing subtle equality and summation bugs.",
                "ar": "الكسر العشري 0.1 يتحول إلى كسر غير منتهٍ في الثنائي، لذا تحدث فروق عند الجمع والمقارنة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-drep-signed-overflow",
      "displayOrder": 2,
      "title": {
        "en": "Two's Complement Signed Integers & Overflow",
        "ar": "المتمم الثنائي للأعداد السالبة وتجاوز السعة"
      },
      "description": {
        "en": "Focused session covering Two's Complement Signed Integers & Overflow inside Bits, Bytes & Number Systems (Bin/Dec/Oct/Hex).",
        "ar": "جلسة مركزة تغطي المتمم الثنائي للأعداد السالبة وتجاوز السعة ضمن وحدة البتات والبايتات وأنظمة العدّ."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain why 2 hexadecimal digits encode 1 full 8-bit Byte."
        ],
        "ar": [
          "فهم سبب تمثيل كل بايت (8 بت) بخانتين في النظام الست عشري Hex."
        ]
      },
      "assessmentQuestionIds": [
        "PRE-REP-M-004",
        "PRE-REP-H-006",
        "EXP-REP-102",
        "EXP-BIT-103"
      ],
      "sections": [
        {
          "id": "sec-bin-code",
          "type": "code",
          "title": {
            "en": "Decimal-to-Binary & ASCII Code Inspection",
            "ar": "تحويل العشري إلى ثنائي وفحص رموز ASCII"
          },
          "isRequired": true,
          "content": {
            "en": "### Code Inspection & Sandbox Experiment\n- Review how modular division (`% 2`) extracts bits from least significant up to most significant bit.\n- Test `(0.1 + 0.2) === 0.3` in **Live JS Sandbox** and verify why financial systems store cents as integers (`10 + 20 === 30`) instead of binary floats.",
            "ar": "### تتبع الكود وتجربة مختبر JavaScript\n- تتبّع كيف يستخرج باقي القسمة `% 2` الخانات الثنائية من اليمين لليسار.\n- اختبر `(0.1 + 0.2) === 0.3` في **Live JS Sandbox** لفهم سبب استخدام الأعداد الصحيحة للحسابات المالية."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Inspecting `'A'` reveals how a single memory byte simultaneously reads as character `'A'`, decimal `65`, hex `0x41`, and binary `01000001`.",
            "ar": "يوضح هذا المثال أن نفس البايت في الذاكرة يقرأ كحرف `'A'`، ورقم عشري `65`، وست عشري `0x41`، وثنائي `01000001`."
          },
          "expectedOutput": "Dec: 65 Hex: 0x41 Bin: 01000001",
          "questions": [
            {
              "id": "q-bin-hex-mask",
              "question": {
                "en": "When an engineer prints `0xFF` in hexadecimal, what 8-bit binary pattern and decimal value does it equal?",
                "ar": "عند استخدام القيمة السداسية عشرية `0xFF`، ما قيمتها في النظام الثنائي والعشري؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "11111111 in binary (255 in decimal)",
                    "ar": "11111111 في الثنائي (255 في العشري)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "10101010 in binary (170 in decimal)",
                    "ar": "10101010 في الثنائي (170 في العشري)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "00001111 in binary (15 in decimal)",
                    "ar": "00001111 في الثنائي (15 في العشري)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Each hex digit maps cleanly to 4 bits: `F` = `1111` (15), so `0xFF` = `11111111` = 15*16 + 15 = 255.",
                "ar": "كل خانة Hex تمثل 4 بتات، والرمز F يساوي 1111 (15)، فيكون المجموع 255."
              }
            }
          ]
        },
        {
          "id": "sec-bin-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive 8-Bit Binary, Hex & ASCII Converter",
            "ar": "مختبر التحويل التفاعلي للبتات والأنظمة العددية"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: 8-Bit Binary, Hex & ASCII Encoding\nExperiment directly with bit toggles to master base-2 positional weights (`128, 64, 32, 16, 8, 4, 2, 1`), nibble-to-hex grouping, and ASCII byte encoding.\n\n**Experiments to Run:**\n1. Toggle bits `6` and `0` (`64 + 1 = 65`) and verify uppercase `'A'` in ASCII (`0x41`).\n2. Turn on bit `5` (`+32 -> 97`) to witness how lowercase `'a'` (`0x61`) relates directly to `'A'`.\n3. Observe integer overflow wrap when passing `255` (`11111111`).",
            "ar": "### المعمل التفاعلي: التحويل الثنائي والست عشري و ASCII\nجرّب تشغيل وإطفاء البتات لفهم أوزان النظام الثنائي وتجميع كل 4 بتات إلى Hex وترجمة ASCII.\n\n**تجارب مقترحة:**\n1. فعّل البت `6` والبت `0` (`64 + 1 = 65`) لمشاهدة الحرف `'A'` (`0x41`).\n2. أضف البت `5` (`+32`) لتلاحظ تحول `'A'` إلى `'a'` (`0x61`).\n3. اختبر أقصى قيمة لبايت واحد عند `255` (`11111111`)."
          },
          "interactiveModuleId": "binary-converter-visualizer"
        }
      ]
    },
    {
      "id": "sess-drep-encoding-ieee754",
      "displayOrder": 3,
      "title": {
        "en": "ASCII, UTF-8 Unicode & IEEE-754 Floating Point",
        "ar": "ترميز ASCII وUTF-8 والتمثيل العائم IEEE-754"
      },
      "description": {
        "en": "Focused session covering ASCII, UTF-8 Unicode & IEEE-754 Floating Point inside Bits, Bytes & Number Systems (Bin/Dec/Oct/Hex).",
        "ar": "جلسة مركزة تغطي ترميز ASCII وUTF-8 والتمثيل العائم IEEE-754 ضمن وحدة البتات والبايتات وأنظمة العدّ."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Contrast 7-bit ASCII with variable-width UTF-8 Unicode encoding."
        ],
        "ar": [
          "المقارنة بين ترميز ASCII وترميز Unicode UTF-8 متعدد اللغات."
        ]
      },
      "assessmentQuestionIds": [
        "PRE-REP-E-005",
        "PRE-REP-M-003",
        "EXP-REP-103",
        "EXP-REP-104",
        "EXP-REP-105"
      ],
      "sections": [
        {
          "id": "sec-bin-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Integer Overflow, Endianness & Encoding Bugs",
            "ar": "أخطاء شائعة: الفيضان الرقمي والترميز الخاطئ"
          },
          "isRequired": true,
          "content": {
            "en": "Watch for these binary traps:\n- Signed Overflow: Adding 1 to maximum 32-bit `int` (`2,147,483,647`) wraps into `-2,147,483,648` in two's complement (Undefined Behavior in C/C++!).\n- Mojibake: Decoding UTF-8 Arabic text as Latin-1 scrambles characters into unreadable symbols.\n- Mixing Bits vs Bytes: 100 Mbps network speed equals 12.5 MB/s, not 100 MB/s.\n\n### Defensive Encoding & Overflow Guard\n- Always track byte length vs character count (`string.length` in UTF-16 vs UTF-8 `Buffer.byteLength`).\n- Guard fixed-width integer arithmetic against wraparound overflow (`int32` max `2,147,483,647`).",
            "ar": "انتبه لهذه الأخطاء الشائعة:\n- Overflow: إضافة 1 لأكبر قيمة صحيحة 32-بت يلتف إلى رقم سالب أو سلوك غير معرّف في C++.\n- تشوّه النصوص: فك تشفير UTF-8 كأنه ASCII/Latin-1 يفسد الحروف العربية.\n- الخلط بين Bit وByte: سرعة 100 Mbps تساوي 12.5 ميجابايت في الثانية.\n\n### أخطاء شائعة في الترميز والفيضان\n- فرّق بين عدد الأحرف وعدد البايتات الفعلية عند التعامل مع نصوص UTF-8 متعددة اللغات.\n- انتبه لحدود الأعداد الصحيحة ذات 32 بت (`2,147,483,647`) عند ضرب أو جمع أرقام كبيرة."
          },
          "questions": [
            {
              "id": "q-bin-bits-bytes",
              "question": {
                "en": "How many distinct values can a single 8-bit unsigned byte represent?",
                "ar": "كم عدداً من القيم المختلفة يمكن تمثيله في بايت واحد (8 بت) بدون إشارة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "8 values (0 through 7)",
                    "ar": "8 قيم (من 0 إلى 7)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "64 values (0 through 63)",
                    "ar": "64 قيمة (من 0 إلى 63)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "256 values (0 through 255)",
                    "ar": "256 قيمة (من 0 إلى 255)"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "With 8 binary positions, 2^8 = 256 combinations span integers 0 through 255.",
                "ar": "باستخدام 8 بتات نحصل على 2 أس 8 = 256 احتمالاً من 0 إلى 255."
              }
            }
          ]
        },
        {
          "id": "sec-bin-summary",
          "type": "summary",
          "title": {
            "en": "Data Representation Quick Summary",
            "ar": "ملخص تمثيل البيانات والأنظمة العددية"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Base-2 fits hardware switches; Base-16 (Hex) groups 4 bits per digit cleanly for memory addresses and colors.\n- Two's complement unifies signed subtraction/addition; IEEE 754 handles wide real numbers with small decimal rounding limits.\n- Always standardize on UTF-8 for Unicode text across APIs and databases.\n\n### Applied Drill\nConvert hexadecimal `0xF4` back into both unsigned decimal and signed 8-bit Two's Complement integers manually, then double-check in the Binary Converter lab.",
            "ar": "الخلاصة:\n- النظام الثنائي لغة الدوائر المنطقية، والسداسي عشري يختصر كل 4 بتات في رمز واحد.\n- المتمم الثنائي يوحّد تمثيل الأعداد السالبة، وUTF-8 يحفظ النصوص العالمية واللغة العربية بدقة.\n\n### تدريب عملي سريع\nحوّل القيمة `0xF4` يدوياً إلى نظام عشري غير موقع وإلى عدد موقع بنظام Two's Complement ثم تحقق من المحول التفاعلي."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "PF-BIT-M-001",
    "PF-VAR-E-001",
    "DM-PRODR-E-001",
    "DM-PROP-E-001"
  ]
}),
defineUnit({
  "id": "unit-binary-arithmetic-encoding",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Binary Arithmetic & Boolean Logic Gates",
    "ar": "العمليات الثنائية وبوابات المنطق الرقمي"
  },
  "description": {
    "en": "Binary addition, Two's Complement signed integers, bitwise masking, and hardware AND/OR/XOR gates.",
    "ar": "الجمع الثنائي، تمثيل الأعداد السالبة (Two's Complement)، والبوابات المنطقية AND/OR/XOR."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 35,
  "tags": [
    "binary",
    "bitwise",
    "boolean-algebra",
    "logic"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-data-representation-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Perform binary addition with carry bits.",
      "Explain how Two's Complement encodes negative numbers cleanly for addition.",
      "Evaluate digital AND, OR, NOT, XOR, and De Morgan equivalents."
    ],
    "ar": [
      "إجراء الجمع الثنائي مع حمل البتات (Carry).",
      "فهم تمثيل الأعداد السالبة بنظام المتمم الثنائي (Two's Complement).",
      "تحليل بوابات المنطق الرقمي الأساسية AND و OR و NOT و XOR."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "truth-table-visualizer"
  ],
  "externalReferences": [
    {
      "title": "MDN: Bitwise Operators Guide",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#bitwise_operators",
      "type": "documentation",
      "source": "MDN",
      "category": "Reference",
      "language": "en",
      "description": {
        "en": "Bitwise AND, OR, XOR, NOT, and shift mechanics.",
        "ar": "دليل المعاملات الثنائية والمنطقية."
      }
    },
    {
      "title": "cppreference: Fundamental Types & Bit Representation",
      "url": "https://en.cppreference.com/w/cpp/language/types",
      "type": "documentation",
      "source": "cppreference",
      "category": "Integers",
      "language": "en",
      "description": {
        "en": "Signed Two's Complement width guarantees in C++.",
        "ar": "مرجع تمثيل الأعداد الموقعة في C++."
      }
    },
    {
      "title": "roadmap.sh: Computer Science Binary & Architecture",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "CS Foundations",
      "language": "en",
      "description": {
        "en": "How binary arithmetic connects to ALU hardware and CS core.",
        "ar": "خارطة ربط المنطق الثنائي بمعمارية المعالج."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-bin-adders-bitwise",
      "displayOrder": 1,
      "title": {
        "en": "Binary Addition, Bit Shifts & Bitwise Masks",
        "ar": "الجمع الثنائي والإزاحة والأقنعة البتية"
      },
      "description": {
        "en": "Focused session covering Binary Addition, Bit Shifts & Bitwise Masks inside Binary Arithmetic & Boolean Logic Gates.",
        "ar": "جلسة مركزة تغطي الجمع الثنائي والإزاحة والأقنعة البتية ضمن وحدة العمليات الثنائية وبوابات المنطق الرقمي."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Perform binary addition with carry bits.",
          "Evaluate digital AND, OR, NOT, XOR, and De Morgan equivalents."
        ],
        "ar": [
          "إجراء الجمع الثنائي مع حمل البتات (Carry).",
          "تحليل بوابات المنطق الرقمي الأساسية AND و OR و NOT و XOR."
        ]
      },
      "externalReferences": [
        {
          "title": "MDN: Bitwise Operators Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#bitwise_operators",
          "type": "documentation",
          "source": "MDN",
          "category": "Reference",
          "language": "en",
          "description": {
            "en": "Bitwise AND, OR, XOR, NOT, and shift mechanics.",
            "ar": "دليل المعاملات الثنائية والمنطقية."
          }
        },
        {
          "title": "cppreference: Fundamental Types & Bit Representation",
          "url": "https://en.cppreference.com/w/cpp/language/types",
          "type": "documentation",
          "source": "cppreference",
          "category": "Integers",
          "language": "en",
          "description": {
            "en": "Signed Two's Complement width guarantees in C++.",
            "ar": "مرجع تمثيل الأعداد الموقعة في C++."
          }
        },
        {
          "title": "roadmap.sh: Computer Science Binary & Architecture",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "CS Foundations",
          "language": "en",
          "description": {
            "en": "How binary arithmetic connects to ALU hardware and CS core.",
            "ar": "خارطة ربط المنطق الثنائي بمعمارية المعالج."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PRE-BIT-E-002",
        "PRE-BIT-M-003",
        "PRE-BIT-M-004",
        "PRE-BIT-H-006",
        "EXP-BIT-101",
        "EXP-BIT-102",
        "EXP-BIT-104"
      ],
      "sections": [
        {
          "id": "sec-ba-theory",
          "type": "theory",
          "title": {
            "en": "Two's Complement & Digital Logic Gates",
            "ar": "متمم الاثنين والبوابات المنطقية"
          },
          "isRequired": true,
          "content": {
            "en": "How do CPUs subtract without a separate subtraction circuit? Through Two's Complement! Negating an integer `-x` flips all bits and adds 1 (`~x + 1`), allowing `5 + (-3)` to use the exact same binary adder circuitry.\n\nAt the silicon level, every CPU calculation reduces to Logic Gates:\n• AND (`∧`): 1 only when BOTH inputs are 1\n• OR (`∨`): 1 when AT LEAST ONE input is 1\n• XOR (`⊕`): 1 when inputs DIFFER (addition mod 2 without carry)\n• NOT (`¬`): flips 0 <-> 1.\n\n### Worked Two's Complement & Bitmask Example\n- Representing `-5` in 8 bits: start with `5 = 00000101`, flip every bit `11111010`, add `+1` -> `11111011` (`0xFB`). Notice `00000101 + 11111011 = 00000000` (carry discarded).\n- Bitmask permissions (`READ=1`, `WRITE=2`, `EXEC=4`): `READ | WRITE = 3` checks write access instantly via `(flags & WRITE) != 0`.",
            "ar": "تمثل المعالجات الأعداد السالبة عبر المتمم الثنائي (Two's Complement) بعكس البتات وإضافة 1 (`~x + 1`)، لتتم عمليات الجمع والطرح بنفس الدائرة.\n\nوتُبنى هذه الدوائر من بوابات المنطق:\n• بوابة AND: ناتجها 1 فقط إذا كان المدخلان 1.\n• بوابة OR: ناتجها 1 إذا كان أحد المدخلين 1 على الأقل.\n• بوابة XOR: ناتجها 1 عند اختلاف المدخلين.\n• بوابة NOT: تعكس القيمة.\n\n### مثال عملي على Two's Complement وأقنعة البتات\n- لتمثيل `-5` في 8 بت: ابدأ بـ `00000101` ثم اعكس الخانات `11111010` وأضف `1` لنحصل على `11111011` (`0xFB`).\n- لصلاحيات الملفات (`READ=1`, `WRITE=2`, `EXEC=4`): الجمع البتي `READ | WRITE = 3` يُختبر فوراً عبر `(flags & WRITE) != 0`."
          },
          "questions": [
            {
              "id": "q-ba-twos",
              "question": {
                "en": "What is the 4-bit Two's Complement value of -1 (computed from +1 = 0001)?",
                "ar": "ما قيمة -1 في نظام المتمم الثنائي (4-bit) انطلاقاً من +1 = 0001؟"
              },
              "options": [
                {
                  "id": "0000",
                  "text": {
                    "en": "0000",
                    "ar": "0000"
                  }
                },
                {
                  "id": "1111",
                  "text": {
                    "en": "1111 (flip 0001 -> 1110, then add 1 -> 1111)",
                    "ar": "1111 (عكس 0001 إلى 1110 ثم إضافة 1 = 1111)"
                  }
                },
                {
                  "id": "1001",
                  "text": {
                    "en": "1001",
                    "ar": "1001"
                  }
                }
              ],
              "correctAnswerId": "1111",
              "explanation": {
                "en": "Flipping bits of `0001` gives `1110`, adding `1` produces `1111`; notice `0001 + 1111 = (1)0000` (wraps cleanly to 0!).",
                "ar": "عكس 0001 يعطي 1110، وبجمع 1 نحصل على 1111؛ وعند جمع 0001 + 1111 ينتج 0 بدقة."
              }
            }
          ]
        },
        {
          "id": "sec-ba-mechanics",
          "type": "theory",
          "title": {
            "en": "Bitwise Masks, Shifts & Two's Complement Arithmetic",
            "ar": "الأقنعة الثنائية والـ Shifts وجمع المتمم الثنائي"
          },
          "isRequired": true,
          "content": {
            "en": "Logical gates combine directly inside software via bitwise instructions executed in 1 CPU cycle:\n\n1. Bitmask Check (`n & (1 << k)`): Isolates bit k cleanly to inspect flags or subsets.\n2. Left / Right Shift (`x << 1`, `x >> 1`): Multiplies or divides non-negative integers by powers of 2.\n3. XOR Swap & Parity (`a ^ a === 0`, `a ^ 0 === a`): Cancels identical pairs cleanly in bit manipulation algorithms and error-detection checksums.\n4. Binary Carry Addition: `0 + 0 = 0`, `1 + 0 = 1`, `1 + 1 = 0` with carry `1` to the next higher bit.\n\n### Worked Two's Complement & Bitmask Example\n- Representing `-5` in 8 bits: start with `5 = 00000101`, flip every bit `11111010`, add `+1` -> `11111011` (`0xFB`). Notice `00000101 + 11111011 = 00000000` (carry discarded).\n- Bitmask permissions (`READ=1`, `WRITE=2`, `EXEC=4`): `READ | WRITE = 3` checks write access instantly via `(flags & WRITE) != 0`.",
            "ar": "تُترجم البوابات المنطقية برمجياً إلى عمليات Bitwise تنفذ في دورة معالج واحدة:\n\n1. فحص بت معين `n & (1 << k)`: لاختبار الصلاحيات أو المجموعات الجزئية.\n2. الإزاحة `<<` و `>>`: تكافئ الضرب أو القسمة الصحيحة على قوى العدد 2 للأعداد غير السالبة.\n3. خاصية XOR: كل قيمة تلغي نفسها (`x ^ x = 0`)، وهي أساسية في كشف العنصر الفريد وبروتوكولات التحقق من الأخطاء.\n4. الجمع الثنائي: ناتج `1 + 1` هو `0` مع حمل `1` للخانة الأعلى.\n\n### مثال عملي على Two's Complement وأقنعة البتات\n- لتمثيل `-5` في 8 بت: ابدأ بـ `00000101` ثم اعكس الخانات `11111010` وأضف `1` لنحصل على `11111011` (`0xFB`).\n- لصلاحيات الملفات (`READ=1`, `WRITE=2`, `EXEC=4`): الجمع البتي `READ | WRITE = 3` يُختبر فوراً عبر `(flags & WRITE) != 0`."
          },
          "questions": [
            {
              "id": "q-ba-xor-cancel",
              "question": {
                "en": "What is the result of evaluating `(42 ^ 99 ^ 42)` using bitwise XOR?",
                "ar": "ما ناتج العبارة `(42 ^ 99 ^ 42)` باستخدام العملية المنطقية XOR؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "99",
                    "ar": "99"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "42",
                    "ar": "42"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "0",
                    "ar": "0"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "XOR is commutative and associative, and `42 ^ 42 = 0`, leaving `0 ^ 99 = 99`.",
                "ar": "العملية XOR تبديلية، وكل عدد مع نفسه يعطي صفراً (`42 ^ 42 = 0`)، ويبقى `99`."
              }
            }
          ]
        },
        {
          "id": "sec-ba-code",
          "type": "code",
          "title": {
            "en": "Code Walkthrough: Binary Carry & Bitmask Permissions",
            "ar": "تطبيق عملي: الأذونات الثنائية وحساب الترتيب الثنائي"
          },
          "isRequired": true,
          "content": {
            "en": "### Interactive Verification Tips\n- Notice bitmask flags pack 32 boolean settings inside a single 4-byte integer.\n- Experiment in **Live JS Sandbox** with bitwise `&`, `|`, `^`, and shifts (`1 << k`) to toggle permissions dynamically.",
            "ar": "### إرشادات تجربة الأكواد البتية\n- تتيح أقنعة البتات ضغط 32 خياراً منطقياً داخل متغير واحد بحجم 4 بايت.\n- استخدم **Live JS Sandbox** لاختبار العمليات `&` و `|` و `^` وإزاحة البتات `1 << k` عملياً."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Systems languages and Linux permissions pack boolean flags into single integers using OR (`|`) to combine bits and AND (`&`) to check them without branching overhead.",
            "ar": "تُستخدم الأقنعة الثنائية لدمج عدة أذونات منطقية في رقم صحيح واحد عبر `|` وفحص أي إذن عبر `&` بسرعة عالية."
          },
          "expectedOutput": "perms=3 canWrite=true shifted=20",
          "questions": [
            {
              "id": "q-ba-mask-toggle",
              "question": {
                "en": "Which bitwise expression toggles (flips) bit `WRITE` inside `perms` regardless of its current value?",
                "ar": "أي تعبير ثنائي يعكس حالة البت `WRITE` داخل المتغير `perms` أياً كانت قيمته السابقة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "perms = perms | WRITE",
                    "ar": "perms = perms | WRITE"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "perms = perms ^ WRITE",
                    "ar": "perms = perms ^ WRITE"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "perms = perms & WRITE",
                    "ar": "perms = perms & WRITE"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "XOR with 1 flips a bit (`0 -> 1` and `1 -> 0`) while leaving other bits untouched.",
                "ar": "عملية XOR مع القناع تعكس البت المستهدف فقط وتحافظ على بقية البتات."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-bin-boolean-gates",
      "displayOrder": 2,
      "title": {
        "en": "Boolean Logic Gates & Combinational Circuits",
        "ar": "البوابات المنطقية والدوائر التوافقية"
      },
      "description": {
        "en": "Focused session covering Boolean Logic Gates & Combinational Circuits inside Binary Arithmetic & Boolean Logic Gates.",
        "ar": "جلسة مركزة تغطي البوابات المنطقية والدوائر التوافقية ضمن وحدة العمليات الثنائية وبوابات المنطق الرقمي."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain how Two's Complement encodes negative numbers cleanly for addition."
        ],
        "ar": [
          "فهم تمثيل الأعداد السالبة بنظام المتمم الثنائي (Two's Complement)."
        ]
      },
      "assessmentQuestionIds": [
        "DM-BLAW-E-001",
        "EXP-BIT-105",
        "EXP-DML-102"
      ],
      "sections": [
        {
          "id": "sec-ba-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Boolean Gate & Truth Table Lab",
            "ar": "مختبر البوابات المنطقية وجداول الصدق"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Boolean Gates & Logical Predicates\nTest combinations of `P` and `Q` inputs across `AND`, `OR`, `XOR`, `NAND`, and `Implication (P -> Q)` truth rows.\n\n**Experiments to Run:**\n1. Verify that `P -> Q` is FALSE strictly when `P = true` and `Q = false`.\n2. Compare `!(P && Q)` vs `!P || !Q` (De Morgan's Law) across all 4 truth combinations.\n3. Note that `P XOR Q` outputs TRUE exclusively when inputs differ.",
            "ar": "### المعمل التفاعلي: البوابات المنطقية وجداول الصواب\nاختبر مدخلات `P` و `Q` مع عمليات `AND` و `OR` و `XOR` و `Implication`.\n\n**تجارب مقترحة:**\n1. تحقق من أن العبارة الشرطية `P -> Q` تخطئ فقط عندما `P = true` و `Q = false`.\n2. قارن `!(P && Q)` مع `!P || !Q` لتأكيد قانون دي مورغان.\n3. لاحظ أن `XOR` تكون صائبة فقط عند اختلاف الطرفين."
          },
          "interactiveModuleId": "truth-table-visualizer"
        },
        {
          "id": "sec-ba-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Precedence Bugs & Negative Bitshifts",
            "ar": "أخطاء شائعة: أولوية المعاملات والإزاحة للأعداد السالبة"
          },
          "isRequired": true,
          "content": {
            "en": "Bitwise operators `&`, `^`, and `|` have lower precedence than `==` and `!=` in C, C++, Java, and JavaScript! Writing `if (flags & MASK == MASK)` evaluates `(MASK == MASK)` first! Always wrap bitwise checks in parentheses: `if ((flags & MASK) == MASK)`.\n\n### Operator Precedence Trap\n- In C/C++/JS/C#, comparison `==` binds tighter than bitwise `&`! Always parenthesize `(mask & FLAG) != 0`, never `mask & FLAG != 0`.\n- Never shift by a negative count or greater than bit width (`1 << 32` is Undefined Behavior on 32-bit `int`).",
            "ar": "أولوية `&` و`|` في لغات مثل C++ وJavaScript أقل من أولوية المقارنة `==`! لذا فإن كتابة `flags & MASK == MASK` تقارن أولاً ثم تجري `&`، والحل الصحيح هو استخدام الأقواس: `(flags & MASK) == MASK`.\n\n### فخ أسبقية المعاملات\n- أولوية المقارنة `==` أعلى من `&`! اكتب دائماً `(mask & FLAG) != 0` مع وضع الأقواس بوضوح.\n- تجنب إزاحة البتات بمقدار سالب أو أكبر من عرض النوع (`1 << 32` على 32 بت)."
          },
          "questions": [
            {
              "id": "q-ba-precedence",
              "question": {
                "en": "In C++ or JavaScript, why should `flags & MASK == MASK` always be written as `(flags & MASK) == MASK`?",
                "ar": "لماذا يجب وضع أقواس حول `(flags & MASK)` قبل المقارنة بـ `==`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Because `&` has lower precedence than `==`, causing comparisons to bind tightly first",
                    "ar": "لأن معامل المقارنة `==` له أولوية أعلى من `&` فينفذ قبل القناع الثنائي"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Because compilers reject code without spaces",
                    "ar": "لأن المترجم يرفض السطر بدون مسافات"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Because `&` only accepts strings",
                    "ar": "لأن `&` يعمل مع النصوص فقط"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Parentheses explicitly force masking before equality testing.",
                "ar": "الأقواس تفرض تنفيذ عملية AND الثنائية قبل المقارنة."
              }
            }
          ]
        },
        {
          "id": "sec-ba-summary",
          "type": "summary",
          "title": {
            "en": "Key Takeaways",
            "ar": "الخلاصة الأساسية"
          },
          "isRequired": true,
          "content": {
            "en": "All computer arithmetic builds out of binary logic gates combined into half-adders, full-adders, and Two's Complement signed representation.\n\n### Practice Drill\nWrite a function returning `true` if positive integer `n` is a power of two using a single bitwise expression `(n & (n - 1)) === 0`.",
            "ar": "تُبنى كل الحسابات الحاسوبية فوق بوابات منطقية بسيطة مجمعة مع تمثيل الأعداد السالبة بنظام المتمم الثنائي.\n\n### تحدٍ برمجي\nتحقق في سطر واحد باستخدام العمليات البتية `(n & (n - 1)) === 0` مما إذا كان العدد الموجب `n` من قوى العدد 2."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DM-BOOL-E-001",
    "PF-BIT-M-001",
    "PRE-BIN-E-001",
    "CP-BIT-M-001",
    "PRE-BIT-E-005",
    "EXP-BIT-103"
  ]
})
    ]
  }),
  "concept-internet-foundations": defineConcept({
    id: "concept-internet-foundations",
    title: {"en":"Internet & Web Foundations","ar":"أساسيات الإنترنت والويب"},
    description: {"en":"How websites, browsers, servers, URLs, DNS, and HTTP request/response cycles connect devices.","ar":"كيف تتواصل المتصفحات والخوادم عبر الروابط URL و DNS وبروتوكول HTTP."},
    units: [
defineUnit({
  "id": "unit-internet-web-basics",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Websites, Browsers, Servers, DNS & HTTP",
    "ar": "الإنترنت: المتصفح والخادم و DNS و HTTP"
  },
  "description": {
    "en": "Anatomy of a URL, Client-Server request/response, DNS address book, and HTTP basics.",
    "ar": "مكونات الرابط URL، نموذج العميل والخادم، دليل العناوين DNS، وأساسيات HTTP."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 30,
  "tags": [
    "networking",
    "http",
    "dns",
    "web"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-computer-basics-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Explain the Client-Server model connecting browsers and backend servers.",
      "Break down a URL into scheme, domain host, path, and query string.",
      "Trace how DNS lookup precedes an HTTP GET request."
    ],
    "ar": [
      "فهم نموذج العميل والخادم (Client-Server) بين المتصفح والخادم.",
      "تحليل مكونات أي رابط URL (البروتوكول، النطاق، المسار، ومعاملات الاستعلام).",
      "تتبع خطوات ترجمة النطاق عبر DNS ثم طلب الصفحة عبر HTTP."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "network-packet-visualizer"
  ],
  "externalReferences": [
    {
      "title": "MDN: How the Web Works",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
      "type": "documentation",
      "source": "MDN",
      "category": "Web Architecture",
      "language": "en",
      "description": {
        "en": "Step-by-step guide to DNS, TCP, HTTP, and rendering.",
        "ar": "دليل موثوق لكيفية عمل الويب من الطلب حتى العرض."
      }
    },
    {
      "title": "roadmap.sh: Internet Fundamentals",
      "url": "https://roadmap.sh/guides/what-is-internet",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Roadmap Guide",
      "language": "en",
      "description": {
        "en": "Core networking mental model for web engineers.",
        "ar": "مفاهيم الإنترنت الأساسية للمطورين."
      }
    },
    {
      "title": "MDN: Overview of HTTP Messages & Headers",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
      "type": "documentation",
      "source": "MDN",
      "category": "HTTP",
      "language": "en",
      "description": {
        "en": "HTTP client-server communication architecture and stateless requests.",
        "ar": "مرجع بنية بروتوكول HTTP والطلبات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-iwb-client-server-packets",
      "displayOrder": 1,
      "title": {
        "en": "Client-Server Model, IP & Packet Switching",
        "ar": "نموذج العميل والخادم وتبديل الحزم"
      },
      "description": {
        "en": "Focused session covering Client-Server Model, IP & Packet Switching inside Websites, Browsers, Servers, DNS & HTTP.",
        "ar": "جلسة مركزة تغطي نموذج العميل والخادم وتبديل الحزم ضمن وحدة الإنترنت: المتصفح والخادم و DNS و HTTP."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain the Client-Server model connecting browsers and backend servers.",
          "Trace how DNS lookup precedes an HTTP GET request."
        ],
        "ar": [
          "فهم نموذج العميل والخادم (Client-Server) بين المتصفح والخادم.",
          "تتبع خطوات ترجمة النطاق عبر DNS ثم طلب الصفحة عبر HTTP."
        ]
      },
      "externalReferences": [
        {
          "title": "MDN: How the Web Works",
          "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
          "type": "documentation",
          "source": "MDN",
          "category": "Web Architecture",
          "language": "en",
          "description": {
            "en": "Step-by-step guide to DNS, TCP, HTTP, and rendering.",
            "ar": "دليل موثوق لكيفية عمل الويب من الطلب حتى العرض."
          }
        },
        {
          "title": "roadmap.sh: Internet Fundamentals",
          "url": "https://roadmap.sh/guides/what-is-internet",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Roadmap Guide",
          "language": "en",
          "description": {
            "en": "Core networking mental model for web engineers.",
            "ar": "مفاهيم الإنترنت الأساسية للمطورين."
          }
        },
        {
          "title": "MDN: Overview of HTTP Messages & Headers",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
          "type": "documentation",
          "source": "MDN",
          "category": "HTTP",
          "language": "en",
          "description": {
            "en": "HTTP client-server communication architecture and stateless requests.",
            "ar": "مرجع بنية بروتوكول HTTP والطلبات."
          }
        }
      ],
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-web-theory",
          "type": "theory",
          "title": {
            "en": "From Typing a URL to Rendering a Web Page",
            "ar": "رحلة الطلب من كتابة الرابط حتى ظهور الصفحة"
          },
          "isRequired": true,
          "content": {
            "en": "When you visit `https://learncs.dev/roadmap`:\n1. Client & Server: Your browser is a Client; LearnCS's remote machine is a Server waiting on HTTP port 443.\n2. URL Anatomy: `https://` (encrypted scheme) + `learncs.dev` (domain) + `/roadmap` (resource path).\n3. DNS Lookup: Resolves domain `learncs.dev` into its numeric IP address.\n4. HTTP Exchange: Browser sends `GET /roadmap`; Server responds with status `200 OK` plus HTML/JSON payload.\n\n### End-to-End Page Load Trace (`https://learncs.dev/roadmap`)\n1. Browser checks DNS cache and resolves hostname to server IP (e.g., `203.0.113.10`).\n2. OS completes TCP 3-way handshake and TLS certificate verification on port `443`.\n3. Client transmits HTTP `GET /roadmap`; server responds `200 OK` with HTML/JSON + headers.\n4. Browser parses DOM + CSSOM -> Render Tree -> Layout & Paint.",
            "ar": "عند فتح رابط مثل `https://learncs.dev/roadmap`:\n1. العميل والخادم: المتصفح هو العميل (Client) والجهاز البعيد المستضيف للموقع هو الخادم (Server).\n2. مكونات الرابط URL: البروتوكول (`https://`) + اسم النطاق (`learncs.dev`) + المسار (`/roadmap`).\n3. نظام DNS: يترجم اسم النطاق البشري إلى عنوان IP رقمي.\n4. دورة HTTP: يرسل العميل طلب GET ويرد الخادم برمز حالة مثل 200 OK ومحتوى الصفحة.\n\n### تتبع كامل لتحميل صفحة ويب (`https://learncs.dev/roadmap`)\n1. يبحث المتصفح في DNS للحصول على عنوان IP الخاص بالخادم.\n2. يتم إنشاء اتصال TCP ثلاثي ثم التحقق من شهادة التشفير TLS على المنفذ `443`.\n3. يرسل المتصفح طلب `GET /roadmap` ويرد الخادم بالرمز `200 OK` والبيانات.\n4. يبني المتصفح شجرة DOM و CSSOM ثم يرسم الواجهة للمستخدم."
          },
          "questions": [
            {
              "id": "q-web-dns",
              "question": {
                "en": "Before your browser can open a TCP connection to `learncs.dev`, which system turns the domain name into an IP address?",
                "ar": "قبل أن يفتح المتصفح اتصالاً بالخادم `learncs.dev`، أي نظام يترجم اسم النطاق إلى عنوان IP؟"
              },
              "options": [
                {
                  "id": "css",
                  "text": {
                    "en": "CSS Renderer",
                    "ar": "محرك التنسيق CSS"
                  }
                },
                {
                  "id": "alu",
                  "text": {
                    "en": "CPU ALU",
                    "ar": "وحدة الحساب والمنطق"
                  }
                },
                {
                  "id": "dns",
                  "text": {
                    "en": "DNS (Domain Name System)",
                    "ar": "نظام أسماء النطاقات (DNS)"
                  }
                }
              ],
              "correctAnswerId": "dns",
              "explanation": {
                "en": "Network routers only route numeric IP addresses, so DNS resolves human domain names first.",
                "ar": "الموجّهات توجه الحزم وفق أرقام IP، لذا يترجم DNS الاسم البشري إلى IP أولاً."
              }
            }
          ]
        },
        {
          "id": "sec-web-mechanics",
          "type": "theory",
          "title": {
            "en": "Full Request Lifecycle: DNS, TCP/TLS, HTTP & Rendering",
            "ar": "دورة الطلب الكاملة: DNS ثم TCP/TLS ثم HTTP فالعرض"
          },
          "isRequired": true,
          "content": {
            "en": "Loading any URL triggers a clean layered sequence across the Internet:\n\n1. DNS Lookup: Browser resolves `learncs.dev` to an IP address (`93.184.x.x`) via cached recursive resolvers.\n2. TCP + TLS Handshake: Client and server open a reliable stream (3-way TCP handshake) and negotiate encryption keys (TLS).\n3. HTTP Request & Response: Browser sends `GET /roadmap HTTP/2` and receives status code (`200 OK`, `404 Not Found`, `401 Unauthorized`), headers, and HTML/JSON.\n4. DOM & Rendering: Browser parses HTML, executes JavaScript, fetches API data, and paints pixels to screen.\n\n### End-to-End Page Load Trace (`https://learncs.dev/roadmap`)\n1. Browser checks DNS cache and resolves hostname to server IP (e.g., `203.0.113.10`).\n2. OS completes TCP 3-way handshake and TLS certificate verification on port `443`.\n3. Client transmits HTTP `GET /roadmap`; server responds `200 OK` with HTML/JSON + headers.\n4. Browser parses DOM + CSSOM -> Render Tree -> Layout & Paint.",
            "ar": "عند فتح أي رابط في المتصفح تتم سلسلة خطوات متكاملة:\n\n1. استعلام DNS: ترجمة اسم النطاق إلى عنوان IP الرقمي.\n2. مصافحة TCP ثم TLS: تأسيس اتصال موثوق وتشفير القناة بـ HTTPS.\n3. طلب واستجابة HTTP: إرسال طلب `GET` أو `POST` واستلام رمز الحالة (`200 OK` أو `404`) والبيانات.\n4. بناء الصفحة (DOM Rendering): تحليل HTML وتنفيذ JavaScript وعرض الواجهة.\n\n### تتبع كامل لتحميل صفحة ويب (`https://learncs.dev/roadmap`)\n1. يبحث المتصفح في DNS للحصول على عنوان IP الخاص بالخادم.\n2. يتم إنشاء اتصال TCP ثلاثي ثم التحقق من شهادة التشفير TLS على المنفذ `443`.\n3. يرسل المتصفح طلب `GET /roadmap` ويرد الخادم بالرمز `200 OK` والبيانات.\n4. يبني المتصفح شجرة DOM و CSSOM ثم يرسم الواجهة للمستخدم."
          },
          "questions": [
            {
              "id": "q-web-status-codes",
              "question": {
                "en": "Which HTTP status code family indicates a client authentication or missing resource issue vs a backend crash?",
                "ar": "أي عائلة من رموز HTTP تشير إلى خطأ من جهة الطلب/الصلاحية مقارنة بعطل داخلي في الخادم؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "3xx means DNS timeout",
                    "ar": "3xx تعني انتهاء وقت DNS"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "2xx means crash; 5xx means success",
                    "ar": "2xx تعني عطل والخادم 5xx نجاح"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "4xx signals client-side errors (400/401/404); 5xx signals server-side failures (500/503)",
                    "ar": "رموز 4xx تشير لأخطاء الطلب أو الصلاحية (مثل 401 و404) بينما 5xx تشير لأخطاء الخادم"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "HTTP reserves 2xx for success, 3xx for redirects, 4xx for client request errors, and 5xx for server faults.",
                "ar": "تُستخدم 4xx لمشكلات الطلب/الصلاحيات و5xx لأعطال الخادم غير المتوقعة."
              }
            }
          ]
        },
        {
          "id": "sec-web-code",
          "type": "code",
          "title": {
            "en": "Inspecting HTTP Requests, Headers & JSON Payloads",
            "ar": "فحص طلب واستجابة HTTP عملياً"
          },
          "isRequired": true,
          "content": {
            "en": "### Experimenting with HTTP Request/Response Contracts\n- Inspect the headers (`Authorization: Bearer <jwt>`, `Content-Type: application/json`) and status semantics (`200`, `401`, `403`, `404`).\n- Test parsing JSON HTTP payloads inside **Live JS Sandbox**.",
            "ar": "### استكشاف عقود طلبات HTTP واستجاباتها\n- راقب ترويسات `Authorization` و `Content-Type` ودلالة رموز الحالة (`200`, `401`, `403`, `404`).\n- جرّب تحليل استجابات JSON عملياً عبر **Live JS Sandbox**."
          },
          "codeLanguage": "bash",
          "codeExplanation": {
            "en": "Every web API interaction boils down to HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`), headers (`Accept`, `Authorization`, `Content-Type`), status codes, and body payloads (JSON/HTML).",
            "ar": "كل تواصل مع واجهات البرمجة يعتمد على أفعال HTTP والترويسات ورمز الحالة ومحتوى JSON."
          },
          "expectedOutput": "HTTP/1.1 200 OK | Content-Type: application/json | 9 paths returned",
          "questions": [
            {
              "id": "q-web-post-get",
              "question": {
                "en": "Why should state-changing actions like creating a subscription or logging in use `POST` rather than `GET`?",
                "ar": "لماذا نستخدم `POST` بدلاً من `GET` عند إرسال بيانات حساسة مثل تسجيل الدخول أو طلب اشتراك؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "GET is only allowed on localhost",
                    "ar": "لأن GET لا يعمل إلا محلياً"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "GET requests append query parameters visibly in browser URLs/history and must remain safe/idempotent",
                    "ar": "لأن GET يكشف المعاملات داخل الرابط وسجل المتصفح ويفترض ألا يغيّر حالة الخادم"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "GET cannot return JSON responses",
                    "ar": "لأن GET لا يرجع بيانات JSON"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`POST` sends payloads inside the encrypted HTTPS request body and signals intentional server state mutation.",
                "ar": "طلب `POST` يرسل البيانات داخل جسم الطلب المشفّر ويعبّر عن عملية تعديل مقصودة في الخادم."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-iwb-dns-http-browser",
      "displayOrder": 2,
      "title": {
        "en": "DNS Lookup, HTTP Requests & Web Page Lifecycle",
        "ar": "تحليل DNS وطلبات HTTP ودورة تحميل الصفحة"
      },
      "description": {
        "en": "Focused session covering DNS Lookup, HTTP Requests & Web Page Lifecycle inside Websites, Browsers, Servers, DNS & HTTP.",
        "ar": "جلسة مركزة تغطي تحليل DNS وطلبات HTTP ودورة تحميل الصفحة ضمن وحدة الإنترنت: المتصفح والخادم و DNS و HTTP."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Break down a URL into scheme, domain host, path, and query string."
        ],
        "ar": [
          "تحليل مكونات أي رابط URL (البروتوكول، النطاق، المسار، ومعاملات الاستعلام)."
        ]
      },
      "assessmentQuestionIds": [
        "NW-TOP-E-001"
      ],
      "sections": [
        {
          "id": "sec-web-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive DNS -> TCP -> HTTP Packet Lifecycle Lab",
            "ar": "محاكي رحلة الحزمة الشبكية من DNS إلى HTTP"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Packet Lifecycle (DNS -> TCP/TLS -> HTTP)\nFollow how application payloads wrap in TCP headers, IP headers, and link frames before routing across hops.\n\n**Experiments to Run:**\n1. Trigger a packet hop and inspect DNS resolution before the TCP 3-way handshake (`SYN`, `SYN-ACK`, `ACK`).\n2. Compare Connection Setup latency vs HTTP payload transfer.\n3. Observe encapsulation layers adding/stripping headers at sender and receiver.",
            "ar": "### المعمل التفاعلي: رحلة الحزمة (DNS -> TCP -> HTTP)\nراقب كيف تغلّف بيانات الطلب بطبقات TCP و IP وتنتقل بين المضيف والخادم.\n\n**تجارب مقترحة:**\n1. راقب استعلام DNS قبل بدء مصافحة TCP الثلاثية (`SYN`, `SYN-ACK`, `ACK`).\n2. قارن تأخير تأسيس الاتصال بزمن نقل البيانات الفعلية.\n3. تتبّع إضافة وإزالة الرؤوس عند المرسل والمستقبل."
          },
          "interactiveModuleId": "network-packet-visualizer"
        },
        {
          "id": "sec-web-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Key Distinctions & HTTP Safety",
            "ar": "فروقات مهمة وأمان الويب"
          },
          "isRequired": true,
          "content": {
            "en": "• The Internet vs Web: The Internet is the global physical/IP infrastructure; the World Wide Web (HTTP websites) is one service running on top of it (alongside email, gaming, SSH).\n• Always prefer HTTPS over HTTP so passwords and tokens travel encrypted.\n\n### Security & Status-Code Precision\n- **401 vs 403:** Missing/expired tokens return `401 Unauthorized`; valid users lacking role privileges return `403 Forbidden`.\n- Never ship secrets or private API keys into client-side frontend bundles.",
            "ar": "• الإنترنت مقابل الويب: الإنترنت هو البنية الشبكية العالمية، أما الويب (المواقع و HTTP) فهو خدمة واحدة تعمل فوق الإنترنت.\n• استخدم HTTPS دائماً لتشفير كلمات المرور وبيانات المستخدم أثناء النقل.\n\n### الدقة في رموز الحالة والأمان\n- **الفرق بين 401 و 403:** غياب أو انتهاء التوكن يعيد `401`، بينما نقص صلاحية الدور لمستخدم مسجل يعيد `403`.\n- لا تضع أي مفاتيح سرية داخل كود الواجهة الأمامية للمتصفح."
          }
        },
        {
          "id": "sec-web-summary",
          "type": "summary",
          "title": {
            "en": "Web Architecture Foundations Summary",
            "ar": "ملخص أساسيات الإنترنت والويب"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- DNS translates readable domains to IP addresses.\n- Browsers act as HTTP clients parsing HTML/CSS/JS while backend APIs validate, persist, and enforce authorization.\n- Client UI checks are convenience only; real security lives in backend authentication and HTTP status enforcement.\n\n### Applied Check\nOpen your browser DevTools Network tab on any learn page and inspect the DNS/TLS timing, Request Method, and HTTP Status Code.",
            "ar": "الخلاصة:\n- نظام DNS يترجم النطاقات لعناوين IP.\n- المتصفح يعرض الواجهة بينما يتحقق الخادم من الصلاحيات ويحفظ البيانات في قاعدة البيانات.\n\n### تمرين عملي\nافتح تبويب Network في أدوات المطور بالمتصفح وراقب زمن DNS/TLS وطريقة الطلب ورمز الاستجابة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "NW-CONC-E-001",
    "NW-DNS-E-001",
    "NW-PORT-E-001",
    "NW-HTTP-H-001",
    "NW-TCPIP-E-001",
    "PRE-WEB-E-002",
    "PRE-WEB-M-003",
    "PRE-WEB-M-004",
    "PRE-WEB-E-005",
    "PRE-WEB-H-006",
    "EXP-WEB-101",
    "EXP-WEB-102",
    "EXP-WEB-103",
    "EXP-WEB-104",
    "EXP-WEB-105"
  ]
})
    ]
  }),
  "concept-programming-concepts": defineConcept({
    id: "concept-programming-concepts",
    title: {"en":"Programming Introduction & Execution","ar":"مدخل إلى البرمجة وتنفيذ الكود"},
    description: {"en":"Source code, compilers vs interpreters, machine code, and high-level vs low-level languages.","ar":"الكود المصدري، المترجمات مقابل المفسرات، كود الآلة، واللغات عالية ومنخفضة المستوى."},
    units: [
defineUnit({
  "id": "unit-programming-concepts-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "How Source Code Becomes Machine Instructions",
    "ar": "كيف يتحول الكود المصدري إلى تعليمات آلة"
  },
  "description": {
    "en": "High-level syntax, compilation pipelines, interpreters, and program lifecycle.",
    "ar": "اللغات عالية المستوى، خط أنابيب الترجمة والتفسير، وكود الآلة."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 30,
  "tags": [
    "intro",
    "compilation",
    "basics"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-computer-basics-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Explain why high-level languages (C++, C#, Python, TypeScript) exist over raw binary machine code.",
      "Compare Ahead-of-Time Compilation (C++) vs Interpretation (Python) vs Hybrid VM/JIT (.NET, Java)."
    ],
    "ar": [
      "فهم الحاجة إلى اللغات عالية المستوى مقارنةً بكود الآلة الثنائي.",
      "المقارنة بين المترجمات (Compilers) والمفسرات (Interpreters) والأنظمة الهجينة (JVM / .NET)."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "Python Official Tutorial",
      "url": "https://docs.python.org/3/tutorial/",
      "type": "documentation",
      "source": "Python Docs",
      "category": "Language Tutorial",
      "language": "en",
      "description": {
        "en": "Structured introduction to interpreter execution and syntax.",
        "ar": "المرجع الرسمي للغة بايثون وفهم التنفيذ."
      }
    },
    {
      "title": "roadmap.sh: Computer Science & Tooling",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Learning Path",
      "language": "en",
      "description": {
        "en": "Big-picture roadmap connecting compilers, OS, and algorithms.",
        "ar": "خارطة طريق علوم الحاسوب الكاملة."
      }
    },
    {
      "title": "Harvard CS50: Introduction to Computer Science",
      "url": "https://cs50.harvard.edu/x/",
      "type": "article",
      "source": "Harvard CS50",
      "category": "Foundations",
      "language": "en",
      "description": {
        "en": "World-class programming and compilation foundations.",
        "ar": "مقدمة هارفارد الشاملة لعلوم الحاسوب."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-prg-problem-decomposition",
      "displayOrder": 1,
      "title": {
        "en": "Algorithmic Problem Decomposition & Tracing",
        "ar": "تفكيك المشكلات وبناء الخوارزميات والتتبع"
      },
      "description": {
        "en": "Focused session covering Algorithmic Problem Decomposition & Tracing inside How Source Code Becomes Machine Instructions.",
        "ar": "جلسة مركزة تغطي تفكيك المشكلات وبناء الخوارزميات والتتبع ضمن وحدة كيف يتحول الكود المصدري إلى تعليمات آلة."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain why high-level languages (C++, C#, Python, TypeScript) exist over raw binary machine code."
        ],
        "ar": [
          "فهم الحاجة إلى اللغات عالية المستوى مقارنةً بكود الآلة الثنائي."
        ]
      },
      "externalReferences": [
        {
          "title": "Python Official Tutorial",
          "url": "https://docs.python.org/3/tutorial/",
          "type": "documentation",
          "source": "Python Docs",
          "category": "Language Tutorial",
          "language": "en",
          "description": {
            "en": "Structured introduction to interpreter execution and syntax.",
            "ar": "المرجع الرسمي للغة بايثون وفهم التنفيذ."
          }
        },
        {
          "title": "roadmap.sh: Computer Science & Tooling",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Learning Path",
          "language": "en",
          "description": {
            "en": "Big-picture roadmap connecting compilers, OS, and algorithms.",
            "ar": "خارطة طريق علوم الحاسوب الكاملة."
          }
        },
        {
          "title": "Harvard CS50: Introduction to Computer Science",
          "url": "https://cs50.harvard.edu/x/",
          "type": "article",
          "source": "Harvard CS50",
          "category": "Foundations",
          "language": "en",
          "description": {
            "en": "World-class programming and compilation foundations.",
            "ar": "مقدمة هارفارد الشاملة لعلوم الحاسوب."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PRE-PRG-E-004"
      ],
      "sections": [
        {
          "id": "sec-prog-theory",
          "type": "theory",
          "title": {
            "en": "High-Level Code, Compilers & Interpreters",
            "ar": "اللغات عالية المستوى والمترجمات والمفسرات"
          },
          "isRequired": true,
          "content": {
            "en": "CPUs only execute numeric binary opcodes (Machine Code). Writing large apps directly in 0s and 1s is error-prone and tied to one CPU family.\n\nHigh-level languages let humans write expressive instructions translated down to machine execution in two classic ways:\n• Compiler (e.g., C++, Rust): Translates the entire source file upfront into a native machine executable (ultra-fast execution).\n• Interpreter (e.g., Python, basic JS): Reads and executes statements line-by-line at runtime (fast iteration).\n• Hybrid JIT (Java, C# .NET): Compiles to portable bytecode first, then JIT-compiles hot paths to native machine code at runtime.\n\n### From Source File to Running Process\n1. You write clean human-readable source (`main.cpp` or `app.ts`).\n2. Frontend parser checks syntax grammar (`Syntax Errors` fail here!).\n3. Compilers (`g++`, `clang`, `rustc`) lower to optimized machine instructions linked with OS runtime startup (`main()`).",
            "ar": "لا ينفذ المعالج إلا أصفاراً وآحاداً (كود الآلة). لذلك ابتُكرت اللغات عالية المستوى لتُترجم إلى لغة الآلة عبر:\n• المترجم (Compiler مثل C++): يترجم الكود كاملاً مسبقاً إلى ملف تنفيذي سريع جداً.\n• المفسّر (Interpreter مثل Python): يقرأ الكود وينفذه سطراً بسطر وقت التشغيل.\n• الهجين (JIT مثل C# .NET و Java): يترجم إلى بايت-كود وسيط ثم يحوّله لشفرة آلة وقت التشغيل.\n\n### من الكود المصدري إلى عملية تعمل بالذاكرة\n1. يكتب المبرمج كوداً مقروءاً (`main.cpp` أو `app.ts`).\n2. يتحقق المحلل اللغوي من قواعد الكتابة (أخطاء `Syntax` تظهر هنا قبل التشغيل).\n3. يترجم المترجم الكود إلى تعليمات آلة ويربطه بالمكتبات ليبدأ من `main()`."
          },
          "questions": [
            {
              "id": "q-prog-comp",
              "question": {
                "en": "What is the key difference between a Compiler and a basic Interpreter?",
                "ar": "ما الفرق الرئيسي بين المترجم (Compiler) والمفسر (Interpreter)؟"
              },
              "options": [
                {
                  "id": "i",
                  "text": {
                    "en": "Compilers only run on websites",
                    "ar": "المترجم يعمل للمواقع فقط"
                  }
                },
                {
                  "id": "m",
                  "text": {
                    "en": "Machine code is written in HTML",
                    "ar": "كود الآلة مكتوب بـ HTML"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "A Compiler translates the entire program into executable machine code before running; an Interpreter translates & executes statement-by-statement",
                    "ar": "يترجم المترجم البرنامج كاملاً قبل التشغيل، بينما يترجم المفسر وينفذ الأوامر تباعاً وقت التشغيل"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Ahead-of-time compilation produces standalone machine code binaries with zero translation overhead during execution.",
                "ar": "الترجمة المسبقة تنتج ملفاً تنفيذياً جاهزاً بسرعة قصوى دون تكلفة تفسير أثناء التشغيل."
              }
            }
          ]
        },
        {
          "id": "sec-prog-mechanics",
          "type": "theory",
          "title": {
            "en": "Compilation, Interpretation, Bytecode & Syntax vs Logic Errors",
            "ar": "الترجمة والتفسير والأخطاء النحوية والمنطقية"
          },
          "isRequired": true,
          "content": {
            "en": "Every programming toolchain converts human-readable source files into executable CPU instructions through distinct strategies:\n\n1. Ahead-of-Time Compilation (C, C++, Rust, Go): Translates all source directly into native machine binaries before distribution for maximum speed.\n2. Interpretation (classic scripts): Reads and runs instructions statement by statement.\n3. Bytecode + JIT VM (.NET CLR, JVM, Python bytecode): Compiles to portable intermediate code and optimizes hot loops at runtime.\n4. Diagnostic Phases: Syntax errors violate grammar rules (caught before running); Runtime errors crash mid-execution (divide by zero, null access); Logic errors finish cleanly yet compute the wrong answer.",
            "ar": "تتحول الشفرة المصدرية إلى تعليمات تنفيذية بطرق متعددة:\n\n1. المترجمات الكاملة (C/C++): تحوّل الكود بالكامل لملف ثنائي قبل التشغيل لأعلى أداء.\n2. المفسرات والآلات الافتراضية (Python / .NET / JVM): تنتج كوداً وسيطاً أو تنفذ سطراً بسطر مع مرونة وتجربة تطوير سريعة.\n3. تصنيف الأخطاء: خطأ نحوي Syntax يُكتشف قبل التشغيل، خطأ تشغيل Runtime ينهار أثناء التنفيذ، وخطأ منطقي Logic يعطي نتيجة خاطئة رغم التشغيل السليم."
          },
          "questions": [
            {
              "id": "q-prog-error-types",
              "question": {
                "en": "You write `total = price - discount` instead of `price + tax`. The program compiles and prints a wrong invoice without crashing. Which error category is this?",
                "ar": "كتبتَ معادلة طرح بدلاً من الجمع، فاشتغل البرنامج دون توقف لكنه طبع فاتورة خاطئة. ما نوع هذا الخطأ؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Logic error in program semantics",
                    "ar": "خطأ منطقي (Logic Error)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Syntax error caught by the parser",
                    "ar": "خطأ نحوي يوقفه المحلل"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Linker library mismatch",
                    "ar": "خطأ ربط المكتبات Linker"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Syntax is valid and no crash occurs, yet the algorithm produces incorrect results.",
                "ar": "الكود صحيح نحوياً ولا ينهار، لكن المنطق الرياضي غير صحيح."
              }
            }
          ]
        },
        {
          "id": "sec-prog-code",
          "type": "code",
          "title": {
            "en": "Your First Program Anatomy",
            "ar": "تشريح أول برنامج بلغة C++"
          },
          "isRequired": true,
          "content": {
            "en": "### Code Structure & Live JS Exploration\n- Review every piece of a minimal valid entry function: header imports, entry symbol, computation, and clean exit status `0`.\n- Switch to **Live JS Sandbox** to experiment with inputs, `console.log`, and logic edge cases.",
            "ar": "### بنية البرنامج وتجربة التعديل المباشر\n- تأمل أجزاء أي برنامج: استيراد المكتبات، نقطة البداية، الحساب، وحالة الخروج السليمة `0`.\n- افتح **Live JS Sandbox** لتجربة تعديل المدخلات وملاحظة المخرجات لحظياً."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Every compiled program defines an entry point (`main`). `return 0` informs the Operating System the program succeeded cleanly.",
            "ar": "يبدأ التنفيذ من دالة `main`، وإرجاع القيمة `0` يُعلم نظام التشغيل بنجاح إنهاء البرنامج بدون أخطاء."
          },
          "expectedOutput": "Hello, Computer Science!",
          "questions": [
            {
              "id": "q-prog-pipeline-check",
              "question": {
                "en": "Which artifact executes directly on the hardware CPU after compiling and linking C++ code?",
                "ar": "ما الناتج النهائي الذي ينفذه المعالج مباشرة بعد انتهاء الترجمة والربط لبرنامج C++؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "HTML stylesheet rules",
                    "ar": "تنسيقات HTML"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Native binary machine code",
                    "ar": "الكود الآلي الثنائي (Machine Code)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Original `.cpp` comments",
                    "ar": "تعليقات ملف `.cpp`"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "The compiler lowers code to assembly/object files and the linker produces raw CPU machine code.",
                "ar": "المترجم والرابط ينتجان في النهاية ملفاً تنفيذياً بلغة الآلة الثنائية."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-prg-compilers-interpreters",
      "displayOrder": 2,
      "title": {
        "en": "Compilers, Interpreters, Toolchains & Errors",
        "ar": "المترجمات والمفسرات وأدوات البناء والأخطاء"
      },
      "description": {
        "en": "Focused session covering Compilers, Interpreters, Toolchains & Errors inside How Source Code Becomes Machine Instructions.",
        "ar": "جلسة مركزة تغطي المترجمات والمفسرات وأدوات البناء والأخطاء ضمن وحدة كيف يتحول الكود المصدري إلى تعليمات آلة."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare Ahead-of-Time Compilation (C++) vs Interpretation (Python) vs Hybrid VM/JIT (.NET, Java)."
        ],
        "ar": [
          "المقارنة بين المترجمات (Compilers) والمفسرات (Interpreters) والأنظمة الهجينة (JVM / .NET)."
        ]
      },
      "assessmentQuestionIds": [
        "PRE-PRG-M-003",
        "PRE-PRG-M-005",
        "PRE-PRG-E-002",
        "PRE-PRG-H-006",
        "EXP-PRG-101",
        "EXP-PRG-102",
        "EXP-PRG-103",
        "EXP-PRG-104",
        "EXP-PRG-105"
      ],
      "sections": [
        {
          "id": "sec-prog-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Treating Warnings Lightly & Testing Only Happy Paths",
            "ar": "أخطاء المبتدئين: تجاهل التحذيرات وعدم فحص الحالات الحدية"
          },
          "isRequired": true,
          "content": {
            "en": "Two habits separate reliable engineers from frustrated beginners:\n- Enable strict compiler warnings (`-Wall -Wextra`) and type checking (`tsc --noEmit`): uninitialized variables and type mismatches surface immediately.\n- Dry-run algorithms with empty, zero, and boundary inputs before assuming your first working test covers all cases.\n\n### Beginner Habits That Separate Pros\n- Read compiler/runtime error lines from TOP to BOTTOM; fixing line 12 often resolves 5 downstream cascade errors.\n- Enable strict warnings (`-Wall -Wextra` or TS `strict: true`) instead of silencing broken assumptions.",
            "ar": "عادتان ترفعان جودة الكود فوراً:\n- فعّل تحذيرات المترجم وفحص الأنواع الدقيق لاكتشاف المتغيرات غير المهيأة مبكراً.\n- اختبر حالات الحدود (الصفر، المصفوفة الفارغة، أكبر قيمة) قبل اعتماد الحل.\n\n### عادات هندسية تميز المبرمج المحترف\n- اقرأ أخطاء المترجم من الأعلى للأسفل؛ تصحيح أول خطأ يزيل أحياناً عدة أخطاء تابعة.\n- فعّل التحذيرات الصارمة دوماً بدلاً من تجاهلها."
          },
          "questions": [
            {
              "id": "q-prog-warning",
              "question": {
                "en": "Why should developers enable strict static type checking and compiler warnings?",
                "ar": "لماذا يُنصح بتفعيل تحذيرات المترجم وفحص الأنواع الصارم؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "To bypass unit testing altogether",
                    "ar": "للاستغناء الكامل عن الاختبارات"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "To detect likely bugs like uninitialized variables and wrong parameter types before production",
                    "ar": "لاكتشاف الأخطاء المحتملة مثل عدم تهيئة المتغيرات واختلاف الأنواع قبل التشغيل الفعلي"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "To make the source file twice as large",
                    "ar": "لتكبير حجم ملف الكود فقط"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Static checks catch whole classes of typos and type bugs in milliseconds prior to execution.",
                "ar": "الفحص الساكن يلتقط أخطاء الأنواع قبل أن تصل لوقت التشغيل."
              }
            }
          ]
        },
        {
          "id": "sec-prog-summary",
          "type": "summary",
          "title": {
            "en": "Programming Pipeline Summary",
            "ar": "ملخص رحلة تنفيذ الكود"
          },
          "isRequired": true,
          "content": {
            "en": "Source Code -> Compiler/Interpreter -> Machine Instructions -> OS Process Loader -> CPU Fetch-Decode-Execute in RAM.\n\n### Hands-On Challenge\nIn the Live JS Sandbox, intentionally introduce a syntax error (missing bracket) and a logic error (multiplying instead of adding) to compare both error signals.",
            "ar": "كود مصدري -> مترجم/مفسر -> تعليمات آلة -> نظام التشغيل -> تنفيذ المعالج من RAM.\n\n### تحدٍ عملي\nاختبر الفرق في **Live JS Sandbox** عبر إحداث خطأ نحوي مرة وخطأ منطقي مرة أخرى وقارن رسالة الخطأ في الحالتين."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "PRE-CPU-E-001",
    "PF-VAR-E-001",
    "PF-CONST-E-001",
    "PRE-BIN-E-001",
    "PF-ARITH-E-001"
  ]
})
    ]
  }),
  "concept-variables": defineConcept({
    id: "concept-variables",
    title: {"en":"Variables, Types, Operators & I/O","ar":"المتغيرات وأنواع البيانات والعوامل"},
    description: {"en":"Named RAM storage, primitive types, constants, type conversion, and arithmetic/bitwise expressions.","ar":"تخزين البيانات في الذاكرة، الأنواع الأولية، الثوابت، التحويل، والعوامل الحسابية والبتية."},
    units: [
defineUnit({
  "id": "unit-variables-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Variables, Data Types, Constants & Expressions",
    "ar": "المتغيرات وأنواع البيانات والثوابت والتحويل"
  },
  "description": {
    "en": "Memory reservation, int/double/bool/char, const immutability, casting, and arithmetic/modulo operators.",
    "ar": "حجز الذاكرة، الأنواع الأولية، الثوابت const، التحويل من نوع لآخر، وعوامل الحساب."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 45,
  "tags": [
    "variables",
    "types",
    "constants",
    "operators"
  ],
  "prerequisites": [],
  "objectives": {
    "en": [
      "Allocate primitive variables and constants (`int`, `double`, `bool`, `char`) with accurate sizes.",
      "Avoid truncating integer-division bugs via explicit type conversion.",
      "Trace expressions involving arithmetic, modulo `%`, and assignment operators."
    ],
    "ar": [
      "تعريف المتغيرات والثوابت بأنواعها الأساسية وأحجامها في الذاكرة.",
      "تجنب أخطاء القسمة الصحيحة باستخدام التحويل الصريح للأنواع.",
      "تتبع التعبيرات الحسابية وعامل باقي القسمة `%`."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "variables-visualizer"
  ],
  "externalReferences": [
    {
      "title": "LearnCpp: Fundamental Data Types",
      "url": "https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/",
      "type": "documentation",
      "source": "Other"
    },
    {
      "title": "cppreference: Variable Declarations & Types",
      "url": "https://en.cppreference.com/w/cpp/language/declarations",
      "type": "documentation",
      "source": "cppreference",
      "category": "C++ Reference",
      "language": "en",
      "description": {
        "en": "Typed declarations, const correctness, and storage duration.",
        "ar": "تفاصيل تعريف المتغيرات والثوابت في C++."
      }
    },
    {
      "title": "MDN: Storing Information with Variables",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables",
      "type": "documentation",
      "source": "MDN",
      "category": "Programming",
      "language": "en",
      "description": {
        "en": "Variable naming, types, const correctness, and expressions.",
        "ar": "أساسيات المتغيرات والأنواع والثوابت."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-var-types-memory",
      "displayOrder": 1,
      "title": {
        "en": "Primitive Types, Width, Constants & Typing",
        "ar": "الأنواع الأولية والأحجام والثوابت وأنظمة الأنواع"
      },
      "description": {
        "en": "Focused session covering Primitive Types, Width, Constants & Typing inside Variables, Data Types, Constants & Expressions.",
        "ar": "جلسة مركزة تغطي الأنواع الأولية والأحجام والثوابت وأنظمة الأنواع ضمن وحدة المتغيرات وأنواع البيانات والثوابت والتحويل."
      },
      "estimatedMinutes": 23,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Allocate primitive variables and constants (`int`, `double`, `bool`, `char`) with accurate sizes.",
          "Trace expressions involving arithmetic, modulo `%`, and assignment operators."
        ],
        "ar": [
          "تعريف المتغيرات والثوابت بأنواعها الأساسية وأحجامها في الذاكرة.",
          "تتبع التعبيرات الحسابية وعامل باقي القسمة `%`."
        ]
      },
      "externalReferences": [
        {
          "title": "LearnCpp: Fundamental Data Types",
          "url": "https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/",
          "type": "documentation",
          "source": "Other"
        },
        {
          "title": "cppreference: Variable Declarations & Types",
          "url": "https://en.cppreference.com/w/cpp/language/declarations",
          "type": "documentation",
          "source": "cppreference",
          "category": "C++ Reference",
          "language": "en",
          "description": {
            "en": "Typed declarations, const correctness, and storage duration.",
            "ar": "تفاصيل تعريف المتغيرات والثوابت في C++."
          }
        },
        {
          "title": "MDN: Storing Information with Variables",
          "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables",
          "type": "documentation",
          "source": "MDN",
          "category": "Programming",
          "language": "en",
          "description": {
            "en": "Variable naming, types, const correctness, and expressions.",
            "ar": "أساسيات المتغيرات والأنواع والثوابت."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PF-VAR-E-001",
        "PF-VAR-E-005",
        "PF-CONST-E-001",
        "PF-VAR-E-003",
        "PF-LOG-E-001",
        "PF-CND-M-003",
        "PF-CND-E-005",
        "PF-BIT-M-001",
        "EXP-VAR-103",
        "EXP-VAR-104"
      ],
      "sections": [
        {
          "id": "sec-var-intro",
          "type": "theory",
          "title": {
            "en": "Memory Slots, Types & Type Conversion",
            "ar": "مواقع الذاكرة والأنواع والتحويل"
          },
          "isRequired": true,
          "content": {
            "en": "A variable binds a human name to a typed block in RAM:\n• `int`: 32-bit signed integer (4 bytes)\n• `double`: 64-bit IEEE-754 floating point decimal (8 bytes)\n• `bool`: true/false flag (1 byte)\n• `char`: single byte ASCII character\n\nMarking values `const` prevents accidental reassignment. Watch out for integer division (`5 / 2 == 2`): cast at least one operand (`(double)5 / 2 == 2.5`) whenever fractional output is desired!\n\n### Type Representation & Precision Walkthrough\n- `int count = 42;` occupies 4 bytes with signed range `-2,147,483,648 .. 2,147,483,647`.\n- `17 / 5` truncates to `3` in integer division; promote one operand `(double)17 / 5` to preserve `3.5`.\n- Prefer `const` for immutable domain constants (`TAX_RATE`, `MAX_RETRIES`) so accidental writes fail compilation.",
            "ar": "يربط المتغير اسماً برمجياً بخانة في RAM ذات حجم محدد حسب النوع (4 بايت لـ int، و 8 بايت لـ double، و 1 بايت لـ bool و char).\n\nاستخدم `const` للثوابت لحمايتها من التعديل، وانتبه عند قسمة عددين صحيحين (`5 / 2 = 2` بدون كسر ما لم تحول أحدهما إلى double).\n\n### شرح عملي للأنواع ودقة الحسابات\n- المتغير `int` يحجز 4 بايت بمدى حتى `2.14e9` تقريباً.\n- القسمة الصحيحة `17 / 5` تعطي `3` فقط؛ لتحويلها لعشرية حوّل أحد الطرفين `(double)17 / 5 = 3.5`.\n- اعتمد `const` للثوابت حتى يمنع المترجم التعديل غير المقصود."
          },
          "questions": [
            {
              "id": "q-var-def",
              "question": {
                "en": "What physically happens in memory when a 32-bit integer variable is declared?",
                "ar": "ما الذي يحدث فعلياً في الذاكرة عند الإعلان عن متغير عدد صحيح 32 بت؟"
              },
              "options": [
                {
                  "id": "opt-1",
                  "text": {
                    "en": "The runtime reserves 4 contiguous bytes in RAM identified by a memory address",
                    "ar": "يُحجز 4 بايتات متجاورة في الذاكرة العشوائية معرفة بعنوان ذاكرة"
                  }
                },
                {
                  "id": "opt-2",
                  "text": {
                    "en": "The CPU creates a permanent file on the hard drive",
                    "ar": "ينشئ المعالج ملفاً دائماً على القرص"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "An infinite loop executes immediately",
                    "ar": "تبدأ حلقة لا نهائية"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Declaration instructs the compiler to reserve the exact byte width of the type in memory.",
                "ar": "يخصص الإعلان حجم النوع بالبايتات (4 بايت للـ 32-bit int) داخل RAM."
              }
            }
          ]
        },
        {
          "id": "sec-var-mechanics",
          "type": "theory",
          "title": {
            "en": "Static vs Dynamic Typing, Implicit Coercion & Constants",
            "ar": "الأنواع الساكنة والديناميكية والتحويل الضمني والثوابت"
          },
          "isRequired": true,
          "content": {
            "en": "Every variable pairs a name, a memory location, and a type that dictates allowed operations:\n\n1. Static Typing (C++, TypeScript, C#, Java): Checks variable types before running (`int age = 20`), preventing silent string-vs-number mistakes.\n2. Dynamic Typing (Python, JavaScript): Attaches type metadata to runtime values rather than variable declarations.\n3. Immutability (`const`, `readonly`): Signals intent that a binding never changes after initialization, making code easier to reason about and safer across functions.\n4. Explicit Casting vs Silent Truncation: `static_cast<double>(5) / 2` yields `2.5`, while plain `5 / 2` truncates silently to `2` in typed integer math.\n\n### Type Representation & Precision Walkthrough\n- `int count = 42;` occupies 4 bytes with signed range `-2,147,483,648 .. 2,147,483,647`.\n- `17 / 5` truncates to `3` in integer division; promote one operand `(double)17 / 5` to preserve `3.5`.\n- Prefer `const` for immutable domain constants (`TAX_RATE`, `MAX_RETRIES`) so accidental writes fail compilation.",
            "ar": "يرتبط كل متغير باسم وموقع في الذاكرة ونوع يحدد العمليات الممكنة عليه:\n\n1. التحقق الساكن للأنواع (C++, C#, TypeScript): يمنع تمرير نص مكان رقم قبل بدء التشغيل.\n2. التحقق الديناميكي (Python, JavaScript): يحمل الكائن نوعه أثناء التشغيل.\n3. الثوابت (`const`): تمنع التعديل العرضي للقيم الأساسية وتوضح نية المبرمج.\n4. التحويل الصريح: قسمة `5 / 2` تعطي `2` في الأعداد الصحيحة بينما تحويل أحدهما إلى `double` يعطي `2.5`.\n\n### شرح عملي للأنواع ودقة الحسابات\n- المتغير `int` يحجز 4 بايت بمدى حتى `2.14e9` تقريباً.\n- القسمة الصحيحة `17 / 5` تعطي `3` فقط؛ لتحويلها لعشرية حوّل أحد الطرفين `(double)17 / 5 = 3.5`.\n- اعتمد `const` للثوابت حتى يمنع المترجم التعديل غير المقصود."
          },
          "questions": [
            {
              "id": "q-var-int-div",
              "question": {
                "en": "In C++ or C#, what does `double ratio = 7 / 2;` store inside `ratio`?",
                "ar": "في لغات مثل C++ وC#، ما القيمة المخزنة في `ratio` عند كتابة `double ratio = 7 / 2;`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "4.0 rounded up",
                    "ar": "4.0 بالتقريب للأعلى"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "3.5 directly",
                    "ar": "3.5 مباشرة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "3.0 because integer division truncates before assignment to double",
                    "ar": "3.0 لأن قسمة العددين الصحيحين تُبتر إلى 3 قبل التعيين لـ double"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Both operands are integers, so `7 / 2` evaluates to `3` first and then promotes to `3.0`.",
                "ar": "العملية بين عددين صحيحين فتجري قسمة صحيحة أولاً ثم تتحول إلى `3.0`."
              }
            }
          ]
        },
        {
          "id": "sec-var-code",
          "type": "code",
          "title": {
            "en": "Types, Constants, Casting & Modulo",
            "ar": "تطبيق الأنواع والثوابت وباقي القسمة"
          },
          "isRequired": true,
          "content": {
            "en": "### Tracing Variables & Arithmetic\n- Pay attention to exact operator types (`int * int` runs in 32-bit even when saved into a 64-bit destination unless cast upfront).\n- Use **Live JS Sandbox** to test `parseInt`, division, modulo `%`, and overflow boundaries.",
            "ar": "### تتبع المتغيرات والعمليات الحسابية\n- انتبه أن ضرب `int * int` يحدث في 32 بت قبل الإسناد ما لم نحوله مسبقاً لـ 64 بت.\n- جرّب القسمة وباقي القسمة `%` عملياً داخل **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Using `const` locks `PI`, casting `(double)a` prevents truncation, and `%` extracts the division remainder cleanly.",
            "ar": "تثبت `const` قيمة PI، والتحويل الصريح يمنع سقوط الكسر، و `%` يفحص زوجية وفردية الرقم."
          },
          "expectedOutput": "intDiv=3, realDiv=3.5, isOdd=true",
          "questions": [
            {
              "id": "q-var-types",
              "question": {
                "en": "What is `(7 % 3)` equal to?",
                "ar": "كم يساوي ناتج `(7 % 3)`؟"
              },
              "options": [
                {
                  "id": "opt-2",
                  "text": {
                    "en": "2",
                    "ar": "2"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "2.33",
                    "ar": "2.33"
                  }
                },
                {
                  "id": "opt-1",
                  "text": {
                    "en": "1 (remainder of 7 divided by 3)",
                    "ar": "1 (باقي قسمة 7 على 3)"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "7 = 2 × 3 + 1, so the remainder modulo 3 is 1.",
                "ar": "7 تساوي 2 × 3 ويتبقى 1."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-var-casting-expressions",
      "displayOrder": 2,
      "title": {
        "en": "Type Casting, Modulo, Precedence & Overflow",
        "ar": "تحويل الأنواع وباقي القسمة والأولوية والتجاوز"
      },
      "description": {
        "en": "Focused session covering Type Casting, Modulo, Precedence & Overflow inside Variables, Data Types, Constants & Expressions.",
        "ar": "جلسة مركزة تغطي تحويل الأنواع وباقي القسمة والأولوية والتجاوز ضمن وحدة المتغيرات وأنواع البيانات والثوابت والتحويل."
      },
      "estimatedMinutes": 23,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Avoid truncating integer-division bugs via explicit type conversion."
        ],
        "ar": [
          "تجنب أخطاء القسمة الصحيحة باستخدام التحويل الصريح للأنواع."
        ]
      },
      "assessmentQuestionIds": [
        "PF-CAST-E-001",
        "PF-VAR-M-002",
        "PF-ARITH-E-001",
        "PF-VAR-M-004",
        "PF-VAR-H-006",
        "EXP-VAR-101",
        "EXP-VAR-102",
        "EXP-VAR-105"
      ],
      "sections": [
        {
          "id": "sec-var-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Memory Box & Variables Visualizer",
            "ar": "مختبر الذاكرة وتغير قيم المتغيرات التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Memory Slots, Primitive Types & Reassignment\nInspect how variable declarations reserve typed RAM cells and update values cleanly.\n\n**Experiments to Run:**\n1. Step through integer, boolean, and string declarations and watch type labels and addresses.\n2. Compare mutating a regular `let`/mutable variable against locking a `const` invariant.\n3. Watch division vs modulo update variable state step by step.",
            "ar": "### المعمل التفاعلي: المتغيرات وأنواع البيانات في الذاكرة\nاستكشف حجز المتغيرات لخانات الذاكرة وتحديث قيمها وتتبع أنواعها.\n\n**تجارب مقترحة:**\n1. تتبّع تعريف الأعداد الصحيحة والقيم المنطقية والنصوص مع عناوينها.\n2. قارن تعديل متغير مرن مع ثبات `const`.\n3. راقب فرق القسمة الصحيحة عن باقي القسمة."
          },
          "interactiveModuleId": "variables-visualizer"
        },
        {
          "id": "sec-var-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Integer Overflow & Uninitialized Variables",
            "ar": "أخطاء شائعة: فيض الأعداد والمتغيرات غير المهيأة"
          },
          "isRequired": true,
          "content": {
            "en": "• Always initialize variables before reading them.\n• Use 64-bit `long long` (up to ~9×10¹⁸) when multiplying large integers like 10⁵ × 10⁵ (> 2×10⁹ 32-bit int max).\n\n### Watch Out For\n- Reading uninitialized C++ stack variables leaves garbage memory bytes.\n- Mixing signed/unsigned integers or overflowing `10^5 * 10^5` inside 32-bit `int` corrupts products quietly.",
            "ar": "• احرص دائماً على إعطاء المتغير قيمة أولية قبل قراءته.\n• استخدم `long long` (64 بت) عند ضرب أرقام كبيرة حتى لا يحدث Integer Overflow.\n\n### أخطاء شائعة في المتغيرات\n- قراءة متغير محلي غير مهيأ يعطي قيماً عشوائية خطيرة.\n- ضرب أرقام تتخطى سعة 32 بت يسبب التفافاً سالباً (Overflow) صامتاً."
          }
        },
        {
          "id": "sec-var-summary",
          "type": "summary",
          "title": {
            "en": "Variables & Data Types Takeaways",
            "ar": "ملخص المتغيرات وأنواع البيانات"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Prefer `const` / immutable bindings unless mutation is genuinely needed.\n- Use 64-bit integers (`long long` / `long`) whenever products or sums can exceed `2 * 10^9`.\n- Watch integer truncation vs floating-point division and convert operands explicitly.\n\n### Practice Drill\nGiven `totalSeconds = 3665`, compute `hours`, `minutes`, and `seconds` cleanly using integer division and modulo (`%`) in Live JS Sandbox.",
            "ar": "الخلاصة:\n- استخدم الثوابت `const` متى أمكن لحماية القيم.\n- استخدم الأعداد 64-بت عندما تتجاوز النتائج حدود `2e9`.\n- انتبه لقسمة الأعداد الصحيحة وحوّل الأنواع بوضوح.\n\n### تمرين تطبيقي\nباستخدام القسمة الصحيحة و `%` في المختبر، حوّل `3665` ثانية إلى ساعات ودقائق وثوانٍ."
          }
        }
      ]
    }
  ]
})
    ]
  }),
  "concept-control-flow": defineConcept({
    id: "concept-control-flow",
    title: {"en":"Control Flow & Conditional Logic","ar":"التحكم بالتدفق والمنطق الشرطي"},
    description: {"en":"Branching code execution with if/else, nested checks, switch cases, and short-circuit logic.","ar":"توجيه مسار البرنامج باستخدام الشروط if/else و switch والتقييم المختصر."},
    units: [
defineUnit({
  "id": "unit-conditions-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Conditions, Branching & Boolean Logic",
    "ar": "العبارات الشرطية والتفرع والمنطق البوليني"
  },
  "description": {
    "en": "If/else-if/else chains, nested guards, switch fallthrough safety, and short-circuiting.",
    "ar": "سلاسل if/else، حماية النصوص، تحكم switch، والتقييم المختصر."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 40,
  "tags": [
    "control-flow",
    "logic",
    "branching"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-variables-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Construct clean mutually exclusive `if / else if / else` decision trees.",
      "Prevent crashes using short-circuit `&&` / `||` evaluation.",
      "Write bug-free `switch` statements with explicit `break;`."
    ],
    "ar": [
      "كتابة تفرعات شرطية واضحة بدون تداخل مفرط.",
      "حماية الكود عبر التقييم المختصر لعوامل `&&` و `||`.",
      "استخدام جمل `switch` بأمان مع `break`."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "truth-table-visualizer"
  ],
  "externalReferences": [
    {
      "title": "MDN: Making Decisions with Conditionals",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals",
      "type": "documentation",
      "source": "MDN",
      "category": "Core Language",
      "language": "en",
      "description": {
        "en": "Practical conditionals, truthy/falsy rules, and switch usage.",
        "ar": "دليل عملي لاستخدام الشروط المنطقية وswitch."
      }
    },
    {
      "title": "Python Docs: Control Flow (`if/elif/else`)",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "type": "documentation",
      "source": "Python Docs",
      "category": "Control Flow",
      "language": "en",
      "description": {
        "en": "Conditional branching and clean boolean predicate style.",
        "ar": "مرجع التفرع الشرطي والمنطق."
      }
    },
    {
      "title": "LearnCpp: Operators & Precedence",
      "url": "https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/",
      "type": "documentation",
      "source": "LearnCpp",
      "category": "Language Core",
      "language": "en",
      "description": {
        "en": "Precision rules and boolean conversion behaviors.",
        "ar": "دليل قواعد التحويل والعمليات الشرطية."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-cond-boolean-logic",
      "displayOrder": 1,
      "title": {
        "en": "Relational & Boolean Operators and Short-Circuiting",
        "ar": "عوامل المقارنة والمنطق والتقييم المختصر"
      },
      "description": {
        "en": "Focused session covering Relational & Boolean Operators and Short-Circuiting inside Conditions, Branching & Boolean Logic.",
        "ar": "جلسة مركزة تغطي عوامل المقارنة والمنطق والتقييم المختصر ضمن وحدة العبارات الشرطية والتفرع والمنطق البوليني."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Construct clean mutually exclusive `if / else if / else` decision trees.",
          "Write bug-free `switch` statements with explicit `break;`."
        ],
        "ar": [
          "كتابة تفرعات شرطية واضحة بدون تداخل مفرط.",
          "استخدام جمل `switch` بأمان مع `break`."
        ]
      },
      "externalReferences": [
        {
          "title": "MDN: Making Decisions with Conditionals",
          "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals",
          "type": "documentation",
          "source": "MDN",
          "category": "Core Language",
          "language": "en",
          "description": {
            "en": "Practical conditionals, truthy/falsy rules, and switch usage.",
            "ar": "دليل عملي لاستخدام الشروط المنطقية وswitch."
          }
        },
        {
          "title": "Python Docs: Control Flow (`if/elif/else`)",
          "url": "https://docs.python.org/3/tutorial/controlflow.html",
          "type": "documentation",
          "source": "Python Docs",
          "category": "Control Flow",
          "language": "en",
          "description": {
            "en": "Conditional branching and clean boolean predicate style.",
            "ar": "مرجع التفرع الشرطي والمنطق."
          }
        },
        {
          "title": "LearnCpp: Operators & Precedence",
          "url": "https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/",
          "type": "documentation",
          "source": "LearnCpp",
          "category": "Language Core",
          "language": "en",
          "description": {
            "en": "Precision rules and boolean conversion behaviors.",
            "ar": "دليل قواعد التحويل والعمليات الشرطية."
          }
        }
      ],
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-cond-theory",
          "type": "theory",
          "title": {
            "en": "Branching, Switch & Short-Circuit Evaluation",
            "ar": "التفرع الشرطي والتقييم المختصر"
          },
          "isRequired": true,
          "content": {
            "en": "Conditional statements pick which block runs based on a Boolean truth value. With `A && B`, if `A` is false, `B` is skipped (Short-Circuiting). With `A || B`, if `A` is true, `B` is skipped.\n\nIn C/C++/Java/JS `switch` blocks, always terminate non-empty cases with `break` or `return` to stop accidental fallthrough into subsequent cases.\n\n### Boolean Guards & Short-Circuit Mechanics\n- When validating `index < arr.length && arr[index] > 0`, evaluation stops immediately at the LHS if `index >= arr.length`, protecting memory bounds safely.\n- Structuring early guard clauses (`if (!user) return null;`) keeps main logic readable without nested stair-step indentation.",
            "ar": "تنفذ الجمل الشرطية مساراً دون آخر بناءً على قيمة منطقية. يمتاز عاملا `&&` و `||` بالتقييم المختصر: إذا كانت `false && ...` تتوقف فوراً، وإذا كانت `true || ...` تتوقف فوراً.\n\nفي جمل `switch`، يجب وضع `break` بعد كل حالة لمنع السقوط إلى الحالة التالية.\n\n### آلية الحماية المختصرة والتفرع الشرطي\n- في `index < arr.length && arr[index] > 0` يتوقف الفحص فوراً إذا فشل الطرف الأيسر لحماية الحدود.\n- أسلوب الحراس المبكرة (`Early Return`) يقلل التداخل العميق ويسهّل قراءة المنطق."
          },
          "questions": [
            {
              "id": "q-cond-short-circuit",
              "question": {
                "en": "Under short-circuit evaluation, what happens in `(idx < n && arr[idx] == 10)` when `idx == n`?",
                "ar": "بفضل التقييم المختصر، ما الذي يحدث في التعبير `(idx < n && arr[idx] == 10)` عندما تساوي `idx` القيمة `n`؟"
              },
              "options": [
                {
                  "id": "opt-2",
                  "text": {
                    "en": "Both sides always evaluate before checking",
                    "ar": "يتم فحص الطرفين دائماً"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "Compiler automatically resizes the array",
                    "ar": "يوسّع المترجم المصفوفة"
                  }
                },
                {
                  "id": "opt-1",
                  "text": {
                    "en": "`arr[idx]` is NEVER accessed because `idx < n` is false, safely preventing out-of-bounds crash",
                    "ar": "لا يتم الوصول إلى `arr[idx]` أبداً لأن `idx < n` خطأ، مما يحمي من الخروج عن حدود المصفوفة"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Putting bounds checks on the left of `&&` protects memory safety across all languages supporting short-circuit evaluation.",
                "ar": "وضع فحص الحدود يسار `&&` يمنع قراءة فهرس خارج النطاق بأمان تام."
              }
            }
          ]
        },
        {
          "id": "sec-cond-mechanics",
          "type": "theory",
          "title": {
            "en": "Short-Circuit Evaluation, Precedence & Early Return Guards",
            "ar": "التقييم المختصر Short-Circuit وأولوية المنطق والحراس المبكرة"
          },
          "isRequired": true,
          "content": {
            "en": "Conditional expressions do more than check true or false; they follow strict evaluation order:\n\n1. Short-Circuiting: In `ptr != nullptr && ptr->valid()`, if the left side is false, the right side NEVER executes! Similarly `a || b()` skips `b()` whenever `a` is already true.\n2. Precedence (`!` > `&&` > `||`): Use parentheses whenever combining AND and OR conditions so intent is crystal clear.\n3. Guard Clauses (Early Return): Handling invalid cases first keeps nesting shallow and eliminates multi-level `else { if { ... } }` pyramids.",
            "ar": "الشروط البرمجية تتبع قواعد تنفيذ دقيقة:\n\n1. التقييم المختصر Short-Circuit: في `ptr != null && ptr.ok` إذا فشل الشرط الأيسر لا يُنفّذ الأيمن أبداً، ما يحمينا من أخطاء Null!\n2. أولوية المعاملات: النفي `!` أولاً ثم `&&` ثم `||`؛ استخدام الأقواس يزيل أي التباس.\n3. الحراس المبكرة (Guard Clauses): التحقق من شروط الخطأ والعودة المبكرة يمنع تداخل `if/else` العميق."
          },
          "questions": [
            {
              "id": "q-cond-short-circuit",
              "question": {
                "en": "Why is `if (i < n && arr[i] == target)` safe even when `i == n`?",
                "ar": "لماذا يظل الشرط `if (i < n && arr[i] == target)` آمناً عند وصول `i` إلى قيمة `n`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Arrays allocate an extra valid element silently",
                    "ar": "لأن المصفوفة تضيف عنصراً إضافياً تلقائياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "`&&` evaluates the right side first",
                    "ar": "لأن `&&` يبدأ باليمين أولاً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Short-circuit evaluation stops after `i < n` is false, never reading `arr[n]` out of bounds",
                    "ar": "بفضل التقييم المختصر يتوقف التنفيذ فور فشل `i < n` ولا يقرأ `arr[n]`"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "C++, Java, C#, Python, and JS evaluate `&&` left-to-right and abort immediately once the left operand is false.",
                "ar": "معامل `&&` يختبر الطرف الأيسر أولاً وإذا كان خاطئاً لا يقيّم الطرف الأيمن."
              }
            }
          ]
        },
        {
          "id": "sec-cond-code",
          "type": "code",
          "title": {
            "en": "Safe Branching Guard Pattern",
            "ar": "نمط الحراسة والتفرع الآمن"
          },
          "isRequired": true,
          "content": {
            "en": "### Trace & Experiment Guide\n- Notice every `switch` case needs `break` or `return` unless intentional fall-through is desired.\n- Try modifying threshold conditions (`>= 90` before `>= 50`) in **Live JS Sandbox** to verify ordering logic.",
            "ar": "### تتبع الشروط واختبار الترتيب\n- تأكد من وضع `break` داخل كل حالة `switch` لتجنب السقوط للحالة التالية.\n- بدّل ترتيب شروط الدرجات في **Live JS Sandbox** لتشهد أثر ترتيب الفروع."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Validating invalid boundaries first and ordering thresholds descending ensures every score enters at most one clear branch.",
            "ar": "فحص الحالات الخاطئة أولاً ثم ترتيب الشروط تنازلياً يضمن وضوح الكود ودخول فرع واحد فقط."
          },
          "expectedOutput": "Grade B",
          "questions": [
            {
              "id": "q-cond-else-if",
              "question": {
                "en": "In an `if / else if / else` ladder grading scores (`>=90` -> A, `>=80` -> B), why does passing `score = 95` NOT also set grade to `'B'`?",
                "ar": "في سلسلة `if / else if / else` لحساب التقدير، لماذا لا تتطابق الدرجة 95 مع فرع `'B'` (`>=80`) بعد فرع `'A'`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "An `else if` branch runs ONLY when every preceding branch condition failed",
                    "ar": "لأن فروع `else if` لا تُنفَّذ إلا إذا فشلت جميع الشروط التي تسبقها"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Numbers above 90 fail `>= 80`",
                    "ar": "لأن 95 لا يحقق شرط `>= 80`"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Characters cannot be reassigned",
                    "ar": "لأن الحروف لا تقبل إعادة التعيين"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Chained `else if` blocks are mutually exclusive; the first matching branch short-circuits the rest.",
                "ar": "تُنفَّذ أول حالة محققة فقط في سلسلة `if / else if` ويُتجاهل الباقي."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-cond-branching-switch",
      "displayOrder": 2,
      "title": {
        "en": "If/Else Chains, Switch Fallthrough & Guard Clauses",
        "ar": "التفرع الشرطي وجمل Switch وعبارات الحماية"
      },
      "description": {
        "en": "Focused session covering If/Else Chains, Switch Fallthrough & Guard Clauses inside Conditions, Branching & Boolean Logic.",
        "ar": "جلسة مركزة تغطي التفرع الشرطي وجمل Switch وعبارات الحماية ضمن وحدة العبارات الشرطية والتفرع والمنطق البوليني."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Prevent crashes using short-circuit `&&` / `||` evaluation."
        ],
        "ar": [
          "حماية الكود عبر التقييم المختصر لعوامل `&&` و `||`."
        ]
      },
      "assessmentQuestionIds": [
        "PF-COND-E-001",
        "PF-CND-E-002",
        "PF-CND-M-004",
        "PF-CND-H-006",
        "PF-LOOP-M-001",
        "PF-LOP-E-002",
        "PF-LOP-M-003",
        "PF-LOP-E-005",
        "EXP-CND-101",
        "EXP-CND-102",
        "EXP-CND-103",
        "EXP-CND-104",
        "EXP-CND-105"
      ],
      "sections": [
        {
          "id": "sec-cond-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Boolean Logic Visualizer",
            "ar": "مختبر المنطق الشرطي التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Boolean Gates & Logical Predicates\nTest combinations of `P` and `Q` inputs across `AND`, `OR`, `XOR`, `NAND`, and `Implication (P -> Q)` truth rows.\n\n**Experiments to Run:**\n1. Verify that `P -> Q` is FALSE strictly when `P = true` and `Q = false`.\n2. Compare `!(P && Q)` vs `!P || !Q` (De Morgan's Law) across all 4 truth combinations.\n3. Note that `P XOR Q` outputs TRUE exclusively when inputs differ.",
            "ar": "### المعمل التفاعلي: البوابات المنطقية وجداول الصواب\nاختبر مدخلات `P` و `Q` مع عمليات `AND` و `OR` و `XOR` و `Implication`.\n\n**تجارب مقترحة:**\n1. تحقق من أن العبارة الشرطية `P -> Q` تخطئ فقط عندما `P = true` و `Q = false`.\n2. قارن `!(P && Q)` مع `!P || !Q` لتأكيد قانون دي مورغان.\n3. لاحظ أن `XOR` تكون صائبة فقط عند اختلاف الطرفين."
          },
          "interactiveModuleId": "truth-table-visualizer"
        },
        {
          "id": "sec-cond-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: `=` Assignment vs `==` Equality & Floating Equality",
            "ar": "أخطاء شائعة: الخلط بين `=` و`==` ومقارنة العشري"
          },
          "isRequired": true,
          "content": {
            "en": "Avoid these classic branching traps:\n- Writing `if (x = 5)` instead of `if (x == 5)` mutates `x` silently in C/C++/JS.\n- Checking `total == 0.3` on floats often fails (`0.30000000000000004`); compare `abs(a - b) < 1e-9` instead.\n- Missing `break;` in C-style `switch` falls through into the next `case`.\n\n### Debugging Branching Bugs\n- Using single `=` inside `if (x = 5)` mutates `x` instead of checking `==`/`===`.\n- Overlapping `else if` branches must order most-specific condition first (`>= 90` ahead of `>= 50`).",
            "ar": "تجنب هذه الأخطاء الشائعة:\n- كتابة `=` بدل `==` يغير قيمة المتغير بدلاً من مقارنته.\n- مقارنة الأعداد العشرية مباشرة بـ `==` غير موثوقة بسبب التقريب الثنائي.\n- نسيان `break;` داخل `switch` يسبب تنفيذ الحالة التالية تلقائياً.\n\n### أخطاء فحص الشروط\n- الخلط بين الإسناد `=` والمساواة `==`/`===` داخل الشرط خطأ صامت خطير.\n- ضع الشرط الأضيق والأدق أولاً قبل الشروط الأوسع في سلسلة `else if`."
          },
          "questions": [
            {
              "id": "q-cond-switch-break",
              "question": {
                "en": "What happens in C++ or JavaScript when a `case` block inside `switch` omits `break;` and doesn't return?",
                "ar": "ماذا يحدث في عبارة `switch` بلغة C++ عند نسيان `break;` وعدم وجود `return`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Syntax error immediately",
                    "ar": "خطأ نحوي فوري"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Execution falls through directly into the statements of the next case",
                    "ar": "ينزلق التنفيذ مباشرة إلى أوامر الحالة التالية (Fallthrough)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Loop restarts from top",
                    "ar": "تُعاد الحلقة من البداية"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Without `break` or `return`, execution falls straight into subsequent cases until hitting a `break` or end of switch.",
                "ar": "بدون `break` يستمر التنفيذ إلى الحالة التي تليها حتى يجد `break` أو نهاية البلوك."
              }
            }
          ]
        },
        {
          "id": "sec-cond-summary",
          "type": "summary",
          "title": {
            "en": "Branching & Logic Summary",
            "ar": "ملخص الشروط والتفرع المنطقي"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Order `else if` thresholds strictly from most specific to broadest.\n- Rely on left-to-right short-circuiting for bounds/null guards.\n- Prefer shallow guard returns to deep nested `if` blocks.\n\n### Hands-On Task\nWrite a clean leap-year predicate using short-circuit logic (`year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)`) and test `1900`, `2000`, and `2024`.",
            "ar": "الخلاصة:\n- رتب شروط `else if` بدقة ولا تنسَ فائدة التقييم المختصر.\n- تجنب التداخل العميق واستخدم Guard Clauses.\n\n### تمرين عملي\nاكتب دالة تفحص السنة الكبيسة بالمنطق المختصر واختبر السنوات `1900` و `2000` و `2024`."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "PF-LOG-E-001",
    "DM-OP-E-001",
    "DM-BLAW-E-001",
    "PF-ARITH-E-001",
    "PF-CND-M-003",
    "PF-CND-E-005"
  ]
})
    ]
  }),
  "concept-loops": defineConcept({
    id: "concept-loops",
    title: {"en":"Loops & Iteration","ar":"الحلقات والتكرار"},
    description: {"en":"For, while, do-while, nested loops, break/continue, and loop invariants.","ar":"حلقات for و while و do-while والحلقات المتداخلة والتحكم بالتكرار."},
    units: [
defineUnit({
  "id": "unit-loops-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Loops, Nested Iteration & Break/Continue",
    "ar": "الحلقات والتكرار والتحكم بها"
  },
  "description": {
    "en": "Known vs condition-driven loops, off-by-one safety, nested loops, and loop invariants.",
    "ar": "حلقات العد والشرط، تجنب أخطاء الحدود، الحلقات المتداخلة، وأوامر التوقف والاستمرار."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 45,
  "tags": [
    "loops",
    "iteration"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-conditions-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Choose appropriately between `for`, `while`, and `do-while` loops.",
      "Control inner execution with `break` and `continue` without infinite loops.",
      "Trace nested loops and predict total iteration count."
    ],
    "ar": [
      "الاختيار السليم بين حلقات `for` و `while` و `do-while`.",
      "استخدام `break` و `continue` وتجنب الحلقات اللانهائية.",
      "تتبع الحلقات المتداخلة وحساب عدد التكرارات."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "loops-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CSES: Weird Algorithm (Loop Tracing Practice)",
      "url": "https://cses.fi/problemset/task/1068/",
      "type": "practice_problem",
      "source": "CSES"
    },
    {
      "title": "MDN: Loops and Iteration Guide",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
      "type": "documentation",
      "source": "MDN",
      "category": "Core Language",
      "language": "en",
      "description": {
        "en": "Examples of for, while, do-while, break, and continue.",
        "ar": "أمثلة متكاملة على الحلقات والتكرار."
      }
    },
    {
      "title": "Python Docs: Loop Control & Iteration Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "type": "documentation",
      "source": "Python Docs",
      "category": "Loops",
      "language": "en",
      "description": {
        "en": "Range iteration, break, continue, and loop clauses.",
        "ar": "توثيق حلقات التكرار والتحكم بها."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-loop-while-invariants",
      "displayOrder": 1,
      "title": {
        "en": "While/Do-While Loops, Sentinels & Invariants",
        "ar": "حلقات While وشروط التوقف وثوابت التكرار"
      },
      "description": {
        "en": "Focused session covering While/Do-While Loops, Sentinels & Invariants inside Loops, Nested Iteration & Break/Continue.",
        "ar": "جلسة مركزة تغطي حلقات While وشروط التوقف وثوابت التكرار ضمن وحدة الحلقات والتكرار والتحكم بها."
      },
      "estimatedMinutes": 23,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose appropriately between `for`, `while`, and `do-while` loops.",
          "Trace nested loops and predict total iteration count."
        ],
        "ar": [
          "الاختيار السليم بين حلقات `for` و `while` و `do-while`.",
          "تتبع الحلقات المتداخلة وحساب عدد التكرارات."
        ]
      },
      "externalReferences": [
        {
          "title": "CSES: Weird Algorithm (Loop Tracing Practice)",
          "url": "https://cses.fi/problemset/task/1068/",
          "type": "practice_problem",
          "source": "CSES"
        },
        {
          "title": "MDN: Loops and Iteration Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
          "type": "documentation",
          "source": "MDN",
          "category": "Core Language",
          "language": "en",
          "description": {
            "en": "Examples of for, while, do-while, break, and continue.",
            "ar": "أمثلة متكاملة على الحلقات والتكرار."
          }
        },
        {
          "title": "Python Docs: Loop Control & Iteration Tools",
          "url": "https://docs.python.org/3/tutorial/controlflow.html",
          "type": "documentation",
          "source": "Python Docs",
          "category": "Loops",
          "language": "en",
          "description": {
            "en": "Range iteration, break, continue, and loop clauses.",
            "ar": "توثيق حلقات التكرار والتحكم بها."
          }
        }
      ],
      "assessmentQuestionIds": [
        "EXP-LOP-101",
        "EXP-LOP-102"
      ],
      "sections": [
        {
          "id": "sec-loop-theory",
          "type": "theory",
          "title": {
            "en": "Loop Anatomy, Break/Continue & Invariants",
            "ar": "تشريح الحلقات وأوامر break و continue"
          },
          "isRequired": true,
          "content": {
            "en": "• `for` loop: compact initialization, continuation test, and step update: best when range bounds are clear.\n• `while` loop: checks condition BEFORE each pass (may run 0 times).\n• `do-while` loop: executes body ONCE first, then evaluates condition (guaranteed >= 1 run).\n• `break` exits the innermost loop immediately; `continue` skips to the next iteration test.\n\n### Loop Invariants & Iteration Bounds Walkthrough\n- For array size `n = 5`, valid slots span `0, 1, 2, 3, 4` (`i < n`, NOT `i <= n`).\n- `for` fits known bounds (`0..n-1`), `while` fits open stopping states (`left <= right`), and `do-while` runs body at least once before testing.",
            "ar": "• حلقة `for`: مثالية عند معرفة نطاق التكرار مسبقاً.\n• حلقة `while`: تفحص الشرط قبل الدخول (قد تعمل 0 مرة).\n• حلقة `do-while`: تنفذ الجسم أولاً ثم تفحص الشرط (تضمن تنفيذ مرة على الأقل).\n• تعليمة `break` تخرج من الحلقة فوراً، بينما `continue` تتخطى باقي الدورة الحالية فقط.\n\n### ثوابت الحلقات وحدود الفهارس\n- لمصفوفة بطول `n = 5`، الفهارس الصحيحة من `0` إلى `4` (`i < n` وليس `i <= n`).\n- تناسب `for` الحدود المعلومة، بينما تناسب `while` الشروط المتغيرة، وتنفذ `do-while` دورة واحدة على الأقل."
          },
          "questions": [
            {
              "id": "q-loop-termination",
              "question": {
                "en": "Which control keyword skips ONLY the current iteration and jumps straight to the loop's next iteration check?",
                "ar": "أي تعليمة تتخطى باقي الدورة الحالية فقط وتنتقل لاختبار الدورة التالية؟"
              },
              "options": [
                {
                  "id": "brk",
                  "text": {
                    "en": "break",
                    "ar": "break"
                  }
                },
                {
                  "id": "ret",
                  "text": {
                    "en": "return",
                    "ar": "return"
                  }
                },
                {
                  "id": "cont",
                  "text": {
                    "en": "continue",
                    "ar": "continue"
                  }
                }
              ],
              "correctAnswerId": "cont",
              "explanation": {
                "en": "`continue` skips remaining lines in the current loop body only; `break` exits the whole loop; `return` exits the whole function.",
                "ar": "`continue` تتخطى المتبقي من الدورة الحالية فقط، بينما `break` تنهي الحلقة تماماً و`return` تنهي الدالة."
              }
            }
          ]
        },
        {
          "id": "sec-loop-mechanics",
          "type": "theory",
          "title": {
            "en": "Loop Invariants, Complexity & `break` vs `continue`",
            "ar": "ثوابت الحلقات والتعقيد والفرق بين break وcontinue"
          },
          "isRequired": true,
          "content": {
            "en": "Every clean loop relies on three guarantees: initialization, progress toward termination, and a loop invariant.\n\n1. `for` vs `while` vs `do-while`: Use `for` when range/iteration counts are clear, `while` for condition-driven convergence, and `do-while` when the body must execute at least once.\n2. `break` vs `continue`: `break` exits the innermost enclosing loop immediately; `continue` skips only the remainder of the current iteration and advances to the update/condition check.\n3. Nested Loops Multiply Work: An outer `n` loop containing an inner `n` loop performs `n * n = n^2` iterations (or `n*(n-1)/2` triangular iterations, still O(N^2)).",
            "ar": "تعتمد الحلقات السليمة على تهيئة صحيحة، وشرط توقف، وتحديث مضمون نحو التوقف:\n\n1. حلقة `for` للعدادات الواضحة، و`while` للتكرار المعتمد على تحقق حالة، و`do-while` عند وجوب التنفيذ مرة واحدة على الأقل.\n2. `break` تخرج من الحلقة فوراً، بينما `continue` تتخطى بقية الدورة الحالية وتنتقل للتكرار التالي.\n3. الحلقات المتداخلة تضاعف التكلفة: حلقة `n` داخل حلقة `n` تعطي تعقيداً تربيعياً `O(N^2)`."
          },
          "questions": [
            {
              "id": "q-loop-break-continue",
              "question": {
                "en": "In a `for (int i = 0; i < 5; i++)` loop, what does executing `continue;` on `i == 2` do?",
                "ar": "في حلقة `for (int i = 0; i < 5; i++)`، ما أثر تنفيذ `continue;` عندما تكون `i == 2`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Resets i back to 0",
                    "ar": "يعيد i إلى الصفر"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Terminates the whole loop before i = 3 runs",
                    "ar": "ينهي الحلقة بالكامل ولا ينفذ i = 3"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Skips remaining body lines for i = 2, then increments to i = 3 and continues looping",
                    "ar": "يتخطى بقية الأسطر للدورة 2 فقط ثم ينتقل للدورة i = 3 ويكمل"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`continue` skips only the current iteration's remaining statements while running the `for` increment step normally.",
                "ar": "أمر `continue` يتخطى باقي جسم الدورة الحالية فقط ثم ينتقل للخطوة التالية من `for`."
              }
            }
          ]
        },
        {
          "id": "sec-loop-code",
          "type": "code",
          "title": {
            "en": "Filtering & Early Exit Inside a Loop",
            "ar": "التكرار مع التصفية والتوقف المبكر"
          },
          "isRequired": true,
          "content": {
            "en": "### Live Tracing Tips\n- Trace the difference between `continue` (skips remaining body of CURRENT pass) and `break` (exits the ENTIRE loop).\n- Run loop variants in **Live JS Sandbox** checking step counts and off-by-one boundary sums.",
            "ar": "### إرشادات تتبع الكود التكراري\n- فرّق بين `continue` (تخطي باقي الدورة الحالية فقط) و `break` (إنهاء الحلقة بالكامل).\n- جرّب الحلقات المتداخلة داخل **Live JS Sandbox** واحسب عدد التكرارات الفعلي."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "`continue` bypasses addition whenever `i` is odd, keeping loop body shallow and clear.",
            "ar": "تتخطى `continue` الأرقام الفردية وتجمع الزوجية فقط (2+4+6+8+10 = 30)."
          },
          "expectedOutput": "30",
          "questions": [
            {
              "id": "q-loop-bound-count",
              "question": {
                "en": "How many iterations does `for (int i = 0; i <= 4; i++)` perform?",
                "ar": "كم مرة يتكرر جسم الحلقة `for (int i = 0; i <= 4; i++)`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "4 iterations",
                    "ar": "4 مرات"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "5 iterations (i = 0, 1, 2, 3, 4)",
                    "ar": "5 مرات (i من 0 إلى 4)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "6 iterations",
                    "ar": "6 مرات"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Inclusive `<= 4` starting at `0` executes for values 0, 1, 2, 3, and 4 (5 runs).",
                "ar": "البدء من 0 مع الشرط `<= 4` ينفذ للأعداد 0 و1 و2 و3 و4 أي خمس دورات."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-loop-for-nested",
      "displayOrder": 2,
      "title": {
        "en": "For Loops, Nested Complexity, Break & Off-by-One",
        "ar": "حلقات For والحلقات المتداخلة وأخطاء الحدود"
      },
      "description": {
        "en": "Focused session covering For Loops, Nested Complexity, Break & Off-by-One inside Loops, Nested Iteration & Break/Continue.",
        "ar": "جلسة مركزة تغطي حلقات For والحلقات المتداخلة وأخطاء الحدود ضمن وحدة الحلقات والتكرار والتحكم بها."
      },
      "estimatedMinutes": 23,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Control inner execution with `break` and `continue` without infinite loops."
        ],
        "ar": [
          "استخدام `break` و `continue` وتجنب الحلقات اللانهائية."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-LOP-103",
        "EXP-LOP-104",
        "EXP-LOP-105"
      ],
      "sections": [
        {
          "id": "sec-loop-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Loop Trace & Step Simulator",
            "ar": "محاكاة الحلقات التكرارية خطوة بخطوة"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Loop Counter, Break & Continue Execution\nTrace loop initialization, condition check, body step, and post-increment updates line by line.\n\n**Experiments to Run:**\n1. Step through `for` iterations checking when `i < n` stops (`off-by-one` guard).\n2. Compare skipping one pass with `continue` vs exiting early with `break`.\n3. Track accumulator invariants across every iteration.",
            "ar": "### المعمل التفاعلي: تتبع الحلقات و break / continue\nتتبّع تهيئة العداد وفحص الشرط وتحديث القيمة خطوة بخطوة.\n\n**تجارب مقترحة:**\n1. راقب لحظة توقف الشرط `i < n` لتجنب أخطاء الحدود.\n2. قارن تخطي دورة واحدة عبر `continue` مع الإيقاف الفوري عبر `break`.\n3. تحقق من صحة المجمع في كل خطوة."
          },
          "interactiveModuleId": "loops-visualizer"
        },
        {
          "id": "sec-loop-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Infinite Loops & Off-by-One Bounds",
            "ar": "أخطاء شائعة: الحلقات اللانهائية وأخطاء الحدود +-1"
          },
          "isRequired": true,
          "content": {
            "en": "Common iteration bugs:\n- Forgetting `i++` inside a `while` loop causes an infinite hang.\n- Writing `i <= arr.size()` on 0-indexed arrays reads 1 element past the end.\n- Modifying a list size while iterating with an index skips elements unless you adjust indices carefully.\n\n### Stopping Infinite & Off-by-One Loops\n- Never loop floating-point counters (`for (double x = 0; x != 1.0; x += 0.1)`) due to base-2 rounding error.\n- Ensure every `while` loop makes provable progress toward terminating its guard condition.",
            "ar": "أكثر أخطاء الحلقات شيوعاً:\n- نسيان تحديث العداد داخل `while` يعلق البرنامج في حلقة لا نهائية.\n- استخدام `<=` بدلاً من `<` مع طول المصفوفة يقرأ خارج الحدود.\n- حذف عناصر من قائمة أثناء التكرار قد يتسبب في تخطي عناصر مجاورة.\n\n### تفادي الحلقات اللانهائية وأخطاء الحدود\n- لا تستخدم أعداداً عشرية كعدادات حلقات مع `!=` بسبب تقريب الفواصل العشرية.\n- تحقق دوماً أن كل مسار داخل `while` يقترب من شرط التوقف."
          },
          "questions": [
            {
              "id": "q-loop-offbyone",
              "question": {
                "en": "Which condition safely iterates all valid indices of a zero-indexed array of length `n`?",
                "ar": "أي شرط يمر بأمان على كل فهارس مصفوفة طولها `n` وتبدأ من الفهرس `0`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "i <= n",
                    "ar": "i <= n"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "i < n",
                    "ar": "i < n"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "i <= n + 1",
                    "ar": "i <= n + 1"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Valid indices run from `0` through `n - 1`, which strictly matches `0 <= i < n`.",
                "ar": "الفهارس الصحيحة من `0` إلى `n - 1`، لذا يجب أن يكون الشرط `i < n`."
              }
            }
          ]
        },
        {
          "id": "sec-loop-summary",
          "type": "summary",
          "title": {
            "en": "Iteration & Loops Summary",
            "ar": "ملخص الحلقات والتكرار"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Choose `for` for index/collection bounds, `while` for open-ended sentinel termination.\n- Always verify initial value, step update, and stopping edge (`<` vs `<=`).\n- Account for nested loop multiplication when estimating performance.\n\n### Practice Drill\nImplement FizzBuzz for integers `1..20` in Live JS Sandbox checking divisibility by `15` BEFORE `3` or `5`.",
            "ar": "الخلاصة:\n- تأكد دائماً من القيمة الابتدائية وخطوة التحديث وحد التوقف، وانتبه لتكلفة الحلقات المتداخلة.\n\n### تدريب برمجي\nطبّق مسألة FizzBuzz للأعداد من `1` إلى `20` في المختبر مع الانتباه لفحص القسمة على `15` أولاً."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "PF-LOOP-M-001",
    "PF-COND-E-001",
    "AL-TIME-M-001",
    "PF-LOG-E-001",
    "PF-ARITH-E-001",
    "PF-LOP-E-002",
    "PF-LOP-M-003",
    "PF-LOP-M-004",
    "PF-LOP-E-005",
    "PF-LOP-H-006"
  ]
})
    ]
  }),
  "concept-functions": defineConcept({
    id: "concept-functions",
    title: {"en":"Functions, Scope & Call Stack","ar":"الدوال والنطاق ومكدس الاستدعاءات"},
    description: {"en":"Parameters, return values, lexical scope, pass-by-value vs reference, and call stack frames.","ar":"المعاملات، قيم الإرجاع، النطاق المعجمي، التمرير بالقيمة مقابل المرجع، وإطارات المكدس."},
    units: [
defineUnit({
  "id": "unit-functions-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Functions, Parameters, Return Values & Scope",
    "ar": "أساسيات الدوال والمعلمات والنطاق"
  },
  "description": {
    "en": "Writing reusable pure functions, understanding call-stack frames, scope, and value vs reference.",
    "ar": "تصميم دوال قابلة لإعادة الاستخدام، فهم إطار المكدس، النطاق، والفرق بين التمرير بالقيمة والمرجع."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 45,
  "tags": [
    "functions",
    "modular",
    "scope",
    "call-stack"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-loops-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Decompose problems into small single-purpose functions with early returns.",
      "Predict parameter behavior under Pass-by-Value vs Pass-by-Reference.",
      "Trace local variable lifetimes inside Call Stack frames."
    ],
    "ar": [
      "تقسيم المشاكل البرمجية إلى دوال صغيرة محددة الوظيفة.",
      "التمييز بين التمرير بالقيمة (By Value) والتمرير بالمرجع (By Reference).",
      "تتبع دورة حياة المتغيرات المحلية داخل مكدس الاستدعاءات Call Stack."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "Python Docs: Defining Functions & Scopes",
      "url": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
      "type": "documentation",
      "source": "Python Docs",
      "category": "Functions",
      "language": "en",
      "description": {
        "en": "Parameters, default arguments, return values, and local namespaces.",
        "ar": "تعريف الدوال والمعاملات ونطاق المتغيرات."
      }
    },
    {
      "title": "MDN: Functions Reusable Code Blocks Guide",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
      "type": "documentation",
      "source": "MDN",
      "category": "Functions",
      "language": "en",
      "description": {
        "en": "Lexical scope, closures, parameters, and call stack.",
        "ar": "مرجع الدوال والنطاق وتمرير المعاملات."
      }
    },
    {
      "title": "cppreference: Functions & Parameter Passing",
      "url": "https://en.cppreference.com/w/cpp/language/functions",
      "type": "documentation",
      "source": "cppreference",
      "category": "Functions",
      "language": "en",
      "description": {
        "en": "Value vs reference parameters, signatures, and return semantics.",
        "ar": "مرجع التمرير بالقيمة والمرجع في C++."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-fn-signatures-frames",
      "displayOrder": 1,
      "title": {
        "en": "Function Contracts, Signatures & Call Stack Frames",
        "ar": "عقود الدوال وتوقيعاتها وإطارات مكدس الاستدعاء"
      },
      "description": {
        "en": "Focused session covering Function Contracts, Signatures & Call Stack Frames inside Functions, Parameters, Return Values & Scope.",
        "ar": "جلسة مركزة تغطي عقود الدوال وتوقيعاتها وإطارات مكدس الاستدعاء ضمن وحدة أساسيات الدوال والمعلمات والنطاق."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Decompose problems into small single-purpose functions with early returns."
        ],
        "ar": [
          "تقسيم المشاكل البرمجية إلى دوال صغيرة محددة الوظيفة."
        ]
      },
      "externalReferences": [
        {
          "title": "Python Docs: Defining Functions & Scopes",
          "url": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
          "type": "documentation",
          "source": "Python Docs",
          "category": "Functions",
          "language": "en",
          "description": {
            "en": "Parameters, default arguments, return values, and local namespaces.",
            "ar": "تعريف الدوال والمعاملات ونطاق المتغيرات."
          }
        },
        {
          "title": "MDN: Functions Reusable Code Blocks Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
          "type": "documentation",
          "source": "MDN",
          "category": "Functions",
          "language": "en",
          "description": {
            "en": "Lexical scope, closures, parameters, and call stack.",
            "ar": "مرجع الدوال والنطاق وتمرير المعاملات."
          }
        },
        {
          "title": "cppreference: Functions & Parameter Passing",
          "url": "https://en.cppreference.com/w/cpp/language/functions",
          "type": "documentation",
          "source": "cppreference",
          "category": "Functions",
          "language": "en",
          "description": {
            "en": "Value vs reference parameters, signatures, and return semantics.",
            "ar": "مرجع التمرير بالقيمة والمرجع في C++."
          }
        }
      ],
      "assessmentQuestionIds": [
        "PF-FUNC-M-002",
        "PF-FNC-E-002",
        "PF-FNC-M-005",
        "PF-RET-E-001",
        "PF-FNC-E-004",
        "PF-FNC-H-006"
      ],
      "sections": [
        {
          "id": "sec-func-theory",
          "type": "theory",
          "title": {
            "en": "Stack Frames, Scope & Parameter Passing",
            "ar": "إطارات المكدس والنطاق وتمرير المعلمات"
          },
          "isRequired": true,
          "content": {
            "en": "Calling a function allocates a Stack Frame holding arguments, local variables, and the return address. Once `return` executes, the frame pops off automatically.\n\n• Pass-by-Value copies data (caller's original variable stays safe).\n• Pass-by-Reference (`int&` in C++, objects/arrays in JS/Java/Python) shares access without copying huge structures.\n\n### Call Stack Frames & Parameter Semantics\n1. Calling `compute(a, b)` pushes a brand-new stack frame storing parameter copies and local variables.\n2. Returning pops that frame immediately cleanly.\n3. Passing primitives copies value (`int x`), whereas references (`int& x` or JS/C# object refs) allow aliasing caller state.",
            "ar": "كل استدعاء لدالة يحجز إطاراً (Stack Frame) في المكدس يضم متغيراتها المحلية التي تُزال فور انتهاء الدالة بـ `return`.\n\nالتمرير بالقيمة ينسخ القيمة دون المساس بالأصل، أما التمرير بالمرجع فيتشارك نفس البيانات لتجنب النسخ المكلف أو لتعديل الأصل.\n\n### إطارات المكدس وتمرير المعاملات\n1. عند استدعاء الدالة يُنشأ إطار خاص في Call Stack يحمل متغيراتها المحلية.\n2. عند الوصول لـ `return` يُحذف الإطار وتُستأنف دالة الاستدعاء.\n3. التمرير بالقيمة ينسخ القيمة دون تعديل الأصل، أما التمرير بالمرجع فيربط نفس الكائن أو العنوان."
          },
          "questions": [
            {
              "id": "q-func-frame",
              "question": {
                "en": "Where are local variables inside a function allocated during execution?",
                "ar": "أين يتم تخصيص المتغيرات المحلية لدالة أثناء التنفيذ؟"
              },
              "options": [
                {
                  "id": "opt-3",
                  "text": {
                    "en": "Inside DNS caches",
                    "ar": "في ذاكرة DNS"
                  }
                },
                {
                  "id": "opt-1",
                  "text": {
                    "en": "Inside that invocation's Stack Frame on the Call Stack",
                    "ar": "داخل إطار مكدس الدالة في Call Stack"
                  }
                },
                {
                  "id": "opt-2",
                  "text": {
                    "en": "Inside permanent disk storage",
                    "ar": "على القرص الصلب الدائم"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Each active function invocation owns its private local variables inside its Call Stack frame.",
                "ar": "لكل استدعاء دالة إطار خاص به يحمل متغيراته المحلية في الـ Call Stack."
              }
            }
          ]
        },
        {
          "id": "sec-func-mechanics",
          "type": "theory",
          "title": {
            "en": "Call Stack Frames, Pass-by-Value vs Reference & Purity",
            "ar": "إطارات المكدس وتمرير القيمة مقابل المرجع والدوال النقية"
          },
          "isRequired": true,
          "content": {
            "en": "Calling a function allocates a Stack Frame containing its parameters, return address, and local variables:\n\n1. Pass-by-Value: The function gets an independent copy (`void f(int x)`). Assigning to `x` leaves the caller variable untouched.\n2. Pass-by-Reference (`int& x` or object reference): Avoids copying large vectors/arrays (`const vector<int>& arr`) and allows intentional mutation.\n3. Lexical Scope & Lifetime: Local variables die automatically when the frame pops at `return` (never return a reference/pointer to a local variable!).\n4. Pure Functions: Depend only on inputs with zero hidden side effects, making testing trivial.",
            "ar": "عند استدعاء أي دالة يُنشأ إطار لها في مكدس الاستدعاءات (Call Stack) لحفظ معاملاتها ومتغيراتها المحلية:\n\n1. التمرير بالقيمة Pass-by-Value: تستقبل الدالة نسخة مستقلة ولا يتأثر الأصل.\n2. التمرير بالمرجع Pass-by-Reference: يتجنب نسخ المصفوفات الكبيرة (`const vector<int>&`) أو يتيح التعديل المباشر.\n3. النطاق المحلي (Scope): تموت المتغيرات المحلية فور عودة الدالة (ممنوع إرجاع مؤشر لمتغير محلي).\n4. الدوال النقية (Pure Functions): لا تعدل حالة خارجية وسهلة الاختبار."
          },
          "questions": [
            {
              "id": "q-func-const-ref",
              "question": {
                "en": "Why do C++ developers pass huge arrays into read-only functions as `const vector<int>& data`?",
                "ar": "لماذا يمرر مطورو C++ المصفوفات الضخمة للدوال القرائية بصيغة `const vector<int>& data`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Because `vector` cannot be returned otherwise",
                    "ar": "لأن الدوال لا تستقبل المصفوفات بدون const"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "It avoids copying millions of elements in memory while `const` forbids accidental mutation",
                    "ar": "لتجنب نسخ ملايين العناصر في الذاكرة مع منع التعديل الخطأ بفضل `const`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "It doubles array size automatically",
                    "ar": "لأنه يضاعف حجم المصفوفة تلقائياً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "`const T&` passes an O(1) memory address without allocating a duplicate copy and guarantees read-only safety.",
                "ar": "المرجع الثابت `const &` ينقل العنوان في وقت ثابت O(1) دون نسخ البيانات وبأمان تام."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-fn-passing-scope",
      "displayOrder": 2,
      "title": {
        "en": "Pass-by-Value vs Reference, Scope & Shadowing",
        "ar": "التمرير بالقيمة مقابل المرجع والنطاق والتظليل"
      },
      "description": {
        "en": "Focused session covering Pass-by-Value vs Reference, Scope & Shadowing inside Functions, Parameters, Return Values & Scope.",
        "ar": "جلسة مركزة تغطي التمرير بالقيمة مقابل المرجع والنطاق والتظليل ضمن وحدة أساسيات الدوال والمعلمات والنطاق."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Predict parameter behavior under Pass-by-Value vs Pass-by-Reference."
        ],
        "ar": [
          "التمييز بين التمرير بالقيمة (By Value) والتمرير بالمرجع (By Reference)."
        ]
      },
      "assessmentQuestionIds": [
        "PF-SCOPE-M-001",
        "PF-FNC-M-003",
        "EXP-FNC-101",
        "EXP-FNC-102",
        "EXP-FNC-104",
        "EXP-FNC-105"
      ],
      "sections": [
        {
          "id": "sec-func-code",
          "type": "code",
          "title": {
            "en": "Pure Functions vs Reference Mutation",
            "ar": "الدوال النقية مقابل التعديل بالمرجع"
          },
          "isRequired": true,
          "content": {
            "en": "### Experimenting with Scope & Pure Functions\n- Observe how pure functions (`add(2, 3) === 5`) never modify external globals, eliminating hard-to-trace side effects.\n- Edit helper functions inside **Live JS Sandbox** to observe lexical closures vs shadowed names.",
            "ar": "### استكشاف النطاق والدوال النقية\n- لاحظ كيف تضمن الدوال النقية نفس النتيجة دون تعديل متغيرات عامة خارجية.\n- اختبر حجب الأسماء (Shadowing) داخل **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "`square(n)` copies `n`, preserving caller immutability, while `increment(int& x)` binds directly to `n`'s memory address.",
            "ar": "دالة `square` تأخذ نسخة فلا تغير n، بينما `increment` تستخدم مرجعاً `&` لتعديل n الأصلي."
          },
          "expectedOutput": "sq = 25, n = 6",
          "questions": [
            {
              "id": "q-func-return-check",
              "question": {
                "en": "When a function hits a `return value;` statement inside its body, what occurs immediately?",
                "ar": "ماذا يحدث فور وصول التنفيذ داخل الدالة إلى جملة `return value;`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "The stack frame pops immediately and `value` is handed back to the caller",
                    "ar": "تنتهي الدالة فوراً ويُحذف إطارها وتُرسل القيمة للمستدعي"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "The program exits to the operating system",
                    "ar": "يُغلق البرنامج بالكامل"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "The remaining lines below return still run",
                    "ar": "تُنفَّذ باقي الأسطر الموجودة أسفل return"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "`return` ends function execution immediately and resumes caller execution right after the call site.",
                "ar": "تنفذ جملة `return` الخروج الفوري من الدالة وإرجاع النتيجة إلى نقطة الاستدعاء."
              }
            }
          ]
        },
        {
          "id": "sec-func-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Shadowing Variables & Hidden Global Mutation",
            "ar": "أخطاء شائعة: حجب المتغيرات وتعديل الحالة العامة"
          },
          "isRequired": true,
          "content": {
            "en": "Avoid naming local variables identically to outer/global variables (Variable Shadowing), which silently hides updates. Also prefer returning computed outputs rather than quietly mutating global variables.\n\n### Common Function Traps\n- Accidental parameter/variable shadowing creates two different variables sharing one name.\n- Unintended shared-state mutation breaks reusability across parallel tests and callers.",
            "ar": "تجنب تسمية متغير محلي بنفس اسم متغير خارجي (Variable Shadowing)، وفضّل إرجاع النتائج عبر `return` بدلاً من تعديل متغيرات عامة خفية.\n\n### أخطاء شائعة في الدوال\n- تكرار اسم متغير محلي بنفس اسم متغير خارجي يسبب لبساً (Shadowing).\n- تعديل حالة عامة داخل دالة مساعدة يجعل اختبارها وإعادة استخدامها صعباً."
          },
          "questions": [
            {
              "id": "q-func-pure",
              "question": {
                "en": "Which property best describes a Pure Function?",
                "ar": "أي وصف يعبّر بدقة عن الدالة النقية (Pure Function)؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Always yields the same output for identical inputs and creates no external side effects",
                    "ar": "تعطي الناتج نفسه دائماً لنفس المدخلات دون إحداث آثار جانبية خارجية"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Takes zero parameters and writes files directly",
                    "ar": "لا تأخذ مدخلات وتكتب الملفات على القرص"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Mutates at least two global variables per call",
                    "ar": "تعدل متغيرين عامين في كل استدعاء"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Determinism plus absence of side effects makes pure functions composable and easy to test.",
                "ar": "الدالة النقية تعتمد فقط على مدخلاتها ولا تترك آثاراً جانبية."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-fn-pure-closures",
      "displayOrder": 3,
      "title": {
        "en": "Pure Functions, Side Effects & Lexical Closures",
        "ar": "الدوال النقية والآثار الجانبية والإغلاق المعجمي"
      },
      "description": {
        "en": "Focused session covering Pure Functions, Side Effects & Lexical Closures inside Functions, Parameters, Return Values & Scope.",
        "ar": "جلسة مركزة تغطي الدوال النقية والآثار الجانبية والإغلاق المعجمي ضمن وحدة أساسيات الدوال والمعلمات والنطاق."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace local variable lifetimes inside Call Stack frames."
        ],
        "ar": [
          "تتبع دورة حياة المتغيرات المحلية داخل مكدس الاستدعاءات Call Stack."
        ]
      },
      "assessmentQuestionIds": [
        "EXP-FNC-103"
      ],
      "sections": [
        {
          "id": "sec-func-summary",
          "type": "summary",
          "title": {
            "en": "Clean Function Habits",
            "ar": "ممارسات الدوال النظيفة"
          },
          "isRequired": true,
          "content": {
            "en": "Keep functions small, favor clear inputs & explicit return values over hidden global mutations, and use early returns to flatten deep `if` nesting.\n\n### Practice Exercise\nRefactor a 15-line nested loop inside Live JS Sandbox into two small, pure, well-named helper functions.",
            "ar": "اجعل دوالك قصيرة وواضحة الوظيفة وتجنب الاعتماد على المتغيرات العامة قدر الإمكان.\n\n### تمرين عملي\nأعد هيكلة حلقة متداخلة في المختبر عبر تقسيمها إلى دالتين نقيتين بأسماء واضحة."
          }
        },
        {
          "id": "sec-sess-fn-pure-closures-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Pure Functions, Side Effects & Lexical Closures",
            "ar": "ملخص وتثبيت: الدوال النقية والآثار الجانبية والإغلاق المعجمي"
          },
          "content": {
            "en": "Core Focus - Pure Functions, Side Effects & Lexical Closures:\n\nWriting reusable pure functions, understanding call-stack frames, scope, and value vs reference.\n\nAs you master this session (Pure Functions, Side Effects & Lexical Closures), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - الدوال النقية والآثار الجانبية والإغلاق المعجمي:\n\nتصميم دوال قابلة لإعادة الاستخدام، فهم إطار المكدس، النطاق، والفرق بين التمرير بالقيمة والمرجع.\n\nلإتقان هذه الجلسة (الدوال النقية والآثار الجانبية والإغلاق المعجمي) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "PF-MEM-H-001",
    "PF-LOG-E-001"
  ]
})
    ]
  }),
  "concept-memory": defineConcept({
    id: "concept-memory",
    title: {"en":"Memory Model, Pointers & Debugging","ar":"نموذج الذاكرة والمؤشرات والتنقيح"},
    description: {"en":"Stack vs Heap segments, pointers & references, dangling bugs, debugging traces, and complexity intuition.","ar":"أقسام الذاكرة Stack و Heap، المؤشرات، تجنب أخطاء الذاكرة، وفن التتبع والتنقيح."},
    units: [
defineUnit({
  "id": "unit-memory-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Stack vs Heap, Pointers & Debugging",
    "ar": "المكدس والكومة والمؤشرات وتنقيح الكود"
  },
  "description": {
    "en": "Memory layout of running processes, safe pointer handling, debugging systematic traces, and basic complexity intuition.",
    "ar": "تنظيم الذاكرة في العملية، استخدام المؤشرات بأمان، مهارات التتبع (Code Tracing)، وحدس التعقيد."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "memory",
    "pointers",
    "heap",
    "stack"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-functions-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Contrast Stack (fast LIFO automatic lifetime) with Heap (dynamic flexible lifetime).",
      "Identify null-pointer dereferences, dangling pointers, and memory leaks.",
      "Apply structured print/breakpoint code tracing before rewriting."
    ],
    "ar": [
      "المقارنة بين المكدس (Stack) والكومة (Heap) في عمر التخصيص والسرعة.",
      "اكتشاف أخطاء المؤشرات المتدلية وتسرب الذاكرة.",
      "اتباع أسلوب تتبع الكود المنهجي لكشف الأخطاء البرمجية."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "memory-heap-visualizer"
  ],
  "externalReferences": [
    {
      "title": "cppreference: Dynamic Memory & Smart Pointers",
      "url": "https://en.cppreference.com/w/cpp/memory",
      "type": "documentation",
      "source": "cppreference",
      "category": "Memory Management",
      "language": "en",
      "description": {
        "en": "Ownership primitives (`unique_ptr`, `shared_ptr`) and allocators.",
        "ar": "مرجع المؤشرات الذكية وإدارة الذاكرة."
      }
    },
    {
      "title": "OSTEP: Address Spaces & Memory API",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      "type": "documentation",
      "source": "OSTEP",
      "category": "Memory",
      "language": "en",
      "description": {
        "en": "Stack vs Heap segments, malloc/free, and address isolation.",
        "ar": "فصول إدارة الذاكرة وتخصيص Heap و Stack."
      }
    },
    {
      "title": "LearnCpp: Dynamic Memory & Pointers",
      "url": "https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/",
      "type": "documentation",
      "source": "LearnCpp",
      "category": "Systems",
      "language": "en",
      "description": {
        "en": "Hands-on fundamentals avoiding dangling pointers and leaks.",
        "ar": "مبادئ تجنب أخطاء المؤشرات والتسرب."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-mem-stack-vs-heap",
      "displayOrder": 1,
      "title": {
        "en": "Process Segments: Stack vs Heap Allocation",
        "ar": "مقاطع الذاكرة: التخصيص في Stack مقابل Heap"
      },
      "description": {
        "en": "Focused session covering Process Segments: Stack vs Heap Allocation inside Stack vs Heap, Pointers & Debugging.",
        "ar": "جلسة مركزة تغطي مقاطع الذاكرة: التخصيص في Stack مقابل Heap ضمن وحدة المكدس والكومة والمؤشرات وتنقيح الكود."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Contrast Stack (fast LIFO automatic lifetime) with Heap (dynamic flexible lifetime)."
        ],
        "ar": [
          "المقارنة بين المكدس (Stack) والكومة (Heap) في عمر التخصيص والسرعة."
        ]
      },
      "externalReferences": [
        {
          "title": "cppreference: Dynamic Memory & Smart Pointers",
          "url": "https://en.cppreference.com/w/cpp/memory",
          "type": "documentation",
          "source": "cppreference",
          "category": "Memory Management",
          "language": "en",
          "description": {
            "en": "Ownership primitives (`unique_ptr`, `shared_ptr`) and allocators.",
            "ar": "مرجع المؤشرات الذكية وإدارة الذاكرة."
          }
        },
        {
          "title": "OSTEP: Address Spaces & Memory API",
          "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
          "type": "documentation",
          "source": "OSTEP",
          "category": "Memory",
          "language": "en",
          "description": {
            "en": "Stack vs Heap segments, malloc/free, and address isolation.",
            "ar": "فصول إدارة الذاكرة وتخصيص Heap و Stack."
          }
        },
        {
          "title": "LearnCpp: Dynamic Memory & Pointers",
          "url": "https://www.learncpp.com/cpp-tutorial/introduction-to-fundamental-data-types/",
          "type": "documentation",
          "source": "LearnCpp",
          "category": "Systems",
          "language": "en",
          "description": {
            "en": "Hands-on fundamentals avoiding dangling pointers and leaks.",
            "ar": "مبادئ تجنب أخطاء المؤشرات والتسرب."
          }
        }
      ],
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-mem-theory",
          "type": "theory",
          "title": {
            "en": "Process Segments: Text, Data, Stack & Heap",
            "ar": "أقسام ذاكرة البرنامج قيد التشغيل"
          },
          "isRequired": true,
          "content": {
            "en": "An OS process lays out four classic virtual memory zones:\n1. Text (Code): Read-only machine instructions.\n2. Static/Data: Global & static variables.\n3. Stack: Grows/shrinks strictly LIFO as functions call/return: fast, size-limited.\n4. Heap: Dynamic variable-size objects allocated explicitly (`new`/`malloc`) or managed by Garbage Collectors (.NET, Java, Python, JS).\n\n### Stack vs Heap Anatomy Example\n- **Stack:** Fast LIFO allocation (`int x = 10` = single pointer subtract). Automatically freed on function return, typically ~1-8 MB limit per thread.\n- **Heap:** Flexible dynamic memory supporting arbitrary lifetimes and large buffers (`new int[n]`), requiring RAII (`unique_ptr`), garbage collection, or explicit `free()`.",
            "ar": "تُقسم ذاكرة البرنامج إلى 4 مناطق:\n1. Text: الكود التنفيذي للقراءة فقط.\n2. Data: المتغيرات العامة والثابتة.\n3. Stack: لحجز متغيرات الدوال تلقائياً وفق LIFO (سريع جداً ومحدود الحجم).\n4. Heap: للكائنات الديناميكية الكبيرة أو ذات العمر المرن.\n\n### مقارنة تفصيلية بين Stack و Heap\n- **Stack:** تخصيص فوري بترتيب LIFO يُحرر تلقائياً عند خروج الدالة بحجم محدود نسبياً.\n- **Heap:** مساحة ديناميكية كبيرة للكائنات طويلة العمر والمصفوفات الضخمة تتطلب تحريراً آمناً أو RAII أو جامع القمامة."
          },
          "questions": [
            {
              "id": "q-mem-leak",
              "question": {
                "en": "In C++, why is allocating with `new int[1000]` inside a loop without `delete[]` dangerous?",
                "ar": "في لغة C++، ما خطورة الحجز المتكرر بـ `new int[1000]` داخل حلقة دون استدعاء `delete[]`؟"
              },
              "options": [
                {
                  "id": "stack",
                  "text": {
                    "en": "Crashes the Stack immediately on iteration 1",
                    "ar": "يمتلئ المكدس في أول دورة"
                  }
                },
                {
                  "id": "ok",
                  "text": {
                    "en": "C++ frees raw `new` pointers automatically at loop end",
                    "ar": "تحرر C++ مؤشرات new الخام تلقائياً"
                  }
                },
                {
                  "id": "leak",
                  "text": {
                    "en": "Memory Leak: Heap blocks remain occupied and unreachable until RAM exhausts",
                    "ar": "تسرب ذاكرة (Memory Leak): تبقى الكتل محجوزة في Heap بلا مالك حتى تنفد الذاكرة"
                  }
                }
              ],
              "correctAnswerId": "leak",
              "explanation": {
                "en": "Raw heap allocations outlive the local pointer variable; use RAII containers (`std::vector`, `std::unique_ptr`) or managed GC runtimes.",
                "ar": "تبقى كتل الـ Heap محجوزة حتى تُحرر يدوياً أو باستخدام المؤشرات الذكية / حاويات RAII مثل std::vector."
              }
            }
          ]
        },
        {
          "id": "sec-mem-mechanics",
          "type": "theory",
          "title": {
            "en": "Stack vs Heap Ownership, Leaks & Dangling Pointers",
            "ar": "الفرق بين Stack وHeap وتسرب الذاكرة والمؤشرات المعلقة"
          },
          "isRequired": true,
          "content": {
            "en": "Memory management separates short-lived scoped allocations from long-lived dynamic storage:\n\n1. Stack Memory: Automatic LIFO bump allocation synced cleanly with function enter/return. Super fast, fixed/scoped lifetime.\n2. Heap Memory (`new`, `malloc`, managed objects): Flexible capacity resized dynamically at runtime (`vector`, objects shared across functions). Must be freed via RAII (`std::unique_ptr`), explicit `delete`, or Garbage Collection (C#, JS, Python).\n3. Three Classic Memory Bugs:\n   - Memory Leak: Allocating on heap and losing every pointer before freeing.\n   - Dangling Pointer / Use-After-Free: Accessing memory whose owner already freed or popped off stack.\n   - Buffer Overflow: Writing past allocated array capacity corrupting adjacent bytes.",
            "ar": "تُقسم إدارة الذاكرة بين التخزين التلقائي السريع والتخصيص الديناميكي المرن:\n\n1. ذاكرة المكدس Stack: حجز وتحرير تلقائي فوري متزامن مع دخول الدوال وخروجها.\n2. ذاكرة الكومة Heap: تتسع لأحجام مرنة وتبقى حية بعد انتهاء الدالة؛ تُدار بـ RAII مثل `unique_ptr` أو بجامع القمامة (GC).\n3. أخطاء الذاكرة الثلاثة: تسرب الذاكرة (عدم تحرير Heap)، المؤشر المعلق (استخدام ذاكرة محررة)، وتجاوز السعة (Buffer Overflow)."
          },
          "questions": [
            {
              "id": "q-mem-leak-vs-dangle",
              "question": {
                "en": "Returning the address of a local stack array created inside a helper function produces which defect?",
                "ar": "إرجاع عنوان متغير محلي أُنشئ على الـ Stack داخل دالة بعد انتهائها يسبب أي خطأ؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "A dangling pointer pointing to reclaimed stack memory",
                    "ar": "مؤشر معلّق (Dangling Pointer) يشير لمنطقة ذاكرة تم تحريرها"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Garbage collection speedup",
                    "ar": "تسريع عمل جامع القمامة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Valid immutable caching",
                    "ar": "تخزين مؤقت آمن وصالح"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "The local stack frame disappears upon return, leaving the returned address pointing to invalid/reused memory.",
                "ar": "تُحرر متغيرات المكدس فور خروج الدالة، فيصبح العنوان المرجَع مشيراً لذاكرة منتهية الصلاحية."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-mem-pointers-ownership",
      "displayOrder": 2,
      "title": {
        "en": "Pointers, References, RAII & Smart Ownership",
        "ar": "المؤشرات والمراجع وإدارة الملكية التلقائية RAII"
      },
      "description": {
        "en": "Focused session covering Pointers, References, RAII & Smart Ownership inside Stack vs Heap, Pointers & Debugging.",
        "ar": "جلسة مركزة تغطي المؤشرات والمراجع وإدارة الملكية التلقائية RAII ضمن وحدة المكدس والكومة والمؤشرات وتنقيح الكود."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Identify null-pointer dereferences, dangling pointers, and memory leaks."
        ],
        "ar": [
          "اكتشاف أخطاء المؤشرات المتدلية وتسرب الذاكرة."
        ]
      },
      "assessmentQuestionIds": [
        "PF-PTR-H-001",
        "PF-MEM-M-003",
        "PF-MEM-H-005",
        "PF-MEM-E-006",
        "EXP-MEM-103"
      ],
      "sections": [
        {
          "id": "sec-mem-code",
          "type": "code",
          "title": {
            "en": "Safe RAII vs Raw Allocation",
            "ar": "الإدارة الآمنة للذاكرة (RAII مقابل التخصيص اليدوي)"
          },
          "isRequired": true,
          "content": {
            "en": "### Tracing Ownership & Smart Pointers\n- Contrast raw `new/delete` (prone to early-return leaks) against `std::unique_ptr` deterministic destruction.\n- Run the interactive **Memory & Heap Visualizer** below to witness Stack pointers referencing live vs freed Heap blocks!",
            "ar": "### تتبع الملكية والمؤشرات الذكية\n- قارن الحجز اليدوي المعرض للتسريب مع الأمان التلقائي عبر `unique_ptr` و RAII.\n- استخدم المحاكي المرئي بالأسفل لمراقبة المؤشر المعلق بعد تحرير كتلة Heap."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Modern C++ RAII (`unique_ptr`, `vector`) binds Heap lifetime to a Stack owner so leaks and dangling pointers disappear.",
            "ar": "ربط عمر الكائن المحجوز في الـ Heap بكائن في الـ Stack (مفهوم RAII) يمنع تسرب الذاكرة تلقائياً."
          },
          "expectedOutput": "Zero leaked bytes upon function exit",
          "questions": [
            {
              "id": "q-mem-deref",
              "question": {
                "en": "In C++, if `int* p = &score;` and we execute `*p = 95;`, what changes?",
                "ar": "في لغة C++ إذا كان `int* p = &score;` ثم نفّذنا `*p = 95;`، ماذا يتغير؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "The pointer address itself becomes 95",
                    "ar": "يتغير عنوان المؤشر إلى 95"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Only a temporary register copy",
                    "ar": "نسخة مؤقتة في المسجل فقط"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "The value stored at `score`'s memory address becomes 95 directly",
                    "ar": "تتغير قيمة المتغير الأصلي `score` في الذاكرة مباشرة إلى 95"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Dereferencing `*p` accesses the underlying target variable pointed to by `p`.",
                "ar": "العامل `*p` يصل إلى القيمة المخزنة في العنوان الذي يشير إليه المؤشر."
              }
            }
          ]
        },
        {
          "id": "sec-mem-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Stack vs Heap & Pointers Lab",
            "ar": "محاكي الذاكرة التفاعلي: Stack و Heap والمؤشرات"
          },
          "isRequired": true,
          "interactiveModuleId": "memory-heap-visualizer",
          "content": {
            "en": "### Guided Lab: Stack Frames, Heap Blocks & Dangling Pointers\nAllocate objects dynamically on the Heap, dereference `*ptr` mutations directly, and witness dangling pointers after premature free.\n\n**Experiments to Run:**\n1. Click **Allocate Heap** to store a dynamic block address in a Stack pointer.\n2. Click **Mutate *ptr** to see indirect in-place Heap modification without copying.\n3. Click **Free Heap** and notice the warning when Stack pointers remain dangling.",
            "ar": "### المعمل التفاعلي: مقارنة Stack و Heap والمؤشرات\nاحجز كتلاً ديناميكية في الـ Heap وعدّلها عبر المؤشر `*ptr` واكتشف خطر المؤشر المعلق.\n\n**تجارب مقترحة:**\n1. اضغط حجز Heap لملاحظة العنوان الجديد وتخزينه في Stack.\n2. عدّل القيمة عبر المؤشر لتشاهد التعديل المباشر في نفس العنوان.\n3. حرّر الكتلة ولاحظ تحذير Dangling Pointer."
          }
        }
      ]
    },
    {
      "id": "sess-mem-leaks-sanitizers",
      "displayOrder": 3,
      "title": {
        "en": "Memory Leaks, Dangling Pointers & Sanitizers",
        "ar": "تسرب الذاكرة والمؤشرات المعلقة وأدوات الفحص"
      },
      "description": {
        "en": "Focused session covering Memory Leaks, Dangling Pointers & Sanitizers inside Stack vs Heap, Pointers & Debugging.",
        "ar": "جلسة مركزة تغطي تسرب الذاكرة والمؤشرات المعلقة وأدوات الفحص ضمن وحدة المكدس والكومة والمؤشرات وتنقيح الكود."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Apply structured print/breakpoint code tracing before rewriting."
        ],
        "ar": [
          "اتباع أسلوب تتبع الكود المنهجي لكشف الأخطاء البرمجية."
        ]
      },
      "assessmentQuestionIds": [
        "PF-MEM-M-004",
        "EXP-MEM-102",
        "EXP-MEM-104",
        "EXP-MEM-105"
      ],
      "sections": [
        {
          "id": "sec-mem-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Debugging Workflow: Null Guards, RAII & Valgrind/ASan",
            "ar": "أدوات وتصحيح الأخطاء: فحص Null واستخدام RAII"
          },
          "isRequired": true,
          "content": {
            "en": "Always check pointers against `nullptr`/`null` before dereferencing, prefer modern RAII (`std::vector`, `std::unique_ptr`) over raw `new/delete`, and reproduce crashes systematically using debugger breakpoints + AddressSanitizer (`-fsanitize=address`).\n\n### Top 3 Memory Hazards\n1. **Memory Leak:** Losing pointer references without freeing Heap allocation.\n2. **Dangling Pointer / Use-After-Free:** Dereferencing freed Heap blocks or popped Stack locals.\n3. **Double Free:** Deleting the same allocation twice (always set freed raw pointers or rely on RAII).",
            "ar": "افحص المؤشرات قبل الاستخدام وتفضّل هياكل RAII الآمنة مثل `vector` و`unique_ptr` على الحجز اليدوي المباشر، واستعن بـ Breakpoints وأدوات كشف الذاكرة.\n\n### أخطر 3 مشكلات في الذاكرة\n1. **التسرب (Leak):** ضياع المؤشر قبل تحرير الكتلة.\n2. **المؤشر المعلق:** استخدام عنوان لمتغير محلي محذوف أو كتلة Heap محررة.\n3. **التحرير المزدوج:** استدعاء `free`/`delete` مرتين لنفس العنوان."
          },
          "questions": [
            {
              "id": "q-mem-raii",
              "question": {
                "en": "Why is `std::unique_ptr` or `std::vector` safer than manual `new` / `delete` in C++?",
                "ar": "لماذا يُعد استخدام `std::vector` أو `std::unique_ptr` أكثر أماناً من `new` و`delete` اليدوية؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "They allocate everything inside CPU L1 only",
                    "ar": "لأنها تحجز داخل المعالج فقط"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "They prevent integer addition",
                    "ar": "لأنها تمنع الجمع الرقمي"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Destructors release owned heap memory automatically when the object leaves scope, even if errors occur",
                    "ar": "لأن المدمّرات تحرر الذاكرة تلقائياً عند الخروج من النطاق حتى عند حدوث استثناءات"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "RAII binds heap resource cleanup to deterministic stack object lifetimes, preventing leaks cleanly.",
                "ar": "نمط RAII يربط تحرير الذاكرة بنطاق المتغير في المكدس فتختفي تسربات الذاكرة."
              }
            }
          ]
        },
        {
          "id": "sec-mem-summary",
          "type": "summary",
          "title": {
            "en": "Memory & Debugging Summary",
            "ar": "ملخص إدارة الذاكرة وتصحيح الأخطاء"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Stack: fast, scoped, automatic cleanup.\n- Heap: dynamic lifetime, requires ownership discipline (RAII / GC).\n- Reproduce bugs methodically with watch expressions, call stack traces, and null checks.\n\n### Hands-On Lab Task\nIn the interactive Memory Visualizer, allocate two Heap blocks, mutate one through `*ptr`, then free it and verify the Stack reference warns **Dangling!**.",
            "ar": "الخلاصة:\n- Stack تلقائي وسريع ومرتبط بنطاق الدالة، وHeap مرن وطويل الأمد ويجب تتبع تحريره.\n\n### تمرين المعمل التفاعلي\nفي محاكي الذاكرة، احجز كتلتين في Heap وعدّل إحداهما عبر المؤشر ثم حرّرها لتلاحظ تحذير الدليل المعلق."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "PF-MEM-H-001",
    "AL-SPACE-M-001",
    "OS-MEM-H-001",
    "PF-FUNC-M-002",
    "PF-MEM-E-002",
    "EXP-MEM-101"
  ]
})
    ]
  }),
  "concept-arrays": defineConcept({
    id: "concept-arrays",
    title: {"en":"Arrays & String Collections","ar":"المصفوفات والسلاسل النصية"},
    description: {"en":"Sequential contiguous memory collections, strings, 2D grids, and range optimizations.","ar":"هياكل البيانات المتجاورة في الذاكرة والمصفوفات الثنائية وأنماط الحل السريعة."},
    units: [
defineUnit({
  "id": "unit-arrays-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Arrays, Strings & 2D Matrices (Shared)",
    "ar": "أساسيات المصفوفات والنصوص (وحدة مشتركة)"
  },
  "description": {
    "en": "Contiguous O(1) indexing, insertion/deletion shifts, row-major 2D matrices, and string basics.",
    "ar": "الوصول العشوائي O(1)، كلفة الإزاحة، المصفوفات الثنائية، وتمثيل النصوص."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 45,
  "tags": [
    "arrays",
    "data-structures",
    "core"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-functions-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Explain why `arr[i]` achieves O(1) random access via contiguous base + offset math.",
      "Contrast O(1) read/append against O(N) middle insertion/deletion shifts.",
      "Traverse 2D matrices efficiently matching row-major cache layout."
    ],
    "ar": [
      "تفسير سبب سرعة الوصول المباشر للعنصر arr[i] بزمن O(1).",
      "المقارنة بين الإضافة في النهاية O(1) والإزاحة في الوسط O(N).",
      "التعامل السليم مع المصفوفات الثنائية (Matrices) واستغلال الكاش."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "array-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CSES: Sum of Two Values (Array Practice)",
      "url": "https://cses.fi/problemset/task/1640/",
      "type": "practice_problem",
      "source": "CSES"
    },
    {
      "title": "roadmap.sh: Arrays & Data Structures",
      "url": "https://roadmap.sh/datastructures-and-algorithms",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "DSA Roadmap",
      "language": "en",
      "description": {
        "en": "Core data structures progression starting with contiguous arrays.",
        "ar": "خارطة هياكل البيانات بدءاً من المصفوفات."
      }
    },
    {
      "title": "cppreference: std::vector Documentation",
      "url": "https://en.cppreference.com/w/cpp/container/vector",
      "type": "documentation",
      "source": "cppreference",
      "category": "Container Reference",
      "language": "en",
      "description": {
        "en": "Dynamic contiguous array guarantees and iterator rules.",
        "ar": "مرجع المصفوفة الديناميكية vector."
      }
    },
    {
      "title": "Python Docs: Lists & Sequence Data Structures",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "type": "documentation",
      "source": "Python Docs",
      "category": "Data Structures",
      "language": "en",
      "description": {
        "en": "List slicing, contiguous semantics, and mutation costs.",
        "ar": "توثيق القوائم والمصفوفات وتكلفة العمليات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-arr-contiguous-indexing",
      "displayOrder": 1,
      "title": {
        "en": "Contiguous Addressing, O(1) Access & Dynamic Growth",
        "ar": "العنونة المتجاورة والوصول الثابت والمصفوفات الديناميكية"
      },
      "description": {
        "en": "Focused session covering Contiguous Addressing, O(1) Access & Dynamic Growth inside Arrays, Strings & 2D Matrices (Shared).",
        "ar": "جلسة مركزة تغطي العنونة المتجاورة والوصول الثابت والمصفوفات الديناميكية ضمن وحدة أساسيات المصفوفات والنصوص (وحدة مشتركة)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Explain why `arr[i]` achieves O(1) random access via contiguous base + offset math."
        ],
        "ar": [
          "تفسير سبب سرعة الوصول المباشر للعنصر arr[i] بزمن O(1)."
        ]
      },
      "externalReferences": [
        {
          "title": "CSES: Sum of Two Values (Array Practice)",
          "url": "https://cses.fi/problemset/task/1640/",
          "type": "practice_problem",
          "source": "CSES"
        },
        {
          "title": "roadmap.sh: Arrays & Data Structures",
          "url": "https://roadmap.sh/datastructures-and-algorithms",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "DSA Roadmap",
          "language": "en",
          "description": {
            "en": "Core data structures progression starting with contiguous arrays.",
            "ar": "خارطة هياكل البيانات بدءاً من المصفوفات."
          }
        },
        {
          "title": "cppreference: std::vector Documentation",
          "url": "https://en.cppreference.com/w/cpp/container/vector",
          "type": "documentation",
          "source": "cppreference",
          "category": "Container Reference",
          "language": "en",
          "description": {
            "en": "Dynamic contiguous array guarantees and iterator rules.",
            "ar": "مرجع المصفوفة الديناميكية vector."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DS-ARR-E-001",
        "DS-ARRTRAV-E-001",
        "DS-ARRINS-E-001",
        "DS-ARR-E-002",
        "DS-ARR-M-003",
        "DS-ARRDEL-E-001",
        "DS-ARR-H-006",
        "EXP-ARR-101",
        "EXP-ARR-102",
        "EXP-ARR-103"
      ],
      "sections": [
        {
          "id": "sec-arr-theory",
          "type": "theory",
          "title": {
            "en": "Contiguous Memory, Dynamic Resizing & Strings",
            "ar": "الذاكرة المتجاورة والمصفوفات الديناميكية والنصوص"
          },
          "isRequired": true,
          "content": {
            "en": "An array reserves N consecutive memory slots of identical byte width `W`. Computing `base + i * W` jumps straight to element `i` in O(1)!\n\nHowever, inserting or deleting at index 0 shifts all remaining elements -> O(N). Dynamic arrays (`std::vector`, `List<T>`, JS arrays) double capacity upon filling so appending stays O(1) amortized.\n\nA String acts like an array of characters supporting indexing, slicing, and length checks.\n\n### Contiguous Layout & Amortized Vector Resizing\n- Every array slot lies contiguously at `base_address + index * element_bytes`, making `arr[999]` identical speed to `arr[0]` (`O(1)`).\n- Dynamic arrays (`vector` / `ArrayList`) double capacity when full: copying `1 + 2 + 4 + ... + n = 2n - 1` keeps `append` strictly `O(1)` amortized while front insert remains `O(n)`.",
            "ar": "تحجز المصفوفة مساحة متصلة واحدة في RAM، مما يتيح الوصول لأي فهرس i فورياً في O(1) عبر حساب العنوان المباشر.\n\nلكن الإدراج أو الحذف في البداية يتطلب إزاحة كل العناصر O(N). وتضاعف المصفوفات الديناميكية (مثل vector و List) سعتها عند الامتلاء ليظل الإلحاق بالنهاية O(1) مستهلكاً.\n\n### التخزين المتجاور ومضاعفة السعة\n- تقع جميع العناصر متلاصقة عند `base + index * bytes`، لذا قراءة العنصر رقم 1000 بنفس سرعة قراءة العنصر 0 (`O(1)`).\n- عند امتلاء المصفوفة الديناميكية تُضاعَف سعتها فيظل الإلحاق بالنهاية `O(1)` متوسطاً، بينما الإدراج بالبداية يظل `O(n)`."
          },
          "questions": [
            {
              "id": "q-arr-o1-access",
              "question": {
                "en": "Why is `arr[99999]` just as fast as `arr[0]` on a 100,000-element array?",
                "ar": "لماذا يستغرق الوصول إلى `arr[99999]` نفس الوقت الضئيل لوصول `arr[0]`؟"
              },
              "options": [
                {
                  "id": "opt-2",
                  "text": {
                    "en": "Arrays use binary search on every index read",
                    "ar": "تبحث المصفوفة بحثاً ثنائياً عند القراءة"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "The OS moves the last element to index 0",
                    "ar": "نظام التشغيل ينقل العناصر"
                  }
                },
                {
                  "id": "opt-1",
                  "text": {
                    "en": "Memory is contiguous, enabling direct O(1) arithmetic: base_addr + index * element_size",
                    "ar": "الذاكرة متجاورة مما يسمح بحساب العنوان مباشرة في O(1) دون مرور بالعناصر السابقة"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Random access requires zero iteration because all items occupy uniform consecutive byte offsets.",
                "ar": "لا توجد حلقات عند الفهرسة العشوائية بفضل التلاصق الفيزيائي في RAM."
              }
            }
          ]
        },
        {
          "id": "sec-arr-mechanics",
          "type": "theory",
          "title": {
            "en": "Contiguous Memory Arithmetic, Dynamic Resizing & Strings",
            "ar": "الحساب المتجاور في الذاكرة والمصفوفات الديناميكية والسلاسل النصية"
          },
          "isRequired": true,
          "content": {
            "en": "An array stores identical-width items back-to-back in memory. Knowing `baseAddress + i * elementSize` gives direct O(1) index access.\n\n1. Fixed vs Dynamic Arrays (`vector`, JS `Array`, Python `list`): Dynamic arrays maintain `size` and `capacity`. When `push_back` hits capacity, it allocates a `2x` buffer, copies items once, and frees the old array, yielding **O(1) amortized** appends.\n2. Mid-array Insert/Delete Cost: Shifting subsequent elements right or left requires moving up to N items -> O(N).\n3. Strings & 2D Matrices: Strings behave as character arrays (immutable in Java/Python/C# vs mutable in C++); 2D matrices `mat[r][c]` store row-major bytes contiguously, so row-by-row iteration maximizes CPU cache speed!",
            "ar": "تخزّن المصفوفة عناصر متماثلة الحجم بشكل متجاور تماماً في الذاكرة، لذا يحسب العنوان `base + i * size` مباشرة في وقت `O(1)`.\n\n1. المصفوفات الديناميكية (`vector` / `list`): عندما تمتلئ السعة تضاعف حجمها وتنسخ العناصر، فتظل الإضافة في النهاية بمتوسط تعقيد `O(1)` amortized.\n2. الإدراج والحذف في الوسط يكلف `O(N)` بسبب إزاحة بقية العناصر.\n3. المصفوفات ثنائية البُعد `mat[r][c]`: تتجاور عناصر الصف الواحد في الذاكرة، لذا فالمرور صفاً تلو صف أسرع بسبب Cache."
          },
          "questions": [
            {
              "id": "q-arr-amortized",
              "question": {
                "en": "Why is appending to the end of a dynamic array (`std::vector::push_back`) O(1) amortized instead of O(N) per call?",
                "ar": "لماذا يُحسب متوسط تكلفة `push_back` في المصفوفة الديناميكية كـ `O(1)` amortized بدلاً من `O(N)`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Dynamic arrays store pointers like linked lists",
                    "ar": "لأنها تستخدم عقداً متفرقة مثل Linked List"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Because doubling capacity makes expensive N-element copies happen exponentially rarely",
                    "ar": "لأن مضاعفة السعة كل مرة تجعل النسخ المكلف يحدث بندرة أُسية موزعة على آلاف الإضافات"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Dynamic arrays never reallocate memory",
                    "ar": "لأن المصفوفة لا تغيّر مساحتها أبداً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Doubling capacity means total copies across N insertions stay bounded by ~2N, averaging O(1) work per push.",
                "ar": "مضاعفة السعة تجعل مجموع عمليات النسخ عبر N إضافة حوالي 2N فقط، أي O(1) وسطياً لكل عنصر."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-arr-strings-immutability",
      "displayOrder": 2,
      "title": {
        "en": "Strings, Encoding & Immutability Performance",
        "ar": "السلاسل النصية والترميز وتكلفة عدم التعديل"
      },
      "description": {
        "en": "Focused session covering Strings, Encoding & Immutability Performance inside Arrays, Strings & 2D Matrices (Shared).",
        "ar": "جلسة مركزة تغطي السلاسل النصية والترميز وتكلفة عدم التعديل ضمن وحدة أساسيات المصفوفات والنصوص (وحدة مشتركة)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Contrast O(1) read/append against O(N) middle insertion/deletion shifts."
        ],
        "ar": [
          "المقارنة بين الإضافة في النهاية O(1) والإزاحة في الوسط O(N)."
        ]
      },
      "assessmentQuestionIds": [
        "DS-ARR-E-004",
        "EXP-ARR-104"
      ],
      "sections": [
        {
          "id": "sec-arr-code",
          "type": "code",
          "title": {
            "en": "1D & 2D Row-Major Traversal",
            "ar": "عبور المصفوفة الأحادية والمصفوفة الثنائية"
          },
          "isRequired": true,
          "content": {
            "en": "### Exploring 1D & Row-Major 2D Arrays\n- Notice row-major outer `row` -> inner `col` reads stay cache-warm (`matrix[r][c]` occupies consecutive bytes).\n- Use **Live JS Sandbox** to experiment with `slice`, `push`, `unshift` cost comparison, and string builder `.join()`.",
            "ar": "### تتبع المصفوفات 1D و 2D\n- القراءة صفاً تلو صف `matrix[r][c]` تتوافق مع التخزين المتجاور وتستفيد من الـ Cache.\n- جرّب فرق السرعة بين الإضافة للنهاية والبداية وتجميع النصوص في **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Iterating row-by-row matches how C++/C#/Python store 2D arrays linearly in memory, maximizing cache line hits.",
            "ar": "عبور الصفوف في الحلقة الخارجية والأعمدة في الداخلية يقرأ الذاكرة بتسلسل مستمر يستفيد من الكاش."
          },
          "expectedOutput": "total = 21",
          "questions": [
            {
              "id": "q-arr-bounds",
              "question": {
                "en": "For `int arr[5]`, what happens if your loop uses `i <= 5` instead of `i < 5`?",
                "ar": "لمصفوفة طولها 5 (`int arr[5]`)، ماذا يحدث إذا كتبت شرط الحلقة `i <= 5`؟"
              },
              "options": [
                {
                  "id": "opt-1",
                  "text": {
                    "en": "Out-of-bounds access at index 5 (undefined behavior / IndexOutOfRange)",
                    "ar": "تجاوز حدود المصفوفة عند الفهرس 5 (سلوك غير معرف أو استثناء Out of Range)"
                  }
                },
                {
                  "id": "opt-2",
                  "text": {
                    "en": "Returns 0 safely across all languages",
                    "ar": "يعود بـ 0 بأمان"
                  }
                },
                {
                  "id": "opt-3",
                  "text": {
                    "en": "Doubles array size automatically",
                    "ar": "يتضاعف حجمها"
                  }
                }
              ],
              "correctAnswerId": "opt-1",
              "explanation": {
                "en": "Valid 0-based indices for length N span `0 .. N - 1` (`0..4` here); index `5` touches memory outside the array.",
                "ar": "الفهارس الصالحة تبدأ من 0 وتنتهي عند N - 1؛ أي عند 4 فقط."
              }
            }
          ]
        },
        {
          "id": "sec-arr-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Array Contiguous Memory & Shift Lab",
            "ar": "محاكي المصفوفات المتجاورة وعنونة الذاكرة"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Contiguous Array Memory & O(n) Shifting\nLoad your own comma-separated numbers to test O(1) indexed address lookups vs O(n) middle insertions and deletions.\n\n**Experiments to Run:**\n1. Access any index `i` and confirm instant `base + i * 4` O(1) byte arithmetic.\n2. Insert a value at index `0` and watch all trailing elements shift right (`O(n)`).\n3. Run Linear Search on a missing target to observe full array traversal cost.",
            "ar": "### المعمل التفاعلي: المصفوفات المتجاورة والإزاحة O(n)\nأدخل أرقامك لاختبار الوصول الفوري O(1) مقابل كلفة الإدراج والحذف O(n).\n\n**تجارب مقترحة:**\n1. اطلب فهرساً عشوائياً لمشاهدة حساب العنوان `base + i * 4` فوراً.\n2. أدرج عنصراً في الفهرس `0` لتلاحظ إزاحة العناصر اللاحقة.\n3. ابحث عن قيمة غير موجودة لملاحظة كلفة المسح الكامل."
          },
          "interactiveModuleId": "array-visualizer"
        }
      ]
    },
    {
      "id": "sess-arr-matrices-traversal",
      "displayOrder": 3,
      "title": {
        "en": "2D Matrices, Row-Major Locality & Traversals",
        "ar": "المصفوفات ثنائية الأبعاد ومحلية الصفوف والعبور"
      },
      "description": {
        "en": "Focused session covering 2D Matrices, Row-Major Locality & Traversals inside Arrays, Strings & 2D Matrices (Shared).",
        "ar": "جلسة مركزة تغطي المصفوفات ثنائية الأبعاد ومحلية الصفوف والعبور ضمن وحدة أساسيات المصفوفات والنصوص (وحدة مشتركة)."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Traverse 2D matrices efficiently matching row-major cache layout."
        ],
        "ar": [
          "التعامل السليم مع المصفوفات الثنائية (Matrices) واستغلال الكاش."
        ]
      },
      "assessmentQuestionIds": [
        "DS-MAT-M-001",
        "DS-ARR-M-005",
        "DS-ADJM-E-001",
        "EXP-ARR-105"
      ],
      "sections": [
        {
          "id": "sec-arr-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Cache Thrashing & Immutable String Concatenation in Loops",
            "ar": "أخطاء شائعة: عكس ترتيب الصف/العمود وجمع النصوص غير القابلة للتعديل في الحلقات"
          },
          "isRequired": true,
          "content": {
            "en": "Two silent performance killers:\n- In Python/Java/C#, writing `res += ch` inside an N-step loop reallocates strings repeatedly -> O(N^2)! Use `StringBuilder` or `\"\".join(parts)` for O(N).\n- Iterating a 2D array column-first breaks spatial cache locality on large matrices; scan outer-row, inner-column (`mat[row][col]`).\n\n### Common Array Traps\n- Concatenating immutable strings (`s += ch`) inside an O(n) loop builds `O(n^2)` temporary copies.\n- Modifying an array's length while iterating indices forward without adjusting index skips adjacent elements.",
            "ar": "خطآن يبطئان البرامج بصمت:\n- تجميع نص غير قابل للتعديل بـ `res += ch` داخل حلقة ينشئ نسخاً متكررة بكلفة `O(N^2)`؛ البديل الصحيح هو `StringBuilder` أو `join`.\n- المرور عمودياً في مصفوفة ضخمة يضيع ميزة الـ Cache مقارنة بالمرور أفقياً صفاً بصف.\n\n### أخطاء شائعة مع المصفوفات والنصوص\n- دمج النصوص غير القابلة للتعديل بعلامة `+=` داخل حلقة قد يصل إلى تعقيد `O(n^2)`.\n- الحذف من مصفوفة أثناء التكرار عليها يزيح الفهارس ويسبب قفز عناصر دون فحصها."
          },
          "questions": [
            {
              "id": "q-arr-stringbuilder",
              "question": {
                "en": "In Java, C#, or Python, what is the worst-case time complexity of concatenating `n` single characters onto an immutable string inside a `for` loop (`s += 'a'`)?",
                "ar": "في لغات Java أو C# أو Python، ما التعقيد الزمني لدمج `n` حرفاً واحداً تلو الآخر على نص غير قابل للتعديل داخل حلقة (`s += 'a'`)؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "O(log N)",
                    "ar": "O(log N)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "O(N^2) because each concatenation copies the growing prefix",
                    "ar": "O(N^2) لأن كل دمج يعيد نسخ الجزء المتراكم في نص جديد"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "O(1)",
                    "ar": "O(1)"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Copying lengths 1 + 2 + ... + N performs N*(N+1)/2 operations unless using a mutable buffer.",
                "ar": "إعادة نسخ النص المتزايد في كل دورة يعطي مجموعاً حسابياً تكلفته O(N^2)."
              }
            }
          ]
        },
        {
          "id": "sec-arr-summary",
          "type": "summary",
          "title": {
            "en": "Arrays & Matrices Summary",
            "ar": "ملخص المصفوفات والسلاسل النصية"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- O(1) random indexing via contiguous offsets.\n- O(N) arbitrary middle insertion/deletion.\n- Dynamic arrays provide O(1) amortized end append and top-tier cache performance.\n\n### Interactive Lab Assignment\nUse the **Array Memory & Shift Visualizer** below to load `[10, 25, 40, 55, 70]`, verify O(1) lookup at `idx=3`, and count exact element shifts when inserting at `idx=0`.",
            "ar": "الخلاصة:\n- قراءة فورية O(1) بفضل التجاور، إدراج وسطي O(N)، وإضافة نهاية O(1) متوسطاً.\n\n### مهمة المختبر التفاعلي\nفي محاكي المصفوفات بالأسفل، حمّل `[10, 25, 40, 55, 70]` وراقب الوصول الفوري وعدد الإزاحات عند الإدراج في الفهرس 0."
          }
        }
      ]
    }
  ]
}),
defineUnit({
  "id": "unit-array-cp-patterns",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Array Problem Patterns: Prefix Sums & Diff Arrays",
    "ar": "أنماط المصفوفات: مجاميع السوابق ومصفوفات الفروق"
  },
  "description": {
    "en": "O(1) range sum queries via Prefix Sums, O(1) offline range updates with Difference Arrays, and Coordinate Compression.",
    "ar": "استعلامات المدى O(1) بـ Prefix Sums، تحديثات النطاق بـ Difference Arrays، وضغط الإحداثيات."
  },
  "difficulty": "advanced",
  "estimatedMinutes": 55,
  "tags": [
    "arrays",
    "cp",
    "prefix-sums",
    "difference-arrays"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-complexity-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Answer Q arbitrary subarray sum queries in O(1) after O(N) preprocessing.",
      "Apply Q range-add updates in O(Q + N) using a Difference Array.",
      "Compress sparse huge values (up to 10⁹) into ranks [1..N]."
    ],
    "ar": [
      "الإجابة على استعلامات جمع النطاق في O(1) بعد تحضير خطي O(N).",
      "تنفيذ تحديثات الجمع على النطاقات بزمن O(Q + N) عبر مصفوفة الفروق.",
      "ضغط القيم الضخمة (حتى 10⁹) إلى رتب صغيرة متتالية."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "array-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Prefix Sums & Subarrays",
      "url": "https://cp-algorithms.com/",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Competitive Programming",
      "language": "en",
      "description": {
        "en": "Authoritative algorithmic tricks including prefix/difference arrays.",
        "ar": "مرجع خوارزميات المسابقات البرمجية."
      }
    },
    {
      "title": "USACO Guide: Prefix Sums & Range Queries",
      "url": "https://usaco.guide/silver/prefix-sums",
      "type": "article",
      "source": "USACO Guide",
      "category": "CP Patterns",
      "language": "en",
      "description": {
        "en": "1D and 2D prefix sum templates and worked contest problems.",
        "ar": "دليل USACO للمجاميع التراكمية والتمارين."
      }
    },
    {
      "title": "CSES Problem Set: Range & Subarray Benchmarks",
      "url": "https://cses.fi/problemset/",
      "type": "cp_platform",
      "source": "CSES",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Curated classic benchmark problems for prefix and difference arrays.",
        "ar": "مجموعة مسائل CSES القياسية للتدريب."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-acp-prefix-sums",
      "displayOrder": 1,
      "title": {
        "en": "1D & 2D Prefix Sums and Modulo Subarrays",
        "ar": "مجاميع السوابق أحادية وثنائية البعد"
      },
      "description": {
        "en": "Focused session covering 1D & 2D Prefix Sums and Modulo Subarrays inside Array Problem Patterns: Prefix Sums & Diff Arrays.",
        "ar": "جلسة مركزة تغطي مجاميع السوابق أحادية وثنائية البعد ضمن وحدة أنماط المصفوفات: مجاميع السوابق ومصفوفات الفروق."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Answer Q arbitrary subarray sum queries in O(1) after O(N) preprocessing."
        ],
        "ar": [
          "الإجابة على استعلامات جمع النطاق في O(1) بعد تحضير خطي O(N)."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Prefix Sums & Subarrays",
          "url": "https://cp-algorithms.com/",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Competitive Programming",
          "language": "en",
          "description": {
            "en": "Authoritative algorithmic tricks including prefix/difference arrays.",
            "ar": "مرجع خوارزميات المسابقات البرمجية."
          }
        },
        {
          "title": "USACO Guide: Prefix Sums & Range Queries",
          "url": "https://usaco.guide/silver/prefix-sums",
          "type": "article",
          "source": "USACO Guide",
          "category": "CP Patterns",
          "language": "en",
          "description": {
            "en": "1D and 2D prefix sum templates and worked contest problems.",
            "ar": "دليل USACO للمجاميع التراكمية والتمارين."
          }
        },
        {
          "title": "CSES Problem Set: Range & Subarray Benchmarks",
          "url": "https://cses.fi/problemset/",
          "type": "cp_platform",
          "source": "CSES",
          "category": "Practice",
          "language": "en",
          "description": {
            "en": "Curated classic benchmark problems for prefix and difference arrays.",
            "ar": "مجموعة مسائل CSES القياسية للتدريب."
          }
        }
      ],
      "assessmentQuestionIds": [
        "CP-PREF-E-001",
        "CP-ARR-E-002",
        "CP-ARR-M-004",
        "CP-ARR-H-005",
        "EXP-CPARR-101",
        "EXP-CPARR-103",
        "EXP-CPARR-104",
        "EXP-CPARR-105"
      ],
      "sections": [
        {
          "id": "sec-arr-pref-theory",
          "type": "theory",
          "title": {
            "en": "Prefix Sums & Difference Arrays",
            "ar": "مجاميع السوابق ومصفوفات الفروق"
          },
          "isRequired": true,
          "content": {
            "en": "1. Prefix Sums: Precompute `pref[i] = pref[i-1] + a[i]`. Any range sum `[L..R]` then takes O(1): `pref[R] - pref[L-1]` instead of looping O(N) per query.\n2. Difference Arrays: When applying `+val` across `[L..R]` repeatedly before final readout, only modify `diff[L] += val` and `diff[R+1] -= val`, then take one prefix pass!\n\n### Prefix Sum & Difference Array Formulas\n- Given `a = [3, 1, 4, 1, 5]`, 1-based prefix sums `P = [0, 3, 4, 8, 9, 14]` answer ANY range `[l..r]` sum via `P[r + 1] - P[l]` in **O(1)**.\n- Batching 100,000 range additions `[l..r] += v` uses `diff[l] += v; diff[r + 1] -= v` in **O(1)** each before one final prefix sweep (`O(n + q)` total!).",
            "ar": "1. مجاميع السوابق (Prefix Sums): حساب المجموع التراكمي مسبقاً يسمح بحساب مجموع أي فترة `[L..R]` بعملية طرح واحدة في O(1): `pref[R] - pref[L-1]`.\n2. مصفوفات الفروق: لإضافة قيمة لكل عناصر نطاق `[L..R]` نُعدل البداية والنهاية+1 فقط ثم نجمع تراكمياً في النهاية.\n\n### معادلات المجاميع التراكمية ومصفوفة الفروقات\n- لمصفوفة `[3, 1, 4, 1, 5]` تعطينا `P = [0, 3, 4, 8, 9, 14]` مجموع أي نطاق `[l..r]` فوراً عبر `P[r + 1] - P[l]` بزمن **O(1)**.\n- لتنفيذ مئات آلاف الإضافات على نطاقات `[l..r] += v` نحدث نقطتين فقط `diff[l] += v; diff[r + 1] -= v` ثم نمر مرة واحدة بالنهاية."
          },
          "questions": [
            {
              "id": "q-pref-1based",
              "question": {
                "en": "For array a = [0, 3, 5, 2, 8] (1-indexed), what are `pref[4]` and `sum(2..4)`?",
                "ar": "للمصفوفة [3, 5, 2, 8] (بفهرسة تبدأ من 1)، كم تساوي `pref[4]` وكم مجموع النطاق `sum(2..4)`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "pref[4] = 18; sum(2..4) = pref[4] - pref[1] = 18 - 3 = 15",
                    "ar": "pref[4] = 18 والمجموع sum(2..4) = 18 - 3 = 15"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "pref[4] = 15; sum(2..4) = 10",
                    "ar": "pref[4] = 15 والمجموع 10"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "pref[4] = 10; sum(2..4) = 7",
                    "ar": "pref[4] = 10 والمجموع 7"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Cumulative sums: pref = [0, 3, 8, 10, 18]. Thus sum(2..4) = 5+2+8 = 18 - 3 = 15.",
                "ar": "المجموع التراكمي هو [0, 3, 8, 10, 18]، وطرح pref[1]=3 من 18 يعطي 5+2+8 = 15."
              }
            }
          ]
        },
        {
          "id": "sec-arr-pref-mechanics",
          "type": "theory",
          "title": {
            "en": "2D Prefix Sums & Difference Arrays Explained",
            "ar": "المجاميع التراكمية ثنائية البُعد ومصفوفات الفروق Difference Arrays"
          },
          "isRequired": true,
          "content": {
            "en": "Prefix sums extend cleanly beyond 1D ranges:\n\n1. Static 1D Range Sum: `sum[L..R] = P[R+1] - P[L]` in O(1) after an O(N) build.\n2. Difference Array (Batch Range Updates): To add `+val` to every element in `[L..R]`, perform ONLY `D[L] += val` and `D[R+1] -= val` (O(1)!), then run one final prefix sum sweep to recover all updated values!\n3. 2D Prefix Sums: `S[r][c] = grid + up + left - topLeft`, answering arbitrary rectangle sums in O(1) via Inclusion-Exclusion.",
            "ar": "تمتد فكرة Prefix Sums لحل مسائل معقدة بكفاءة هائلة:\n\n1. مصفوفة الفروق Difference Array: لإضافة `val` لكل العناصر بين `L` و`R` ننفذ خطوتين فقط في `O(1)` هما `D[L] += val` و`D[R+1] -= val` ثم نأخذ مجموعاً تراكمياً في النهاية!\n2. المجاميع التراكمية ثنائية البُعد 2D: تحسب مجموع أي مستطيل داخل مصفوفة في `O(1)` عبر مبدأ الشمول والاستبعاد."
          },
          "questions": [
            {
              "id": "q-arr-diff-update",
              "question": {
                "en": "Using a Difference Array `D`, how many array edits are needed to add `+10` across range `[L, R]` of length 100,000?",
                "ar": "باستخدام مصفوفة الفروق Difference Array، كم عملية تعديل تكفي لإضافة `+10` لنطاق طوله 100,000 عنصر `[L, R]`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "N log N operations",
                    "ar": "N log N عملية"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "100,000 loop steps per query",
                    "ar": "100,000 خطوة لكل استعلام"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Exactly 2 edits (`D[L] += 10` and `D[R + 1] -= 10`)",
                    "ar": "تعديلان فقط (`D[L] += 10` و`D[R+1] -= 10`)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Two endpoint markers encode an entire interval delta in O(1); one final prefix scan applies all queries together.",
                "ar": "يكفي تعديل الحدين فقط في O(1) ثم تجميع الفروق مرة واحدة في النهاية."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-acp-diff-arrays",
      "displayOrder": 2,
      "title": {
        "en": "Difference Arrays & Offline Range Updates",
        "ar": "مصفوفات الفروقات وتحديثات النطاق السريعة"
      },
      "description": {
        "en": "Focused session covering Difference Arrays & Offline Range Updates inside Array Problem Patterns: Prefix Sums & Diff Arrays.",
        "ar": "جلسة مركزة تغطي مصفوفات الفروقات وتحديثات النطاق السريعة ضمن وحدة أنماط المصفوفات: مجاميع السوابق ومصفوفات الفروق."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Apply Q range-add updates in O(Q + N) using a Difference Array."
        ],
        "ar": [
          "تنفيذ تحديثات الجمع على النطاقات بزمن O(Q + N) عبر مصفوفة الفروق."
        ]
      },
      "assessmentQuestionIds": [
        "CP-DIFF-M-001",
        "CP-ARR-M-003",
        "CP-ARR-M-006",
        "EXP-CPARR-102"
      ],
      "sections": [
        {
          "id": "sec-arr-pref-code",
          "type": "code",
          "title": {
            "en": "O(1) Range Queries & Difference Array Template",
            "ar": "قالب استعلامات النطاق والتحديثات في O(1)"
          },
          "isRequired": true,
          "content": {
            "en": "### Tracing Precomputation Templates\n- Always guard `diff` buffer size with `n + 2` slots so `r + 1` never writes past array end when `r == n - 1`.\n- Test implementing a 1-based prefix table inside **Live JS Sandbox**.",
            "ar": "### تتبع قوالب الحساب المسبق\n- احجز لمصفوفة الفروقات حجماً إضافياً `n + 2` حتى لا يتجاوز `r + 1` الحدود عند آخر فهرس.\n- طبّق مصفوفة prefix sums في **Live JS Sandbox** وتحقق من استعلامات النطاق."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Turning O(Q·N) naive nested loops into O(Q + N) passes 10⁵-constraint contest problems effortlessly.",
            "ar": "تحويل الحل الساذج O(Q·N) إلى O(Q + N) يحل مسائل قيودها 10⁵ بأجزاء من الثانية."
          },
          "expectedOutput": "Handles 200,000 queries & range updates in < 15ms",
          "questions": [
            {
              "id": "q-arr-pref-offset",
              "question": {
                "en": "Why do competitive programmers usually size the prefix sum array `pref` to `n + 1` with `pref[0] = 0`?",
                "ar": "لماذا يُفضّل جعل حجم مصفوفة `pref` مساوياً `n + 1` مع `pref[0] = 0`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "So querying from L = 0 computes `pref[R + 1] - pref[0]` without special `if (L == 0)` branches",
                    "ar": "لكي نطبق معادلة `pref[R+1] - pref[L]` دائماً حتى عند `L = 0` دون شرط `if` إضافي"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Because zero-indexing forbids prefix sums",
                    "ar": "لأن الفهرس 0 ممنوع في الجمع"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To store negative array indices",
                    "ar": "لتخزين فهارس سالبة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "One-based padding `pref[i+1] = pref[i] + a[i]` prevents underflowing `pref[-1]` cleanly.",
                "ar": "إضافة خانة الصفر في البداية تلغي حالة `L == 0` الخاصة وتمنع الوصول لفهرس سالب."
              }
            }
          ]
        },
        {
          "id": "sec-arr-pref-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Array Contiguous Memory & Indexing Lab",
            "ar": "المختبر التفاعلي للمصفوفات وعنونة الذاكرة"
          },
          "isRequired": true,
          "interactiveModuleId": "array-visualizer",
          "content": {
            "en": "### Guided Lab: Contiguous Array Memory & O(n) Shifting\nLoad your own comma-separated numbers to test O(1) indexed address lookups vs O(n) middle insertions and deletions.\n\n**Experiments to Run:**\n1. Access any index `i` and confirm instant `base + i * 4` O(1) byte arithmetic.\n2. Insert a value at index `0` and watch all trailing elements shift right (`O(n)`).\n3. Run Linear Search on a missing target to observe full array traversal cost.",
            "ar": "### المعمل التفاعلي: المصفوفات المتجاورة والإزاحة O(n)\nأدخل أرقامك لاختبار الوصول الفوري O(1) مقابل كلفة الإدراج والحذف O(n).\n\n**تجارب مقترحة:**\n1. اطلب فهرساً عشوائياً لمشاهدة حساب العنوان `base + i * 4` فوراً.\n2. أدرج عنصراً في الفهرس `0` لتلاحظ إزاحة العناصر اللاحقة.\n3. ابحث عن قيمة غير موجودة لملاحظة كلفة المسح الكامل."
          }
        }
      ]
    },
    {
      "id": "sess-acp-kadane-histograms",
      "displayOrder": 3,
      "title": {
        "en": "Kadane's Max Subarray & Frequency Arrays",
        "ar": "خوارزمية كادان ومصفوفات التكرار"
      },
      "description": {
        "en": "Focused session covering Kadane's Max Subarray & Frequency Arrays inside Array Problem Patterns: Prefix Sums & Diff Arrays.",
        "ar": "جلسة مركزة تغطي خوارزمية كادان ومصفوفات التكرار ضمن وحدة أنماط المصفوفات: مجاميع السوابق ومصفوفات الفروق."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compress sparse huge values (up to 10⁹) into ranks [1..N]."
        ],
        "ar": [
          "ضغط القيم الضخمة (حتى 10⁹) إلى رتب صغيرة متتالية."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-arr-pref-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: 32-Bit Overflow & Updating After Static Queries",
            "ar": "أخطاء شائعة: فيضان int عند الجمع والتعديل المتكرر"
          },
          "isRequired": true,
          "content": {
            "en": "Summing `10^5` numbers around `10^9` hits `10^14` instantly! Always store prefix sums in 64-bit `long long` (`BigInt`/64-bit). Also remember: static Prefix Sums break down if range queries interleave with live point edits; switch to Fenwick Tree (BIT) or Segment Tree for dynamic updates.\n\n### Contest Overflow & Mutation Limits\n- Prefix sums easily exceed signed 32-bit limits (`10^5 * 10^9 = 10^14`); always store sums in 64-bit integers (`long long`).\n- Static prefix arrays break on online interleaved updates; upgrade to Fenwick BIT or Segment Trees when updates interleave with queries.",
            "ar": "انتبه: جمع `10^5` عنصر بقيم كبيرة يتجاوز حد 32-bit `int` بسرعة! استخدم `long long` دائماً. وتذكر أن Prefix Sum مناسب للبيانات الثابتة؛ أما التحديثات المتداخلة مع الاستعلامات فتحتاج Fenwick Tree أو Segment Tree.\n\n### أخطاء الفيضان والتحديثات المتداخلة\n- تتجاوز المجاميع التراكمية غالباً سعة `int` فتستلزم `long long` (64 بت).\n- المجاميع الثابتة تفشل إن تخللت التعديلات وسط الاستعلامات؛ استخدم Fenwick Tree حينها."
          },
          "questions": [
            {
              "id": "q-arr-pref-64",
              "question": {
                "en": "When inputs up to `10^9` fill an array of size `10^5`, which scalar type must the prefix sum array use in C++?",
                "ar": "عند وجود مصفوفة طولها `10^5` بعناصر تصل إلى `10^9`، ما النوع اللازم لمصفوفة المجاميع في C++؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "short (16-bit)",
                    "ar": "short (16-bit)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "int (32-bit)",
                    "ar": "int (32-bit)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "long long (64-bit) to prevent integer overflow above 2.14e9",
                    "ar": "long long (64-bit) لمنع تجاوز الحد الأقصى Overflow"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Total sums reach `10^14`, far exceeding `INT_MAX (~2.14 * 10^9)`.",
                "ar": "المجموع يصل إلى `10^14` وهو أكبر بكثير من حدود `int`."
              }
            }
          ]
        },
        {
          "id": "sec-arr-pref-summary",
          "type": "summary",
          "title": {
            "en": "Prefix & Difference Patterns Summary",
            "ar": "ملخص أنماط المجاميع التراكمية والفروق"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- O(N) build -> O(1) any static range sum query.\n- Difference Arrays batch interval increments in O(1) each.\n- Move to Fenwick/Segment Trees when queries alternate with point updates.\n\n### Practice Drill\nSimulate `[1, 4]` (+5) and `[2, 5]` (+3) on an empty 6-element zero array using Difference Array updates before computing prefix sums in your head.",
            "ar": "الخلاصة:\n- بناء O(N) يعطي استعلام نطاق ثابت O(1)، ومصفوفة الفروق تجمع تحديثات الفترات في O(1).\n\n### تمرين تطبيقي\nطبّق تحديثَي `+5` على `[1, 4]` و `+3` على `[2, 5]` على مصفوفة أصفار باستخدام مصفوفة الفروقات ثم استنتج النتيجة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "CP-SW-E-001",
    "CP-COORD-M-001",
    "CP-MITM-H-001"
  ]
})
    ]
  }),
  "concept-recursion": defineConcept({
    id: "concept-recursion",
    title: {"en":"Recursion & Backtracking","ar":"العودية والتراجع"},
    description: {"en":"Self-similar problem decomposition, base cases, call stack unwinding, and combinatorial backtracking.","ar":"تقسيم المشاكل لمشاكل فرعية مماثلة، الحالات الأساسية، واستكشاف المسارات بالتراجع."},
    units: [
defineUnit({
  "id": "unit-recursion-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Recursion & Backtracking Foundations (Shared)",
    "ar": "أساسيات العودية والتراجع (وحدة مشتركة)"
  },
  "description": {
    "en": "Base cases, recursive transitions, call-stack unwinding, and choose-explore-unchoose backtracking.",
    "ar": "حالات الأساس، الخطوة العودية، تفريغ المكدس، وخوارزميات التراجع Backtracking."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "recursion",
    "call-stack",
    "backtracking"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-functions-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Design terminating Base Cases paired with shrinking Recursive Transitions.",
      "Trace call stack growth and space complexity O(depth).",
      "Generate subsets or permutations via Choose -> Explore -> Unchoose Backtracking."
    ],
    "ar": [
      "تصميم حالة الأساس (Base Case) والخطوة التنازلية بأمان.",
      "تتبع نمو مكدس الاستدعاءات وحساب تعقيد المساحة O(depth).",
      "تطبيق نمط التراجع Backtracking لتوليد المجموعات والتباديل."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "recursion-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CS50 Recursion & Call Stack Notes",
      "url": "https://cs50.harvard.edu/x/",
      "type": "article",
      "source": "Harvard CS50",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Clear visual explanations of call stack frames and recursion.",
        "ar": "شروحات واضحة لإطارات المكدس والعودية."
      }
    },
    {
      "title": "USACO Guide: Complete Search & Backtracking",
      "url": "https://usaco.guide/bronze/intro-greedy",
      "type": "article",
      "source": "USACO Guide",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "State exploration, base cases, and pruning strategies.",
        "ar": "أساسيات البحث الكامل والتراجع."
      }
    },
    {
      "title": "CP-Algorithms: Backtracking & Combinatorial Generation",
      "url": "https://cp-algorithms.com/",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Algorithms",
      "language": "en",
      "description": {
        "en": "Mathematical recursion trees and state generation techniques.",
        "ar": "تقنيات العودية وبناء الحالات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-rec-base-calltree",
      "displayOrder": 1,
      "title": {
        "en": "Base Cases, Recursive Step & Stack Depth",
        "ar": "حالة الأساس وخطوة العودية وعمق المكدس"
      },
      "description": {
        "en": "Focused session covering Base Cases, Recursive Step & Stack Depth inside Recursion & Backtracking Foundations (Shared).",
        "ar": "جلسة مركزة تغطي حالة الأساس وخطوة العودية وعمق المكدس ضمن وحدة أساسيات العودية والتراجع (وحدة مشتركة)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Design terminating Base Cases paired with shrinking Recursive Transitions."
        ],
        "ar": [
          "تصميم حالة الأساس (Base Case) والخطوة التنازلية بأمان."
        ]
      },
      "externalReferences": [
        {
          "title": "CS50 Recursion & Call Stack Notes",
          "url": "https://cs50.harvard.edu/x/",
          "type": "article",
          "source": "Harvard CS50",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Clear visual explanations of call stack frames and recursion.",
            "ar": "شروحات واضحة لإطارات المكدس والعودية."
          }
        },
        {
          "title": "USACO Guide: Complete Search & Backtracking",
          "url": "https://usaco.guide/bronze/intro-greedy",
          "type": "article",
          "source": "USACO Guide",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "State exploration, base cases, and pruning strategies.",
            "ar": "أساسيات البحث الكامل والتراجع."
          }
        },
        {
          "title": "CP-Algorithms: Backtracking & Combinatorial Generation",
          "url": "https://cp-algorithms.com/",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Algorithms",
          "language": "en",
          "description": {
            "en": "Mathematical recursion trees and state generation techniques.",
            "ar": "تقنيات العودية وبناء الحالات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-REC-E-001",
        "AL-REC-E-002",
        "AL-DC-E-001",
        "EXP-REC-101",
        "EXP-REC-102"
      ],
      "sections": [
        {
          "id": "sec-rec-theory",
          "type": "theory",
          "title": {
            "en": "Base Case, Stack Unwinding & Backtracking",
            "ar": "حالة الأساس وتفريغ المكدس والتراجع"
          },
          "isRequired": true,
          "content": {
            "en": "Every sound recursive algorithm rests on two pillars:\n1. Base Case: Directly solvable tiny instance preventing infinite Stack Overflow.\n2. Recursive Step: Breaks input into strictly smaller subproblems converging toward the Base Case.\n\nIn Backtracking (N-Queens, permutations), we mutate a candidate path, recurse, and UNDO our choice right after returning so sibling branches start cleanly.\n\n### Base Case, Hypothesis & Recursion Tree Trace\n- Every sound recursive function has two strict parts: (1) Base Case returning immediately cleanly, and (2) Recursive Step strictly shrinking input state toward that Base Case.\n- Backtracking DFS explores subsets/permutations (`O(n * 2^n)` or `O(n!)`) by picking an element -> recursing -> explicitly undoing (`pop`) cleanly on return.",
            "ar": "تقوم الخوارزمية العودية الصحيحة على ركنين:\n1. حالة الأساس: نقطة التوقف التي تحل الحالة البسيطة مباشرة وتمنع Stack Overflow.\n2. الخطوة العودية: تقليص المشكلة نحو حالة الأساس.\n\nوفي Backtracking نتبع خطة: اختر -> استكشف عودياً -> تراجع عن الاختيار.\n\n### حالة الأساس والافتراض العودي وشجرة الاستدعاء\n- كل دالة عودية سليمة تعتمد على ركنين: حالة أساس (`Base Case`) توقف السلسلة، وخطوة تصغّر المدخل نحوها دوماً.\n- البحث بالتراجع (Backtracking) يجرب الاختيار ثم يستدعي ثم يتراجع (`pop`) قبل الانتقال للتفرع الموازي."
          },
          "questions": [
            {
              "id": "q-rec-base",
              "question": {
                "en": "What happens if `fact(n)` calls `fact(n + 1)` instead of `fact(n - 1)` when base case is `n <= 1`?",
                "ar": "ماذا يحدث إذا استدعت دالة `fact(n)` الدالة `fact(n + 1)` بدلاً من `fact(n - 1)` مع حالة أساس `n <= 1`؟"
              },
              "options": [
                {
                  "id": "neg",
                  "text": {
                    "en": "Returns 1",
                    "ar": "ترجع 1"
                  }
                },
                {
                  "id": "inf",
                  "text": {
                    "en": "It diverges away from the base case causing infinite recursion and Stack Overflow",
                    "ar": "تبتعد عن حالة الأساس مما يسبب عودية لا نهائية وانهيار Stack Overflow"
                  }
                },
                {
                  "id": "fast",
                  "text": {
                    "en": "Terminates faster in 1 call",
                    "ar": "تنتهي أسرع"
                  }
                }
              ],
              "correctAnswerId": "inf",
              "explanation": {
                "en": "Recursive arguments must move monotonically closer to the Base Case.",
                "ar": "يجب أن تقترب المعاملات تدريجياً من حالة الأساس في كل استدعاء."
              }
            }
          ]
        },
        {
          "id": "sec-rec-mechanics",
          "type": "theory",
          "title": {
            "en": "Recursion Trees, Stack Depth & Backtracking State Undo",
            "ar": "شجرة الاستدعاءات وعمق المكدس والتراجع Backtracking"
          },
          "isRequired": true,
          "content": {
            "en": "Every recursive solution obeys two rules: a concrete Base Case that stops recursion without self-calls, and a Recursive Step shrinking inputs strictly toward that base case.\n\n1. Call Stack Space: Even without extra arrays, a call depth `D` consumes `O(D)` stack frames (typical OS thread stacks cap around ~1M frames).\n2. Naive Fibonacci vs Memoized Recursion: Uncached `fib(n-1) + fib(n-2)` repeats identical subtrees in exponential `O(2^N)` time! Caching visited results drops time linearly or builds directly into Dynamic Programming.\n3. Backtracking Blueprint: Choose an option -> Explore recursively -> Un-choose (restore state before trying next branch) for subsets, permutations, N-Queens, and grid paths.",
            "ar": "يقوم الحل العودي على قاعدتين: حالة أساس (Base Case) تنهي الاستدعاء، وخطوة تصغّر المشكلة نحوها.\n\n1. مساحة المكدس: عمق استدعاء `D` يستهلك `O(D)` في الـ Call Stack.\n2. فيبوناتشي الساذجة تكرر نفس الحسابات بتعقيد أسي `O(2^N)`؛ والاحتفاظ بالنتائج يمهّد للبرمجة الديناميكية.\n3. خوارزمية التراجع (Backtracking): اختر خياراً، استكشف التفرع، ثم تراجع وأعد الحالة كما كانت."
          },
          "questions": [
            {
              "id": "q-rec-undo",
              "question": {
                "en": "In Backtracking algorithms generating all subsets, what bug happens if you forget `current.pop_back()` after the recursive call?",
                "ar": "في خوارزميات التراجع Backtracking لتوليد المجموعات الجزئية، ماذا يحدث عند نسيان إزالة العنصر `pop_back()` بعد الاستدعاء العودي؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Chosen items leak into sibling branches, corrupting generated subsets",
                    "ar": "تتسرب العناصر المختارة إلى التفرعات الأخرى وتفسد المجموعات الناتجة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Recursion skips base cases automatically",
                    "ar": "تُلغى حالات الأساس تلقائياً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Time complexity drops to O(1)",
                    "ar": "ينخفض التعقيد الزمني إلى O(1)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Sibling recursive calls share the mutable accumulator; popping restores clean state on backtrack.",
                "ar": "حذف العنصر عند التراجع يعيد القائمة كما كانت قبل تجربة الخيار التالي."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-rec-trees-divide-conquer",
      "displayOrder": 2,
      "title": {
        "en": "Recursion Trees, Repeated Work & Divide & Conquer",
        "ar": "أشجار العودية وتكلفة التكرار وفرّق تسد"
      },
      "description": {
        "en": "Focused session covering Recursion Trees, Repeated Work & Divide & Conquer inside Recursion & Backtracking Foundations (Shared).",
        "ar": "جلسة مركزة تغطي أشجار العودية وتكلفة التكرار وفرّق تسد ضمن وحدة أساسيات العودية والتراجع (وحدة مشتركة)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace call stack growth and space complexity O(depth)."
        ],
        "ar": [
          "تتبع نمو مكدس الاستدعاءات وحساب تعقيد المساحة O(depth)."
        ]
      },
      "assessmentQuestionIds": [
        "AL-REC-M-004",
        "AL-REC-E-005",
        "AL-REC-H-006",
        "EXP-REC-104"
      ],
      "sections": [
        {
          "id": "sec-rec-code",
          "type": "code",
          "title": {
            "en": "Subsets Generator with Backtracking",
            "ar": "توليد المجموعات الجزئية باستخدام Backtracking"
          },
          "isRequired": true,
          "content": {
            "en": "### Tracing Subsets Generation & Live Execution\n- Watch the two branches (`take a[i]` vs `skip a[i]`) form a binary decision tree of height `n`.\n- Run recursive subset/factorial generation directly inside **Live JS Sandbox** and open the **Call Stack Visualizer** below!",
            "ar": "### تتبع توليد المجموعات والتنفيذ التفاعلي\n- لاحظ كيف يشكل خيارا الأخذ والترك شجرة قرار ثنائية بارتفاع `n`.\n- شغّل توليد المجموعات في **Live JS Sandbox** وجرب محاكي **Call Stack** بالأسفل."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Each level `i` decides include vs exclude, generating all 2^N subsets cleanly while reusing one `cur` vector.",
            "ar": "في كل عنصر نتفرع إلى خيارين (أخذ العنصر ثم حذفه بالتراجع، أو تجاهله)، فنولّد كل 2^N مجموعة جزئية بمصفوفة واحدة."
          },
          "expectedOutput": "Generates all 2^N subsets cleanly",
          "questions": [
            {
              "id": "q-rec-base-order",
              "question": {
                "en": "Why must a recursive function evaluate its base case BEFORE triggering recursive calls?",
                "ar": "لماذا يجب فحص حالة الأساس Base Case قبل إجراء الاستدعاء العودي؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Otherwise calls never stop descending, triggering infinite recursion and Stack Overflow",
                    "ar": "وإلا ستستمر الدالة في استدعاء نفسها بلا توقف حتى ينهار المكدس (Stack Overflow)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To reverse call stack LIFO order",
                    "ar": "لعكس ترتيب المكدس"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Compilers ban recursive calls after base checks",
                    "ar": "لأن المترجم يمنع الترتيب العكسي"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Checking base cases first terminates recursion cleanly at `n <= 1` or `n == 0`.",
                "ar": "التحقق من حالة الأساس أولاً يوقف سلسلة الاستدعاءات في اللحظة الصحيحة."
              }
            }
          ]
        },
        {
          "id": "sec-rec-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Recursion & Call Stack Visualizer",
            "ar": "محاكي التتبع العودي ومكدس الاستدعاءات"
          },
          "isRequired": true,
          "interactiveModuleId": "recursion-visualizer",
          "content": {
            "en": "### Guided Lab: Recursion Tree & Call Stack Frames\nStep forward through recursive invocations down to the Base Case, then watch stack frames unwind back to the caller.\n\n**Experiments to Run:**\n1. Set `n = 4` or `n = 5` and count active frames stacked before hitting `fact(1)`.\n2. Inspect how each popped frame resumes multiplying its return value.\n3. Connect stack depth to auxiliary space `O(n)`.",
            "ar": "### المعمل التفاعلي: العودية ومكدس الاستدعاءات Call Stack\nتتبّع دفع إطارات الاستدعاء للأسفل حتى Base Case ثم تفريغ القيم صعوداً.\n\n**تجارب مقترحة:**\n1. جرّب `n = 4` أو `5` وأحصِ الإطارات النشطة عند الوصول لحالة الأساس.\n2. راقب كيف يستكمل كل إطار حسابه فور عودة الابن.\n3. اربط عمق المكدس بتعقيد الذاكرة المساعدة `O(n)`."
          }
        }
      ]
    },
    {
      "id": "sess-rec-backtracking",
      "displayOrder": 3,
      "title": {
        "en": "Backtracking State Space & Constraint Pruning",
        "ar": "خوارزميات التراجع Backtracking وتقليم الاحتمالات"
      },
      "description": {
        "en": "Focused session covering Backtracking State Space & Constraint Pruning inside Recursion & Backtracking Foundations (Shared).",
        "ar": "جلسة مركزة تغطي خوارزميات التراجع Backtracking وتقليم الاحتمالات ضمن وحدة أساسيات العودية والتراجع (وحدة مشتركة)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Generate subsets or permutations via Choose -> Explore -> Unchoose Backtracking."
        ],
        "ar": [
          "تطبيق نمط التراجع Backtracking لتوليد المجموعات والتباديل."
        ]
      },
      "assessmentQuestionIds": [
        "AL-BACK-M-001",
        "AL-REC-M-003",
        "EXP-REC-103"
      ],
      "sections": [
        {
          "id": "sec-rec-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Missing Base Cases & Stack Overflow at High Depth",
            "ar": "أخطاء شائعة: نسيان حالة الأساس وانهيار المكدس Stack Overflow"
          },
          "isRequired": true,
          "content": {
            "en": "If recursive depth exceeds `10^5` (like straight chain DFS on 100k nodes), deep recursion can exhaust thread stack memory -> convert to an explicit iterative stack! Also ensure every step moves strictly closer to the base case (`n - 1` or `n / 2`).\n\n### Stack Depth & Exponential Re-computation Traps\n- Exceeding ~10^4-10^5 nested stack frames crashes with Stack Overflow; switch deep linear chains to iteration.\n- Re-solving identical recursive subproblems (`fib(n-1) + fib(n-2)`) wastes `O(2^n)` CPU unless cached with Memoization DP.",
            "ar": "عندما يتجاوز عمق العودية مئات الآلاف (مثل سلسلة رسم بياني طويلة) قد يمتلئ الـ Stack؛ عندها نحول الحل لحلقة بمكدس صريح.\n\n### أخطاء العمق وتكرار الحساب\n- تجاوز عشرات آلاف الاستدعاءات المتداخلة يفجر مكدس النداء (Stack Overflow).\n- إعادة حساب نفس الحالات في مثل فيبوناتشي يرفع التعقيد لـ `O(2^n)` ما لم نضف Memoization."
          },
          "questions": [
            {
              "id": "q-rec-iterative-fallback",
              "question": {
                "en": "A graph has 500,000 nodes arranged in a single long chain. Why might standard recursive DFS crash while iterative stack DFS succeeds?",
                "ar": "رسم بياني مكوّن من سلسلة خطية طولها 500,000 عقدة، لماذا قد يفشل DFS العودي بينما ينجح الحل التكراري بـ Stack صريح؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "500,000 nested frames overflow the fixed OS call stack; an explicit heap Stack scales cleanly",
                    "ar": "لأن نصف مليون إطار متداخل يتجاوز حد مكدس النداءات بينما يوضع الـ Stack الصريح في Heap الأوسع"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Recursion only traverses binary trees",
                    "ar": "لأن العودية للأشجار الثنائية فقط"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Iterative loops don't check visited nodes",
                    "ar": "لأن التكرار يتجاهل العقد المزورة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Explicit `std::stack` allocates dynamically on Heap memory, avoiding fixed thread Call Stack overflow limits.",
                "ar": "استخدام مكدس بيانات صريح في Heap يتجنب حد الامتلاء الصغير لمكدس الاستدعاءات."
              }
            }
          ]
        },
        {
          "id": "sec-rec-summary",
          "type": "summary",
          "title": {
            "en": "Recursion & Backtracking Summary",
            "ar": "ملخص العودية والتراجع"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Always guarantee base case reachability.\n- Track Call Stack depth when sizing space complexity.\n- Use Choose -> Explore -> Un-choose consistently in Backtracking.\n\n### Interactive Call Stack Lab Drill\nStep through `fact(5)` in the **Recursion Visualizer** below and trace each stacked frame waiting for `fact(n - 1)` before multiplying upward.",
            "ar": "الخلاصة:\n- تأكد من وصول كل مسار إلى Base Case واحسب مساحة المكدس ضمن التعقيد المكاني.\n\n### مهمة مختبر العودية\nتتبّع `fact(5)` داخل **محاكي العودية** بالأسفل وراقب تراكم الإطارات حتى `fact(1)` ثم ضرب القيم العائدة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-SPACE-M-001",
    "DM-LINREC-M-001",
    "DM-IND-M-001"
  ]
})
    ]
  }),
  "concept-oop-classes": defineConcept({
    id: "concept-oop-classes",
    title: {"en":"Classes, Objects & Encapsulation","ar":"الفئات والكائنات والتغليف"},
    description: {"en":"Object blueprints, constructors, access modifiers, and invariant encapsulation.","ar":"تصميم الفئات، دوال البناء، محددات الوصول، وحماية الحالة بالتغليف."},
    units: [
defineUnit({
  "id": "unit-oop-classes-encapsulation",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Classes, Constructors & Encapsulation",
    "ar": "الفئات ودوال البناء والتغليف"
  },
  "description": {
    "en": "Modeling real entities as classes with constructors, private state, and validated public methods.",
    "ar": "نمذجة الكيانات كفئات مع دوال البناء والخصائص المحمية."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 40,
  "tags": [
    "oop",
    "classes",
    "constructors",
    "encapsulation"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-functions-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Differentiate a Class definition from an Object instance.",
      "Enforce valid initial state inside Constructors.",
      "Protect internal invariants with `private` fields and validated public methods."
    ],
    "ar": [
      "التمييز بين تعريف الفئة (Class) والكائن الفعلي (Object).",
      "فرض صحة الحالة الابتدائية داخل دوال البناء (Constructors).",
      "حماية بيانات الكائن عبر التغليف ومحددات الوصول."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "oop-dispatch-visualizer"
  ],
  "externalReferences": [
    {
      "title": "Microsoft Learn: Classes, Structs & Encapsulation",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/",
      "type": "documentation",
      "source": "Microsoft Learn",
      "category": "OOP",
      "language": "en",
      "description": {
        "en": "Core object-oriented design concepts in modern typed OOP.",
        "ar": "مبادئ البرمجة كائنية التوجه وتصميم الفئات."
      }
    },
    {
      "title": "Refactoring Guru: Encapsulation & Clean Classes",
      "url": "https://refactoring.guru/design-patterns",
      "type": "article",
      "source": "Refactoring Guru",
      "category": "Architecture",
      "language": "en",
      "description": {
        "en": "Modeling real invariants inside cohesive objects.",
        "ar": "مبادئ التغليف وتصميم الفئات المتماسكة."
      }
    },
    {
      "title": "roadmap.sh: Software Architecture & Design",
      "url": "https://roadmap.sh/software-architect",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "OOP & Design",
      "language": "en",
      "description": {
        "en": "From class design up through domain-driven software layers.",
        "ar": "خارطة المعمارية وتصميم البرمجيات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-oop-classes-objects",
      "displayOrder": 1,
      "title": {
        "en": "Classes, Object Instances, State & Identity",
        "ar": "الفئات والكائنات وحالة الكائن وهويته"
      },
      "description": {
        "en": "Focused session covering Classes, Object Instances, State & Identity inside Classes, Constructors & Encapsulation.",
        "ar": "جلسة مركزة تغطي الفئات والكائنات وحالة الكائن وهويته ضمن وحدة الفئات ودوال البناء والتغليف."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Differentiate a Class definition from an Object instance."
        ],
        "ar": [
          "التمييز بين تعريف الفئة (Class) والكائن الفعلي (Object)."
        ]
      },
      "externalReferences": [
        {
          "title": "Microsoft Learn: Classes, Structs & Encapsulation",
          "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/",
          "type": "documentation",
          "source": "Microsoft Learn",
          "category": "OOP",
          "language": "en",
          "description": {
            "en": "Core object-oriented design concepts in modern typed OOP.",
            "ar": "مبادئ البرمجة كائنية التوجه وتصميم الفئات."
          }
        },
        {
          "title": "Refactoring Guru: Encapsulation & Clean Classes",
          "url": "https://refactoring.guru/design-patterns",
          "type": "article",
          "source": "Refactoring Guru",
          "category": "Architecture",
          "language": "en",
          "description": {
            "en": "Modeling real invariants inside cohesive objects.",
            "ar": "مبادئ التغليف وتصميم الفئات المتماسكة."
          }
        },
        {
          "title": "roadmap.sh: Software Architecture & Design",
          "url": "https://roadmap.sh/software-architect",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "OOP & Design",
          "language": "en",
          "description": {
            "en": "From class design up through domain-driven software layers.",
            "ar": "خارطة المعمارية وتصميم البرمجيات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "OOP-CLS-E-001",
        "OOP-ENC-E-002",
        "OOP-ABCLS-M-001",
        "OOP-PLY-H-006",
        "EXP-OOP-109"
      ],
      "sections": [
        {
          "id": "sec-oop-enc-theory",
          "type": "theory",
          "title": {
            "en": "Encapsulation & Constructors",
            "ar": "التغليف ودوال البناء"
          },
          "isRequired": true,
          "content": {
            "en": "Encapsulation prevents callers from corrupting object state directly (like setting `bankAccount.balance = -9999`). Instead, fields stay `private`, initialized via a Constructor, and modified solely through domain methods like `withdraw(amount)` enforcing business rules.\n\n### Protecting Domain Invariants with Encapsulation\n- Instead of public fields (`account.balance = -999`), mark data fields `private` and expose intentional behavior (`account.withdraw(amount)` throwing an explicit error if `amount <= 0 || amount > balance`).\n- Constructors initialize valid starting invariants immediately upon creation.",
            "ar": "يمنع التغليف أي كود خارجي من تشويه بيانات الكائن عشوائياً (مثل جعل رصيد الحساب سالباً). تبقى البيانات `private` وتُهيّأ في دالة البناء ولا تتعدل إلا عبر دوال تحقق الشروط.\n\n### حماية قواعد الكيان عبر التغليف\n- بدلاً من حقول مكشوفة (`balance = -999`)، اجعل الحقول `private` واعرض سلوكاً منضبطاً عبر دوال متحققَة (`withdraw(amount)`).\n- يضمن الباني (Constructor) ولادة كل كائن في حالة منطقية صالحة تماماً."
          },
          "questions": [
            {
              "id": "q-oop-priv",
              "question": {
                "en": "Why should mutable invariants like `accountBalance` stay `private` instead of `public`?",
                "ar": "لماذا ينبغي بقاء الحقول الحساسة مثل `accountBalance` في وضع `private` بدلاً من `public`؟"
              },
              "options": [
                {
                  "id": "ram",
                  "text": {
                    "en": "Public variables cannot hold integers",
                    "ar": "الحقول العامة لا تقبل أرقاماً"
                  }
                },
                {
                  "id": "slow",
                  "text": {
                    "en": "Private slows CPU execution",
                    "ar": "للتبطيء"
                  }
                },
                {
                  "id": "inv",
                  "text": {
                    "en": "To centralize validation in class methods and guarantee illegal states cannot be assigned arbitrarily from outside",
                    "ar": "لحصر التعديل داخل دوال الفئة وضمان عدم إدخال قيم مخالفة لقواعد العمل من الخارج"
                  }
                }
              ],
              "correctAnswerId": "inv",
              "explanation": {
                "en": "Encapsulation keeps class invariants centralized and safe to evolve without breaking external callers.",
                "ar": "يحفظ التغليف سلامة الكائن ويسهّل تعديل بنيته الداخلية دون كسر من يستخدمونه."
              }
            }
          ]
        },
        {
          "id": "sec-oop-enc-mechanics",
          "type": "theory",
          "title": {
            "en": "Constructors, Access Specifiers & Invariant Protection",
            "ar": "المشيدات ومحددات الوصول وحماية اتساق الكائن"
          },
          "isRequired": true,
          "content": {
            "en": "Encapsulation groups internal fields with domain-validating methods rather than leaving raw fields public for unrestricted tampering:\n\n1. Class vs Object Instance: The class defines blueprint schema and behavior; each `new` instance owns independent field values in memory.\n2. Constructors Enforce Valid Birth State: Requiring initializers cleanly prevents half-built broken objects.\n3. `private` vs `public` + Method Invariants: `withdraw(amount)` checks `amount > 0 && amount <= balance`, protecting invariants no external caller can accidentally violate.",
            "ar": "التغليف لا يعني فقط إخفاء الحقول، بل حماية القواعد المنطقية للكيان داخل دوال صريحة:\n\n1. الفئة Class هي القالب، والكائن Object هو نسخة حية ببياناتها المستقلة.\n2. المشيد Constructor يضمن ولادة الكائن بحالة صحيحة متماسكة.\n3. الحقول الخاصة `private` تمنع أي كود خارجي من كتابة رصيد سالب مباشرة وتلزم المرور عبر دوال تتحقق من الشروط."
          },
          "questions": [
            {
              "id": "q-oop-encap-why",
              "question": {
                "en": "What core benefit does keeping `balance` private behind `deposit()` and `withdraw()` methods provide?",
                "ar": "ما الفائدة الهندسية الأساسية من جعل الحقل `balance` خاصاً (`private`) وتعديل قيمته فقط عبر `deposit()` و`withdraw()`؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Private fields bypass RAM usage completely",
                    "ar": "لأن الحقول الخاصة لا تستهلك ذاكرة RAM"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It turns the class into a static global table",
                    "ar": "يحول الكائن لجدول ثابت"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Domain invariants (like refusing negative amounts or overdrafts) are enforced consistently in one place",
                    "ar": "ضمان تطبيق القواعد ومنع القيم السالبة أو المتجاوزة للرصيد في نقطة تحكم واحدة موثوقة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Hiding raw state behind behavior methods enforces invariants across every caller automatically.",
                "ar": "عزل الحالة خلف دوال محكومة يضمن عدم كسر منطق الأعمال من خارج الفئة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-oop-constructors-lifecycle",
      "displayOrder": 2,
      "title": {
        "en": "Constructors, Overloading & Object Lifecycle",
        "ar": "البناة Constructors والتحميل الزائد ودورة حياة الكائن"
      },
      "description": {
        "en": "Focused session covering Constructors, Overloading & Object Lifecycle inside Classes, Constructors & Encapsulation.",
        "ar": "جلسة مركزة تغطي البناة Constructors والتحميل الزائد ودورة حياة الكائن ضمن وحدة الفئات ودوال البناء والتغليف."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Enforce valid initial state inside Constructors."
        ],
        "ar": [
          "فرض صحة الحالة الابتدائية داخل دوال البناء (Constructors)."
        ]
      },
      "assessmentQuestionIds": [
        "OOP-CTOR-E-001",
        "OOP-ENC-M-003",
        "OOP-ENC-H-006",
        "EXP-OOP-102",
        "EXP-OOP-108"
      ],
      "sections": [
        {
          "id": "sec-unit-oop-classes-encapsulation-viz",
          "type": "interactive",
          "isRequired": true,
          "interactiveModuleId": "oop-dispatch-visualizer",
          "title": {
            "en": "Interactive Lab: Classes, Constructors & Encapsulation",
            "ar": "المختبر التفاعلي: الفئات ودوال البناء والتغليف"
          },
          "content": {
            "en": "Explore Classes, Constructors & Encapsulation visually using live inputs, step-by-step traces, and state transitions inside the interactive simulator.",
            "ar": "جرّب مفاهيم الفئات ودوال البناء والتغليف تفاعليا خطوة بخطوة مع تغيير المدخلات ومراقبة التحولات مباشرة في المحاكي."
          }
        },
        {
          "id": "sec-oop-enc-code",
          "type": "code",
          "title": {
            "en": "Encapsulated BankAccount Example",
            "ar": "مثال عملي للتغليف في كلاس BankAccount"
          },
          "isRequired": true,
          "content": {
            "en": "### Inspecting Encapsulated Classes\n- Note how throwing clear domain exceptions inside methods centralizes business validation rules cleanly.\n- Build and test an encapsulated `Wallet` class inside **Live JS Sandbox** verifying invalid withdrawals fail safely.",
            "ar": "### تتبع تصميم الفئات المحمية\n- توحيد قواعد التحقق داخل دوال الكائن يمنع تكرار شروط الصلاحية في كل مكان بالبرنامج.\n- اختبر كتابة فئة محفظة مالية في **Live JS Sandbox** تمنع السحب السالب."
          },
          "codeLanguage": "csharp",
          "codeExplanation": {
            "en": "Nobody can corrupt `_balance`; constructor & `Withdraw` guarantee invariants hold 100% of the time.",
            "ar": "يستحيل جعل الرصيد سالباً من الخارج لأن البناء والدوال تتحقق دائماً من سلامة المبلغ."
          },
          "expectedOutput": "Validates initialDeposit and blocks invalid withdrawals",
          "questions": [
            {
              "id": "q-oop-ctor-init",
              "question": {
                "en": "When an object `BankAccount acc(\"Ali\", 500);` is constructed, which code guarantees the initial balance cannot skip validation?",
                "ar": "عند إنشاء الكائن في البرمجة كائنية التوجه، أي جزء يضمن تهيئة البيانات ومنع قيم البداية غير الصالحة منذ اللحظة الأولى؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "The OS page table",
                    "ar": "جدول صفحات نظام التشغيل"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "A global printf call",
                    "ar": "دالة طباعة عامة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "The class Constructor executing validation logic on instantiation",
                    "ar": "دالة البناء Constructor التي تتحقق وتضبط الحالة فور الإنشاء"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Constructors execute on every object creation to establish valid initial invariants.",
                "ar": "يُستدعى المشيّد تلقائياً عند كل إنشاء كائن لضبط حالته الأولية السليمة."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-oop-encapsulation",
      "displayOrder": 3,
      "title": {
        "en": "Access Modifiers, Encapsulation & Invariants",
        "ar": "محددات الوصول والتغليف وحماية ثوابت الفئة"
      },
      "description": {
        "en": "Focused session covering Access Modifiers, Encapsulation & Invariants inside Classes, Constructors & Encapsulation.",
        "ar": "جلسة مركزة تغطي محددات الوصول والتغليف وحماية ثوابت الفئة ضمن وحدة الفئات ودوال البناء والتغليف."
      },
      "estimatedMinutes": 15,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Protect internal invariants with `private` fields and validated public methods."
        ],
        "ar": [
          "حماية بيانات الكائن عبر التغليف ومحددات الوصول."
        ]
      },
      "assessmentQuestionIds": [
        "OOP-ENCAP-E-001",
        "OOP-ENC-M-004",
        "OOP-ENC-E-005",
        "EXP-OOP-101",
        "EXP-OOP-103"
      ],
      "sections": [
        {
          "id": "sec-oop-enc-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Anemic Getters/Setters & Exposed Mutable Collections",
            "ar": "أخطاء شائعة: فضح المصفوفات القابلة للتعديل والاعتماد الأعمى على Setters"
          },
          "isRequired": true,
          "content": {
            "en": "Adding blind `setBalance(x)` for every private field breaks encapsulation! Also returning a mutable internal list directly (`getItems()`) lets callers call `.clear()` from outside cleanly -> return read-only views (`IReadOnlyList` / copies).\n\n### Anemic Models & Exposed Collections\n- Turning every private field into blind `{ get; set; }` pairs defeats encapsulation completely.\n- Returning internal mutable arrays/lists allows outside callers to break invariants behind the class's back; return readonly wrappers or copies.",
            "ar": "وضع Setter عشوائي لكل حقل يعيد نفس خطورة المتغيرات العامة! كذلك إرجاع قائمة داخلية قابلة للتعديل مباشرة يسمح للمستدعي بتفريغها، لذا أرجع نسخة أو واجهة للقراءة فقط.\n\n### نماذج ضعيفة وتسريب المراجع\n- وضع `get` و `set` مفتوحين لكل حقل يلغي فائدة التغليف تماماً.\n- إرجاع قائمة قابلة للتعديل من الداخل يسمح بتخريب حالة الكائن؛ أعد قائمة للقراءة فقط."
          },
          "questions": [
            {
              "id": "q-oop-readonly-list",
              "question": {
                "en": "If a `Cart` object stores `private List<Item> _items`, what happens if `public List<Item> GetItems() => _items;` exposes the raw list directly?",
                "ar": "إذا أرجعت الدالة `GetItems()` المرجع المباشر للقائمة الخاصة `_items` القابلة للتعديل، ما المشكلة المحتملة؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Lists automatically freeze upon return",
                    "ar": "القوائم تتجمد تلقائياً عند الإرجاع"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "The compiler refuses returning lists",
                    "ar": "يرفض المترجم إرجاع القوائم"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Callers can add/delete items outside the Cart methods, bypassing pricing and invariant rules",
                    "ar": "يمكن للمستدعي تعديل القائمة ومسح عناصرها من الخارج متجاوزاً منطق الحساب في الفئة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Returning defensive copies or `IReadOnlyList` preserves true encapsulation boundaries.",
                "ar": "إرجاع واجهة قراءة فقط أو نسخة يحفظ حدود التغليف ويمنع التعديل الخفي."
              }
            }
          ]
        },
        {
          "id": "sec-oop-classes-encapsulation-summary",
          "type": "summary",
          "title": {
            "en": "Classes, Constructors & Encapsulation: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: الفئات ودوال البناء والتغليف"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Differentiate a Class definition from an Object instance.\n- Enforce valid initial state inside Constructors.\n- Protect internal invariants with `private` fields and validated public methods.\n\n### Hands-On Refactor\nDesign a `CourseProgress` class preserving `0 <= completedSections <= totalSections` invariants cleanly regardless of caller actions.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- التمييز بين تعريف الفئة (Class) والكائن الفعلي (Object).\n- فرض صحة الحالة الابتدائية داخل دوال البناء (Constructors).\n- حماية بيانات الكائن عبر التغليف ومحددات الوصول.\n\n### تمرين تصميم كائني\nصمّم فئة `CourseProgress` تضمن بقاء `0 <= completedSections <= totalSections` دوماً."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OOP-ASSOC-E-001",
    "OOP-ABS-E-001",
    "EXP-OOP-104",
    "EXP-OOP-105"
  ]
}),
defineUnit({
  "id": "unit-oop-inheritance-polymorphism",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Inheritance, Abstraction, Interfaces & Polymorphism",
    "ar": "الوراثة والتجريد والواجهات وتعدد الأشكال"
  },
  "description": {
    "en": "Inheritance, composition vs inheritance, abstract classes, interfaces, method overloading vs overriding, and vtable dispatch.",
    "ar": "الوراثة، التركيب مقابل الوراثة، الفئات المجردة والواجهات، التعدد الشكلي، والربط الديناميكي."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 55,
  "tags": [
    "oop",
    "inheritance",
    "polymorphism",
    "interfaces",
    "abstract-classes"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-oop-classes-encapsulation"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Compare Compile-time Overloading with Run-time Dynamic Overriding (vtable dispatch).",
      "Choose wisely between Inheritance (`is-a`), Composition (`owns-a`), Abstract Classes, and Interfaces.",
      "Avoid the Fragile Base Class trap via Composition over Inheritance."
    ],
    "ar": [
      "التفريق بين التحميل الزائد (Overloading) وإعادة التعريف الديناميكي (Overriding / vtable).",
      "اختيار الآلية المناسبة بين الوراثة والتركيب والفئة المجردة والواجهة.",
      "تطبيق مبدأ التركيب على الوراثة لبناء تصاميم مرنة."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "oop-dispatch-visualizer"
  ],
  "externalReferences": [
    {
      "title": "Microsoft Learn: Polymorphism & Interfaces",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism",
      "type": "documentation",
      "source": "Microsoft Learn",
      "category": "OOP",
      "language": "en",
      "description": {
        "en": "Virtual methods, overrides, and interface polymorphism.",
        "ar": "مبادئ تعدد الأشكال والواجهات البرمجية."
      }
    },
    {
      "title": "Refactoring Guru: Strategy & Factory Patterns",
      "url": "https://refactoring.guru/design-patterns/factory-method",
      "type": "article",
      "source": "Refactoring Guru",
      "category": "Design Patterns",
      "language": "en",
      "description": {
        "en": "Applying runtime polymorphism safely without inheritance bloat.",
        "ar": "تطبيق تعدد الأشكال وأنماط المصنع بأمان."
      }
    },
    {
      "title": "Microsoft Learn: Object-Oriented Fundamentals",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/",
      "type": "documentation",
      "source": "Microsoft Learn",
      "category": "OOP",
      "language": "en",
      "description": {
        "en": "Interfaces, inheritance hierarchies, and composition tradeoffs.",
        "ar": "الواجهات والوراثة والتركيب في OOP."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-oop-inheritance-composition",
      "displayOrder": 1,
      "title": {
        "en": "Inheritance vs Composition & Aggregation",
        "ar": "الوراثة مقابل التركيب والتجميع"
      },
      "description": {
        "en": "Focused session covering Inheritance vs Composition & Aggregation inside Inheritance, Abstraction, Interfaces & Polymorphism.",
        "ar": "جلسة مركزة تغطي الوراثة مقابل التركيب والتجميع ضمن وحدة الوراثة والتجريد والواجهات وتعدد الأشكال."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare Compile-time Overloading with Run-time Dynamic Overriding (vtable dispatch)."
        ],
        "ar": [
          "التفريق بين التحميل الزائد (Overloading) وإعادة التعريف الديناميكي (Overriding / vtable)."
        ]
      },
      "externalReferences": [
        {
          "title": "Microsoft Learn: Polymorphism & Interfaces",
          "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism",
          "type": "documentation",
          "source": "Microsoft Learn",
          "category": "OOP",
          "language": "en",
          "description": {
            "en": "Virtual methods, overrides, and interface polymorphism.",
            "ar": "مبادئ تعدد الأشكال والواجهات البرمجية."
          }
        },
        {
          "title": "Refactoring Guru: Strategy & Factory Patterns",
          "url": "https://refactoring.guru/design-patterns/factory-method",
          "type": "article",
          "source": "Refactoring Guru",
          "category": "Design Patterns",
          "language": "en",
          "description": {
            "en": "Applying runtime polymorphism safely without inheritance bloat.",
            "ar": "تطبيق تعدد الأشكال وأنماط المصنع بأمان."
          }
        },
        {
          "title": "Microsoft Learn: Object-Oriented Fundamentals",
          "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/",
          "type": "documentation",
          "source": "Microsoft Learn",
          "category": "OOP",
          "language": "en",
          "description": {
            "en": "Interfaces, inheritance hierarchies, and composition tradeoffs.",
            "ar": "الواجهات والوراثة والتركيب في OOP."
          }
        }
      ],
      "assessmentQuestionIds": [
        "OOP-INHERIT-M-001",
        "OOP-PLY-M-004",
        "OOP-COMP-M-001",
        "OOP-AGG-M-001"
      ],
      "sections": [
        {
          "id": "sec-oop-poly-theory",
          "type": "theory",
          "title": {
            "en": "Dynamic Polymorphism, Interfaces & Composition",
            "ar": "تعدد الأشكال الديناميكي والواجهات والتركيب"
          },
          "isRequired": true,
          "content": {
            "en": "• Abstraction hides implementation complexity behind contracts.\n• Interfaces define capability contracts (`IShape`, `IPayable`) permitting multiple implementation.\n• Polymorphism: Holding a `List<Shape>` and calling `shape.area()` resolves dynamically via the runtime virtual method table (vtable) to `Circle::area()` or `Rectangle::area()`.\n• Prefer Composition ('has-a') over deep Inheritance hierarchies when assembling behaviors.\n\n### Interfaces, VTable Runtime Dispatch & Composition\n- An interface defines a clean capability contract (`PaymentProcessor.charge(amount)`), while classes like `CardProcessor` and `WalletProcessor` supply concrete implementations.\n- Calling `processor.charge()` resolves via the runtime virtual table (`vtable`) cleanly without fragile `if/switch` cascades (`OCP` Open-Closed Principle!).",
            "ar": "• التجريد يخفي التفاصيل خلف واجهات واضحة.\n• تعدد الأشكال (Polymorphism): استدعاء `shape.area()` على متغير من النوع الأب يختار تلقائياً تنفيذ الابن الفعلي وقت التشغيل عبر جدول الدوال الافتراضية (vtable).\n• نفضل التركيب على الوراثة لتفادي الهياكل الجامدة.\n\n### الواجهات، الربط عبر VTable، والتفويض بالتركيب\n- الواجهة تحدد العقد المشترك، وكل فئة تطبق سلوكها المستقل دون تعديل الكود المستدعي.\n- يتم اختيار الدالة المناسبة وقت التشغيل عبر `vtable` بعيداً عن شروط `if/switch` المتضخمة."
          },
          "questions": [
            {
              "id": "q-oop-overload-vs-override",
              "question": {
                "en": "What distinguishes Method Overloading from Method Overriding?",
                "ar": "ما الفرق بين التحميل الزائد (Overloading) وإعادة التعريف (Overriding)؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Overriding requires different return names",
                    "ar": "إعادة التعريف تغير اسم الدالة"
                  }
                },
                {
                  "id": "oo",
                  "text": {
                    "en": "Overloading shares a name with DIFFERENT parameters (resolved at compile time); Overriding redefines a base virtual method in a subclass with the SAME signature (runtime dispatch)",
                    "ar": "التحميل الزائد له معاملات مختلفة (وقت الترجمة)، أما إعادة التعريف فتكتب نفس التوقيع في الفئة الابن (وقت التشغيل)"
                  }
                },
                {
                  "id": "r",
                  "text": {
                    "en": "Both always happen at compile time",
                    "ar": "كلاهما وقت الترجمة"
                  }
                }
              ],
              "correctAnswerId": "oo",
              "explanation": {
                "en": "Overloading = Static Polymorphism (parameter list differentiates calls at compile time); Overriding = Dynamic Polymorphism (virtual/override dispatched by runtime type).",
                "ar": "Overloading يُحسم وقت الترجمة باختلاف المعاملات، بينما Overriding يُحسم وقت التشغيل بنوع الكائن."
              }
            }
          ]
        },
        {
          "id": "sec-oop-poly-mechanics",
          "type": "theory",
          "title": {
            "en": "VTable Runtime Dispatch, Interfaces vs Inheritance & Composition",
            "ar": "جداول الدوال الافتراضية والواجهات وتفضيل التركيب"
          },
          "isRequired": true,
          "content": {
            "en": "Polymorphism lets high-level code depend on abstract contracts rather than concrete branches:\n\n1. Abstract Base Class vs Interface Contract: Interfaces define a pure capability contract (`IPaymentProvider`, `ISerializable`), allowing unrelated types to implement multiple interfaces cleanly. Classes also allow shared default implementation.\n2. Virtual Dispatch (vtable): When calling `shape.area()` via a base pointer/reference, the runtime looks up the concrete type's vtable entry to invoke `Circle::area` or `Rectangle::area` dynamically.\n3. Composition over Inheritance: Avoid deep fragile inheritance chains (`class FlyingCar : Car, Plane`) when composing focused interfaces (`HasEngine`, `HasWings`) keeps dependencies flexible and decoupled.",
            "ar": "تعدد الأشكال يمكّن الكود من التعامل مع عقود مجردة بدون عبارات `if/else` متكررة:\n\n1. الواجهات (Interfaces) تعرّف القدرات المشتركة بشكل نقي لتطبيقات مستقلة.\n2. الربط المتأخر (VTable Dispatch): عند استدعاء دالة افتراضية عبر مرجع الأب يُحدد التنفيذ الفعلي للابن وقت التشغيل.\n3. فضّل التركيب على الوراثة (Composition over Inheritance) لتفادي تشابك شجرات الوراثة العميقة الهشة."
          },
          "questions": [
            {
              "id": "q-oop-composition",
              "question": {
                "en": "Why do clean architecture engineers prefer Composition (`has-a`) over deep multi-level Inheritance (`is-a`)?",
                "ar": "لماذا يفضّل المهندسون التركيب (Composition: `has-a`) غالباً على شجرات الوراثة العميقة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Inheritance cannot use private fields",
                    "ar": "لأن الوراثة تمنع الحقول الخاصة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Composition avoids tight coupling to parent internals and makes swapping behaviors at runtime simple",
                    "ar": "لأن التركيب يقلل الترابط الوثيق بأحشاء الأب ويسهل تبديل السلوك بمرونة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Composition removes all objects from Heap",
                    "ar": "التركيب يلغي استخدام الكومة Heap"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Delegating behavior to injected interfaces keeps components modular and testable without fragile base-class breakage.",
                "ar": "التركيب يحقن التبعيات بمرونة ويحمي المكونات من تأثيرات التغيير الجانبية في الفئة الأب."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-oop-interfaces-abstract",
      "displayOrder": 2,
      "title": {
        "en": "Interfaces, Abstract Classes & Contracts",
        "ar": "الواجهات والفئات المجردة وعقود البرمجة"
      },
      "description": {
        "en": "Focused session covering Interfaces, Abstract Classes & Contracts inside Inheritance, Abstraction, Interfaces & Polymorphism.",
        "ar": "جلسة مركزة تغطي الواجهات والفئات المجردة وعقود البرمجة ضمن وحدة الوراثة والتجريد والواجهات وتعدد الأشكال."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose wisely between Inheritance (`is-a`), Composition (`owns-a`), Abstract Classes, and Interfaces."
        ],
        "ar": [
          "اختيار الآلية المناسبة بين الوراثة والتركيب والفئة المجردة والواجهة."
        ]
      },
      "assessmentQuestionIds": [
        "OOP-ABS-E-001",
        "OOP-PLY-E-005",
        "OOP-INTF-M-001",
        "OOP-PLY-M-003",
        "EXP-OOP-107"
      ],
      "sections": [
        {
          "id": "sec-oop-poly-code",
          "type": "code",
          "title": {
            "en": "Polymorphic Dispatch Through an Interface",
            "ar": "تعدد الأشكال عبر واجهة موحدة"
          },
          "isRequired": true,
          "content": {
            "en": "### Polymorphism & Strategy Comparison\n- Compare C++ pure virtual interfaces (`virtual ... = 0` + `override`) with TypeScript interfaces implemented cleanly in **Live JS Sandbox**.\n- Open the **OOP VTable Dispatch Visualizer** below to trace dynamic calls visually.",
            "ar": "### استكشاف تعدد الأشكال والتنفيذ\n- قارن الدوال الافتراضية الخالصة مع الواجهات التعاقدية واختبرها عبر **Live JS Sandbox**.\n- استخدم **محاكي VTable** بالأسفل لتتبع التوجيه الديناميكي وقت التشغيل."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Marking `virtual` and `override` routes `Shape* ptr` calls cleanly through the runtime vtable to `Circle::area()`.",
            "ar": "استخدام `virtual` و `override` يضمن استدعاء دالة `Circle` عبر جدول الربط الديناميكي vtable."
          },
          "expectedOutput": "Circle(2).area() => 12.5664",
          "questions": [
            {
              "id": "q-oop-override-check",
              "question": {
                "en": "When overriding a polymorphic base method cleanly in C++ or C#, what happens if the base method omits `virtual`?",
                "ar": "في C++ أو C# عند استدعاء دالة عبر مؤشر من نوع الأب، ماذا يحدث إذا لم تكن الدالة مُعلنة كـ `virtual`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Compiler automatically upgrades it to virtual",
                    "ar": "يرقي المترجم الدالة إلى افتراضية تلقائياً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Static early binding calls the Base implementation based on pointer type, ignoring the derived override",
                    "ar": "يحدث ربط مبكر فتُستدعى نسخة الأب دائماً متجاهلةً نسخة الابن"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Runtime searches all interfaces dynamically",
                    "ar": "تُنفَّذ نسخة الابن تلقائياً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Without `virtual`, method dispatch resolves statically at compile time from the declared base reference type.",
                "ar": "بدون `virtual` يربط المترجم الاستدعاء بناءً على نوع المؤشر وقت الترجمة وليس نوع الكائن الفعلي."
              }
            }
          ]
        },
        {
          "id": "sec-oop-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Polymorphism & VTable Dispatch Lab",
            "ar": "مختبر محاكاة تعدد الأشكال وجدول الدوال (VTable)"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Runtime Polymorphism & VTable Lookup\nInspect how base interfaces route virtual calls dynamically to the concrete subclass override via its virtual method table.\n\n**Experiments to Run:**\n1. Select different concrete subclass instances stored behind the base contract.\n2. Trace how calling `.render()` resolves through `vptr -> vtable` at runtime.\n3. Compare non-virtual static binding vs overridden dynamic binding.",
            "ar": "### المعمل التفاعلي: تعدد الأشكال وجدول VTable\nاستكشف كيف يوجه البرنامج الاستدعاءات الافتراضية وقت التشغيل نحو الفئة الفعلية.\n\n**تجارب مقترحة:**\n1. اختر كائنات مشتقة مختلفة خلف واجهة الأساس.\n2. تتبّع مسار التنفيذ عبر مؤشر `vptr` نحو `vtable`.\n3. قارن الربط الثابت بالديناميكي."
          },
          "interactiveModuleId": "oop-dispatch-visualizer"
        }
      ]
    },
    {
      "id": "sess-oop-polymorphism-vtable",
      "displayOrder": 3,
      "title": {
        "en": "Dynamic Polymorphism, Overriding & Vtables",
        "ar": "تعدد الأشكال الديناميكي وإعادة التعريف وجداول Vtables"
      },
      "description": {
        "en": "Focused session covering Dynamic Polymorphism, Overriding & Vtables inside Inheritance, Abstraction, Interfaces & Polymorphism.",
        "ar": "جلسة مركزة تغطي تعدد الأشكال الديناميكي وإعادة التعريف وجداول Vtables ضمن وحدة الوراثة والتجريد والواجهات وتعدد الأشكال."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Avoid the Fragile Base Class trap via Composition over Inheritance."
        ],
        "ar": [
          "تطبيق مبدأ التركيب على الوراثة لبناء تصاميم مرنة."
        ]
      },
      "assessmentQuestionIds": [
        "OOP-POLY-M-001",
        "OOP-PLY-E-002",
        "OOP-ASSOC-E-001",
        "EXP-OOP-104",
        "EXP-OOP-105"
      ],
      "sections": [
        {
          "id": "sec-oop-poly-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Missing Virtual Destructors & Violating Liskov Substitution",
            "ar": "أخطاء شائعة: نسيان المدمّر الافتراضي وكسر مبدأ Liskov"
          },
          "isRequired": true,
          "content": {
            "en": "In C++, always declare `virtual ~Base() = default;` on polymorphic base classes; otherwise `delete basePtr;` skips the derived class destructor and leaks resources! Also never break Liskov Substitution by throwing unexpected exceptions in subclass overrides.\n\n### Inheritance Misuse & Destruction Traps\n- Avoid inheriting just to borrow helper code when no true 'is-a' behavioral substitutability (`Liskov Substitution`) exists.\n- In C++, base classes deleted polymorphically MUST declare `virtual ~Base() = default;` to prevent subclass resource leaks.",
            "ar": "في C++ احرص على جعل مدمّر الفئة الأب `virtual` وإلا فلن يستدعى مدمّر الابن عند الحذف عبر مؤشر الأب! ولا تجعل الفئة الابنة تكسر وعود الفئة الأب (LSP).\n\n### مزالق الوراثة والهدم غير الافتراضي\n- لا تستخدم الوراثة لمجرد نسخ دوال مساعدة بل فقط عند تحقق علاقة الاستبدال السلوكي (`Liskov`).\n- في C++، أي فئة أساسية تُحذف عبر مؤشرها يجب أن تمتلك هادماً افتراضياً `virtual`."
          },
          "questions": [
            {
              "id": "q-oop-vdestructor",
              "question": {
                "en": "In C++, what risk occurs when calling `delete basePtr` on a derived heap object whose Base class lacks a `virtual` destructor?",
                "ar": "في C++، ما الخطر عند حذف كائن ابن عبر مؤشر أب بدون مدمّر افتراضي `virtual ~Base()`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Automatic promotion to singleton",
                    "ar": "يتحول الكائن إلى Singleton"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "The derived destructor never runs (undefined behavior and leaked derived resources)",
                    "ar": "لا يُستدعى مدمّر الابن فتتسرب موارده ويقع سلوك غير معرّف"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Double constructor invocation",
                    "ar": "يعاد تشغيل البناء مرتين"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Virtual destructors ensure cleanup chains start at the concrete derived type downward to base.",
                "ar": "المدمّر الافتراضي يضمن تشغيل مدمّر الابن أولاً ثم الأب."
              }
            }
          ]
        },
        {
          "id": "sec-oop-poly-summary",
          "type": "summary",
          "title": {
            "en": "Polymorphism & Contracts Summary",
            "ar": "ملخص الوراثة وتعدد الأشكال"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Code against abstractions/interfaces rather than hard-coding type switch statements.\n- Use `override` keywords to let compilers verify exact method signatures.\n- Favor shallow inheritance + clean interface composition.\n\n### Applied Exercise\nAdd a new `NotificationChannel` implementation (`PushNotifier`) into an existing list of `INotifier` handlers without changing dispatch logic.",
            "ar": "الخلاصة:\n- اعتمد على الواجهات والتجريد بدلاً من تفرعات `if` لكل نوع، واستخدم `override` و`virtual` بدقة.\n\n### تمرين تطبيقي\nأضف قناة إشعار جديدة تنفذ واجهة `INotifier` وشغّل مصفوفة مرسلين دون تعديل حلقة الإرسال."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "OOP-ABCLS-M-001",
    "OOP-PLY-H-006",
    "EXP-OOP-106",
    "EXP-OOP-108",
    "EXP-OOP-109"
  ]
})
    ]
  }),
  "concept-dm-logic": defineConcept({
    id: "concept-dm-logic",
    title: {"en":"Propositional Logic & Boolean Algebra","ar":"المنطق القضوي والجبر البوليني"},
    description: {"en":"Propositions, truth tables, logical equivalence, quantifiers, inference, and Boolean laws.","ar":"القضايا المنطقية، جداول الصدق، التكافؤ، المكممات، قواعد الاستدلال، والجبر البوليني."},
    units: [
defineUnit({
  "id": "unit-dm-propositional-logic",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Logic, Truth Tables, Quantifiers & Boolean Algebra",
    "ar": "المنطق وجداول الصدق والمكممات والجبر البوليني"
  },
  "description": {
    "en": "Formal reasoning powering conditional code, circuit gates, and SQL predicates.",
    "ar": "الاستدلال المنطقي وجداول الصدق وقوانين دي مورغان والمكممات الكلية والجزئية."
  },
  "difficulty": "beginner",
  "estimatedMinutes": 50,
  "tags": [
    "discrete-math",
    "logic",
    "truth-tables",
    "boolean-algebra",
    "quantifiers"
  ],
  "prerequisites": [],
  "objectives": {
    "en": [
      "Construct truth tables for compound expressions (`∧`, `∨`, `->`, `<->`).",
      "Apply De Morgan's Laws to negate compound expressions and quantifiers (`∀`, `∃`).",
      "Use Modus Ponens / Modus Tollens and Contrapositive equivalences accurately."
    ],
    "ar": [
      "بناء جداول الصدق للعبارات المركبة والاقتضاء `p -> q`.",
      "تطبيق قوانين دي مورغان لنفي التعبيرات والمكممات `∀` و `∃`.",
      "استخدام قواعد الاستدلال مثل Modus Tollens والمكافئات المنطقية."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "truth-table-visualizer"
  ],
  "externalReferences": [
    {
      "title": "roadmap.sh: Computer Science Discrete Math",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Discrete Math",
      "language": "en",
      "description": {
        "en": "Propositional logic foundations inside CS curricula.",
        "ar": "موقع المنطق الرياضي في مسار علوم الحاسوب."
      }
    },
    {
      "title": "MIT OCW: Logic & Proof Fundamentals",
      "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
      "type": "documentation",
      "source": "MIT OCW",
      "category": "Discrete Math",
      "language": "en",
      "description": {
        "en": "Complete MIT notes on propositions, quantifiers, and equivalence.",
        "ar": "ملاحظات MIT حول المنطق والمكممات والبراهين."
      }
    },
    {
      "title": "MDN: Logical Operators & Truth Evaluation",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators",
      "type": "documentation",
      "source": "MDN",
      "category": "Logic",
      "language": "en",
      "description": {
        "en": "De Morgan simplification and short-circuit boolean truth rules.",
        "ar": "تبسيط العبارات المنطقية والتقييم المختصر."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-dm-propositions-tables",
      "displayOrder": 1,
      "title": {
        "en": "Propositions, Implications & Truth Tables",
        "ar": "القضايا المنطقية والاقتضاء وجداول الصدق"
      },
      "description": {
        "en": "Focused session covering Propositions, Implications & Truth Tables inside Logic, Truth Tables, Quantifiers & Boolean Algebra.",
        "ar": "جلسة مركزة تغطي القضايا المنطقية والاقتضاء وجداول الصدق ضمن وحدة المنطق وجداول الصدق والمكممات والجبر البوليني."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Construct truth tables for compound expressions (`∧`, `∨`, `->`, `<->`)."
        ],
        "ar": [
          "بناء جداول الصدق للعبارات المركبة والاقتضاء `p -> q`."
        ]
      },
      "externalReferences": [
        {
          "title": "roadmap.sh: Computer Science Discrete Math",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Discrete Math",
          "language": "en",
          "description": {
            "en": "Propositional logic foundations inside CS curricula.",
            "ar": "موقع المنطق الرياضي في مسار علوم الحاسوب."
          }
        },
        {
          "title": "MIT OCW: Logic & Proof Fundamentals",
          "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
          "type": "documentation",
          "source": "MIT OCW",
          "category": "Discrete Math",
          "language": "en",
          "description": {
            "en": "Complete MIT notes on propositions, quantifiers, and equivalence.",
            "ar": "ملاحظات MIT حول المنطق والمكممات والبراهين."
          }
        },
        {
          "title": "MDN: Logical Operators & Truth Evaluation",
          "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators",
          "type": "documentation",
          "source": "MDN",
          "category": "Logic",
          "language": "en",
          "description": {
            "en": "De Morgan simplification and short-circuit boolean truth rules.",
            "ar": "تبسيط العبارات المنطقية والتقييم المختصر."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DM-PROP-E-001",
        "DM-LOG-E-002",
        "DM-OP-E-001",
        "DM-TT-E-001",
        "DM-RELP-M-001",
        "DM-GPROP-E-001",
        "PRE-BIT-E-005"
      ],
      "sections": [
        {
          "id": "sec-dm-log-theory",
          "type": "theory",
          "title": {
            "en": "Implication, Equivalence & Quantifier Negation",
            "ar": "الاقتضاء والتكافؤ ونفي المكممات"
          },
          "isRequired": true,
          "content": {
            "en": "Logic formalizes software correctness:\n• `p -> q` is False ONLY when `p=T` and `q=F`, logically equivalent to its contrapositive `¬q -> ¬p`.\n• Quantifiers: `∀x P(x)` ('for every x') negates to `∃x ¬P(x)` ('there exists a counterexample where P fails').\n• Boolean Absorption & De Morgan laws simplify bloated hardware circuits and nested `if` conditions cleanly.\n\n### Truth Tables, Implications & De Morgan Equivalence\n- Implication `p -> q` is FALSE strictly when premise `p` is TRUE and conclusion `q` is FALSE (`!(p && !q)`).\n- Contrapositive `!q -> !p` is ALWAYS truth-equivalent to `p -> q`, making proofs easier when negations simplify expressions cleanly.",
            "ar": "المنطق هو لغة إثبات صحة الخوارزميات:\n• العبارة `p -> q` تخطئ فقط عند `p=True, q=False` وتكافئ `¬q -> ¬p`.\n• نفي التعميم الكلي `∀x P(x)` هو وجود مثال واحد ينقضه `∃x ¬P(x)`.\n• تساعد قوانين دي مورغان والامتصاص في تبسيط الشروط والدوائر المنطقية.\n\n### جداول الصواب، الشرط المنطقي، وقانون دي مورغان\n- العبارة `p -> q` خاطئة فقط عندما يصدق الفرض `p` وتكذب النتيجة `q`.\n- المعكوس الإيجابي `!q -> !p` يكافئ دائماً العبارة الأصلية ويفيد في البراهين وتبسيط الشروط."
          },
          "questions": [
            {
              "id": "q-dm-contrapos",
              "question": {
                "en": "If statement `If (fileExists -> canRead)` is True, which statement MUST also be True?",
                "ar": "إذا كانت العبارة `If (fileExists -> canRead)` صائبة، فأي عبارة تصح معها بالضرورة؟"
              },
              "options": [
                {
                  "id": "inv",
                  "text": {
                    "en": "If (!fileExists -> !canRead): the Inverse",
                    "ar": "المعكوس !fileExists -> !canRead"
                  }
                },
                {
                  "id": "cp",
                  "text": {
                    "en": "If (!canRead -> !fileExists): the Contrapositive",
                    "ar": "If (!canRead -> !fileExists): المعاكس الإيجابي"
                  }
                },
                {
                  "id": "conv",
                  "text": {
                    "en": "If (canRead -> fileExists): the Converse",
                    "ar": "العكس canRead -> fileExists"
                  }
                }
              ],
              "correctAnswerId": "cp",
              "explanation": {
                "en": "An implication and its contrapositive always share identical truth tables, whereas converse and inverse are distinct.",
                "ar": "الاقتضاء يكافئ معاكسه الإيجابي دائماً في جميع حالات الصدق."
              }
            }
          ]
        },
        {
          "id": "sec-dm-log-mechanics",
          "type": "theory",
          "title": {
            "en": "De Morgan's Laws, Contrapositives & Predicate Negation",
            "ar": "قوانين دي مورغان والمعكوس المضاد ونفي المكممات"
          },
          "isRequired": true,
          "content": {
            "en": "Discrete logic powers SQL predicates, compiler optimizers, and proof techniques:\n\n1. Implication Equivalence: `P -> Q` equals `(!P || Q)`, and its Contrapositive `!Q -> !P` ALWAYS preserves identical truth value (unlike Converse `Q -> P`!).\n2. De Morgan's Laws: `!(P && Q) <=> (!P || !Q)` and `!(P || Q) <=> (!P && !Q)`.\n3. Negating Quantifiers: `!(For all x, P(x)) <=> There exists x such that !P(x)`! One single failing counterexample disproves a universal claim.",
            "ar": "المنطق الرياضي يحكم صياغة الشروط المعقدة وقواعد الإثبات:\n\n1. الاقتضاء `P -> Q` يكافئ `(!P || Q)` ومعكوسه المضاد `!Q -> !P` صحيح دائماً عندما يصح الأصل.\n2. قوانين دي مورغان: نفي `&&` يحوّلها إلى `||` مع نفي الطرفين، والعكس بالعكس.\n3. نفي المكممات: لنفي عبارة \"لكل العناصر x تتحقق الصفة\" يكفي وجود عنصر واحد فقط ينقضها (مثال مضاد)."
          },
          "questions": [
            {
              "id": "q-dm-contrapositive",
              "question": {
                "en": "Which statement is ALWAYS logically equivalent to the implication `P -> Q` ('If user is Admin, then Access is granted')?",
                "ar": "أي عبارة تكافئ منطقياً دائماً جملة الاقتضاء `P -> Q`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Q -> P (Converse)",
                    "ar": "Q -> P (العكس)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "!Q -> !P (Contrapositive: If Access is denied, user is NOT Admin)",
                    "ar": "!Q -> !P (المعكوس المضاد: إذا رُفض الوصول فالمستخدم ليس Admin)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "!P -> !Q (Inverse)",
                    "ar": "!P -> !Q (المعكوس)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "The contrapositive `!Q -> !P` shares the exact same truth table across all combinations as `P -> Q`.",
                "ar": "المعكوس المضاد `!Q -> !P` يطابق تماماً جدول صدق الاقتضاء الأصلي في كل الحالات."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-dm-quantifiers-predicates",
      "displayOrder": 2,
      "title": {
        "en": "Predicates, Universal & Existential Quantifiers",
        "ar": "المحمولات المنطقية والمكممات الكلية والجزئية"
      },
      "description": {
        "en": "Focused session covering Predicates, Universal & Existential Quantifiers inside Logic, Truth Tables, Quantifiers & Boolean Algebra.",
        "ar": "جلسة مركزة تغطي المحمولات المنطقية والمكممات الكلية والجزئية ضمن وحدة المنطق وجداول الصدق والمكممات والجبر البوليني."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Apply De Morgan's Laws to negate compound expressions and quantifiers (`∀`, `∃`)."
        ],
        "ar": [
          "تطبيق قوانين دي مورغان لنفي التعبيرات والمكممات `∀` و `∃`."
        ]
      },
      "assessmentQuestionIds": [
        "DM-PRED-E-001",
        "DM-LOG-E-006",
        "DM-QUANT-M-001",
        "DM-LOG-M-003",
        "EXP-DML-103"
      ],
      "sections": [
        {
          "id": "sec-dm-log-code",
          "type": "code",
          "title": {
            "en": "De Morgan's Simplification in Real Code",
            "ar": "تبسيط الشروط البرمجية بقوانين دي مورغان"
          },
          "isRequired": true,
          "content": {
            "en": "### De Morgan Refactoring in Production Conditions\n- Simplifying `!(age >= 18 && hasTicket)` -> `age < 18 || !hasTicket` removes confusing outer negation.\n- Test equivalence across all `(p, q)` combinations directly in **Live JS Sandbox**.",
            "ar": "### تبسيط الشروط البرمجية بقوانين المنطق\n- تحويل `!(age >= 18 && hasTicket)` إلى `age < 18 || !hasTicket` يزيل النفي المربك.\n- اختبر تطابق الجداول في **Live JS Sandbox** عبر 4 حالات."
          },
          "codeLanguage": "ts",
          "codeExplanation": {
            "en": "De Morgan transforms negated conjunctions directly into readable guard conditions.",
            "ar": "تطبيق دي مورغان يحول النفي المركب المعقد إلى شرط واضح سهل القراءة."
          },
          "expectedOutput": "Both expressions produce identical booleans across all inputs",
          "questions": [
            {
              "id": "q-dm-demorgan-code",
              "question": {
                "en": "Which condition simplifies `!(isGuest || isBanned)` identically using De Morgan's Law?",
                "ar": "أي تعبير يساوي منطقياً `!(isGuest || isBanned)` حسب قانون دي مورغان؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "isGuest && isBanned",
                    "ar": "isGuest && isBanned"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "!isGuest || !isBanned",
                    "ar": "!isGuest || !isBanned"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "!isGuest && !isBanned",
                    "ar": "!isGuest && !isBanned"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Negating OR converts it to AND across negated operands: `!A && !B`.",
                "ar": "توزيع النفي يقلب علامة OR إلى AND: `!isGuest && !isBanned`."
              }
            }
          ]
        },
        {
          "id": "sec-dm-log-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Propositional Logic & Truth Table Lab",
            "ar": "مختبر جداول الصدق والبوابات المنطقية"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Boolean Gates & Logical Predicates\nTest combinations of `P` and `Q` inputs across `AND`, `OR`, `XOR`, `NAND`, and `Implication (P -> Q)` truth rows.\n\n**Experiments to Run:**\n1. Verify that `P -> Q` is FALSE strictly when `P = true` and `Q = false`.\n2. Compare `!(P && Q)` vs `!P || !Q` (De Morgan's Law) across all 4 truth combinations.\n3. Note that `P XOR Q` outputs TRUE exclusively when inputs differ.",
            "ar": "### المعمل التفاعلي: البوابات المنطقية وجداول الصواب\nاختبر مدخلات `P` و `Q` مع عمليات `AND` و `OR` و `XOR` و `Implication`.\n\n**تجارب مقترحة:**\n1. تحقق من أن العبارة الشرطية `P -> Q` تخطئ فقط عندما `P = true` و `Q = false`.\n2. قارن `!(P && Q)` مع `!P || !Q` لتأكيد قانون دي مورغان.\n3. لاحظ أن `XOR` تكون صائبة فقط عند اختلاف الطرفين."
          },
          "interactiveModuleId": "truth-table-visualizer"
        }
      ]
    },
    {
      "id": "sess-dm-boolean-inference",
      "displayOrder": 3,
      "title": {
        "en": "Boolean Laws & Rules of Logical Inference",
        "ar": "قوانين الجبر البوليني وقواعد الاستدلال"
      },
      "description": {
        "en": "Focused session covering Boolean Laws & Rules of Logical Inference inside Logic, Truth Tables, Quantifiers & Boolean Algebra.",
        "ar": "جلسة مركزة تغطي قوانين الجبر البوليني وقواعد الاستدلال ضمن وحدة المنطق وجداول الصدق والمكممات والجبر البوليني."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Use Modus Ponens / Modus Tollens and Contrapositive equivalences accurately."
        ],
        "ar": [
          "استخدام قواعد الاستدلال مثل Modus Tollens والمكافئات المنطقية."
        ]
      },
      "assessmentQuestionIds": [
        "DM-EQUIV-M-001",
        "DM-LOG-H-005",
        "DM-INF-M-001",
        "DM-EQREL-M-001",
        "DM-SET-E-006",
        "DM-BOOL-E-001",
        "DM-LOG-M-004"
      ],
      "sections": [
        {
          "id": "sec-dm-log-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Confusing Implication with Converse & Vacuum Truth",
            "ar": "أخطاء شائعة: الخلط بين الاقتضاء ومعكوسه"
          },
          "isRequired": true,
          "content": {
            "en": "Note two surprises in formal logic: First, `False -> Anything` evaluates to `True` (vacuously true)! Second, `P -> Q` never guarantees `Q -> P`: every square is a rectangle, yet not every rectangle is a square.\n\n### Reasoning & Quantifier Mistakes\n- Never confuse an implication `p -> q` with its converse `q -> p` (if it rains, ground is wet != if ground is wet, it rained).\n- Negating `Exists x P(x)` becomes `For all x !P(x)`, NOT `Exists x !P(x)`.",
            "ar": "انتبه لقاعدتين دقيقتين: العبارة `False -> True/False` تكون صادقة منطقياً (Vacuously True)، كما أن صحة `P -> Q` لا تعني أبداً صحة العكس `Q -> P`.\n\n### مغالطات المنطق والمكممات\n- لا تخلط بين العبارة الشرطية وعكسها (`q -> p` لا يكافئ `p -> q`).\n- نفي عبارة الوجود (`يوجد x`) هو نفي كلي (`لكل x لا يتحقق الشرط`)."
          },
          "questions": [
            {
              "id": "q-dm-vacuous",
              "question": {
                "en": "In formal propositional logic, when `P` is False and `Q` is True, what is the truth value of `P -> Q`?",
                "ar": "في المنطق الصوري، عندما تكون `P = False` و`Q = True`، ما قيمة صدق العبارة `P -> Q`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "True (an implication is only False when True implies False)",
                    "ar": "True (الاقتضاء لا يكذب إلا إذا كان المقدم صادقاً والتالي كاذباً)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "False",
                    "ar": "False"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Undefined",
                    "ar": "غير معرّف"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Only `True -> False` breaks the conditional promise; false premises always yield True.",
                "ar": "الاقتضاء يكون خاطئاً فقط في حالة واحدة وهي `True -> False`."
              }
            }
          ]
        },
        {
          "id": "sec-dm-propositional-logic-summary",
          "type": "summary",
          "title": {
            "en": "Logic, Truth Tables, Quantifiers & Boolean Algebra: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: المنطق وجداول الصدق والمكممات والجبر البوليني"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Construct truth tables for compound expressions (`∧`, `∨`, `->`, `<->`).\n- Apply De Morgan's Laws to negate compound expressions and quantifiers (`∀`, `∃`).\n- Use Modus Ponens / Modus Tollens and Contrapositive equivalences accurately.\n\n### Interactive Logic Lab Check\nOpen the **Boolean Truth Table Visualizer** below and verify equivalence between `P -> Q`, `!P || Q`, and `!Q -> !P` row by row.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- بناء جداول الصدق للعبارات المركبة والاقتضاء `p -> q`.\n- تطبيق قوانين دي مورغان لنفي التعبيرات والمكممات `∀` و `∃`.\n- استخدام قواعد الاستدلال مثل Modus Tollens والمكافئات المنطقية.\n\n### تمرين جدول الصواب التفاعلي\nافتح **محاكي جداول الصواب** بالأسفل وتحقق سطراً بسطر من تطابق `P -> Q` مع `!Q -> !P`."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DM-BSIMP-M-001",
    "EXP-DML-101",
    "EXP-DML-102"
  ]
})
    ]
  }),
  "concept-dm-sets-proofs": defineConcept({
    id: "concept-dm-sets-proofs",
    title: {"en":"Sets, Relations, Functions & Proofs","ar":"المجموعات والعلاقات والدوال والبراهين"},
    description: {"en":"Set operations, power sets, equivalence relations, posets, bijections, contradiction, and induction.","ar":"المجموعات ومجموعات القوى، علاقات التكافؤ والترتيب، الدوال التقابلية، وبراهين التناقض والاستقراء."},
    units: [
defineUnit({
  "id": "unit-dm-sets-relations-proofs",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Sets, Equivalence Relations, Bijections & Induction",
    "ar": "المجموعات والعلاقات والتقابل والاستقراء الرياضي"
  },
  "description": {
    "en": "Discrete mathematical structures underpinning hashes, relational DBs, DAG posets, and algorithm correctness proofs.",
    "ar": "المجموعات والجداء الديكارتي وعلاقات التكافؤ والترتيب والدوال العكسية وأساليب البرهان."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 55,
  "tags": [
    "discrete-math",
    "sets",
    "relations",
    "functions",
    "proofs"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-dm-propositional-logic"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Compute union, intersection, difference, Cartesian products, and 2^N power sets.",
      "Classify relations as Equivalence Relations (partitions) vs Partial Orders (DAGs).",
      "Identify Injective, Surjective, and Bijective mappings and write Mathematical Induction proofs."
    ],
    "ar": [
      "حساب عمليات المجموعات والجداء الديكارتي ومجموعة القوى 2^N.",
      "التفريق بين علاقات التكافؤ وعلاقات الترتيب الجزئي (أساس DAG).",
      "تمييز الدوال المتباينة والغامرة والتقابلية، وكتابة براهين الاستقراء الرياضي."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "MIT OCW: Mathematics for Computer Science",
      "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
      "type": "documentation",
      "source": "MIT OCW",
      "category": "Discrete Mathematics",
      "language": "en",
      "description": {
        "en": "Classic proofs, sets, induction, and graph theory textbook.",
        "ar": "مرجع MIT الشامل في الرياضيات لعلوم الحاسوب."
      }
    },
    {
      "title": "roadmap.sh: Discrete Mathematics Core",
      "url": "https://roadmap.sh/computer-science",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Discrete Math",
      "language": "en",
      "description": {
        "en": "Sets, relations, graphs, and inductive proofs in CS.",
        "ar": "المجموعات والعلاقات والاستقراء الرياضي."
      }
    },
    {
      "title": "CSES Problem Set: Proof-Driven Combinatorics",
      "url": "https://cses.fi/problemset/",
      "type": "cp_platform",
      "source": "CSES",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Algorithmic exercises built on bijections and induction.",
        "ar": "تمارين عملية تعتمد على البراهين والعلاقات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-dm-sets-operations",
      "displayOrder": 1,
      "title": {
        "en": "Set Algebra, Power Sets & Cartesian Products",
        "ar": "جبر المجموعات ومجموعة القوى والجداء الديكارتي"
      },
      "description": {
        "en": "Focused session covering Set Algebra, Power Sets & Cartesian Products inside Sets, Equivalence Relations, Bijections & Induction.",
        "ar": "جلسة مركزة تغطي جبر المجموعات ومجموعة القوى والجداء الديكارتي ضمن وحدة المجموعات والعلاقات والتقابل والاستقراء الرياضي."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compute union, intersection, difference, Cartesian products, and 2^N power sets."
        ],
        "ar": [
          "حساب عمليات المجموعات والجداء الديكارتي ومجموعة القوى 2^N."
        ]
      },
      "externalReferences": [
        {
          "title": "MIT OCW: Mathematics for Computer Science",
          "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
          "type": "documentation",
          "source": "MIT OCW",
          "category": "Discrete Mathematics",
          "language": "en",
          "description": {
            "en": "Classic proofs, sets, induction, and graph theory textbook.",
            "ar": "مرجع MIT الشامل في الرياضيات لعلوم الحاسوب."
          }
        },
        {
          "title": "roadmap.sh: Discrete Mathematics Core",
          "url": "https://roadmap.sh/computer-science",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Discrete Math",
          "language": "en",
          "description": {
            "en": "Sets, relations, graphs, and inductive proofs in CS.",
            "ar": "المجموعات والعلاقات والاستقراء الرياضي."
          }
        },
        {
          "title": "CSES Problem Set: Proof-Driven Combinatorics",
          "url": "https://cses.fi/problemset/",
          "type": "cp_platform",
          "source": "CSES",
          "category": "Practice",
          "language": "en",
          "description": {
            "en": "Algorithmic exercises built on bijections and induction.",
            "ar": "تمارين عملية تعتمد على البراهين والعلاقات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DM-SET-E-001",
        "DM-SETOP-E-001",
        "DM-SET-E-002",
        "DM-SUB-E-001",
        "DM-PSET-M-001",
        "DM-SET-M-004"
      ],
      "sections": [
        {
          "id": "sec-dm-set-theory",
          "type": "theory",
          "title": {
            "en": "From Sets & Relations to Proof by Induction",
            "ar": "من المجموعات والعلاقات إلى البرهان بالاستقراء"
          },
          "isRequired": true,
          "content": {
            "en": "• Sets & Power Sets: For |A| = N elements, P(A) has 2^N subsets (exactly what bitmask subsets enumerate).\n• Relations: Reflexive + Symmetric + Transitive = Equivalence Relation (DSU components); Reflexive + Antisymmetric + Transitive = Partial Order (prerequisite graphs).\n• Functions: Bijective = Injective (no collisions) + Surjective (full codomain coverage) <=> Invertible!\n• Proofs: Contrapositive (`¬Q -> ¬P`), Contradiction, Weak Induction (`P(b)` + `P(k) -> P(k+1)`), and Strong Induction (divide-and-conquer correctness).\n\n### Sets, Equivalence Partitions & Mathematical Induction\n- Power set `P(S)` of an `n`-element set has cardinality `2^n` because each element independently has 2 choices (in or out).\n- Equivalence relations require **Reflexive**, **Symmetric**, and **Transitive** rules, partitioning a set cleanly into disjoint equivalence classes (e.g., Disjoint Set Union!).\n- Induction proves `P(n)` cleanly via Base Case `P(0)` + Inductive Step `(P(k) -> P(k+1))`.",
            "ar": "• المجموعات: مجموعة القوى P(A) تضم 2^N مجموعة جزئية.\n• العلاقات: علاقة التكافؤ تقسم المجموعة لأقسام منفصلة، والترتيب الجزئي يمثل التبعيات غير الدورية.\n• التقابل (Bijection): يجمع التباين والغمر معاً وهو شرط وجود الدالة العكسية.\n• البراهين: التناقض والمعاكس الإيجابي والاستقراء الضعيف والقوي لإثبات صحة الخوارزميات.\n\n### المجموعات، علاقات التكافؤ، والاستقراء الرياضي\n- مجموعة القوى لمجموعة بحجم `n` تحوي `2^n` مجموعة جزئية لأن لكل عنصر خيارين (موجود أو مستبعد).\n- علاقة التكافؤ (انعكاسية، تماثلية، متعدية) تقسم المجموعة لفئات منفصلة مثل هيكل DSU.\n- البرهان بالاستقراء يثبت قاعدة البداية ثم يثبت انتقال الصدق من `k` إلى `k+1`."
          },
          "questions": [
            {
              "id": "q-dm-ind-need",
              "question": {
                "en": "To prove correctness of recursive Binary Search across arbitrary subarray size N, why do we use Strong Induction?",
                "ar": "لإثبات صحة خوارزمية البحث الثنائي على أي مصفوفة بحجم N، لماذا نعتمد على الاستقراء القوي (Strong Induction)؟"
              },
              "options": [
                {
                  "id": "emp",
                  "text": {
                    "en": "Because the base case N=1 can be skipped",
                    "ar": "لتخطي حالة الأساس"
                  }
                },
                {
                  "id": "hash",
                  "text": {
                    "en": "To prove O(1) hashing",
                    "ar": "لإثبات التجزئة"
                  }
                },
                {
                  "id": "si",
                  "text": {
                    "en": "Because dividing N cuts subproblems to size ⌊N/2⌋ (an arbitrary smaller size < N, not simply N - 1)",
                    "ar": "لأن تقسيم المصفوفة يقلص الحجم إلى النصف ⌊N/2⌋ وليس مجرد N - 1، لذا نحتاج فرضية الصحة لكل الأحجام الأصغر"
                  }
                }
              ],
              "correctAnswerId": "si",
              "explanation": {
                "en": "Strong Induction assumes P(m) for every 1 <= m < N, directly empowering recursion on half-sizes.",
                "ar": "يفترض الاستقراء القوي الصحة لكل قيمة أصغر من N، مما يناسب خوارزميات التنصيف وتقسيم المسألة."
              }
            }
          ]
        },
        {
          "id": "sec-dm-set-mechanics",
          "type": "theory",
          "title": {
            "en": "Equivalence Relations, Functions & Mathematical Induction",
            "ar": "علاقات التكافؤ والدوال والإثبات بالاستقراء الرياضي"
          },
          "isRequired": true,
          "content": {
            "en": "Discrete structures formalize relationships between collections cleanly:\n\n1. Equivalence Relations: Require Reflexivity (`a ~ a`), Symmetry (`a ~ b => b ~ a`), and Transitivity (`a ~ b && b ~ c => a ~ c`), partitioning items cleanly into disjoint sets (the core basis of DSU / Union-Find!).\n2. Injective vs Surjective vs Bijective Functions: A bijection is one-to-one AND onto, guaranteeing an exact inverse mapping.\n3. Mathematical Induction: Prove `P(base)` directly, then prove `P(k) -> P(k+1)` (or Strong Induction assuming all `<= k`), establishing truth for every `n >= base`.\n\n### Sets, Equivalence Partitions & Mathematical Induction\n- Power set `P(S)` of an `n`-element set has cardinality `2^n` because each element independently has 2 choices (in or out).\n- Equivalence relations require **Reflexive**, **Symmetric**, and **Transitive** rules, partitioning a set cleanly into disjoint equivalence classes (e.g., Disjoint Set Union!).\n- Induction proves `P(n)` cleanly via Base Case `P(0)` + Inductive Step `(P(k) -> P(k+1))`.",
            "ar": "الرياضيات المتقطعة تؤسس هياكل البيانات والخوارزميات:\n\n1. علاقات التكافؤ (انعكاسية، متماثلة، متعدية): تقسم المجموعات إلى فئات منفصلة وهي الأساس النظري لبنية Union-Find (DSU).\n2. الدالة المتقابلة (Bijection): تحقق التباين والشمول معاً مما يضمن وجود معكوس فريد.\n3. الاستقراء الرياضي: إثبات حالة الأساس ثم إثبات خطوة الانتقال من `k` إلى `k+1` لتعميم البرهان على ما لا نهاية.\n\n### المجموعات، علاقات التكافؤ، والاستقراء الرياضي\n- مجموعة القوى لمجموعة بحجم `n` تحوي `2^n` مجموعة جزئية لأن لكل عنصر خيارين (موجود أو مستبعد).\n- علاقة التكافؤ (انعكاسية، تماثلية، متعدية) تقسم المجموعة لفئات منفصلة مثل هيكل DSU.\n- البرهان بالاستقراء يثبت قاعدة البداية ثم يثبت انتقال الصدق من `k` إلى `k+1`."
          },
          "questions": [
            {
              "id": "q-dm-equiv",
              "question": {
                "en": "Which three properties must a relation satisfy to be an Equivalence Relation?",
                "ar": "ما الشروط الثلاثة الواجب توافرها لتكون العلاقة علاقة تكافؤ (Equivalence Relation)؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Commutative, Associative, Distributive",
                    "ar": "التبديل والتجميع والتوزيع"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Reflexive, Symmetric, and Transitive",
                    "ar": "الانعكاس والتماثل والتعدي (Reflexive, Symmetric, Transitive)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Injective and Binary",
                    "ar": "الأحادية والثنائية"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Reflexivity, symmetry, and transitivity partition any domain into clean disjoint equivalence classes.",
                "ar": "تحقق هذه الخواص الثلاث يضمن تقسيم المجموعة إلى فئات تكافؤ متفصلة تماماً."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-dm-relations-functions",
      "displayOrder": 2,
      "title": {
        "en": "Equivalence Relations, Orders & Bijective Functions",
        "ar": "علاقات التكافؤ والترتيب والدوال التقابلية"
      },
      "description": {
        "en": "Focused session covering Equivalence Relations, Orders & Bijective Functions inside Sets, Equivalence Relations, Bijections & Induction.",
        "ar": "جلسة مركزة تغطي علاقات التكافؤ والترتيب والدوال التقابلية ضمن وحدة المجموعات والعلاقات والتقابل والاستقراء الرياضي."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Classify relations as Equivalence Relations (partitions) vs Partial Orders (DAGs)."
        ],
        "ar": [
          "التفريق بين علاقات التكافؤ وعلاقات الترتيب الجزئي (أساس DAG)."
        ]
      },
      "assessmentQuestionIds": [
        "DM-PART-M-001",
        "DM-BIJ-M-001",
        "DM-SET-M-003",
        "DM-INV-E-001"
      ],
      "sections": [
        {
          "id": "sec-dm-set-code",
          "type": "code",
          "title": {
            "en": "Power Set Bitmask Enumeration in Code",
            "ar": "توليد مجموعة القوى P(A) بالتمثيل الثنائي"
          },
          "isRequired": true,
          "content": {
            "en": "### Bitmask Subset Enumeration Explained\n- Iterating `mask` from `0` to `(1 << n) - 1` generates all `2^n` subsets deterministically.\n- Port the C++ subset bitmask snippet into **Live JS Sandbox** and list all subsets of `['A', 'B', 'C']`!",
            "ar": "### تتبع توليد المجموعات بالأقنعة الثنائية\n- تكرار `mask` من `0` إلى `2^n - 1` يستخرج جميع المجموعات الفرعية بنمط منظم.\n- جرب توليد كل المجموعات الجزئية لـ `['A', 'B', 'C']` في **Live JS Sandbox**."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Each integer `mask` from `0` to `2^N - 1` maps bijectively to one unique subset in the Power Set P(A).",
            "ar": "كل رقم من 0 إلى 2^N - 1 يقابل بشكل فريد (Bijection) إحدى المجموعات الجزئية في مجموعة القوى."
          },
          "expectedOutput": "Enumerates {}, {A}, {B}, {A,B}, {C}, {A,C}, {B,C}, {A,B,C}",
          "questions": [
            {
              "id": "q-dm-pigeonhole",
              "question": {
                "en": "If 367 people sit in a room, what guarantees at least two share the same birthday?",
                "ar": "إذا تواجد 367 شخصاً في قاعة، ما المبدأ الرياضي الذي يضمن اشتراك شخصين على الأقل في نفس يوم الميلاد؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "De Morgan's Law",
                    "ar": "قانون دي مورغان"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Pigeonhole Principle (367 items > 366 distinct calendar days)",
                    "ar": "مبدأ برج الحمام Pigeonhole Principle (367 شخصاً > 366 يوماً)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Binary search monotonicity",
                    "ar": "رتابة البحث الثنائي"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Placing more items than available containers forces at least one collision.",
                "ar": "عند توزيع عناصر أكثر من عدد الصناديق، لا بد أن يستقبل صندوق واحد عنصرين على الأقل."
              }
            }
          ]
        },
        {
          "id": "sec-dm-set-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Broken Base Cases in Induction Proofs",
            "ar": "أخطاء شائعة: نسيان خطوة الأساس في الاستقراء الرياضي"
          },
          "isRequired": true,
          "content": {
            "en": "Proving `P(k) -> P(k+1)` alone without verifying `P(base)` proves nothing! For example, `k = k + 1` satisfies `k+1 = k+2`, yet never holds for any real starting case. Also check edge cases like `k = 1 -> k = 2` where base behavior shifts.\n\n### Classic Proof Fallacies\n- Checking inductive step `P(k) -> P(k+1)` WITHOUT verifying a concrete Base Case proves nothing (`n = n + 1` fails base!).\n- Remember a relation `<=` is anti-symmetric, NOT symmetric, so it is a partial order rather than an equivalence relation.",
            "ar": "إثبات الخطوة الاستقرائية وحدها بدون التحقق من حالة الأساس لا قيمة له وقد يؤدي لنتائج مغلوطة.\n\n### أخطاء شائعة في البراهين والعلاقات\n- إهمال التحقق من حالة البداية في الاستقراء يجعل البرهان باطلاً ولو صح الانتقال.\n- علاقة الترتيب `<=` ليست تماثلية فلا تعد علاقة تكافؤ."
          },
          "questions": [
            {
              "id": "q-dm-induction-base",
              "question": {
                "en": "Why does proving `P(k) -> P(k+1)` fail to establish `P(n)` when `P(1)` itself is false?",
                "ar": "لماذا يفشل برهان الاستقراء حتى مع صحة `P(k) -> P(k+1)` إذا كانت حالة الأساس `P(1)` خاطئة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Without a true starting domino `P(1)`, the chain of implications never triggers",
                    "ar": "لأن سلسلة الدومينو لا تبدأ بالسقوط أصلاً دون تحقق أول حالة أساس صحيحة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Induction only works on even integers",
                    "ar": "لأن الاستقراء للأعداد الزوجية فقط"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Strong induction removes base cases",
                    "ar": "لأن الاستقراء القوي يلغي حالة الأساس"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Truth must start at a verified base before induction propagates across all subsequent integers.",
                "ar": "الاقتضاء يضمن انتقال الصدق فقط، ولا يخلق الصدق إذا غاب الأساس."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-dm-proof-techniques",
      "displayOrder": 3,
      "title": {
        "en": "Direct, Contrapositive, Contradiction & Induction Proofs",
        "ar": "طرق البرهان المباشر وبالتناقض والاستقراء الرياضي"
      },
      "description": {
        "en": "Focused session covering Direct, Contrapositive, Contradiction & Induction Proofs inside Sets, Equivalence Relations, Bijections & Induction.",
        "ar": "جلسة مركزة تغطي طرق البرهان المباشر وبالتناقض والاستقراء الرياضي ضمن وحدة المجموعات والعلاقات والتقابل والاستقراء الرياضي."
      },
      "estimatedMinutes": 18,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Identify Injective, Surjective, and Bijective mappings and write Mathematical Induction proofs."
        ],
        "ar": [
          "تمييز الدوال المتباينة والغامرة والتقابلية، وكتابة براهين الاستقراء الرياضي."
        ]
      },
      "assessmentQuestionIds": [
        "DM-DIRP-E-001",
        "DM-CONTRA-M-001",
        "DM-CPOS-M-001",
        "DM-IND-M-001",
        "DM-SET-H-005",
        "DM-SIND-H-001"
      ],
      "sections": [
        {
          "id": "sec-dm-sets-relations-proofs-summary",
          "type": "summary",
          "title": {
            "en": "Sets, Equivalence Relations, Bijections & Induction: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: المجموعات والعلاقات والتقابل والاستقراء الرياضي"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Compute union, intersection, difference, Cartesian products, and 2^N power sets.\n- Classify relations as Equivalence Relations (partitions) vs Partial Orders (DAGs).\n- Identify Injective, Surjective, and Bijective mappings and write Mathematical Induction proofs.\n\n### Proof & Counting Challenge\nProve by induction that `1 + 2 + 4 + ... + 2^n = 2^(n + 1) - 1`, matching power-set loop step totals.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- حساب عمليات المجموعات والجداء الديكارتي ومجموعة القوى 2^N.\n- التفريق بين علاقات التكافؤ وعلاقات الترتيب الجزئي (أساس DAG).\n- تمييز الدوال المتباينة والغامرة والتقابلية، وكتابة براهين الاستقراء الرياضي.\n\n### تحدي الاستقراء الرياضي\nأثبت بالاستقراء الرياضي أن مجموع قوى 2 من `0` حتى `n` يساوي `2^(n + 1) - 1`."
          }
        },
        {
          "id": "sec-sess-dm-proof-techniques-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Direct, Contrapositive, Contradiction & Induction Proofs",
            "ar": "ملخص وتثبيت: طرق البرهان المباشر وبالتناقض والاستقراء الرياضي"
          },
          "content": {
            "en": "Core Focus - Direct, Contrapositive, Contradiction & Induction Proofs:\n\nDiscrete mathematical structures underpinning hashes, relational DBs, DAG posets, and algorithm correctness proofs.\n\nAs you master this session (Direct, Contrapositive, Contradiction & Induction Proofs), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - طرق البرهان المباشر وبالتناقض والاستقراء الرياضي:\n\nالمجموعات والجداء الديكارتي وعلاقات التكافؤ والترتيب والدوال العكسية وأساليب البرهان.\n\nلإتقان هذه الجلسة (طرق البرهان المباشر وبالتناقض والاستقراء الرياضي) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DM-EQREL-M-001",
    "DM-CART-E-001",
    "DM-RELP-M-001",
    "DM-INJ-E-001",
    "DM-SURJ-E-001",
    "DM-COMP-M-001",
    "DM-SET-E-006"
  ]
})
    ]
  }),
  "concept-dm-counting": defineConcept({
    id: "concept-dm-counting",
    title: {"en":"Counting, Combinatorics & Recurrences","ar":"العدّ والتوافيق والعلاقات التكرارية"},
    description: {"en":"Permutations, combinations, Pigeonhole principle, inclusion-exclusion, and solving recurrence relations.","ar":"مبادئ العدّ، التباديل والتوافيق، مبدأ برج الحمام، وحل العلاقات التكرارية."},
    units: [
defineUnit({
  "id": "unit-dm-counting-recurrences",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Counting Rules, Combinatorics & Recurrences (Shared)",
    "ar": "التوافيق والتباديل والعلاقات التكرارية (مشترك)"
  },
  "description": {
    "en": "Sum/Product rules, nPr vs nCr, Pigeonhole Principle, Inclusion-Exclusion, and Master Theorem intuition.",
    "ar": "قواعد الجمع والضرب، التباديل والتوافيق، برج الحمام، التضمين والاستبعاد، وتحليل التكرار."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "discrete-math",
    "counting",
    "combinatorics",
    "recurrence",
    "cp"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-dm-sets-relations-proofs"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Decide accurately when to multiply choices (Product Rule), count ordered Permutations P(n,r), or unordered Combinations C(n,r).",
      "Apply Pigeonhole Principle and Inclusion-Exclusion to algorithmic collision/counting problems.",
      "Solve `T(n) = aT(n/b) + f(n)` recurrences via Master Theorem intuition."
    ],
    "ar": [
      "الاختيار الصحيح بين التباديل (الترتيب مهم) والتوافيق (الترتيب غير مهم).",
      "تطبيق مبدأ برج الحمام ومبدأ التضمين والاستبعاد.",
      "تحليل العلاقات التكرارية لخوارزميات فرق تسد."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Binomial Coefficients & Recurrences",
      "url": "https://cp-algorithms.com/combinatorics/binomial-coefficients.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Combinatorics",
      "language": "en",
      "description": {
        "en": "Pascal triangle, multiplicative nCr, and modular inverses.",
        "ar": "حساب التوافيق بكفاءة وبدون أخطاء فيضان."
      }
    },
    {
      "title": "USACO Guide: Combinatorics & Modular Math",
      "url": "https://usaco.guide/gold/divisibility",
      "type": "article",
      "source": "USACO Guide",
      "category": "Combinatorics",
      "language": "en",
      "description": {
        "en": "Counting combinations mod prime and solving recurrences cleanly.",
        "ar": "تطبيقات التوافيق والعلاقات التكرارية."
      }
    },
    {
      "title": "MIT OCW: Counting Rules & Recurrences",
      "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
      "type": "documentation",
      "source": "MIT OCW",
      "category": "Math",
      "language": "en",
      "description": {
        "en": "Permutations, generating recurrences, and Master Theorem.",
        "ar": "التباديل والتوافيق ونظرية ماستر."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-dm-sum-product-perm-comb",
      "displayOrder": 1,
      "title": {
        "en": "Counting Principles, Permutations & Combinations",
        "ar": "مبادئ العد والتباديل والتوافيق"
      },
      "description": {
        "en": "Focused session covering Counting Principles, Permutations & Combinations inside Counting Rules, Combinatorics & Recurrences (Shared).",
        "ar": "جلسة مركزة تغطي مبادئ العد والتباديل والتوافيق ضمن وحدة التوافيق والتباديل والعلاقات التكرارية (مشترك)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Decide accurately when to multiply choices (Product Rule), count ordered Permutations P(n,r), or unordered Combinations C(n,r)."
        ],
        "ar": [
          "الاختيار الصحيح بين التباديل (الترتيب مهم) والتوافيق (الترتيب غير مهم)."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Binomial Coefficients & Recurrences",
          "url": "https://cp-algorithms.com/combinatorics/binomial-coefficients.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Combinatorics",
          "language": "en",
          "description": {
            "en": "Pascal triangle, multiplicative nCr, and modular inverses.",
            "ar": "حساب التوافيق بكفاءة وبدون أخطاء فيضان."
          }
        },
        {
          "title": "USACO Guide: Combinatorics & Modular Math",
          "url": "https://usaco.guide/gold/divisibility",
          "type": "article",
          "source": "USACO Guide",
          "category": "Combinatorics",
          "language": "en",
          "description": {
            "en": "Counting combinations mod prime and solving recurrences cleanly.",
            "ar": "تطبيقات التوافيق والعلاقات التكرارية."
          }
        },
        {
          "title": "MIT OCW: Counting Rules & Recurrences",
          "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
          "type": "documentation",
          "source": "MIT OCW",
          "category": "Math",
          "language": "en",
          "description": {
            "en": "Permutations, generating recurrences, and Master Theorem.",
            "ar": "التباديل والتوافيق ونظرية ماستر."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DM-CART-E-001",
        "DM-INJ-E-001",
        "DM-SURJ-E-001",
        "DM-COMP-M-001",
        "DM-SUMR-E-001",
        "DM-PRODR-E-001",
        "DM-CNT-E-002",
        "DM-PERM-E-001",
        "DM-COMB-E-001",
        "DM-CNT-M-003",
        "DM-GPATH-E-001",
        "DM-GCYC-M-001",
        "DM-GTREE-E-001",
        "DM-BIP-M-001",
        "DM-GCONN-M-001",
        "DM-BSIMP-M-001",
        "EXP-DML-101"
      ],
      "sections": [
        {
          "id": "sec-dm-cnt-theory",
          "type": "theory",
          "title": {
            "en": "Permutations, Combinations & Recurrence Trees",
            "ar": "التباديل والتوافيق وأشجار التكرار"
          },
          "isRequired": true,
          "content": {
            "en": "• Permutations `P(n, r) = n! / (n-r)!` count ORDERED selections; Combinations `C(n, r) = n! / (r!(n-r)!)` count UNORDERED subsets.\n• Pigeonhole Principle guarantees if >K items enter K buckets, >=1 bucket holds >=2 items (why lossless compression cannot shrink EVERY file!).\n• Recurrences: `T(n) = T(n/2) + 1 -> Θ(log n)`, while `T(n) = 2T(n/2) + n -> Θ(n log n)` by Master Theorem.\n\n### Combinatorics & Master Theorem Recurrences\n- Order matters (Permutations): `P(n, k) = n! / (n - k)!`. Order ignored (Combinations): `C(n, k) = n! / (k!(n - k)!)`.\n- Master Theorem on Divide & Conquer `T(n) = a T(n/b) + O(n^d)`: Binary Search (`a=1, b=2, d=0 -> O(log n)`), Merge Sort (`a=2, b=2, d=1 -> O(n log n)`).",
            "ar": "• التباديل للترتيب المهم والتوافيق للمجموعات دون ترتيب.\n• مبدأ برج الحمام يفسر حتمية التصادمات في جداول التجزئة واستحالة ضغط جميع الملفات بلا فقدان.\n• تحليل التكرار يعطينا تعقيد خوارزميات البحث والفرز.\n\n### قواعد العد والعلاقات التكرارية\n- عندما يهم الترتيب نستخدم التباديل `P(n, k)`، وعندما لا يهم نستخدم التوافيق `C(n, k)`.\n- باستخدام مبرهنة ماستر لعلاقات التقسيم: البحث الثنائي يعطي `O(log n)` بينما Merge Sort يعطي `O(n log n)`."
          },
          "questions": [
            {
              "id": "q-dm-ncr",
              "question": {
                "en": "If a 2-sum problem checks every pair (i < j) in an array of size N, how many pairs exist?",
                "ar": "كم عدداً أزواج الفهارس (i < j) الممكنة في مصفوفة طولها N؟"
              },
              "options": [
                {
                  "id": "nfact",
                  "text": {
                    "en": "N!",
                    "ar": "N!"
                  }
                },
                {
                  "id": "c2",
                  "text": {
                    "en": "C(N, 2) = N·(N - 1) / 2",
                    "ar": "C(N, 2) = N·(N - 1) / 2"
                  }
                },
                {
                  "id": "n2",
                  "text": {
                    "en": "2^N",
                    "ar": "2^N"
                  }
                }
              ],
              "correctAnswerId": "c2",
              "explanation": {
                "en": "Choosing 2 distinct indices regardless of permutation gives C(N, 2) = N(N-1)/2 -> O(N²) pairs.",
                "ar": "اختيار زوج فهارس مختلفين يعطي توافيق C(N, 2) = N(N-1)/2 وهو سبب تعقيد الحل الأعمى O(N²)."
              }
            }
          ]
        },
        {
          "id": "sec-dm-cnt-mechanics",
          "type": "theory",
          "title": {
            "en": "Permutations vs Combinations & Solving Master Theorem Recurrences",
            "ar": "التباديل والتوافيق وحل علاقات التكرار Master Theorem"
          },
          "isRequired": true,
          "content": {
            "en": "Combinatorics quantifies exact state-space sizes before coding brute force:\n\n1. Permutations (`nPr = n! / (n-r)!`) vs Combinations (`nCr = n! / (r!(n-r)!)`): Order matters in rankings (permutations), while order does NOT matter in team selection (combinations).\n2. Binary Recurrences via Master Theorem: `T(n) = a * T(n/b) + f(n)` directly determines Divide & Conquer speed:\n   - Binary Search (`T(n) = T(n/2) + O(1)`) -> `O(log N)`.\n   - Merge Sort (`T(n) = 2T(n/2) + O(N)`) -> `O(N log N)`.\n   - Naive Tree Recursion (`T(n) = 2T(n-1) + O(1)`) -> `O(2^N)`.\n\n### Combinatorics & Master Theorem Recurrences\n- Order matters (Permutations): `P(n, k) = n! / (n - k)!`. Order ignored (Combinations): `C(n, k) = n! / (k!(n - k)!)`.\n- Master Theorem on Divide & Conquer `T(n) = a T(n/b) + O(n^d)`: Binary Search (`a=1, b=2, d=0 -> O(log n)`), Merge Sort (`a=2, b=2, d=1 -> O(n log n)`).",
            "ar": "التوافقيات تحدد حجم الفضاء الاحتمالي قبل كتابة الخوارزمية:\n\n1. التباديل (الترتيب مهم مثل السباقات) مقابل التوافيق (الترتيب غير مهم مثل اختيار فريق).\n2. علاقات التكرار تحسب تعقيد خوارزميات فرّق تسد مباشرة:\n   - `T(n) = T(n/2) + O(1)` تعطي `O(log N)` مثل البحث الثنائي.\n   - `T(n) = 2T(n/2) + O(N)` تعطي `O(N log N)` مثل Merge Sort.\n\n### قواعد العد والعلاقات التكرارية\n- عندما يهم الترتيب نستخدم التباديل `P(n, k)`، وعندما لا يهم نستخدم التوافيق `C(n, k)`.\n- باستخدام مبرهنة ماستر لعلاقات التقسيم: البحث الثنائي يعطي `O(log n)` بينما Merge Sort يعطي `O(n log n)`."
          },
          "questions": [
            {
              "id": "q-dm-ncr-npr",
              "question": {
                "en": "Choosing 3 committee members out of 10 candidates where roles are identical uses which formula?",
                "ar": "اختيار 3 أعضاء متساوي الصلاحيات للجنة من أصل 10 مرشحين يُحسب بأي صيغة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "10^3 = 1000",
                    "ar": "10 أس 3 = 1000"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Combinations C(10, 3) = 120 because member order doesn't create a different team",
                    "ar": "التوافيق C(10, 3) = 120 لأن الترتيب لا يغير تكوين اللجنة"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Permutations P(10, 3) = 720",
                    "ar": "التباديل P(10, 3) = 720"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Identical roles mean order is irrelevant, so dividing by `3!` yields Combinations.",
                "ar": "عند تساوي المناصب لا فرق في الترتيب فنستخدم التوافيق `nCr`."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-dm-pigeonhole-inclusion",
      "displayOrder": 2,
      "title": {
        "en": "Pigeonhole Principle & Inclusion-Exclusion",
        "ar": "مبدأ برج الحمام ومبدأ التضمين والاستبعاد"
      },
      "description": {
        "en": "Focused session covering Pigeonhole Principle & Inclusion-Exclusion inside Counting Rules, Combinatorics & Recurrences (Shared).",
        "ar": "جلسة مركزة تغطي مبدأ برج الحمام ومبدأ التضمين والاستبعاد ضمن وحدة التوافيق والتباديل والعلاقات التكرارية (مشترك)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Apply Pigeonhole Principle and Inclusion-Exclusion to algorithmic collision/counting problems."
        ],
        "ar": [
          "تطبيق مبدأ برج الحمام ومبدأ التضمين والاستبعاد."
        ]
      },
      "assessmentQuestionIds": [
        "DM-PHP-M-001",
        "DM-CNT-H-005",
        "DM-PIE-M-001",
        "DM-CNT-E-006"
      ],
      "sections": [
        {
          "id": "sec-dm-cnt-code",
          "type": "code",
          "title": {
            "en": "Computing Modular nCr Precomputations for CP",
            "ar": "حساب التوافيق المعيارية nCr mod M"
          },
          "isRequired": true,
          "content": {
            "en": "### Avoiding Overflow in Modular Combinations\n- Never compute huge factorials raw before dividing!\n- Notice precomputing `fact[i] % MOD` and modular inverses (`invFact[i] % MOD`) answers `C(n, k) % MOD` up to `10^6` in **O(1)** per query.",
            "ar": "### حساب التوافيق بكفاءة ومنع الفيضان\n- لا تحسب المضروب ضخماً ثم تقسم مباشرة بل احسب باقي القسمة والمعكوس الضربي مسبقاً.\n- استكشف تكرار باسكال في **Live JS Sandbox** للأحجام الصغيرة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Pascal's triangle avoids factorials & modular inverses cleanly when N <= 2000.",
            "ar": "يبني مثلث باسكال جدول التوافيق بالجمع فقط لتجنب القسمة والمضروب الكبير."
          },
          "expectedOutput": "Computes exact C(n, r) mod 10^9+7 in O(N^2)",
          "questions": [
            {
              "id": "q-dm-merge-recurrence",
              "question": {
                "en": "Which recurrence relation matches Merge Sort splitting an array in half recursively and merging in linear time?",
                "ar": "أي علاقة تكرار تصف خوارزمية Merge Sort التي تقسم المصفوفة لنصفين وتدمجهما في وقت خطي؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "T(N) = T(N-1) + O(N)",
                    "ar": "T(N) = T(N-1) + O(N)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "T(N) = 2 * T(N / 2) + O(N)",
                    "ar": "T(N) = 2 * T(N / 2) + O(N)"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "T(N) = T(N / 2) + O(1)",
                    "ar": "T(N) = T(N / 2) + O(1)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Two half-sized subproblems (`2*T(N/2)`) plus `O(N)` linear merge work resolves to `O(N log N)`.",
                "ar": "استدعاءان لحجم `N/2` مع دمج خطي `O(N)` ينتج تعقيد `O(N log N)`."
              }
            }
          ]
        },
        {
          "id": "sec-dm-cnt-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Direct Factorial Overflow in `nCr`",
            "ar": "أخطاء شائعة: فيضان المضروب عند حساب nCr مباشرة"
          },
          "isRequired": true,
          "content": {
            "en": "Computing `21!` overflows even a 64-bit unsigned integer! Always compute `nCr` via multiplicative reduction dividing factors cleanly step-by-step, Pascal's triangle DP for small N, or Modular Multiplicative Inverse under prime `10^9 + 7`.\n\n### Integer & Counting Errors\n- Even `21!` overflows 64-bit unsigned integers cleanly!\n- Watch out for double-counting overlapping choices without Inclusion-Exclusion (`|A U B| = |A| + |B| - |A cap B|`).",
            "ar": "المضروب `21!` يكسر حدود الأعداد 64-بت! لذا لا تحسب `n!/k!(n-k)!` مباشرة، بل احسبها تدريجياً أو بمثلث باسكال أو المعكوس المعياري تحت `10^9+7`.\n\n### أخطاء العد الحسابية\n- يتجاوز المضروب `21!` سعة الأعداد الصحيحة 64-bit بسرعة كبيرة.\n- انتبه لعدم عد التقاطعات مرتين وتطبيق مبدأ التضمين والإقصاء عند الحاجة."
          },
          "questions": [
            {
              "id": "q-dm-pascal",
              "question": {
                "en": "Which DP relation builds Pascal's Triangle for small combinations without needing modular inverses or huge factorials?",
                "ar": "أي علاقة برمجة ديناميكية تبني مثلث باسكال لحساب التوافيق دون الحاجة لمضروب ضخم أو قسمة؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "C(n, k) = C(n-1, k) * k",
                    "ar": "C(n, k) = C(n-1, k) * k"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "C(n, k) = n^k",
                    "ar": "C(n, k) = n^k"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "C(n, k) = C(n-1, k-1) + C(n-1, k)",
                    "ar": "C(n, k) = C(n-1, k-1) + C(n-1, k)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Pascal's identity uses simple addition only (`O(N^2)` table), making modular arithmetic clean for N <= 2000.",
                "ar": "متطابقة باسكال تعتمد على الجمع فقط وتعمل مع أي باقي قسمة دون اشتراط عدد أولي."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-dm-recurrences-master",
      "displayOrder": 3,
      "title": {
        "en": "Linear Recurrences & Master Theorem Intuition",
        "ar": "العلاقات التكرارية الخطية وحدس نظرية Master"
      },
      "description": {
        "en": "Focused session covering Linear Recurrences & Master Theorem Intuition inside Counting Rules, Combinatorics & Recurrences (Shared).",
        "ar": "جلسة مركزة تغطي العلاقات التكرارية الخطية وحدس نظرية Master ضمن وحدة التوافيق والتباديل والعلاقات التكرارية (مشترك)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Solve `T(n) = aT(n/b) + f(n)` recurrences via Master Theorem intuition."
        ],
        "ar": [
          "تحليل العلاقات التكرارية لخوارزميات فرق تسد."
        ]
      },
      "assessmentQuestionIds": [
        "DM-LINREC-M-001",
        "DM-SOLREC-M-001",
        "DM-MAST-H-001",
        "DM-CNT-M-004"
      ],
      "sections": [
        {
          "id": "sec-dm-counting-recurrences-summary",
          "type": "summary",
          "title": {
            "en": "Counting Rules, Combinatorics & Recurrences (Shared): Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: التوافيق والتباديل والعلاقات التكرارية (مشترك)"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Decide accurately when to multiply choices (Product Rule), count ordered Permutations P(n,r), or unordered Combinations C(n,r).\n- Apply Pigeonhole Principle and Inclusion-Exclusion to algorithmic collision/counting problems.\n- Solve `T(n) = aT(n/b) + f(n)` recurrences via Master Theorem intuition.\n\n### Applied Drill\nDetermine how many 5-member teams can be picked from 12 engineers (`C(12, 5) = 792`) and derive `T(n) = 2T(n/2) + n` recursion tree levels.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- الاختيار الصحيح بين التباديل (الترتيب مهم) والتوافيق (الترتيب غير مهم).\n- تطبيق مبدأ برج الحمام ومبدأ التضمين والاستبعاد.\n- تحليل العلاقات التكرارية لخوارزميات فرق تسد.\n\n### تمرين عد تطبيقي\nاحسب عدد طرق اختيار فريق من 5 مهندسين من أصل 12، واستنتج مستويات شجرة التكرار لـ Merge Sort."
          }
        },
        {
          "id": "sec-sess-dm-recurrences-master-recap",
          "type": "summary",
          "isRequired": true,
          "title": {
            "en": "Key Synthesis & Check: Linear Recurrences & Master Theorem Intuition",
            "ar": "ملخص وتثبيت: العلاقات التكرارية الخطية وحدس نظرية Master"
          },
          "content": {
            "en": "Core Focus - Linear Recurrences & Master Theorem Intuition:\n\nSum/Product rules, nPr vs nCr, Pigeonhole Principle, Inclusion-Exclusion, and Master Theorem intuition.\n\nAs you master this session (Linear Recurrences & Master Theorem Intuition), verify that you can explain the underlying mechanism clearly, predict edge-case behavior under non-trivial inputs, and spot why naive shortcuts fail in practice before starting the Session Knowledge Check below.",
            "ar": "التركيز الأساسي - العلاقات التكرارية الخطية وحدس نظرية Master:\n\nقواعد الجمع والضرب، التباديل والتوافيق، برج الحمام، التضمين والاستبعاد، وتحليل التكرار.\n\nلإتقان هذه الجلسة (العلاقات التكرارية الخطية وحدس نظرية Master) تأكد من قدرتك على شرح الآلية الأساسية خطوة بخطوة، وتوقع السلوك عند الحالات الحدية، وفهم سبب فشل الحلول المتسرعة قبل خوض اختبار الجلسة."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "CP-COMB-M-001"
  ]
})
    ]
  }),
  "concept-linked-lists": defineConcept({
    id: "concept-linked-lists",
    title: {"en":"Linked Lists","ar":"القوائم المترابطة"},
    description: {"en":"Node-pointer linear structures: Singly, Doubly, and Circular linked lists.","ar":"هياكل البيانات العقدية بالمؤشرات: الفردية والمزدوجة والدائرية."},
    units: [
defineUnit({
  "id": "unit-linked-lists-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Singly, Doubly & Circular Linked Lists",
    "ar": "القوائم المترابطة الفردية والمزدوجة والدائرية"
  },
  "description": {
    "en": "Pointer rewiring, O(1) head/tail mutations, LRU doubly-linked patterns, and array comparison.",
    "ar": "ربط المؤشرات، الإدراج والحذف في O(1)، ومقايضات الذاكرة مقابل المصفوفات."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "linked-lists",
    "pointers",
    "nodes"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-memory-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Wire `next` and `prev` pointers safely without breaking lists or leaking nodes.",
      "Compare O(1) head insert/delete against O(N) indexed lookup."
    ],
    "ar": [
      "تحديث مؤشرات `next` و `prev` دون قطع سلسلة العقد.",
      "مقارنة كفاءة الإدراج O(1) أمام البحث الخطي O(N) وضعف الكاش."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "linked-list-visualizer"
  ],
  "externalReferences": [
    {
      "title": "roadmap.sh: Linked Lists Explained",
      "url": "https://roadmap.sh/datastructures-and-algorithms",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Data Structures",
      "language": "en",
      "description": {
        "en": "Singly/Doubly Linked List patterns and interview comparisons.",
        "ar": "مقارنة القوائم المترابطة بالمصفوفات وأنماطها."
      }
    },
    {
      "title": "VisuAlgo: Linked List Interactive Visualizer",
      "url": "https://visualgo.net/en/list",
      "type": "practice_problem",
      "source": "VisuAlgo",
      "category": "Practice",
      "language": "en",
      "description": {
        "en": "Interactive linked list node insertion, deletion, and pointer reversal labs.",
        "ar": "محاكي تفاعلي لإدراج وحذف العقد وعكس المؤشرات في القوائم المترابطة."
      }
    },
    {
      "title": "VisuAlgo: Linked List, Stack & Queue Animations",
      "url": "https://visualgo.net/en/sorting",
      "type": "article",
      "source": "VisuAlgo",
      "category": "Visualizers",
      "language": "en",
      "description": {
        "en": "Interactive data structure step visualizations.",
        "ar": "رسوم تفاعلية لهياكل البيانات."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-ll-singly",
      "displayOrder": 1,
      "title": {
        "en": "Singly Linked Nodes & Pointer Insertion/Deletion",
        "ar": "العقد المترابطة الأحادية وإدراج وحذف المؤشرات"
      },
      "description": {
        "en": "Focused session covering Singly Linked Nodes & Pointer Insertion/Deletion inside Singly, Doubly & Circular Linked Lists.",
        "ar": "جلسة مركزة تغطي العقد المترابطة الأحادية وإدراج وحذف المؤشرات ضمن وحدة القوائم المترابطة الفردية والمزدوجة والدائرية."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Wire `next` and `prev` pointers safely without breaking lists or leaking nodes."
        ],
        "ar": [
          "تحديث مؤشرات `next` و `prev` دون قطع سلسلة العقد."
        ]
      },
      "externalReferences": [
        {
          "title": "roadmap.sh: Linked Lists Explained",
          "url": "https://roadmap.sh/datastructures-and-algorithms",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Data Structures",
          "language": "en",
          "description": {
            "en": "Singly/Doubly Linked List patterns and interview comparisons.",
            "ar": "مقارنة القوائم المترابطة بالمصفوفات وأنماطها."
          }
        },
        {
          "title": "VisuAlgo: Linked List Interactive Visualizer",
          "url": "https://visualgo.net/en/list",
          "type": "practice_problem",
          "source": "VisuAlgo",
          "category": "Practice",
          "language": "en",
          "description": {
            "en": "Interactive linked list node insertion, deletion, and pointer reversal labs.",
            "ar": "محاكي تفاعلي لإدراج وحذف العقد وعكس المؤشرات في القوائم المترابطة."
          }
        },
        {
          "title": "VisuAlgo: Linked List, Stack & Queue Animations",
          "url": "https://visualgo.net/en/sorting",
          "type": "article",
          "source": "VisuAlgo",
          "category": "Visualizers",
          "language": "en",
          "description": {
            "en": "Interactive data structure step visualizations.",
            "ar": "رسوم تفاعلية لهياكل البيانات."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DS-LL-M-001",
        "DS-LL-E-002",
        "DS-LL-M-004",
        "EXP-LL-101",
        "EXP-LL-103"
      ],
      "sections": [
        {
          "id": "sec-ll-theory",
          "type": "theory",
          "title": {
            "en": "Non-Contiguous Nodes & Pointer Mechanics",
            "ar": "الذاكرة غير المتجاورة وآلية المؤشرات"
          },
          "isRequired": true,
          "content": {
            "en": "Each Linked List node sits dynamically in Heap memory carrying payload + pointer(s). Inserting/deleting at a known pointer takes O(1) (no element shifting), whereas fetching index `k` walks `next` `k` times -> O(N). Doubly linked lists allow O(1) removal given only the target node pointer (powering O(1) LRU Caches when combined with a HashMap).\n\n### Pointer Wiring & Sentinel Node Mastery\n- **Arrays vs Linked Lists:** Arrays deliver O(1) indexed access and superior L1 CPU cache locality; Linked Lists give O(1) splice insertion/removal ONCE you already hold the node pointer.\n- Adding a `dummy` sentinel before `head` unifies inserting/deleting at position 0 cleanly without special branches.",
            "ar": "تتوزع عقد القائمة في الذاكرة ويربط كل منها مؤشر بالتالية (والسابقة في المزدوجة). يمتاز الحذف والإدراج عند مؤشر معروف بـ O(1)، لكن الوصول للفهرس k يكلف O(k).\n\n### ربط المؤشرات والعقدة الوهمية Dummy Head\n- المصفوفات تتفوق بالوصول الفوري O(1) و Cache؛ بينما تتفوق القوائم بالإدراج والحذف O(1) بمجرد امتلاك مؤشر العقدة.\n- وضع عقدة وهمية `dummy` قبل الرأس يوحّد منطق تعديل أو حذف العقدة الأولى مع باقي العقد."
          },
          "questions": [
            {
              "id": "q-ll-order",
              "question": {
                "en": "When inserting `newNode` right BEFORE `head`, what happens if you set `head = newNode` BEFORE assigning `newNode.next = head`?",
                "ar": "عند إدراج `newNode` قبل الرأس `head`، ماذا يحدث إذا كتبت `head = newNode` قبل `newNode.next = head`؟"
              },
              "options": [
                {
                  "id": "rev",
                  "text": {
                    "en": "Reverses the list",
                    "ar": "يعكس القائمة"
                  }
                },
                {
                  "id": "lost",
                  "text": {
                    "en": "The original list is orphaned/lost because `head` was overwritten and `newNode.next` points to itself",
                    "ar": "تضيع القائمة الأصلية تماماً ويُشير newNode.next إلى نفسه بدلاً من العقدة القديمة"
                  }
                },
                {
                  "id": "ok",
                  "text": {
                    "en": "Works identically",
                    "ar": "يعمل بنفس الطريقة"
                  }
                }
              ],
              "correctAnswerId": "lost",
              "explanation": {
                "en": "Always attach `newNode->next = head` FIRST so the remaining chain isn't dropped before updating `head`.",
                "ar": "اربط `newNode->next = head` أولاً دائماً للحفاظ على مرجع بقية القائمة."
              }
            }
          ]
        },
        {
          "id": "sec-ll-mechanics",
          "type": "theory",
          "title": {
            "en": "Pointer Relinking, Sentinel Dummy Heads & Cache Misses",
            "ar": "ربط المؤشرات والعقد الوهمية وسبب بطء Cache"
          },
          "isRequired": true,
          "content": {
            "en": "Linked Lists store separate nodes anywhere on the Heap, linking each item via explicit `next` (and optionally `prev`) pointers:\n\n1. Zero O(1) Random Indexing: Reaching index `k` always walks `k` pointer hops (`O(N)`).\n2. Insertion/Deletion Tradeoff: Updating pointers around a known node takes O(1), YET finding that node by index or value costs O(N).\n3. Sentinel Dummy Node: Placing a fake `dummy` node before `head` eliminates annoying `if (head == nullptr)` special cases in merging and deleting heads.\n4. Fast & Slow Pointers (Floyd Cycle): Detecting cycles or locating the middle node cleanly in O(1) auxiliary space.",
            "ar": "تُحفظ عقد Linked List في مواقع متفرقة من الذاكرة وترتبط بمؤشرات:\n\n1. الوصول العشوائي للفهرس `k` يستغرق `O(N)` لأنه يتبع الروابط واحداً تلو الآخر.\n2. الحذف والإدراج عند عقدة معلومة يستغرق `O(1)` عبر تبديل المؤشرات.\n3. العقدة الوهمية (Dummy Head) توحّد التعامل مع أول عنصر وتلغي الشروط الاستثنائية.\n4. المؤشر البطيء والسريع يكتشف الدورات أو نقطة المنتصف في مساحة إضافية `O(1)`."
          },
          "questions": [
            {
              "id": "q-ll-fast-slow",
              "question": {
                "en": "How does Floyd's Tortoise & Hare (slow = 1 step, fast = 2 steps) algorithm detect a cycle in O(1) memory?",
                "ar": "كيف يكتشف أسلوب المؤشر البطيء (خطوة) والسريع (خطوتين) وجود دورة في القائمة المترابطة بمساحة `O(1)`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "It sorts node pointers dynamically",
                    "ar": "يرتب المؤشرات ديناميكياً"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "If a cycle exists, fast laps and meets slow inside the loop; otherwise fast reaches null",
                    "ar": "إذا وجدت دورة يتلاقى المؤشران داخلها حتماً، وإلا يصل السريع للنهاية null"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "It allocates a HashSet of every node address",
                    "ar": "يحجز HashSet لكل العناوين"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Each step decreases the cyclic gap between fast and slow by 1 until they meet cleanly without extra memory.",
                "ar": "يتقلص الفارق داخل الدورة بمقدار خطوة في كل تكرار حتى يتصادما، دون حجز ذاكرة إضافية."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-ll-doubly-circular",
      "displayOrder": 2,
      "title": {
        "en": "Doubly Linked Lists & Circular Buffers",
        "ar": "القوائم المزدوجة الترابط والقوائم الدائرية"
      },
      "description": {
        "en": "Focused session covering Doubly Linked Lists & Circular Buffers inside Singly, Doubly & Circular Linked Lists.",
        "ar": "جلسة مركزة تغطي القوائم المزدوجة الترابط والقوائم الدائرية ضمن وحدة القوائم المترابطة الفردية والمزدوجة والدائرية."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare O(1) head insert/delete against O(N) indexed lookup."
        ],
        "ar": [
          "مقارنة كفاءة الإدراج O(1) أمام البحث الخطي O(N) وضعف الكاش."
        ]
      },
      "assessmentQuestionIds": [
        "DS-DLL-M-001",
        "DS-LL-M-003",
        "DS-CLL-E-001",
        "DS-LL-E-006",
        "EXP-LL-105"
      ],
      "sections": [
        {
          "id": "sec-ll-code",
          "type": "code",
          "title": {
            "en": "Singly Linked Node & Head Insertion",
            "ar": "بنية العقدة والإدراج في البداية"
          },
          "isRequired": true,
          "content": {
            "en": "### Tracing Rewiring & In-Place Reversal\n- Before flipping `curr.next = prev`, ALWAYS store `savedNext = curr.next` first so you never lose the remaining list.\n- Open the **Linked List Pointer Lab** below to step visually through insertions and pointer links.",
            "ar": "### تتبع إعادة الربط وعكس القائمة\n- قبل تعديل `curr.next = prev` احفظ دائماً `next = curr.next` حتى لا ينقطع المسار لبقية القائمة.\n- جرّب **مختبر القوائم المترابطة** بالأسفل وشاهد تغير الروابط."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Initializing `next` with old `head` in one step prevents losing the tail chain.",
            "ar": "تهيئة مؤشر `next` بالرأس القديم مباشرة تمنع أي فقدان للعقد."
          },
          "expectedOutput": "Prepends node in O(1)",
          "questions": [
            {
              "id": "q-ll-reverse-order",
              "question": {
                "en": "When reversing a singly linked list (`nextTemp = curr->next; curr->next = prev;`), why MUST `nextTemp` be saved BEFORE updating `curr->next`?",
                "ar": "عند عكس قائمة مترابطة أحادية، لماذا يجب حفظ `curr->next` في متغير مؤقت قبل إعادة توجيهه إلى `prev`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "To duplicate the heap nodes",
                    "ar": "لإنشاء نسخة مضاعفة في الكومة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Changing `curr->next = prev` breaks the only link to the rest of the list if unsaved",
                    "ar": "لأن تغيير `curr->next = prev` سيفقد الرابط الوحيد لبقية عناصر القائمة إن لم يُحفظ مسبقاً"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "C++ forbids null assignments without temp variables",
                    "ar": "لأن اللغة تمنع تعديل null مباشرة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "In a singly linked list, only `curr->next` leads forward to remaining nodes.",
                "ar": "المؤشر `next` هو الخيط الوحيد الموصل ببقية العقد للأمام."
              }
            }
          ]
        },
        {
          "id": "sec-ll-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Linked List Pointer Lab",
            "ar": "مختبر القوائم المترابطة وتحريك المؤشرات"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Non-Contiguous Nodes & Pointer Wiring\nInsert at head (`O(1)`), append at tail, and delete nodes while tracking exact `next` pointer updates across heap addresses.\n\n**Experiments to Run:**\n1. Insert a new node at `head` and confirm zero shifting of subsequent nodes.\n2. Traverse node by node to measure why random index access stays `O(n)`.\n3. Delete an interior node by rewiring `prev.next = target.next`.",
            "ar": "### المعمل التفاعلي: القوائم المترابطة وتوجيه المؤشرات\nأضف عقداً في البداية أو الوسط واحذف عقداً مع متابعة تغير روابط `next`.\n\n**تجارب مقترحة:**\n1. أدرج عند الرأس O(1) ولاحظ عدم إزاحة أي عناصر.\n2. تتبّع السير من البداية لفهم سبب بطء البحث الفهرسي O(n).\n3. احذف عقدة وسطى بإعادة ربط المؤشر السابق بالتالي."
          },
          "interactiveModuleId": "linked-list-visualizer"
        }
      ]
    },
    {
      "id": "sess-ll-patterns",
      "displayOrder": 3,
      "title": {
        "en": "Fast/Slow Pointers, Cycles & In-Place Reversal",
        "ar": "تقنية المؤشر السريع والبطيء وكشف الحلقات والعكس"
      },
      "description": {
        "en": "Focused session covering Fast/Slow Pointers, Cycles & In-Place Reversal inside Singly, Doubly & Circular Linked Lists.",
        "ar": "جلسة مركزة تغطي تقنية المؤشر السريع والبطيء وكشف الحلقات والعكس ضمن وحدة القوائم المترابطة الفردية والمزدوجة والدائرية."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Master core concepts and tradeoffs of Fast/Slow Pointers, Cycles & In-Place Reversal."
        ],
        "ar": [
          "إتقان المفاهيم الأساسية وموازنات تقنية المؤشر السريع والبطيء وكشف الحلقات والعكس."
        ]
      },
      "assessmentQuestionIds": [
        "DS-LL-H-005",
        "EXP-LL-102",
        "EXP-LL-104",
        "EXP-GRP-104"
      ],
      "sections": [
        {
          "id": "sec-ll-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Null Dereferencing `fast->next->next` & Broken Links",
            "ar": "أخطاء شائعة: قراءة مؤشر Null عند الخطوة المزدوجة"
          },
          "isRequired": true,
          "content": {
            "en": "Always write `while (fast != nullptr && fast->next != nullptr)` before reading `fast->next->next`; checking only `fast` crashes on lists whose length is odd or ends next step!\n\n### Pointer & Cycle Safety Bugs\n- Calling `fast->next->next` without guarding `fast && fast->next` crashes with Null Pointer Dereference.\n- Remember removing interior nodes in C/C++ without `delete` leaks orphaned nodes.",
            "ar": "عند تحريك المؤشر السريع خطوتين اكتب دائماً `while (fast != null && fast.next != null)` لتجنب الانهيار على الحواف.\n\n### أخطاء التعامل مع المؤشرات الفارغة\n- فحص `fast->next->next` دون التأكد من وجود `fast` و `fast->next` يسبب انهياراً فورياً.\n- في اللغات غير المدارة تأكد من تحرير العقد المحذوفة لتجنب تسرب الذاكرة."
          },
          "questions": [
            {
              "id": "q-ll-null-guard",
              "question": {
                "en": "Why must a loop advancing `fast = fast->next->next` check `fast && fast->next` rather than only `fast`?",
                "ar": "لماذا يلزم التحقق من `fast && fast->next` قبل تنفيذ `fast = fast->next->next`؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "If `fast` is the tail node (`fast->next == null`), dereferencing `fast->next->next` crashes with NullPointer/Segfault",
                    "ar": "لأنه عند آخر عقدة يكون `fast->next` فارغاً فمحاولة قراءة `fast->next->next` تؤدي لانهيار فوري"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "It makes slow advance faster",
                    "ar": "لتسريع المؤشر البطيء"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To allow random array indexing",
                    "ar": "لإتاحة الفهرسة المباشرة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Both `fast` and `fast->next` must be non-null to advance two hops safely.",
                "ar": "وجود `fast` و`fast->next` معاً شرط أمان قبل القفز خطوتين."
              }
            }
          ]
        },
        {
          "id": "sec-ll-summary",
          "type": "summary",
          "title": {
            "en": "Linked Lists Takeaways",
            "ar": "ملخص القوائم المترابطة"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Arrays excel at random O(1) lookup and CPU cache; Linked Lists enable O(1) splice/LRU eviction given node iterators.\n- Use dummy sentinel nodes and safe null guards cleanly.\n\n### Coding & Visualizer Exercise\nImplement Floyd's `hasCycle(head)` slow/fast pointer trace in Live JS Sandbox and link nodes interactively in the Visualizer below.",
            "ar": "الخلاصة:\n- المصفوفة تتفوق في القراءة السريعة والـ Cache، وتصلح القائمة المترابطة لحالات الإزالة/النقل المباشر بمؤشر العقدة مثل LRU Cache.\n\n### تمرين عملي\nاختبر كشف الحلقات السريع/البطيء في **Live JS Sandbox** وأضف/احذف عقداً في المحاكي بالأسفل."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DS-ARRTRAV-E-001",
    "PF-PTR-H-001"
  ]
})
    ]
  }),
  "concept-stacks-queues": defineConcept({
    id: "concept-stacks-queues",
    title: {"en":"Stacks, Queues & Deques","ar":"المكادس والطوابير"},
    description: {"en":"LIFO stacks, FIFO & Circular queues, Deques, and Monotonic stacks/queues.","ar":"مكدس LIFO، الطوابير الدائرية FIFO، والـ Deque."},
    units: [
defineUnit({
  "id": "unit-stacks-queues-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Stacks (LIFO), Queues (FIFO) & Deques",
    "ar": "المكدس (LIFO) والطابور (FIFO) و Deque"
  },
  "description": {
    "en": "Push/Pop LIFO, Circular ring-buffer FIFO, Deque applications, and real-world uses.",
    "ar": "عمليات الدفع والسحب، الطابور الدائري، و Deque مع المحاكاة التفاعلية."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "stack",
    "queue",
    "lifo",
    "fifo",
    "deque"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Model balanced brackets, undo stacks, and postfix parsing with LIFO Stacks.",
      "Implement O(1) Circular Queues using `(rear + 1) % capacity` ring arithmetic.",
      "Apply Deques for both-ended operations."
    ],
    "ar": [
      "استخدام المكدس LIFO لمطابقة الأقواس والتراجع وتقييم التعبيرات.",
      "تطبيق الطابور الدائري بمصفوفة دون إهدار الذاكرة أو إزاحة العناصر.",
      "فهم عمل Deque من الطرفين."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "stack-visualizer",
    "queue-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Stack & Queue Modifications",
      "url": "https://cp-algorithms.com/data_structures/stack_queue_modification.html",
      "type": "practice_problem",
      "source": "CP-Algorithms"
    },
    {
      "title": "cppreference: std::stack & std::queue",
      "url": "https://en.cppreference.com/w/cpp/container/queue",
      "type": "documentation",
      "source": "cppreference",
      "category": "Data Structures",
      "language": "en",
      "description": {
        "en": "Container adapters, O(1) push/pop, and deque backing.",
        "ar": "مرجع المكدس والرتل القياسي."
      }
    },
    {
      "title": "cppreference: std::stack Container Adapter",
      "url": "https://en.cppreference.com/w/cpp/container/stack",
      "type": "documentation",
      "source": "cppreference",
      "category": "STL",
      "language": "en",
      "description": {
        "en": "LIFO push/pop guarantees and underlying deque container.",
        "ar": "مرجع المكدس std::stack القياسي."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-sq-stack-lifo",
      "displayOrder": 1,
      "title": {
        "en": "LIFO Stacks, Bracket Parsing & Expression Evaluation",
        "ar": "المكدس LIFO وفحص الأقواس وتقييم التعبيرات"
      },
      "description": {
        "en": "Focused session covering LIFO Stacks, Bracket Parsing & Expression Evaluation inside Stacks (LIFO), Queues (FIFO) & Deques.",
        "ar": "جلسة مركزة تغطي المكدس LIFO وفحص الأقواس وتقييم التعبيرات ضمن وحدة المكدس (LIFO) والطابور (FIFO) و Deque."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Model balanced brackets, undo stacks, and postfix parsing with LIFO Stacks."
        ],
        "ar": [
          "استخدام المكدس LIFO لمطابقة الأقواس والتراجع وتقييم التعبيرات."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Stack & Queue Modifications",
          "url": "https://cp-algorithms.com/data_structures/stack_queue_modification.html",
          "type": "practice_problem",
          "source": "CP-Algorithms"
        },
        {
          "title": "cppreference: std::stack & std::queue",
          "url": "https://en.cppreference.com/w/cpp/container/queue",
          "type": "documentation",
          "source": "cppreference",
          "category": "Data Structures",
          "language": "en",
          "description": {
            "en": "Container adapters, O(1) push/pop, and deque backing.",
            "ar": "مرجع المكدس والرتل القياسي."
          }
        },
        {
          "title": "cppreference: std::stack Container Adapter",
          "url": "https://en.cppreference.com/w/cpp/container/stack",
          "type": "documentation",
          "source": "cppreference",
          "category": "STL",
          "language": "en",
          "description": {
            "en": "LIFO push/pop guarantees and underlying deque container.",
            "ar": "مرجع المكدس std::stack القياسي."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DS-STACK-M-001",
        "DS-SQ-E-002",
        "DS-SQ-E-006",
        "EXP-SQ-101",
        "EXP-SQ-103"
      ],
      "sections": [
        {
          "id": "sec-sq-theory",
          "type": "theory",
          "title": {
            "en": "LIFO vs FIFO & Circular Ring Buffers",
            "ar": "مبادئ LIFO و FIFO والطابور الدائري"
          },
          "isRequired": true,
          "content": {
            "en": "• Stack (LIFO): Last pushed item pops first -> powers function Call Stacks, browser Back button, expression validation.\n• Queue (FIFO): First enqueued item leaves first -> drives OS task queues and BFS level traversal. Backing with a naive array makes `dequeue` O(N); a Circular Buffer wraps `(idx + 1) % CAP` for true O(1)!\n• Deque: Generalized double-ended queue supporting O(1) front AND back push/pop.\n\n### LIFO vs FIFO & Monotonic Stack / Ring Buffer Patterns\n- **Stack (LIFO):** Reverses history, parses nested brackets `({[]})`, evaluates expressions, and powers DFS & Call Stack.\n- **Queue (FIFO):** Fair job buffering, breadth-first shortest path (`BFS`), and fixed O(1) Ring Buffers (`(head + 1) % cap`).",
            "ar": "• المكدس (LIFO): آخر ما يدخل يخرج أولاً (مكدس الاستدعاءات وتطابق الأقواس).\n• الطابور (FIFO): أول من يدخل يخرج أولاً (جدولة المعالج و BFS)؛ وباستخدام فهرسة `% CAP` في مصفوفة حلقية تبقى كل عملياته O(1).\n• Deque: يجمع الإدخال والحذف في O(1) من الأمام والخلف معاً.\n\n### المكدس LIFO والرتل FIFO والأنماط المتقدمة\n- **المكدس (Stack):** لموازنة الأقواس المتداخلة والتراجع (Undo) وتتبع العمق DFS وإطارات الدوال.\n- **الرتل (Queue):** لجدولة الطلبات بالوصول والبحث العرضي BFS والمخازن الدائرية O(1)."
          },
          "questions": [
            {
              "id": "q-sq-parens",
              "question": {
                "en": "When validating `\"([)]\"` with a Stack, at which character do we catch the mismatch?",
                "ar": "عند فحص سلسلة الأقواس `\"([)]\"` بمكدس، عند أي حرف نكتشف الخطأ؟"
              },
              "options": [
                {
                  "id": "ok",
                  "text": {
                    "en": "It is actually valid!",
                    "ar": "السلسلة صحيحة أصلاً"
                  }
                },
                {
                  "id": "r",
                  "text": {
                    "en": "At `')'` because stack top is `'['`, not `'('`",
                    "ar": "عند القوس `')'` لأن قمة المكدس تحتوي `'['` وليس `'('`"
                  }
                },
                {
                  "id": "end",
                  "text": {
                    "en": "At `']'`",
                    "ar": "عند `']'`"
                  }
                }
              ],
              "correctAnswerId": "r",
              "explanation": {
                "en": "LIFO expects the most recently opened bracket (`[`) to close BEFORE `(`.",
                "ar": "يتطلب مبدأ LIFO إغلاق آخر قوس فُتح (`[`) قبل إغلاق الأسبق (`(`)."
              }
            }
          ]
        },
        {
          "id": "sec-sq-mechanics",
          "type": "theory",
          "title": {
            "en": "LIFO vs FIFO, Circular Buffer & Monotonic Stack Pattern",
            "ar": "LIFO مقابل FIFO والمخزن الدائري والـ Monotonic Stack"
          },
          "isRequired": true,
          "content": {
            "en": "Stacks and Queues restrict insertion/removal ends purposely so invariants stay O(1):\n\n1. Stack (LIFO - Last In, First Out): Powers CPU call frames, browser history, expression/bracket matching, Undo stacks, and iterative DFS.\n2. Queue (FIFO - First In, First Out): Powers OS print/task queues, breadth-first search (BFS), and rate limiters. Implementing a fixed queue on an array requires circular wrap-around (`(tail + 1) % cap`) so dequeue avoids shifting O(N)!\n3. Deque (`std::deque`) & Monotonic Stack: Finds Next Greater Element or Sliding Window Maximum across an entire array in linear O(N) time.\n\n### LIFO vs FIFO & Monotonic Stack / Ring Buffer Patterns\n- **Stack (LIFO):** Reverses history, parses nested brackets `({[]})`, evaluates expressions, and powers DFS & Call Stack.\n- **Queue (FIFO):** Fair job buffering, breadth-first shortest path (`BFS`), and fixed O(1) Ring Buffers (`(head + 1) % cap`).",
            "ar": "المكدس والرتل يقيّدان أطراف الإضافة والحذف لضمان سرعة `O(1)`:\n\n1. المكدس Stack (LIFO): يدير استدعاء الدوال، ومطابقة الأقواس، وعمليات التراجع Undo، وخوارزمية DFS.\n2. الرتل Queue (FIFO): يدير طوابير المهام وخوارزمية BFS، ولتنفيذه على مصفوفة نستخدم الفهرسة الدائرية `(tail + 1) % cap` لتجنب تكلفة الإزاحة `O(N)`.\n3. الرتل ذو النهايتين Deque والـ Monotonic Stack: يحل مسائل أكبر عنصر لاحق ونافذة الانزلاق القصوى في وقت خطي `O(N)`.\n\n### المكدس LIFO والرتل FIFO والأنماط المتقدمة\n- **المكدس (Stack):** لموازنة الأقواس المتداخلة والتراجع (Undo) وتتبع العمق DFS وإطارات الدوال.\n- **الرتل (Queue):** لجدولة الطلبات بالوصول والبحث العرضي BFS والمخازن الدائرية O(1)."
          },
          "questions": [
            {
              "id": "q-sq-circular",
              "question": {
                "en": "Why does an array-backed Queue wrap head/tail indices using modulo `(idx + 1) % capacity` instead of shifting elements left on `pop()`?",
                "ar": "لماذا يعتمد الرتل المبني على مصفوفة على التدوير الدائري `(idx + 1) % capacity` بدلاً من إزاحة العناصر عند كل `pop()`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Circular arrays prevent BFS traversal",
                    "ar": "يمنع التنقل في BFS"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Shifting elements takes O(N) per pop, whereas circular modulo indexing keeps both push and pop strictly O(1)",
                    "ar": "لأن الإزاحة تكلف O(N) في كل إخراج، بينما التدوير الدائري يحافظ على الإدخال والإخراج في O(1)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Modulo makes queues LIFO",
                    "ar": "المعامل يحول الرتل إلى مكدس"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "A circular ring reuses freed front slots seamlessly in O(1).",
                "ar": "المخزن الدائري يعيد استغلال الأماكن المحررة في البداية دون نقل عنصر واحد."
              }
            }
          ]
        },
        {
          "id": "sec-sq-code",
          "type": "code",
          "title": {
            "en": "Code Walkthrough: Balanced Parentheses Validator (Stack)",
            "ar": "تطبيق عملي: التحقق من توازن الأقواس باستخدام Stack"
          },
          "isRequired": true,
          "content": {
            "en": "### Monotonic Stack & Brackets Trace\n- Notice why Monotonic Stack resolves Next Greater Element in **O(n)**: each element pushes once and pops at most once.\n- Experiment interactively with BOTH the **Stack Visualizer** and **Queue Visualizer** below!",
            "ar": "### تتبع المكدس الرتيب وموازنة الأقواس\n- يحل المكدس الرتيب مسألة العنصر الأكبر التالي بزمن **O(n)** لأن كل عنصر يُدفع ويُسحب مرة على الأكثر.\n- تفاعل مع محاكي **Stack** و **Queue** بالأسفل لاختبار العمليات."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Every closing bracket must match the MOST RECENT unmatched opener, making Stack LIFO ordering exact in O(N) time and O(N) worst-case space.",
            "ar": "كل قوس إغلاق يجب أن يطابق أحدث قوس فتح لم يُغلق بعد، وهذه هي طبيعة LIFO للمكدس تماماً بزمن خطي O(N)."
          },
          "expectedOutput": "isBalanced(\"({[]})\") => true | isBalanced(\"([)]\") => false",
          "questions": [
            {
              "id": "q-sq-final-empty",
              "question": {
                "en": "Why must `isBalanced` finish by returning `st.empty()` instead of returning `true` unconditionally after the loop?",
                "ar": "لماذا تختتم الدالة `isBalanced` بـ `return st.empty()` بدلاً من `return true` بعد انتهاء الحلقة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "An input like `\"(((\"` has no mismatched closer yet still leaves unclosed openers in the stack",
                    "ar": "لأن مدخلاً مثل `\"(((\"` لا يملك قوس إغلاق مخالف لكنه يترك أقواساً مفتوحة بلا إغلاق داخل المكدس"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Empty stacks throw runtime exceptions",
                    "ar": "المكدس الفارغ يرمي خطأ وقت التشغيل"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "To allow O(1) space complexity",
                    "ar": "لتقليل المساحة إلى O(1)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Only when every pushed opener has been popped by its closing twin is the string fully balanced.",
                "ar": "بقاء أي قوس فتح داخل المكدس في النهاية يعني عدم إغلاق جميع الأقواس."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-sq-queue-circular",
      "displayOrder": 2,
      "title": {
        "en": "FIFO Queues & Modulo Circular Array Buffers",
        "ar": "الطوابير FIFO والمخازن الدائرية في المصفوفات"
      },
      "description": {
        "en": "Focused session covering FIFO Queues & Modulo Circular Array Buffers inside Stacks (LIFO), Queues (FIFO) & Deques.",
        "ar": "جلسة مركزة تغطي الطوابير FIFO والمخازن الدائرية في المصفوفات ضمن وحدة المكدس (LIFO) والطابور (FIFO) و Deque."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Implement O(1) Circular Queues using `(rear + 1) % capacity` ring arithmetic."
        ],
        "ar": [
          "تطبيق الطابور الدائري بمصفوفة دون إهدار الذاكرة أو إزاحة العناصر."
        ]
      },
      "assessmentQuestionIds": [
        "DS-Q-E-001",
        "DS-SQ-M-003",
        "DS-CQ-M-001",
        "EXP-SQ-102",
        "EXP-SQ-105"
      ],
      "sections": [
        {
          "id": "sec-sq-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Stack Simulator (LIFO)",
            "ar": "محاكي المكدس التفاعلي (LIFO)"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: LIFO Push, Pop, Peek & Overflow Checks\nPractice Last-In-First-Out discipline interactively with bounded capacity checks.\n\n**Experiments to Run:**\n1. Push multiple items and verify `Peek` only inspects top index `n - 1` (`O(1)`).\n2. Pop items back down until empty to verify Underflow protection.\n3. Push up to capacity to inspect Stack Overflow handling.",
            "ar": "### المعمل التفاعلي: مكدس LIFO وعمليات الدفع والسحب\nجرّب عمليات Push و Pop و Peek في سعة محدودة.\n\n**تجارب مقترحة:**\n1. ادفع عناصر متعددة وافحص `Peek` في قمة المكدس.\n2. اسحب حتى يفرغ المكدس لملاحظة حماية Underflow.\n3. املا المكدس لمشاهدة تنبيه Overflow."
          },
          "interactiveModuleId": "stack-visualizer"
        },
        {
          "id": "sec-sq-queue-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Queue Simulator (FIFO)",
            "ar": "محاكي طابور الانتظار (FIFO)"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: FIFO Enqueue & Dequeue Discipline\nWatch items enter the tail and exit the front strictly in arrival order (`First-In, First-Out`).\n\n**Experiments to Run:**\n1. Enqueue 3 jobs and verify the oldest job stays at `front` until dequeued.\n2. Compare Queue FIFO ordering against Stack LIFO ordering for BFS vs DFS.",
            "ar": "### المعمل التفاعلي: الرتل FIFO والجدولة بالوصول\nشاهد دخول العناصر من الخلف وخروجها بالترتيب من المقدمة.\n\n**تجارب مقترحة:**\n1. أضف 3 عناصر وتأكد من بقاء الأقدم في المقدمة.\n2. قارن ترتيب الرتل في BFS بترتيب المكدس في DFS."
          },
          "interactiveModuleId": "queue-visualizer"
        }
      ]
    },
    {
      "id": "sess-sq-deque-monotonic",
      "displayOrder": 3,
      "title": {
        "en": "Double-Ended Deques & Monotonic Stack/Queue",
        "ar": "الطابور مزدوج الطرف والمكدس والطابور الرتيب"
      },
      "description": {
        "en": "Focused session covering Double-Ended Deques & Monotonic Stack/Queue inside Stacks (LIFO), Queues (FIFO) & Deques.",
        "ar": "جلسة مركزة تغطي الطابور مزدوج الطرف والمكدس والطابور الرتيب ضمن وحدة المكدس (LIFO) والطابور (FIFO) و Deque."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 4,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Apply Deques for both-ended operations."
        ],
        "ar": [
          "فهم عمل Deque من الطرفين."
        ]
      },
      "assessmentQuestionIds": [
        "DS-SQ-H-005",
        "DS-DEQ-M-001",
        "DS-SQ-M-004",
        "EXP-SQ-104"
      ],
      "sections": [
        {
          "id": "sec-sq-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Calling `.top()` / `.pop()` on an Empty Stack or Queue",
            "ar": "أخطاء شائعة: استدعاء top/pop على مكدس أو رتل فارغ"
          },
          "isRequired": true,
          "content": {
            "en": "Calling `.top()` or `.front()` on an empty C++ `stack`/`queue` triggers immediate Undefined Behavior! Always guard with `if (!st.empty())` first. Also remember FIFO Queues power level-order BFS, while LIFO Stacks mirror DFS.\n\n### Underflow & Unbounded Growth Traps\n- Calling `.top()`, `.pop()`, or `.front()` on an empty container triggers crashes or undefined behavior; guard `!empty()` first.\n- Shifting elements (`array.shift()`) inside a loop makes a Queue degrade to **O(n^2)**; use Ring Buffer indices or linked nodes.",
            "ar": "استدعاء `.top()` أو `.front()` على مكدس أو رتل فارغ خطأ جسيم؛ تحقق دائماً من `!empty()` أولاً.\n\n### أخطاء الإفراغ والسحب غير المحمي\n- لا تستدعِ `pop()` أو `front()` قبل فحص عدم الفراغ.\n- إزاحة المصفوفة عند كل سحب من البداية يحول الرتل لـ `O(n^2)`؛ استخدم مؤشراً دائرياً."
          },
          "questions": [
            {
              "id": "q-sq-algo-choice",
              "question": {
                "en": "Which linear structure naturally drives Breadth-First Search (BFS) shortest-path discovery layer by layer?",
                "ar": "أي بنية خطية تُستخدم بطبيعتها لتنفيذ البحث بالعرض أولاً (BFS) طبقة بطبقة؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Unordered array",
                    "ar": "مصفوفة غير مرتبة"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Stack (LIFO)",
                    "ar": "Stack (LIFO)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "FIFO Queue",
                    "ar": "Queue (FIFO)"
                  }
                }
              ],
              "correctAnswerId": "b",
              "explanation": {
                "en": "Discovering closer nodes earlier requires processing earlier arrivals first (FIFO).",
                "ar": "معالجة العقد الأقرب أولاً تتطلب دخولاً وخروجاً بنفس الترتيب (FIFO Queue)."
              }
            }
          ]
        },
        {
          "id": "sec-stacks-queues-foundations-summary",
          "type": "summary",
          "title": {
            "en": "Stacks (LIFO), Queues (FIFO) & Deques: Mastery Checklist & Next Steps",
            "ar": "ملخص الوحدة: المكدس (LIFO) والطابور (FIFO) و Deque"
          },
          "isRequired": true,
          "content": {
            "en": "Review these core objectives before starting the Final Mastery Assessment:\n\n- Model balanced brackets, undo stacks, and postfix parsing with LIFO Stacks.\n- Implement O(1) Circular Queues using `(rear + 1) % capacity` ring arithmetic.\n- Apply Deques for both-ended operations.\n\n### Applied Drill\nRun the Balanced Brackets checker inside **Live JS Sandbox** and verify invalid inputs like `\"([)]\"` and `\"((\"` reject immediately.",
            "ar": "راجع أهداف الإتقان الأساسية قبل بدء التقييم النهائي للوحدة:\n\n- استخدام المكدس LIFO لمطابقة الأقواس والتراجع وتقييم التعبيرات.\n- تطبيق الطابور الدائري بمصفوفة دون إهدار الذاكرة أو إزاحة العناصر.\n- فهم عمل Deque من الطرفين.\n\n### تدريب برمجي\nشغّل فاحص الأقواس المتوازنة داخل المختبر واختبر حالات خاطئة مثل `\"([)]\"` و `\"((\"`."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "AL-BFS-E-001"
  ]
})
    ]
  }),
  "concept-hash-tables": defineConcept({
    id: "concept-hash-tables",
    title: {"en":"Hash Tables & Collision Resolution","ar":"جداول التجزئة ومعالجة التصادمات"},
    description: {"en":"Hash functions, load factor rehashing, Separate Chaining, and Open Addressing.","ar":"دوال التجزئة، معامل التحميل، السلاسل المنفصلة، والعنونة المفتوحة."},
    units: [
defineUnit({
  "id": "unit-hash-tables-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Hash Tables, Chaining & Open Addressing",
    "ar": "جداول التجزئة والسلاسل والعنونة المفتوحة"
  },
  "description": {
    "en": "Achieving O(1) expected lookups, resolving hash collisions, tombstones, and load factor resizing.",
    "ar": "تحقيق O(1) للبحث، معالجة التصادمات بالسلاسل أو الفحص الخطي، وإعادة التحجيم."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "hash-tables",
    "hashing",
    "key-value"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-linked-lists-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Design uniform deterministic hash mappings (`hash(key) % bucketCount`).",
      "Compare Separate Chaining vs Linear Probing (Open Addressing) and tombstone deletions.",
      "Understand why Load Factor thresholds trigger O(N) rehashing to protect O(1) average speed."
    ],
    "ar": [
      "فهم عمل دالة التجزئة وتعيين المفاتيح للحاويات (Buckets).",
      "المقارنة بين Separate Chaining و Linear Probing وأهمية علامة Tombstone عند الحذف.",
      "تفسير دور معامل التحميل (Load Factor) وإعادة التجزئة للحفاظ على O(1)."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "hash-table-visualizer"
  ],
  "externalReferences": [
    {
      "title": "MDN: Map vs Object Lookup Tradeoffs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
      "type": "documentation",
      "source": "MDN",
      "category": "Hash Maps",
      "language": "en",
      "description": {
        "en": "Key-value hash storage semantics and iteration complexity.",
        "ar": "شرح خرائط المفتاح والقيمة ومميزاتها."
      }
    },
    {
      "title": "cppreference: std::unordered_map Internals",
      "url": "https://en.cppreference.com/w/cpp/container/unordered_map",
      "type": "documentation",
      "source": "cppreference",
      "category": "Hash Maps",
      "language": "en",
      "description": {
        "en": "Buckets, load factor, rehashing, and custom key hashes.",
        "ar": "تفاصيل الخانات ومعامل التحميل وإعادة التجزئة."
      }
    },
    {
      "title": "cppreference: std::unordered_set Reference",
      "url": "https://en.cppreference.com/w/cpp/container/unordered_set",
      "type": "documentation",
      "source": "cppreference",
      "category": "Hash Sets",
      "language": "en",
      "description": {
        "en": "O(1) expected set membership and collision tradeoffs.",
        "ar": "مرجع مجموعات التجزئة الفريدة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-ht-functions-load",
      "displayOrder": 1,
      "title": {
        "en": "Hash Functions, Collisions & Load Factor",
        "ar": "دوال التجزئة والتصادمات ومعامل الامتلاء"
      },
      "description": {
        "en": "Focused session covering Hash Functions, Collisions & Load Factor inside Hash Tables, Chaining & Open Addressing.",
        "ar": "جلسة مركزة تغطي دوال التجزئة والتصادمات ومعامل الامتلاء ضمن وحدة جداول التجزئة والسلاسل والعنونة المفتوحة."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Design uniform deterministic hash mappings (`hash(key) % bucketCount`)."
        ],
        "ar": [
          "فهم عمل دالة التجزئة وتعيين المفاتيح للحاويات (Buckets)."
        ]
      },
      "externalReferences": [
        {
          "title": "MDN: Map vs Object Lookup Tradeoffs",
          "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
          "type": "documentation",
          "source": "MDN",
          "category": "Hash Maps",
          "language": "en",
          "description": {
            "en": "Key-value hash storage semantics and iteration complexity.",
            "ar": "شرح خرائط المفتاح والقيمة ومميزاتها."
          }
        },
        {
          "title": "cppreference: std::unordered_map Internals",
          "url": "https://en.cppreference.com/w/cpp/container/unordered_map",
          "type": "documentation",
          "source": "cppreference",
          "category": "Hash Maps",
          "language": "en",
          "description": {
            "en": "Buckets, load factor, rehashing, and custom key hashes.",
            "ar": "تفاصيل الخانات ومعامل التحميل وإعادة التجزئة."
          }
        },
        {
          "title": "cppreference: std::unordered_set Reference",
          "url": "https://en.cppreference.com/w/cpp/container/unordered_set",
          "type": "documentation",
          "source": "cppreference",
          "category": "Hash Sets",
          "language": "en",
          "description": {
            "en": "O(1) expected set membership and collision tradeoffs.",
            "ar": "مرجع مجموعات التجزئة الفريدة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DS-HASHF-M-001",
        "DS-HSH-E-002",
        "DS-HSH-M-004",
        "DS-HSH-E-006",
        "DS-HASH-H-001",
        "EXP-HSH-103"
      ],
      "sections": [
        {
          "id": "sec-hash-theory",
          "type": "theory",
          "title": {
            "en": "Hash Functions, Collisions & Load Factor",
            "ar": "دوال التجزئة والتصادمات ومعامل التحميل"
          },
          "isRequired": true,
          "content": {
            "en": "A Hash Table stores key-value pairs in a backing bucket array indexed by `h(key) % M`. Because key space exceeds `M` (Pigeonhole Principle), collisions happen:\n• Separate Chaining: Each bucket holds a mini list/bucket of colliding entries.\n• Open Addressing (Linear Probing): Advances slot-by-slot `(idx + 1) % M` inside the main array; deletes MUST place Tombstones so probe chains don't break!\nWhen `N / M > 0.75`, resizing to `2M` keeps expected lookups O(1).\n\n### Hashing, Collisions & Load Factor Tradeoffs\n- Hash functions project keys (`\"user_42\"`) evenly across buckets `[0..M-1]` via `hash(key) % M` for expected **O(1)** lookup.\n- Collisions resolve via **Separate Chaining** (linked/dynamic bucket lists) or **Open Addressing** (probing next free slot), while **Rehashing** doubles capacity whenever load factor crosses ~0.75.",
            "ar": "يحوّل جدول التجزئة المفتاح إلى فهرس مصفوفة عبر `h(key) % M`. عند تصادم مفتاحين:\n• Separate Chaining: يُخزن كل متصادمات الخانة في قائمة داخلها.\n• Open Addressing / Linear Probing: يبحث في الخانات المجاورة، ويلزم وضع علامة Tombstone عند الحذف.\nعندما يتجاوز معامل التحميل N/M حد 0.75 نضاعف الحجم للحفاظ على متوسط O(1).\n\n### التجزئة والتصادم ومعامل التحميل\n- تحول دالة التجزئة المفتاح إلى فهرس في `[0..M-1]` لتحقيق بحث متوسط بزمن **O(1)**.\n- تُحل التصادمات إما بقائمة داخل الخانة (Separate Chaining) أو بالبحث المفتوح عن خانة تالية (Open Addressing) مع توسيع السعة عند تخطي معامل التحميل 0.75."
          },
          "questions": [
            {
              "id": "q-hash-worst",
              "question": {
                "en": "What happens to Hash Table lookup complexity if a broken hash function returns `0` for EVERY key?",
                "ar": "ماذا يحدث لسرعة البحث في Hash Table إذا كانت دالة التجزئة تُرجع القيمة `0` دائماً لكل المفاتيح؟"
              },
              "options": [
                {
                  "id": "log",
                  "text": {
                    "en": "Becomes O(log N)",
                    "ar": "تصبح O(log N)"
                  }
                },
                {
                  "id": "on",
                  "text": {
                    "en": "All N entries collide into bucket 0, degrading lookup from O(1) to O(N)",
                    "ar": "تتصادم جميع العناصر في الخانة 0، فينهار الأداء من O(1) إلى O(N)"
                  }
                },
                {
                  "id": "o1",
                  "text": {
                    "en": "Stays O(1)",
                    "ar": "تبقى O(1)"
                  }
                }
              ],
              "correctAnswerId": "on",
              "explanation": {
                "en": "Hash table O(1) performance relies on uniform distribution across buckets; total collisions degenerate into linear scan.",
                "ar": "انهيار التوزيع المنتظم يحوّل جدول التجزئة لقائمة خطية تُبحث في O(N)."
              }
            }
          ]
        },
        {
          "id": "sec-hash-mechanics",
          "type": "theory",
          "title": {
            "en": "Hash Functions, Load Factor & Collisions (Chaining vs Probing)",
            "ar": "دوال التجزئة ومعامل الامتلاء والتصادمات"
          },
          "isRequired": true,
          "content": {
            "en": "Hash Tables turn keys (`\"alice\"`, `user_id`) into array indices (`hash(key) % buckets`) for near-instant average O(1) lookup:\n\n1. Collision Inevitability: Multiple keys map to the same slot. Separate Chaining puts a linked list/vector at each bucket; Open Addressing (Linear Probing) probes subsequent slots in the same array.\n2. Load Factor (`alpha = size / buckets`): Once alpha exceeds ~0.75, collisions rise sharply. Dynamic rehashing allocates ~2x buckets and re-hashes all keys cleanly.\n3. Worst-Case Attack Risk: Adversarial inputs hashing to identical buckets degrade O(1) lookup to O(N), which is why production maps (`unordered_map`, V8, Python) combine randomized hashes or balanced trees.",
            "ar": "تحول جداول التجزئة المفاتيح مباشرة إلى فهارس مصفوفة عبر `hash(key) % buckets` لتحقيق بحث فوري `O(1)` وسطياً:\n\n1. التصادمات (Collisions): عند تساوي ناتج مفتاحين نستخدم سلاسل منفصلة (Separate Chaining) أو السبر الخطي في المصفوفة (Open Addressing).\n2. معامل الامتلاء (Load Factor = size / capacity): إذا تجاوز 0.75 يعاد بناء الجدول بضعف الحجم (Rehashing).\n3. أسوأ حالة O(N): تتجمع كل المفاتيح في دلو واحد إذا ساءت دالة التجزئة أو تعرّض الجدول لهجوم تصادمات."
          },
          "questions": [
            {
              "id": "q-hash-rehash",
              "question": {
                "en": "What triggers automatic Rehashing in a dynamic Hash Table, and what happens when it occurs?",
                "ar": "متى يحدث إعادة التجزئة التلقائي (Rehashing) في جدول التجزئة، وماذا يتم فيه؟"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "Whenever a single collision happens",
                    "ar": "عند أول تصادم واحد فقط"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "It converts buckets into binary search trees permanently",
                    "ar": "يحول الجدول لشجرة بحث للأبد"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "When Load Factor crosses threshold (~0.75), it allocates larger buckets and recomputes slots for all existing keys",
                    "ar": "عند تجاوز معامل الامتلاء للحد المسموح (مثل 0.75)، يوسّع الجدول ويعيد توزيع كل المفاتيح على الدلاء الجديدة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Rehashing grows the table (typically doubling) to keep average bucket chains short and O(1) lookup fast.",
                "ar": "إعادة التجزئة تحافظ على سلاسل دلاء قصيرة لتبقى عمليات الإدراج والبحث بمعدل O(1)."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-ht-chaining",
      "displayOrder": 2,
      "title": {
        "en": "Separate Chaining & Expected O(1) Lookup",
        "ar": "التسلسل المنفصل Chaining وزمن البحث الثابت المتوقع"
      },
      "description": {
        "en": "Focused session covering Separate Chaining & Expected O(1) Lookup inside Hash Tables, Chaining & Open Addressing.",
        "ar": "جلسة مركزة تغطي التسلسل المنفصل Chaining وزمن البحث الثابت المتوقع ضمن وحدة جداول التجزئة والسلاسل والعنونة المفتوحة."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Compare Separate Chaining vs Linear Probing (Open Addressing) and tombstone deletions."
        ],
        "ar": [
          "المقارنة بين Separate Chaining و Linear Probing وأهمية علامة Tombstone عند الحذف."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-hash-code",
          "type": "code",
          "title": {
            "en": "Code Walkthrough: O(N) Two-Sum Using Hash Map",
            "ar": "تطبيق عملي: مسألة Two Sum بزمن O(N) عبر Hash Map"
          },
          "isRequired": true,
          "content": {
            "en": "### Applying Hash Maps to Collapse O(n^2) to O(n)\n- For Two-Sum, store `seen[num] = idx` while checking `target - num` in one single linear pass!\n- Try inserting colliding keys into the **Hash Table Visualizer** below to compare Chaining vs Linear Probing.",
            "ar": "### تسريع الخوارزميات بجداول التجزئة من O(n^2) إلى O(n)\n- في مسألة Two-Sum نخزن القيم التي مررنا بها ونبحث عن المكمل `target - num` خلال مرور خطي واحد.\n- جرّب تصادم المفاتيح عملياً في **محاكي جدول التجزئة** بالأسفل."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Instead of checking all O(N^2) pairs, we hash each visited value so searching `target - nums[i]` runs in O(1) average per step -> O(N) total.",
            "ar": "بدلاً من الحلقات المتداخلة `O(N^2)` نخزّن كل عنصر وفهرسه في `unordered_map` ليكون البحث عن المكمل فورياً."
          },
          "expectedOutput": "nums=[2,7,11,15], target=9 => indices [0, 1] in O(N)",
          "questions": [
            {
              "id": "q-hash-twosum-order",
              "question": {
                "en": "In `twoSum` above, why do we check `seen.count(need)` BEFORE inserting `seen[nums[i]] = i`?",
                "ar": "في دالة `twoSum` أعلاه، لماذا نفحص وجود `need` قبل إضافة العنصر الحالي `nums[i]` إلى `seen`؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "To preserve sorted order",
                    "ar": "للحفاظ على الترتيب"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "To prevent pairing a single element with itself (e.g. target = 8 matching index i twice on value 4)",
                    "ar": "لمنع مطابقة العنصر مع نفسه مرتين (مثل هدف 8 مع قيمة واحدة 4 في نفس الفهرس)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "unordered_map only inserts after reading",
                    "ar": "لأن الخريطة تمنع الإدراج أولاً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Checking previously visited elements first guarantees distinct indices cleanly.",
                "ar": "البحث أولاً يضمن أن العنصر المكمل يقع في فهرس سابق مختلف."
              }
            }
          ]
        },
        {
          "id": "sec-hash-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Hash Table (Chaining vs Linear Probing) Lab",
            "ar": "مختبر جداول التجزئة والتصادمات التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Hash Functions, Buckets & Collision Resolution\nInsert keys directly and inspect modular bucket indices, collision chains, and probing offsets.\n\n**Experiments to Run:**\n1. Insert keys that yield the same `(hash % capacity)` bucket to trigger a collision.\n2. Watch load factor climb as buckets fill.\n3. Trace O(1) average lookup path directly to the hashed bucket.",
            "ar": "### المعمل التفاعلي: جداول التجزئة وحل التصادمات\nأدرج مفاتيح وراقب دالة التجزئة ومعالجة التصادم داخل الخانات.\n\n**تجارب مقترحة:**\n1. أضف مفتاحين يقعان بنفس الخانة لمشاهدة التصادم.\n2. راقب ارتفاع معامل التحميل Load Factor.\n3. تتبّع الوصول السريع عبر المفتاح."
          },
          "interactiveModuleId": "hash-table-visualizer"
        }
      ]
    },
    {
      "id": "sess-ht-open-addressing",
      "displayOrder": 3,
      "title": {
        "en": "Open Addressing, Linear Probing & Rehashing",
        "ar": "العنونة المفتوحة والاستكشاف الخطي وإعادة التجزئة"
      },
      "description": {
        "en": "Focused session covering Open Addressing, Linear Probing & Rehashing inside Hash Tables, Chaining & Open Addressing.",
        "ar": "جلسة مركزة تغطي العنونة المفتوحة والاستكشاف الخطي وإعادة التجزئة ضمن وحدة جداول التجزئة والسلاسل والعنونة المفتوحة."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Understand why Load Factor thresholds trigger O(N) rehashing to protect O(1) average speed."
        ],
        "ar": [
          "تفسير دور معامل التحميل (Load Factor) وإعادة التجزئة للحفاظ على O(1)."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-hash-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Adversarial Hash Collisions & Mutable Keys",
            "ar": "تنبيهات الأمان وتغيّر المفاتيح"
          },
          "isRequired": true,
          "content": {
            "en": "• NEVER mutate an object's fields used by `hashCode()` while it sits inside a HashMap/HashSet: you won't find it again!\n• Remember Hash Tables are UNORDERED (unlike B-Trees / `TreeMap`); use B-Trees when range queries or sorted iteration are required.\n\n### Security & Key Immutability Rules\n- **Never mutate an inserted key object!** Changing fields alters its hash code, breaking lookup permanently.\n- In contests, adversarial inputs can collide fixed powers-of-two hashes; randomize hash seeds cleanly in C++ `unordered_map`.",
            "ar": "• لا تعدّل أبداً خصائص مفتاح يُحسب منها hashCode بعد وضعه داخل الخريطة وإلا فُقد موضعه!\n• جداول التجزئة غير مرتبة ولا تصلح لاستعلامات المدى.\n\n### قواعد ثبات المفاتيح وأمان التجزئة\n- **لا تعدّل أبداً كائناً مضافاً كمفتاح!** تغير تجزئته يضيع موقعه عن البحث.\n- في المسابقات قد تصطدم التجزئة الثابتة بمدخلات خبيثة لتبلغ O(n)؛ أضف بذرة عشوائية أو خصص Hash."
          }
        },
        {
          "id": "sec-hash-summary",
          "type": "summary",
          "title": {
            "en": "Hash Tables Summary",
            "ar": "ملخص جداول التجزئة"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Hash Maps trade extra bucket memory and lack of ordering for average O(1) lookup, insert, and delete.\n- Immutable keys + well-distributed hashes keep load factor low.\n- Choose `map`/`TreeMap` (`O(log N)`) when sorted keys or range queries (`lower_bound`) are required.\n\n### Applied Drill\nSolve frequency counting / first unique character in a string in strictly **O(n)** using `new Map()` in **Live JS Sandbox**.",
            "ar": "الخلاصة:\n- تقدم جداول التجزئة أسرع بحث O(1) وسطياً دون ترتيب، بينما تحافظ أشجار البحث المتوازنة على الترتيب و`lower_bound` بزمن `O(log N)`.\n\n### تمرين تطبيقي\nأوجد أول حرف غير مكرر في سلسلة نصية بزمن **O(n)** باستخدام `Map` داخل المختبر."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DS-OPENA-H-001",
    "DM-PHP-M-001",
    "DB-HIDX-M-001",
    "DS-HSH-M-003",
    "DS-HSH-H-005",
    "EXP-HSH-101",
    "EXP-HSH-102",
    "EXP-HSH-104",
    "EXP-HSH-105"
  ]
})
    ]
  }),
  "concept-trees": defineConcept({
    id: "concept-trees",
    title: {"en":"Trees, BSTs, Balanced Trees & Heaps","ar":"الأشجار والكومات وأشجار البحث"},
    description: {"en":"Binary trees, traversals, BSTs, self-balancing AVL/Red-Black trees, Heaps, and Tries.","ar":"الأشجار الثنائية والعبور و BST والأشجار المتوازنة AVL و Red-Black والكومات و Tries."},
    units: [
defineUnit({
  "id": "unit-trees-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Binary Trees, BST, AVL, Heaps & Tries",
    "ar": "الأشجار الثنائية و BST و AVL والكومات و Tries"
  },
  "description": {
    "en": "Tree traversals, BST ordering invariant, self-balancing height O(log N), heaps/priority queues, and tries.",
    "ar": "أنواع العبور، شجرة البحث الثنائية، التوازن التلقائي، الكومة Heap، وشجرة البادئات Trie."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 60,
  "tags": [
    "trees",
    "bst",
    "avl",
    "heaps",
    "priority-queue",
    "tries",
    "traversals"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-linked-lists-foundations"
        }
      ]
    },
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-recursion-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Trace Pre-order, In-order, Post-order, and Level-order tree traversals.",
      "Maintain and query the BST Left < Node < Right invariant and understand AVL/Red-Black rotations.",
      "Choose Binary Heaps for min/max priority queues and Tries for O(L) prefix search."
    ],
    "ar": [
      "تتبع ترتيبات عبور الشجرة الأربعة (Pre / In / Post / Level-order).",
      "استخدام قاعدة شجرة البحث الثنائية وفهم حاجتنا لتوازن AVL و Red-Black.",
      "استخدام Binary Heap لطوابير الأولوية و Trie للبحث السريع بالبادئات."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "tree-bst-visualizer"
  ],
  "externalReferences": [
    {
      "title": "roadmap.sh: Trees, BST & Heaps",
      "url": "https://roadmap.sh/datastructures-and-algorithms",
      "type": "roadmap",
      "source": "roadmap.sh",
      "category": "Data Structures",
      "language": "en",
      "description": {
        "en": "Hierarchical data structures overview and complexity table.",
        "ar": "مقارنة شاملة للأشجار والكومات وTrie."
      }
    },
    {
      "title": "VisuAlgo: Binary Search Tree & AVL Rotations",
      "url": "https://visualgo.net/en/bst",
      "type": "article",
      "source": "VisuAlgo",
      "category": "Trees",
      "language": "en",
      "description": {
        "en": "Step-by-step BST insert, delete, and AVL balancing rotations.",
        "ar": "تمثيل بصري لعمليات BST والتوازن."
      }
    },
    {
      "title": "CP-Algorithms: Randomized Balanced Trees",
      "url": "https://cp-algorithms.com/data_structures/treap.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Trees",
      "language": "en",
      "description": {
        "en": "Balanced tree invariants and logarithmic height bounds.",
        "ar": "خوارزميات الأشجار المتوازنة."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-tr-binary-traversals",
      "displayOrder": 1,
      "title": {
        "en": "Binary Trees & DFS/BFS Tree Traversals",
        "ar": "الأشجار الثنائية وعبورها عبر DFS وBFS"
      },
      "description": {
        "en": "Focused session covering Binary Trees & DFS/BFS Tree Traversals inside Binary Trees, BST, AVL, Heaps & Tries.",
        "ar": "جلسة مركزة تغطي الأشجار الثنائية وعبورها عبر DFS وBFS ضمن وحدة الأشجار الثنائية و BST و AVL والكومات و Tries."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Trace Pre-order, In-order, Post-order, and Level-order tree traversals."
        ],
        "ar": [
          "تتبع ترتيبات عبور الشجرة الأربعة (Pre / In / Post / Level-order)."
        ]
      },
      "externalReferences": [
        {
          "title": "roadmap.sh: Trees, BST & Heaps",
          "url": "https://roadmap.sh/datastructures-and-algorithms",
          "type": "roadmap",
          "source": "roadmap.sh",
          "category": "Data Structures",
          "language": "en",
          "description": {
            "en": "Hierarchical data structures overview and complexity table.",
            "ar": "مقارنة شاملة للأشجار والكومات وTrie."
          }
        },
        {
          "title": "VisuAlgo: Binary Search Tree & AVL Rotations",
          "url": "https://visualgo.net/en/bst",
          "type": "article",
          "source": "VisuAlgo",
          "category": "Trees",
          "language": "en",
          "description": {
            "en": "Step-by-step BST insert, delete, and AVL balancing rotations.",
            "ar": "تمثيل بصري لعمليات BST والتوازن."
          }
        },
        {
          "title": "CP-Algorithms: Randomized Balanced Trees",
          "url": "https://cp-algorithms.com/data_structures/treap.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Trees",
          "language": "en",
          "description": {
            "en": "Balanced tree invariants and logarithmic height bounds.",
            "ar": "خوارزميات الأشجار المتوازنة."
          }
        }
      ],
      "assessmentQuestionIds": [
        "DS-GRP-M-003",
        "DS-GRP-H-005",
        "DS-GRP-E-006",
        "DS-HSH-H-005",
        "DS-HSH-M-003",
        "DS-OPENA-H-001",
        "DS-BT-E-001",
        "DS-TRE-E-002",
        "DS-TTR-E-001",
        "DS-TRE-M-003",
        "DS-TRIE-E-001",
        "DS-TRE-H-005",
        "DS-ADJL-E-001",
        "DS-GRP-E-002",
        "EXP-HSH-101",
        "EXP-HSH-102",
        "EXP-HSH-104",
        "EXP-HSH-105",
        "EXP-TRE-101",
        "EXP-GRP-101",
        "EXP-GRP-102",
        "EXP-GRP-103"
      ],
      "sections": [
        {
          "id": "sec-tree-theory",
          "type": "theory",
          "title": {
            "en": "BST Invariant, Self-Balancing & Heaps vs Tries",
            "ar": "شجرة البحث الثنائية والتوازن والكومة مقابل التراي"
          },
          "isRequired": true,
          "content": {
            "en": "• BST Invariant: All left-subtree keys < node.val < all right-subtree keys (so In-order traversal prints sorted sequence!). Inserting already-sorted numbers into an unbalanced BST degrades height to O(N): fixed by AVL (`|hL - hR| <= 1`) and Red-Black trees (`std::map`).\n• Binary Heap (Priority Queue): Complete binary tree stored flat inside an array supporting O(1) top(), O(log N) push/pop, and O(N) bottom-up heapify.\n• Trie: Character/bit edge tree answering dictionary prefix lookups in O(wordLength).\n\n### Hierarchical Trees, BSTs, AVL Balance & Heaps\n- **BST Invariant:** `every left key < root < every right key`, yielding **O(h)** lookup (`O(log n)` if self-balanced like AVL / Red-Black!).\n- **Min/Max Heap:** Only maintains `parent <= children` in a compact array (`left=2i+1`, `right=2i+2`), giving **O(1)** top-element peek & **O(log n)** priority insertion.\n- **Trie (Prefix Tree):** Searches/autocompletes words strictly in `O(wordLength)` independently of dictionary count.",
            "ar": "• شجرة BST: اليسار أصغر من العقدة واليمين أكبر، وعبور In-order يطبعها مرتبة. ولضمان عدم تحولها لقائمة مائلة عند إدخال أرقام مرتبة نستخدم التوازن الذاتي AVL أو Red-Black.\n• الكومة (Heap): أساس Priority Queue، قمتها O(1) والإدراج والحذف O(log N).\n• شجرة Trie: تخزن الحروف أو البتات للبحث بالبادئة في O(طول الكلمة).\n\n### مقارنة الأشجار البحثية، التوازن، الأكوام، و Trie\n- **شجرة البحث BST:** كل اليسار أصغر من الجذر وكل اليمين أكبر؛ وتضمن AVL/Red-Black بقاء الارتفاع لوغاريتمياً `O(log n)`.\n- **الكومة (Heap):** ترتب الأب مع أبنائه فقط وتُخزن بمصفوفة للوصول لأصغر/أكبر عنصر بـ **O(1)** وتحديث بـ **O(log n)**.\n- **شجرة البوادئ (Trie):** تبحث عن الكلمات حسب طول الكلمة فقط مستقلة عن حجم القاموس."
          },
          "questions": [
            {
              "id": "q-tree-bst-skew",
              "question": {
                "en": "If you insert [1, 2, 3, 4, 5] in sorted order into an UNBALANCED BST, what is its search complexity?",
                "ar": "عند إدخال الأرقام [1, 2, 3, 4, 5] مرتبة في شجرة بحث ثنائية غير متوازنة، كم يصبح تعقيد البحث؟"
              },
              "options": [
                {
                  "id": "log",
                  "text": {
                    "en": "Always O(log N)",
                    "ar": "يبقى O(log N) دائماً"
                  }
                },
                {
                  "id": "o1",
                  "text": {
                    "en": "O(1)",
                    "ar": "O(1)"
                  }
                },
                {
                  "id": "on",
                  "text": {
                    "en": "O(N) because every node attaches purely right like a singly linked list",
                    "ar": "O(N) لأنها تميل كلياً لليمين كقائمة خطية"
                  }
                }
              ],
              "correctAnswerId": "on",
              "explanation": {
                "en": "Sorted insertion creates a degenerate right-leaning chain of height N - 1, proving why balanced AVL/Red-Black trees are critical.",
                "ar": "الإدخال المرتب يُنتج سلسلة مائلة طولها N مما يلغي ميزة التفرع الثنائي دون توازن AVL."
              }
            }
          ]
        },
        {
          "id": "sec-tree-mechanics",
          "type": "theory",
          "title": {
            "en": "BST Invariant, Self-Balancing (AVL/Red-Black), Heaps & Tries",
            "ar": "الأشجار المتوازنة وكومة الأولوية Heap وشجرة البادئات Trie"
          },
          "isRequired": true,
          "content": {
            "en": "Hierarchies solve sorting, range lookup, priority scheduling, and string prefixes cleanly:\n\n1. BST Invariant: For every node `X`, left subtree `< X` and right subtree `> X`. Inorder traversal (`Left -> Node -> Right`) always visits elements in sorted ascending order! Self-balancing trees (AVL, Red-Black) guarantee height `O(log N)` even on sorted inserts.\n2. Binary Heap (`priority_queue`): Stored compactly in a plain array (`parent = i/2`, `children = 2i, 2i+1`) where every parent exceeds/precedes its children -> `O(1)` peek min/max, `O(log N)` push/pop.\n3. Trie (Prefix Tree): Branches by character per edge, matching or autocompleting strings of length `L` in `O(L)` independent of dictionary size.",
            "ar": "تمثّل الأشجار البيانات الهرمية وتحل مسائل الفرز والأولوية والبحث النصي:\n\n1. شجرة البحث الثنائية (BST): يسار كل عقدة أصغر منها ويمينها أكبر منها؛ والتمرير Inorder يطبع العناصر مرتبة. الأشجار المتوازنة (AVL/Red-Black) تضمن ارتفاعاً `O(log N)` دائماً.\n2. كومة الأولوية Binary Heap: تُخزن داخل مصفوفة بسيطة وتمنح أصغر/أكبر عنصر في `O(1)` والإدراج/الحذف في `O(log N)`.\n3. شجرة البادئات Trie: تبحث في سلاسل النصوص والإكمال التلقائي بزمن يعتمد على طول الكلمة `O(L)` فقط."
          },
          "questions": [
            {
              "id": "q-tree-bst-inorder",
              "question": {
                "en": "Which Binary Search Tree traversal visits keys in strictly ascending sorted order?",
                "ar": "أي طريقة مرور على شجرة البحث الثنائية BST تزور المفاتيح مرتبةً تصاعدياً؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "Inorder (Left, Node, Right)",
                    "ar": "Inorder (اليسار، العقدة، اليمين)"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Preorder (Node, Left, Right)",
                    "ar": "Preorder (العقدة، اليسار، اليمين)"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Level-order BFS",
                    "ar": "BFS بالمستويات"
                  }
                }
              ],
              "correctAnswerId": "c",
              "explanation": {
                "en": "Visiting smaller left keys before the root node and larger right keys afterward produces sorted order in O(N).",
                "ar": "زيارة اليسار الأصغر ثم الجذر ثم اليمين الأكبر تخرج المفاتيح مرتبة تماماً."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-tr-bst-operations",
      "displayOrder": 2,
      "title": {
        "en": "Binary Search Trees: Search, Insert & Delete",
        "ar": "شجرة البحث الثنائية: البحث والإدراج والحذف"
      },
      "description": {
        "en": "Focused session covering Binary Search Trees: Search, Insert & Delete inside Binary Trees, BST, AVL, Heaps & Tries.",
        "ar": "جلسة مركزة تغطي شجرة البحث الثنائية: البحث والإدراج والحذف ضمن وحدة الأشجار الثنائية و BST و AVL والكومات و Tries."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Maintain and query the BST Left < Node < Right invariant and understand AVL/Red-Black rotations."
        ],
        "ar": [
          "استخدام قاعدة شجرة البحث الثنائية وفهم حاجتنا لتوازن AVL و Red-Black."
        ]
      },
      "assessmentQuestionIds": [
        "DS-TREE-M-001",
        "EXP-TRE-102"
      ],
      "sections": [
        {
          "id": "sec-tree-code",
          "type": "code",
          "title": {
            "en": "Recursive BST Search & In-Order Traversal",
            "ar": "البحث والعبور الداخلي في BST"
          },
          "isRequired": true,
          "content": {
            "en": "### Traversals & Balance Inspection\n- **In-order** prints BST sorted; **Pre-order** clones structure; **Post-order** frees bottom-up cleanly.\n- Experiment directly inside the **BST Visualizer** below: try inserting balanced values vs strictly increasing values `10, 20, 30, 40`!",
            "ar": "### استعراض الأشجار وفحص التوازن\n- الاستعراض الوسطي (In-order) يخرج القيم مرتبة؛ والقبلي ينسخ البنية؛ والبعدي يحذف من الأسفل.\n- قارن في **محاكي BST** إدراج قيم متوازنة مع إدراج قيم مرتبة لتشاهد انحراف الشجرة."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Each comparison cuts one entire subtree branch out of consideration in O(height).",
            "ar": "كل مقارنة تستبعد أحد الفرعين كلياً فتنحدر بارتفاع الشجرة فقط."
          },
          "expectedOutput": "Returns true if target exists in BST",
          "questions": [
            {
              "id": "q-tree-skew",
              "question": {
                "en": "Inserting sorted keys `1, 2, 3, ..., 10000` into an UNBALANCED Binary Search Tree degrades search time to:",
                "ar": "إدراج الأرقام المرتبة `1..10000` في شجرة بحث ثنائية غير متوازنة يؤدي لتدهور البحث فيها إلى:"
              },
              "options": [
                {
                  "id": "b",
                  "text": {
                    "en": "O(1) constant lookup",
                    "ar": "O(1) دائماً"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "O(log N) strictly",
                    "ar": "O(log N) بالتأكيد"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "O(N) because every element attaches down the right spine like a Linked List",
                    "ar": "O(N) لأنها تميل لجهة واحدة وتصبح شبيهة بقائمة مترابطة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Without AVL/Red-Black rotations, sorted insertions create height N skew.",
                "ar": "بدون موازنة تتمدد الشجرة إلى ارتفاع N على فرع واحد فتفقد ميزة التقسيم الثنائي."
              }
            }
          ]
        },
        {
          "id": "sec-tree-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive BST Insert, Search & Traversal Lab",
            "ar": "محاكي شجرة البحث الثنائية التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Binary Search Tree Invariant & Traversals\nInsert keys dynamically and confirm every node maintains `left < node < right`.\n\n**Experiments to Run:**\n1. Insert balanced keys (e.g. `50, 30, 70, 20, 40`) and inspect search depth.\n2. Now insert ascending keys (`10, 20, 30, 40, 50`) to observe BST skew degradation toward `O(n)`.\n3. Run in-order output confirmation.",
            "ar": "### المعمل التفاعلي: شجرة البحث الثنائية BST والتوازن\nأدرج قيماً واختبر شرط الشجرة `يسار < عقدة < يمين`.\n\n**تجارب مقترحة:**\n1. أدرج قيماً متوازنة لمشاهدة عمق البحث اللوغاريتمي.\n2. أدرج قيماً مرتبة تصاعدياً لتلاحظ انحراف الشجرة نحو O(n).\n3. تتبّع الاستعراض الوسطي Sorted Output."
          },
          "interactiveModuleId": "tree-bst-visualizer"
        }
      ]
    },
    {
      "id": "sess-tr-balanced-avl-rb",
      "displayOrder": 3,
      "title": {
        "en": "Self-Balancing Trees: AVL Rotations & Red-Black",
        "ar": "الأشجار المتوازنة: دورانات AVL والأحمر-الأسود"
      },
      "description": {
        "en": "Focused session covering Self-Balancing Trees: AVL Rotations & Red-Black inside Binary Trees, BST, AVL, Heaps & Tries.",
        "ar": "جلسة مركزة تغطي الأشجار المتوازنة: دورانات AVL والأحمر-الأسود ضمن وحدة الأشجار الثنائية و BST و AVL والكومات و Tries."
      },
      "estimatedMinutes": 20,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose Binary Heaps for min/max priority queues and Tries for O(L) prefix search."
        ],
        "ar": [
          "استخدام Binary Heap لطوابير الأولوية و Trie للبحث السريع بالبادئات."
        ]
      },
      "assessmentQuestionIds": [
        "DS-AVL-M-001",
        "DS-TRE-E-006",
        "DS-RB-H-001"
      ],
      "sections": [
        {
          "id": "sec-tree-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Confusing BST with Heap Rules",
            "ar": "أخطاء شائعة: الخلط بين خصائص BST وHeap"
          },
          "isRequired": true,
          "content": {
            "en": "Remember: a Min-Heap guarantees parent <= children, NOT left < right! Searching an arbitrary target in a Heap still costs O(N); use Heaps ONLY for fast minimum/maximum extraction (like Dijkstra or Top-K) and balanced BSTs for full sorted ordering.\n\n### Common Tree Confusions\n- Do NOT confuse **Heap** (`parent <= child`) with **BST** (`left < parent < right`); an In-order scan on a Heap is NOT sorted.\n- Always guard null children cleanly before reading `node.left` / `node.val`.",
            "ar": "لا تخلط بين القواعد: في Min-Heap الأب أصغر من أبنائه فقط دون ترتيب بين اليسار واليمين، لذا فالـ Heap مخصص لاستخراج الأصغر/الأكبر (`O(log N)`) وليس للبحث العشوائي.\n\n### أخطاء شائعة في هياكل الأشجار\n- لا تخلط بين الكومة و BST؛ الكومة لا تضمن ترتيب اليسار قبل اليمين ولا تفيد في الاستعراض المرتب.\n- تحقق دوماً من أن العقدة غير فارغة (`null`) قبل الوصول لأبنائها."
          },
          "questions": [
            {
              "id": "q-tree-heap-search",
              "question": {
                "en": "Which operation does a Binary Min-Heap handle fastest (O(1) peek, O(log N) update) that an unsorted array cannot match cleanly?",
                "ar": "ما العملية التي يتفوق فيها Binary Min-Heap (`O(1)` للمعاينة و`O(log N)` للاستخراج) ولا تنافسه فيها المصفوفة غير المرتبة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Repeatedly accessing and popping the current minimum element in priority schedules",
                    "ar": "استخراج العنصر الأصغر/الأعلى أولوية بشكل متكرر"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Arbitrary key-value hashing",
                    "ar": "تجزئة المفاتيح العشوائية"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Counting sorted range frequencies in O(1)",
                    "ar": "حساب تكرار أي عنصر في O(1)"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Heaps track the extreme min/max element at the root (`index 0`) dynamically.",
                "ar": "تحافظ الكومة دائماً على أصغر أو أكبر عنصر عند الجذر لتسريع طوابير الأولوية وخوارزمية ديكسترا."
              }
            }
          ]
        },
        {
          "id": "sec-tree-summary",
          "type": "summary",
          "title": {
            "en": "Trees, Heaps & Tries Summary",
            "ar": "ملخص الأشجار والكومات وTrie"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Balanced BST: O(log N) sorted search, predecessor/successor, and range queries.\n- Heap: array-backed O(log N) priority queue.\n- Trie: prefix autocomplete matching character-by-character in O(|word|).\n\n### Applied Drill\nTrace BST deletion of a node having TWO children: replace cleanly with its In-order Successor (minimum node of its right subtree).",
            "ar": "الخلاصة:\n- Balanced BST للترتيب والنطاقات، وHeap للأولوية، وTrie للبادئات النصية.\n\n### تمرين عملي\nتتبّع حذف عقدة تملك ابنين من BST عبر استبدالها بأصغر عقدة في فرعها الأيمن (In-order Successor)."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DS-HEAP-M-001",
    "DS-PQ-M-001",
    "DS-TRE-M-004",
    "EXP-TRE-103"
  ]
})
    ]
  }),
  "concept-graphs": defineConcept({
    id: "concept-graphs",
    title: {"en":"Graphs & Representations","ar":"الرسوم البيانية وتمثيلاتها"},
    description: {"en":"Vertices, edges, adjacency lists vs adjacency matrices, graph invariants, and bipartite/tree properties.","ar":"الرؤوس والحواف، قائمة المجاورة مقابل المصفوفة، وخصائص الرسوم."},
    units: [
defineUnit({
  "id": "unit-graphs-foundations",
  "version": 1,
  "isFreeTier": true,
  "title": {
    "en": "Graph Foundations & Representations (Shared)",
    "ar": "أساسيات الرسوم البيانية وتمثيلاتها (مشترك)"
  },
  "description": {
    "en": "Directed/undirected, weighted/unweighted graphs, Adjacency List O(V+E) vs Matrix O(V^2), and Graph invariants.",
    "ar": "الرسوم الموجهة والموزونة، التمثيل بقائمة المجاورة والمصفوفة، والخصائص الرياضية للرسوم."
  },
  "difficulty": "intermediate",
  "estimatedMinutes": 50,
  "tags": [
    "graphs",
    "adjacency-list",
    "adjacency-matrix",
    "discrete-math"
  ],
  "prerequisites": [
    {
      "enforcement": "hard_lock",
      "logicalOperator": "all",
      "conditions": [
        {
          "type": "unit",
          "targetId": "unit-arrays-foundations"
        }
      ]
    }
  ],
  "objectives": {
    "en": [
      "Model networks, maps, and dependencies as vertices V and edges E.",
      "Choose between Adjacency List O(V + E) and Adjacency Matrix O(V²) by graph density.",
      "Verify fundamental graph properties (Handshaking Lemma, Trees = connected + V-1 edges, Bipartite = no odd cycles)."
    ],
    "ar": [
      "نمذجة الشبكات والخرائط والتبعيات كرؤوس V وحواف E.",
      "الاختيار بين قائمة المجاورة O(V+E) والمصفوفة O(V²) حسب كثافة الحواف.",
      "فهم خصائص الرسوم الأساسية والشجرة والـ Bipartite."
    ]
  },
  "quizConfig": {
    "passPercentage": 60,
    "questionCount": 5
  },
  "interactiveModuleIds": [
    "graph-traversal-visualizer"
  ],
  "externalReferences": [
    {
      "title": "CP-Algorithms: Graph Representations & Traversals",
      "url": "https://cp-algorithms.com/graph/breadth-first-search.html",
      "type": "cp_platform",
      "source": "CP-Algorithms",
      "category": "Graphs",
      "language": "en",
      "description": {
        "en": "Graph representations, BFS shortest hops, and DFS properties.",
        "ar": "تمثيل الرسوم البيانية وخوارزميات التمرير."
      }
    },
    {
      "title": "USACO Guide: Depth-First Search & Components",
      "url": "https://usaco.guide/silver/dfs",
      "type": "article",
      "source": "USACO Guide",
      "category": "Graphs",
      "language": "en",
      "description": {
        "en": "Graph representations, connected components, and bipartiteness.",
        "ar": "تمثيل الرسوم البيانية والمكونات المترابطة."
      }
    },
    {
      "title": "VisuAlgo: Graph Data Structures & Traversals",
      "url": "https://visualgo.net/en/graphds",
      "type": "article",
      "source": "VisuAlgo",
      "category": "Visualizers",
      "language": "en",
      "description": {
        "en": "Adjacency matrix vs list interactive comparisons.",
        "ar": "مقارنة تفاعلية بين تمثيلات الرسم البياني."
      }
    }
  ],
  "sessions": [
    {
      "id": "sess-gr-terminology-dags",
      "displayOrder": 1,
      "title": {
        "en": "Graph Terminology, Degrees & Directed/DAGs",
        "ar": "مصطلحات الرسوم البيانية والدرجات والرسوم الموجهة DAG"
      },
      "description": {
        "en": "Focused session covering Graph Terminology, Degrees & Directed/DAGs inside Graph Foundations & Representations (Shared).",
        "ar": "جلسة مركزة تغطي مصطلحات الرسوم البيانية والدرجات والرسوم الموجهة DAG ضمن وحدة أساسيات الرسوم البيانية وتمثيلاتها (مشترك)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 3,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Model networks, maps, and dependencies as vertices V and edges E."
        ],
        "ar": [
          "نمذجة الشبكات والخرائط والتبعيات كرؤوس V وحواف E."
        ]
      },
      "externalReferences": [
        {
          "title": "CP-Algorithms: Graph Representations & Traversals",
          "url": "https://cp-algorithms.com/graph/breadth-first-search.html",
          "type": "cp_platform",
          "source": "CP-Algorithms",
          "category": "Graphs",
          "language": "en",
          "description": {
            "en": "Graph representations, BFS shortest hops, and DFS properties.",
            "ar": "تمثيل الرسوم البيانية وخوارزميات التمرير."
          }
        },
        {
          "title": "USACO Guide: Depth-First Search & Components",
          "url": "https://usaco.guide/silver/dfs",
          "type": "article",
          "source": "USACO Guide",
          "category": "Graphs",
          "language": "en",
          "description": {
            "en": "Graph representations, connected components, and bipartiteness.",
            "ar": "تمثيل الرسوم البيانية والمكونات المترابطة."
          }
        },
        {
          "title": "VisuAlgo: Graph Data Structures & Traversals",
          "url": "https://visualgo.net/en/graphds",
          "type": "article",
          "source": "VisuAlgo",
          "category": "Visualizers",
          "language": "en",
          "description": {
            "en": "Adjacency matrix vs list interactive comparisons.",
            "ar": "مقارنة تفاعلية بين تمثيلات الرسم البياني."
          }
        }
      ],
      "assessmentQuestionIds": [
        "AL-GRAPH-E-001",
        "DS-GRP-M-004"
      ],
      "sections": [
        {
          "id": "sec-graph-theory",
          "type": "theory",
          "title": {
            "en": "Adjacency List vs Adjacency Matrix & Invariants",
            "ar": "قائمة المجاورة مقابل مصفوفة المجاورة"
          },
          "isRequired": true,
          "content": {
            "en": "Graphs G = (V, E) represent pairwise relationships:\n• Adjacency List (`vector<vector<int>> adj(V)`): Takes O(V + E) space: the default choice when V = 10⁵.\n• Adjacency Matrix (`bool adj[V][V]`): Takes O(V²) space: gives O(1) edge check for dense small graphs (V <= 500).\n• Key Invariants: Sum of degrees = 2E; any connected acyclic undirected graph has V - 1 edges (a Tree); a graph is Bipartite iff it contains zero odd-length cycles.\n\n### Graph Representations & Degree Math\n- **Adjacency List (`vector<vector<int>>`):** Space `O(V + E)` and iterates a node's true neighbors cleanly  -  default choice for nearly all sparse real-world graphs.\n- **Adjacency Matrix (`V x V`):** O(1) edge check `(u, v)`, yet costs `O(V^2)` memory (impossible at `V = 100,000`).\n- A tree is simply a connected acyclic undirected graph with `|E| = |V| - 1`.",
            "ar": "تتكون الرسوم من رؤوس V وحواف E:\n• قائمة المجاورة O(V + E): الخيار المعياري للرسوم الضخمة متناثرة الحواف.\n• مصفوفة المجاورة O(V²): للرسوم الصغيرة الكثيفة مع فحص وجود الحافة في O(1).\n• قواعد جوهرية: مجموع الدرجات = 2E، والشجرة تحوي V - 1 حافة، والرسم الثنائي Bipartite يخلو من الدورات الفردية.\n\n### تمثيل الرسوم البيانية ومعادلات الدرجات\n- **قائمة التجاور (Adjacency List):** مساحتها `O(V + E)` وهي الأنسب للرسوم المتباعدة الواقعية.\n- **مصفوفة التجاور (Adjacency Matrix):** تفحص وجود الحافة في `O(1)` لكنها تستهلك مساحة `O(V^2)` ضخمة.\n- الشجرة ليست سوى رسم غير موجه متصل وخالٍ من الدورات بعدد حواف `|V| - 1`."
          },
          "questions": [
            {
              "id": "q-graph-rep",
              "question": {
                "en": "For a road network of 1,000,000 intersections where each connects to at most 4 roads, which representation avoids running out of memory?",
                "ar": "لشبكة طرق تضم مليون تقاطع يتصل كل منها بـ 4 شوارع كحد أقصى، أي تمثيل يمنع نفاد الذاكرة؟"
              },
              "options": [
                {
                  "id": "list",
                  "text": {
                    "en": "Adjacency List: O(V + E) consumes ~tens of MB instead of O(V²) requiring Terabytes!",
                    "ar": "قائمة المجاورة O(V + E) التي تحتاج عشرات الميجابايتات بدلاً من مصفوفة O(V²) التي تستهلك تيرابايتات!"
                  }
                },
                {
                  "id": "mat",
                  "text": {
                    "en": "Adjacency Matrix of 10⁶ × 10⁶ booleans",
                    "ar": "مصفوفة مجاورة بحجم 10⁶ × 10⁶"
                  }
                },
                {
                  "id": "stack",
                  "text": {
                    "en": "Single global variable",
                    "ar": "متغير عام واحد"
                  }
                }
              ],
              "correctAnswerId": "list",
              "explanation": {
                "en": "(10⁶)² = 10¹² cells ~ 1 TB of RAM, whereas an Adjacency List holds just ~4·10⁶ edges cleanly.",
                "ar": "المصفوفة هنا تحتاج 10¹² خانة (تيرابايت) مستحيلة التخصيص، بينما القائمة تخزن الحواف الموجودة فقط."
              }
            }
          ]
        },
        {
          "id": "sec-graph-mechanics",
          "type": "theory",
          "title": {
            "en": "Adjacency List vs Matrix, Connected Components & DAGs",
            "ar": "قائمة الجوار مقابل المصفوفة والمكونات المتصلة والـ DAG"
          },
          "isRequired": true,
          "content": {
            "en": "Graphs model arbitrary relationships `G = (V, E)` across maps, dependency builds, and social networks:\n\n1. Sparse Graphs -> Adjacency List (`O(V + E)` space): Stores ONLY actual edges per vertex; iterates direct neighbors fast without checking empty pairs.\n2. Dense Graphs (`E ~ V^2`) -> Adjacency Matrix (`O(V^2)` space): Allows instant `O(1)` lookup of `hasEdge(u, v)` at quadratic memory cost.\n3. Directed Acyclic Graphs (DAGs): Graphs with zero directed cycles accept a **Topological Sort**, ordering build steps or course prerequisites so every dependency executes first!\n\n### Graph Representations & Degree Math\n- **Adjacency List (`vector<vector<int>>`):** Space `O(V + E)` and iterates a node's true neighbors cleanly  -  default choice for nearly all sparse real-world graphs.\n- **Adjacency Matrix (`V x V`):** O(1) edge check `(u, v)`, yet costs `O(V^2)` memory (impossible at `V = 100,000`).\n- A tree is simply a connected acyclic undirected graph with `|E| = |V| - 1`.",
            "ar": "تمثل الرسوم البيانية `G = (V, E)` العلاقات العامة من خرائط الطرق حتى التبعيات البرمجية:\n\n1. قائمة الجوار Adjacency List بذاكرة `O(V + E)`: الخيار القياسي لمعظم المسائل وتمر على الجيران الفعليين فقط.\n2. مصفوفة الجوار `O(V^2)`: تفحص وجود الحافة في `O(1)` لكنها تستهلك ذاكرة تربيعية.\n3. الرسم الموجّه الخالي من الدورات (DAG): يقبل ترتيباً طوبولوجياً يحترم جميع المتطلبات السابقة قبل كل مهمة.\n\n### تمثيل الرسوم البيانية ومعادلات الدرجات\n- **قائمة التجاور (Adjacency List):** مساحتها `O(V + E)` وهي الأنسب للرسوم المتباعدة الواقعية.\n- **مصفوفة التجاور (Adjacency Matrix):** تفحص وجود الحافة في `O(1)` لكنها تستهلك مساحة `O(V^2)` ضخمة.\n- الشجرة ليست سوى رسم غير موجه متصل وخالٍ من الدورات بعدد حواف `|V| - 1`."
          },
          "questions": [
            {
              "id": "q-graph-matrix-mem",
              "question": {
                "en": "A road network has 100,000 cities (`V = 10^5`) and 250,000 roads (`E = 2.5e5`). Why will an Adjacency Matrix crash?",
                "ar": "شبكة طرق تضم 100,000 مدينة و250,000 طريق، لماذا ستتسبب مصفوفة الجوار (`V x V`) في نفاد الذاكرة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "A `10^5 x 10^5` matrix requires 10 billion cells (~10 to 40 GB RAM), whereas an Adjacency List holds just 250k edges cleanly",
                    "ar": "لأن مصفوفة `10^5 x 10^5` تتطلب 10 مليارات خانة بينما قائمة الجوار تحجز مساحات للحواف الفعلية فقط"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Adjacency matrices cannot store undirected edges",
                    "ar": "المصفوفة لا تدعم الحواف غير الموجهة"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Adjacency lists run slower per neighbor",
                    "ar": "لأن قائمة الجوار أبطأ"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Sparse graphs (`E << V^2`) waste >99.9% of matrix cells; Adjacency Lists scale cleanly in `O(V + E)`.",
                "ar": "الرسوم المتفرقة تُهدر 99.9% من المصفوفة، لذا فإن Adjacency List أنسب في مساحة `O(V+E)`."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sess-gr-representations",
      "displayOrder": 2,
      "title": {
        "en": "Adjacency Matrix vs Adjacency List Trade-offs",
        "ar": "مصفوفة التجاور مقابل قائمة التجاور ومفاضلاتهما"
      },
      "description": {
        "en": "Focused session covering Adjacency Matrix vs Adjacency List Trade-offs inside Graph Foundations & Representations (Shared).",
        "ar": "جلسة مركزة تغطي مصفوفة التجاور مقابل قائمة التجاور ومفاضلاتهما ضمن وحدة أساسيات الرسوم البيانية وتمثيلاتها (مشترك)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Choose between Adjacency List O(V + E) and Adjacency Matrix O(V²) by graph density."
        ],
        "ar": [
          "الاختيار بين قائمة المجاورة O(V+E) والمصفوفة O(V²) حسب كثافة الحواف."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-graph-code",
          "type": "code",
          "title": {
            "en": "Building an Undirected Weighted Adjacency List",
            "ar": "بناء قائمة مجاورة غير موجهة وموزونة"
          },
          "isRequired": true,
          "content": {
            "en": "### Directed vs Undirected Wiring & Traversal Lab\n- Note directed edges push solely `adj[u].push_back(v)`, whereas undirected edges push symmetrically in both directions.\n- Test graph construction and neighbor traversal interactively in the **Graph Visualizer** below.",
            "ar": "### التمثيل الموجه مقابل غير الموجه\n- الحافة الموجهة تُضاف من `u` إلى `v` فقط، أما غير الموجهة فتضاف للطرفين معاً.\n- استكشف استعراض الرسم في **محاكي Graph Traversal** بالأسفل."
          },
          "codeLanguage": "cpp",
          "codeExplanation": {
            "en": "Each adjacency list edge stores destination + weight neatly for BFS, DFS, Dijkstra, or Prim.",
            "ar": "تخزن القائمة الجار والوزن معاً وتناسب كل خوارزميات الرسوم الحديثة."
          },
          "expectedOutput": "Builds O(V + E) weighted adjacency list",
          "questions": [
            {
              "id": "q-graph-undirected-push",
              "question": {
                "en": "When building an Adjacency List for an UNDIRECTED graph edge `(u, v)`, what must your code insert?",
                "ar": "عند تمثيل حافة غير موجّهة `(u, v)` في قائمة الجوار Adjacency List، ما الإضافة اللازمة؟"
              },
              "options": [
                {
                  "id": "a",
                  "text": {
                    "en": "Push `v` onto `adj[u]` AND push `u` onto `adj[v]`",
                    "ar": "إضافة `v` لجوار `u` وإضافة `u` لجوار `v`"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Push only to the smaller vertex index",
                    "ar": "الإضافة للفهرس الأصغر فقط"
                  }
                },
                {
                  "id": "c",
                  "text": {
                    "en": "Sort every edge lexicographically",
                    "ar": "فرز كل الحواف أبجدياً"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Bidirectional travel along an undirected edge requires symmetric entries in both endpoints' neighbor lists.",
                "ar": "الحافة غير الموجهة تسمح بالعبور في الاتجاهين، لذا تُسجّل لدى الطرفين."
              }
            }
          ]
        },
        {
          "id": "sec-graph-interactive",
          "type": "interactive",
          "title": {
            "en": "Interactive Graph & Traversal Lab",
            "ar": "مختبر الرسوم البيانية التفاعلي"
          },
          "isRequired": true,
          "content": {
            "en": "### Guided Lab: Comparing BFS Layer Waves vs DFS Depth Paths\nSwitch between Queue-driven Breadth-First Search and Stack/Recursive Depth-First Search on the same graph.\n\n**Experiments to Run:**\n1. Run BFS from root and verify level-by-level hop distances (unweighted shortest path).\n2. Run DFS and watch backtracking when a branch terminates.\n3. Compare visited order between BFS and DFS.",
            "ar": "### المعمل التفاعلي: مقارنة البحث العرضي BFS والعمقي DFS\nبدّل بين BFS المعتمد على الرتل و DFS المعتمد على التعمق.\n\n**تجارب مقترحة:**\n1. شغّل BFS لمشاهدة مسح العقد طبقة بطبقة (أقصر مسار بالخطوات).\n2. شغّل DFS لملاحظة التعمق والتراجع عند المسارات المسدودة.\n3. قارن ترتيب الزيارة بينهما."
          },
          "interactiveModuleId": "graph-traversal-visualizer"
        }
      ]
    },
    {
      "id": "sess-gr-trees-bipartite",
      "displayOrder": 3,
      "title": {
        "en": "Trees (E = V - 1), Connectedness & Bipartite Graphs",
        "ar": "الأشجار والاتصال والرسوم ثنائية التجزئة"
      },
      "description": {
        "en": "Focused session covering Trees (E = V - 1), Connectedness & Bipartite Graphs inside Graph Foundations & Representations (Shared).",
        "ar": "جلسة مركزة تغطي الأشجار والاتصال والرسوم ثنائية التجزئة ضمن وحدة أساسيات الرسوم البيانية وتمثيلاتها (مشترك)."
      },
      "estimatedMinutes": 17,
      "requiresAssessment": true,
      "assessmentQuestionCount": 5,
      "passPercentage": 60,
      "objectives": {
        "en": [
          "Verify fundamental graph properties (Handshaking Lemma, Trees = connected + V-1 edges, Bipartite = no odd cycles)."
        ],
        "ar": [
          "فهم خصائص الرسوم الأساسية والشجرة والـ Bipartite."
        ]
      },
      "assessmentQuestionIds": [],
      "sections": [
        {
          "id": "sec-graph-pitfalls",
          "type": "pitfalls",
          "title": {
            "en": "Pitfalls: Missing Visited Tracking & Undirected Parent False Cycles",
            "ar": "أخطاء شائعة: نسيان مصفوفة visited في الرسوم ذات الدورات"
          },
          "isRequired": true,
          "content": {
            "en": "Unlike trees, general graphs contain cycles! Traversals without a boolean `visited[node]` array bounce endlessly across edges (`0 -> 1 -> 0 -> 1...`). When checking cycles in undirected graphs, ignore the immediate `parent` node edge cleanly.\n\n### Crucial Graph Bugs\n- Forgetting `visited[node] = true` triggers infinite traversal loops on cyclic graphs.\n- Remember undirected cycle checks MUST ignore returning directly along the `parent` edge.",
            "ar": "على عكس الأشجار، تحتوي الرسوم البيانية على دورات؛ لذا فنسيان تسجيل `visited[u]` يعلق التنقل في حلقة أبدية.\n\n### أخطاء حرجة في الرسوم البيانية\n- إهمال مصفوفة `visited` يدخل الخوارزمية في حلقة لانهائية بمجرد وجود دورة.\n- في الرسوم غير الموجهة استثنِ الأب المباشر حتى لا يُحسب طريق الذهاب والعودة دورةً."
          },
          "questions": [
            {
              "id": "q-graph-visited",
              "question": {
                "en": "When marking nodes as visited in BFS, why mark `visited[neighbor] = true` right when PUSHING into the queue instead of when popping?",
                "ar": "عند تنفيذ BFS، لماذا نسجل `visited[neighbor] = true` لحظة إدخال الجار في الرتل Queue وليس عند إخراجه؟"
              },
              "options": [
                {
                  "id": "c",
                  "text": {
                    "en": "It turns BFS into Bellman-Ford",
                    "ar": "يحول BFS إلى بيلمان فورد"
                  }
                },
                {
                  "id": "a",
                  "text": {
                    "en": "Marking upon push prevents multiple neighbors from enqueuing the exact same node repeatedly (exponential duplicate bloat)",
                    "ar": "لمنع إدراج العقدة نفسها عدة مرات في الرتل عبر جيران مختلفين مما يضخم الذاكرة والوقت"
                  }
                },
                {
                  "id": "b",
                  "text": {
                    "en": "Queues reject unmarked nodes",
                    "ar": "لأن الرتل يرفض العقد غير المزورة"
                  }
                }
              ],
              "correctAnswerId": "a",
              "explanation": {
                "en": "Marking at enqueue guarantees each vertex enters the BFS queue at most once (`O(V + E)`).",
                "ar": "الوسم وقت الإدراج يضمن دخول كل رأس للرتل مرة واحدة على الأكثر."
              }
            }
          ]
        },
        {
          "id": "sec-graph-summary",
          "type": "summary",
          "title": {
            "en": "Graph Representations Summary",
            "ar": "ملخص أساسيات الرسوم البيانية"
          },
          "isRequired": true,
          "content": {
            "en": "Key Takeaways:\n- Adjacency List (`O(V + E)`) fits virtually all sparse problems and BFS/DFS traversals.\n- Store `(neighbor, weight)` pairs cleanly for weighted graphs.\n- DAGs (cycle-free directed graphs) permit valid topological dependency orders.\n\n### Applied Check\nDetermine maximum edge density in a simple undirected graph of `10` vertices (`V*(V-1)/2 = 45` edges) and confirm sum of degrees equals `2 * E`.",
            "ar": "الخلاصة:\n- استخدم قائمة الجوار للحجم `O(V + E)`، وأزواج `(الجار، الوزن)` للرسوم الموزونة.\n\n### تمرين تطبيقي\nاحسب أقصى عدد حواف ممكن في رسم غير موجه بسيط من `10` عقد، وتأكد من أن مجموع الدرجات يساوي ضعف الحواف."
          }
        }
      ]
    }
  ],
  "extraAssessmentQuestionIds": [
    "DS-ADJL-E-001",
    "DS-ADJM-E-001",
    "DM-GTREE-E-001",
    "DM-BIP-M-001",
    "DM-GPROP-E-001",
    "DS-GRP-E-002",
    "DS-GRP-M-003",
    "DS-GRP-H-005",
    "DS-GRP-E-006",
    "EXP-GRP-101",
    "EXP-GRP-102",
    "EXP-GRP-103",
    "EXP-GRP-104"
  ]
})
    ]
  })
};
