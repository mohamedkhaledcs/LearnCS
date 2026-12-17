import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 01. sess-cb-hardware-model (need 1)
  {
    id: "V2-D10A-001",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Hardware",
    subtopic: "CPU Cache & Locality",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does a modern CPU place small L1 and L2 SRAM caches directly on the processor die alongside gigabytes of main DRAM?",
      ar: "لماذا يضع المعالج الحديث ذاكرة مخبئية L1 وL2 من نوع SRAM على شريحة المعالج مباشرة بجانب غيغابايتات من ذاكرة DRAM؟"
    },
    correct: {
      en: "Spatial and temporal locality let fast SRAM serve frequent accesses",
      ar: "تسمح المحلية الزمنية والمكانية بخدمة الوصول المتكرر بسرعة عالية"
    },
    distractors: [
      {
        en: "SRAM persists user files across power loss whenever the NVMe controller enters sleep state",
        ar: "تحفظ ذاكرة SRAM ملفات المستخدم عند انقطاع الكهرباء كلما دخل متحكم NVMe وضع السكون"
      },
      {
        en: "DRAM modules cannot physically store floating-point numbers without L1 cache conversion",
        ar: "لا تستطيع وحدات DRAM تخزين الأعداد العشرية العائمة دون تحويلها أولا عبر ذاكرة L1"
      },
      {
        en: "Main memory addresses only become visible to the operating system after passing L2",
        ar: "لا تصبح عناوين الذاكرة الرئيسية مرئية لنظام التشغيل إلا بعد مرورها بذاكرة L2"
      }
    ],
    explanation: {
      en: "Programs repeatedly reuse recent addresses (temporal locality) and nearby bytes (spatial locality), so small on-die SRAM caches dramatically cut DRAM latency.",
      ar: "تعيد البرامج استخدام العناوين الحديثة والمتجاورة باستمرار، مما يجعل الذاكرة المخبئية الصغيرة على الشريحة تقلص زمن انتظار DRAM بشكل هائل."
    }
  },

  // 02. sess-cb-os-interface (need 2)
  {
    id: "V2-D10A-002",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "Operating Systems",
    subtopic: "Context Switching & PCB",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When the OS scheduler preempts Process A to run Process B on a CPU core, what must the kernel preserve in Process A's Process Control Block (PCB)?",
      ar: "عندما يوقف مجدول نظام التشغيل العملية A مؤقتا لتشغيل العملية B على نواة المعالج، ما الذي يجب أن تحفظه النواة في كتلة التحكم بالعملية PCB؟"
    },
    correct: {
      en: "CPU registers, program counter, and memory mapping state",
      ar: "سجلات المعالج وعداد البرنامج وحالة ربط الذاكرة"
    },
    distractors: [
      {
        en: "Every byte of the executable binary copied fresh from the SSD before pausing execution",
        ar: "نسخة كاملة من الملف التنفيذي يعاد قراءتها من القرص الصلب SSD قبل تعليق التنفيذ"
      },
      {
        en: "Only the source file path and the user login password used to launch the terminal session",
        ar: "مسار الملف المصدري وكلمة مرور المستخدم المستخدمة لفتح جلسة الطرفية فقط"
      },
      {
        en: "All compiled machine instructions flushed back into external swap partitions on disk",
        ar: "جميع تعليمات الآلة المترجمة بعد تفريغها قسرا إلى قسم التبديل swap على القرص"
      }
    ],
    explanation: {
      en: "Saving CPU registers, the instruction pointer (PC), stack pointer, and page table pointers in the PCB allows the kernel to resume Process A seamlessly later.",
      ar: "حفظ السجلات وعداد التعليمات ومؤشر المكدس وجداول الصفحات في PCB يتيح للنواة استئناف العملية لاحقا من النقطة نفسها."
    }
  },
  {
    id: "V2-D10A-003",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-os-interface",
    domain: "Programming Fundamentals",
    topic: "Operating Systems",
    subtopic: "Syscall Overhead & Buffering",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Why does reading a 10 MB file one byte at a time via unbuffered `read(fd, &ch, 1)` system calls run orders of magnitude slower than reading 4 KB blocks?",
      ar: "لماذا تكون قراءة ملف حجمه 10 ميغابايت بايتا واحدا في كل مرة عبر نداء النظام `read(fd, &ch, 1)` أبطأ بأضعاف مضاعفة من قراءة كتل بحجم 4 كيلوبايت؟"
    },
    correct: {
      en: "Each call pays a user-to-kernel mode switch and trap cost",
      ar: "يدفع كل نداء تكلفة التبديل بين وضع المستخدم والنواة"
    },
    distractors: [
      {
        en: "Single-byte reads bypass hardware RAM completely and force physical disk spins per byte",
        ar: "القراءة ببايت واحد تتجاوز الذاكرة الرئيسية وتفرض دوران القرص الصلب فعليا لكل بايت"
      },
      {
        en: "The CPU clock automatically throttles down to 1 MHz whenever a buffer is under 64 bytes",
        ar: "يخفض المعالج تردده تلقائيا إلى 1 ميغاهيرتز كلما كان حجم المخزن المؤقت أقل من 64 بايت"
      },
      {
        en: "File descriptors are automatically closed and reopened by the scheduler after every byte",
        ar: "يقوم المجدول بإغلاق واصف الملف وإعادة فتحه تلقائيا بعد قراءة كل بايت منفرد"
      }
    ],
    explanation: {
      en: "Ten million syscalls trigger ten million user/kernel privilege transitions, context saves, and permission checks, whereas 4 KB buffering cuts syscalls by ~4000x.",
      ar: "عشرة ملايين نداء نظام تفرض عشرة ملايين انتقال بين وضعي المستخدم والنواة، بينما القراءة بكتل 4 كيلوبايت تقلل النداءات بآلاف المرات."
    }
  },

  // 03. sess-drep-encoding-ieee754 (need 2)
  {
    id: "V2-D10A-004",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-encoding-ieee754",
    domain: "Programming Fundamentals",
    topic: "Data Representation",
    subtopic: "IEEE-754 Signed Zero",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In IEEE-754 floating-point arithmetic, how do `+0.0` and `-0.0` behave when tested with `===` versus evaluated in `1.0 / x`?",
      ar: "في حساب الأعداد العائمة وفق IEEE-754، كيف يتصرف `+0.0` و`-0.0` عند مقارنتهما بـ `===` مقابل حساب `1.0 / x`؟"
    },
    correct: {
      en: "They compare equal (`true`), yet produce `+Infinity` and `-Infinity`",
      ar: "يتساويان في المقارنة (`true`) لكنهما ينتجان `+Infinity` و`-Infinity`"
    },
    distractors: [
      {
        en: "They compare unequal (`false`) because their sign bits differ in binary memory layout",
        ar: "يختلفان في المقارنة (`false`) لأن بت الإشارة يختلف في التمثيل الثنائي بالذاكرة"
      },
      {
        en: "Both raise a hardware divide-by-zero exception and return `NaN` during division",
        ar: "يرفع كلاهما استثناء القسمة على صفر في العتاد ويعيدان `NaN` عند تنفيذ القسمة"
      },
      {
        en: "Negative zero automatically coerces into `-1.0` before any division operation starts",
        ar: "يتحول الصفر السالب تلقائيا إلى `-1.0` قبل بدء أي عملية قسمة حسابية"
      }
    ],
    explanation: {
      en: "IEEE-754 mandates `+0.0 === -0.0` for numeric equality, while preserving the sign bit so `1.0 / +0.0` is `+Infinity` and `1.0 / -0.0` is `-Infinity`.",
      ar: "يفرض المعيار تساوي الصفرين في المقارنة مع الاحتفاظ ببت الإشارة بحيث تنتج القسمة `+Infinity` و`-Infinity`."
    }
  },
  {
    id: "V2-D10A-005",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-encoding-ieee754",
    domain: "Programming Fundamentals",
    topic: "Encoding",
    subtopic: "Code Units vs Code Points",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "Why does `\"\\u{1F680}\".length` (the single rocket emoji `\"🚀\"`) evaluate to `2` in JavaScript and Java strings?",
      ar: "لماذا تعيد خاصية `.length` للرمز التعبيري الواحد `\"🚀\"` القيمة `2` في سلاسل جافاسكريبت وجافا؟"
    },
    correct: {
      en: "UTF-16 encodes astral code points using a 2-unit surrogate pair",
      ar: "يرمز UTF-16 الرموز الفوقية باستخدام زوج بديل من وحدتين"
    },
    distractors: [
      {
        en: "JavaScript automatically appends a hidden null terminator character after every non-ASCII emoji",
        ar: "تضيف جافاسكريبت تلقائيا محرف نهاية صفريا مخفيا بعد كل رمز تعبيري غير لاتيني"
      },
      {
        en: "UTF-8 stores emojis inside a two-element array wrapper rather than contiguous string storage",
        ar: "يخزن UTF-8 الرموز التعبيرية داخل غلاف مصفوفة ثنائي العناصر بدلا من نص متجاور"
      },
      {
        en: "Every Unicode emoji consumes two separate 32-bit UTF-32 blocks inside browser memory",
        ar: "يستهلك كل رمز تعبيري موحد كتلتين منفصلتين بحجم 32 بت في ذاكرة المتصفح"
      }
    ],
    explanation: {
      en: "JavaScript and Java store strings as UTF-16 code units; characters above U+FFFF like U+1F680 require two 16-bit surrogate code units.",
      ar: "تخزن جافاسكريبت وجافا النصوص كوحدات UTF-16 ذات 16 بتا، لذلك يحتاج الرمز فوق U+FFFF إلى وحدتين بديلتين."
    }
  },

  // 04. sess-bin-boolean-gates (need 2)
  {
    id: "V2-D10A-006",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Discrete Mathematics",
    topic: "Digital Logic",
    subtopic: "Half Adder vs Full Adder",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a combinational Full Adder summing bit `A`, bit `B`, and incoming carry `Cin`, which expression computes the `Sum` bit, and why can't a Half Adder chain multi-bit addition alone?",
      ar: "في الجامع الكامل التوافقي لجمع البت `A` والبت `B` والمنقول الوارد `Cin`، ما التعبير الذي يحسب بت المجموع `Sum`، ولماذا لا يكفي الجامع النصفي لربط عدة بتات؟"
    },
    correct: {
      en: "Sum = A XOR B XOR Cin; a Half Adder lacks a Cin input",
      ar: "المجموع هو A XOR B XOR Cin؛ والجامع النصفي يفتقر لمدخل Cin"
    },
    distractors: [
      {
        en: "Sum = (A AND B) OR Cin; a Half Adder only supports unsigned multiplication circuits",
        ar: "المجموع هو (A AND B) OR Cin؛ والجامع النصفي يدعم دوائر الضرب غير الموقعة فقط"
      },
      {
        en: "Sum = A OR B OR Cin; a Half Adder cannot produce a carry-out bit when both inputs equal 1",
        ar: "المجموع هو A OR B OR Cin؛ والجامع النصفي لا يستطيع إنتاج بت محمول عندما يساوي المدخلان 1"
      },
      {
        en: "Sum = NOT(A XOR B) AND Cin; a Half Adder requires a clock pulse to stabilize carry bits",
        ar: "المجموع هو NOT(A XOR B) AND Cin؛ والجامع النصفي يحتاج نبضة ساعة لتثبيت بتات الحمل"
      }
    ],
    explanation: {
      en: "A Half Adder adds only two bits (`A` and `B`) with no `Cin` input, whereas a Full Adder XORs all three inputs for `Sum` and outputs `Cout = (A & B) | (Cin & (A ^ B))`.",
      ar: "يجمع الجامع النصفي بتين فقط دون مدخل حمل سابق، بينما يحسب الجامع الكامل `A XOR B XOR Cin` للمجموع ويدعم سلسلة الجمع."
    }
  },
  {
    id: "V2-D10A-007",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-boolean-gates",
    domain: "Discrete Mathematics",
    topic: "Digital Logic",
    subtopic: "XOR Gate Properties",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why is the `XOR` gate widely used inside CPU ALUs both for single-bit parity checks and as a programmable bit inverter (`A XOR ctrl`)?",
      ar: "لماذا تستخدم بوابة `XOR` بكثرة داخل وحدة الحساب والمنطق لفحص التكافؤ وكعاكس بتات قابل للبرمجة (`A XOR ctrl`)؟"
    },
    correct: {
      en: "XOR outputs 1 on odd 1-counts and flips A only when ctrl = 1",
      ar: "تعطي 1 عند عدد فردي من الآحاد وتعكس A فقط عندما ctrl = 1"
    },
    distractors: [
      {
        en: "XOR outputs 1 whenever both inputs match, which detects hardware power spikes on buses",
        ar: "تعطي البوابة 1 كلما تطابق المدخلان مما يكشف ارتفاع الجهد الكهربائي على النواقل"
      },
      {
        en: "XOR acts as a sequential flip-flop that retains the previous bit across CPU clock cycles",
        ar: "تعمل البوابة كقلاب تتابعي يحتفظ بقيمة البت السابق عبر دورات ساعة المعالج"
      },
      {
        en: "XOR simplifies every multi-input OR circuit down to zero propagation delay in hardware",
        ar: "تبسط البوابة كل دائرة OR متعددة المداخل إلى تأخير انتشار صفري في العتاد"
      }
    ],
    explanation: {
      en: "Since `A XOR 0 = A` and `A XOR 1 = NOT A`, a single control bit turns XOR into a conditional inverter, and chaining XOR checks odd parity.",
      ar: "بما أن `A XOR 0 = A` و`A XOR 1 = NOT A`، فإنها تعكس البت بشرط كما تكشف التكافؤ الفردي."
    }
  },

  // 05. sess-iwb-client-server-packets (need 2)
  {
    id: "V2-D10A-008",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Transport Protocols",
    subtopic: "TCP vs UDP Trade-offs",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why do live multiplayer games and real-time voice calls typically send position/audio frames over UDP instead of TCP?",
      ar: "لماذا ترسل ألعاب الشبكة الحية والمكالمات الصوتية الفورية حزم الموقع والصوت عبر UDP بدلا من TCP؟"
    },
    correct: {
      en: "Stale retransmissions stall fresh real-time frames behind TCP stalls",
      ar: "إعادة إرسال الحزم القديمة تعطل وصول الإطارات الفورية الحديثة"
    },
    distractors: [
      {
        en: "UDP packets encrypt payloads automatically at the hardware router level without TLS handshakes",
        ar: "تشفر حزم UDP البيانات تلقائيا على مستوى الموجهات دون الحاجة لمصافحات TLS"
      },
      {
        en: "TCP cannot transmit binary bytes over wireless Wi-Fi links without Base64 text encoding",
        ar: "لا يستطيع TCP نقل البايتات الثنائية عبر شبكات Wi-Fi دون تحويلها إلى نص Base64"
      },
      {
        en: "UDP guarantees 100% lossless in-order delivery by reserving dedicated fiber circuits per user",
        ar: "يضمن UDP وصولا كاملا دون فقدان وبترتيب ثابت عبر حجز مسارات ألياف مخصصة لكل مستخدم"
      }
    ],
    explanation: {
      en: "TCP stalls subsequent packets until a lost packet is retransmitted (Head-of-Line blocking); in live audio/gaming, skipping a lost 20ms frame is far better than freezing playback.",
      ar: "يوقف TCP تسليم الحزم اللاحقة حتى إعادة إرسال الحزمة المفقودة، بينما في الصوت والألعاب يكون تخطي حزمة قديمة أفضل من تجميد البث."
    }
  },
  {
    id: "V2-D10A-009",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "IP Addressing",
    subtopic: "Private IP & NAT",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "When five devices on a home Wi-Fi network hold private `192.168.1.x` addresses, how can all of them browse public websites through a single public IPv4 address?",
      ar: "عندما تحمل خمسة أجهزة على شبكة منزلية عناوين خاصة `192.168.1.x`، كيف تتصفح جميعها مواقع الإنترنت العامة عبر عنوان IPv4 عام واحد؟"
    },
    correct: {
      en: "Router NAT rewrites source IP and maps distinct source ports",
      ar: "يعيد الموجه عبر NAT كتابة العنوان المصدري وربط منافذ مميزة"
    },
    distractors: [
      {
        en: "The ISP assigns the exact same private `192.168.1.x` address globally to every router hop",
        ar: "يمنح مزود الخدمة نفس العنوان الخاص `192.168.1.x` عالميا لجميع الموجهات الوسيطة"
      },
      {
        en: "Browsers compress all five device requests into a single shared DNS `TXT` record lookup",
        ar: "تضغط المتصفحات طلبات الأجهزة الخمسة داخل استعلام سجل DNS نصي مشترك واحد"
      },
      {
        en: "Private IPv4 packets travel directly across backbone Internet routers without address changes",
        ar: "تعبر حزم IPv4 الخاصة موجهات الإنترنت الأساسية مباشرة دون أي تعديل على العناوين"
      }
    ],
    explanation: {
      en: "Network Address Translation (NAT/PAT) on the router replaces private source IPs with the public IP and tracks unique external port mappings for each device's return traffic.",
      ar: "تستبدل تقنية NAT في الموجه العنوان الخاص بالعنوان العام مع تتبع رقم منفذ خارجي فريد لإرجاع الرد إلى الجهاز الصحيح."
    }
  },

  // 06. sess-iwb-dns-http-browser (need 2)
  {
    id: "V2-D10A-010",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS Resolution",
    subtopic: "Recursive & Authoritative DNS",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When a recursive DNS resolver has an empty cache and needs the IP of `api.learncs.dev`, in what hierarchical order does it query nameservers?",
      ar: "عندما يكون مخبأ محلل DNS التكراري فارغا ويحتاج عنوان IP للنطاق `api.learncs.dev`، بأي ترتيب هرمي يستعلم عن خوادم الأسماء؟"
    },
    correct: {
      en: "Root server (`.`) -> TLD server (`.dev`) -> Authoritative server",
      ar: "خادم الجذر (`.`) -> خادم النطاق الأعلى (`.dev`) -> الخادم المرجعي"
    },
    distractors: [
      {
        en: "Authoritative server -> Local browser cache -> Root server -> Regional BGP table",
        ar: "الخادم المرجعي -> ذاكرة المتصفح المحلية -> خادم الجذر -> جدول التوجيه BGP الإقليمي"
      },
      {
        en: "TLD server (`.dev`) -> Local subnet ARP broadcast -> Root server -> HTTP gateway",
        ar: "خادم النطاق الأعلى (`.dev`) -> بث ARP المحلي -> خادم الجذر -> بوابة HTTP"
      },
      {
        en: "Web server TLS certificate -> Root server -> Authoritative server -> ARP table",
        ar: "شهادة TLS لخادم الويب -> خادم الجذر -> الخادم المرجعي -> جدول ARP"
      }
    ],
    explanation: {
      en: "On a cache miss, a recursive resolver starts at a Root nameserver (`.`), gets referred to the `.dev` TLD server, and finally queries `learncs.dev`'s authoritative nameserver.",
      ar: "عند غياب السجل من المخبأ، يسأل المحلل خادم الجذر ثم يحال إلى خادم النطاق الأعلى `.dev` ثم إلى الخادم المرجعي للنطاق."
    }
  },
  {
    id: "V2-D10A-011",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "Browser Rendering",
    subtopic: "Parser-Blocking vs Defer Scripts",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Why does placing a plain `<script src=\"app.js\"></script>` inside `<head>` delay initial page rendering compared to adding the `defer` attribute?",
      ar: "لماذا يؤخر وضع وسم `<script src=\"app.js\"></script>` العادي داخل `<head>` العرض الأولي للصفحة مقارنة بإضافة السمة `defer`؟"
    },
    correct: {
      en: "A plain script halts HTML parsing until downloaded and executed",
      ar: "يوقف السكربت العادي تحليل HTML حتى يكتمل تنزيله وتنفيذه"
    },
    distractors: [
      {
        en: "Adding `defer` skips TLS verification and compresses JavaScript directly inside DNS responses",
        ar: "تتخطى السمة `defer` التحقق من TLS وتضغط شيفرة جافاسكريبت مباشرة داخل ردود DNS"
      },
      {
        en: "Plain scripts force the browser to restart TCP handshakes after every CSS rule parsed",
        ar: "تجبر السكربتات العادية المتصفح على إعادة مصافحة TCP بعد تحليل كل قاعدة CSS"
      },
      {
        en: "The `defer` attribute moves JavaScript execution onto the server before HTML leaves the CDN",
        ar: "تنقل السمة `defer` تنفيذ جافاسكريبت إلى الخادم قبل مغادرة ملف HTML لشبكة التوزيع CDN"
      }
    ],
    explanation: {
      en: "Because inline/plain scripts might call `document.write()`, the HTML parser blocks while fetching and running them; `defer` downloads in parallel and executes after HTML parsing finishes.",
      ar: "السكربت العادي يوقف بناء شجرة DOM أثناء جلبه وتنفيذه، بينما `defer` ينزله بالتوازي وينفذه بعد انتهاء تحليل HTML."
    }
  },

  // 07. sess-prg-problem-decomposition (need 2)
  {
    id: "V2-D10A-012",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Software Engineering",
    topic: "Program Tracing",
    subtopic: "Sequential State Updates",
    difficulty: "medium",
    type: "code-trace",
    codeLanguage: "cpp",
    codeSnippet: "int a = 3, b = 7, c = 10;\na = a + b;\nb = a - b;\nc = a + b;\ncout << a << \",\" << b << \",\" << c;",
    slotIndex: 3,
    question: {
      en: "Trace the sequential state updates in the snippet above. What exact output is printed?",
      ar: "تتبع تحديثات الحالة المتتالية في المقطع البرمجي أعلاه. ما المخرج الدقيق الذي سيطبع؟"
    },
    correct: {
      en: "10,3,13",
      ar: "10,3,13"
    },
    distractors: [
      {
        en: "10,-4,6 (because b subtracts the updated value of b from original a)",
        ar: "10,-4,6 (لأن b يطرح القيمة المحدثة من قيمة a الأصلية)"
      },
      {
        en: "7,3,10 (because lines 2 and 3 perform an arithmetic swap leaving c untouched)",
        ar: "7,3,10 (لأن السطرين 2 و3 يبدلان القيم حسابيا مع بقاء c ثابتا)"
      },
      {
        en: "10,7,17 (because b reads the original value of a before line 2 overwrites it)",
        ar: "10,7,17 (لأن b يقرأ قيمة a الأصلية قبل أن يكتب السطر الثاني فوقها)"
      }
    ],
    explanation: {
      en: "Line 2 sets `a = 3 + 7 = 10`. Line 3 computes `b = 10 - 7 = 3`. Line 4 uses the updated values: `c = 10 + 3 = 13`.",
      ar: "السطر 2 يجعل `a = 10`، ثم السطر 3 يحسب `b = 10 - 7 = 3`، ثم السطر 4 يحسب `c = 10 + 3 = 13`."
    }
  },
  {
    id: "V2-D10A-013",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Software Engineering",
    topic: "Modular Design",
    subtopic: "Preconditions & Contracts",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "When designing a shared helper `applyDiscount(price, rate)`, why is validating preconditions (`price >= 0`, `0 <= rate <= 1`) and failing loudly better than silently clamping `rate = -0.5` to `0`?",
      ar: "عند تصميم دالة مساعدة مشتركة `applyDiscount(price, rate)`، لماذا يعد التحقق الصارم من الشروط المسبقة وإظهار الخطأ أفضل من تعديل `rate = -0.5` بصمت إلى `0`؟"
    },
    correct: {
      en: "Silent clamping masks upstream caller bugs and skews invoices",
      ar: "التعديل الصامت يخفي أخطاء المستدعي ويشوه الفواتير بصمت"
    },
    distractors: [
      {
        en: "Throwing validation errors removes the need to write any unit tests for negative inputs",
        ar: "إطلاق أخطاء التحقق يلغي الحاجة تماما لكتابة اختبارات وحدة للمدخلات السالبة"
      },
      {
        en: "CPU branch predictors execute conditional throws faster than basic floating-point comparisons",
        ar: "تنفذ متنبئات التفرع في المعالج رمي الاستثناءات أسرع من مقارنات الأعداد العائمة"
      },
      {
        en: "Validating parameters inside helper functions automatically converts all parameters to integers",
        ar: "التحقق من المعاملات داخل الدوال المساعدة يحول جميع المعاملات تلقائيا إلى أعداد صحيحة"
      }
    ],
    explanation: {
      en: "Failing fast on violated preconditions surfaces corrupted caller state immediately during testing instead of letting invalid business values propagate silently.",
      ar: "الفشل المبكر عند انتهاك الشروط المسبقة يكشف الخلل في الشيفرة المستدعية فورا بدل تمرير بيانات مالية خاطئة بصمت."
    }
  },

  // 08. sess-cond-boolean-logic (need 2)
  {
    id: "V2-D10A-014",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Boolean Logic",
    subtopic: "Short-Circuit Side Effects",
    difficulty: "medium",
    type: "code-output",
    codeLanguage: "cpp",
    codeSnippet: "int hits = 5;\nbool flag = true;\nif (flag || (++hits > 5)) {\n  cout << hits;\n}",
    slotIndex: 1,
    question: {
      en: "What does this C++ conditional print, and why is placing `++hits` on the right side of `||` hazardous?",
      ar: "ماذا يطبع هذا الشرط في C++، ولماذا يعد وضع `++hits` على يمين المعامل `||` خطأ خفيا؟"
    },
    correct: {
      en: "Prints 5; short-circuiting skips evaluating `++hits` when `flag` is true",
      ar: "يطبع 5؛ التقييم المختصر يتجاهل `++hits` متى كان `flag` صحيحا"
    },
    distractors: [
      {
        en: "Prints 6; C++ always evaluates both sides of `||` before checking branch truthiness",
        ar: "يطبع 6؛ لغة C++ تقيم دائما طرفي `||` قبل فحص تحقق الشرط"
      },
      {
        en: "Prints 6; prefix increment `++hits` executes at compile time before the `if` runs",
        ar: "يطبع 6؛ الزيادة القبلية `++hits` تنفذ وقت الترجمة قبل تشغيل جملة `if`"
      },
      {
        en: "Fails compilation because mutating operators are forbidden inside boolean condition checks",
        ar: "يفشل في الترجمة لأن معاملات التعديل ممنوعة داخل شروط الفحص المنطقية"
      }
    ],
    explanation: {
      en: "Because `flag` is `true`, `flag || (...)` is already guaranteed `true`, so `++hits` is never evaluated and `hits` stays `5`.",
      ar: "بما أن `flag` قيمتها `true`، فإن نتيجة `||` محسومة مسبقا فيتوقف التقييم ولا ينفذ `++hits` وتبقى القيمة `5`."
    }
  },
  {
    id: "V2-D10A-015",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals",
    subtopic: "Dangling Else Ambiguity",
    difficulty: "easy",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "if (loggedIn)\n  if (isAdmin)\n    grantAccess();\nelse\n  promptLogin();",
    slotIndex: 2,
    question: {
      en: "Despite the indentation aligning `else` under the outer `if (loggedIn)`, when does `promptLogin()` actually run in C/C++/Java?",
      ar: "رغم محاذاة `else` بصريا تحت `if (loggedIn)` الخارجية، متى ينفذ `promptLogin()` فعليا في لغات C وC++ وجافا؟"
    },
    correct: {
      en: "When `loggedIn` is true and `isAdmin` is false (binds to inner `if`)",
      ar: "عندما يكون `loggedIn` صحيحا و`isAdmin` خطأ لأنها ترتبط بالشرط الداخلي"
    },
    distractors: [
      {
        en: "Whenever `loggedIn` is false, because C++ matches `else` by visual column indentation",
        ar: "كلما كان `loggedIn` خطأ لأن C++ تربط `else` وفقا لمحاذاة المسافات البادئة بصريا"
      },
      {
        en: "In both cases whenever `isAdmin` is false regardless of whether `loggedIn` is true",
        ar: "في كلتا الحالتين متى كان `isAdmin` خطأ بغض النظر عن صحة `loggedIn`"
      },
      {
        en: "Never, because two nested `if` statements without `{}` reject `else` with a syntax error",
        ar: "لا ينفذ أبدا لأن تداخل جملتي `if` دون أقواس `{}` يرفض وجود `else` بخطأ نحوي"
      }
    ],
    explanation: {
      en: "By the Dangling-Else grammar rule in C-family languages, an unmatched `else` always binds to the nearest preceding unmatched `if` (`if (isAdmin)`). Always use `{}`.",
      ar: "حسب قاعدة Dangling-Else في عائلة C، ترتبط `else` دائما بأقرب `if` سابقة غير مغلقة وهي هنا `if (isAdmin)`."
    }
  },

  // 09. sess-loop-while-invariants (need 2)
  {
    id: "V2-D10A-016",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "Loops",
    subtopic: "Floating-Point Loop Conditions",
    difficulty: "medium",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "double t = 0.0;\nwhile (t != 1.0) {\n  t += 0.1;\n}",
    slotIndex: 3,
    question: {
      en: "Why does `while (t != 1.0)` with `t += 0.1` risk becoming an infinite loop in C++, Java, or Python?",
      ar: "لماذا يهدد الشرط `while (t != 1.0)` مع الزيادة `t += 0.1` بالدخول في حلقة لا نهائية في C++ أو جافا أو بايثون؟"
    },
    correct: {
      en: "Binary 0.1 rounding misses exact 1.0 so `t != 1.0` stays true",
      ar: "خطأ تقريب 0.1 الثنائي يتجاوز 1.0 تماما فيظل الشرط صحيحا"
    },
    distractors: [
      {
        en: "Floating-point registers automatically reset back to 0.0 whenever reaching 0.9 in hardware",
        ar: "تعيد سجلات الفاصلة العائمة القيمة تلقائيا إلى 0.0 بمجرد وصولها إلى 0.9 في العتاد"
      },
      {
        en: "The `!=` operator truncates doubles to integers so `t` remains 0 across every iteration",
        ar: "يقتطع معامل `!=` الأعداد العشرية إلى أعداد صحيحة فتظل `t` صفرا في كل دورة"
      },
      {
        en: "IEEE-754 forbids incrementing a `double` variable inside a `while` loop without `static_cast`",
        ar: "يمنع معيار IEEE-754 زيادة متغير `double` داخل حلقة `while` دون تحويل صريح للنوع"
      }
    ],
    explanation: {
      en: "Since `0.1` has no exact finite binary representation, adding it 10 times produces `0.9999999999999999` or `1.0000000000000002`, skipping `1.0` entirely; use an integer counter or `t < 1.0 - eps`.",
      ar: "بما أن 0.1 غير قابل للتمثيل الثنائي الدقيق، فقد يتخطى الجمع المتكرر القيمة 1.0 بالضبط؛ استخدم عدادا صحيحا أو مقارنة تقريبية."
    }
  },
  {
    id: "V2-D10A-017",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "Loops",
    subtopic: "Continue Before State Update",
    difficulty: "medium",
    type: "debugging",
    codeLanguage: "python",
    codeSnippet: "i = 0\nwhile i < 5:\n    if i == 2:\n        continue\n    print(i)\n    i += 1",
    slotIndex: 0,
    question: {
      en: "What happens at runtime when this Python `while` loop executes?",
      ar: "ماذا يحدث وقت التشغيل عند تنفيذ حلقة `while` هذه في بايثون؟"
    },
    correct: {
      en: "Prints 0 and 1, then hangs forever when `i` reaches 2",
      ar: "تطبع 0 و1 ثم تعلق للأبد عندما تصل قيمة `i` إلى 2"
    },
    distractors: [
      {
        en: "Prints 0, 1, 3, 4 cleanly because `continue` auto-advances the nearest loop variable",
        ar: "تطبع 0 و1 و3 و4 بشكل سليم لأن `continue` تزيد متغير الحلقة تلقائيا"
      },
      {
        en: "Prints 0, 1, 2, 3, 4 because `continue` exits only the enclosing `if` statement block",
        ar: "تطبع 0 و1 و2 و3 و4 لأن `continue` تخرج فقط من كتلة جملة `if` المحيطة"
      },
      {
        en: "Raises a `RuntimeError` immediately because `continue` is illegal inside `while` loops",
        ar: "تطلق خطأ `RuntimeError` فورا لأن استخدام `continue` غير قانوني داخل حلقات `while`"
      }
    ],
    explanation: {
      en: "When `i == 2`, `continue` jumps straight back to `while i < 5:` skipping `i += 1`, so `i` stays `2` forever (unlike a `for` loop whose step always runs).",
      ar: "عند `i == 2` تقفز `continue` لبداية الشرط متخطية `i += 1` فتظل `i` مساوية 2 للأبد."
    }
  },

  // 10. sess-loop-for-nested (need 2)
  {
    id: "V2-D10A-018",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "Loops",
    subtopic: "Fencepost Problem",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "You need to join `N` array elements with commas and no trailing comma (`\"4, 8, 15\"`). Which loop pattern cleanly avoids the classic Fencepost off-by-one bug?",
      ar: "تريد طباعة `N` عنصر مفصولة بفواصل دون فاصلة زائدة في النهاية (`\"4, 8, 15\"`). أي نمط تكرار يتجنب خطأ السياج (Fencepost) بنظافة؟"
    },
    correct: {
      en: "Print `arr[0]` first (if `N > 0`), then print `\", \" + arr[i]` for `i = 1..N-1`",
      ar: "اطبع `arr[0]` أولا (إن وجد) ثم اطبع `\", \" + arr[i]` من `i = 1` إلى `N-1`"
    },
    distractors: [
      {
        en: "Run `for (int i = 0; i <= N; i++)` and print `arr[i] + \", \"` on every single pass including `N`",
        ar: "تنفيذ `for (int i = 0; i <= N; i++)` وطباعة `arr[i] + \", \"` في كل دورة شاملة `N`"
      },
      {
        en: "Always allocate an extra dummy zero at `arr[N]` so every index receives a trailing comma",
        ar: "تخصيص قيمة صفرية وهمية إضافية في `arr[N]` كي يحصل كل عنصر على فاصلة لاحقة"
      },
      {
        en: "Use `break` unconditionally inside the loop body whenever `i == 0` to skip the first comma",
        ar: "استخدام `break` دون شروط داخل جسم الحلقة عندما `i == 0` لتجاوز الفاصلة الأولى"
      }
    ],
    explanation: {
      en: "`N` items require `N - 1` separators (posts vs rails). Printing the first post outside the loop (or prepending `\", \"` when `i > 0`) handles `N = 0` and `N >= 1` cleanly.",
      ar: "طباعة `N` عناصر تتطلب `N - 1` فاصلا؛ فصل العنصر الأول خارج الحلقة أو وضع الفاصلة قبله عند `i > 0` يحل المشكلة بدقة."
    }
  },
  {
    id: "V2-D10A-019",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "Loops",
    subtopic: "Unsigned Reverse Loop Trap",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "for (size_t i = n - 1; i >= 0; i--) {\n  process(arr[i]);\n}",
    slotIndex: 2,
    question: {
      en: "What critical bug occurs when iterating backward in C/C++ with `size_t i = n - 1; i >= 0; i--`?",
      ar: "ما الخطأ الفادح الذي يقع عند التكرار التنازلي في C/C++ باستخدام `size_t i = n - 1; i >= 0; i--`؟"
    },
    correct: {
      en: "Unsigned `i` wraps from `0` to `SIZE_MAX`, making `i >= 0` always true",
      ar: "يلتف `i` غير الموقع من `0` إلى أكبر قيمة موجبة فيظل `i >= 0` صحيحا"
    },
    distractors: [
      {
        en: "The compiler automatically converts `size_t` into signed `int` whenever `i--` is present",
        ar: "يحول المترجم النوع `size_t` تلقائيا إلى `int` موقع كلما وجد معامل التناقص `i--`"
      },
      {
        en: "The loop skips index `0` completely because `>=` stops one iteration early on unsigned ints",
        ar: "تتخطى الحلقة الفهرس `0` تماما لأن `>=` يتوقف مبكرا بدورة واحدة للأعداد غير الموقعة"
      },
      {
        en: "Decrementing a `size_t` variable throws an immediate arithmetic underflow exception at zero",
        ar: "طرح واحد من متغير `size_t` يطلق فورا استثناء تجاوز السعة السفلي عند بلوغ الصفر"
      }
    ],
    explanation: {
      en: "`size_t` is unsigned, so `0 - 1` wraps modulo `2^64` to `SIZE_MAX`, causing an infinite loop and out-of-bounds read; use `for (size_t i = n; i-- > 0;)` or signed indices.",
      ar: "بما أن `size_t` عدد غير موقع، فإن `0 - 1` يلتف إلى أكبر قيمة ممكنة فتصبح الحلقة لا نهائية مع قراءة خارج حدود المصفوفة."
    }
  },

  // 11. sess-fn-passing-scope (need 2)
  {
    id: "V2-D10A-020",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-passing-scope",
    domain: "Programming Fundamentals",
    topic: "Functions & Parameters",
    subtopic: "Const Reference Parameters",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In C++, why is passing a large read-only vector as `const std::vector<int>& nums` preferred over both `std::vector<int> nums` and `std::vector<int>& nums`?",
      ar: "في C++، لماذا يفضل تمرير متجه كبير للقراءة فقط كـ `const std::vector<int>& nums` على كل من التمرير بالقيمة والمرجع القابل للتعديل؟"
    },
    correct: {
      en: "Avoids O(N) deep-copy cost while compiler-enforcing immutability",
      ar: "يتجنب تكلفة النسخ `O(N)` مع منع التعديل برمجيا من المترجم"
    },
    distractors: [
      {
        en: "Adding `const&` moves the vector from Heap memory onto faster CPU scalar registers",
        ar: "إضافة `const&` تنقل المتجه من الذاكرة الديناميكية Heap إلى سجلات المعالج السريعة"
      },
      {
        en: "Pass-by-value automatically shares the exact same backing heap array without copying elements",
        ar: "التمرير بالقيمة يشارك المصفوفة الداخلية نفسها تلقائيا دون نسخ أي عناصر"
      },
      {
        en: "Non-const references cannot bind to named variables declared inside `main()` scope",
        ar: "لا تستطيع المراجع غير الثابتة الارتباط بالمتغيرات المسماة المعرفة داخل نطاق `main()`"
      }
    ],
    explanation: {
      en: "`const T&` passes just a pointer under the hood (`O(1)`) instead of copying all `N` elements (`O(N)`), while `const` prevents accidental mutation and allows binding temporaries.",
      ar: "يمرر `const T&` عنوانا فقط في زمن ثابت دون نسخ العناصر، بينما يمنع `const` أي تعديل عرضي على البيانات الأصلية."
    }
  },
  {
    id: "V2-D10A-021",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-passing-scope",
    domain: "Programming Fundamentals",
    topic: "Scope & Hoisting",
    subtopic: "Block Scope & Temporal Dead Zone",
    difficulty: "hard",
    type: "code-output",
    codeLanguage: "javascript",
    codeSnippet: "let x = 10;\n{\n  console.log(x);\n  let x = 20;\n}",
    slotIndex: 0,
    question: {
      en: "What happens when JavaScript executes this block containing an inner `let x = 20` below `console.log(x)`?",
      ar: "ماذا يحدث عند تنفيذ جافاسكريبت لهذه الكتلة التي تحوي `let x = 20` أسفل `console.log(x)`؟"
    },
    correct: {
      en: "Throws ReferenceError due to the inner `let` Temporal Dead Zone",
      ar: "يطلق ReferenceError بسبب منطقة الموت المؤقتة لـ `let` الداخلية"
    },
    distractors: [
      {
        en: "Logs 10 because JavaScript reads the outer `x` until line 4 executes",
        ar: "يطبع 10 لأن جافاسكريبت تقرأ المتغير الخارجي `x` حتى لحظة تنفيذ السطر الرابع"
      },
      {
        en: "Logs undefined because `let` bindings initialize to `undefined` at block entry",
        ar: "يطبع undefined لأن تعريفات `let` تتهيأ بالقيمة `undefined` عند دخول الكتلة"
      },
      {
        en: "Logs 20 because JavaScript hoists both declaration and value `20` to block top",
        ar: "يطبع 20 لأن جافاسكريبت ترفع التعريف والقيمة `20` معا إلى أعلى الكتلة البرمجية"
      }
    ],
    explanation: {
      en: "Inner `let x` shadows outer `x` across the entire block from its very start, sitting uninitialized in the Temporal Dead Zone (TDZ) until line 4 runs.",
      ar: "يحجب تعريف `let x` الداخلي المتغير الخارجي منذ بداية الكتلة ويظل غير مهيأ في منطقة TDZ حتى يصل التنفيذ للسطر 4."
    }
  },

  // 12. sess-fn-pure-closures (need 2)
  {
    id: "V2-D10A-022",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Pure Functions",
    subtopic: "Memoization & Referential Transparency",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why is caching outputs by input arguments (Memoization) safe for `calcShipping(weight, zone)` only if it is referentially transparent and side-effect free?",
      ar: "لماذا يعد تخزين المخرجات مؤقتا حسب المدخلات (Memoization) آمنا لدالة `calcShipping(weight, zone)` فقط إذا كانت شفافة مرجعيا وخالية من الآثار الجانبية؟"
    },
    correct: {
      en: "Hidden state or skipped I/O would return stale values or drop effects",
      ar: "الحالة الخفية أو تخطي الدخل والخرج سيعيد قيما قديمة أو يسقط آثارا مطلوبة"
    },
    distractors: [
      {
        en: "JavaScript and Python garbage collectors delete cached keys unless functions mutate globals",
        ar: "يحذف جامع القمامة المفاتيح المخزنة تلقائيا ما لم تقم الدالة بتعديل متغيرات عامة"
      },
      {
        en: "Impure functions automatically consume exponential stack memory when stored inside hash maps",
        ar: "تستهلك الدوال غير النقية ذاكرة مكدس أسية تلقائيا بمجرد حفظ نتائجها في خرائط التجزئة"
      },
      {
        en: "Compilers reject map lookups unless every parameter type inherits from a base class",
        ar: "ترفض المترجمات البحث في الخرائط ما لم يرث كل معامل نوعه من فئة أب أساسية"
      }
    ],
    explanation: {
      en: "Memoization replaces repeated function calls with cached return values; if a function depends on hidden state (like current clock/rate) or writes logs/DB rows, returning cached output breaks correctness.",
      ar: "تستبدل Memoization استدعاء الدالة بالقيمة المحفوظة؛ وإذا اعتمدت الدالة على حالة متغيرة أو نفذت آثارا جانبية فسيفشل البرنامج."
    }
  },
  {
    id: "V2-D10A-023",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Closures",
    subtopic: "Late-Binding Loop Closures",
    difficulty: "hard",
    type: "code-output",
    codeLanguage: "python",
    codeSnippet: "fns = [lambda: i for i in range(3)]\nprint([f() for f in fns])",
    slotIndex: 2,
    question: {
      en: "What does this Python snippet print, and how does binding `lambda i=i: i` change the result?",
      ar: "ماذا يطبع مقطع بايثون هذا، وكيف يغير استخدام `lambda i=i: i` النتيجة؟"
    },
    correct: {
      en: "Prints `[2, 2, 2]`; `i=i` captures each step's value as a default arg",
      ar: "يطبع `[2, 2, 2]`؛ و`i=i` يلتقط قيمة كل دورة كمعامل افتراضي"
    },
    distractors: [
      {
        en: "Prints `[0, 1, 2]` directly because Python list comprehensions freeze loop counters per lambda",
        ar: "يطبع `[0, 1, 2]` مباشرة لأن القوائم المختصرة في بايثون تجمد العداد لكل دالة لامدا"
      },
      {
        en: "Raises `NameError` at `f()` because comprehension variable `i` is destroyed once the loop ends",
        ar: "يطلق `NameError` عند استدعاء `f()` لأن متغير التكرار `i` يحذف فور انتهاء الحلقة"
      },
      {
        en: "Prints `[0, 0, 0]` because lambdas bind to the initial value of `i` during list creation",
        ar: "يطبع `[0, 0, 0]` لأن دوال لامدا ترتبط بالقيمة الابتدائية لـ `i` لحظة إنشاء القائمة"
      }
    ],
    explanation: {
      en: "Python closures capture variables by late-binding reference, so all three lambdas look up `i` after the loop ends (`2`). Default parameters (`i=i`) evaluate eagerly at function creation.",
      ar: "تلتقط إغلاقات بايثون المتغير بالمرجع المتأخر فترى جميع الدوال القيمة الأخيرة `2`، بينما يقيم المعامل الافتراضي `i=i` لحظة إنشاء كل دالة."
    }
  },

  // 13. sess-mem-stack-vs-heap (need 2)
  {
    id: "V2-D10A-024",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Segments",
    subtopic: "Data vs BSS Segment",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a process's memory layout, how does the `.bss` segment differ from the `.data` segment, and why does `.bss` shrink the compiled executable file on disk?",
      ar: "في تخطيط ذاكرة العملية، كيف يختلف مقطع `.bss` عن مقطع `.data`، ولماذا يقلص `.bss` حجم الملف التنفيذي على القرص؟"
    },
    correct: {
      en: ".bss holds zero-initialized globals as a size header without raw zeros",
      ar: "يخزن .bss المتغيرات العامة الصفرية كحجم فقط دون كتابة أصفار على القرص"
    },
    distractors: [
      {
        en: ".bss stores dynamically allocated `malloc` objects while `.data` holds local function stack frames",
        ar: "يخزن .bss الكائنات المخصصة ديناميكيا بـ `malloc` بينما يحوي .data إطارات مكدس الدوال المحلية"
      },
      {
        en: ".bss stores compiled machine opcodes and `.data` contains only debugging line-number tables",
        ar: "يخزن .bss تعليمات الآلة المترجمة بينما يحوي .data جداول أرقام الأسطر للتنقيح فقط"
      },
      {
        en: ".bss variables are read-only constants stored in CPU cache lines before main memory loads",
        ar: "متغيرات .bss ثوابت للقراءة فقط تحفظ في خطوط ذاكرة المعالج قبل تحميل الذاكرة الرئيسية"
      }
    ],
    explanation: {
      en: "Initialized non-zero globals/statics live in `.data` inside the binary, whereas zero-initialized globals/statics go in `.bss`, recording only total byte size until the OS zero-fills RAM at load time.",
      ar: "تحفظ المتغيرات المهيأة بقيم غير صفرية في `.data`، بينما يكتفي `.bss` بتسجيل الحجم الكلي ليصفره نظام التشغيل عند التحميل."
    }
  },
  {
    id: "V2-D10A-025",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Heap Memory Leaks",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "A long-running C++ server allocates a 4 KB buffer on the Heap for each request, and forgets to `delete[]` it on an early-return error path. What occurs after millions of failed requests?",
      ar: "يخصص خادم C++ طويل التشغيل مخزنا مؤقتا بحجم 4 كيلوبايت في Heap لكل طلب، وينسى تحريره عند مسار الإرجاع المبكر للخطأ. ماذا يحدث بعد ملايين الطلبات الفاشلة؟"
    },
    correct: {
      en: "Unreclaimed heap growth exhausts RAM and triggers OOM crashes",
      ar: "تراكم الذاكرة غير المحررة يستنفد RAM ويؤدي لانهيار نفاد الذاكرة"
    },
    distractors: [
      {
        en: "The Call Stack automatically reclaims orphaned heap buffers as soon as the error function returns",
        ar: "يحرر مكدس الاستدعاءات تلقائيا مخازن Heap اليتيمة بمجرد عودة الدالة التي أطلقت الخطأ"
      },
      {
        en: "The CPU marks leaked heap pages as read-only code segments and reuses them for new variables",
        ar: "يسم المعالج الصفحات المسربة كمقاطع شيفرة للقراءة فقط ويعيد استخدامها لمتغيرات جديدة"
      },
      {
        en: "Heap allocations disappear automatically whenever the function overwrites its local pointer variable",
        ar: "تختفي تخصيصات Heap تلقائيا بمجرد أن تكتب الدالة قيمة جديدة فوق المتغير المؤشر المحلي"
      }
    ],
    explanation: {
      en: "Unlike stack frames, heap blocks survive function return until explicitly freed (or managed by RAII/GC); leaking buffers continuously grows process RSS until Out-Of-Memory termination.",
      ar: "تبقى كتل Heap بعد انتهاء الدالة حتى تحرر صراحة، لذا يؤدي نسيانها إلى تسرب ذاكرة متراكم ينتهي بانهيار العملية."
    }
  },

  // 14. sess-mem-pointers-ownership (need 2)
  {
    id: "V2-D10A-026",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-pointers-ownership",
    domain: "Programming Fundamentals",
    topic: "RAII & Resource Ownership",
    subtopic: "Exception-Safe Mutex Locking",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why does wrapping a mutex inside `std::lock_guard<std::mutex>` (RAII) prevent deadlocks far more reliably than manually calling `mtx.lock()` and `mtx.unlock()`?",
      ar: "لماذا يمنع تغليف القفل داخل `std::lock_guard<std::mutex>` (مبدأ RAII) حالات الجمود (Deadlock) بموثوقية أعلى من استدعاء `mtx.lock()` و`mtx.unlock()` يدويا؟"
    },
    correct: {
      en: "Stack unwinding invokes the guard destructor on every exit path",
      ar: "استرجاع المكدس يستدعي هادم الكائن تلقائيا عند كل مسار خروج"
    },
    distractors: [
      {
        en: "Using `lock_guard` allows multiple threads to write to the shared resource simultaneously without waiting",
        ar: "يسمح `lock_guard` لعدة خيوط بالكتابة في المورد المشترك في وقت واحد دون انتظار"
      },
      {
        en: "Manual `mtx.unlock()` triggers a slow kernel disk flush whereas RAII skips unlocking altogether",
        ar: "يفرض الاستدعاء اليدوي `mtx.unlock()` كتابة بطيئة للقرص بينما يتجاهل RAII فك القفل تماما"
      },
      {
        en: "The guard allocates the mutex inside the garbage-collected heap so deadlocks dissolve asynchronously",
        ar: "يخصص الحارس القفل في ذاكرة جمع القمامة لتتحلل حالات الجمود تلقائيا بشكل غير متزامن"
      }
    ],
    explanation: {
      en: "Whether the function finishes normally, hits an early `return`, or throws an exception, C++ guarantees destructors run for local stack objects, automatically unlocking the mutex.",
      ar: "سواء خرجت الدالة طبيعيا أو عبر `return` مبكر أو استثناء، تضمن C++ تشغيل الهادم وتفكيك القفل تلقائيا."
    }
  },
  {
    id: "V2-D10A-027",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-pointers-ownership",
    domain: "Programming Fundamentals",
    topic: "Pointers",
    subtopic: "Pointer Arithmetic Scaling",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In C/C++, suppose `int* p` holds address `0x1000` on a system where `sizeof(int) == 4`. What memory address does `p + 3` evaluate to and why?",
      ar: "في C وC++، لنفترض أن المؤشر `int* p` يحمل العنوان `0x1000` على نظام فيه `sizeof(int) == 4`. ما العنوان الذي ينتجه `p + 3` ولماذا؟"
    },
    correct: {
      en: "`0x100C` (advances by `3 * sizeof(int) = 12` bytes)",
      ar: "`0x100C` لأنه يتقدم بمقدار `3 * sizeof(int) = 12` بايت"
    },
    distractors: [
      {
        en: "`0x1003` because pointer addition always increments the raw hexadecimal byte address by integer 3",
        ar: "`0x1003` لأن جمع المؤشرات يزيد العنوان الست عشري الخام دائما بمقدار 3 بايت فقط"
      },
      {
        en: "`0x1018` because 64-bit compilers multiply every pointer offset by `sizeof(int*)` (8 bytes)",
        ar: "`0x1018` لأن مترجمات 64 بت تضرب كل إزاحة مؤشر في حجم المؤشر نفسه (8 بايت)"
      },
      {
        en: "Undefined behavior unless `p` is cast to `void*` before adding any positive integer offset",
        ar: "سلوك غير معرف ما لم يحول المؤشر `p` إلى `void*` قبل جمع أي إزاحة صحيحة موجبة"
      }
    ],
    explanation: {
      en: "Pointer arithmetic scales automatically by `sizeof(*p)`: `p + 3` steps 3 `int` elements forward (`3 * 4 = 12 = 0xC` bytes), landing at `0x100C`.",
      ar: "يتدرج حساب المؤشرات تلقائيا بحجم النوع المشار إليه؛ لذا تتقدم `p + 3` ثلاث خانات من نوع `int` أي `12` بايت إلى `0x100C`."
    }
  },

  // 15. sess-arr-strings-immutability (need 1)
  {
    id: "V2-D10A-028",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "Data Structures",
    topic: "Strings & Memory",
    subtopic: "Small String Optimization (SSO)",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does Small String Optimization (SSO) in modern C++ `std::string` implementations eliminate heap allocations for short strings like `\"ok\"` or `\"user_42\"`?",
      ar: "كيف يتجنب تحسين السلاسل القصيرة (SSO) في `std::string` الحديثة بـ C++ تخصيص الذاكرة الديناميكية للسلاسل القصيرة مثل `\"ok\"` أو `\"user_42\"`؟"
    },
    correct: {
      en: "Stores short characters inline inside the stack object's union buffer",
      ar: "يخزن المحارف القصيرة مباشرة داخل مخزن داخلي في الكائن نفسه"
    },
    distractors: [
      {
        en: "Interns all short literals inside a read-only global hash table maintained by the OS kernel",
        ar: "يخزن كل النصوص القصيرة في جدول تجزئة عام للقراءة فقط تديره نواة نظام التشغيل"
      },
      {
        en: "Compresses ASCII bytes using Huffman encoding so short strings fit inside a single 32-bit pointer",
        ar: "يضغط بايتات ASCII بترميز هوفمان كي تتسع السلاسل القصيرة داخل مؤشر واحد من 32 بت"
      },
      {
        en: "Defers allocating heap buffers until the program first passes the string to `std::cout`",
        ar: "يؤجل تخصيص الذاكرة الديناميكية حتى تمرير السلسلة النصية أول مرة إلى `std::cout`"
      }
    ],
    explanation: {
      en: "A `std::string` header already needs ~24-32 bytes (pointer, size, capacity). SSO reuses those internal struct bytes as an inline character array for short strings (typically <= 15-22 bytes).",
      ar: "يعيد تحسين SSO استغلال بايتات كائن `std::string` نفسها كمصفوفة محارف محلية للسلاسل القصيرة بدلا من حجز Heap."
    }
  },

  // 16. sess-acp-prefix-sums (need 2)
  {
    id: "V2-D10A-029",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-prefix-sums",
    domain: "Competitive Programming",
    topic: "Prefix Sums",
    subtopic: "Modulo Normalization with Negatives",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "long long pref = 0, ans = 0;\ncount[0] = 1;\nfor (int x : a) {\n  pref += x; // x can be negative\n  int rem = pref % K; // BUG in C++ when pref < 0!\n  ans += count[rem];\n  count[rem]++;\n}",
    slotIndex: 0,
    question: {
      en: "When counting subarrays whose sum is divisible by `K > 0` in C++ or Java with negative array elements, why does `int rem = pref % K;` fail and how do you fix it?",
      ar: "عند عد المصفوفات الجزئية التي يقبل مجموعها القسمة على `K > 0` في C++ أو جافا مع وجود قيم سالبة، لماذا يفشل `int rem = pref % K;` وكيف تصلحه؟"
    },
    correct: {
      en: "`pref % K` can be negative; normalize via `((pref % K) + K) % K`",
      ar: "قد يكون `pref % K` سالبا؛ يجب تطبيعه عبر `((pref % K) + K) % K`"
    },
    distractors: [
      {
        en: "Taking `abs(pref) % K` maps `-1` and `+1` to the same bucket, which preserves congruence",
        ar: "استخدام `abs(pref) % K` يضع `-1` و`+1` في الخانة نفسها مما يحفظ التطابق المعياري"
      },
      {
        en: "Negative numbers cannot form subarrays divisible by `K`, so negative prefix sums should be skipped",
        ar: "لا تشكل الأعداد السالبة مصفوفات جزئية قابلة للقسمة على `K` لذا يجب تخطي المجاميع السالبة"
      },
      {
        en: "Initializing `count[0] = 0` instead of `1` prevents out-of-bounds access on negative remainders",
        ar: "تهيئة `count[0] = 0` بدلا من `1` تمنع الوصول خارج الحدود عند البواقي السالبة"
      }
    ],
    explanation: {
      en: "In C++/Java, `-2 % 5 == -2` instead of `3`, which causes negative array indexing and misses congruence with `3`; `((pref % K) + K) % K` maps all remainders into `[0, K - 1]`.",
      ar: "في C++ وجافا يعطي `-2 % 5` القيمة `-2` وليس `3`، والتطبيع `((pref % K) + K) % K` يوحد كل البواقي ضمن `[0, K - 1]`."
    }
  },
  {
    id: "V2-D10A-030",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-prefix-sums",
    domain: "Competitive Programming",
    topic: "Prefix Sums",
    subtopic: "Prefix XOR Range Queries",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does a 1-indexed Prefix XOR array `px[i] = a[1] ^ ... ^ a[i]` answer arbitrary `[L..R]` subarray XOR queries in `O(1)` time without needing a subtraction operator?",
      ar: "كيف تجيب مصفوفة البوادر لعملية XOR (`px[i] = a[1] ^ ... ^ a[i]`) عن استعلامات النطاق `[L..R]` في زمن `O(1)` دون وجود عملية طرح؟"
    },
    correct: {
      en: "`px[R] ^ px[L - 1]` cancels `[1..L - 1]` since `x ^ x = 0`",
      ar: "`px[R] ^ px[L - 1]` يلغي الجزء `[1..L - 1]` لأن `x ^ x = 0`"
    },
    distractors: [
      {
        en: "`px[R] | px[L - 1]` isolates differing bits between the left prefix and right prefix bounds",
        ar: "`px[R] | px[L - 1]` يعزل البتات المختلفة بين حدي البادئة اليسرى واليمنى"
      },
      {
        en: "`px[R] ^ px[L]` retains element `a[L]` cleanly because XOR skips overlapping boundary values",
        ar: "`px[R] ^ px[L]` يحتفظ بالعنصر `a[L]` بدقة لأن XOR يتجاهل القيم الحدودية المتداخلة"
      },
      {
        en: "Prefix queries only work for Bitwise `OR` and `AND`, while `XOR` requires a full Segment Tree",
        ar: "تعمل استعلامات البوادر لـ `OR` و`AND` فقط بينما يتطلب `XOR` شجرة مقاطع كاملة"
      }
    ],
    explanation: {
      en: "Because XOR is associative, commutative, and self-inverse (`x ^ x = 0`), XORing `px[R]` with `px[L - 1]` cancels elements `1..L - 1` leaving `a[L] ^ ... ^ a[R]`.",
      ar: "بما أن XOR عملية تجميعية وعكسها هو نفسها (`x ^ x = 0`)، فإن `px[R] ^ px[L - 1]` يلغي العناصر قبل `L` بدقة."
    }
  },

  // 17. sess-acp-diff-arrays (need 1)
  {
    id: "V2-D10A-031",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-diff-arrays",
    domain: "Competitive Programming",
    topic: "Difference Arrays",
    subtopic: "Maximum Overlapping Intervals",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Given `N = 10^5` inclusive meeting intervals `[L_i, R_i]` inside discrete time bounds `[1..T]` (`T = 10^5`), how does a Difference Array find the peak concurrent meetings in `O(N + T)`?",
      ar: "بإعطاء `N = 10^5` فترة اجتماع شاملة `[L_i, R_i]` ضمن حدود زمنية متقطعة `[1..T]` (`T = 10^5`)، كيف تجد مصفوفة الفروقات ذروة الاجتماعات المتزامنة في `O(N + T)`؟"
    },
    correct: {
      en: "Add +1 at `diff[L]`, -1 at `diff[R + 1]`, then take max prefix sum",
      ar: "أضف +1 عند `diff[L]` و-1 عند `diff[R + 1]` ثم خذ أكبر مجموع بوادر"
    },
    distractors: [
      {
        en: "Mark `diff[L]` and `diff[R]` both with +1 and return the index holding the highest cell value",
        ar: "ضع +1 عند كل من `diff[L]` و`diff[R]` ثم أعد الفهرس الذي يحمل أعلى قيمة خلية"
      },
      {
        en: "Sort intervals by duration and compare adjacent pairs inside a nested `O(N^2)` loop",
        ar: "رتب الفترات حسب المدة الزمنية وقارن الأزواج المتجاورة داخل حلقة متداخلة `O(N^2)`"
      },
      {
        en: "Increment `diff[t]` across every timestamp `L_i <= t <= R_i` before computing prefix sums",
        ar: "زد قيمة `diff[t]` عبر كل لحظة `L_i <= t <= R_i` قبل حساب مجاميع البوادر"
      }
    ],
    explanation: {
      en: "Each interval contributes `+1` starting at `L_i` and `-1` after `R_i` (`R_i + 1`); scanning a single prefix sum over `1..T` reveals active concurrency at every timestamp in `O(N + T)`.",
      ar: "تضيف كل فترة `+1` عند البداية وتطرح `1` بعد النهاية عند `R_i + 1`، ثم يكشف مسح مجموع البوادر ذروة التداخل في `O(N + T)`."
    }
  },

  // 18. sess-acp-kadane-histograms (need 2)
  {
    id: "V2-D10A-032",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Subarray DP",
    subtopic: "Maximum Product Subarray",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why must the `O(N)` Maximum Product Subarray algorithm track BOTH `maxEndingHere` and `minEndingHere` at each index, unlike Kadane's Maximum Subarray Sum?",
      ar: "لماذا يجب أن تتبع خوارزمية أكبر جداء مصفوفة جزئية في `O(N)` كلا من `maxEndingHere` و`minEndingHere` عند كل فهرس، بخلاف خوارزمية كادان للمجموع؟"
    },
    correct: {
      en: "Multiplying a negative element flips the smallest negative into largest",
      ar: "الضرب في عدد سالب يقلب أصغر جداء سالب ليصبح أكبر جداء موجب"
    },
    distractors: [
      {
        en: "Zero entries automatically invert all positive subarrays into negative sums during traversal",
        ar: "تقلب العناصر الصفرية تلقائيا كل المصفوفات الجزئية الموجبة إلى قيم سالبة أثناء المسح"
      },
      {
        en: "Integer division overflow occurs unless positive and negative factors are averaged separately",
        ar: "يحدث طفح في القسمة الصحيحة ما لم يحسب متوسط العوامل الموجبة والسالبة على حدة"
      },
      {
        en: "Product subarrays require backtracking across disjoint elements rather than contiguous spans",
        ar: "تتطلب المصفوفات الجزئية للجداء الرجوع للخلف عبر عناصر متفرقة بدلا من نطاقات متصلة"
      }
    ],
    explanation: {
      en: "In addition, adding a negative number always lowers a sum; in multiplication, multiplying a large-magnitude negative `minEndingHere` by another negative number creates the new maximum.",
      ar: "في الضرب قد يتحول أصغر جداء سالب إلى أكبر جداء موجب فور ضربه في عنصر سالب جديد، لذا يلزم تتبع القيمتين معا."
    }
  },
  {
    id: "V2-D10A-033",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Frequency Arrays",
    subtopic: "Coordinate Compression",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "An array of `N = 10^5` integers has values spanning `[-10^9 .. +10^9]`, and you need an array-indexed Fenwick Tree / frequency table preserving relative order (`<`). What technique enables this in `O(N log N)`?",
      ar: "لديك مصفوفة من `N = 10^5` عددا قيَمها بين `[-10^9 .. +10^9]` وتحتاج استخدام جدول تكرار أو شجرة فنويك مع الحفاظ على الترتيب النسبي (`<`). ما التقنية المناسبة في `O(N log N)`؟"
    },
    correct: {
      en: "Coordinate compression mapping sorted unique values to `[0 .. U-1]`",
      ar: "ضغط الإحداثيات بتحويل القيم الفريدة المرتبة إلى الفهارس `[0 .. U-1]`"
    },
    distractors: [
      {
        en: "Allocating a raw static array of `2 * 10^9` integers inside C++ stack frame memory",
        ar: "حجز مصفوفة ثابتة بحجم `2 * 10^9` عددا صحيحا مباشرة داخل ذاكرة مكدس الدالة في C++"
      },
      {
        en: "Taking `x % 100000` modulo hashing directly inside the Fenwick Tree without collision checks",
        ar: "استخدام باقي القسمة `x % 100000` مباشرة داخل شجرة فنويك دون فحص التصادمات"
      },
      {
        en: "Dividing every element by `10^4` using integer division before storing counts in `freq[]`",
        ar: "قسمة كل عنصر على `10^4` قسمة صحيحة قبل تخزين التكرارات في مصفوفة `freq[]`"
      }
    ],
    explanation: {
      en: "Coordinate compression sorts a copy of the elements, deduplicates them, and replaces each `x` with its rank index (`lower_bound`), compressing up to `N` values into `[0 .. N-1]`.",
      ar: "يرتب ضغط الإحداثيات القيم الفريدة ويحول كل قيمة إلى رتبتها ضمن `[0 .. U-1]`، محافظا على علاقات الأصغر والأكبر بحجم `O(N)`."
    }
  },

  // 19. sess-rec-base-calltree (need 2)
  {
    id: "V2-D10A-034",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-base-calltree",
    domain: "Algorithms",
    topic: "Recursion",
    subtopic: "Call Stack Depth vs Total Calls",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 1,
    question: {
      en: "In recursive Merge Sort on `N` elements, the complete recursion tree contains `Theta(N)` total calls. What is the MAXIMUM simultaneous Call Stack depth at any point, and why?",
      ar: "في الترتيب بالدمج العودي على `N` عنصرا، تحوي شجرة الاستدعاءات الكلية `Theta(N)` استدعاء. ما أقصى عمق متزامن لمكدس الاستدعاءات في أي لحظة ولماذا؟"
    },
    correct: {
      en: "`O(log N)` because only one root-to-leaf path is active at a time",
      ar: "`O(log N)` لأن مسارا واحدا فقط من الجذر للورقة يكون نشطا في اللحظة"
    },
    distractors: [
      {
        en: "`O(N)` because every recursive node across all tree levels stays on the stack until sorting ends",
        ar: "`O(N)` لأن كل عقدة عودية عبر جميع مستويات الشجرة تبقى في المكدس حتى ينتهي الترتيب"
      },
      {
        en: "`O(N log N)` because each split allocates two parallel call stacks simultaneously in RAM",
        ar: "`O(N log N)` لأن كل تقسيم يخصص مكدسي استدعاء متوازيين في الذاكرة في الوقت نفسه"
      },
      {
        en: "`O(1)` because dividing the input array in half reuses the caller frame automatically",
        ar: "`O(1)` لأن قسمة المصفوفة إلى نصفين تعيد استخدام إطار المستدعي تلقائيا"
      }
    ],
    explanation: {
      en: "Recursion executes depth-first: left half frames pop off the Call Stack before the right half recurses, so stack depth equals tree height `O(log N)`.",
      ar: "تسير العودية بالعمق أولا؛ فتنتهي وتتحرر إطارات النصف الأيسر قبل دخول النصف الأيمن، لذا يساوي العمق ارتفاع الشجرة `O(log N)`."
    }
  },
  {
    id: "V2-D10A-035",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-base-calltree",
    domain: "Algorithms",
    topic: "Recursion",
    subtopic: "Tail Call Optimization",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why can an optimizing compiler convert `fact_acc(n - 1, n * acc)` into an `O(1)`-space loop via Tail Call Optimization (TCO), whereas `return n * fact(n - 1)` cannot reuse its stack frame?",
      ar: "لماذا يستطيع المترجم المحسن تحويل `fact_acc(n - 1, n * acc)` إلى حلقة بمساحة `O(1)` عبر تحسين الاستدعاء الذيلي (TCO)، بينما يعجز عن إعادة استخدام الإطار في `return n * fact(n - 1)`؟"
    },
    correct: {
      en: "`n * fact(n - 1)` has pending multiplication after the recursive call returns",
      ar: "في `n * fact(n - 1)` تبقى عملية ضرب مؤجلة بعد عودة الاستدعاء العودي"
    },
    distractors: [
      {
        en: "Tail recursion works only when the function passes exactly three or more integer accumulators",
        ar: "يعمل الاستدعاء الذيلي فقط عندما تمرر الدالة ثلاثة معاملات تجميع صحيحة أو أكثر"
      },
      {
        en: "Multiplication operators automatically force every function variable onto the Heap segment",
        ar: "تجبر معاملات الضرب تلقائيا كل متغيرات الدالة على الانتقال إلى مقطع Heap"
      },
      {
        en: "`fact_acc` skips base cases entirely so the CPU executes it as a single vector instruction",
        ar: "تتجاهل `fact_acc` حالات الأساس كليا فينفذها المعالج كتعليمة متجهة واحدة"
      }
    ],
    explanation: {
      en: "In tail position (`return fact_acc(...)`), nothing remains to compute after the call returns, so the compiler overwrites the current frame in place instead of pushing a new frame.",
      ar: "في الاستدعاء الذيلي لا يتبقى أي عمل بعد عودة الدالة، فيستبدل المترجم الإطار الحالي بدلا من دفع إطار جديد."
    }
  },

  // 20. sess-oop-classes-objects (need 2)
  {
    id: "V2-D10A-036",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-classes-objects",
    domain: "Object-Oriented Programming",
    topic: "Classes & Objects",
    subtopic: "Value Objects vs Entities",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Suppose a `Money(amount, currency)` class represents a Value Object rather than a unique User Entity. Why must it override `equals()` (and `hashCode()`) instead of relying on default object reference comparison?",
      ar: "لنفترض أن الفئة `Money(amount, currency)` تمثل كائن قيمة (Value Object) وليس كيانا فريدا. لماذا يجب إعادة تعريف `equals()` و`hashCode()` بدلا من الاعتماد على مقارنة المراجع الافتراضية؟"
    },
    correct: {
      en: "Two distinct instances with equal fields represent the same value",
      ar: "نسختان منفصلتان لهما الحقول نفسها تمثلان القيمة ذاتها منطقيا"
    },
    distractors: [
      {
        en: "Default reference equality throws a runtime exception whenever two fields contain decimals",
        ar: "تطلق مقارنة المراجع الافتراضية استثناء وقت التشغيل كلما احتوى حقلان على كسور عشرية"
      },
      {
        en: "Overriding `equals()` automatically prevents garbage collection of unused `Money` objects",
        ar: "إعادة تعريف `equals()` تمنع جامع القمامة تلقائيا من حذف كائنات `Money` غير المستخدمة"
      },
      {
        en: "Value objects cannot declare constructors in Java or C# unless `equals()` is overridden first",
        ar: "لا تستطيع كائنات القيمة تعريف بوانٍ في جافا أو سي شارب ما لم تعرّف `equals()` أولا"
      }
    ],
    explanation: {
      en: "Value Objects have no independent identity: two separate `Money(50, \"USD\")` instances must compare equal by contents (`equals`) and yield identical hash buckets (`hashCode`).",
      ar: "كائنات القيمة تعرف بمحتواها لا بمكانها في الذاكرة؛ لذا يجب أن يتساوى كائنان يحملان `(50, \"USD\")` في المساواة والتجزئة."
    }
  },
  {
    id: "V2-D10A-037",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-classes-objects",
    domain: "Object-Oriented Programming",
    topic: "Encapsulation",
    subtopic: "Protecting Class Invariants",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "A `BankAccount` class provides a validated `withdraw(amount)` method, yet keeps its `balance` field `public`. Why does this still violate Encapsulation?",
      ar: "توفر فئة `BankAccount` دالة `withdraw(amount)` محققة للشروط، لكنها تبقي حقل `balance` عاما `public`. لماذا لا يزال هذا ينتهك التغليف (Encapsulation)؟"
    },
    correct: {
      en: "External callers can directly assign `account.balance = -999`",
      ar: "تستطيع الشيفرة الخارجية إسناد `account.balance = -999` مباشرة"
    },
    distractors: [
      {
        en: "Making a field `public` prevents the class from instantiating more than one object per thread",
        ar: "جعل الحقل `public` يمنع الفئة من إنشاء أكثر من كائن واحد داخل كل خيط تنفيذ"
      },
      {
        en: "Public fields cannot be read inside the class's own constructor or instance methods",
        ar: "لا يمكن قراءة الحقول العامة داخل باني الفئة نفسها أو دوالها الاعتيادية"
      },
      {
        en: "Compilers reject `withdraw()` methods whenever the class also contains primitive numeric fields",
        ar: "ترفض المترجمات دوال `withdraw()` كلما احتوت الفئة على حقول رقمية أولية"
      }
    ],
    explanation: {
      en: "Encapsulation protects class invariants (`balance >= 0`) by making state `private` and funneling all mutations through validated methods.",
      ar: "يحمي التغليف ثوابت الفئة بجعل الحالة خاصة `private` وحصر التعديل في دوال تفرض الشروط والتحقق."
    }
  },

  // 21. sess-oop-inheritance-composition (need 1)
  {
    id: "V2-D10A-038",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-inheritance-composition",
    domain: "Object-Oriented Programming",
    topic: "Composition vs Inheritance",
    subtopic: "Runtime Behavior Swapping",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why does composing `Notifier` with a swappable `DeliveryChannel` field (`EmailChannel` or `SmsChannel`) allow switching delivery modes at runtime, whereas inheriting `EmailNotifier extends Notifier` cannot?",
      ar: "لماذا يتيح تركيب `Notifier` مع حقل `DeliveryChannel` قابل للتبديل تغيير وسيلة الإرسال وقت التشغيل، بينما تعجز وراثة `EmailNotifier extends Notifier` عن ذلك؟"
    },
    correct: {
      en: "A composed reference can be swapped dynamically; class inheritance is fixed",
      ar: "يمكن استبدال المرجع المركب ديناميكيا بينما الوراثة ثابتة عند الإنشاء"
    },
    distractors: [
      {
        en: "Inherited subclasses cannot access heap memory after the constructor finishes executing",
        ar: "لا تستطيع الفئات الفرعية الموروثة الوصول إلى ذاكرة Heap بعد انتهاء الباني"
      },
      {
        en: "Composition eliminates the need for any polymorphism or interfaces across the entire codebase",
        ar: "يلغي التركيب الحاجة تماما لأي تعدد أشكال أو واجهات في كامل المشروع البرمجي"
      },
      {
        en: "Subclasses in OOP languages are strictly prohibited from overriding methods defined in parent classes",
        ar: "يمنع في لغات البرمجة كائنية التوجه على الفئات الفرعية إعادة تعريف دوال الفئة الأب"
      }
    ],
    explanation: {
      en: "An object's inheritance hierarchy is baked in at instantiation (`new EmailNotifier()`), whereas composition lets you swap `this.channel = new SmsChannel()` on the same instance at runtime.",
      ar: "تتحدد علاقة الوراثة نهائيا لحظة إنشاء الكائن، أما التركيب فيسمح بتبديل المكون الداخلي وقت التشغيل بمرونة تامة."
    }
  },

  // 22. sess-oop-interfaces-abstract (need 2)
  {
    id: "V2-D10A-039",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-interfaces-abstract",
    domain: "Object-Oriented Programming",
    topic: "Interfaces & Contracts",
    subtopic: "Default Interface Methods",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why were `default` methods introduced into interfaces in languages like Java 8+ and C# 8+ when evolving standard library contracts like `Collection`?",
      ar: "لماذا أضيفت الدوال الافتراضية (`default` methods) إلى الواجهات في لغات مثل جافا 8+ وC# 8+ عند تطوير عقود المكتبات القياسية مثل `Collection`؟"
    },
    correct: {
      en: "Allows adding new methods without breaking existing implementers",
      ar: "تتيح إضافة دوال جديدة دون كسر الفئات المطبقة للواجهة مسبقا"
    },
    distractors: [
      {
        en: "Default interface methods let interfaces hold mutable private instance fields per object",
        ar: "تسمح الدوال الافتراضية للواجهات بامتلاك حقول حالة خاصة وقابلة للتعديل لكل كائن"
      },
      {
        en: "They convert interfaces into non-inheritable final classes that block subclassing completely",
        ar: "تحول الواجهات إلى فئات نهائية غير قابلة للوراثة تمنع الاشتقاق كليا"
      },
      {
        en: "They remove dynamic dispatch overhead by resolving every interface call statically at parse time",
        ar: "تزيل تكلفة الإرسال الديناميكي عبر حسم كل استدعاء واجهة سكونيا وقت التحليل"
      }
    ],
    explanation: {
      en: "Adding a plain abstract method to an existing interface forces every implementing class to break until updated; providing a `default` implementation preserves binary and source compatibility.",
      ar: "إضافة دالة مجردة جديدة تكسر جميع الفئات المطبقة للواجهة، أما الدالة الافتراضية فتمنح تطبيقا جاهزا يحافظ على التوافق."
    }
  },
  {
    id: "V2-D10A-040",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-interfaces-abstract",
    domain: "Object-Oriented Programming",
    topic: "SOLID & Interface Design",
    subtopic: "Interface Segregation & LSP",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "A `ReadOnlyFile` class implements a broad `IFileStream` interface containing `read()`, `write()`, and `flush()`, and throws `UnsupportedOperationException` inside `write()`. Which design smell is this and how do you fix it?",
      ar: "تطبق الفئة `ReadOnlyFile` واجهة واسعة `IFileStream` تحوي `read()` و`write()` و`flush()`، وترمي `UnsupportedOperationException` داخل `write()`. ما الخلل التصميمي هنا وكيف تصلحه؟"
    },
    correct: {
      en: "Violates ISP and LSP; split into `IReadable` and `IWritable`",
      ar: "ينتهك مبدأي ISP وLSP؛ اقسم العقد إلى `IReadable` و`IWritable`"
    },
    distractors: [
      {
        en: "Violates Encapsulation; make `write()` a `private` static helper returning empty null values",
        ar: "ينتهك مبدأ التغليف؛ اجعل `write()` دالة ساكنة خاصة تعيد قيما فارغة صامتة"
      },
      {
        en: "Mark `ReadOnlyFile` as `abstract` so runtime callers can instantiate it without implementing `write()`",
        ar: "وسم `ReadOnlyFile` كفئة مجردة `abstract` كي يتمكن المستدعون من إنشائها دون تطبيق `write()`"
      },
      {
        en: "Have `write()` fail silently and return `true` so callers believing the file is writable never crash",
        ar: "اجعل `write()` تفشل بصمت وتعيد `true` كي لا ينهار المستدعون الذين يظنون الملف قابلا للكتابة"
      }
    ],
    explanation: {
      en: "Forcing read-only types to depend on `write()` violates the Interface Segregation Principle (ISP), and throwing unexpected exceptions breaks the Liskov Substitution Principle (LSP).",
      ar: "إجبار فئة للقراءة فقط على تنفيذ `write()` ينتهك فصل الواجهات (ISP) ورمي استثناء مفاجئ ينتهك استبدال ليسكوف (LSP)."
    }
  },

  // 23. sess-oop-polymorphism-vtable (need 2)
  {
    id: "V2-D10A-041",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-polymorphism-vtable",
    domain: "Object-Oriented Programming",
    topic: "Polymorphism & Vtables",
    subtopic: "Virtual Calls in Constructors",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "struct Base {\n  Base() { log(); }\n  virtual void log() { cout << \"Base\"; }\n};\nstruct Derived : Base {\n  void log() override { cout << \"Derived\"; }\n};\nDerived d;",
    slotIndex: 0,
    question: {
      en: "In C++, when `Derived d;` executes and `Base::Base()` calls the virtual method `log()`, what prints and why?",
      ar: "في C++، عند إنشاء `Derived d;` واستدعاء الباني `Base::Base()` للدالة الافتراضية `log()`، ماذا يطبع ولماذا؟"
    },
    correct: {
      en: "Prints `Base` because `Derived` is not constructed yet and vptr points to Base",
      ar: "يطبع `Base` لأن جزء `Derived` لم يبنَ بعد ومؤشر vptr يشير إلى Base"
    },
    distractors: [
      {
        en: "Prints `Derived` because the vtable always resolves overrides dynamically from the final concrete class",
        ar: "يطبع `Derived` لأن جدول vtable يحل الإعادات ديناميكيا دائما من الفئة المشتقة النهائية"
      },
      {
        en: "Fails to compile because C++ strictly forbids calling any virtual function inside constructors",
        ar: "يفشل في الترجمة لأن C++ تمنع قطعيا استدعاء أي دالة افتراضية داخل البوانٍ"
      },
      {
        en: "Prints `BaseDerived` because C++ automatically chains virtual overrides during object construction",
        ar: "يطبع `BaseDerived` لأن C++ تسلسل تلقائيا الدوال الافتراضية المعاد تعريفها أثناء البناء"
      }
    ],
    explanation: {
      en: "While `Base`'s constructor is running, `Derived`'s fields are still uninitialized, so the object's `vptr` temporarily points to `Base`'s vtable (`Base::log()` runs).",
      ar: "أثناء تنفيذ باني الأب لا تكون حقول الابن مهيأة بعد، لذا يشير `vptr` مؤقتا لجدول `Base` فتعمل `Base::log()`."
    }
  },
  {
    id: "V2-D10A-042",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-polymorphism-vtable",
    domain: "Object-Oriented Programming",
    topic: "Polymorphism & Vtables",
    subtopic: "Static Dispatch vs Dynamic Dispatch",
    difficulty: "medium",
    type: "code-output",
    codeLanguage: "cpp",
    codeSnippet: "struct Base {\n  void show() { cout << \"B\"; }\n};\nstruct Derived : Base {\n  void show() { cout << \"D\"; }\n};\nBase* p = new Derived();\np->show();",
    slotIndex: 1,
    question: {
      en: "Notice `show()` is NOT marked `virtual` in `Base`. What does `p->show();` output in C++ and why?",
      ar: "لاحظ أن `show()` غير موسومة بـ `virtual` في `Base`. ماذا يطبع `p->show();` في C++ ولماذا؟"
    },
    correct: {
      en: "Prints `B` via static binding using the pointer's static type `Base*`",
      ar: "يطبع `B` عبر الربط السكوني بناء على النوع الظاهري للمؤشر `Base*`"
    },
    distractors: [
      {
        en: "Prints `D` because heap objects created via `new Derived()` always use dynamic vtable lookup",
        ar: "يطبع `D` لأن الكائنات المنشأة بـ `new Derived()` تستخدم دائما جدول vtable الديناميكي"
      },
      {
        en: "Fails to compile because defining `show()` in `Derived` without `virtual` is an ambiguous overload",
        ar: "يفشل في الترجمة لأن تعريف `show()` في `Derived` دون `virtual` يسبب التباسا في التحميل الزائد"
      },
      {
        en: "Throws `std::bad_typeid` at runtime due to missing virtual destructor metadata",
        ar: "يطلق `std::bad_typeid` وقت التشغيل بسبب غياب بيانات الهادم الافتراضي"
      }
    ],
    explanation: {
      en: "Without `virtual`, C++ uses static (compile-time) binding based on the declared pointer type (`Base*`), calling `Base::show()` even though the pointee is a `Derived`.",
      ar: "بدون `virtual` تعتمد C++ الربط السكوني وقت الترجمة تبعا لنوع المؤشر المصرح به (`Base*`) فتستدعي `Base::show()`."
    }
  },

  // 24. sess-dm-quantifiers-predicates (need 2)
  {
    id: "V2-D10A-043",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-quantifiers-predicates",
    domain: "Discrete Mathematics",
    topic: "Predicate Logic",
    subtopic: "Quantifier Connective Pairing",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Over the domain of all people, how is `'Every student in CS101 passed the exam'` correctly formalized, and why is `ForAll x (InCS101(x) AND Passed(x))` wrong?",
      ar: "على مجال جميع الأشخاص، كيف تصاغ عبارة 'كل طالب في مقرر CS101 نجح في الامتحان' منطقيا بدقة، ولماذا تعد `ForAll x (InCS101(x) AND Passed(x))` خاطئة؟"
    },
    correct: {
      en: "`ForAll x (InCS101(x) -> Passed(x))`; `AND` claims everyone is in CS101",
      ar: "`ForAll x (InCS101(x) -> Passed(x))`؛ لأن `AND` تدعي أن كل الناس في CS101"
    },
    distractors: [
      {
        en: "`Exists x (InCS101(x) -> Passed(x))`; implication only restricts universal statements over empty sets",
        ar: "`Exists x (InCS101(x) -> Passed(x))`؛ لأن الشرط يقيد الجمل الكلية على المجموعات الفارغة فقط"
      },
      {
        en: "`ForAll x (Passed(x) -> InCS101(x))`; reversed implication prevents non-students from failing",
        ar: "`ForAll x (Passed(x) -> InCS101(x))`؛ لأن عكس الشرط يمنع غير الطلاب من الرسوب"
      },
      {
        en: "`ForAll x (InCS101(x) OR Passed(x))`; disjunction guarantees every enrolled student holds a grade",
        ar: "`ForAll x (InCS101(x) OR Passed(x))`؛ لأن الفصل المنطقي يضمن حصول كل طالب مسجل على درجة"
      }
    ],
    explanation: {
      en: "Universal quantification over a restricted subgroup uses `->` (`ForAll x (P(x) -> Q(x))`), whereas `AND` asserts that every person in the entire domain satisfies `InCS101(x)`.",
      ar: "المكمم الكلي المقيد بمجموعة فرعية يستخدم الاستلزام `->`، بينما استخدام `AND` يفرض أن كل شخص في الكون طالب في CS101."
    }
  },
  {
    id: "V2-D10A-044",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-quantifiers-predicates",
    domain: "Discrete Mathematics",
    topic: "Predicate Logic",
    subtopic: "Empty Domain Quantifiers",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Given an empty domain `D = {}` and an arbitrary predicate `P(x)`, what are the truth values of `ForAll x in D, P(x)` and `Exists x in D, P(x)`?",
      ar: "بإعطاء مجال فارغ `D = {}` وأي محمول منطقي `P(x)`، ما قيمتا الصواب لكل من `ForAll x in D, P(x)` و`Exists x in D, P(x)`؟"
    },
    correct: {
      en: "`ForAll` is vacuously True; `Exists` is False",
      ar: "`ForAll` صحيحة فراغيا؛ و`Exists` خاطئة"
    },
    distractors: [
      {
        en: "Both `ForAll` and `Exists` evaluate to False because an empty domain has zero elements",
        ar: "كلتا العبارتين خاطئة لأن المجال الفارغ لا يحتوي على أي عناصر للتحقق منها"
      },
      {
        en: "Both `ForAll` and `Exists` evaluate to True whenever predicate `P(x)` is self-consistent",
        ar: "كلتا العبارتين صحيحة متى كان المحمول `P(x)` متسقا ذاتيا"
      },
      {
        en: "`ForAll` is False because no element satisfies `P`, while `Exists` is vacuously True",
        ar: "`ForAll` خاطئة لعدم وجود عنصر يحقق `P`، بينما `Exists` صحيحة فراغيا"
      }
    ],
    explanation: {
      en: "No counterexample exists in `{}` so `ForAll x in {}, P(x)` is vacuously True, while `Exists x in {}, P(x)` requires at least one witness in `{}` so it is False.",
      ar: "لا يوجد مثال مضاد في المجموعة الفارغة فتكون `ForAll` صحيحة فراغيا، أما `Exists` فتتطلب وجود شاهد واحد على الأقل فتكون خاطئة."
    }
  },

  // 25. sess-dm-sets-operations (need 2)
  {
    id: "V2-D10A-045",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-sets-operations",
    domain: "Discrete Mathematics",
    topic: "Set Theory",
    subtopic: "Bitmask Power Set Enumeration",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does iterating integers `mask` from `0` to `2^n - 1` cleanly enumerate all subsets in the Power Set `P(S)` of an `n`-element set `S`?",
      ar: "لماذا يولد التكرار على الأعداد الصحيحة `mask` من `0` إلى `2^n - 1` جميع المجموعات الجزئية في مجموعة القوى `P(S)` لمجموعة تحوي `n` عنصرا؟"
    },
    correct: {
      en: "Each `n`-bit string encodes an inclusion choice (`0`/`1`) per element",
      ar: "كل سلسلة من `n` بتات ترمز قرار التضمين (`0` أو `1`) لكل عنصر"
    },
    distractors: [
      {
        en: "Every bitmask integer equals the arithmetic sum of elements inside the represented subset",
        ar: "يساوي كل عدد صحيح لقناع البتات المجموع الحسابي لعناصر المجموعة الجزئية الممثلة"
      },
      {
        en: "Bitwise masks generate all `n!` element permutations in strictly lexicographic order",
        ar: "تولد أقنعة البتات جميع التباديل الممكنة وعددها `n!` بترتيب معجمي صارم"
      },
      {
        en: "Zero-valued masks skip the empty set automatically so only proper non-empty subsets appear",
        ar: "تتجاوز الأقنعة الصفرية المجموعة الفارغة تلقائيا لتظهر المجموعات الجزئية الفعلية فقط"
      }
    ],
    explanation: {
      en: "There is a direct bijection between subsets of an `n`-element set and `n`-bit binary strings: bit `i` being `1` indicates element `i` belongs to the subset, totaling `2^n` subsets.",
      ar: "يوجد تقابل مباشر بين المجموعات الجزئية وسلاسل البتات ذات الطول `n`؛ إذ يحدد البت `i` انتماء العنصر `i` للمجموعة."
    }
  },
  {
    id: "V2-D10A-046",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-sets-operations",
    domain: "Discrete Mathematics",
    topic: "Set Theory",
    subtopic: "Membership vs Subset",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Given set `S = {1, {2, 3}}`, which relationship between `{2, 3}`, `2`, and `S` is mathematically true?",
      ar: "بإعطاء المجموعة `S = {1, {2, 3}}`، أي علاقة مما يلي بين `{2, 3}` و`2` والمجموعة `S` صحيحة رياضيا؟"
    },
    correct: {
      en: "`{2, 3} ∈ S` is True, while `{2, 3} ⊆ S` and `2 ∈ S` are both False",
      ar: "`{2, 3} ∈ S` صحيحة، بينما `{2, 3} ⊆ S` و`2 ∈ S` كلاهما خاطئ"
    },
    distractors: [
      {
        en: "`2 ∈ S` is True because set membership automatically unpacks nested inner braces",
        ar: "`2 ∈ S` صحيحة لأن علاقة الانتماء تفك تلقائيا الأقواس المتداخلة داخل المجموعة"
      },
      {
        en: "`{2, 3} ⊆ S` is True because both numbers `2` and `3` sit inside the braces of `S`",
        ar: "`{2, 3} ⊆ S` صحيحة لأن العددين `2` و`3` يقعان داخل أقواس المجموعة `S`"
      },
      {
        en: "`{{1}} ∈ S` and `{2, 3} ⊆ S` are both True whenever `|S| = 2` holds",
        ar: "`{{1}} ∈ S` و`{2, 3} ⊆ S` كلتاهما صحيحة متى كان عدد عناصر `S` يساوي 2"
      }
    ],
    explanation: {
      en: "`S` has only two top-level elements: `1` and `{2, 3}`. Thus `{2, 3} ∈ S`, whereas `2` is not a direct member (`2 ∉ S`), so `{2, 3}` is NOT a subset (`{2, 3} ⊈ S`; `{{2, 3}} ⊆ S` is true).",
      ar: "تحوي `S` عنصرين فقط هما `1` والمجموعة `{2, 3}`؛ لذلك `{2, 3}` عنصر ينتمي لها وليس مجموعة جزئية منها، و`2` ليس عنصرا مباشرا في `S`."
    }
  },

  // 26. sess-dm-relations-functions (need 1)
  {
    id: "V2-D10A-047",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-relations-functions",
    domain: "Discrete Mathematics",
    topic: "Relations & Orders",
    subtopic: "Minimal vs Least Elements in Posets",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Consider the set `S = {2, 3, 4, 6, 12}` partially ordered by divisibility (`a | b`). Why does `S` have two minimal elements (`2` and `3`) yet NO least (minimum) element?",
      ar: "لتكن المجموعة `S = {2, 3, 4, 6, 12}` مرتبة جزئيا بعلاقة القابلية للقسمة (`a | b`). لماذا تملك `S` عنصرين أصغريين (`2` و`3`) دون أن تملك عنصرا أصغر وحيدا (least element)؟"
    },
    correct: {
      en: "Neither 2 nor 3 divides the other, so no single element precedes all",
      ar: "لا يقسم 2 العدد 3 ولا العكس، فلا يوجد عنصر يسبق الجميع"
    },
    distractors: [
      {
        en: "Divisibility fails transitivity whenever composite numbers like 6 and 12 appear together",
        ar: "تفشل علاقة القابلية للقسمة في خاصية التعدي كلما ظهرت أعداد مركبة مثل 6 و12 معا"
      },
      {
        en: "Every finite partial order is strictly prohibited from having a unique greatest element like 12",
        ar: "يمنع في أي ترتيب جزئي منتهٍ وجود عنصر أكبر وحيد مثل العدد 12"
      },
      {
        en: "Number 1 is implicitly included inside `S` unless prime numbers are ordered strictly by `<`",
        ar: "العدد 1 مضمن ضمنيا داخل `S` ما لم ترتب الأعداد الأولية بعلاقة `<` الصارمة"
      }
    ],
    explanation: {
      en: "Both `2` and `3` have nothing strictly below them in `S` (both are minimal), yet neither divides the other, so no element `m ∈ S` satisfies `m | x` for every `x ∈ S`.",
      ar: "لا يوجد في `S` ما يقسم 2 أو 3 فكلاهما عنصر أصغري، لكن بما أن أيا منهما لا يقسم الآخر فلا يوجد عنصر يسبق كل عناصر المجموعة."
    }
  },

  // 27. sess-dm-proof-techniques (need 2)
  {
    id: "V2-D10A-048",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-proof-techniques",
    domain: "Discrete Mathematics",
    topic: "Mathematical Induction",
    subtopic: "Faulty Inductive Step Overlap",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "In the famous flawed induction proof that `'All horses have the same color'`, the step removes one horse from each end of a `(k + 1)`-group to claim two `k`-groups overlap. At which exact transition does the overlap fail?",
      ar: "في البرهان الاستقرائي المغلوط الشهير بأن 'جميع الخيول لها اللون نفسه'، تفصل الخطوة الاستقرائية حصانا من كل طرف لمجموعة بحجم `k + 1` بحجة تداخل المجموعتين. عند أي انتقال تحديدا ينكسر التداخل؟"
    },
    correct: {
      en: "`k = 1 -> k + 1 = 2`, because two 1-horse subsets have empty overlap",
      ar: "عند `k = 1 -> k + 1 = 2` لأن مجموعتي حصان واحد لا تتقاطعان"
    },
    distractors: [
      {
        en: "`k = 0 -> k + 1 = 1`, because a single horse cannot agree with its own coat color",
        ar: "عند `k = 0 -> k + 1 = 1` لأن الحصان المنفرد لا يمكن أن يطابق لون نفسه"
      },
      {
        en: "`k = 2 -> k + 1 = 3`, because three horses cannot form two overlapping pairs of size 2",
        ar: "عند `k = 2 -> k + 1 = 3` لأن ثلاثة خيول لا تشكل زوجين متداخلين بحجم 2"
      },
      {
        en: "Only at infinity, because mathematical induction never applies to finite physical populations",
        ar: "عند اللانهاية فقط لأن الاستقراء الرياضي لا ينطبق أبدا على المجموعات المادية المنتهية"
      }
    ],
    explanation: {
      en: "For `k + 1 = 2` horses `{A, B}`, removing `B` leaves `{A}` and removing `A` leaves `{B}`: the intersection is empty, so `P(1)` does not imply `P(2)`.",
      ar: "عند حصانين `{A, B}` نحصل على `{A}` و`{B}` وتقاطعهما فارغ، لذا تنقطع سلسلة الاستنتاج عند الانتقال من 1 إلى 2."
    }
  },
  {
    id: "V2-D10A-049",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-proof-techniques",
    domain: "Discrete Mathematics",
    topic: "Proof Techniques",
    subtopic: "Disproof by Counterexample",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does checking `n = 1, 2, ..., 40` fail to prove `'For all integers n >= 1, n^2 + n + 41 is prime'`, while exhibiting just `n = 41` completely disproves it?",
      ar: "لماذا يعجز فحص `n = 1, 2, ..., 40` عن إثبات 'لكل عدد صحيح موجب n يكون n^2 + n + 41 أوليا'، بينما يكفي تقديم `n = 41` وحده لدحض الادعاء؟"
    },
    correct: {
      en: "Negating `ForAll n P(n)` yields `Exists n not P(n)`: one counterexample suffices",
      ar: "نفي `ForAll n P(n)` هو `Exists n not P(n)`؛ فيكفي مثال مضاد واحد"
    },
    distractors: [
      {
        en: "Prime formulas only require verifying the first 50 positive integers to establish universal truth",
        ar: "تتطلب صيغ الأعداد الأولية التحقق من أول 50 عددا موجبا فقط لإثبات الصحة الكلية"
      },
      {
        en: "Because `n = 41` makes `41^2 + 41 + 41 = 41 * 43`, which proves no prime outputs exist anywhere",
        ar: "لأن `n = 41` يجعل الناتج `41 * 43` وهو ما يثبت عدم وجود أي أعداد أولية في الصيغة"
      },
      {
        en: "Testing `n = 1..40` constitutes a valid Base Case that automatically validates all `n > 40`",
        ar: "يمثل اختبار `n = 1..40` حالة أساس صالحة تثبت تلقائيا صحة الصيغة لكل `n > 40`"
      }
    ],
    explanation: {
      en: "Finite examples can never prove a universal claim over an infinite domain, whereas a single counterexample (`41^2 + 41 + 41 = 41 * 43`) immediately satisfies `Exists n not P(n)`.",
      ar: "أمثلة محدودة لا تثبت تعميما لانهائيا، لكن مثالا مضادا واحدا (`n = 41` حيث الناتج يقبل القسمة على `41`) يكفي لهدم العبارة الكلية."
    }
  },

  // 28. sess-dm-pigeonhole-inclusion (need 1)
  {
    id: "V2-D10A-050",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-pigeonhole-inclusion",
    domain: "Discrete Mathematics",
    topic: "Pigeonhole Principle",
    subtopic: "Prefix Sums Modulo N",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Given ANY array of `N` integers, how does the Pigeonhole Principle guarantee the existence of a non-empty contiguous subarray whose sum is divisible by `N`?",
      ar: "بإعطاء أي مصفوفة من `N` أعداد صحيحة، كيف يثبت مبدأ برج الحمام وجود مصفوفة جزئية متصلة غير فارغة يقبل مجموعها القسمة على `N`؟"
    },
    correct: {
      en: "`N + 1` prefix sums mod `N` must repeat a remainder among `0..N-1`",
      ar: "`N + 1` مجموع بوادر باقيها على `N` لا بد أن تكرر باقيا ضمن `0..N-1`"
    },
    distractors: [
      {
        en: "Every array of `N` integers always contains at least one individual element divisible by `N`",
        ar: "تحتوي كل مصفوفة من `N` أعداد دائما على عنصر واحد منفرد على الأقل يقبل القسمة على `N`"
      },
      {
        en: "Sorting the array puts `N` pairs next to each other whose adjacent difference equals zero",
        ar: "يضع ترتيب المصفوفة أزواجا متجاورة يساوي الفرق بينها صفرا في جميع الحالات"
      },
      {
        en: "Inclusion-Exclusion forces the total array sum to equal a strict multiple of `N * (N - 1)`",
        ar: "يجبر مبدأ التضمين والاستبعاد مجموع المصفوفة الكلي على مساواة مضاعف صريح لـ `N * (N - 1)`"
      }
    ],
    explanation: {
      en: "Consider the `N + 1` prefix sums `P_0 = 0, P_1, ..., P_N` modulo `N`. Since only `N` remainders (`0..N-1`) exist, two prefixes `P_i` and `P_j` (`i < j`) share the same remainder, so `P_j - P_i` is divisible by `N`.",
      ar: "توجد `N + 1` مجاميع بوادر بدءا من `P_0 = 0` مقابل `N` بواقٍ ممكنة فقط، فتطابق باقيين `P_i` و`P_j` يعني أن مجموع الجزء بينهما يقبل القسمة على `N`."
    }
  },

  // 29. sess-dm-recurrences-master (need 1)
  {
    id: "V2-D10A-051",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-recurrences-master",
    domain: "Discrete Mathematics",
    topic: "Recurrences",
    subtopic: "Extended Master Theorem Case 2",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 2,
    question: {
      en: "Consider `T(n) = 2 * T(n / 2) + Theta(n log n)`. Why does Case 3 of the basic Master Theorem NOT apply, and what is the true tight bound from Extended Case 2?",
      ar: "تأمل العلاقة `T(n) = 2 * T(n / 2) + Theta(n log n)`. لماذا لا تنطبق الحالة الثالثة الأساسية من نظرية Master هنا، وما الحد المقارب الدقيق وفق الحالة الثانية الموسعة؟"
    },
    correct: {
      en: "`n log n` lacks a polynomial `n^eps` gap over `n`; `T(n) = Theta(n log^2 n)`",
      ar: "`n log n` لا يتفوق بفارق كثير حدود `n^eps` على `n`؛ والحد هو `Theta(n log^2 n)`"
    },
    distractors: [
      {
        en: "The root cost strictly dominates, so the recurrence solves directly to `Theta(n log n)`",
        ar: "تكلفة الجذر تهيمن كليا، لذا تحل العلاقة مباشرة إلى `Theta(n log n)`"
      },
      {
        en: "The leaves dominate by `n^(log_2 2)`, collapsing the recurrence cleanly to `Theta(n)`",
        ar: "تهيمن الأوراق بمقدار `n^(log_2 2)` مما يختزل العلاقة التكرارية إلى `Theta(n)`"
      },
      {
        en: "Logarithmic factors inside the combine cost always push the recurrence into `Theta(n^2)`",
        ar: "تدفع العوامل اللوغاريتمية في تكلفة الدمج العلاقة دائما نحو `Theta(n^2)`"
      }
    ],
    explanation: {
      en: "Here `n^(log_2 2) = n`, and `n log n` is not `Omega(n^(1 + eps))` for any `eps > 0`. Instead `f(n) = Theta(n^1 * log^1 n)`, which matches Extended Case 2 (`k = 1`) giving `Theta(n log^(k+1) n) = Theta(n log^2 n)`.",
      ar: "الحد الفاصل هو `n` و`n log n` لا يكبره بمعامل أسي `n^eps`؛ وبحسب الحالة الثانية الموسعة (`k = 1`) تتضاعف التكلفة عبر `log n` مستوى فتصبح `Theta(n log^2 n)`."
    }
  },

  // 30. sess-ll-singly (need 2)
  {
    id: "V2-D10A-052",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-singly",
    domain: "Data Structures",
    topic: "Singly Linked Lists",
    subtopic: "Delete Node Without Head Pointer",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "You are given ONLY a pointer `node` to a non-tail node in a Singly Linked List (with no access to `head` or `prev`). How can you remove `node`'s value from the list in `O(1)` time?",
      ar: "أعطيت مؤشرا `node` فقط لعقدة ليست الأخيرة في قائمة مترابطة أحادية دون امتلاك `head` أو المؤشر السابق `prev`. كيف تزيل قيمة `node` من القائمة في زمن `O(1)`؟"
    },
    correct: {
      en: "Copy `node.next.val` into `node.val`, then set `node.next = node.next.next`",
      ar: "انسخ `node.next.val` إلى `node.val` ثم اجعل `node.next = node.next.next`"
    },
    distractors: [
      {
        en: "Walk backward from `node` using `node.prev` until reaching `head` and relink pointers",
        ar: "تراجع للخلف من `node` عبر `node.prev` حتى تصل إلى `head` ثم أعد ربط المؤشرات"
      },
      {
        en: "Set `node = null` directly in the helper function so the caller's previous node drops it",
        ar: "اجعل `node = null` مباشرة داخل الدالة كي تسقطها العقدة السابقة لدى المستدعي تلقائيا"
      },
      {
        en: "It is impossible in `O(1)` without scanning from `head` regardless of whether `node` is tail",
        ar: "مستحيل في زمن `O(1)` دون مسح القائمة من `head` بغض النظر عن موقع العقدة"
      }
    ],
    explanation: {
      en: "Since we cannot modify the predecessor's `next`, we disguise `node` as its successor (`node.val = node.next.val`) and delete the successor node (`node.next = node.next.next`). Note this fails only if `node` is the tail.",
      ar: "عند غياب مؤشر العقدة السابقة، ننسخ قيمة العقدة التالية إلى العقدة الحالية ثم نتجاوز العقدة التالية في الذاكرة."
    }
  },
  {
    id: "V2-D10A-053",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-singly",
    domain: "Data Structures",
    topic: "Singly Linked Lists",
    subtopic: "In-Place Sorted List Merge",
    difficulty: "easy",
    type: "complexity",
    slotIndex: 0,
    question: {
      en: "When merging two sorted Singly Linked Lists of lengths `N` and `M` iteratively by re-linking existing nodes behind a `dummy` sentinel, what are the time and auxiliary space complexities?",
      ar: "عند دمج قائمتين أحاديتين مرتبتين بطولَي `N` و`M` تكراريا عبر إعادة ربط العقد الموجودة خلف عقدة `dummy`، ما تعقيد الوقت والمساحة الإضافية؟"
    },
    correct: {
      en: "`O(N + M)` time and `O(1)` auxiliary space",
      ar: "وقت `O(N + M)` ومساحة إضافية `O(1)`"
    },
    distractors: [
      {
        en: "`O(N + M)` time and `O(N + M)` auxiliary space because re-linking duplicates every node object",
        ar: "وقت `O(N + M)` ومساحة إضافية `O(N + M)` لأن إعادة الربط تنسخ كل عقدة في الذاكرة"
      },
      {
        en: "`O(N * M)` time and `O(1)` auxiliary space because each node scans the other list from head",
        ar: "وقت `O(N * M)` ومساحة إضافية `O(1)` لأن كل عقدة تفحص القائمة الأخرى من بدايتها"
      },
      {
        en: "`O((N + M) log(N + M))` time because linked lists cannot merge sequentially without re-sorting",
        ar: "وقت `O((N + M) log(N + M))` لأن القوائم المترابطة لا تندمج تسلسليا دون إعادة ترتيب"
      }
    ],
    explanation: {
      en: "Each step advances one of the two list pointers and attaches an existing node in `O(1)` using only fixed pointer variables (`dummy`, `tail`), yielding `O(N + M)` time and `O(1)` extra space.",
      ar: "يتقدم أحد المؤشرين في كل خطوة لإعادة ربط العقد الموجودة باستخدام متغيري `dummy` و`tail` فقط، مما يحقق `O(N + M)` وقتا و`O(1)` مساحة."
    }
  },

  // 31. sess-ll-doubly-circular (need 2)
  {
    id: "V2-D10A-054",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-doubly-circular",
    domain: "Data Structures",
    topic: "Doubly Linked Lists",
    subtopic: "Unlinking Bug & Backward Link",
    difficulty: "medium",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "void removeMiddle(Node* x) {\n  x->prev->next = x->next;\n  // missing: x->next->prev = x->prev;\n  delete x;\n}",
    slotIndex: 1,
    question: {
      en: "In a Doubly Linked List, `removeMiddle(x)` updates `x->prev->next = x->next` and deletes `x`, omitting `x->next->prev = x->prev`. What silent bug remains afterward?",
      ar: "في قائمة مزدوجة الترابط، تحدث الدالة `removeMiddle(x)` الرابط `x->prev->next = x->next` وتحذف `x` دون تحديث `x->next->prev = x->prev`. ما الخلل الخفي الناتج؟"
    },
    correct: {
      en: "Forward traversal works, but reverse traversal dereferences freed `x`",
      ar: "ينجح المسح الأمامي لكن المسح العكسي يقرأ عقدة `x` المحررة"
    },
    distractors: [
      {
        en: "Forward traversal from `head` immediately skips the node directly after `x` as well",
        ar: "يتخطى المسح الأمامي من `head` فورا العقدة التي تلي `x` مباشرة أيضا"
      },
      {
        en: "Deleting `x` causes `x->prev->next` to become a null pointer even when `x->next` exists",
        ar: "حذف `x` يجعل `x->prev->next` مؤشرا فارغا حتى عند وجود العقدة التالية `x->next`"
      },
      {
        en: "The C++ compiler automatically patches `x->next->prev` whenever `delete x` runs on structs",
        ar: "يصلح مترجم C++ تلقائيا قيمة `x->next->prev` بمجرد تنفيذ `delete x` على البنية"
      }
    ],
    explanation: {
      en: "`x->next->prev` still points to the deallocated memory of `x` (a dangling pointer), corrupting reverse iteration or crashing on a later deletion of `x->next`.",
      ar: "يبقى المؤشر `x->next->prev` مشيرا إلى الذاكرة المحررة للعقدة `x`، فيفسد التنقل العكسي أو ينهار البرنامج عند حذف `x->next` لاحقا."
    }
  },
  {
    id: "V2-D10A-055",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-doubly-circular",
    domain: "Data Structures",
    topic: "Circular Buffers",
    subtopic: "Ring Buffer Streaming Advantage",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Why do audio playback drivers and OS network queues prefer a fixed-size Circular Buffer over either shifting a plain dynamic array or allocating Doubly Linked List nodes per frame?",
      ar: "لماذا تفضل مشغلات الصوت وطوابير الشبكة في نظام التشغيل المخزن الدائري ثابت الحجم على إزاحة المصفوفة الديناميكية أو حجز عقد قائمة مزدوجة لكل إطار؟"
    },
    correct: {
      en: "Gives `O(1)` enqueue/dequeue with zero heap allocations and cache locality",
      ar: "يحقق إضافة وحذفا بزمن `O(1)` دون حجز ذاكرة ومع تجاور ممتاز في المخبأ"
    },
    distractors: [
      {
        en: "Circular buffers automatically expand capacity infinitely in RAM whenever producers outrun consumers",
        ar: "تتوسع المخازن الدائرية تلقائيا في الذاكرة بلا حدود كلما سبق المنتِج المستهلِك"
      },
      {
        en: "Doubly linked lists cannot store floating-point audio samples without extra pointer indirection",
        ar: "لا تستطيع القوائم المزدوجة تخزين عينات الصوت العشرية دون طبقة مؤشرات إضافية"
      },
      {
        en: "Fixed-size arrays prevent data races across concurrent threads without memory barriers or locks",
        ar: "تمنع المصفوفات ثابتة الحجم سباقات البيانات بين الخيوط دون الحاجة لأقفال أو حواجز ذاكرة"
      }
    ],
    explanation: {
      en: "A circular ring buffer pre-allocates contiguous memory once (zero GC/malloc jitter in real-time code), avoids `O(N)` shifts, and maximizes CPU cache line hits.",
      ar: "يحجز المخزن الدائري الذاكرة المتجاورة مرة واحدة فلا يسبب تأخير الحجز الديناميكي ولا إزاحة `O(N)`، مع استفادة قصوى من الذاكرة المخبئية."
    }
  },

  // 32. sess-ll-patterns (need 1)
  {
    id: "V2-D10A-056",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-patterns",
    domain: "Data Structures",
    topic: "Linked List Two-Pointers",
    subtopic: "Y-Shaped List Intersection",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Two singly linked lists `A` (length `m`) and `B` (length `n`) may merge into a shared Y-shaped tail. In the `O(1)`-space two-pointer trick, `pA` jumps to `headB` at `null` and `pB` jumps to `headA`. Why must they meet at the intersection (or both at `null`)?",
      ar: "قد تلتقي قائمتان أحاديتان `A` (طولها `m`) و`B` (طولها `n`) في ذيل مشترك على شكل حرف Y. في حيلة المؤشرين بمساحة `O(1)`، ينتقل `pA` إلى `headB` عند `null` و`pB` إلى `headA`. لماذا يلتقيان حتما عند نقطة التقاطع (أو معا عند `null`)؟"
    },
    correct: {
      en: "Both pointers traverse equal total distance `m + n` to the merge node",
      ar: "يقطع كلا المؤشرين المسافة الكلية نفسها `m + n` وصولا لنقطة الالتقاء"
    },
    distractors: [
      {
        en: "Switching heads doubles the speed of the slower pointer on the second traversal pass",
        ar: "يضاعف تبديل الرؤوس سرعة المؤشر الأبطأ في المسحة الثانية تلقائيا"
      },
      {
        en: "The shorter list's pointer pauses at `null` until the longer list pointer catches up",
        ar: "يتوقف مؤشر القائمة الأقصر عند `null` حتى يلحق به مؤشر القائمة الأطول"
      },
      {
        en: "Comparing node integer values rather than memory addresses aligns the two prefixes automatically",
        ar: "مقارنة قيم العقد الرقمية بدل عناوين الذاكرة تحاذي البادئتين تلقائيا"
      }
    ],
    explanation: {
      en: "If `A = a + c` and `B = b + c` (shared tail length `c`), after switching lists `pA` walks `a + c + b` and `pB` walks `b + c + a` before hitting the merge node simultaneously.",
      ar: "بعد التبديل يقطع المؤشر الأول `a + c + b` والثاني `b + c + a`، فتلتغى فروق الطول ويصلان في اللحظة ذاتها إلى عقدة التقاطع."
    }
  },

  // 33. sess-sq-stack-lifo (need 2)
  {
    id: "V2-D10A-057",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-stack-lifo",
    domain: "Data Structures",
    topic: "Stacks",
    subtopic: "O(1) MinStack Design",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How does a `MinStack` support `push(x)`, `pop()`, `top()`, AND `getMin()` all in strict `O(1)` worst-case time even after `pop()` removes the current minimum?",
      ar: "كيف تدعم بنية `MinStack` العمليات `push(x)` و`pop()` و`top()` و`getMin()` جميعها في زمن أسوأ حالة `O(1)` حتى بعد إزالة أصغر قيمة عبر `pop()`؟"
    },
    correct: {
      en: "Store `(val, minSoFar)` per pushed frame or maintain a synced min stack",
      ar: "خزن `(val, minSoFar)` في كل إطار أو احتفظ بمكدس متزامن للقيم الصغرى"
    },
    distractors: [
      {
        en: "Keep only one global `minVal` scalar and scan remaining stack items on every `pop()` of `minVal`",
        ar: "احفظ متغيرا واحدا `minVal` وامسح عناصر المكدس المتبقية عند كل حذف لقيمة `minVal`"
      },
      {
        en: "Sort the underlying stack array lazily whenever `getMin()` is invoked by the caller",
        ar: "رتب مصفوفة المكدس الداخلية كلما استدعى المستخدم دالة `getMin()`"
      },
      {
        en: "Back the stack with a Min-Heap so `top()` and `getMin()` both run in `O(1)` worst-case time",
        ar: "ابنِ المكدس فوق كومة صغرى Min-Heap بحيث تعمل كل من `top()` و`getMin()` في `O(1)`"
      }
    ],
    explanation: {
      en: "Because stack removals strictly undo pushes in LIFO order, recording `min(x, prevMin)` alongside each pushed element (or pushing onto an auxiliary `minStack`) restores the prior minimum in `O(1)`.",
      ar: "بما أن الحذف يتبع LIFO، فإن حفظ أصغر قيمة تراكمية مع كل عنصر مضاف يسترجع الحد الأدنى السابق فورا عند أي `pop()`."
    }
  },
  {
    id: "V2-D10A-058",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-stack-lifo",
    domain: "Data Structures",
    topic: "Stacks & Parsing",
    subtopic: "Infix to Postfix Precedence",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When converting the infix expression `3 + 4 * 2` to postfix (`3 4 2 * +`) with an operator stack, why must `+` stay on the stack when `*` arrives rather than popping `+` immediately?",
      ar: "عند تحويل التعبير الوسطي `3 + 4 * 2` إلى صيغة ما بعد الترتيب (`3 4 2 * +`) باستخدام مكدس العوامل، لماذا يجب إبقاء `+` في المكدس عند وصول `*` بدلا من إخراج `+` فورا؟"
    },
    correct: {
      en: "`*` has higher precedence so `*` must output before `+` evaluates",
      ar: "أولوية `*` أعلى لذا يجب أن يخرج `*` للتقييم قبل `+`"
    },
    distractors: [
      {
        en: "Popping `+` early would place `3 4 +` first, which preserves standard operator precedence",
        ar: "إخراج `+` مبكرا يضع `3 4 +` أولا وهو ما يحافظ على أولوية العمليات القياسية"
      },
      {
        en: "Shunting-yard stacks only pop operators whenever an opening parenthesis `(` is encountered",
        ar: "تخرج مكدسات خوارزمية ساحة التحويل العوامل فقط عند مصادفة قوس فتح `(`"
      },
      {
        en: "Postfix notation evaluates strictly right-to-left so `+` always runs before multiplication",
        ar: "تقيم صيغة ما بعد الترتيب من اليمين لليسار فيعمل الجمع دائما قبل الضرب"
      }
    ],
    explanation: {
      en: "The stack pops operators with higher or equal precedence (for left-associative ops); since `+` has lower precedence than `*`, `*` is pushed on top so `*` pops to the output first (`4 2 *`), then `+`.",
      ar: "بما أن أولوية `*` أعلى من `+`، يوضع `*` فوقه ليخرج أولا إلى المخرجات (`4 2 *`) ويتبعه `+` لاحقا."
    }
  },

  // 34. sess-sq-queue-circular (need 2)
  {
    id: "V2-D10A-059",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-queue-circular",
    domain: "Data Structures",
    topic: "Circular Queues",
    subtopic: "Wrapped Element Count Formula",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 2,
    question: {
      en: "In a circular array queue of capacity `CAP = 8` (storing `head` and `tail` modulo `CAP`, with `head != tail` or non-full state), suppose `head = 6` and `tail = 2` after wrapping around. Which formula gives the exact current item count (`4`)?",
      ar: "في طابور دائري سعته `CAP = 8` يحسب `head` و`tail` بباقي القسمة على `CAP`، لنفترض أن `head = 6` و`tail = 2` بعد الالتفاف. أي صيغة تعطي العدد الصحيح للعناصر الحالية (`4`)؟"
    },
    correct: {
      en: "`(tail - head + CAP) % CAP`",
      ar: "`(tail - head + CAP) % CAP`"
    },
    distractors: [
      {
        en: "`abs(tail - head)` (taking absolute difference between wrapped front and back pointers)",
        ar: "`abs(tail - head)` بأخذ الفرق المطلق بين مؤشر المقدمة ومؤشر المؤخرة الملتف"
      },
      {
        en: "`(head - tail) % CAP` (subtracting the wrapped tail index directly from front pointer)",
        ar: "`(head - tail) % CAP` بطرح مؤشر الذيل الملتف مباشرة من مؤشر المقدمة"
      },
      {
        en: "`(tail + head) % CAP` (summing both queue cursor positions modulo capacity)",
        ar: "`(tail + head) % CAP` بجمع موضعي المؤشرين مع أخذ باقي القسمة على السعة"
      }
    ],
    explanation: {
      en: "When `tail < head` (`2 < 6`), `tail - head` is `-4`; adding `CAP` (`8`) before `% CAP` gives `(2 - 6 + 8) % 8 = 4`, and when `tail >= head`, `+ CAP` vanishes under `% CAP`.",
      ar: "عند التقدم الدائري وتجاوز الصفر يصبح `tail - head` سالبا، وإضافة `CAP` قبل `% CAP` تعطي المسافة الدائرية الصحيحة دائما."
    }
  },
  {
    id: "V2-D10A-060",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-queue-circular",
    domain: "Data Structures",
    topic: "Circular Queues",
    subtopic: "Power-of-Two Bitmask Indexing",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why do low-latency ring buffers (such as LMAX Disruptor) enforce capacity `CAP = 2^k` so cursor wraparound uses `idx & (CAP - 1)` instead of `idx % CAP`?",
      ar: "لماذا تفرض المخازن الدائرية منخفضة الكمون (مثل LMAX Disruptor) أن تكون السعة `CAP = 2^k` لاستخدام `idx & (CAP - 1)` بدلا من `idx % CAP`؟"
    },
    correct: {
      en: "Replaces multi-cycle integer division with a 1-cycle bitwise AND",
      ar: "يستبدل القسمة الصحيحة البطيئة بعملية `AND` بتية في دورة ساعة واحدة"
    },
    distractors: [
      {
        en: "Bitwise AND prevents integer overflow permanently even when an unsigned 64-bit counter wraps",
        ar: "تمنع عملية `AND` البتية طفح الأعداد الصحيحة نهائيا حتى عند التفاف عداد 64 بت غير موقع"
      },
      {
        en: "Odd-sized arrays cannot sit on contiguous virtual memory pages in modern operating systems",
        ar: "لا تستطيع المصفوفات ذات الأحجام الفردية الجلوس على صفحات ذاكرة متجاورة في أنظمة التشغيل"
      },
      {
        en: "Bitwise masking automatically synchronizes multiple producer threads without atomic fences",
        ar: "يقوم القناع البتي بمزامنة عدة خيوط منتجة تلقائيا دون حواجز ذاكرة ذرية"
      }
    ],
    explanation: {
      en: "When `CAP` is a power of two, `CAP - 1` is an all-ones mask of `k` bits, making `idx & (CAP - 1)` equivalent to `idx % CAP` (for non-negative `idx`) using a single-cycle CPU bitwise instruction instead of hardware division.",
      ar: "عندما تكون السعة قوة للعدد 2 فإن `idx & (CAP - 1)` تكافئ باقي القسمة باستخدام تعليمة بتية سريعة جدا بدل تعليمة القسمة المكلفة."
    }
  }
];

export const SESSION_DEPTH10_PART1_BUNDLE = buildScopedQuestions(SPECS);
