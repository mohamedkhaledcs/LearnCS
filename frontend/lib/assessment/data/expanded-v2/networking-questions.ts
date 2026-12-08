import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const NET_SPECS: ScopedQuestionSpec[] = [
  // unit-internet-web-basics: sess-iwb-client-server-packets (8)
  {
    id: "V2-NET-001",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "Packet Switching",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does the Internet split a 5 MB image into thousands of ~1500-byte IP Packets instead of reserving one unbroken wire between sender and server?",
      ar: "لماذا يقسم الإنترنت صورة بحجم 5 MB إلى آلاف حزم IP صغيرة (~1500 بايت) بدلا من حجز سلك مخصص متصل بين المرسل والخادم؟"
    },
    correct: {
      en: "Links dynamically share capacity across millions and routers automatically bypass severed fibers",
      ar: "مشاركة السعة ديناميكيا بين ملايين المستخدمين وإعادة التوجيه آليا حول الكوابل المقطوعة"
    },
    distractors: [
      {
        en: "Web browsers cannot read binary files exceeding 2 kilobytes inside JavaScript engines cleanly",
        ar: "لا تستطيع المتصفحات قراءة الملفات الثنائية التي تتجاوز 2 كيلوبايت داخل محركاتها"
      },
      {
        en: "Splitting files forces routers to print human-readable ASCII JSON keys on motherboard buses",
        ar: "تقسيم الملفات يجبر الموجهات على طباعة مفاتيح JSON مقروءة عبر نواقل اللوحة الأم"
      },
      {
        en: "Dedicated unbroken phone circuits eliminate all propagation delay across Atlantic cables",
        ar: "حجز الدوائر الهاتفية الدائمة يلغي تأخير انتشار الإشارة عبر كوابل المحيطات كليا"
      }
    ],
    explanation: {
      en: "Packet switching multiplexes bursty traffic onto shared links efficiently and avoids tying up physical links during silent pauses.",
      ar: "تبديل الحزم يستثمر عرض النطاق بكفاءة عالية عبر المشاركة الإحصائية ويوفر مرونة تلقائية لتجاوز الأعطال."
    }
  },
  {
    id: "V2-NET-002",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "Client Server Model",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a standard Client-Server web architecture, what distinguishes the Client's role from the Server's role?",
      ar: "في معمارية العميل والخادم (Client-Server)، ما الذي يميز دور العميل عن دور الخادم؟"
    },
    correct: {
      en: "Clients initiate requests via ephemeral ports; always-on Servers listen on fixed ports to reply",
      ar: "يبدأ العميل الطلب بمنفذ مؤقت، بينما ينصت الخادم الدائم على عنوان ومنفذ ثابتين للرد عليه"
    },
    distractors: [
      {
        en: "Servers initiate outgoing connections into closed household Wi-Fi browsers proactively without user clicks",
        ar: "يبدأ الخادم اتصالات صادرة إلى متصفحات المنازل تلقائيا قبل نقرة المستخدم"
      },
      {
        en: "Clients directly manage PostgreSQL relational storage files while Servers render CSS stylesheets locally",
        ar: "يدير العميل ملفات PostgreSQL مباشرة بينما يعالج الخادم تنسيقات CSS على شاشة الهاتف"
      },
      {
        en: "Servers shut down hardware sockets right after sending one single IP packet frame",
        ar: "يغلق الخادم مقابس العتاد فورا بعد إرسال إطار حزمة IP واحدة فقط"
      }
    ],
    explanation: {
      en: "Servers wait passively at well-known IP:port endpoints (e.g., 443); clients initiate sessions dynamically when users navigate.",
      ar: "يبقى الخادم مستعدا على عنوان ثابت ومنفذ معلوم، بينما يبادر العميل بالاتصال والطلب."
    }
  },
  {
    id: "V2-NET-003",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "IP Address vs MAC vs Port",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which analogy cleanly captures the combined purpose of an IP Address and a Port Number when delivering a web message?",
      ar: "أي تشبيه يوضح بدقة الغرض المشترك لعنوان IP ورقم المنفذ (Port) عند توصيل رسالة شبكة؟"
    },
    correct: {
      en: "IP locates the host machine globally; Port identifies the specific target service/socket inside",
      ar: "IP يحدد الجهاز على الشبكة؛ بينما يحدد المنفذ الخدمة أو التطبيق المعني داخل ذلك الجهاز"
    },
    distractors: [
      {
        en: "Port selects which Wi-Fi antenna frequency band transmits bits while IP picks CPU core cache",
        ar: "يختار المنفذ تردد هوائي Wi-Fi بينما يحدد IP رقم كاش نواة المعالج"
      },
      {
        en: "IP encrypts browser cookies locally while Port routes physical transatlantic fiber strands",
        ar: "يشفر IP ملفات تعريف الارتباط محليا بينما يوجه المنفذ كوابل الألياف العابرة للقارات"
      },
      {
        en: "Both numbers store identical ASCII text names for HTML links stored inside RAM",
        ar: "يخزن الرقمان نفس الأسماء النصية لروابط HTML المحفوظة في الذاكرة"
      }
    ],
    explanation: {
      en: "IP delivers packets across networks to the destination OS host; Port demultiplexes them cleanly to nginx(:443) or sshd(:22).",
      ar: "يوصل عنوان IP الحزمة إلى الجهاز المطلوب، ويفصل رقم المنفذ حركة كل تطبيق يعمل داخل ذلك الجهاز."
    }
  },
  {
    id: "V2-NET-004",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "Packet Header Components",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What metadata MUST live inside every IP packet header so intermediate routers can forward it independently?",
      ar: "ما البيانات الوصفية التي لا بد من وجودها في ترويسة كل حزمة IP كي تتمكن الموجهات الوسيطة من تمريرها باستقلالية؟"
    },
    correct: {
      en: "Source/Dest IPs, TTL hop limit, Next-Protocol ID, length & checksum",
      ar: "عناوين IP للمصدر والوجهة، مهلة القفزات TTL، نوع البروتوكول التالي، والطول والتحقق"
    },
    distractors: [
      {
        en: "The OS logged-in user account password hash alongside current browser DOM viewport dimensions",
        ar: "تجزئة كلمة مرور حساب نظام التشغيل للمستخدم مع الأبعاد الحالية لشجرة عرض المتصفح"
      },
      {
        en: "Exact GPS satellite coordinates of every undersea ISP router along the path",
        ar: "إحداثيات GPS الدقيقة لكل موجه إنترنت تحت البحر على طول المسار"
      },
      {
        en: "The complete C++ source code of the backend database query planner",
        ar: "الشيفرة المصدرية الكاملة لمخطط استعلامات قاعدة البيانات في الخادم"
      }
    ],
    explanation: {
      en: "Because packets travel hop-by-hop over different paths, each datagram carries self-contained addressing (Src/Dst IP) and loop prevention (TTL).",
      ar: "تحمل كل حزمة مستقلة عنوينها وتفاصيلها لأنها قد تسلك مسارات مختلفة، ويمنع TTL دورانها للأبد في الشبكة."
    }
  },
  {
    id: "V2-NET-005",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "Bandwidth vs Latency",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A gaming connection shows 1 Gbps throughput (bandwidth) yet sluggish 240 ms Round-Trip Time (latency). What does each metric measure?",
      ar: "اتصال إنترنت سرعته 1 Gbps (عرض النطاق) لكن زمن الاستجابة (RTT Latency) فيه بطيء يبلغ 240 ms. ماذا يقيس كل مقياس؟"
    },
    correct: {
      en: "Bandwidth measures bits/sec pipe capacity; Latency/RTT measures round-trip lag",
      ar: "عرض النطاق سعة البيانات بالثانية؛ والكمون RTT زمن رحلة الذهاب والإياب للحزمة"
    },
    distractors: [
      {
        en: "Bandwidth counts pixel frame updates per monitor while Latency tallies hardware router core counts",
        ar: "يقيس عرض النطاق عدد البكسلات المرسومة على الشاشة بينما يعد الكمون أنوية معالج التوجيه"
      },
      {
        en: "Increasing Gbps download capacity shrinks speed-of-light distance across oceanic cables to zero",
        ar: "زيادة سعة التحميل بالغيغابت تقلص زمن انتقال الضوء عبر المحيطات إلى الصفر"
      },
      {
        en: "Latency counts dropped TCP bytes whereas Bandwidth counts encrypted TLS certificate chains",
        ar: "الكمون يعد بايتات TCP المفقودة بينما يحسب عرض النطاق سلاسل شهادات TLS"
      }
    ],
    explanation: {
      en: "You can carry huge data on a cargo plane (high bandwidth, high latency); light propagation delay across oceans creates irreducible RTT floor.",
      ar: "اتساع الطريق السريع لا يجعل المسافة أقصر: النطاق حجم التدفق، والكمون هو زمن وصول الحزمة الأولى وعودتها."
    }
  },
  {
    id: "V2-NET-006",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "ISP Peering & Traceroute",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does diagnostic tool `traceroute` discover every router hop between your laptop and `example.com`?",
      ar: "كيف تكتشف أداة التشخيص `traceroute` كل قفزة موجه (Router Hop) بين جهازك وبين الخادم الهدف `example.com`؟"
    },
    correct: {
      en: "Send probes with rising TTL (`1, 2, 3...`) collecting router `Time-Exceeded` hops",
      ar: "إرسال حزم بقيم TTL متزايدة (`1, 2, 3...`) فيرد كل موجه على الطريق بـ `Time-Exceeded`"
    },
    distractors: [
      {
        en: "Download encrypted hardware BGP routing telemetry directly out of remote ICANN root DNS servers",
        ar: "تنزيل سجلات توجيه BGP العالمية من العتاد مباشرة عبر الاستعلام عن خوادم الجذر في ICANN"
      },
      {
        en: "By flooding port 80 with HTTP TRACE methods disabling intermediate firewall NAT devices",
        ar: "بإغراق المنفذ 80 بطلبات HTTP TRACE لتعطيل جدران الحماية في الوسط"
      },
      {
        en: "By requesting every ISP cable address statically stored inside local OS browser history",
        ar: "بطلب عناوين كل كوابل المزودين المحفوظة ثابتا في سجل المتصفح المحلي"
      }
    ],
    explanation: {
      en: "When TTL hits 0 at hop K, router K drops the probe and notifies sender via ICMP `TTL Exceeded`, exposing hop K's IP and RTT.",
      ar: "تُرسل حزم بـ TTL=1 ليكشف الموجه الأول، ثم TTL=2 للثاني، وهكذا حتى الوصول للوجهة."
    }
  },
  {
    id: "V2-NET-007",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "Localhost Loopback",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What happens inside the OS network stack when your browser fetches `http://127.0.0.1:3000` (`localhost`)?",
      ar: "ماذا يحدث داخل مكدس الشبكة في نظام التشغيل عند طلب `http://127.0.0.1:3000` (`localhost`)؟"
    },
    correct: {
      en: "Packets loop straight back in the kernel's loopback driver without leaving NIC hardware",
      ar: "ترتد الحزم فورا داخل تعريف Loopback بالنواة دون مغادرة الجهاز إلى الكابل أو Wi-Fi"
    },
    distractors: [
      {
        en: "Packets travel to your home ISP router first so public DNS confirms ownership before returning",
        ar: "تسافر الحزم لموجه مزود الخدمة أولا ليتحقق DNS العام من الملكية قبل العودة"
      },
      {
        en: "127.0.0.1 skips port multiplexing completely and passes files through OS `/tmp` directories",
        ar: "يتجاوز العنوان 127.0.0.1 المنافذ كليا ويمرر الملفات عبر مجلد `/tmp` المحلي"
      },
      {
        en: "Loopback bypasses kernel socket permissions allowing any web page to kill OS background processes",
        ar: "تتجاوز الحلقة الخلفية أذونات النواة مما يسمح لصفحات الويب بإنهاء عمليات النظام"
      }
    ],
    explanation: {
      en: "The virtual `lo` interface exercises full socket/TCP/HTTP logic completely inside your own machine's OS kernel.",
      ar: "الواجهة الافتراضية loopback تختبر كل مكدس الشبكة والمقابس محليا حتى عند انقطاع الإنترنت تماما."
    }
  },
  {
    id: "V2-NET-008",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-client-server-packets",
    domain: "Networking",
    topic: "Internet & Web Basics",
    subtopic: "Stateless vs Stateful Protocol",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "HTTP itself is designed as a 'Stateless' application protocol. How do web apps still remember who is logged in across page loads?",
      ar: "صُمم بروتوكول HTTP نفسه ليكون عديم الحالة (Stateless). كيف تتذكر تطبيقات الويب هوية المستخدم المسجل عبر الصفحات المتتالية؟"
    },
    correct: {
      en: "Explicitly attach session tokens, HTTP-only Cookies, or Bearer JWTs per request",
      ar: "إعادة إرسال رموز الجلسة أو ملفات الارتباط أو ترويسات JWT Bearer صراحة مع كل طلب"
    },
    distractors: [
      {
        en: "Internet ISP switches maintain permanent login profiles pinned to user web browser window tabs forever",
        ar: "تحتفظ مبدلات الإنترنت بملفات تسجيل دخول دائمة مرتبطة بتبويبات متصفح المستخدم للأبد"
      },
      {
        en: "IP packet TTL counters embed encrypted username claims incremented upon every HTML refresh",
        ar: "تحمل عدادات TTL في حزم IP بيانات المستخدم المشفرة وتزيدها مع كل تحديث صفحة"
      },
      {
        en: "TCP guarantees browser DOM JavaScript variables remain pinned statically inside server CPU caches",
        ar: "يضمن TCP بقاء متغيرات المتصفح ثابتة داخل كاش معالج الخادم بين الطلبات"
      }
    ],
    explanation: {
      en: "Every HTTP request carries full auth context (e.g., `Cookie` or `Authorization` header) because HTTP servers don't infer previous requests natively.",
      ar: "عدم احتفاظ HTTP بالحالة يسهل توسيع الخوادم (Horizontal Scaling)، فتُحمل بيانات المصادقة في ترويسات الطلبات نفسها."
    }
  },

  // sess-iwb-dns-http-browser (7)
  {
    id: "V2-NET-009",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "Browser URL Lifecycle",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the correct high-level sequence when typing `https://learncs.dev/roadmap` into a cold browser cache?",
      ar: "ما التسلسل الصحيح عالي المستوى عند كتابة `https://learncs.dev/roadmap` في متصفح بذاكرة مؤقتة فارغة؟"
    },
    correct: {
      en: "DNS resolves IP -> TCP + TLS handshakes secure socket -> HTTP GET fetches HTML/CSS/JS to render",
      ar: "استعلام DNS للـ IP -> مصافحة TCP ثم TLS -> إرسال HTTP GET -> تحميل الصفحة وعرضها"
    },
    distractors: [
      {
        en: "HTML renders instantly inside GPU VRAM; TLS encrypts CSS locally; DNS asks the server for its domain name",
        ar: "ترسم HTML فورا في كرت الشاشة؛ ثم تشفر TLS التنسيقات محليا؛ ثم يسأل DNS الخادم عن اسمه"
      },
      {
        en: "TCP establishes connection by MAC string directly before DNS maps port 443 to HTTP verbs",
        ar: "ينشئ TCP اتصالا عبر عنوان MAC مباشرة قبل أن يربط DNS المنفذ 443 بأوامر HTTP"
      },
      {
        en: "HTTP POST loads server databases first, then DNS resolves DNS headers recursively afterward",
        ar: "يحمل طلب HTTP POST قواعد البيانات أولا ثم يحل DNS الترويسات لاحقا بالتكرار"
      }
    ],
    explanation: {
      en: "First resolve host name to IP (DNS), open TCP connection + TLS encryption, then send HTTP requests and construct DOM/CSSOM/Render Tree.",
      ar: "يتدرج المسار منطقيا: ترجمة الاسم بالـ DNS، ثم فتح النقل الآمن TCP+TLS، ثم تبادل HTTP وأخيرا رسم الصفحة."
    }
  },
  {
    id: "V2-NET-010",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "HTTP Methods Idempotency",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which HTTP method pair contrasts a safe/idempotent read from a non-idempotent resource-creation action?",
      ar: "أي ثنائي من أفعال HTTP يفرق بين قراءة آمنة ومحايدة (Idempotent) وبين إجراء إنشاء غير محايد؟"
    },
    correct: {
      en: "`GET` is safe & idempotent; `POST` is neither (retries can create duplicate records)",
      ar: "`GET` آمن ومحايد التكرار؛ و `POST` ليس كذلك فقد ينشئ طلبات مكررة عند إعادة الإرسال"
    },
    distractors: [
      {
        en: "`POST` automatically caches reads inside browser DNS tables while `DELETE` appends duplicate new records",
        ar: "`POST` يحفظ القراءات في جداول DNS بالمتصفح بينما تنشئ `DELETE` صفوفا مكررة بكل استدعاء"
      },
      {
        en: "`PUT` executes read-only pings on TCP ports while `GET` deletes database rows transactionally",
        ar: "`PUT` ينفذ فحوصات للقراءة فقط بينما يحذف `GET` صفوف قاعدة البيانات"
      },
      {
        en: "`HEAD` mutates server state permanently whereas `POST` forbids request JSON message bodies",
        ar: "`HEAD` يغير حالة الخادم دائما بينما يمنع `POST` وجود جسم JSON في الطلب"
      }
    ],
    explanation: {
      en: "GET changes no server state; repeating PUT/DELETE leaves the target state identical (idempotent), whereas repeating POST often creates two resources.",
      ar: "تكرار GET/PUT/DELETE لا يضاعف التأثير الجانبي (بافتراض تصميم REST سليم)، بخلاف POST الذي ينشئ كيانا جديدا عادة."
    }
  },
  {
    id: "V2-NET-011",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "HTTP Status Categories",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "An API client receives HTTP `401 Unauthorized` vs `403 Forbidden` vs `503 Service Unavailable`. Which diagnosis is right?",
      ar: "استقبل عميل API الرموز `401 Unauthorized` و `403 Forbidden` و `503 Service Unavailable`. ما التشخيص الدقيق لكل منها؟"
    },
    correct: {
      en: "`401`: missing/bad auth; `403`: authenticated but forbidden; `503`: server overloaded or maintaining",
      ar: "`401`: نقص أو خطأ مصادقة؛ `403`: موثق لكنه ممنوع الصلاحية؛ `503`: الخادم مثقل أو بصيانة"
    },
    distractors: [
      {
        en: "`401`: browser CSS crashed; `403`: DNS expired; `503`: permanent HTTP redirect moved hostname",
        ar: "`401`: انهيار تنسيق المتصفح؛ `403`: انتهاء DNS؛ `503`: إعادة توجيه دائم للمسار"
      },
      {
        en: "`401`: valid admin success; `403`: temporary timeout; `503`: client passed bad JSON syntax",
        ar: "`401`: نجاح وصول المدير؛ `403`: مهلة مؤقتة؛ `503`: خطأ صياغة JSON من العميل"
      },
      {
        en: "All three represent server-side TLS certificate signature failures blocking browser TCP handshakes",
        ar: "تمثل الرموز الثلاثة إخفاق شهادة TLS فقط عند بدء مصافحة TCP"
      }
    ],
    explanation: {
      en: "4xx = Client issues (`400` bad input, `401` unauthenticated, `403` forbidden, `404` not found, `429` rate-limited); 5xx = Server-side failures.",
      ar: "سلسلة 4xx تشير لمشكلة من جهة العميل (هوية أو صلاحية أو مسار)، وسلسلة 5xx تعني تعذر الخادم أو تعطله."
    }
  },
  {
    id: "V2-NET-012",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "Browser DOM & Critical Render Path",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Once HTML and CSS arrive in the browser, what intermediate structures does the rendering engine combine before painting pixels?",
      ar: "بمجرد وصول ملفات HTML و CSS للمتصفح، ما البنيتان اللتان يدمجهما محرك التصيير لبناء شجرة العرض ورسم البكسلات؟"
    },
    correct: {
      en: "DOM (HTML) + CSSOM (CSS) combine into Render Tree -> Layout -> Paint -> Composite!",
      ar: "دمج DOM و CSSOM إلى Render Tree ثم Layout (التخطيط) ثم Paint ثم Composite!"
    },
    distractors: [
      {
        en: "SQL Join Trees and OS Kernel Inode Bitmaps combined straight inside user RAM pages",
        ar: "أشجار ربط SQL وخرائط عقد النواة المدمجة مباشرة في صفحات RAM"
      },
      {
        en: "BGP Routing Tables and ARP MAC Caches serialized into raster canvas streams",
        ar: "جداول توجيه BGP ومخبئيات ARP المحولة إلى تدفقات رسومية"
      },
      {
        en: "TCP Sliding Windows and Two's Complement Bitmasks decoded directly by DNS resolvers",
        ar: "نوافذ TCP المنزلقة وأقنعة المتمم الثنائي المفكوكة في محللات DNS"
      }
    ],
    explanation: {
      en: "DOM captures document structure, CSSOM captures computed rules; merging visible styled nodes creates the Render Tree for geometry layout and painting.",
      ar: "الـ DOM يمثل البنية، والـ CSSOM يمثل التنسيق، ودمجهما ينتج Render Tree التي تحسب الأبعاد (Layout) وترسم اللوحات (Paint)."
    }
  },
  {
    id: "V2-NET-013",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "HTTPS Mixed Privacy",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When visiting `https://bank.example/transfer?amt=500` over public coffee-shop Wi-Fi, what remains visible to an eavesdropper on the wireless link vs what stays encrypted?",
      ar: "عند زيارة `https://bank.example/transfer?amt=500` عبر شبكة Wi-Fi عامة، ما الذي يراه المتنصت وما الذي يبقى مشفرا؟"
    },
    correct: {
      en: "Destination IP/domain (DNS/SNI) leak, while URL path, query, & body stay encrypted",
      ar: "عنوان IP والنطاق يظهران عبر DNS/SNI؛ أما المسار والمعاملات والكوكيز والمحتوى فمشفرة بـ TLS"
    },
    distractors: [
      {
        en: "HTTPS encrypts strictly password `<input>` boxes leaving query parameters readable plaintext",
        ar: "يشفر بروتوكول HTTPS حقول كلمات المرور داخل النماذج فقط تاركا المسار والمعاملات بنص مكشوف"
      },
      {
        en: "TLS masks destination IP headers completely so Wi-Fi routers deliver encrypted bytes without IP addresses",
        ar: "يخفي TLS عناوين IP المستهدفة تماما فتصل الحزم عبر الواي فاي بلا عناوين"
      },
      {
        en: "Public Wi-Fi hotspots automatically downgrade every HTTPS tab down to unencrypted port 80 silently",
        ar: "تخفض شبكات الواي فاي العامة كل اتصالات HTTPS صمتا إلى المنفذ 80 غير المشفر"
      }
    ],
    explanation: {
      en: "Routers still need destination IP to deliver packets; everything inside the HTTP layer (path, params, cookies, body) travels encrypted inside TLS!",
      ar: "البيانات الفوقية للتوجيه (IP والمضيف) لازمة لتمرير الحزم، أما طبقة HTTP الداخلية كاملة فمحمية بالتشفير."
    }
  },
  {
    id: "V2-NET-014",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "DNS Caching & TTL",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "If a domain's DNS `A` record has TTL = 3600 seconds and you update your server IP at 12:00, why might some visitors still hit the old IP at 12:20?",
      ar: "إذا كان سجل `A` في DNS له مدة بقاء `TTL = 3600` ثانية وبدلت عنوان الخادم الساعة 12:00، لماذا يصل بعض الزوار للخادم القديم الساعة 12:20؟"
    },
    correct: {
      en: "ISP resolvers and client OS caches hold old IP up to 60 min until TTL expires",
      ar: "محللات المزود وكاش النظام تحتفظ بالربط القديم حتى 60 دقيقة ريثما ينتهي TTL"
    },
    distractors: [
      {
        en: "Root ICANN DNS registry clusters refresh global domain zones only once annually during winter maintenance",
        ar: "تحدث خوادم الجذر العالمية في ICANN إعدادات مناطق النطاقات مرة واحدة فقط كل عام ميلادي"
      },
      {
        en: "Browsers ignore DNS updates forever until users reinstall operating system kernel networking drivers",
        ar: "تتجاهل المتصفحات تحديثات DNS للأبد حتى يعيد المستخدم تثبيت تعريفات الشبكة"
      },
      {
        en: "Old IPs propagate backward via ARP broadcasts locking Ethernet switches across continents",
        ar: "تنتشر العناوين القديمة عكسيا عبر بث ARP مغلقة مبدلات الإيثرنت عبر القارات"
      }
    ],
    explanation: {
      en: "Before planned migrations, engineers lower DNS TTL (e.g., to 60s) hours ahead so caches expire rapidly at cutover time.",
      ar: "لذا يخفض المهندسون TTL إلى 60 ثانية قبل ساعات من نقل الخوادم كي تتحدث المخبئيات سريعا لحظة التحويل."
    }
  },
  {
    id: "V2-NET-015",
    unitId: "unit-internet-web-basics",
    sessionId: "sess-iwb-dns-http-browser",
    domain: "Networking",
    topic: "DNS & HTTP Lifecycle",
    subtopic: "HTTP/2 Multiplexing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How did HTTP/2 solve the HTTP/1.1 Application-layer Head-of-Line (HoL) Blocking bottleneck without changing HTTP semantics?",
      ar: "كيف عالج HTTP/2 مشكلة تعطل رأس الطابور (Head-of-Line Blocking) في طبقة التطبيق دون تغيير دلالات HTTP؟"
    },
    correct: {
      en: "Multiplexes interleaved binary streams concurrently over a SINGLE TCP connection",
      ar: "تعدد إرسال تدفقات ثنائية متزامنة متداخلة بأمان عبر اتصال TCP واحد فقط (Multiplexing)"
    },
    distractors: [
      {
        en: "Requires user browsers to allocate 64 separate physical NIC Ethernet cables per open browser tab",
        ar: "يجبر متصفحات الويب على فتح 64 منفذ بطاقة شبكة فيزيائي مستقل لكل تبويب مفتوح عند التحميل"
      },
      {
        en: "By converting every HTML web request into unencrypted single-packet DNS UDP records",
        ar: "بتحويل كل طلب ويب إلى سجل DNS UDP أحادي الحزمة غير مشفر"
      },
      {
        en: "By shutting down CSS and JS downloads until all inline images finish loading sequentially",
        ar: "بإيقاف تنزيل CSS و JS حتى يكتمل تحميل كل الصور بالتسلسل أولا"
      }
    ],
    explanation: {
      en: "HTTP/1.1 handled one request per connection at a time (forcing 6 parallel sockets per domain); HTTP/2 interleaves stream frames on 1 socket (and HTTP/3 QUIC removes TCP HoL too!).",
      ar: "في HTTP/1.1 ينتظر كل طلب انتهاء ما قبله على نفس المقبس، فجاء HTTP/2 بتدفقات متوازية في قناة واحدة، ثم جاء HTTP/3 فوق QUIC لإزالة عطل الطابور في طبقة النقل أيضا."
    }
  },

  // unit-networking-protocols: sess-net-layered-why (5) + sess-net-osi-tcpip (3)
  {
    id: "V2-NET-016",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Why Layers Exist",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What engineering advantage explains why Computer Networks divide functionality into independent Protocol Layers?",
      ar: "ما الميزة الهندسية التي تفسر تقسيم شبكات الحاسوب إلى طبقات بروتوكولات مستقلة (Protocol Layers)؟"
    },
    correct: {
      en: "Modularity & Abstraction: swapping Wi-Fi for Fiber works without touching HTTP or TLS layers",
      ar: "النمطية والتجريد: تبديل Wi-Fi بألياف ضوئية بالأسفل يعمل دون تعديل تطبيقات HTTP أو TLS"
    },
    distractors: [
      {
        en: "Adding layers eliminates encapsulation bytes completely, making every IP packet exactly 4 bytes wide",
        ar: "إضافة الطبقات تلغي بايتات التغليف تماما وتجعل كل حزمة IP بعرض 4 بايتات فقط"
      },
      {
        en: "Layering forces web servers to inspect electrical copper voltage waveforms inside Python web routes",
        ar: "تفرض الطبقات على خوادم الويب فحص موجات الجهد الكهربائي داخل مسارات Python"
      },
      {
        en: "Layering ensures every network router parses JavaScript payloads before forwarding Ethernet switches",
        ar: "تضمن الطبقات أن يحلل كل موجه شيفرات JavaScript قبل تمرير مبدلات الإيثرنت"
      }
    ],
    explanation: {
      en: "Explicit layer interfaces decouple physical signaling, routing, transport reliability, and application logic into swappable components.",
      ar: "عزل الطبقات بواجهات واضحة يتيح تطوير كل طبقة وتبديل تقنياتها دون كسر بقية المكدس."
    }
  },
  {
    id: "V2-NET-017",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Encapsulation Order",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When an application sends data down the protocol stack toward the network card, in what Encapsulation order are headers wrapped?",
      ar: "عندما يرسل تطبيق بياناته نزولا عبر مكدس الشبكة نحو البطاقة، ما ترتيب التغليف (Encapsulation) الصحيح لإضافة الترويسات؟"
    },
    correct: {
      en: "Data -> Transport (TCP/UDP) -> Network (IP) -> Link Frame (Ethernet) -> Physical Bits",
      ar: "بيانات -> مقطع نقل TCP/UDP -> حزمة IP -> إطار ربط Ethernet -> بتات فيزيائية"
    },
    distractors: [
      {
        en: "Physical Bits -> Ethernet Frame -> IP Packet -> TCP Segment -> Application payload wrapped outside",
        ar: "البتات -> إطار إيثرنت -> حزمة IP -> مقطع TCP -> بيانات التطبيق تغلف الجميع من الخارج"
      },
      {
        en: "IP Header -> Application JSON -> Ethernet Frame -> TCP Port wrapped innermost",
        ar: "ترويسة IP -> بيانات JSON -> إطار إيثرنت -> منفذ TCP يغلف من الداخل"
      },
      {
        en: "Transport and Network headers are stripped off before data leaves the OS loopback driver",
        ar: "تُنزع ترويسات النقل والشبكة كلها قبل مغادرة البيانات تعريف الشبكة"
      }
    ],
    explanation: {
      en: "Each lower layer wraps the PDU above it as payload; the receiver strips (decapsulates) them in reverse upward.",
      ar: "تضيف كل طبقة نازلة ترويستها الخاصة حول حزمة الطبقة الأعلى، ويعكس المستقبل هذا الترتيب صعودا."
    }
  },
  {
    id: "V2-NET-018",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "End-to-End Principle",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What core insight does the Internet's 'End-to-End Principle' assert regarding intermediate core routers versus host endpoints?",
      ar: "ما الجوهر الهندسي لمبدأ 'من طرف إلى طرف' (End-to-End Principle) في الإنترنت بين الموجهات الوسطى والأجهزة الطرفية؟"
    },
    correct: {
      en: "Keep routers simple & stateless (best-effort IP) while end hosts handle reliability, TLS, & app state",
      ar: "إبقاء قلب الشبكة بسيطا (أفضل جهد) وتنفيذ الموثوقية والتشفير ومنطق التطبيق عند الأطراف"
    },
    distractors: [
      {
        en: "Every ISP core router must decrypt user TLS traffic and buffer retransmission timers indefinitely",
        ar: "يجب على كل موجه مزود خدمة فك تشفير TLS والاحتفاظ بمؤقتات إعادة الإرسال دائما"
      },
      {
        en: "End user laptops must store full BGP Internet routing maps rather than letting ISP routers compute paths",
        ar: "يجب على أجهزة المستخدم حفظ خرائط توجيه BGP الكاملة بدلا من حساب المسارات لدى الموجهات"
      },
      {
        en: "Network applications must manage physical optical laser frequencies manually per ethernet hop",
        ar: "يجب على التطبيقات التحكم في تردد الليزر الضوئي يدويا عند كل قفزة شبكة"
      }
    ],
    explanation: {
      en: "Dumb fast core + smart edge allowed the Internet to scale to billions of hosts and invent new apps (streaming, WebRTC) without upgrading routers!",
      ar: "إبقاء القلب بسيطا وخاليا من حالة الجلسات سمح بتوسع الإنترنت عالميا وابتكار تطبيقات جديدة دون تعديل الموجهات الوسطية."
    }
  },
  {
    id: "V2-NET-019",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "MTU & Fragmentation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does standard Ethernet restrict maximum frame payload (MTU) to ~1500 bytes instead of permitting arbitrary 10 MB frames?",
      ar: "لماذا يحدد Ethernet القياسي أقصى حمولة للإطار (MTU) بـ ~1500 بايت بدلا من السماح بإطارات ضخمة بحجم 10 MB؟"
    },
    correct: {
      en: "Huge frames delay interactive hops, and 1 bit error wastes megabytes retransmitted",
      ar: "الإطارات العملاقة تؤخر الحزم التفاعلية وخطأ بت وحيد يجبر إعادة إرسال ميغابايتات كاملة"
    },
    distractors: [
      {
        en: "Physical copper Ethernet strands melt electrically if binary bitstreams exceed 1500 bits long",
        ar: "تذوب الأسلاك النحاسية ماديا بالحرارة إذا تجاوز سيل البتات المتصل 1500 بايت في الإرسال"
      },
      {
        en: "1500 bytes is the maximum integer representable in modern 64-bit operating system kernels",
        ar: "1500 بايت هو أكبر عدد صحيح تستطيع تمثيله نوى أنظمة التشغيل ذات 64 بت"
      },
      {
        en: "DNS servers cannot store IPv4 addresses if payloads cross one kilobyte boundaries",
        ar: "لا تستطيع خوادم DNS حفظ عناوين IPv4 إذا تجاوزت الحزم كيلوبايت واحدا"
      }
    ],
    explanation: {
      en: "Bounded MTU balances header overhead against fair latency multiplexing and low error-recovery blast radius.",
      ar: "توازن قيمة MTU بين كفاءة الترويسة وعدم احتكار الخط وسرعة التعافي عند تلف إطار."
    }
  },
  {
    id: "V2-NET-020",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-layered-why",
    domain: "Networking",
    topic: "Protocol Layering",
    subtopic: "Intermediate Devices Layers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Up to which OSI layer do an Ethernet Switch vs an IP Router inspect headers while forwarding packets?",
      ar: "حتى أي طبقة من نموذج OSI يفحص مبدل الإيثرنت (Switch) مقابل موجه IP (Router) الترويسات أثناء تمرير الحزم؟"
    },
    correct: {
      en: "Switch inspects Layer 2 (MAC frames); Router reads up to Layer 3 (IP addresses)",
      ar: "المبدل Switch يفحص الطبقة 2 (MAC)؛ والموجه Router يقرأ حتى الطبقة 3 (IP)"
    },
    distractors: [
      {
        en: "Layer-2 Switches inspect HTTP cookies worldwide while Routers operate exclusively at physical Layer-1 pins",
        ar: "يوجه المبدل ملفات HTTP في الطبقة السابعة عالميا، بينما يقتصر عمل الموجه على الطبقة الأولى المادية"
      },
      {
        en: "Both Switches and Routers operate identically inside Layer 4 TCP congestion control sliding windows",
        ar: "يعمل المبدل والموجه معا داخل الطبقة 4 الخاصة بنوافذ ازدحام TCP المنزلقة"
      },
      {
        en: "Routers inspect MAC frames blindly without reading IPs whereas Switches modify IP TTL fields daily",
        ar: "تفحص الموجهات إطارات MAC دون قراءة IP بينما تعدل المبدلات حقول TTL في حزم IP"
      }
    ],
    explanation: {
      en: "Standard L2 Switches build MAC tables within a LAN; L3 Routers examine IP prefixes across distinct networks and decrement TTL.",
      ar: "يعمل Switch محليا على الطبقة الثانية لتمرير الإطارات بـ MAC، ويعمل Router بين الشبكات على الطبقة الثالثة لتوجيه IP."
    }
  },
  {
    id: "V2-NET-021",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "Networking",
    topic: "OSI & TCP/IP",
    subtopic: "OSI 7 Layers Mapping",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which 3 upper OSI layers are merged cleanly into the single 'Application Layer' in the practical TCP/IP model?",
      ar: "أي ثلاث طبقات عليا من نموذج OSI السداسي/السباعي دُمجت في طبقة واحدة هي 'طبقة التطبيقات' في نموذج TCP/IP العملي؟"
    },
    correct: {
      en: "Session (L5), Presentation (L6), Application (L7)",
      ar: "الجلسة L5، العرض L6، والتطبيقات L7"
    },
    distractors: [
      {
        en: "Physical Cabling Layer (L1), Data Link Switching (L2), and IP Network Routing (L3)",
        ar: "الطبقة الفيزيائية والكوابل (L1) وطبقة ربط البيانات (L2) وطبقة الشبكة والتوجيه (L3)"
      },
      {
        en: "Transport (L4), Network (L3), and Presentation (L6)",
        ar: "النقل (L4) والشبكة (L3) والعرض (L6)"
      },
      {
        en: "Data Link (L2), Session (L5), and Transport (L4)",
        ar: "ربط البيانات (L2) والجلسة (L5) والنقل (L4)"
      }
    ],
    explanation: {
      en: "In real software stacks, encoding/encryption (Presentation) and session tokens are implemented right inside apps/libraries (HTTP, TLS, gRPC) alongside Application.",
      ar: "تتولى البرامج الحديثة وبروتوكولات مثل TLS/JSON/HTTP مهام العرض والتشفير والجلسة مباشرة ضمن طبقة التطبيقات."
    }
  },
  {
    id: "V2-NET-022",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "Networking",
    topic: "OSI & TCP/IP",
    subtopic: "Protocol Layer Identification",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Match these four real protocols correctly to their respective TCP/IP layers: Ethernet, IPv4, TCP, HTTP.",
      ar: "طابق هذه البروتوكولات الأربعة بدقة مع طبقاتها في نموذج TCP/IP: Ethernet و IPv4 و TCP و HTTP."
    },
    correct: {
      en: "Ethernet = Link, IPv4 = Network, TCP = Transport, HTTP = Application",
      ar: "Ethernet للربط L2، IPv4 للشبكة L3، TCP للنقل L4، HTTP للتطبيقات L7"
    },
    distractors: [
      {
        en: "Ethernet = Transport Layer, IPv4 = Application Layer, TCP = Link Framing, HTTP = Physical Internet Link",
        ar: "Ethernet = طبقة النقل، IPv4 = التطبيقات، TCP = تأطير الربط، HTTP = الشبكة الفيزيائية الأساسية"
      },
      {
        en: "Ethernet = Application, IPv4 = Transport, TCP = Network, HTTP = Link",
        ar: "Ethernet = التطبيقات، IPv4 = النقل، TCP = الشبكة، HTTP = الربط"
      },
      {
        en: "All four run concurrently inside Physical optical transceivers without separation",
        ar: "تعمل البروتوكولات الأربعة معا داخل المرسلات الضوئية الفيزيائية بلا فصل"
      }
    ],
    explanation: {
      en: "Data travels from HTTP (L7) -> TCP (L4) -> IPv4 (L3) -> Ethernet (L2) onto the physical wire.",
      ar: "هذا هو التدرج القياسي لنموذج TCP/IP الذي يغطي كل انتقال من المتصفح إلى السلك والعكس."
    }
  },
  {
    id: "V2-NET-023",
    unitId: "unit-networking-protocols",
    sessionId: "sess-net-osi-tcpip",
    domain: "Networking",
    topic: "OSI & TCP/IP",
    subtopic: "PDU Naming",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In OSI networking literature, what are the standard Protocol Data Unit (PDU) names at Layers 2, 3, and 4 respectively?",
      ar: "في أدبيات الشبكات القياسية، ما الأسماء الصحيحة لوحدة بيانات البروتوكول (PDU) في الطبقات 2 و 3 و 4 على التوالي؟"
    },
    correct: {
      en: "L2: Frame, L3: Packet, L4: Segment / UDP Datagram",
      ar: "ط2: إطار Frame، ط3: حزمة Packet، ط4: مقطع Segment"
    },
    distractors: [
      {
        en: "Layer 2: Segment, Layer 3: Bytecode, Layer 4: Inode",
        ar: "الطبقة 2: مقطع، الطبقة 3: شيفرة بايت، الطبقة 4: عقدة ملف"
      },
      {
        en: "Layer 2: Packet, Layer 3: Frame, Layer 4: Signal Symbol",
        ar: "الطبقة 2: حزمة، الطبقة 3: إطار، الطبقة 4: رمز إشارة"
      },
      {
        en: "Layer 2: Cookie, Layer 3: Stream, Layer 4: Frame",
        ar: "الطبقة 2: ملف ارتباط، الطبقة 3: تدفق، الطبقة 4: إطار"
      }
    ],
    explanation: {
      en: "Knowing exact PDU terminology (Bits -> Frames -> Packets -> Segments -> Data) clarifies packet captures in tools like Wireshark.",
      ar: "استخدام المسمى الدقيق لكل طبقة يمنع اللبس عند تشخيص الحزم بأدوات مثل Wireshark."
    }
  },

  // unit-net-datalink-switching: 13 Qs across 3 sessions
  {
    id: "V2-NET-024",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "MAC Address Anatomy",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How long is an IEEE 802 MAC Address, and where is it used compared to an IP address?",
      ar: "ما طول عنوان MAC وفق معيار IEEE 802، وأين يُستخدم مقارنة بعنوان IP؟"
    },
    correct: {
      en: "48 bits (6 bytes, e.g. `00:1A:2B:3C:4D:5E`) used for local Layer-2 hop delivery",
      ar: "48 بتا (6 بايتات، كـ `00:1A:2B:3C:4D:5E`) للتوصيل عبر القفزات بالطبقة الثانية محليا"
    },
    distractors: [
      {
        en: "32 bits globally hierarchical, routed end-to-end unchanged across every internet continent",
        ar: "32 بتا هرمية عالمية تُوجه دون تغيير من الطرف إلى الطرف عبر جميع القارات"
      },
      {
        en: "128 bits permanently generated dynamically by web browsers when submitting HTTPS login tokens",
        ar: "128 بتا تُولد ديناميكيا بواسطة المتصفحات عند إرسال رموز تسجيل الدخول"
      },
      {
        en: "16 bits designating which OS application window displays a received JSON HTTP payload",
        ar: "16 بتا تحدد نافذة التطبيق داخل نظام التشغيل التي تعرض حزمة JSON"
      }
    ],
    explanation: {
      en: "MAC addresses stay flat (hardware burned-in + spoofable locally) and change every router hop, whereas Src/Dst IPs point end-to-end!",
      ar: "عنوان MAC مسطح لبطاقة الشبكة المحلية ويتغير عند كل موجه، بينما يظل IP المرسل والهدف النهائي ثابتين على طول المسار (عدا NAT)."
    }
  },
  {
    id: "V2-NET-025",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "CRC Error Detection",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does Ethernet's Frame Check Sequence (FCS) rely on CRC-32 (Cyclic Redundancy Check) rather than a simple sum of bytes?",
      ar: "لماذا يعتمد فحص أخطاء إطار Ethernet (FCS) على CRC-32 بدلا من مجرد جمع حسابي بسيط للبايتات؟"
    },
    correct: {
      en: "CRC runs modulo-2 polynomial math in hardware catching single-bit and contiguous burst line noise",
      ar: "يستخدم CRC قسمة كثيرات الحدود عتاديا لكشف أخطاء البت المنفرد والدفعات المتصلة بدقة"
    },
    distractors: [
      {
        en: "CRC encrypts all frame payloads against external Wi-Fi eavesdroppers automatically at Layer 2",
        ar: "يشفر CRC كامل حمولة الإطار تلقائيا ضد تنصت الشبكات اللاسلكية في الطبقة الثانية"
      },
      {
        en: "CRC automatically repairs missing network router hops without requiring upper TCP retries",
        ar: "يعيد CRC إصلاح قفزات الموجه المفقودة تلقائيا دون الحاجة لإعادة إرسال TCP"
      },
      {
        en: "A simple arithmetic sum detects 100% of compensating +1/-1 double bit errors seamlessly",
        ar: "يكتشف الجمع الحسابي البسيط 100% من أخطاء التبديل المتعاكسة +1/-1 بسهولة"
      }
    ],
    explanation: {
      en: "A simple sum misses paired opposite bit corruptions (`+1` and `-1`), whereas CRC polynomial arithmetic catches burst noise trivially in shift-register hardware.",
      ar: "الجمع البسيط تفوته أخطاء تلغي بعضها بعضا، أما CRC-32 فبارع في كشف حزم الأخطاء المتصلة (Burst Errors) على الأسلاك."
    }
  },
  {
    id: "V2-NET-026",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "Framing Byte Stuffing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Data Link framing protocols using special `FLAG` delimiters (`0x7E`), what prevents random user payload bytes matching `0x7E` from prematurely ending a frame?",
      ar: "في بروتوكولات تأطير البيانات التي تستخدم بايت فاصل خاص `FLAG` (`0x7E`)، ما الذي يمنع ظهور قيمة `0x7E` داخل البيانات من إنهاء الإطار خطأ؟"
    },
    correct: {
      en: "Byte/Bit Stuffing: sender escapes any payload `FLAG`/`ESC` byte before sending and receiver strips it",
      ar: "حشو البايت/البت: حقن بايت هروب (`ESC`) قبل أي `FLAG` داخل البيانات وإزالته عند المستقبل"
    },
    distractors: [
      {
        en: "Link drivers forbid sending binary PNG/ZIP streams containing byte `0x7E` anywhere in files",
        ar: "تمنع تعريفات الشبكة إرسال أي ملفات مضغوطة أو صور تحتوي على البايت `0x7E`"
      },
      {
        en: "Switches rewrite `0x7E` bytes permanently into spaces so receivers parse ASCII safely",
        ar: "تستبدل المبدلات بايتات `0x7E` دائما بمسافات فارغة ليقرأها المستقبل كنص عادي"
      },
      {
        en: "Hardware PHY clocks pause transmission for 1 full second to separate every network byte",
        ar: "توقف ساعات الطبقة الفيزيائية الإرسال لثانية كاملة بين كل بايت وآخر لفصل الإطارات"
      }
    ],
    explanation: {
      en: "Byte stuffing ensures complete data transparency while cleanly delimiting frame boundaries on serial/link links.",
      ar: "يوفر الحشو شفافية تامة لنقل أي بيانات ثنائية دون التباس مع محارف بداية ونهاية الإطار."
    }
  },
  {
    id: "V2-NET-027",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "Ethernet Preamble & SFD",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What job do the Ethernet 7-byte Preamble (`10101010...`) and 1-byte Start Frame Delimiter (`10101011`) perform ahead of the Destination MAC?",
      ar: "ما الوظيفة التي يؤديها تمهيد الإيثرنت ذو الـ 7 بايتات (`10101010...`) ومحدد بداية الإطار (`10101011`) قبل عنوان MAC الوجهة؟"
    },
    correct: {
      en: "Syncs receiver clock to incoming transitions and marks start of Dst MAC bit 0",
      ar: "مزامنة ساعة المستقبل مع الإشارة وإعلان البدء الدقيق لأول بت بعنوان الوجهة"
    },
    distractors: [
      {
        en: "Broadcasts Layer-3 DNS routing topology hints across distant external Internet autonomous systems",
        ar: "بث تلميحات توجيه نظام أسماء النطاقات نحو الأنظمة المستقلة البعيدة في الطبقة الثالثة"
      },
      {
        en: "Encrypting TLS handshake keys prior to TCP three-way SYN/ACK segments",
        ar: "تشفير مفاتيح مصافحة TLS قبل مقاطع مصافحة TCP الثلاثية"
      },
      {
        en: "Declaring total HTTP content length headers for browser CSS render engines",
        ar: "التصريح بطول محتوى HTTP الكلي لمحركات تصيير المتصفح"
      }
    ],
    explanation: {
      en: "Alternating `10101010` edges synchronize clock drift; the trailing `11` signals 'frame begins on the very next bit!'",
      ar: "النمط المتناوب يضبط نبضة الساعة عند المستقبل، وإشارة `11` الأخيرة تحسم لحظة بدء الترويسة الفعلية."
    }
  },
  {
    id: "V2-NET-028",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "Corrupted Frame Handling",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When an Ethernet Switch or NIC receives a frame whose recalculated CRC-32 does NOT match its trailing FCS field, what action does it take?",
      ar: "عندما يستقبل مبدل Switch أو بطاقة شبكة إطارا لا يطابق فحص CRC-32 فيه قيمة FCS الذيلية، ما الإجراء الذي يتخذه؟"
    },
    correct: {
      en: "Silently discards corrupted frame, leaving retries to upper protocols like TCP",
      ar: "يسقط الإطار التالف بصمت تاركا إعادة الإرسال إن لزم للبروتوكولات الأعلى كـ TCP"
    },
    distractors: [
      {
        en: "Broadcasts an urgent ARP query requesting neighboring LAN routers to recompute missing frame bits",
        ar: "يبث استعلام ARP طارئا يطلب فيه من الموجهات المجاورة فك التشفير وإصلاح البتات المفقودة"
      },
      {
        en: "It repairs arbitrary multi-kilobyte burst corruption cleanly by inverting all zero bits",
        ar: "يصلح تلف مئات البايتات تلقائيا عبر عكس كل البتات الصفرية"
      },
      {
        en: "It crashes the kernel socket API forcing a system-wide network driver reboot",
        ar: "يُسقط واجهة المقابس في النواة مجبرا إعادة تشغيل تعريف الشبكة كله"
      }
    ],
    explanation: {
      en: "Ethernet detects and discards bad frames quickly rather than forwarding garbage or wasting CPU on hop-by-hop link acknowledgments.",
      ar: "طبقة Ethernet تكتشف الخطأ وتسقطه دون إعادة إرسال في الطبقة الثانية، فتتولى TCP الاستدراك فقط للتطبيقات التي تتطلب الموثوقية."
    }
  },

  // sess-net-ethernet-switching (5)
  {
    id: "V2-NET-029",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Switch vs Hub",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a modern Layer-2 Ethernet Switch avoid the heavy collision bottlenecks of an old Layer-1 Hub?",
      ar: "كيف يتجنب مبدل الإيثرنت الحديث (Layer-2 Switch) اختناقات التصادم الموجودة في الموزع القديم (Layer-1 Hub)؟"
    },
    correct: {
      en: "Each switch port isolates its collision domain, learning MACs to forward only out target ports",
      ar: "كل منفذ بالمبدل نطاق تصادم مستقل، ويتعلم MAC لتوجيه الإطار للمنفذ المستهدف وحده"
    },
    distractors: [
      {
        en: "Switches disable MAC addressing completely and broadcast every packet over external IP tunnels",
        ar: "يعطل المبدل عناوين MAC تماما ويبث كل حزمة عبر أنفاق IP خارجية"
      },
      {
        en: "Hubs inspect TLS headers to encrypt local traffic whereas Switches forward raw bits unselectively",
        ar: "تفحص الموزعات ترويسات TLS لتشفير الحركة المحلية بينما تمرر المبدلات البتات عشوائيا للكل"
      },
      {
        en: "Switches forbid full-duplex communication so only one cable wire works across the whole building",
        ar: "تمنع المبدلات الاتصال ثنائي الاتجاه الكامل كي يعمل سلك واحد فقط عبر المبنى"
      }
    ],
    explanation: {
      en: "Hubs repeat every electrical signal out every port (one giant collision domain, half duplex). Switches isolate ports into full-duplex collision-free micro-links.",
      ar: "الموزع Hub يكرر الإشارة للجميع فتتصادم، بينما يبني Switch جدول MAC ويرسل فقط لمنفذ المستلم بأمان full-duplex."
    }
  },
  {
    id: "V2-NET-030",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Self-Learning MAC Table",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A brand-new Switch starts with an empty MAC table. Port 1 receives a frame from `MAC_A` destined for `MAC_B`. What two actions does the Switch take?",
      ar: "مبدل Switch جديد جدوله فارغ. استقبل المنفذ 1 إطارا من `MAC_A` موجها إلى `MAC_B`. ما الإجراءان اللذان يتخذهما المبدل؟"
    },
    correct: {
      en: "Learns `<MAC_A -> Port 1>`, then floods frame out all other ports (except 1) since `MAC_B` is unknown",
      ar: "يسجل `<MAC_A -> Port 1>` ثم يغرق الإطار لبقية المنافذ عدا 1 لأن `MAC_B` مجهول"
    },
    distractors: [
      {
        en: "Discards the frame silently until an administrator manually programs `MAC_B` via SSH configuration",
        ar: "يسقط الإطار بصمت حتى يبرمج المدير عنوان `MAC_B` يدويا عبر SSH"
      },
      {
        en: "Records `<MAC_B -> Port 1>` and echoes the frame strictly back into Port 1 alone",
        ar: "يسجل `<MAC_B -> Port 1>` ويعيد الإطار حصرا نحو المنفذ 1 نفسه فقط"
      },
      {
        en: "Sends a DNS recursive lookup upstream to the ISP router asking where `MAC_B` sits",
        ar: "يرسل استعلام DNS تكراريا لموجه المزود يسأله عن موقع `MAC_B`"
      }
    ],
    explanation: {
      en: "Switches learn automatically from SOURCE MAC fields and flood unknown UNICAST / broadcast destinations until the reply populates the destination MAC!",
      ar: "يتعلم المبدل دوما من عنوان المصدر (Source MAC)، ويغرق الإطار إذا كان عنوان الوجهة مجهولا حتى يجيب المستلم فيتعلم مكانه."
    }
  },
  {
    id: "V2-NET-031",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Broadcast Storm & STP",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "If administrators connect three unmanaged Layer-2 switches in a redundant physical triangle without Spanning Tree Protocol (STP), what breaks within milliseconds?",
      ar: "إذا وصل المهندسون ثلاثة مبدلات Layer-2 في حلقة مثلثية للاحتياط دون بروتوكول الشجرة الممتدة (STP)، ماذا ينهار خلال ميلي ثوان؟"
    },
    correct: {
      en: "Broadcast Storm: Layer-2 frames have zero TTL, looping endlessly across switches until saturated!",
      ar: "عاصفة بث: إطارات الطبقة الثانية بلا عداد TTL فتدور متضاعفة في الحلقة حتى تشل الشبكة"
    },
    distractors: [
      {
        en: "Ethernet TTL reaches 0 after 64 hops causing every switch to gracefully load-balance HTTP requests",
        ar: "يصل عداد TTL في الإيثرنت إلى 0 بعد 64 قفزة فتوزع المبدلات طلبات HTTP بلطف"
      },
      {
        en: "Switches automatically convert looped triangular ports into a fast 3x link aggregation bundle",
        ar: "تحول المبدلات المنافذ المثلثية تلقائيا إلى حزمة ربط أسرع بـ 3 أضعاف"
      },
      {
        en: "All computers cleanly share IP addresses sequentially via dynamic TCP window throttling",
        ar: "تتشارك جميع الحواسيب عناوين IP تسلسليا عبر تضييق نوافذ TCP"
      }
    ],
    explanation: {
      en: "Unlike IP packets (which carry TTL), Ethernet frames have NO TTL. STP logically blocks redundant loop links into a loop-free spanning tree while keeping failover backups.",
      ar: "غياب TTL في الطبقة الثانية يجعل أي رسالة بث (مثل ARP) تدور بلا توقف؛ فيحجب STP المسارات المكررة منطقيا ويبقيها كاحتياط عند العطل."
    }
  },
  {
    id: "V2-NET-032",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "CSMA/CD vs Full Duplex",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why is CSMA/CD (Carrier-Sense Multiple Access with Collision Detection) obsolete on modern switched Full-Duplex Ethernet links, whereas CSMA/CA remains essential on Wi-Fi?",
      ar: "لماذا لم يعد CSMA/CD مستخدما على وصلات الإيثرنت المبدلة الحديثة (Full-Duplex)، بينما يظل CSMA/CA ضروريا في شبكات Wi-Fi؟"
    },
    correct: {
      en: "Switched Ethernet isolates TX/RX wires cleanly; Wi-Fi radios share one half-duplex RF air medium",
      ar: "الإيثرنت يفصل أسلاك الإرسال والاستقبال؛ أما Wi-Fi فيتشارك هواء تردديا نصف-مزدوج"
    },
    distractors: [
      {
        en: "Wi-Fi chips lack crystal clocks altogether so transmitters collide intentionally to calibrate beacons",
        ar: "تفتقر شرائح Wi-Fi للساعات فتتصادم عمدا لمعايرة إشارات البث"
      },
      {
        en: "Switched Ethernet runs strictly at Layer 4 TCP congestion avoidance replacing MAC hardware altogether",
        ar: "يعمل الإيثرنت المبدل حصرا في الطبقة 4 مستبدلا عتاد MAC بالكامل"
      },
      {
        en: "Full-duplex Ethernet limits wire throughput to 10 Mbps forcing routers to serialize ARP queries",
        ar: "يقيد الاتصال الثنائي سرعة السلك بـ 10 ميغابت مجبرا الموجهات على تسلسل استعلامات ARP"
      }
    ],
    explanation: {
      en: "Point-to-point full-duplex fiber/twisted-pair has zero collision domains; wireless RF cannot even sense collisions while transmitting, requiring CSMA/CA + ACKs.",
      ar: "الإيثرنت المبدل قناة ثنائية معزولة بلا تصادم، أما الواي فاي فيتقاسم وسطا لاسلكيا مشتركا ولا يستطيع كشف التصادم أثناء الإرسال فيستخدم تجنب التصادم CSMA/CA."
    }
  },
  {
    id: "V2-NET-033",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Broadcast vs Collision Domain",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "If 24 PCs connect to a single 24-port Layer-2 Switch (no VLANs) plugged into 1 port of a Router, how many Collision Domains and Broadcast Domains exist?",
      ar: "إذا اتصل 24 حاسوبا بمبدل Switch ذي 24 منفذا (دون VLANs) وموصولا بمنفذ واحد على Router، كم عدد نطاقات التصادم ونطاقات البث؟"
    },
    correct: {
      en: "25 Collision Domains (24 hosts + 1 router link) and 1 Broadcast Domain",
      ar: "25 نطاق تصادم (24 حاسوبا + موجه) ونطاق بث واحد فقط"
    },
    distractors: [
      {
        en: "1 single Collision Domain and 24 Broadcast Domains",
        ar: "نطاق تصادم واحد فقط و24 نطاق بث"
      },
      {
        en: "24 Broadcast Domains and zero Collision Domains",
        ar: "24 نطاق بث وصفر نطاق تصادم"
      },
      {
        en: "1 Broadcast Domain and 1 single shared Collision Domain across all 25 wires",
        ar: "نطاق بث واحد ونطاق تصادم وحيد مشترك عبر كل الأسلاك الـ 25"
      }
    ],
    explanation: {
      en: "Every port on a switch creates an isolated Collision Domain; however, switches DO forward Layer-2 broadcasts (`FF:FF:FF:FF:FF:FF`) everywhere until blocked by a Router or VLAN!",
      ar: "يفصل Switch التصادم على كل منفذ، لكنه يمرر رسائل البث للجميع فلا يوقف نطاق البث إلا الموجه Router أو تقسيم VLAN."
    }
  },

  // sess-net-arp-vlans (3)
  {
    id: "V2-NET-034",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "Networking",
    topic: "ARP & VLANs",
    subtopic: "ARP When Off-Subnet",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Your laptop (`192.168.1.50/24`) sends a packet to remote web server `142.250.190.78`. Whose MAC address does your laptop resolve via ARP to put in the Destination MAC field?",
      ar: "يرسل جهازك (`192.168.1.50/24`) حزمة إلى خادم ويب بعيد `142.250.190.78`. عنوان MAC لمن يطلبه جهازك عبر ARP ليضعه في ترويسة Ethernet؟"
    },
    correct: {
      en: "The MAC address of your local Gateway Router (`192.168.1.1`), NOT the remote host",
      ar: "عنوان MAC للبوابة الافتراضية/الموجه المحلي (`192.168.1.1`) لا الخادم البعيد"
    },
    distractors: [
      {
        en: "An Internet-wide ARP broadcast resolving the distant datacenter MAC address across intermediate routers",
        ar: "بث ARP عالمي يسأل مباشرة عن عنوان MAC لمركز بيانات الخادم البعيد عبر كل موجهات الإنترنت"
      },
      {
        en: "The MAC address of your motherboard's local DNS loopback driver `127.0.0.1`",
        ar: "عنوان MAC الخاص بتعريف الحلقة المحلية `127.0.0.1` في جهازك"
      },
      {
        en: "The remote server's IPv4 digits zero-padded directly into a 48-bit MAC format",
        ar: "أرقام IP للخادم البعيد مكملة بالأصفار مباشرة داخل صيغة MAC ذات 48 بت"
      }
    ],
    explanation: {
      en: "ARP broadcasts stay strictly inside the local subnet. When destination IP lies outside `/24`, OS ARP resolves the Default Gateway's MAC.",
      ar: "بث ARP محلي لا يعبر الموجهات؛ ولذا حين يكون الهدف خارج الشبكة المحلية نغلف الحزمة بـ MAC الموجه الافتراضي ليوصلها."
    }
  },
  {
    id: "V2-NET-035",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "Networking",
    topic: "ARP & VLANs",
    subtopic: "ARP Spoofing Threat",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why is classic ARP vulnerable to Man-in-the-Middle (ARP Cache Poisoning / Spoofing) attacks on untrusted LANs?",
      ar: "لماذا يعد بروتوكول ARP التقليدي عرضة لهجمات الرجل في المنتصف (ARP Spoofing) في الشبكات المحلية غير الموثوقة؟"
    },
    correct: {
      en: "ARP is stateless and unauthenticated: hosts trust spoofed unsolicited replies claiming gateway IPs",
      ar: "ARP بلا حالة وتوثيق، فتقبل الأجهزة ردودا مزيفة تدعي امتلاك عنوان IP الموجه فورا"
    },
    distractors: [
      {
        en: "ARP replies carry plain TLS private keys directly in UDP port 53 broadcast headers",
        ar: "تحمل ردود ARP مفاتيح TLS الخاصة بنص صريح مباشرة في ترويسات بث UDP"
      },
      {
        en: "Routers encrypt MAC addresses inside public DNS TXT queries leaving switches exposed",
        ar: "تشفر الموجهات عناوين MAC داخل استعلامات DNS TXT العامة تاركة المبدلات مكشوفة"
      },
      {
        en: "ARP replaces TCP sequence numbers across Internet autonomous systems globally",
        ar: "يستبدل ARP أرقام تسلسل TCP عبر الأنظمة المستقلة للإنترنت عالميا"
      }
    ],
    explanation: {
      en: "Because Ethernet hosts trust gratuitous ARP replies blindly, Dynamic ARP Inspection (DAI) on managed switches + TLS end-to-end encryption protect traffic.",
      ar: "تُحدث الأجهزة جدولها فور وصول رد ARP مزور دون تحقق، لذا تفعل المبدلات المؤسسية DAI مع التشفير التام TLS."
    }
  },
  {
    id: "V2-NET-036",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "Networking",
    topic: "ARP & VLANs",
    subtopic: "802.1Q VLAN Trunking",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does IEEE 802.1Q VLAN Trunking allow Finance (VLAN 10) and Engineering (VLAN 20) to share one physical switch-to-switch cable while remaining completely isolated?",
      ar: "كيف يتيح IEEE 802.1Q VLAN Trunking لقسمي المالية (VLAN 10) والهندسة (VLAN 20) مشاركة كابل واحد بين مبدلين مع عزلهما تماما؟"
    },
    correct: {
      en: "Trunk inserts a 4-byte 802.1Q tag (12-bit VLAN ID) inside Ethernet frames keeping VLANs isolated",
      ar: "تضيف وصلة الجذع وسما بحجم 4 بايتات (802.1Q) داخل الإطار لعزل نطاقات بث VLAN"
    },
    distractors: [
      {
        en: "Trunks duplicate packets across IP multicast groups bypassing Ethernet Layer-2 switches completely",
        ar: "تكرر وصلات الجذع الحزم عبر مجموعات IP متجاوزة مبدلات الإيثرنت تماما"
      },
      {
        en: "VLAN tags convert twisted-pair copper signals into distinct 5G Wi-Fi channels automatically",
        ar: "تحول وسوم VLAN إشارات النحاس إلى قنوات واي فاي 5G متمايزة تلقائيا"
      },
      {
        en: "Managed switches force every PC application to prefix HTTP URLs with its department VLAN number",
        ar: "تجبر المبدلات كل تطبيق على بادئة روابط HTTP برقم VLAN الخاص بالقسم"
      }
    ],
    explanation: {
      en: "VLANs create virtual isolated Layer-2 LANs on shared physical switches; traffic only crosses between VLAN 10 and 20 via a Layer-3 Router/ACL.",
      ar: "تنشئ VLANs شبكات محلية افتراضية معزولة فوق نفس العتاد المادي، ولا تتواصل إلا عبر موجه الطبقة الثالثة بسياسات الأمان."
    }
  },

  // unit-net-ip-routing: 10 Qs across 2 sessions
  {
    id: "V2-NET-037",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "CIDR Broadcast & Usable Hosts",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Given IPv4 CIDR block `192.168.10.64/26`, what are the Network ID, Broadcast Address, and count of Usable Host IPs?",
      ar: "في كتلة الشبكة `192.168.10.64/26`، ما عنوان الشبكة وعنوان البث (Broadcast) وعدد العناوين الصالحة للأجهزة (Usable Hosts)؟"
    },
    correct: {
      en: "Network `192.168.10.64`, Broadcast `192.168.10.127`, 62 usable host IPs",
      ar: "الشبكة `192.168.10.64`، البث `192.168.10.127`، و 62 عنوانا صالحا للأجهزة"
    },
    distractors: [
      {
        en: "Network `192.168.10.64`, Broadcast `192.168.10.255`, 190 usable host IPs",
        ar: "الشبكة `192.168.10.64`، البث `192.168.10.255`، و 190 عنوانا صالحا"
      },
      {
        en: "Network `192.168.10.0`, Broadcast `192.168.10.63`, 64 usable host IPs",
        ar: "الشبكة `192.168.10.0`، البث `192.168.10.63`، و 64 عنوانا صالحا"
      },
      {
        en: "Network `192.168.10.65`, Broadcast `192.168.10.128`, 60 usable host IPs",
        ar: "الشبكة `192.168.10.65`، البث `192.168.10.128`، و 60 عنوانا صالحا"
      }
    ],
    explanation: {
      en: "`/26` leaves `32-26 = 6` host bits -> block size `2^6 = 64` addresses: `[64 .. 127]`. Subtract 2 (network `.64` & broadcast `.127`) -> `62` hosts!",
      ar: "القناع `/26` يترك 6 بتات للأجهزة (`2^6 = 64` عنوانا): تبدأ من 64 وتنتهي بالبث 127، ونطرح عنواني الشبكة والبث فتبقى 62."
    }
  },
  {
    id: "V2-NET-038",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "PAT / NAPT Translation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does your home router (with 1 single public ISP IPv4 address) let 15 phones and laptops simultaneously browse `example.com` without reply collisions?",
      ar: "كيف يتيح موجه منزلك (بعنوان IPv4 عام واحد فقط) لـ 15 هاتفا وحاسوبا التصفح بالتزامن دون اختلاط الردود؟"
    },
    correct: {
      en: "PAT/NAPT maps `<privateIP, port>` pairs onto `<publicIP, uniquePort>` inside a router NAT table",
      ar: "تربط PAT/NAPT كل زوج خاص `<IP, منفذ>` بمنفذ فريد على IP العام داخل جدول الموجه"
    },
    distractors: [
      {
        en: "The ISP dynamically shrinks each subnet packet down into 8-bit addresses inside private LANs",
        ar: "يقلص المزود حزم كل شبكة فرعية إلى عناوين 8 بت داخل الشبكات المنزلية"
      },
      {
        en: "Each phone gets a unique hardware MAC prefix stamped globally inside external internet DNS servers",
        ar: "يحصل كل هاتف على بادئة MAC مسجلة عالميا في خوادم DNS الخارجية"
      },
      {
        en: "Routers force devices to wait sequentially for 5 seconds per browser HTTP tab load",
        ar: "تجبر الموجهات الأجهزة على التناوب بالانتظار 5 ثوان لكل تبويب متصفح"
      }
    ],
    explanation: {
      en: "Port Address Translation (PAT) rewrites both source IP and source port outbound, then reverses the lookup when return packets arrive on that public port.",
      ar: "يستبدل PAT العنوان الخاص مع منفذ مصدر فريد في جدول الجلسات ويعيده لأصله الدقيق عند وصول الرد."
    }
  },
  {
    id: "V2-NET-039",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "Private RFC 1918 Ranges",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which three IPv4 blocks are reserved by RFC 1918 strictly for Private internal LAN networks (non-routable on the public Internet)?",
      ar: "أي ثلاث كتل IPv4 مخصصة وفق معيار RFC 1918 للشبكات الداخلية الخاصة فقط (غير موجهة عبر الإنترنت العام)؟"
    },
    correct: {
      en: "`10.0.0.0/8`, `172.16.0.0/12`, and `192.168.0.0/16`",
      ar: "`10.0.0.0/8` و `172.16.0.0/12` و `192.168.0.0/16`"
    },
    distractors: [
      {
        en: "`1.1.1.0/24`, `8.8.8.0/24`, and `172.32.0.0/16`",
        ar: "`1.1.1.0/24` و `8.8.8.0/24` و `172.32.0.0/16`"
      },
      {
        en: "`127.0.0.0/8`, `169.254.0.0/16`, and `224.0.0.0/4` solely",
        ar: "`127.0.0.0/8` و `169.254.0.0/16` و `224.0.0.0/4` فقط"
      },
      {
        en: "`192.0.0.0/8`, `100.64.0.0/8`, and `255.255.255.0/24`",
        ar: "`192.0.0.0/8` و `100.64.0.0/8` و `255.255.255.0/24`"
      }
    ],
    explanation: {
      en: "Every office and cloud VPC uses RFC 1918 blocks (`10/8`, `172.16/12`, `192.168/16`) safely behind NAT or VPN gateways.",
      ar: "هذه النطاقات الثلاثة تتيح إعادة استخدام نفس العناوين في ملايين الشبكات الخاصة دون تعارض عالمي."
    }
  },
  {
    id: "V2-NET-040",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "IPv6 Design Improvements",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Beyond expanding address space from 32 bits to 128 bits (`3.4 x 10^38`), how did IPv6 redesign router packet headers for faster forwarding?",
      ar: "إضافة إلى توسيع العناوين إلى 128 بتا، كيف أعاد IPv6 تصميم ترويسة الحزمة لتسريع عمل الموجهات؟"
    },
    correct: {
      en: "Fixed 40B header, no per-hop checksum, and no mid-path router fragmentation",
      ar: "ترويسة ثابتة 40 بايت بلا مجموع تحقق لكل قفزة ولا تجزئة عند الموجهات الوسطى"
    },
    distractors: [
      {
        en: "Every IPv6 packet embeds variable-length DHCP tags and compulsory NAT port mapping entries at hops",
        ar: "تحمل كل حزمة IPv6 خيارات متغيرة الطول وجداول ترجمة NAT إلزامية داخل كل موجه طريق"
      },
      {
        en: "IPv6 relies strictly on Layer-2 ARP broadcasts (`FF:FF...`) for router neighbor discovery",
        ar: "يعتمد IPv6 حصرا على بث ARP لاكتشاف الجيران كما في الشبكات القديمة"
      },
      {
        en: "IPv6 drops Hop Limit (TTL) checks completely so routers skip decrementing header bytes",
        ar: "يزيل IPv6 فحص حد القفزات كليا كي لا تعدل الموجهات أي بايت"
      }
    ],
    explanation: {
      en: "Fixed 40B header + dropping redundant IP-header checksums (handled by Link CRC & TCP/UDP checksums) accelerates silicon router pipelines!",
      ar: "ثبات حجم الترويسة وإزالة إعادة حساب Checksum عند كل موجه (لأن L2 و L4 يقومان بذلك) جعل المعالجة العتادية أسرع وأنظف، مع استبدال ARP بـ NDP."
    }
  },
  {
    id: "V2-NET-041",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "IP, NAT & IPv6",
    subtopic: "IPv6 Zero Compression",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does RFC 5952 shorten the IPv6 address `2001:0db8:0000:0000:0000:0000:0001:004a` into canonical compressed form?",
      ar: "كيف يختصر المعيار RFC 5952 عنوان IPv6 التالي إلى الصيغة المضغوطة القانونية: `2001:0db8:0000:0000:0000:0000:0001:004a`؟"
    },
    correct: {
      en: "`2001:db8::1:4a` (strip leading zeros per 16-bit block, collapse longest zero run once)",
      ar: "`2001:db8::1:4a` (حذف الأصفار البادئة واختصار أطول سلسلة أصفار بـ `::` مرة واحدة)"
    },
    distractors: [
      {
        en: "`2001:db8::1::4a` (collapsing multiple separate segments using double `::` signs)",
        ar: "`2001:db8::1::4a` (استخدام `::` مرتين في العنوان الواحد)"
      },
      {
        en: "`21:db8::1:4a` (stripping trailing zeros and interior zeros simultaneously)",
        ar: "`21:db8::1:4a` (حذف الأصفار الوسطية والذيلية معا)"
      },
      {
        en: "`2001:0db8::0001:004a` (preserving leading zeros across remaining nonzero blocks)",
        ar: "`2001:0db8::0001:004a` (الإبقاء على الأصفار البادئة في المجموعات الباقية)"
      }
    ],
    explanation: {
      en: "Only ONE `::` may appear per address so the 8-group total stays unambiguous; leading zeros (`0db8`->`db8`, `004a`->`4a`) are trimmed cleanly.",
      ar: "يسمح بـ `::` مرة واحدة فقط كي لا يلتبس عدد المجموعات المختصرة، مع إزالة الأصفار على يسار كل خانة دون اليمين."
    }
  },

  // sess-net-routing-ospf-bgp (5)
  {
    id: "V2-NET-042",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "Longest Prefix Match",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A router's forwarding table contains `10.1.0.0/16 -> eth0`, `10.1.4.0/24 -> eth1`, and `10.1.4.128/25 -> eth2`. Where does a packet to `10.1.4.200` go?",
      ar: "جدول توجيه الموجه فيه: `10.1.0.0/16 -> eth0`، و `10.1.4.0/24 -> eth1`، و `10.1.4.128/25 -> eth2`. أين ترسل حزمة متجهة إلى `10.1.4.200`؟"
    },
    correct: {
      en: "`eth2`: `10.1.4.128/25` (`128..255`) wins as Longest Prefix Match",
      ar: "`eth2`: لأن `/25` هو أطول بادئة مطابقة وأكثرها تحديدا للعنوان!"
    },
    distractors: [
      {
        en: "`eth0` wins automatically because `/16` represents the largest numeric subnet prefix range overall",
        ar: "`eth0` يفوز دائما لأن القناع `/16` يغطي أوسع نطاق عناوين شبكي بين كل المداخل المتاحة"
      },
      {
        en: "`eth1` because `/24` matches all three octets `10.1.4` equally cleanly without ambiguity",
        ar: "`eth1` لأن `/24` يطابق الخانات الثلاث الأولى بوضوح"
      },
      {
        en: "The router splits packets round-robin evenly across all three matching interfaces",
        ar: "يوزع الموجه الحزم بالتساوي عبر المنافذ الثلاثة المتطابقة"
      }
    ],
    explanation: {
      en: "`10.1.4.200` matches ALL THREE prefixes! Routers always break ties using Longest Prefix Match (`25 > 24 > 16`).",
      ar: "يتطابق العنوان مع البادئات الثلاث معا، وتفصل قاعدة أطول مطابقة بادئة دائما لصالح القناع الأكثر تحديدا `/25`."
    }
  },
  {
    id: "V2-NET-043",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "Control Plane vs Data Plane",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Inside an IP Router, how do the 'Control Plane' (Routing) and 'Data Plane' (Forwarding) differ in purpose and timescale?",
      ar: "داخل موجه الشبكة (Router)، كيف يختلف 'مستوى التحكم' (Control Plane / التوجيه) عن 'مستوى البيانات' (Data Plane / التمرير) في الوظيفة والزمن؟"
    },
    correct: {
      en: "Routing builds network-wide path tables in seconds (OSPF/BGP); Forwarding inspects FIB per packet in ns",
      ar: "التوجيه يبني خرائط المسارات خلال ثوان (OSPF/BGP)؛ التمرير يفحص جدول FIB لكل حزمة بالنانوثانية"
    },
    distractors: [
      {
        en: "Forwarding runs OSPF Dijkstra loops per packet in software whereas Routing executes strictly inside Layer-1 fibers",
        ar: "يشغل التمرير خوارزمية ديكسترا لكل حزمة برمجيا بينما يعمل التوجيه داخل الألياف الفيزيائية فقط"
      },
      {
        en: "Control Plane swaps TCP/UDP HTTP payloads while Data Plane runs cryptographic DNS registrations",
        ar: "يبدل مستوى التحكم حمولات HTTP بينما ينفذ مستوى البيانات تسجيلات DNS"
      },
      {
        en: "Both planes merge into slow JavaScript callbacks executing outside hardware ASIC switches",
        ar: "يندمج المستويان في استدعاءات برمجية بطيئة خارج رقاقات التوجيه العتادية"
      }
    ],
    explanation: {
      en: "Separating Control (computing routes globally) from Data Plane (high-speed TCAM hardware lookup per packet) scales routers to terabits/sec.",
      ar: "فصل حساب الخريطة عن فحص الجدول العتادي السريع يتيح تمرير ملايين الحزم في الثانية دون إعادة تشغيل خوارزميات المسارات."
    }
  },
  {
    id: "V2-NET-044",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "Link-State OSPF vs Distance-Vector",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does intra-AS protocol OSPF (Link-State) build shortest paths differently from RIP (Distance-Vector / Bellman-Ford)?",
      ar: "كيف يبني بروتوكول OSPF (حالة الرابط Link-State) أقصر المسارات بشكل مختلف عن RIP (متجه المسافة Distance-Vector)؟"
    },
    correct: {
      en: "OSPF shares full link-state topology running Dijkstra locally, avoiding RIP's slow convergence/15-hop cap",
      ar: "OSPF يوزع الخريطة الكاملة ويشغل ديكسترا محليا، متجنبا بطء التقارب والعد للمالانهاية بـ RIP"
    },
    distractors: [
      {
        en: "OSPF sends complete neighbor tables strictly over external BGP peer links ignoring internal link bandwidth",
        ar: "يرسل OSPF الجداول فقط عبر وصلات BGP الخارجية متجاهلا سرعة الروابط الداخلية"
      },
      {
        en: "RIP builds exact full-network topology graphs globally whereas OSPF limits paths strictly to 15 hops maximum",
        ar: "يبني RIP الخريطة الكاملة عالميا بينما يحد OSPF المسارات بـ 15 قفزة كحد أقصى"
      },
      {
        en: "Distance-Vector queries central DNS nameservers instead of exchanging distance vectors with direct neighbors",
        ar: "يستعلم متجه المسافة خوادم DNS المركزية بدلا من تبادل المتجهات مع الجيران المباشرين"
      }
    ],
    explanation: {
      en: "Distance-vector ('tell neighbors your full distance table') suffers slow bad-news convergence; OSPF link-state floods local links so every node runs Dijkstra cleanly.",
      ar: "يمنع OSPF الحلقات العابرة ومحدودية القفزات (15 في RIP) ويأخذ سرعة الرابط في الحسبان بدلا من مجرد عدد القفزات."
    }
  },
  {
    id: "V2-NET-045",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "BGP Policy & Inter-AS",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does the global Internet rely on BGP (Border Gateway Protocol) between Autonomous Systems rather than running OSPF everywhere across all ISPs?",
      ar: "لماذا يعتمد الإنترنت العالمي على BGP بين الأنظمة المستقلة (Autonomous Systems) بدلا من تعميم OSPF على كل مزودي العالم؟"
    },
    correct: {
      en: "ISPs require commercial peering policies and hierarchical prefix scaling across ~100,000 AS networks",
      ar: "يحتاج المزودون قرارات سياسية وتجارية وتجميعا هرميا يتوسع لعشرات آلاف الشبكات المستقلة"
    },
    distractors: [
      {
        en: "OSPF cannot cross fiber-optic submarine lines whereas BGP boosts physical signal wavelengths electrically",
        ar: "لا يستطيع OSPF عبور الكوابل البحرية الضوئية بينما يقوي BGP الإشارة الضوئية كهربائيا"
      },
      {
        en: "BGP strictly selects minimum hop-count shortest paths mathematically ignoring commercial ISP peering agreements",
        ar: "يختار BGP أقصر عدد قفزات رياضيا متجاهلا اتفاقيات التبادل التجارية بين الشركات"
      },
      {
        en: "Running OSPF across multiple routers requires static IPv6 subnetting prohibited inside public tier-1 hubs",
        ar: "تشغيل OSPF يتطلب تقسيم IPv6 ثابتا محظورا في مراكز المستوى الأول العالمية"
      }
    ],
    explanation: {
      en: "Intra-AS = OSPF (shortest technical metric inside one org). Inter-AS = BGP (policy-driven Path-Vector across competing/cooperating ISPs preventing AS-Path loops).",
      ar: "داخل المؤسسة الهدف كفاءة المسار (OSPF)؛ أما بين شركات الإنترنت المتنافسة فيحكم التوجيه السياسة والاتفاقيات ومقياس AS-PATH في BGP."
    }
  },
  {
    id: "V2-NET-046",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "Anycast vs Unicast",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does Anycast routing (used by DNS roots like `1.1.1.1` / `8.8.8.8` and CDNs) steer every user automatically to the nearest server?",
      ar: "كيف يوجه التوجيه التناوبي للموقع الأقرب (Anycast، مثل DNS `1.1.1.1` و CDNs) كل مستخدم تلقائيا نحو أقرب خادم جغرافيا/شبكيا؟"
    },
    correct: {
      en: "Global POPs announce identical IP prefixes via BGP so routers forward naturally to the nearest site",
      ar: "مراكز عالمية تعلن نفس بادئة IP عبر BGP فيوجه الإنترنت المستخدمين لأقرب موقع تلقائيا"
    },
    distractors: [
      {
        en: "A single central database tracks every mobile phone's GPS coordinates and rewrites DNS port headers",
        ar: "تتتبع قاعدة بيانات مركزية إحداثيات GPS لكل هاتف وتعيد كتابة منافذ DNS"
      },
      {
        en: "Clients send broadcast Layer-2 ARP messages across ocean routers to find the fastest POP latency",
        ar: "يرسل العميل رسائل ARP بثية عبر موجهات المحيط لاكتشاف أسرع مركز استجابة"
      },
      {
        en: "Servers relocate virtual memory frames geographically between datacenters before answering UDP requests",
        ar: "تنقل الخوادم صفحات الذاكرة جغرافيا بين مراكز البيانات قبل الرد على UDP"
      }
    ],
    explanation: {
      en: "One IP advertised from 300+ edge locations gives automatic low latency and DDoS absorption seamlessly at the BGP routing layer!",
      ar: "إعلان عنوان IP واحد من مئات النقاط حول العالم يجعل البنية التحتية للتوجيه توصل المستخدم للأقرب والأوفر استقرارا."
    }
  },

  // unit-net-transport-tcp-udp: 10 Qs across 3 sessions
  {
    id: "V2-NET-047",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "Networking",
    topic: "Transport Layer",
    subtopic: "4-Tuple Demultiplexing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why can an HTTPS server handle 10,000 simultaneous client TCP connections ALL talking to server port `443` without mixing streams?",
      ar: "لماذا يستطيع خادم HTTPS خدمة 10,000 اتصال TCP متزامن تصل كلها إلى نفس منفذ الخادم `443` دون اختلاط؟"
    },
    correct: {
      en: "OS matches each TCP socket by its 4-tuple `<SrcIP, SrcPort, DstIP, DstPort>` cleanly",
      ar: "يميز النظام كل مقبس TCP بالرباعية الفريدة `<SrcIP, SrcPort, DstIP, DstPort>` لا بالمنفذ وحده"
    },
    distractors: [
      {
        en: "OS kernels dynamically migrate accepted client streams onto unused ephemeral ports above 65536",
        ar: "ينقل نظام التشغيل الاتصالات المقبولة تلقائيا إلى منافذ داخلية عشوائية فوق سقف 65536 فورا"
      },
      {
        en: "All 10,000 browsers execute inside a single alternating Round-Robin packet queue without sockets",
        ar: "تعمل المتصفحات الـ 10,000 داخل طابور حزم واحد متناوب دون مقابس"
      },
      {
        en: "DNS switches assign each browser tab a distinct server IPv4 address matching port 443",
        ar: "تعطي مبدلات DNS لكل تبويب متصفح عنوان IPv4 مختلفا على المنفذ 443"
      }
    ],
    explanation: {
      en: "Unlike connectionless UDP sockets (which commonly route by `<DstIP, DstPort>`), TCP demultiplexes strictly via the full 4-tuple!",
      ar: "الرباعية الكاملة (IP والمنفذ للمصدر والوجهة) تجعل كل عميل فريدا حتى مع اشتراك الجميع في المنفذ 443 على الخادم."
    }
  },
  {
    id: "V2-NET-048",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "Networking",
    topic: "Transport Layer",
    subtopic: "UDP Use Cases",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do real-time Voice/Video calls (WebRTC) and fast multiplayer game updates often choose UDP instead of TCP?",
      ar: "لماذا تفضل مكالمات الصوت والفيديو الفورية وألعاب الشبكة السريعة بروتوكول UDP غالبا بدلا من TCP؟"
    },
    correct: {
      en: "Stale voice drops expire fast; UDP avoids TCP's Head-of-Line stalls and handshake wait",
      ar: "البيانات المتأخرة تفقد جدواها فورا؛ و UDP يتفادى توقف HoL ومهلة إعادة الإرسال في TCP"
    },
    distractors: [
      {
        en: "Connectionless UDP prevents intermediate Internet core routers from ever dropping overloaded bursts",
        ar: "يمنع بروتوكول UDP الموجهات الوسطية على الشبكة من إسقاط أي حزمة مهما بلغ الازدحام"
      },
      {
        en: "UDP transfers packets at double the hardware speed of light compared to TCP optical cables",
        ar: "ينقل UDP الحزم بضعف سرعة الضوء مقارنة بكوابل TCP"
      },
      {
        en: "TCP prohibits sending streaming audio bytes larger than 64 bytes per transport segment",
        ar: "يمنع TCP إرسال بايتات صوت متدفق تفوق 64 بايتا في المقطع الواحد"
      }
    ],
    explanation: {
      en: "In live audio or player coordinates, stale retransmission delays everyone behind it; fresh frames matter more than perfect historical recovery.",
      ar: "في المكالمات والألعاب الحية، تعويض لقطة صوت مضت يعطل الصوت الحاضر، لذا التنازل عن حزمة قديمة أفضل من تجميد التدفق."
    }
  },
  {
    id: "V2-NET-049",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "Networking",
    topic: "Transport Layer",
    subtopic: "Port Number Ranges",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a 16-bit Transport Port space (`0..65535`), what is the conventional role of ports `0..1023` (Well-Known Ports) compared to `49152..65535` (Ephemeral)?",
      ar: "في نطاق المنافذ ذي 16 بت (`0..65535`)، ما الدور القياسي للمنافذ `0..1023` (Well-Known) مقارنة بـ `49152..65535` (Ephemeral)؟"
    },
    correct: {
      en: "`0..1023` host standard services (SSH 22, HTTP 80); OS picks temporary ephemeral ports for clients",
      ar: "`0..1023` للخدمات القياسية المعروفة، ويختار النظام منافذ مؤقتة عابرة للاتصال الصادر"
    },
    distractors: [
      {
        en: "Well-known ports are reserved solely for hardware mouse interrupts while apps only listen above 60000",
        ar: "تُحجز المنافذ المعروفة لمقاطعات الفأرة بينما تنصت التطبيقات فقط فوق 60000"
      },
      {
        en: "Ephemeral ports permanently reserve public DNS hostnames whereas ports 0..1023 only carry UDP frames",
        ar: "تحجز المنافذ المؤقتة أسماء DNS عامة دائما بينما تحمل `0..1023` رزم UDP فقط"
      },
      {
        en: "Clients and servers must always share matching equal numeric ports (e.g., 443 -> 443) or NAT drops connections",
        ar: "يجب أن يتطابق منفذ العميل والخادم بنفس الرقم (443 إلى 443) وإلا تسقط ترجمة NAT الاتصال"
      }
    ],
    explanation: {
      en: "Standard services sit at well-known ports so clients know where to connect, while each client connection gets a fresh OS-picked ephemeral port.",
      ar: "المنافذ المحجوزة ثابتة لتسهيل الوصول للخدمات، والمنافذ المؤقتة تمنح كل طلب صادر هوية مصدر منفصلة."
    }
  },
  {
    id: "V2-NET-050",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "SYN Sequence Trace",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "During TCP 3-Way Handshake, Client sends `SYN, seq=100`. Server replies `SYN+ACK, seq=500, ack=101`. What flags and numbers MUST Client's third packet carry?",
      ar: "في مصافحة TCP الثلاثية: يرسل العميل `SYN, seq=100`، ويرد الخادم `SYN+ACK, seq=500, ack=101`. ما الأعلام والأرقام في الرسالة الثالثة من العميل؟"
    },
    correct: {
      en: "`ACK, seq=101, ack=501`",
      ar: "`ACK, seq=101, ack=501`"
    },
    distractors: [
      {
        en: "`SYN, seq=100, ack=500`",
        ar: "`SYN, seq=100, ack=500`"
      },
      {
        en: "`ACK, seq=100, ack=500`",
        ar: "`ACK, seq=100, ack=500`"
      },
      {
        en: "`FIN, seq=501, ack=101`",
        ar: "`FIN, seq=501, ack=101`"
      }
    ],
    explanation: {
      en: "Each SYN flag consumes 1 sequence number! Client's SYN used 100 so next byte is 101; Server's SYN used 500 so Client acknowledges `501`.",
      ar: "يستهلك علم SYN رقما تسلسليا واحدا من العد؛ لذا يؤكد العميل 501 ويرسل من رقم تسلسله التالي 101."
    }
  },
  {
    id: "V2-NET-051",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "Random ISN Security",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do TCP endpoints generate randomized Initial Sequence Numbers (ISN) instead of always starting connections cleanly at `seq = 0` or `seq = 1`?",
      ar: "لماذا تولد أطراف TCP أرقام تسلسل ابتدائية عشوائية (Random ISN) بدلا من البدء دائما من `seq = 0` أو `seq = 1`؟"
    },
    correct: {
      en: "Stops stale segments reusing old 4-tuples and prevents blind TCP RST/data spoofing",
      ar: "منع اختلاط حزم قديمة تائهة بالاتصال الجديد وإحباط هجمات انتحال الحزم والتصفير العمياء"
    },
    distractors: [
      {
        en: "Dynamically shrinks packet headers down to 20 bits across high-throughput fiber optic interfaces",
        ar: "تقليص حجم ترويسات الحزم ديناميكيا إلى عشرين بتا عبر وصلات الألياف البصرية عالية السرعة"
      },
      {
        en: "Because Ethernet CRC hardware checksums reject packets carrying zero sequence fields",
        ar: "لأن فحص CRC العتادي يرفض أي إطار يحمل قيمة صفر في حقل التسلسل"
      },
      {
        en: "To force DNS routers to re-index server hostnames across autonomous BGP peers",
        ar: "لإجبار موجهات DNS على إعادة فهرسة أسماء الخوادم عبر أقران BGP"
      }
    ],
    explanation: {
      en: "Cryptographic ISNs defend against blind TCP reset/injection attacks where an attacker guesses sequence windows without sniffing replies.",
      ar: "العشوائية التشفيرية في ISN تحمي من تخمين رقم التسلسل لحقن بيانات مزورة أو قطع الاتصال عن بعد، كما تمنع تداخل حزم متأخرة قديمة."
    }
  },
  {
    id: "V2-NET-052",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "TIME_WAIT Purpose",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "After closing a TCP connection cleanly via `FIN/ACK`, why does the active closer hold the socket in `TIME_WAIT` (`2 * MSL` seconds) instead of freeing the port immediately?",
      ar: "بعد إغلاق اتصال TCP عبر `FIN/ACK`، لماذا يبقي الطرف المبادر بالإغلاق المقبس في حالة `TIME_WAIT` لمدة (`2 * MSL`) بدلا من تحرير المنفذ فورا؟"
    },
    correct: {
      en: "Allows resending a lost final ACK and lets old stale segments expire before reusing that 4-tuple",
      ar: "لإعادة إرسال آخر ACK إذا ضاع، ولانقضاء صلاحية الحزم التائهة قبل إعادة استخدام المنفذ"
    },
    distractors: [
      {
        en: "To hold persistent database SQL locks open for two extra minutes after browser tabs exit",
        ar: "لإبقاء أقفال قاعدة البيانات مفتوحة لدقيقتين إضافيتين بعد إغلاق المتصفح"
      },
      {
        en: "Because Linux requires draining GPU shader buffers before releasing ephemeral network ports",
        ar: "لأن Linux يشترط تفريغ مخازن الشاشة قبل تحرير منافذ الشبكة المؤقتة"
      },
      {
        en: "To allow external firewalls to downgrade connections cleanly from TLS 1.3 back to plaintext HTTP",
        ar: "للسماح لجدران الحماية بخفض التشفير من TLS 1.3 إلى HTTP نصي صريح"
      }
    ],
    explanation: {
      en: "Waiting 2 Maximum Segment Lifetimes ensures the passive peer closes properly (even if our last ACK dropped) and protects reused sockets from old delayed segments.",
      ar: "انتظار `2*MSL` يضمن إغلاق الطرف المقابل بسلاسة لو ضاع آخر إقرار، ويمنع تلوث اتصال جديد بحزمة ضائعة قديمة في الشبكة."
    }
  },
  {
    id: "V2-NET-053",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "TCP Half-Close FIN vs RST",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a TCP `FIN` packet differ from a `RST` (Reset) packet during connection termination?",
      ar: "كيف يختلف مقطع `FIN` في TCP عن مقطع `RST` (Reset) أثناء إنهاء الاتصال؟"
    },
    correct: {
      en: "`FIN` tears down cleanly (allowing one-way half-close); `RST` aborts instantly and drops buffered bytes",
      ar: "`FIN` يغلق الاتصال بتدرج مع دعم نصف الإغلاق، بينما يقطعه `RST` فورا مفرغا البيانات"
    },
    distractors: [
      {
        en: "`RST` keeps both directions open gracefully for hours whereas `FIN` crashes the OS network interface immediately",
        ar: "`RST` يبقي الاتجاهين مفتوحين بلطف لساعات بينما يسقط `FIN` بطاقة الشبكة فورا"
      },
      {
        en: "`FIN` is used strictly by UDP datagrams while `RST` repairs broken Ethernet fiber optic cables",
        ar: "`FIN` خاص بحزم UDP فقط بينما يصلح `RST` كوابل الألياف الضوئية المقطوعة"
      },
      {
        en: "Sending `FIN` increases Congestion Window throughput while `RST` triggers DHCP IP renewal leases",
        ar: "إرسال `FIN` يرفع سعة نافذة الازدحام بينما يجدد `RST` عقد IP عبر DHCP"
      }
    ],
    explanation: {
      en: "A graceful 4-way close (`FIN/ACK` each direction) prevents losing in-flight tail bytes; `RST` indicates crashes, closed ports, or hard resets.",
      ar: "`FIN` إغلاق منظم يحترم البيانات المعلقة في الاتجاه المعاكس، أما `RST` فإجهاض حاد بسبب منفذ مغلق أو عطل مفاجئ."
    }
  },
  {
    id: "V2-NET-054",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "Networking",
    topic: "Flow & Congestion Control",
    subtopic: "rwnd vs cwnd",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In TCP transmission control, what is the critical difference between Receive Window (`rwnd`) and Congestion Window (`cwnd`)?",
      ar: "في التحكم بالإرسال في TCP، ما الفرق الجوهري بين نافذة الاستقبال (`rwnd`) ونافذة الازدحام (`cwnd`)؟"
    },
    correct: {
      en: "`rwnd` protects a slow receiver's RAM buffer; `cwnd` protects intermediate network routers from congestion",
      ar: "`rwnd` تحمي ذاكرة المستقبِل البطيء؛ بينما `cwnd` تحمي الموجهات الوسطية من الازدحام"
    },
    distractors: [
      {
        en: "`cwnd` is advertised inside HTTP response headers whereas `rwnd` tracks MAC collision timeouts locally",
        ar: "تُعلن `cwnd` داخل ترويسات استجابة HTTP بينما تتبع `rwnd` مهلات تصادم MAC"
      },
      {
        en: "Senders choose the LARGER of `rwnd` and `cwnd` to push maximum bandwidth over slow routers",
        ar: "يختار المرسل القيمة الأكبر بين `rwnd` و `cwnd` لدفع أقصى تدفق عبر الموجهات البطيئة"
      },
      {
        en: "`rwnd` counts physical switch cables while `cwnd` governs CPU register size inside servers",
        ar: "تعد `rwnd` كوابل المبدلات بينما تتحكم `cwnd` بحجم مسجلات المعالج في الخوادم"
      }
    ],
    explanation: {
      en: "Sender caps in-flight unacknowledged bytes at `min(cwnd, rwnd)`: never faster than the network can carry OR the peer can drain!",
      ar: "يلتزم المرسل بحد `min(cwnd, rwnd)`: لا يغرق الشبكة بأكثر مما تحتمل الموجهات ولا يغرق المستقبل بأكثر مما تسع ذاكرته."
    }
  },
  {
    id: "V2-NET-055",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "Networking",
    topic: "Flow & Congestion Control",
    subtopic: "Slow Start & AIMD",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "During TCP Congestion Control, how does the window growth behavior change between Slow Start (`cwnd < ssthresh`) and Congestion Avoidance (`cwnd >= ssthresh`)?",
      ar: "في التحكم بالازدحام في TCP، كيف يتغير نمو نافذة `cwnd` بين البداية البطيئة (Slow Start) وتجنب الازدحام (Congestion Avoidance)؟"
    },
    correct: {
      en: "Slow Start doubles exponentially per RTT; Congestion Avoidance grows linearly (+1 MSS per RTT)",
      ar: "البداية البطيئة تنمو أسيا بالتضاعف كل RTT؛ وتجنب الازدحام ينمو خطيا (+1 MSS كل RTT)"
    },
    distractors: [
      {
        en: "Slow Start shrinks `cwnd` down linearly per ACK while Congestion Avoidance doubles infinitely forever",
        ar: "تقلص البداية البطيئة `cwnd` خطيا مع كل إقرار بينما يضاعفها تجنب الازدحام للأبد"
      },
      {
        en: "Slow Start keeps throughput fixed at 1 byte per hour regardless of ACKs until timers expire",
        ar: "تثبت البداية البطيئة التدفق على بايت واحد كل ساعة بصرف النظر عن الإقرارات"
      },
      {
        en: "Upon reaching `ssthresh`, TCP drops the socket cleanly and converts streams into stateless UDP",
        ar: "عند بلوغ `ssthresh` يغلق TCP المقبس ويحول التدفق إلى بروتوكول UDP"
      }
    ],
    explanation: {
      en: "Slow Start ramps up quickly (`1->2->4->8`) until probing past `ssthresh`, then AIMD probes linearly (+1/RTT) and cuts multiplicatively on loss.",
      ar: "البداية البطيئة تضاعف لاكتشاف السعة المتاحة سريعا، ثم عند العتبة تنتقل لنمو خطي متدرج يحمي الموجهات من التذبذب العنيف."
    }
  },
  {
    id: "V2-NET-056",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "Networking",
    topic: "Flow & Congestion Control",
    subtopic: "3 Duplicate ACKs vs Timeout",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does TCP react less drastically to receiving '3 Duplicate ACKs' (Fast Retransmit) than to an RTO Retransmission Timeout?",
      ar: "لماذا يكون رد فعل TCP أقل حدة عند استلام 3 إقرارات مكررة (3 Duplicate ACKs) مقارنة بانتهاء مؤقت الإرسال (Timeout)؟"
    },
    correct: {
      en: "Dup ACKs mean later segments arrive (halve `cwnd`); Timeout warns of severe stall (reset `cwnd = 1 MSS`)",
      ar: "تكرار ACK يعني تدفقا مستمرا (نصف `cwnd`)؛ والمهلة تنذر بانسداد شديد فتهبط إلى 1 MSS"
    },
    distractors: [
      {
        en: "Three duplicate ACKs force Ethernet NICs to flush all OS kernel routing tables immediately",
        ar: "تجبر 3 إقرارات مكررة بطاقة الشبكة على مسح كل جداول توجيه النواة فورا"
      },
      {
        en: "Timeout halts only UDP frames while TCP Fast Retransmit doubles sending rates immediately",
        ar: "يوقف Timeout حزم UDP فقط بينما يضاعف Fast Retransmit سرعة إرسال TCP فورا"
      },
      {
        en: "Duplicate ACKs signify complete physical cable disconnection whereas Timeouts merely signal normal noise",
        ar: "الإقرارات المكررة تعني انقطاع الكابل تماما بينما يشير Timeout لضوضاء عادية"
      }
    ],
    explanation: {
      en: "Fast Recovery enters congestion avoidance cleanly at `cwnd/2`; hard RTO Timeout implies total stall and restarts Slow Start from 1 MSS.",
      ar: "وصول حزم تالية ولّدت Duplicate ACKs علامة طيبة على عدم شلل المسار، بخلاف انقطاع الإقرارات تماما حتى انتهاء المؤقت."
    }
  },

  // unit-networking-http-dns: 2 Qs across 2 sessions
  {
    id: "V2-NET-057",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-dns-hierarchy",
    domain: "Networking",
    topic: "Application Protocols",
    subtopic: "CNAME vs A vs MX Records",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In DNS zone management, how do `A`, `AAAA`, `CNAME`, and `MX` resource records differ?",
      ar: "في إدارة سجلات DNS، كيف تختلف سجلات `A` و `AAAA` و `CNAME` و `MX`؟"
    },
    correct: {
      en: "`A`: IPv4 addr; `AAAA`: IPv6 addr; `CNAME`: hostname alias -> canonical name; `MX`: domain mail hosts",
      ar: "`A`: عنوان IPv4؛ `AAAA`: IPv6؛ `CNAME`: اسم مستعار لنطاق آخر؛ `MX`: خوادم بريد النطاق"
    },
    distractors: [
      {
        en: "`A`: symmetric AES encryption key; `AAAA`: router VLAN IDs; `CNAME`: local Linux file paths; `MX`: MAC port tables",
        ar: "`A`: مفتاح AES متناظر؛ `AAAA`: معرفات VLAN؛ `CNAME`: مسارات ملفات؛ `MX`: جداول منافذ MAC"
      },
      {
        en: "`CNAME` holds IPv4 integers directly while `MX` assigns ephemeral HTTP client TCP ports",
        ar: "يحفظ `CNAME` عناوين IPv4 مباشرة بينما يوزع `MX` منافذ TCP المؤقتة للعملاء"
      },
      {
        en: "`AAAA` compresses `A` records into hex strings when IPv4 headers exceed Ethernet MTU size",
        ar: "يضغط `AAAA` سجلات `A` عندما تتجاوز ترويسة IPv4 حد MTU"
      }
    ],
    explanation: {
      en: "Each record type maps names to distinct infrastructure targets: host IPs (`A`/`AAAA`), canonical aliases (`CNAME`), email routing (`MX`), and delegation (`NS`).",
      ar: "تخصص كل نوع سجل يتيح توجيه الويب والنسخ الاحتياطية والبريد والأسماء المستعارة باستقلالية تامة."
    }
  },
  {
    id: "V2-NET-058",
    unitId: "unit-networking-http-dns",
    sessionId: "sess-net-tls-https",
    domain: "Networking",
    topic: "Application Protocols",
    subtopic: "TLS Hybrid Cryptography",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does the TLS/HTTPS handshake combine BOTH Asymmetric Cryptography (RSA/ECDSA/ECDHE) and Symmetric Cryptography (AES-GCM/ChaCha20)?",
      ar: "لماذا يجمع بروتوكول TLS/HTTPS بين التشفير غير المتناظر (RSA/ECDHE) والتشفير المتناظر (AES-GCM/ChaCha20) معا؟"
    },
    correct: {
      en: "Asymmetric verifies certs & negotiates a shared key securely; fast Symmetric encrypts bulk traffic",
      ar: "غير المتناظر يتحقق من الهوية ويتبادل سرا آمنا؛ ثم يتولى المتناظر الأسرع تشفير تدفق البيانات"
    },
    distractors: [
      {
        en: "Symmetric keys travel openly in DNS records while Asymmetric keys decode HTML `<script>` tags inside routers",
        ar: "تسافر المفاتيح المتناظرة مكشوفة في DNS بينما تفك المفاتيح غير المتناظرة وسوم السكربت في الموجهات"
      },
      {
        en: "TLS encrypts data identically across every global visitor using one hardcoded static password shared inside browser binaries",
        ar: "يشفر TLS حركة جميع الزوار عالميا بكلمة سر ثابتة واحدة مدمجة في المتصفح"
      },
      {
        en: "Asymmetric cryptography runs 1000x faster than hardware AES engines on high-bandwidth HD video streams",
        ar: "التشفير غير المتناظر أسرع بألف مرة من AES العتادي عند نقل بث الفيديو عالي الدقة"
      }
    ],
    explanation: {
      en: "Asymmetric solves key distribution & authentication (slow math); symmetric encryption gives hardware-accelerated gigabit confidentiality + integrity (AEAD).",
      ar: "غير المتناظر يحل مشكلة توزيع المفاتيح وتوثيق الهوية عبر الشهادات، والمتناظر يؤمن سرعة نقل فائقة للبيانات الكثيفة (وتحقق ECDHE السرية الأمامية PFS)."
    }
  },

  // unit-net-security-sockets: 16 Qs across 2 sessions (8 + 8)
  {
    id: "V2-NET-059",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "Server Socket Sequence",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In POSIX TCP Socket programming, what exact system call sequence initializes a Listening Server socket to handle clients?",
      ar: "في برمجة مقابس POSIX TCP، ما الترتيب الدقيق لاستدعاءات النظام لتهيئة خادم يستقبل اتصالات العملاء؟"
    },
    correct: {
      en: "`socket() -> bind() -> listen() -> accept()`",
      ar: "`socket() -> bind() -> listen() -> accept()`"
    },
    distractors: [
      {
        en: "`accept() -> connect() -> socket() -> listen()`",
        ar: "`accept() -> connect() -> socket() -> listen()`"
      },
      {
        en: "`bind() -> socket() -> accept() -> listen()`",
        ar: "`bind() -> socket() -> accept() -> listen()`"
      },
      {
        en: "`socket() -> connect() -> write() -> close()`",
        ar: "`socket() -> connect() -> write() -> close()`"
      }
    ],
    explanation: {
      en: "Server creates a socket (`socket()`), attaches IP:Port (`bind()`), creates backlog queues (`listen()`), and pulls established clients (`accept()`). Clients just call `socket() -> connect()`!",
      ar: "ينشئ الخادم المقبس ثم يربطه بمنفذ ثم يفتح طابور الانتظار بـ `listen()` ثم يقبل كل اتصال بمقبس جديد عبر `accept()`."
    }
  },
  {
    id: "V2-NET-060",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "Accept Returns New FD",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does calling `accept(listen_fd, ...)` return a BRAND-NEW File Descriptor (`client_fd`) instead of communicating with the client on `listen_fd` directly?",
      ar: "لماذا يعيد استدعاء `accept(listen_fd, ...)` واصف ملف جديدا تماما (`client_fd`) بدلا من التحدث مع العميل على `listen_fd` نفسه؟"
    },
    correct: {
      en: "So `listen_fd` keeps accepting new clients concurrently while each `client_fd` handles one stream cleanly",
      ar: "ليبقى `listen_fd` متفرغا لاستقبال اتصالات جديدة بينما يخدم كل `client_fd` عميلا مستقلا"
    },
    distractors: [
      {
        en: "Because `listen_fd` automatically frees its IP port back to OS DHCP pools immediately after the first packet",
        ar: "لأن `listen_fd` يحرر منفذه تلقائيا نحو تجمع DHCP بعد الحزمة الأولى"
      },
      {
        en: "Because POSIX prohibits writing ASCII text characters on file descriptors numbered below 1024",
        ar: "لأن معيار POSIX يمنع كتابة محارف ASCII على واصفات الملفات الأقل من 1024"
      },
      {
        en: "So the kernel switches `client_fd` down to UDP datagrams avoiding TCP congestion timers",
        ar: "كي تحول النواة `client_fd` إلى رزم UDP متجاوزة مؤقتات ازدحام TCP"
      }
    ],
    explanation: {
      en: "Separating the passive listening socket from per-client connected sockets allows concurrent request handling across thousands of connections.",
      ar: "فصل مقبس الاستماع العام عن مقبس الجلسة الفردية هو أساس قدرة الخوادم على خدمة آلاف المستخدمين في وقت واحد على منفذ واحد."
    }
  },
  {
    id: "V2-NET-061",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "TCP Partial Reads & Framing",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Client calls `send(fd, msg, 1000, 0)` ONCE over a TCP socket. Server calls `recv(client_fd, buf, 1000, 0)`. What assumption causes a notorious bug?",
      ar: "يستدعي العميل `send(fd, msg, 1000, 0)` مرة واحدة عبر TCP، ويستدعي الخادم `recv(client_fd, buf, 1000, 0)`. ما الافتراض الخاطئ الشائع الذي يسبب خللا؟"
    },
    correct: {
      en: "TCP streams raw bytes (may split/merge); app protocols need lengths/delimiters",
      ar: "TCP سيل بايتات بلا حدود (يقطع أو يدمج الرسائل)؛ فيلزم تأطير واضح بالطول أو الفاصل"
    },
    distractors: [
      {
        en: "TCP sockets transparently encrypt integer sequences above 1000 bytes via TLS ignoring headers",
        ar: "تشفر مقابس TCP الأعداد الأكبر من 1000 بايت تلقائيا بـ TLS متجاوزة حاجة أي تأطير أو ترويسات"
      },
      {
        en: "Assuming `recv()` blocks only after verifying database JSON schema constraints locally",
        ar: "افتراض أن `recv()` لا تتوقف إلا بعد فحص قيود مخطط JSON في قاعدة البيانات"
      },
      {
        en: "Assuming IP routers keep packet payloads inside contiguous stack frames automatically",
        ar: "افتراض أن الموجهات تضع الحمولات مباشرة داخل إطارات المكدس المتجاورة"
      }
    ],
    explanation: {
      en: "TCP offers a byte stream without message boundaries; real protocols use length prefixes or delimiters (`\\r\\n\\r\\n` in HTTP) and loop until complete!",
      ar: "في TCP لا علاقة بين عدد مرات `send()` وعدد مرات `recv()`؛ لذا يضيف التطبيق طول الرسالة أو فاصلا ويقرأ في حلقة."
    }
  },
  {
    id: "V2-NET-062",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "epoll / Multiplexing Scaling",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "To solve the 'C10K problem' (handling 50,000 mostly-idle WebSocket connections on one server), how do `epoll` / `kqueue` beat one-thread-per-client?",
      ar: "لحل مشكلة C10K (خدمة 50,000 اتصال معظمها ينتظر أحداثا)، كيف يتفوق `epoll` / `kqueue` على نموذج خيط-لكل-عميل؟"
    },
    correct: {
      en: "One event loop wakes strictly on kernel-ready sockets in O(ready), avoiding 50k threads and stack switches",
      ar: "حلقة أحداث تنام حتى إشعار النواة بالمقابس الجاهزة فقط بـ O(الجهوزية) بلا آلاف الخيوط"
    },
    distractors: [
      {
        en: "`epoll` converts blocking socket reads into spin-waiting loops consuming 100% CPU across every idle core",
        ar: "يحول `epoll` قراءات المقابس الحاجزة إلى حلقات دوران مشغولة تستهلك 100% من كل الأنوية"
      },
      {
        en: "`epoll` drops idle TCP connections automatically after 10 milliseconds conserving router DRAM tables",
        ar: "يسقط `epoll` اتصالات TCP الخاملة تلقائيا بعد 10 ميلي ثانية لتوفير ذاكرة الموجه"
      },
      {
        en: "One-thread-per-client runs in O(1) memory with zero scheduling context overhead up to 10 million sockets",
        ar: "نموذج خيط-لكل-عميل يستهلك ذاكرة ثابتة O(1) بلا أي عبء جدولة حتى 10 ملايين مقبس"
      }
    ],
    explanation: {
      en: "Even unlike legacy O(N) `select`/`poll` scanning every FD array, `epoll` registers interest once and returns ONLY active ready descriptors.",
      ar: "بفضل epoll/IOCP (المستخدمة في Nginx و Node.js/libuv) تخدم نواة قليلة الخيوط عشرات الآلاف من الاتصالات المتزامنة بكفاءة عالية."
    }
  },
  {
    id: "V2-NET-063",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "SYN Backlog & Listen",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What does the second integer argument `backlog` in `listen(listen_fd, backlog)` control inside the OS kernel?",
      ar: "في دالة `listen(listen_fd, backlog)`، فيمَ يتحكم المعامل الثاني `backlog` داخل نواة نظام التشغيل؟"
    },
    correct: {
      en: "Max queue size of completed TCP handshakes waiting for the app to call `accept()`",
      ar: "أقصى طول لطابور الاتصالات المكتملة المنتظرة استدعاء `accept()` من التطبيق"
    },
    distractors: [
      {
        en: "The maximum total megabytes any individual logged-in client is permitted to download per month",
        ar: "الحد الأقصى بالميغابايت المسموح لكل عميل مسجل بتحميله شهريا"
      },
      {
        en: "The exact number of DNS nameserver hops packets may cross before ICMP discards them",
        ar: "عدد قفزات خوادم DNS الدقيق المسموح بعبورها قبل إسقاط الحزم"
      },
      {
        en: "The lifetime in seconds before server sockets rotate RSA asymmetric certificate keys",
        ar: "مدة الصلاحية بالثواني قبل تدوير شهادات التشفير غير المتناظر"
      }
    ],
    explanation: {
      en: "The kernel buffers completed handshakes (Accept queue) up to `backlog`; once full, new bursts suffer dropped SYNs or resets until `accept()` drains it.",
      ar: "يحدد `backlog` سعة الانتظار لمن أتم المصافحة ولم يلتقطه التطبيق بعد؛ وزيادته مع سرعة `accept()` تمنع رفض الذروات المفاجئة."
    }
  },
  {
    id: "V2-NET-064",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "SO_REUSEADDR Option",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When restarting a backend server process rapidly on port `5058`, you encounter `EADDRINUSE`. Which socket option normally prevents restart delays caused by leftover `TIME_WAIT` sockets?",
      ar: "عند إعادة تشغيل خادم سريعا على المنفذ `5058` يظهر خطأ `EADDRINUSE`. أي خيار مقبس يعالج هذا التأخير الناتج عن بقايا حالة `TIME_WAIT`؟"
    },
    correct: {
      en: "`SO_REUSEADDR` set via `setsockopt()` before `bind()`",
      ar: "تفعيل خيار `SO_REUSEADDR` عبر `setsockopt()` قبل استدعاء `bind()`"
    },
    distractors: [
      {
        en: "`TCP_DROP_ALL_PACKETS` enabled on local loopback drivers via SSH",
        ar: "تفعيل خيار إسقاط الحزم على تعريف الحلقة المحلية"
      },
      {
        en: "Changing server port permanently every restart to an unprivileged DNS port 53",
        ar: "تغيير منفذ الخادم دائما عند كل تشغيل إلى منفذ DNS 53"
      },
      {
        en: "Disabling virtual memory page tables inside the server C/Node runtime",
        ar: "تعطيل جداول صفحات الذاكرة الافتراضية داخل بيئة تشغيل الخادم"
      }
    ],
    explanation: {
      en: "`SO_REUSEADDR` lets a freshly restarted daemon bind cleanly to a port even when prior client connections sit briefly in `TIME_WAIT`.",
      ar: "يسمح `SO_REUSEADDR` للخادم بإعادة ربط المنفذ فورا بعد إعادة التشغيل رغم بقاء اتصالات سابقة مسنة في `TIME_WAIT`."
    }
  },
  {
    id: "V2-NET-065",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "TCP Keepalive vs Nagle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do interactive SSH terminals and real-time games often disable Nagle's Algorithm using `TCP_NODELAY`?",
      ar: "لماذا تعطل الطرفيات التفاعلية SSH والألعاب الفورية خوارزمية ناغل (Nagle's Algorithm) بتفعيل `TCP_NODELAY`؟"
    },
    correct: {
      en: "Nagle delays small packets awaiting ACKs, pairing with Delayed ACK for 40-200ms lag",
      ar: "ناغل تؤخر الدفعات الصغيرة بانتظار ACK، ومع الإقرار المؤخر تضيف بطء 40-200ms محسوس"
    },
    distractors: [
      {
        en: "Nagle's algorithm compresses TCP port bytes inside UDP headers doubling Wi-Fi frame drop ratios",
        ar: "تضغط خوارزمية ناغل منافذ TCP داخل رزم UDP مما يضاعف معدلات فقدان الإطارات اللاسلكية"
      },
      {
        en: "`TCP_NODELAY` instructs internet switches to bypass TLS certificate checks for SSH speed",
        ar: "تأمر `TCP_NODELAY` مبدلات الإنترنت بتخطي فحص شهادات TLS لتسريع SSH"
      },
      {
        en: "Without `TCP_NODELAY`, Linux refuses sending any packets across IPv4 loopback routes",
        ar: "بدون `TCP_NODELAY` يرفض Linux إرسال أي حزم عبر المسار المحلي"
      }
    ],
    explanation: {
      en: "Nagle optimizes bandwidth by coalescing tiny writes (`send('a')`), which conflicts with Delayed ACK in low-latency RPC/SSH traffic -> `TCP_NODELAY` sends immediately.",
      ar: "ناغل مفيد لتجميع البايتات الصغيرة وتوفير الترويسات، لكنه يضر بزمن الاستجابة في التطبيقات التفاعلية والرسائل الفورية."
    }
  },
  {
    id: "V2-NET-066",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "Network Byte Order htons",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why must C socket code wrap port `80` in `htons(80)` before filling a `sockaddr_in` struct?",
      ar: "لماذا يجب تغليف المنفذ `80` بالدالة `htons(80)` في برمجة مقابس C قبل تمريره لبنية `sockaddr_in`؟"
    },
    correct: {
      en: "CPUs use Little-Endian whereas IP/TCP network packet headers demand Big-Endian order",
      ar: "المعالجات تخزن بترتيب Little-Endian بينما تشترط ترويسات الشبكة القياسية Big-Endian"
    },
    distractors: [
      {
        en: "`htons()` hashes outgoing port digits via SHA-256 so sniffers cannot recognize destination servers",
        ar: "تشفر دالة `htons()` أرقام المنافذ بخوارزمية التجزئة SHA-256 لحجب وجهة الاتصال عن المتطفلين"
      },
      {
        en: "`htons()` multiplies port integers by 1000 matching millisecond kernel scheduler quanta",
        ar: "تضرب `htons()` رقم المنفذ في 1000 ليطابق شطر زمن مجدول النواة"
      },
      {
        en: "Without `htons()`, C compilers automatically translate port 80 into HTTP string labels",
        ar: "بدون `htons()` يحول المترجم الرقم 80 تلقائيا إلى سلسلة نصية HTTP"
      }
    ],
    explanation: {
      en: "`80` in little-endian `[0x50, 0x00]` would be misread by big-endian TCP routers as `0x5000` (port `20480`) without `htons`!",
      ar: "دون `htons` سيُقرأ البايتان المعكوسان لـ 80 (`0x5000`) كمنفذ `20480` على الشبكة."
    }
  },

  // sess-net-firewalls-vpn-attacks (8)
  {
    id: "V2-NET-067",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "Stateless vs Stateful Firewall",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What threat slips past a naive Stateless Packet Filter (`allow src port 443`) that a Stateful Inspection Firewall reliably blocks?",
      ar: "ما التهديد الذي يمر عبر جدار حماية عديم الحالة ساذج (`اسمح للمصدر بمنفذ 443`) بينما يحجبه جدار الحماية المراقب للحالة (Stateful Firewall)؟"
    },
    correct: {
      en: "Unsolicited packets spoofing source port 443 when no local outbound flow opened",
      ar: "حزم واردة تنتحل منفذ مصدر 443 كأنها ردود دون وجود أي اتصال صادر مفتوح نحوها"
    },
    distractors: [
      {
        en: "Gradual optical Ethernet cable wear causing physical Layer-2 CRC FCS bit mismatches along fiber spans",
        ar: "تآكل الكابل البصري المادي المسبب لأخطاء فحص الإطارات CRC في الطبقة الثانية عبر الألياف"
      },
      {
        en: "OS local heap buffer overflows caused purely inside offline C++ command-line utilities",
        ar: "فيضانات الذاكرة المحلية داخل أدوات سطر أوامر غير متصلة بالشبكة"
      },
      {
        en: "Multiple users clicking legitimate bookmarks simultaneously over encrypted TLS handshakes",
        ar: "نقر عدة مستخدمين على روابط شرعية بالتزامن عبر مصافحات TLS"
      }
    ],
    explanation: {
      en: "Stateful firewalls track live connection tables (`SYN -> ESTABLISHED`) and only admit inbound traffic belonging to verified established sessions.",
      ar: "يراقب Stateful Firewall جدول الجلسات النشطة ولا يمرر إلا الردود المنتمية لاتصال فتحه الداخل بالفعل أو المنافذ المعلنة صراحة."
    }
  },
  {
    id: "V2-NET-068",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "SYN Flood & SYN Cookies",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does a 'SYN Flood' DoS attack exhaust a server, and how do 'SYN Cookies' neutralize it cleanly?",
      ar: "كيف يستنزف هجوم إغراق SYN (`SYN Flood`) الخادم، وكيف تحبطه تقنية `SYN Cookies` بفعالية؟"
    },
    correct: {
      en: "SYN floods fill half-open slots; SYN Cookies encode state in ISN without using RAM",
      ar: "هجوم SYN يملأ الطابور؛ تشفر SYN Cookies الحالة بالرقم التسلسلي بلا حجز ذاكرة حتى ACK"
    },
    distractors: [
      {
        en: "SYN Cookies permanently firewall every remote IPv4 client whose network latency tops 50ms RTT",
        ar: "تحظر خوادم SYN Cookies نهائيا كل عنوان عميل يتجاوز زمن استجابته خمسين ميلي ثانية"
      },
      {
        en: "SYN Floods target browser HTML cookies locally via SQL injection payloads on port 80",
        ar: "يستهدف إغراق SYN ملفات ارتباط المتصفح محليا عبر حقن SQL على المنفذ 80"
      },
      {
        en: "Servers avoid half-open states by switching immediately to stateless ICMP pings after every TLS check",
        ar: "تتجنب الخوادم الحالة نصف المفتوحة بالتحول الفوري إلى رسائل ICMP بعد كل فحص TLS"
      }
    ],
    explanation: {
      en: "With SYN Cookies enabled, fake spoofed SYNs fail to return the 3rd ACK and consume ZERO half-open TCB state RAM on the server!",
      ar: "الحزم المنتحلة لا تكمل الخطوة الثالثة، وبتأجيل حجز ذاكرة الاتصال عبر SYN Cookies لا ينفد طابور الخادم أبدا."
    }
  },
  {
    id: "V2-NET-069",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "VPN Encapsulation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a VPN (IPsec Tunnel Mode / WireGuard / OpenVPN) protect an entire IP packet sent from a remote laptop to a corporate intranet across hostile public Wi-Fi?",
      ar: "كيف تحمي الشبكة الافتراضية الخاصة (VPN مثل WireGuard أو IPsec) كامل حزمة IP المرسلة من جهاز بعيد عبر شبكة عامة غير آمنة؟"
    },
    correct: {
      en: "Encrypts the entire inner IP packet (data + private header) inside an outer datagram to the VPN peer",
      ar: "تشفّر كامل الحزمة الأصلية بالداخل وتغلفها داخل حزمة خارجية موثقة إلى بوابة VPN"
    },
    distractors: [
      {
        en: "It asks public ISP routers along the internet to skip storing Ethernet frames inside hardware switches",
        ar: "تطلب من موجهات الإنترنت العامة تجاهل تخزين إطارات الإيثرنت"
      },
      {
        en: "It deletes local OS MAC tables so Wi-Fi access points broadcast packets globally without encryption",
        ar: "تحذف جداول MAC المحلية كي تبث نقاط الواي فاي الحزم عالميا بلا تشفير"
      },
      {
        en: "It translates HTTP URLs into static port 80 ASCII messages readable strictly by enterprise browsers",
        ar: "تحول روابط HTTP إلى رسائل نصية على المنفذ 80 مقروءة بمتصفحات الشركات فقط"
      }
    ],
    explanation: {
      en: "VPN creates a virtual encrypted network tunnel interface; public ISPs only see outer encrypted traffic between your laptop and the VPN gateway.",
      ar: "يبني النفق المشفر قناة خاصة عابرة للإنترنت العام فلا يكشف مزود الخدمة سوى حزم مشفرة متبادلة مع بوابة الشركة."
    }
  },
  {
    id: "V2-NET-070",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "UDP Amplification DDoS",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why are connectionless UDP services (open DNS resolvers, NTP, Memcached) prime targets for Reflective Amplification DDoS attacks?",
      ar: "لماذا تستغل خدمات UDP عديمة الاتصال (مثل DNS المفتوح و NTP) في هجمات الحرمان التضخيمية الانعكاسية (Reflective Amplification DDoS)؟"
    },
    correct: {
      en: "Connectionless UDP lets attackers spoof victim IP in tiny queries triggering giant replies onto victim",
      ar: "UDP بلا مصافحة فيزور المهاجم IP الضحية بطلب صغير لتنعكس نحوه ردود ضخمة متضاعفة"
    },
    distractors: [
      {
        en: "UDP enforces strict cryptographic signatures across all BGP autonomous systems automatically",
        ar: "يفرض UDP تواقيع تشفيرية صارمة عبر جميع الأنظمة المستقلة تلقائيا"
      },
      {
        en: "Small TCP SYN handshakes naturally force remote DNS servers to transmit 50x multi-megabyte HTML files",
        ar: "تجبر مصافحة TCP البسيطة خوادم DNS على إرسال ملفات HTML متعددة الميغابايت"
      },
      {
        en: "UDP sockets automatically open Kernel Mode backdoors granting root access onto public switches",
        ar: "تفتح مقابس UDP أبوابا خلفية في وضع النواة تمنح صلاحيات الجذر على المبدلات"
      }
    ],
    explanation: {
      en: "Because TCP verifies source IP reachability in the 3-way handshake, TCP blocks blind reflection; stateless UDP + BCP-38 source filtering prevents spoofing.",
      ar: "غياب المصافحة في UDP يسمح بتزوير عنوان المصدر وتضخيم حجم الرد الموجه للضحية عشرات المرات؛ وتمنعه تصفية المصدر (BCP 38) وحدود المعدل."
    }
  },
  {
    id: "V2-NET-071",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "DMZ & Defense in Depth",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What security architecture motivates placing public web/mail servers inside a DMZ (Demilitarized Zone) separated from internal DB subnets?",
      ar: "ما المنطق الأمني وراء وضع خوادم الويب والبريد العامة في منطقة منزوعة السلاح (DMZ) معزولة عن شبكة قواعد البيانات الداخلية؟"
    },
    correct: {
      en: "Compromised public servers are boxed inside DMZ rules blocking lateral movement into internal DBs",
      ar: "عند اختراق خادم عام تمنع جدران DMZ تسلل المهاجم نحو قواعد البيانات الداخلية الحساسة"
    },
    distractors: [
      {
        en: "DMZ servers shut down TLS encryption altogether to improve response times for external mobile browsers",
        ar: "تعطل خوادم DMZ تشفير TLS كليا لتحسين زمن استجابة متصفحات الهواتف"
      },
      {
        en: "Placing databases inside public DMZs lets external clients run raw SQL backups freely",
        ar: "وضع قواعد البيانات في DMZ يتيح للعملاء الخارجيين سحب نسخ SQL بحرية"
      },
      {
        en: "DMZ switches erase ARP tables continuously blocking any legitimate external HTTPS traffic cleanly",
        ar: "تمسح مبدلات DMZ جداول ARP باستمرار مانعة كل حركة HTTPS الخارجية المشروعة"
      }
    ],
    explanation: {
      en: "Defense in depth: front-end tiers sit in DMZ accepting public `:443`, while internal DB subnets accept ONLY specific app-port traffic from DMZ hosts.",
      ar: "تقسيم الشبكة (Network Segmentation) يعزل الواجهة العامة بحيث لا تمنح سيطرتها وصولا مفتوحا لباقي الأنظمة الداخلية."
    }
  },
  {
    id: "V2-NET-072",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "WAF vs Network Firewall",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does a Layer-3/4 Network Firewall allow an SQL Injection or XSS attack (`GET /login?user=' OR 1=1--`) straight through port 443 unless a Layer-7 WAF inspects it?",
      ar: "لماذا يمرر جدار الحماية الشبكي (Layer 3/4) هجوم حقن SQL أو XSS القادم على المنفذ 443 ما لم يفحصه جدار تطبيقات ويب (WAF L7)؟"
    },
    correct: {
      en: "Port 443 TCP looks clean at L3/4; catching SQLi inside encrypted HTTP bodies demands L7 awareness + prepared SQL",
      ar: "منفذ 443 يبدو سليما بالطبقات 3/4؛ يتطلب الفحص رؤية الطبقة 7 مع استعلامات معلمة"
    },
    distractors: [
      {
        en: "Network firewalls automatically execute `SELECT *` queries against incoming packets crashing SQL parsers",
        ar: "تنفذ جدران الشبكة استعلامات SQL تلقائيا على الحزم الواردة فتتعطل محللاتها"
      },
      {
        en: "WAF appliances inspect Ethernet MAC hardware checksums replacing database parameterized queries",
        ar: "تفحص أجهزة WAF مجاميع Ethernet العتادية مستغنية عن الاستعلامات المعلمة"
      },
      {
        en: "SQL injection packets arrive exclusively over UDP port 53 forcing routers to open firewall ports",
        ar: "تصل حزم حقن SQL حصرا عبر منفذ UDP 53 مجبرة الموجهات على فتح المنافذ"
      }
    ],
    explanation: {
      en: "L3/L4 firewalls check IPs and ports only. Layer-7 WAFs inspect decrypted HTTP payloads, while Parameterized Queries/Prepared Statements provide root-cause SQLi immunity.",
      ar: "جدار الشبكة يرى المنفذ والمصدر فقط، أما WAF فيفحص محتوى HTTP؛ ومع ذلك تبقى الاستعلامات المعلمة الدفاع الجذري الحقيقي ضد SQL Injection."
    }
  },
  {
    id: "V2-NET-073",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "DNSSEC Origin Auth",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What exact vulnerability does DNSSEC mitigate that standard plain DNS leaves open (e.g., Kaminsky cache poisoning)?",
      ar: "ما الثغرة المحددة التي يعالجها بروتوكول DNSSEC مقارنة بـ DNS التقليدي العادي (مثل تسميم كاش DNS)؟"
    },
    correct: {
      en: "Cryptographically signs DNS records so resolvers detect forged IP mappings (integrity, not secrecy)",
      ar: "يوقع DNSSEC السجلات تشفيريا لكشف أي تزوير في عنوان IP المرجع (السلامة لا السرية)"
    },
    distractors: [
      {
        en: "DNSSEC hides which websites users visit from local ISP switches by compressing UDP packets",
        ar: "يخفي DNSSEC أسماء المواقع التي يزورها المستخدم عن المزود عبر ضغط رزم UDP"
      },
      {
        en: "DNSSEC speeds up BGP Autonomous System updates across ocean routers without encryption",
        ar: "يسرع DNSSEC تحديثات أنظمة BGP عبر موجهات المحيطات دون أي تشفير"
      },
      {
        en: "DNSSEC blocks SYN floods on web port 443 using hardware Ethernet switch VLAN tagging",
        ar: "يحجب DNSSEC إغراق SYN على المنفذ 443 باستخدام وسوم VLAN في المبدلات"
      }
    ],
    explanation: {
      en: "DNSSEC guarantees integrity/authenticity via cryptographic signatures (DoH/DoT encrypts the query path itself for privacy!).",
      ar: "يثبت DNSSEC أن السجل أصلي ولم يُزور؛ بينما يتولى DoH و DoT تشفير الاستعلام نفسه لحماية الخصوصية من المراقبة."
    }
  },
  {
    id: "V2-NET-074",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "TLS Mutual Authentication mTLS",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Microservices and Zero-Trust internal architectures, what distinguishes Mutual TLS (mTLS) from ordinary browser HTTPS?",
      ar: "في معمارية الخدمات المصغرة وثقة الصفر (Zero-Trust)، ما الذي يميز TLS المتبادل (mTLS) عن HTTPS المعتاد في المتصفح؟"
    },
    correct: {
      en: "Mutual trust: server presents its X.509 cert AND client service proves identity via client cert too!",
      ar: "مصادقة متبادلة: يقدم الخادم شهادته والعميل أيضا يثبت هويته بشهادة عميل خاصة به"
    },
    distractors: [
      {
        en: "mTLS drops encryption altogether inside corporate datacenters relying on unencrypted Layer-2 ARP headers",
        ar: "يلغي mTLS التشفير كليا داخل مراكز البيانات معتمدا على ترويسات ARP غير المشفرة"
      },
      {
        en: "mTLS forces servers to share one identical universal symmetric AES password across every public browser",
        ar: "يجبر mTLS الخوادم على مشاركة كلمة مرور AES واحدة عامة مع كل متصفحات الإنترنت"
      },
      {
        en: "mTLS switches HTTP JSON responses onto UDP stateless ports bypassing TCP congestion windows",
        ar: "ينقل mTLS استجابات JSON إلى منافذ UDP متجاوزا نوافذ ازدحام TCP"
      }
    ],
    explanation: {
      en: "Standard HTTPS proves server identity to browsers; mTLS verifies BOTH workloads cryptographically inside service meshes regardless of network IP.",
      ar: "في HTTPS العادي يتأكد المتصفح من هوية الخادم فقط؛ أما في mTLS فيتأكد كل ميكروسرفيس من هوية الآخر بالشهادات الرقمية."
    }
  }
];

export const NET_V2_BUNDLE = buildScopedQuestions(NET_SPECS);
