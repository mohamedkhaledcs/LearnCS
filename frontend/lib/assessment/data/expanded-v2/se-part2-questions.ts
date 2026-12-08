import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SE_PART2_SPECS: ScopedQuestionSpec[] = [
  // unit-system-design: 20 Qs across 4 sessions (5 + 5 + 5 + 5)
  {
    id: "V2-SYS-001",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "Vertical vs Horizontal Scaling",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do high-traffic internet services prefer Horizontal Scaling (adding more stateless nodes behind a Load Balancer) once beyond early startup scale?",
      ar: "لماذا تفضل خدمات الإنترنت عالية الضغط التوسع الأفقي (Horizontal Scaling عبر إضافة خوادم عديمة الحالة خلف موازن أحمال) بعد المراحل الأولى؟"
    },
    correct: {
      en: "Vertical scaling hits hardware caps & SPoF risk; horizontal scales out cleanly",
      ar: "العمودي يصطدم بسقف العتاد ونقطة الفشل الوحيدة؛ والأفقي يتوسع ويتحمل الأعطال"
    },
    distractors: [
      {
        en: "Vertical scaling prohibits upgrading physical server DRAM above 8 gigabytes inside Linux kernels",
        ar: "يمنع التوسع العمودي ترقية ذاكرة الخادم العشوائية RAM فوق 8 غيغابايت في أنوية Linux"
      },
      {
        en: "Horizontal nodes automatically bypass TLS certificates eliminating HTTPS encryption costs",
        ar: "تتجاوز العقد الأفقية شهادات TLS تلقائيا ملغية كلفة التشفير"
      },
      {
        en: "Adding more servers eliminates the need for stateless authentication tokens or shared caches",
        ar: "إضافة المزيد من الخوادم يلغي الحاجة لرموز المصادقة عديمة الحالة"
      }
    ],
    explanation: {
      en: "One mega-box can go down cleanly during kernel reboots or power trips; horizontal stateless pools give high availability + linear elasticity (provided DB/session state isn't pinned in server RAM!).",
      ar: "يتطلب التوسع الأفقي خوادم تطبيقات عديمة الحالة (Stateless) مع حفظ الجلسات في Redis أو JWT كي يخدم أي خادم أي طلب."
    }
  },
  {
    id: "V2-SYS-002",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "L4 vs L7 Load Balancers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When routing HTTP API traffic, what can an L7 Application Load Balancer (Nginx/Envoy/ALB) inspect and do that a pure L4 Transport Load Balancer cannot?",
      ar: "عند توجيه حركة HTTP API، ما الذي يستطيع موازن الأحمال L7 (مثل Nginx/Envoy) فحصه وفعله ولا يقدر عليه موازن L4 الخالص؟"
    },
    correct: {
      en: "Inspect URL/Host/cookies, terminate TLS, and apply path routing & rate limits",
      ar: "فحص المسار والترويسات وإنهاء تشفير TLS وتوجيه الطلبات وتحديد المعدل لكل مسار"
    },
    distractors: [
      {
        en: "Forward packets purely using raw IP/TCP port tuples cleanly without decrypting HTTPS TLS handshakes",
        ar: "توجيه الحزم عبر أرقام IP والمنفذ فقط دون فك تشفير مصافحات TLS أو فحص الترويسات مطلقا"
      },
      {
        en: "Modify Ethernet physical optical wavelengths straight inside ISP switching cables",
        ar: "تعديل الأطوال الموجية الضوئية مباشرة داخل كوابل المزود"
      },
      {
        en: "Bypass DNS hostname caching completely inside client home routers globally",
        ar: "تجاوز كاش DNS تماما داخل موجهات المنازل حول العالم"
      }
    ],
    explanation: {
      en: "L4 forwards raw TCP packets quickly by IP:Port; L7 terminates TLS/HTTP to make smart content-based routing, header injection, and canary splits.",
      ar: "يعمل L4 على رزم TCP بسرعة فائقة دون فتح المحتوى، بينما يفهم L7 لغة HTTP لإدارة المسارات والشهادات والحماية."
    }
  },
  {
    id: "V2-SYS-003",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "Consistent Hashing Benefit",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A distributed cache uses `server = hash(key) % N`. When cluster size grows `N: 10 -> 11`, almost ~90% of cached keys miss! How does Consistent Hashing fix this?",
      ar: "يوزع كاش موزع المفاتيح بـ `hash(key) % N`. عند زيادة العقد من 10 إلى 11 يفشل قرابة 90% من المفاتيح! كيف يحل التجزئة المتسق (Consistent Hashing) هذا؟"
    },
    correct: {
      en: "Hash ring maps servers & keys, moving only ~`1/N` keys when one node adds/drops",
      ar: "الحلقة تربط الخوادم والمفاتيح، فلا ينتقل عند تغير عقدة إلا نحو `1/N` من المفاتيح"
    },
    distractors: [
      {
        en: "Consistent hashing permanently locks cluster node capacity to ten servers disallowing elastic scaling",
        ar: "تقيّد التجزئة المتسقة سعة العنقود عند عشرة خوادم ثابتة مانعة إضافة أو حذف العقد سحابيا"
      },
      {
        en: "It duplicates 100% of every cache record simultaneously across all 11 cluster nodes always",
        ar: "ينسخ 100% من كل بيانات الكاش متزامنا على الخوادم الـ 11 كلها دائما"
      },
      {
        en: "It drops TCP keepalive checks so misses silently return stale disk reads indefinitely",
        ar: "يزيل فحوصات الاتصال فتعود الإخفاقات بقيم قديمة للأبد"
      }
    ],
    explanation: {
      en: "Hash ring + virtual nodes balances load evenly and slashes cache invalidation storms (`K/N` remapped instead of `K*(N-1)/N`).",
      ar: "تقلص الحلقة الدائرية أثر تغيير عدد الخوادم للحد النظري الأدنى (~1/N) وتمنع عاصفة ضرب قاعدة البيانات عند التوسع."
    }
  },
  {
    id: "V2-SYS-004",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "Least Connections vs Round Robin",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Your API serves both fast `10 ms` profile checks AND slow `4 s` PDF report generation endpoints. Why does Least-Connections load balancing beat plain Round-Robin?",
      ar: "يخدم API طلبات سريعة (10 ms) مع أخرى ثقيلة لتوليد PDF تستغرق 4 ثوان. لماذا يتفوق توزيع أقل اتصالات (Least-Connections) على Round-Robin؟"
    },
    correct: {
      en: "Round-Robin piles heavy 4s requests on one node; Least-Connections picks free ones",
      ar: "Round-Robin يكدّس المهام البطيئة بخادم مزدحم؛ أقل اتصالات يختار الأفرغ فعليا"
    },
    distractors: [
      {
        en: "Round-Robin load balancers immediately crash network TCP sockets once connections surpass core count",
        ar: "موازن Round-Robin يُسقط مقابس شبكة TCP فورا بمجرد تجاوز عدد الطلبات عدد أنوية المعالج"
      },
      {
        en: "Least-Connections stores PDF binaries directly inside client browser cookies automatically",
        ar: "يخزن أقل اتصالات ملفات PDF تلقائيا داخل ملفات ارتباط المتصفح"
      },
      {
        en: "Least-Connections encrypts TCP payloads twice saving backend CPU processing cycles",
        ar: "يشفر أقل اتصالات حمولات TCP مرتين موفرا دورات المعالج"
      }
    ],
    explanation: {
      en: "Heterogeneous request durations create hot spots under blind Round-Robin; Least-Connections (or Power-of-Two-Choices) balances active workload evenly.",
      ar: "تباين أزمنة المعالجة يربك التناوب الأعمى؛ لذا يفضل تتبع الطوابير والاتصالات النشطة لتوزيع الحمل الحقيقي."
    }
  },
  {
    id: "V2-SYS-005",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "Health Checks & Graceful Shutdown",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How do Active Load Balancer Health Checks + `SIGTERM` Graceful Drain prevent dropped 502 errors during zero-downtime rolling deployments?",
      ar: "كيف تمنع فحوصات الصحة (Health Checks) والإغلاق الهادئ (`SIGTERM` Drain) حدوث أخطاء 502 عند تحديث الخوادم دون توقف؟"
    },
    correct: {
      en: "LB stops routing new calls to node, lets in-flight HTTP calls complete cleanly, then terminates pod",
      ar: "يزيل الموازن العقدة من الطلبات الجديدة وينتظر إتمام الطلبات الجارية قبل إيقاف الحاوية"
    },
    distractors: [
      {
        en: "Send immediate `SIGKILL` during peak traffic so browsers automatically pay retry fees cleanly",
        ar: "إرسال قتل فوري `SIGKILL` وسط الذروة لتتولى المتصفحات إعادة المحاولة"
      },
      {
        en: "Return HTTP 200 on `/health` even when DB connection pools are crashed and dead",
        ar: "إرجاع حالة 200 على نقطة الفحص حتى عندما تكون اتصالات قاعدة البيانات مقطوعة"
      },
      {
        en: "Flush browser cookies globally forcing every active learner to log in again",
        ar: "مسح كل جلسات المستخدمين لإجبارهم على تسجيل الدخول مجددا"
      }
    ],
    explanation: {
      en: "Readiness checks keep broken/booting pods out of rotation; graceful draining stops slicing active user requests mid-checkout.",
      ar: "التكامل بين Readiness Probe وتفريغ الاتصالات الحية يمنح المستخدمين تجربة مستمرة بلا انقطاع خلال النشر المتدحرج."
    }
  },

  // sess-sys-caching-cdn (5)
  {
    id: "V2-SYS-006",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "Cache-Aside vs Write-Through",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In backend applications using Redis/Memcached + PostgreSQL, what flow defines the classic 'Cache-Aside (Lazy Loading)' read pattern?",
      ar: "في تطبيقات الخادم التي تجمع Redis و PostgreSQL، ما التدفق الصحيح لنمط القراءة 'Cache-Aside (التحميل الكسول)'؟"
    },
    correct: {
      en: "Check Cache first -> return on Hit; on Miss read DB, store in Cache with TTL, then return response",
      ar: "فحص الكاش أولا -> الرد عند الإصابة؛ وعند الإخفاق قراءة القاعدة وحفظه بالكاش مع TTL والرد"
    },
    distractors: [
      {
        en: "Cache sits inline and automatically issues raw SQL queries without the application knowing",
        ar: "يقف الكاش في المقدمة ويصدر استعلامات SQL وحده دون علم التطبيق"
      },
      {
        en: "Every SQL `SELECT` is pushed twice synchronously to two caches ignoring reads altogether",
        ar: "تدفع كل عملية استعلام إلى مخبأين تزامنيا مع تجاهل القراءة"
      },
      {
        en: "Application writes straight into Cache never storing persistent state on SSD databases at all",
        ar: "يكتب التطبيق في الكاش فقط ولا يحفظ البيانات الدائمة في قاعدة البيانات نهائيا"
      }
    ],
    explanation: {
      en: "Cache-Aside caches only actually requested hot data and gracefully survives Redis restarts (falling back to DB misses) at the risk of brief initial miss latency.",
      ar: "يخزن هذا النمط البيانات الساخنة المطلوبة فعليا فقط ويتعافى تلقائيا عند تفريغ الكاش مع الحذر من تزامن البطلات عند التعديل."
    }
  },
  {
    id: "V2-SYS-007",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "Cache Stampede / Thundering Herd",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "At midnight a viral homepage cache key expires (`TTL=0`), and 20,000 concurrent requests miss at the exact same millisecond, hammering the DB to death. What is this called and how is it prevented?",
      ar: "عند منتصف الليل انتهت مدة صلاحية مفتاح كاش للصفحة الرئيسية، فاندفع 20,000 طلب متزامن في نفس الميلي ثانية نحو قاعدة البيانات وأسقطاها! ما اسم هذه الظاهرة وكيف تمنع؟"
    },
    correct: {
      en: "Cache Stampede; stop via single-flight locks, TTL jitter, or proactive refresh",
      ar: "تدافع الكاش (Stampede)؛ وتمنع بأقفال Singleflight وعشوائية TTL والتحديث المسبق"
    },
    distractors: [
      {
        en: "Belady Thrashing; resolved cleanly by disabling Redis expiration TTL across every object permanently",
        ar: "تخبط بيلادي؛ ويُحل بإلغاء مهل الانتهاء TTL داخل Redis نهائيا لتبقى المفاتيح ثابتة للأبد"
      },
      {
        en: "Write Amplification; solved by switching primary DB queries into unindexed sequential scans",
        ar: "تضخم الكتابة؛ ويحل بتحويل كل الاستعلامات إلى مسح تسلسلي بلا فهارس"
      },
      {
        en: "ARP Poisoning; mitigated strictly inside local browser CSS styling spreadsheets",
        ar: "تسميم ARP؛ ويعالج داخل تنسيقات CSS في المتصفح"
      }
    ],
    explanation: {
      en: "Singleflight / distributed mutex ensures ONLY ONE worker recomputes the expired cache value while 19,999 siblings await or read slightly stale SWR value.",
      ar: "آلية Singleflight تمنع إعادة حساب نفس البيانات آلاف المرات بالتوازي؛ يعمل عامل واحد فقط ويستفيد الجميع من نتيجته."
    }
  },
  {
    id: "V2-SYS-008",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "CDN Edge Caching & Immutable Assets",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do Next.js and Vite embed content hashes into static bundle URLs (e.g., `/static/app.8f91c2.js`) alongside `Cache-Control: public, max-age=31536000, immutable` on CDNs?",
      ar: "لماذا تدمج أدوات البناء الحديثة بصمة محتوى في أسماء الملفات الثابتة (`/static/app.8f91c2.js`) مع ترويسة `Cache-Control: public, max-age=31536000, immutable` على CDN؟"
    },
    correct: {
      en: "Cache assets 1 year safely: any code edit flips the filename hash forcing updates",
      ar: "تخزين الملفات عاما كاملا بالكاش بأمان لأن أي تعديل يغير البصمة ويجلب الجديد"
    },
    distractors: [
      {
        en: "Random hex filename hashes cryptographically encrypt client JavaScript files hiding network source code",
        ar: "تشفر البصمات السداسية كود JavaScript في المتصفح مانعة المطورين من قراءته عبر الشبكة"
      },
      {
        en: "CDNs automatically convert SQL queries inside `/static/` paths into client-side HTML pages",
        ar: "تحول شبكات CDN استعلامات SQL داخل المسار الثابت إلى صفحات HTML"
      },
      {
        en: "Disabling hash URLs speeds up browser downloads whenever edge nodes purge caches hourly",
        ar: "إزالة البصمة تسرع التحميل عندما يمسح CDN ذاكرته كل ساعة"
      }
    ],
    explanation: {
      en: "Content-hashed filenames ('cache busting') + `immutable` solve the hardest caching problem cleanly: max edge caching for JS/CSS/images paired with instant updates!",
      ar: "هذا النمط يجمع أقصى مدة تخزين ممكنة مع التحديث الفوري بلا مشاكل عدم تطابق الملفات عند النشر."
    }
  },
  {
    id: "V2-SYS-009",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "Cache Penetration Bloom Filter",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Attackers flood `/users/nonexistent-99999999` with millions of random fake IDs. Every miss hits Redis (`null`), skips caching, and strikes PostgreSQL! What two defenses defeat Cache Penetration?",
      ar: "يغرق مهاجمون `/users/fake-id-999999` بملايين المعرفات الوهمية؛ فيخفق الكاش وتصل كل الضربات إلى PostgreSQL! ما الدفاعان الفعالان ضد 'اختراق الكاش' (Cache Penetration)؟"
    },
    correct: {
      en: "Short-TTL Negative Caching + an O(1) Bloom Filter rejecting invalid IDs early",
      ar: "تخزين سلبي مؤقت لـ `غير موجود` مع مرشح بلوم Bloom Filter يرفض المعرفات الوهمية مبكرا"
    },
    distractors: [
      {
        en: "Delete PostgreSQL B-Tree primary keys on `users(id)` so sequential table sweeps match throughput",
        ar: "حذف الفهارس الأساسية من جدول المستخدمين لتعمل استعلامات البحث بالمسح المتسلسل المتساوي دائما"
      },
      {
        en: "Store every rejected key permanently for 50 years inside unindexed CSV log directories",
        ar: "حفظ كل مفتاح وهمي لمدة 50 سنة داخل ملفات نصية غير مفهرسة"
      },
      {
        en: "Set Redis eviction policy to `noeviction` causing API server 500 crashes upon memory limits",
        ar: "ضبط سياسة الإزالة على عدم الحذف لتسقط الطلبات بخطأ 500 عند الامتلاء"
      }
    ],
    explanation: {
      en: "Bloom filter guarantees zero false negatives (if it says 'definitely not in DB', drop fast!); short negative cache catches repeat misses without polluting long-term RAM.",
      ar: "مرشح بلوم يصد عشرات الآلاف من الطلبات العشوائية الوهمية ببضع ميغابايتات في الذاكرة، والتخزين السلبي القصير يحمي القاعدة من تكرار نفس المفتاح."
    }
  },
  {
    id: "V2-SYS-010",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "Cache Eviction & Write-Behind Risk",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What data durability hazard comes with Write-Back (Write-Behind) caching - where apps ACK updates after writing ONLY to Redis and flush asynchronously to DB later?",
      ar: "ما خطر فقدان البيانات المصاحب لنمط الكتابة المؤجلة (Write-Back/Write-Behind Caching) حيث يؤكد الخادم النجاح بعد الكتابة في Redis فقط؟"
    },
    correct: {
      en: "Fast writes, EXCEPT a cache crash before flushing loses acknowledged mutations permanently!",
      ar: "سرعة كتابة عالية، لكن عطل الكاش قبل التفريغ يضيع التعديلات المؤكدة للعميل للأبد"
    },
    distractors: [
      {
        en: "Write-Behind enforces synchronous 2-phase locks making single writes slower than tape drives",
        ar: "تفرض الكتابة المؤجلة أقفالا تزامنية تبطئ كل كتابة أكثر من الأشرطة المغناطيسية"
      },
      {
        en: "Write-Behind automatically clears browser HTTPS TLS keys across user mobile tabs",
        ar: "تمسح الكتابة المؤجلة مفاتيح HTTPS TLS في متصفحات العملاء تلقائيا"
      },
      {
        en: "PostgreSQL refuses accepting batched SQL inserts generated asynchronously by background queues",
        ar: "يرفض PostgreSQL قبول عمليات الإدخال المجمعة في الخلفية"
      }
    ],
    explanation: {
      en: "Great for high-volume non-fatal counters (views, telemetry); dangerous for financial balances/payments unless durable WAL/replication backs it up.",
      ar: "ممتاز لعدادات المشاهدات والإحصائيات التي تقبل فقدان ثوانٍ عند الكوارث؛ وخطير للأرصدة المالية إلا بسجلات متينة متكررة."
    }
  },

  // sess-sys-sharding-cap (5)
  {
    id: "V2-SYS-011",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Read Replicas vs Sharding",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Your primary PostgreSQL DB saturates on 95% heavy `SELECT` traffic, while total dataset size is a modest 20 GB. Should you add Read Replicas FIRST or jump straight to complex Sharding?",
      ar: "تعاني قاعدة PostgreSQL من تشبع بسبب 95% قراءات `SELECT`، بينما حجم البيانات الإجمالي متواضع (20 GB). هل تبدأ بنسخ القراءة (Read Replicas) أم التجزئة الأفقية المعقدة (Sharding)؟"
    },
    correct: {
      en: "Cache + Read Replicas scale reads cleanly; save costly Sharding for massive writes",
      ar: "الكاش ونسخ القراءة تضاعف القراءة ببساطة؛ وأجّل التجزئة المكلفة للكتابة والأحجام الهائلة"
    },
    distractors: [
      {
        en: "Shard a 20 GB catalog immediately across 32 remote clusters dropping SQL joins and foreign keys",
        ar: "تجزئة العشرين غيغابايت فورا على 32 عقدة موزعة مع تعطيل كل المفاتيح الأجنبية وعمليات JOIN"
      },
      {
        en: "Read replicas scale write throughput linearly across primary + replica nodes simultaneously without conflict",
        ar: "تضاعف نسخ القراءة سعة الكتابات خطيا على كل النسخ بالتزامن بلا تعارض"
      },
      {
        en: "Sharding preserves effortless multi-shard transactional ACID SQL JOINs with zero cross-node latency",
        ar: "تحافظ Sharding على سهولة ربط JOIN عبر العقد دون أي كمون شبكي"
      }
    ],
    explanation: {
      en: "Standard DB scaling ladder: Indexing/Query tuning -> Caching -> Vertical DB upgrade -> Read Replicas (mind replication lag!) -> Partitioning/Sharding only when writes or TB volume demand.",
      ar: "سلم التدرج الصحيح يبدأ بضبط الفهارس والكاش ثم نسخ القراءة (مع مراعاة تأخر المزامنة Replication Lag)، ولا يُلجأ إلى Sharding إلا عند تجاوز حدود الكتابة والتخزين لعقدة واحدة."
    }
  },
  {
    id: "V2-SYS-012",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "CAP Theorem Practical Choice",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Under the CAP Theorem during a real Network Partition (`P`) splitting two datacenters, what trade-off MUST a distributed datastore choose?",
      ar: "وفق مبرهنة CAP، عند وقوع انقطاع شبكي حقيقي (`P` - Partition) يفصل مركزي بيانات عن بعضهما، أي خيار يجب أن تحسمه قاعدة البيانات الموزعة؟"
    },
    correct: {
      en: "Pick Consistency (CP: block/fail minority writes) OR Availability (AP: accept writes and reconcile later)",
      ar: "اختيار الاتساق (CP: حجب الكتابة المعزولة) أو التوافر (AP: القبول محليا والمصالحة لاحقا)"
    },
    distractors: [
      {
        en: "Choose BOTH 100% linearizable Consistency AND 100% write Availability simultaneously on both isolated halves",
        ar: "تحقيق الاتساق الخطي التام والتوافر الكامل للكتابة على الجانبين المعزولين معا"
      },
      {
        en: "Drop Network Partition Tolerance (`CA`) cleanly so fiber cables across continents never fail physically",
        ar: "التنازل عن تحمل الانقطاع (`CA`) حتى لا تنقطع كوابل الألياف الضوئية في الواقع"
      },
      {
        en: "Always freeze read-only local caches globally regardless of whether systems handle money or likes",
        ar: "تجميد كل القراءات دائما بغض النظر عن طبيعة البيانات بنكية أم اجتماعية"
      }
    ],
    explanation: {
      en: "Partitions (`P`) happen in reality on real cables; banking ledgers pick CP (never double-spend), while shopping carts/view counts pick AP + CRDT/reconciliation (PACELC adds normal latency/consistency tradeoff!).",
      ar: "الانقطاع الشبكي واقع لا مفر منه؛ لذا تختار الأنظمة الحرجة (الحسابات/المخزون) الاتساق CP، بينما تختار الشبكات الاجتماعية/السلات التوافر AP."
    }
  },
  {
    id: "V2-SYS-013",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Shard Key Hotspots",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is `created_at_date` or `country_code` usually a TERRIBLE Horizontal Shard Key on a high-write analytics log table?",
      ar: "لماذا يعد اختيار `تاريخ الإنشاء` أو `رمز الدولة` مفتاح تجزئة (Shard Key) سيئا غالبا في جدول سجلات عالي الكتابة؟"
    },
    correct: {
      en: "Timestamps flood 1 hot shard with writes; skewed countries overload single shards",
      ar: "مفتاح الوقت يصب الكتابات بعقدة واحدة ساخنة، والدول الكبرى تحمّل جزءا وحيدا"
    },
    distractors: [
      {
        en: "Modern SQL database engines forbid storing ISO-8601 UTC timestamp columns inside partitioned clusters",
        ar: "تمنع محركات قواعد البيانات الحديثة حفظ أعمدة التاريخ والوقت القياسية داخل العناقيد المجزأة"
      },
      {
        en: "Using `hash(user_id)` prevents efficient lookups of one single user's personal dashboard rows",
        ar: "استخدام `hash(user_id)` يمنع قراءة سجل مستخدم واحد بكفاءة"
      },
      {
        en: "Random uniform distribution doubles CPU utilization across empty idle shard servers",
        ar: "التوزيع المتوازن يضاعف حمل المعالج على الخوادم الفارغة"
      }
    ],
    explanation: {
      en: "Good shard keys have high cardinality, even write distribution (`hash(tenant_id)` or composite), and match dominant query patterns so queries hit ONE shard instead of scatter-gathering all!",
      ar: "مفتاح الشظية المثالي يوزع الحمل بالتساوي ويطابق أكثر الاستعلامات شيوعا كي ينحصر الاستعلام في عقدة واحدة."
    }
  },
  {
    id: "V2-SYS-014",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Replication Lag Read-Your-Own-Writes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A user edits their profile display name (written to Primary DB), redirects immediately, and reads the OLD name from an async Read Replica (`50ms` lag). How do architectures solve 'Read-Your-Own-Writes' consistency cleanly?",
      ar: "عدّل المستخدم اسمه (حفظ في القاعدة الرئيسية Primary)، ثم أعيد توجيهه فورا فقرأ الاسم القديم من نسخة القراءة المتأخرة (`50ms` lag). كيف نحل اتساق 'قراءة ما كتبتَه للتو'؟"
    },
    correct: {
      en: "Send a writer's own fresh reads briefly (`t < lag`) to Primary, or track LSN watermarks",
      ar: "توجيه قراءات نفس المستخدم بعد كتابته مؤقتا للأساسي أو تتبع رقم السجل LSN"
    },
    distractors: [
      {
        en: "Force all 10 million readers synchronously onto single-node writes dropping replicas entirely",
        ar: "إلغاء جميع نسخ القراءة تماما وتوجيه عشرات الملايين من الزوار قسرا للقاعدة الرئيسية وحدها"
      },
      {
        en: "Show permanent error 500 banners telling users to refresh pages manually 10 times",
        ar: "إظهار خطأ 500 للعملاء والطلب منهم تحديث الصفحة عشر مرات"
      },
      {
        en: "Disable PostgreSQL transaction commits completely inside profile update endpoints",
        ar: "تعطيل التزام معاملات PostgreSQL في واجهات تحديث الحساب"
      }
    ],
    explanation: {
      en: "Pinned-session-to-primary windows (`last_write_ts`) or LSN checks let global viewers still use replicas smoothly while the author sees their edit immediately.",
      ar: "تخصيص مسار الرئيسية للمستخدم الذي عدل للتو لثوان معدودة يحافظ على تجربة القراءة السريعة لبقية الزوار."
    }
  },
  {
    id: "V2-SYS-015",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Denormalization & Scatter-Gather",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When moving from a single relational database to horizontally Sharded partitions, which traditional SQL comfort becomes expensive and must be avoided on hot paths?",
      ar: "عند الانتقال من قاعدة علائقية وحيدة إلى قواعد مجزأة أفقيا (Sharded)، أي عملية SQL تقليدية تصبح باهظة ويجب تجنبها في المسارات الحرجة؟"
    },
    correct: {
      en: "Cross-shard JOINs, global sorted `OFFSET` pagination, and multi-shard locking",
      ar: "عمليات JOIN بين الشظايا والترتيب العام عبرها والأقفال الموزعة العابرة"
    },
    distractors: [
      {
        en: "Indexed single-row primary queries targeting the exact shard key strictly inside one local partition",
        ar: "استعلامات البحث المفهرسة عن صف مفرد يطابق مفتاح التجزئة الدقيق داخل شظية محلية واحدة فقط"
      },
      {
        en: "Single-shard ACID transactions touching rows sharing identical `user_id` shard key",
        ar: "المعاملات المحلية داخل نفس الشظية لصفوف تحمل نفس `user_id`"
      },
      {
        en: "B-Tree primary key equality predicates over integer IDs within one partition",
        ar: "شروط المساواة على المفاتيح الأساسية داخل قسم تخزين واحد"
      }
    ],
    explanation: {
      en: "Co-locating related data by tenant/user shard key and cursor-based pagination avoids expensive network scatter-gather bottlenecks.",
      ar: "تصميم مفتاح الشظية بحيث يجمع بيانات المستخدم المترابطة معا يتجنب نداءات التشتيت والجمع المكلفة."
    }
  },

  // sess-sys-queues-casestudies (5)
  {
    id: "V2-SYS-016",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "Idempotent Consumers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Message brokers like Kafka and SQS usually guarantee 'At-Least-Once' delivery: on network hiccups, a consumer may receive the SAME `ChargeWallet` job twice! How must workers handle this?",
      ar: "تضمن وسطاء الرسائل غالبا التسليم 'مرة واحدة على الأقل' (At-Least-Once): عند انقطاع الشبكة قد تصل رسالة `خصم رصيد` مرتين! كيف تتعامل معها الخدمة؟"
    },
    correct: {
      en: "Enforce idempotent consumers via unique `idempotency_key` in DB unique constraint",
      ar: "المعالجة المحايدة للتكرار عبر حفظ `idempotency_key` في معاملة القاعدة بقيد تفرد لمنع التكرار"
    },
    distractors: [
      {
        en: "Disable broker message ACKs permanently so queue daemons purge failed jobs unread on TCP glitches",
        ar: "تعطيل إشعارات الاستلام كليا كي تحذف الطوابير كل الرسائل دون قراءة عند أي اهتزاز للشبكة"
      },
      {
        en: "Assume TCP sockets execute exactly-once atomic database mutations globally over public internet",
        ar: "افتراض أن شبكة TCP تضمن تنفيذ المعاملة مرة واحدة بالتمام عبر الأنظمة البعيدة"
      },
      {
        en: "Restart RabbitMQ brokers whenever two threads pull jobs from the same message topic",
        ar: "إعادة تشغيل وسيط الرسائل كلما سحب عاملان مهاما من نفس الطابور"
      }
    ],
    explanation: {
      en: "True distributed 'exactly-once business effect' comes from At-Least-Once transport + Idempotent consumers (Transactional Outbox + Deduplication key) + Dead-Letter Queues (DLQ).",
      ar: "لا يوجد تسليم شبكي سحري بلا تكرار، بل نضمن الأثر الوحيد عبر تتبع مفتاح المعاملة الفريد وطابور الرسائل الفاشلة DLQ."
    }
  },
  {
    id: "V2-SYS-017",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "Token Bucket Rate Limiting",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do API Gateways commonly prefer 'Token Bucket' or 'Sliding Window Log' over naive 'Fixed Window Counter' (minute buckets) for Rate Limiting?",
      ar: "لماذا تفضل بوابات API خوارزمية دلو الرموز (Token Bucket) أو النافذة المنزلقة (Sliding Window) على العداد الثابت بالدقيقة للحد من المعدل؟"
    },
    correct: {
      en: "Fixed windows risk 2x edge spikes; Token Bucket smooths rate while allowing bursts",
      ar: "النافذة الثابتة تسمح بذروة مزدوجة عند الحافة؛ Token Bucket يضبط مع مرونة دفعات"
    },
    distractors: [
      {
        en: "Fixed rate windows leak server heap memory infinitely unless restarted every sixty web requests cleanly",
        ar: "العدادات الثابتة تسرب الذاكرة للأبد ما لم يُعد تشغيل الخادم كاملا بعد كل ستين طلبا"
      },
      {
        en: "Token Bucket eliminates HTTPS firewall protections allowing unlimited anonymous DDoS bots",
        ar: "يلغي Token Bucket حماية الجدار الناري ويسمح بهجمات حجب الخدمة بلا قيود"
      },
      {
        en: "Token Bucket strictly limits APIs globally to 1 request per minute disallowing all burst traffic",
        ar: "يقيد Token Bucket كل الخدمات بطلب وحيد في الدقيقة دون أي مرونة"
      }
    ],
    explanation: {
      en: "Returning `429 Too Many Requests` + `Retry-After` from Redis Lua atomic Token Bucket protects downstream DBs reliably without edge bursts.",
      ar: "إضافة الرموز بمعدل ثابت وسعة قصوى (Bucket Capacity) تمنح سلاسة للاستخدام الطبيعي وتصد الذروات المغرقة برمز `429`."
    }
  },
  {
    id: "V2-SYS-018",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "URL Shortener Base62 & Read-Heavy",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When designing a scalable URL Shortener (100M writes/month, 10B redirects/month: 100:1 Read-Heavy), which architecture fits the bottleneck best?",
      ar: "عند تصميم نظام اختصار روابط ضخم (نسبة القراءة إلى الكتابة 100:1)، أي تصميم معماري يعالج عنق الزجاجة بأفضل كفاءة؟"
    },
    correct: {
      en: "Base62 over distributed unique IDs + `301/302` redirects served mainly from Redis/CDN caches",
      ar: "ترميز Base62 على معرفات فريدة + كاش كثيف على Redis و CDN لخدمة أغلب التوجيهات"
    },
    distractors: [
      {
        en: "Execute linear regex string matching across unindexed PostgreSQL full tables on every click",
        ar: "تنفيذ بحث نصي خطي على جداول PostgreSQL غير مفهرسة عند كل نقرة"
      },
      {
        en: "Run cryptographic BCrypt password hashing during every GET redirect check on port 443",
        ar: "تشغيل خوارزمية BCrypt البطيئة عند كل تحويل رابط GET"
      },
      {
        en: "Generate synchronous distributed 2PC database locks globally before reading cached URL keys",
        ar: "حجز أقفال موزعة عالميا قبل قراءة أي رابط مختصر من الكاش"
      }
    ],
    explanation: {
      en: "7 chars in Base62 (`[a-zA-Z0-9]`) give `62^7 = ~3.5 trillion` short URLs! Note also `301` caches in browsers (less server load, hides analytics) vs `302` (hits servers for accurate click stats).",
      ar: "7 خانات بـ Base62 تكفي تريليونات الروابط؛ مع الانتباه للفرق بين `301` (تخزن في المتصفح وتخفف الضغط لكن تحجب عد النقرات) و `302` (تمر بالخادم للتتبع)."
    }
  },
  {
    id: "V2-SYS-019",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "Fan-out on Write vs Read Hybrid",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a Social Media Home Feed system (like X/Instagram), how does a Hybrid 'Fan-out on Write + Fan-out on Read' solve the Celebrity Problem (50M followers)?",
      ar: "في تصميم شريط الأخبار لتطبيق تواصل اجتماعي، كيف يعالج التصميم الهجين (Fan-out on Write + Fan-out on Read) 'مشكلة المشاهير' ذوي 50 مليون متابع؟"
    },
    correct: {
      en: "Push normal posts async to followers' caches; pull-merge celebrity feeds at read",
      ar: "دفع منشورات العاديين لكاش المتابعين، ودمج منشورات المشاهير وقت القراءة فقط"
    },
    distractors: [
      {
        en: "Block high-profile celebrity accounts from posting images or cap user follower lists globally at fifty",
        ar: "منع المشاهير تقنيا من نشر الوسائط والصور أو تحديد سقف المتابعين لكل حساب بخمسين فقط"
      },
      {
        en: "Execute synchronous 50M-row SQL `JOIN followers` loops per millisecond inside HTTP GET requests",
        ar: "تنفيذ استعلام SQL JOIN على 50 مليون متابع تزامنيا عند كل فتح شاشة"
      },
      {
        en: "Broadcast raw PostgreSQL binary backup disks straight into mobile client phones every minute",
        ar: "بث نسخ القاعدة الكاملة إلى هواتف المستخدمين كل دقيقة"
      }
    ],
    explanation: {
      en: "Pure Push overwhelms queues on celebrity posts; pure Pull slows ordinary users with multi-join feeds. Hybrid gives fast sub-100ms feeds for everyone!",
      ar: "الدفع الصافي ينهار مع حسابات الملايين، والسحب الصافي يبطئ شريط المتابعين؛ لذا يجمع الهجين سرعة الجاهزية مع حماية الكتابة."
    }
  },
  {
    id: "V2-SYS-020",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "Back-of-the-Envelope Estimation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Back-of-the-envelope capacity check: an API averages `100M` requests per day (~86,400 sec/day). Roughly what Average QPS and 3x Peak QPS must capacity planning handle?",
      ar: "تقدير سعة سريع: يستقبل نظام `100M` طلب يوميا (نحو 86,400 ثانية في اليوم). ما متوسط الطلبات بالثانية QPS وذروة 3 أضعاف تقريبا؟"
    },
    correct: {
      en: "~1,150 req/sec average -> ~3,500 req/sec peak",
      ar: "نحو ~1,150 طلب/ثانية في المتوسط -> ونحو ~3,500 طلب/ثانية في الذروة"
    },
    distractors: [
      {
        en: "~115,000 req/sec average -> ~345,000 req/sec peak",
        ar: "نحو ~115,000 طلب/ثانية في المتوسط -> و ~345,000 في الذروة"
      },
      {
        en: "~12 req/sec average -> ~36 req/sec peak",
        ar: "نحو ~12 طلب/ثانية في المتوسط -> و ~36 في الذروة"
      },
      {
        en: "~11.5M req/sec average -> ~34.5M req/sec peak",
        ar: "نحو ~11.5 مليون طلب/ثانية"
      }
    ],
    explanation: {
      en: "Mental math anchor: `86,400 ~ 10^5` seconds/day! So `10^8 / 10^5 = ~1,000` (specifically `100M / 86400 = 1,157 QPS`), times 3 peak = `~3,500 QPS`.",
      ar: "تقريب اليوم = `10^5` ثانية؛ قسمة `100M / 86,400` تعطي ~1,157 طلب/ثانية، وتُضرب ×3 لتقدير حمل الذروة."
    }
  },

  // unit-se-agile-scrum: 13 Qs across 2 sessions (6 + 7)
  {
    id: "V2-SE-096",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Agile Manifesto Values",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In the Agile Manifesto ('We value X OVER Y, while recognizing value in Y'), what does the Manifesto ACTUALLY emphasize?",
      ar: "في بيان Agile ('نُفضّل X على Y مع إدراك قيمة Y')، ما الذي يؤكد عليه البيان فعليا دون إساءة فهم؟"
    },
    correct: {
      en: "Working software, interactions, collaboration & adapting over rigid docs",
      ar: "البرمجيات العاملة والتفاعل والتعاون والتكيف أولى من الوثائق الجامدة"
    },
    distractors: [
      {
        en: "Eliminating all architecture diagrams, skipping automated tests, and pushing unreviewed code directly daily",
        ar: "انعدام التوثيق المعماري والاختبارات الآلية تماما وإطلاق الكود عشوائيا للإنتاج كل يوم بلا مراجعة"
      },
      {
        en: "Replacing customer demos completely with Gantt charts frozen for twenty-four months",
        ar: "استبدال عروض العميل كليا بمخططات جانت مجمدة لعامين"
      },
      {
        en: "Giving Product Owners line-by-line authority over developer variable names",
        ar: "منح مالك المنتج سلطة اختيار أسماء المتغيرات البرمجية"
      }
    ],
    explanation: {
      en: "Agile explicitly respects tools, docs, plans, and contracts - it simply refuses to prioritize paper bureaucracy above working tested software and human feedback.",
      ar: "لا تعني Agile الفوضى أو غياب التصميم، بل تضع المنتج الشغال وتلبية حاجة العميل فوق طقوس الأوراق الجامدة."
    }
  },
  {
    id: "V2-SE-097",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Scrum 3 Accountabilities",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Scrum's three accountabilities (Product Owner, Scrum Master, Developers), who owns WHAT gets built & ROI priority vs WHO enforces team process & clears blockers vs HOW engineering builds it?",
      ar: "في أدوار Scrum الثلاثة (Product Owner, Scrum Master, Developers)، كيف تتوزع المسؤوليات؟"
    },
    correct: {
      en: "PO prioritizes Product Backlog value; Developers self-manage engineering execution; Scrum Master clears blockers",
      ar: "PO يرتب الأولويات والقيمة؛ المطورون يديرون التنفيذ؛ Scrum Master يزيل العوائق"
    },
    distractors: [
      {
        en: "Scrum Master acts as the boss assigning individual line tasks and cutting sprint estimates in half",
        ar: "يتصرف Scrum Master كمدير يوزع المهام ويقلص تقديرات الفريق قسرا"
      },
      {
        en: "Product Owner writes all backend unit tests while Developers negotiate customer sales pricing",
        ar: "يكتب مالك المنتج اختبارات الوحدة بينما يتفاوض المطورون على العقود التجارية"
      },
      {
        en: "Developers bypass Product Backlog priorities daily working exclusively on personal favorite side experiments",
        ar: "يتجاهل المطورون أولويات العمل ويعملون يوميا على تجاربهم الشخصية فقط"
      }
    ],
    explanation: {
      en: "Scrum has no hierarchical micro-manager boss: clear Product direction (PO), servant-leader coaching/unblocking (SM), and cross-functional technical ownership (Developers).",
      ar: "وضوح الصلاحيات يمنع تداخل القرارات التجارية مع التقدير والحل الهندسي أو تحويل الـ Daily Standup إلى استجواب إداري."
    }
  },
  {
    id: "V2-SE-098",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Sprint Review vs Retrospective",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does a Scrum 'Sprint Review' fundamentally differ in focus from a 'Sprint Retrospective'?",
      ar: "كيف يختلف 'استعراض السبرنت' (Sprint Review) جوهريا في تركيزه عن 'مراجعة الأداء الاسترجاعية' (Sprint Retrospective)؟"
    },
    correct: {
      en: "Review inspects working software externally; Retrospective refines team process",
      ar: "Review يعاين المنتج مع أصحاب المصلحة؛ و Retrospective يحسن آلية عمل الفريق داخليا"
    },
    distractors: [
      {
        en: "Sprint Review decides employee annual bonuses while Retrospective demos production UI to clients",
        ar: "يقيّم Review مكافآت رواتب المطورين بينما يعرض Retrospective الشاشات النهائية للعملاء"
      },
      {
        en: "Retrospective skips engineering blockers completely whereas Review assigns bug fixes during standups",
        ar: "يتجاهل Retrospective عقبات العمل تماما بينما يوزع Review الإصلاحات"
      },
      {
        en: "Both events merge into one 15-minute daily morning coffee check-in",
        ar: "يندمج الحدثان في وقفة صباحية مدتها 15 دقيقة يوميا"
      }
    ],
    explanation: {
      en: "Review = Inspect WHAT we built (Product + Market feedback). Retrospective = Inspect HOW we worked (People, Engineering Hygiene, Tooling, Safety).",
      ar: "التمييز واضح: Review ينظر للمنتج مع العملاء؛ و Retrospective ينظر للعملية والتعاون وأتمتة الاختبارات داخل الفريق نفسه."
    }
  },
  {
    id: "V2-SE-099",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Definition of Done Integrity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why must a team's Definition of Done (DoD) include code review, passing automated tests, docs, and deployability rather than treating 'QA/bugfixing' as a separate later 'Hardening Sprint'?",
      ar: "لماذا يجب أن يشمل 'تعريف الإتمام' (Definition of Done) مراجعة الكود والاختبارات والتوثيق والجاهزية للنشر بدلا من ترحيل الأخطاء إلى 'سبرنت تصليح لاحق' (Hardening Sprint)؟"
    },
    correct: {
      en: "Hidden untested debt accumulates behind fake velocity and causes long late integration crunches",
      ar: "تكديس عمل غير مختبر يخلق وهما بالإنجاز ويتفجر لاحقا بأزمات دمج طويلة وتكسر التقدير"
    },
    distractors: [
      {
        en: "Hardening sprints speed up total delivery timeline by letting developers skip Git version commits entirely",
        ar: "سبرنتات التصليح تسرّع التسليم بالسماح بتخطي Git تماما"
      },
      {
        en: "Definition of Done exists strictly to forbid pair programming or refactoring inside active sprints",
        ar: "يهدف تعريف الإتمام لمنع إعادة الهيكلة والبرمجة الزوجية داخل السبرنت"
      },
      {
        en: "Automated CI unit tests erase production telemetry databases when enabled per pull request",
        ar: "تمسح اختبارات CI قواعد بيانات الإنتاج عند تفعيلها على كل طلب دمج"
      }
    ],
    explanation: {
      en: "An increment isn't Done until shippable quality holds; deferring testing turns Scrum into tiny staggered Waterfall loops ('Water-Scrum-Fall').",
      ar: "الميزة المكتملة جزئيا بلا اختبار غير صالحة للإطلاق وتزرع قنابل مؤجلة تتحول إلى شلال مقنع."
    }
  },
  {
    id: "V2-SE-100",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Daily Scrum Purpose",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What unhealthy anti-pattern turns a 15-minute Daily Scrum into wasted status theater?",
      ar: "ما السلوك الخاطئ الذي يحول وقفة Daily Scrum (15 دقيقة) إلى مسرحية تقارير مملة بلا جدوى؟"
    },
    correct: {
      en: "Robotic status reports to a manager instead of aligning on the Sprint Goal and resolving team blockers",
      ar: "سرد تقارير روتينية لمدير بدلا من تفقد هدف السبرنت وتنسيق الفريق لتذليل العوائق"
    },
    distractors: [
      {
        en: "Ending promptly in 12 minutes after flagging a shared API contract blocker for immediate post-standup pairing",
        ar: "إنهاء الاجتماع في 12 دقيقة بعد تحديد عائق وموعد جلسة حل ثنائية مباشرة"
      },
      {
        en: "Adjusting today's collaboration plan when integration tests uncover unexpected dependencies",
        ar: "تعديل خطة العمل اليومية عند اكتشاف اعتمادية مفاجئة في الاختبارات"
      },
      {
        en: "Keeping deep architecture debugging discussions for dedicated follow-up huddles right afterward",
        ar: "تأجيل النقاشات المعمارية العميقة لجلسة مركزة للمعنيين فقط بعد الوقفة مباشرة"
      }
    ],
    explanation: {
      en: "The Daily Scrum is BY developers FOR developers to align on the Sprint Goal daily; detailed debugging spins off to a quick post-standup thread.",
      ar: "الوقفة اليومية للتنسيق بين المطورين أنفسهم حول الهدف المشترك، وليست محاكمة محاسبية للإدارة."
    }
  },
  {
    id: "V2-SE-101",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Story Points Relative Estimation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do Agile teams often estimate complexity/effort using Relative Story Points (Fibonacci `1, 2, 3, 5, 8, 13`) rather than rigid 'exact hours per task' months ahead?",
      ar: "لماذا تقدر الفرق الرشيقة التعقيد والجهد بنقاط القصة النسبية (سلسلة فيبوناتشي `1, 2, 3, 5, 8, 13`) بدلا من فرض ساعات دقيقة لكل مهمة؟"
    },
    correct: {
      en: "Teams judge relative sizes more reliably than hours, and widening gaps (`8->13`) reflect growing uncertainty",
      ar: "مقارنة الأحجام النسبية أدق من الساعات، وتباعد أرقام فيبوناتشي يعبر عن اتساع عدم اليقين"
    },
    distractors: [
      {
        en: "Story points convert cleanly into universal dollar invoice rates comparing rival engineering teams externally",
        ar: "تصلح نقاط القصة كمقياس مالي موحد لمقارنة إنتاجية فرق مختلفة بين الشركات"
      },
      {
        en: "Fibonacci estimators forbid slicing 13-point Epics into smaller independently shippable vertical stories",
        ar: "تمنع نقاط فيبوناتشي تقسيم القصص الكبيرة (13) إلى مهام أصغر"
      },
      {
        en: "1 Story Point universally guarantees 1.00 exact wall-clock hour across every software company worldwide",
        ar: "النقطة الواحدة تعني ساعة زمنية ثابتة عالميا في كل الشركات"
      }
    ],
    explanation: {
      en: "Points reflect relative effort + complexity + risk calibrated per team's own empirical Velocity - using velocity to punish/compare teams destroys honest estimation!",
      ar: "تعكس النقاط الحجم والخطورة نسبيا داخل الفريق الواحد؛ واستخدام السرعة (Velocity) كسوط ضغط إداري يدمر دقة التقدير عبر تضخيم الأرقام."
    }
  },

  // sess-se-agile-kanban-metrics (7)
  {
    id: "V2-SE-102",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "WIP Limits & Little's Law",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Kanban systems governed by Little's Law (`Avg Lead Time = Avg WIP / Throughput`), why does imposing strict Work-In-Progress (WIP) limits make features finish FASTER?",
      ar: "في نظام كانبان المحكوم بقانون ليتل (`متوسط زمن الإنجاز = العمل قيد التنفيذ WIP / معدل الإنتاجية`)، لماذا يؤدي فرض حد أقصى لـ WIP إلى إنهاء الميزات بشكل أسرع؟"
    },
    correct: {
      en: "Caps parallel WIP so teams finish blocked items before starting new work",
      ar: "تقييد العمل الموازي يجبر الفريق على إنهاء المهام العالقة قبل بدء جديد"
    },
    distractors: [
      {
        en: "Kanban WIP limits double team headcount automatically whenever In-Review columns exceed capacity targets",
        ar: "تضاعف حدود WIP عدد أعضاء الفريق تلقائيا كلما امتلأت أعمدة المراجعة بطلبات الدمج المتراكمة"
      },
      {
        en: "Starting 12 concurrent tickets per engineer cuts branch merge conflicts down to zero",
        ar: "بدء 12 تذكرة متزامنة لكل مهندس يزيل تعارضات الدمج إلى الصفر"
      },
      {
        en: "Kanban prohibits Pull Request reviews completely so tickets fly straight into Production",
        ar: "يمنع كانبان مراجعات الكود تماما لتطير التذاكر إلى الإنتاج فورا"
      }
    ],
    explanation: {
      en: "When WIP drops, Cycle Time drops sharply! Pull-system WIP caps expose bottlenecks immediately (e.g., QA/Code Review backlog) so the whole team swarms to unblock flow.",
      ar: "خفض الأعمال الجارية المتزامنة يقلص زمن الدورة (Cycle Time) بوضوح ويكشف اختناقات المراجعة والاختبار فورا لتتكاتف الفريق على فتحها."
    }
  },
  {
    id: "V2-SE-103",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "Lead Time vs Cycle Time",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What exact time span separates 'Lead Time' from 'Cycle Time' on an engineering delivery board?",
      ar: "ما الفارق الزمني الدقيق بين 'زمن التوريد الكلي' (Lead Time) و'زمن الدورة التنفيذي' (Cycle Time) في لوحات قياس التدفق؟"
    },
    correct: {
      en: "Lead Time tracks request-to-live delivery; Cycle Time measures strictly from active coding start to delivery",
      ar: "Lead Time من دخول الطلب للقائمة حتى الإطلاق؛ و Cycle Time من بدء التنفيذ الفعلي فقط"
    },
    distractors: [
      {
        en: "Cycle Time tracks full annual company quarters whereas Lead Time tracks single CPU instruction clocks",
        ar: "Cycle Time يحسب الأرباع السنوية للشركة بينما Lead Time يحسب نبضات المعالج"
      },
      {
        en: "Lead Time includes ONLY local Git coding hours while Cycle Time counts customer invoice waits",
        ar: "Lead Time يحسب ساعات البرمجة فقط و Cycle Time يحسب فواتير العملاء"
      },
      {
        en: "Both terms exclusively track how fast PostgreSQL commits write-ahead log buffers to disk",
        ar: "يقيس المصطلحان معا سرعة كتابة سجلات قاعدة البيانات فقط"
      }
    ],
    explanation: {
      en: "Customers experience total Lead Time; engineers track Cycle Time to eliminate wait queues in code review, CI builds, and manual testing.",
      ar: "العميل يشعر بـ Lead Time الكامل منذ طلبه، بينما يكشف Cycle Time كفاءة المسار الهندسي من التطوير إلى النشر."
    }
  },
  {
    id: "V2-SE-104",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "Cumulative Flow Diagram CFD",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Looking at a Cumulative Flow Diagram (CFD), you notice the 'Code Review' colored band steadily widening vertically week after week while 'Done' flattens. What bottleneck does this reveal?",
      ar: "عند قراءة مخطط التدفق التراكمي (CFD)، لاحظت أن شريط 'مراجعة الكود' (Code Review) يتسع عموديا أسبوعا بعد أسبوع بينما يتباطأ صعود شريط 'منجز'. ما الاختناق الظاهر؟"
    },
    correct: {
      en: "PRs enter Code Review faster than reviews finish, piling stale WIP and conflicts",
      ar: "تدخل الطلبات للمراجعة أسرع من إنجازها فتتراكم المهام وتزيد التعارضات"
    },
    distractors: [
      {
        en: "Programmers completely stopped opening Git pull requests leaving senior reviewers with zero tasks",
        ar: "توقف المبرمجون تماما عن فتح أي طلبات دمج جديدة مما ترك المراجعين الكبار بلا عمل"
      },
      {
        en: "Production deployment velocity is rising faster than feature backlog creation",
        ar: "سرعة النشر تفوق سرعة إنشاء الميزات الجديدة بوضوح"
      },
      {
        en: "Sprint planning eliminated the 'Done' column purposefully to hide completed metrics",
        ar: "تم حذف عمود الإنجاز عمدا لإخفاء المقاييس الناجحة"
      }
    ],
    explanation: {
      en: "Vertical band width in a CFD = current WIP in that stage; horizontal band gap = approximate Cycle Time. Widening bands instantly diagnose clogged pipeline stages!",
      ar: "السماكة العمودية للشريط في CFD تعكس حجم WIP المتراكم في تلك المرحلة، والمسافة الأفقية تمثل زمن الانتظار؛ واتساع الشريط إنذار باختناق."
    }
  },
  {
    id: "V2-SE-105",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "Kanban vs Scrum Selection",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When is continuous-flow Kanban generally a better operational fit than fixed 2-week Sprint Scrum?",
      ar: "متى يكون كانبان ذو التدفق المستمر (Continuous-Flow Kanban) أنسب عمليا من سباقات Scrum الثابتة ذات الأسبوعين؟"
    },
    correct: {
      en: "Ops, SRE, & support handling continuous urgent priorities where fixed sprints fail",
      ar: "فرق الدعم والعمليات ذات التدفق الطارئ المستمر حيث يصعب تجميد نطاق أسبوعين"
    },
    distractors: [
      {
        en: "Exclusively whenever teams want to forbid tracking flow metrics or restricting parallel WIP work limits",
        ar: "فقط عندما تريد الفرق الهندسية منع قياس أزمنة التدفق وإلغاء حدود العمل المتوازي"
      },
      {
        en: "Only on projects where production launches occur strictly once every four years",
        ar: "في المشاريع التي تنشر إصداراتها مرة واحدة كل أربع سنوات فقط"
      },
      {
        en: "Kanban eliminates all product prioritization so random bugs ship ahead of security incidents",
        ar: "يلغي كانبان ترتيب الأولويات لتخرج الثغرات الأمنية متأخرة"
      }
    ],
    explanation: {
      en: "Scrum's sprint cadence shines for coherent product roadmap increments; Kanban's pull flow adapts effortlessly to continuous reactive or uneven support/platform streams.",
      ar: "سكرم ممتاز لبناء معالم منتج مترابطة في دورات، وكانبان ممتاز لتدفق الطلبات المستمر متغير الأولوية (مع إمكانية الجمع كـ Scrumban)."
    }
  },
  {
    id: "V2-SE-106",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "DORA Metrics 4 Pillars",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which four metrics constitute the research-backed 'DORA Four Key Metrics' pairing Delivery Speed with Production Stability?",
      ar: "ما المقاييس الأربعة التي تشكل مؤشرات DORA القياسية التي توازن بين سرعة التسليم واستقرار الإنتاج؟"
    },
    correct: {
      en: "Deploy Freq & Lead Time (Throughput) alongside Change Failure Rate & MTTR (Stability)",
      ar: "تكرار النشر وزمن وصول التغيير (السرعة) مع نسبة فشل التغييرات وزمن التعافي MTTR (الاستقرار)"
    },
    distractors: [
      {
        en: "Total lines of code written daily, keystrokes per hour, monitor resolution, and meeting count",
        ar: "عدد الأسطر المكتوبة يوميا، والضربات على لوحة المفاتيح، ودقة الشاشة، وعدد الاجتماعات"
      },
      {
        en: "Story point totals strictly per individual coder ranked weekly on public office leaderboards",
        ar: "مجموع نقاط القصة لكل مبرمج منفرد مرتبة أسبوعيا على لوحة تنافس"
      },
      {
        en: "Number of unused UI CSS helper classes and database foreign key errors logged",
        ar: "عدد أصناف CSS غير المستخدمة وأخطاء المفاتيح الأجنبية"
      }
    ],
    explanation: {
      en: "Measuring speed WITHOUT stability creates reckless outages; DORA proves elite DevOps teams improve ALL FOUR metrics together via small batches and strong automation!",
      ar: "التركيز على السرعة فقط يدمر الاستقرار، لذا تقرن DORA وتيرة النشر بمعدل الأعطال وسرعة التعافي لإثبات جودة الهندسة الحقيقية."
    }
  },
  {
    id: "V2-SE-107",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "Goodhart's Law on Metrics",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does tying individual developer performance bonuses strictly to 'Lines of Code (LoC) or Closed Ticket Counts' fail badly under Goodhart's Law?",
      ar: "لماذا يفشل ربط مكافآت المطورين الفردية بصرامة بعدد أسطر الكود أو عدد التذاكر المغلقة وفق 'قانون جودهارت' (Goodhart's Law)؟"
    },
    correct: {
      en: "People game counts (bloated diffs, split tasks) and skip cleanup once targets dictate",
      ar: "تحول المقياس لهدف يدفع لتضخيم الأسطر وتفتيت المهام وتجنب التنظيف المفيد"
    },
    distractors: [
      {
        en: "Short clean modular helper functions always run slower inside modern V8 JavaScript and .NET engines",
        ar: "الدوال القصيرة النظيفة المقسمة تعمل دائما أبطأ بوضوح داخل محركات التشغيل الحديثة"
      },
      {
        en: "Counting lines of code accurately parses semantic architecture safety automatically",
        ar: "عد الأسطر يقيس تلقائيا سلامة المعمارية وجودة التصميم"
      },
      {
        en: "Software cleanup deletions always increase defect counts across unit tests proportionately",
        ar: "حذف الشيفرة الميتة يزيد دائما من أعطال اختبارات الوحدات"
      }
    ],
    explanation: {
      en: "Deleting 400 buggy duplicate lines cleanly can be the best commit of the week! Measure system outcomes (DORA, reliability, customer value), not vanity per-person output counts.",
      ar: "أفضل تعديل قد يكون حذف 500 سطر معقد مكرر! لذا تُقاس النتائج الجماعية وصحة النظام لا مقاييس الشكل الفردية."
    }
  },
  {
    id: "V2-SE-108",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Agile Antipatterns",
    subtopic: "Dark Agile / Cargo Cult Scrum",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What symptom exposes 'Cargo-Cult Agile' (performing Agile rituals mechanically without Agile engineering outcomes)?",
      ar: "ما العرض الذي يكشف 'أجايل الطقوس الفارغة' (Cargo-Cult Agile) حيث تمارس الاجتماعات بلا ثمار هندسية حقيقية؟"
    },
    correct: {
      en: "Ceremonial standups & retros while skipping tests, working software & feedback",
      ar: "وقفة واسترجاع شكليان بلا اختبارات آلية ولا منتج شغال ولا إنصات للمستخدمين"
    },
    distractors: [
      {
        en: "Automating end-to-end tests cleanly and gathering early stakeholder reviews on staging demos weekly",
        ar: "أتمتة الاختبارات الشاملة بانتظام وعرض نسخ حية على أصحاب المصلحة أسبوعيا لجمع الملاحظات"
      },
      {
        en: "Teams empower self-organizing devs to refine technical debt directly inside sprint capacity",
        ar: "تمكين الفريق من تخصيص جزء من السبرنت لتقليص الدين التقني المستمر"
      },
      {
        en: "Teams cancel pointless unactionable meetings favoring focused deep-work collaboration",
        ar: "تقليص الاجتماعات غير المنتجة لصالح التركيز والتعاون العملي"
      }
    ],
    explanation: {
      en: "Without technical agility (CI/CD, clean architecture, automated tests) and empowered customer adaptation, Jira tickets + standups alone yield slow micromanaged Waterfall.",
      ar: "جوهر Agile هو التسليم السريع الآمن المتكيف بالبيانات؛ والطقوس وحدها دون أتمتة هندسية وتمكين تصبح بيروقراطية جديدة."
    }
  },

  // unit-se-testing-methodologies: 9 Qs across 2 sessions (5 + 4)
  {
    id: "V2-SE-109",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Equivalence & Boundary Value Analysis",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "An input field `score` must accept valid integer percentages `[0 .. 100]` and reject anything outside. Applying Black-Box Boundary Value Analysis (BVA), which critical boundary inputs MUST be tested?",
      ar: "حقل `score` يقبل الدرجات الصحيحة `[0 .. 100]` ويرفض ما خارجها. بتطبيق تحليل القيم الحدية (Boundary Value Analysis)، أي قيم حرجة لا بد من اختبارها؟"
    },
    correct: {
      en: "`-1, 0, 1` near low edge and `99, 100, 101` near top edge (plus null/bad types)",
      ar: "`-1, 0, 1` حول الحد الأدنى و `99, 100, 101` حول الحد الأعلى مع الفارغ والخطأ"
    },
    distractors: [
      {
        en: "Testing exclusively ten interior mid-range integers `[41..59]` like `42, 47, 53` skipping endpoints",
        ar: "اختبار عشرة أرقام عشوائية من منتصف المجال فقط مثل `42, 47, 53, 58` مع تجاهل الحواف كليا"
      },
      {
        en: "Testing ONLY valid value `50` and invalid value `5000` assuming endpoints behave automatically",
        ar: "اختبار `50` و `5000` فقط بافتراض سلامة الحدود تلقائيا"
      },
      {
        en: "Inspecting internal C# bytecode branches while ignoring public UI specification boundaries",
        ar: "فحص تفرعات الكود الداخلية فقط وإهمال حدود المواصفة الخارجية"
      }
    ],
    explanation: {
      en: "Off-by-one bugs (`>` vs `>=`, `<` vs `<=`) cluster overwhelmingly right at domain boundaries (`min-1, min, max, max+1`)!",
      ar: "أخطاء `>=` بدلا من `>` تقع دائما تماما عند حافتي النطاق؛ لذا يُكتفى بممثل واحد من كل شريحة مكافئة مع فحص دقيق للحدود وجوارها."
    }
  },
  {
    id: "V2-SE-110",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Statement vs Branch Coverage",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    codeLanguage: "javascript",
    codeSnippet: "function discount(isVip, x) {\n  if (isVip) x = x - 10;\n  return x;\n}",
    question: {
      en: "Test 1 passes `(true, 50)`. Why does it hit 100% Statement/Line Coverage yet FAIL 100% Branch Coverage?",
      ar: "يمر الاختبار `(true, 50)` بجميع أسطر الدالة محققا 100% تغطية أسطر (Statement Coverage)، لكنه يفشل في تحقيق 100% تغطية فروع (Branch Coverage). لماذا؟"
    },
    correct: {
      en: "`isVip=true` hits 100% of lines yet skips testing the implicit `false` branch!",
      ar: "`isVip=true` يغطي الأسطر كلها لكنه أهمل اختبار فرع `false` الضمني المتجاوز للخصم"
    },
    distractors: [
      {
        en: "Putting `return x;` outside curly braces causes JavaScript V8 coverage scanners to throw faults",
        ar: "وضع جملة `return x;` خارج الأقواس المعقوفة يطلق خطأ صياغة في أدوات قياس التغطية البرمجية"
      },
      {
        en: "Statement coverage counts comments and whitespace while Branch coverage strictly rejects numeric literals",
        ar: "تعد تغطية الأسطر التعليقات فقط بينما ترفض تغطية الفروع الأرقام"
      },
      {
        en: "100% Statement Coverage always mathematically guarantees 100% MC/DC Condition Coverage everywhere",
        ar: "تحقيق 100% تغطية أسطر يضمن رياضيا تغطية كل الفروع والشروط دائما"
      }
    ],
    explanation: {
      en: "Every `if` without `else` STILL creates 2 branches (True and False)! Branch coverage demands evaluating both outcomes.",
      ar: "جملة `if` بدون `else` تظل تملك مسارين (التحقق وعدم التحقق)؛ وتغطية الفروع أقوى من تغطية الأسطر وحدها."
    }
  },
  {
    id: "V2-SE-111",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Test Pyramid Balance",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does the classic Test Pyramid place MANY fast Unit tests at the base, moderate Integration tests in the middle, and FEWER focused E2E browser tests at the top?",
      ar: "لماذا يضع هرم الاختبارات (Test Pyramid) قاعدة عريضة من اختبارات الوحدات، ثم عددا متوسطا من اختبارات التكامل، وقمة مركزة أقل من اختبارات المتصفح الشاملة E2E؟"
    },
    correct: {
      en: "Unit tests isolate bugs in ms; E2E verifies full wiring yet is slow and flakier",
      ar: "اختبارات الوحدات سريعة ودقيقة، و E2E تختبر التكامل الكامل لكنها أبطأ وأكثر تذبذبا"
    },
    distractors: [
      {
        en: "Automated unit assertions lose all engineering value once browser click tests execute cleanly locally",
        ar: "تصبح اختبارات الوحدات عديمة الجدوى بمجرد تشغيل اختبارات نقر المتصفح الشاملة محليا"
      },
      {
        en: "End-to-End Playwright runs cost strictly zero CPU time and finish 100x faster than in-memory JS tests",
        ar: "اختبارات المتصفح أسرع بـ 100 مرة من اختبارات الدوال في الذاكرة"
      },
      {
        en: "Integration tests prohibit touching real PostgreSQL queries during backend API verification",
        ar: "تمنع اختبارات التكامل استخدام قاعدة بيانات حقيقية أثناء فحص API"
      }
    ],
    explanation: {
      en: "Avoid the inverted 'Ice-Cream Cone' anti-pattern (hundreds of flaky slow Selenium/browser tests, zero unit tests); balance fast unit math/rules + API integration + critical E2E user flows.",
      ar: "التوازن يمنح تغذية راجعة سريعة للمطور مع ثقة حقيقية بتكامل الطبقات والواجهة على أرض الواقع."
    }
  },
  {
    id: "V2-SE-112",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Regression Testing",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "After fixing a tricky production bug in billing rounding or session unlocking, what permanent testing habit ensures that exact bug can NEVER silently return months later?",
      ar: "بعد إصلاح خطأ إنتاجي دقيق في حسابات الفوترة أو قفل الجلسات، ما العادة الدائمة التي تمنع عودة ذلك الخطأ صمتا بعد أشهر؟"
    },
    correct: {
      en: "Add an automated Regression Test mimicking the bug (fails before, passes after)",
      ar: "إضافة اختبار تراجع آلي يحاكي الخلل بدقة (يفشل قبله وينجح بعده) في حزمة CI الدائمة"
    },
    distractors: [
      {
        en: "Leave manual sticky notes asking future engineers kindly not to edit that fragile service file",
        ar: "كتابة ملاحظة تحذيرية تطلب من المطورين يدويا عدم لمس أو تعديل ذلك الملف البرمجي لاحقا"
      },
      {
        en: "Disable previous unit test files so new feature releases never fail old edge checks",
        ar: "إيقاف الاختبارات القديمة كي لا تعرقل الإطلاقات الجديدة"
      },
      {
        en: "Test the fix once manually via Postman locally and clear terminal logs afterward",
        ar: "اختبار الإصلاح يدويا مرة واحدة عبر Postman محليا ثم الاكتفاء بذلك"
      }
    ],
    explanation: {
      en: "Every escaped bug reveals a hole in existing tests; sealing it with a permanent regression test makes the codebase strictly stronger over time.",
      ar: "كل خطأ وصل للإنتاج دليل على حالة غير مغطاة؛ وتحويله لاختبار دائم يحمي الإصدارات القادمة للأبد."
    }
  },
  {
    id: "V2-SE-113",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Testing Methodologies",
    subtopic: "Mutation Testing / Coverage Illusion",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A team achieves 95% line coverage cleanly, yet misses terrible bugs because their tests call functions without asserting real return values! What metric/technique exposes weak assertions?",
      ar: "حقق فريق 95% تغطية أسطر لكن أخطاء فادحة ما زالت تمر لأن الاختبارات تستدعي الدوال دون تحققات قوية! أي تقنية تكشف ضعف جودة التأكيدات (Assertions)؟"
    },
    correct: {
      en: "Injects tiny code faults (`>` to `>=`, `+` to `-`) checking if tests catch them",
      ar: "حقن طفرات صغيرة (`>` إلى `>=`) للتحقق من التقاط الاختبارات لها"
    },
    distractors: [
      {
        en: "Increasing font sizes and switching CSS colors inside automated HTML coverage pie chart summaries only",
        ar: "تكبير خطوط الرسوم البيانية وتعديل ألوان قوالب تقارير التغطية HTML الساكنة دون اختبار أي شيفرة برمجية"
      },
      {
        en: "Running identical zero-assertion smoke loops ten times sequentially",
        ar: "تكرار نفس الاختبارات الفارغة من التحققات عشر مرات متتالية"
      },
      {
        en: "Removing try/catch error handlers globally across production API controllers",
        ar: "إزالة معالجات الأخطاء من متحكمات الخادم الإنتاجية"
      }
    ],
    explanation: {
      en: "Coverage proves lines EXECUTED, NOT that behaviors were VERIFIED! Survived mutants immediately flag toothless tests missing assertions.",
      ar: "نسبة التغطية تقيس مرور التنفيذ لا قوة الاختبار؛ واختبار الطفرات يقيس قدرة اختباراتك الحقيقية على اصطياد الأخطاء عند وقوعها."
    }
  },

  // sess-se-tst-tdd-doubles (4)
  {
    id: "V2-SE-114",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Red-Green-Refactor Cycle",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Test-Driven Development (TDD), what sequence constitutes one disciplined Red-Green-Refactor micro-cycle?",
      ar: "في التطوير الموجه بالاختبارات (TDD)، ما التسلسل الدقيق لدورة (أحمر - أخضر - إعادة هيكلة)؟"
    },
    correct: {
      en: "Red (failing test) -> Green (minimal passing code) -> Refactor (clean keeping green)",
      ar: "Red: اختبار فاشل -> Green: أبسط كود ينجح -> Refactor: تنظيف البنية مع بقاء النجاح"
    },
    distractors: [
      {
        en: "Write two thousand lines first, skip cleanup forever, and mute failing CI suites permanently",
        ar: "كتابة ألفي سطر تطبيقي أولا وإهمال إعادة الهيكلة ثم تعطيل فحوصات الاختبار الفاشلة في CI"
      },
      {
        en: "Green: write all unit tests already passing on empty functions -> Red: break production code manually",
        ar: "البدء باختبارات ناجحة على دوال فارغة ثم كسر الإنتاج يدويا"
      },
      {
        en: "Refactor architecture for two months before clarifying requirements or writing any test cases",
        ar: "إعادة هيكلة المعمارية لشهرين قبل كتابة أي اختبار أو تحديد متطلب"
      }
    ],
    explanation: {
      en: "Seeing the test FAIL first (Red) proves the test actually checks the requirement (not a false positive), while the green safety net makes Refactoring fearless!",
      ar: "رؤية الفشل أولا تضمن صدق الاختبار، واجتيازه ثم التحسين يضمن نظافة الكود وبساطته وعدم إضافة تعقيد زائد."
    }
  },
  {
    id: "V2-SE-115",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Stub vs Mock vs Fake",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Gerard Meszaros's Test Doubles taxonomy, differentiate Stub, Mock, and In-Memory Fake accurately.",
      ar: "في تصنيف بدائل الاختبار (Test Doubles)، فرّق بدقة بين Stub و Mock و In-Memory Fake."
    },
    correct: {
      en: "Stub supplies canned returns; Mock also asserts call expectations; Fake is a real lightweight working impl",
      ar: "Stub يعيد قيما جاهزة؛ Mock يتحقق من الاستدعاءات؛ Fake تنفيذ عملي خفيف بالذاكرة"
    },
    distractors: [
      {
        en: "Mocks execute live real Visa credit card payments on test accounts whereas Stubs delete production databases",
        ar: "Mock ينفذ خصومات مالية حقيقية على البطاقات بينما يحذف Stub القاعدة"
      },
      {
        en: "Fakes strictly forbid any unit test assertions while Mocks require external AWS cloud deployments",
        ar: "Fake يمنع التأكيدات بينما يتطلب Mock نشرا سحابيا حقيقيا"
      },
      {
        en: "All three terms are exact aliases describing production Postgres primary servers",
        ar: "المصطلحات الثلاثة مترادفات لخوادم PostgreSQL الإنتاجية الفعلية"
      }
    ],
    explanation: {
      en: "Over-mocking private internals couples tests tightly to implementation structure causing brittle tests on refactors; clean Fakes/stubs at external I/O boundaries test behavior cleanly!",
      ar: "الإفراط في ربط Mocks بالتفاصيل الداخلية يجعل الاختبارات هشة تنكسر مع أي تحسين؛ أما Fakes أو Stubs عند حدود الخدمات الخارجية فتمنح ثقة عالية."
    }
  },
  {
    id: "V2-SE-116",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Over-Mocking Hazard",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Your checkout unit tests strictly mock EVERY repository call, returning happy objects without touching SQL, so all 200 unit tests pass - yet production crashes on a broken EF Core query/FK column name! Why?",
      ar: "نجحت 200 اختبار وحدة كلها لأنها استخدمت Mocks لكل مستودع بيانات، لكن الإنتاج تعطل فورا بسبب خطأ في اسم عمود SQL/EF! ما الدرس الهندسي؟"
    },
    correct: {
      en: "Mocks test your assumptions, NOT real SQL, migrations, indexes, or DB constraints",
      ar: "الـ Mock يختبر افتراضاتك لا استعلامات SQL ولا القيود والفهارس؛ يلزم تكامل حقيقي"
    },
    distractors: [
      {
        en: "PostgreSQL query grammar bugs only happen on physical production CPUs and never appear in Docker DBs",
        ar: "أخطاء صياغة SQL لا تقع إلا على معالجات خوادم الإنتاج ولا يمكن رصدها مطلقا في حاويات الاختبار"
      },
      {
        en: "Unit tests should delete integration test suites so mocks hold a complete monopoly on QA",
        ar: "ينبغي إلغاء اختبارات التكامل والاعتماد على Mocks وحدها"
      },
      {
        en: "Database schema constraints are checked strictly by CSS browser validators on submit",
        ar: "قيود قاعدة البيانات يفحصها المتصفح عبر CSS عند الإرسال"
      }
    ],
    explanation: {
      en: "Use fast unit tests for pure business math/rules, and real containerized Postgres/InMemory-DB-compatible integration tests at persistence boundaries!",
      ar: "المزج الذكي يختبر المنطق الحسابي السريع في الوحدة، ويتحقق من التهجيرات والاستعلامات والأقفال ضد محرك قاعدة فعلي في التكامل."
    }
  },
  {
    id: "V2-SE-117",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Eliminating Flaky Tests",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What common engineering mistakes create 'Flaky Tests' (passing 9 times out of 10, failing unpredictably in CI) and how should they be eliminated?",
      ar: "ما الأسباب الشائعة وراء 'الاختبارات المتذبذبة' (Flaky Tests التي تنجح أحيانا وتفشل عشوائيا)، وكيف نعالجها جذريا؟"
    },
    correct: {
      en: "Fixed `sleep()`, wall-clock leaks, & shared state; fix via injected clocks/isolation",
      ar: "الاعتماد على `sleep()` وساعة النظام وحالة مشتركة؛ حلها بالحقن والعزل الكامل"
    },
    distractors: [
      {
        en: "Instruct engineers to repeatedly hit Re-run five consecutive times on red CI jobs until passing",
        ar: "توجيه المطورين لإعادة تشغيل اختبارات CI الفاشلة خمس مرات متتالية حتى تنجح بالصدفة"
      },
      {
        en: "Multiply all fixed sleep delays from 200ms up to 60 seconds inside every unit test",
        ar: "زيادة مدد الانتظار العشوائي في كل اختبار وحدة من 200ms إلى 60 ثانية"
      },
      {
        en: "Run unit tests once per quarter strictly inside unisolated live production servers",
        ar: "تشغيل اختبارات الوحدات مرة كل ربع سنة على خادم الإنتاج الفعلي"
      }
    ],
    explanation: {
      en: "Once developers stop trusting CI ('oh just flaky again'), real bugs slip straight past red builds; deterministic clocks/data + event waits restore 100% trust.",
      ar: "تسامح الفريق مع اختبار متذبذب يقتل الثقة بنظام CI، فتُمرَّر الأخطاء الحقيقية ظنا أنها 'تذبذب معتاد'."
    }
  },

  // unit-se-quality-assurance: 16 Qs across 2 sessions (8 + 8)
  {
    id: "V2-SE-118",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "QA vs QC vs Testing",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does Quality Assurance (QA) differ systematically from Quality Control (QC / Testing)?",
      ar: "كيف يختلف ضمان الجودة (Quality Assurance - QA) منهجيا عن ضبط الجودة / الاختبار (Quality Control - QC)؟"
    },
    correct: {
      en: "QA proactively prevents defects via standards/CI; QC reactively tests outputs",
      ar: "QA استباقي يمنع العيب بالعملية والمعايير؛ و QC فحص لاحق للمنتج لاكتشافه"
    },
    distractors: [
      {
        en: "QA specialists write database table schemas exclusively while QC testers author browser HTML layouts",
        ar: "يكتب مهندسو QA هياكل جداول القاعدة فقط بينما ينشئ مختبرو QC واجهات وشاشات المتصفح فقط"
      },
      {
        en: "QC prevents defects before coding starts whereas QA only runs manual mouse testing after shipping",
        ar: "يمنع QC العيوب قبل البدء بينما يكتفي QA بالنقر اليدوي بعد الإطلاق"
      },
      {
        en: "QA and QC refer solely to measuring server room electricity voltage efficiency",
        ar: "يشير المصطلحان حصرا لقياس كفاءة الجهد الكهربائي في غرفة الخوادم"
      }
    ],
    explanation: {
      en: "Testing catches bugs you built; QA builds processes (type checking, code review, specs, regression gates) that prevent creating defects in the first place.",
      ar: "كلاهما متكامل: الاختبار يكتشف الخلل في المخرج، والـ QA يحصّن بيئة ومسار العمل لمنع تسرب الخلل أصلا."
    }
  },
  {
    id: "V2-SE-119",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "Effective Peer Code Review",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why should automated formatters/linters handle whitespace/indentation BEFORE human Peer Code Review begins?",
      ar: "لماذا ينبغي لأدوات التنسيق والفحص الآلي (Formatters/Linters) معالجة المسافات وتنسيق الأقواس قبل بدء المراجعة البشرية للكود؟"
    },
    correct: {
      en: "Saves peer reviewers from style/spacing nits so they inspect logic bugs, races, and security flaws",
      ar: "توفير طاقة المراجعين من جدل التنسيق ليركزوا على المنطق والسباقات والثغرات الأمنية"
    },
    distractors: [
      {
        en: "Human engineers understand CPU branch predictors worse than automated Prettier formatters",
        ar: "المهندسون أقل فهما لمتنبئات المعالج من أداة تنسيق النصوص"
      },
      {
        en: "Linters automatically prove mathematical security and business requirement validation with zero human reading",
        ar: "تثبت أدوات Linter صحة متطلبات العمل والأمان التام دون قراءة بشرية"
      },
      {
        en: "Prettier formatting compresses production JavaScript bundles cleanly down to 10% size",
        ar: "يقلص تنسيق الشيفرة حجم الحزمة الإنتاجية إلى العُشر تلقائيا"
      }
    ],
    explanation: {
      en: "Automate mechanical rules (Prettier/ESLint/dotnet format) in CI so peer reviews stay constructive, respectful, and sharply technical.",
      ar: "أتمتة القواعد الشكلية يزيل الاحتكاك الشخصي في المراجعة ويرفع تركيز المراجعين على جوهر الهندسة."
    }
  },
  {
    id: "V2-SE-120",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "SAST vs DAST Security Scanning",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How do SAST (Static Application Security Testing) and DAST (Dynamic Application Security Testing) complement each other in a QA pipeline?",
      ar: "كيف يتكامل الاختبار الأمني الساكن (SAST) والاختبار الأمني الديناميكي (DAST) في مسار الجودة؟"
    },
    correct: {
      en: "SAST scans source/bytecode statically for flaws & secrets; DAST probes the live running app externally",
      ar: "SAST يفحص الشيفرة ساكنة مبكرا؛ بينما يختبر DAST التطبيق الحي من الخارج وقت التشغيل"
    },
    distractors: [
      {
        en: "DAST reads source code offline locally whereas SAST sends HTTP attack payloads into live production banks",
        ar: "يفحص DAST الشيفرة محليا بينما يهاجم SAST الأنظمة الحية عبر HTTP"
      },
      {
        en: "Using TypeScript strict compilation eliminates 100% of broken authorization checks and CSRF holes globally",
        ar: "التدقيق الصارم في TypeScript يلغي كل ثغرات الصلاحيات و CSRF تماما"
      },
      {
        en: "Both scanners execute strictly inside hardware CPU network cables rejecting invalid MAC frames",
        ar: "كلا الفاحصين يعملان داخل كوابل الشبكة الفيزيائية لرفض إطارات MAC"
      }
    ],
    explanation: {
      en: "Plus SCA (Software Composition Analysis) checking vulnerable open-source NuGet/npm packages in your dependency tree (`npm audit` / Dependabot).",
      ar: "المزيج الذهبي (SAST على الكود + SCA للحزم الخارجية + DAST على النسخة المشغلة) يحمي التطبيق من زوايا متعددة."
    }
  },
  {
    id: "V2-SE-121",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "Small PRs Beat Monster PRs",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Empirical studies (SmartBear/Google) show defect-detection effectiveness drops sharply once a Pull Request exceeds ~400 lines of diff. Why?",
      ar: "تثبت الدراسات العملية هبوط دقة اكتشاف العيوب بشدة عندما يتجاوز طلب الدمج (PR) نحو 400 سطر معدل. ما السبب الواقعي؟"
    },
    correct: {
      en: "Huge diffs breed 'LGTM' fatigue; concise 150-300 line PRs let peers inspect deeply",
      ar: "التعديل الضخم يصيب المراجع بالإرهاق؛ أما التعديل المركز فيُفحص بمنطقه وحالاته"
    },
    distractors: [
      {
        en: "GitHub repository web servers reject pull request diffs exceeding 500 bytes at SSH push verification",
        ar: "ترفض خوادم مستودعات GitHub تقنيا استقبال أي طلب دمج يتجاوز 500 بايت عند الدفع"
      },
      {
        en: "Splitting big work into small stacked commits doubles compiler runtime overhead ten times",
        ar: "تقسيم التعديل الكبير إلى مراحل متتالية يضاعف وقت الترجمة عشر مرات"
      },
      {
        en: "Large PRs automatically synthesize complete architectural documentation diagrams safely",
        ar: "الدمج الضخم ينشئ تلقائيا رسومات معمارية كاملة صحيحة"
      }
    ],
    explanation: {
      en: "Break features behind Feature Flags or clean vertical steps so every PR stays digestible, reviewable, and safely revertible.",
      ar: "مقولة شهيرة في المراجعات: أرسل 10 أسطر فيجدون 10 ملاحظات؛ أرسل 2000 سطر فيكتبون 'يبدو جيدا!'."
    }
  },
  {
    id: "V2-SE-122",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "Fagan Inspection Efficiency",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why are structured Peer Inspections of SRS specs, DB schemas, and critical auth code historically ranked among the highest-ROI defect-removal techniques?",
      ar: "لماذا تُصنف مراجعات الأقران المهيكلة (Peer Inspections) للمواصفات وجداول البيانات وأكواد الأمان ضمن أعلى أساليب كشف العيوب عائدا على الاستثمار؟"
    },
    correct: {
      en: "Reviewers spot logic & security design flaws early BEFORE tests even exist",
      ar: "الفحص البشري يلتقط خلل التصميم والأمان مبكرا قبل كتابة الاختبارات"
    },
    distractors: [
      {
        en: "Manual peer inspections replace unit suites, integration checks, and live browser tests permanently",
        ar: "تغني المراجعات البشرية نهائيا عن كتابة اختبارات الوحدات والتكامل واختبارات المتصفح الشاملة"
      },
      {
        en: "Formal walkthroughs delete runtime database indexes reducing SQL queries automatically",
        ar: "الجلسات الرسمية تحذف فهارس القاعدة تلقائيا"
      },
      {
        en: "Peer reviewers get penalized financially unless zero bugs exist in the author's PR",
        ar: "يُعاقب المراجعون ماليا إذا خلت المراجعة من ملاحظات"
      }
    ],
    explanation: {
      en: "Inspection + Static Analysis + Automated Tests together detect far higher defect rates than any single technique alone.",
      ar: "جمع الفحص البشري المنظم مع التحليل الساكن والاختبارات الآلية يرفع نسبة اصطياد العيوب لما فوق 95%."
    }
  },
  {
    id: "V2-SE-123",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "Blameless Review Culture",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In healthy engineering teams, what distinguishes constructive Code Review feedback from toxic nitpicking?",
      ar: "في الفرق الهندسية الصحية، ما الذي يميز الملاحظة البناءة في مراجعة الكود عن التصيد المسموم؟"
    },
    correct: {
      en: "Critique code calmly explaining 'why', mark style preferences `nit:`, flag real bugs",
      ar: "نقد الكود لا الشخص بشرح السبب، ووسم الملاحظات الذوقية بـ `nit:` وعزل العيوب المانعة"
    },
    distractors: [
      {
        en: "Reject pull requests for four straight days over unreasoned personal variable formatting tastes",
        ar: "تعليق دمج الطلبات أربعة أيام بسبب ذوق شخصي في تسمية متغير دون أي تعليل تقني منطقي"
      },
      {
        en: "Skip reading any security-sensitive authentication code just to finish queue reviews fastest",
        ar: "تجاوز قراءة شيفرات الأمان لتصفير طابور المراجعة سريعا"
      },
      {
        en: "Never write positive feedback or praise clean architectural refactors in pull requests",
        ar: "الامتناع تماما عن تقدير الحلول النظيفة أو توضيح الجوانب الإيجابية"
      }
    ],
    explanation: {
      en: "Ask curious questions ('What happens if concurrent requests race here?') rather than issuing harsh commands ('You forgot locks again!').",
      ar: "المراجعة استثمار جماعي في جودة المستودع ونقل المعرفة، ولا ينبغي أن تتحول لصراع أنانية."
    }
  },
  {
    id: "V2-SE-124",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "Type Safety & Static Analysis",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does strict static typing (`tsc --noEmit`, C# nullable analysis, Rust borrow checker) eliminate entire classes of production runtime crashes automatically?",
      ar: "كيف تقضي أنظمة الأنواع الساكنة الصارمة (`tsc --noEmit`، تحقق Null في C#، فاحص Rust) على فئات كاملة من أعطال الإنتاج قبل التشغيل؟"
    },
    correct: {
      en: "Proves invalid shapes, null holes, & API field mismatches statically at build time",
      ar: "صيد الحالات المستحيلة ونقص فحص الفارغ واختلاف عقود API وقت الترجمة عبر كل المسارات"
    },
    distractors: [
      {
        en: "TypeScript compiler checks prove SQL business queries obey corporate tax law percentages cleanly",
        ar: "تثبت مدققات الأنواع الساكنة مطابقة منطق الحساب لقوانين الضرائب المالية والتجارية بدقة"
      },
      {
        en: "Static types compile JavaScript web bundles straight into Linux GPU drivers cleanly",
        ar: "تترجم الأنواع الساكنة حزم الويب مباشرة إلى تعريفات رسوميات Linux"
      },
      {
        en: "Using `any` casts everywhere inside TypeScript maximizes runtime compiler protection effortlessly",
        ar: "استخدام نوع `any` في كل مكان يرفع حماية المترجم للحد الأقصى"
      }
    ],
    explanation: {
      en: "Runtime tests check the sample inputs you thought to write; type checkers verify invariants globally on EVERY call site (unless bypassed with `any`!).",
      ar: "الاختبار يفحص الأمثلة المختارة، أما فحص الأنواع فيحمي كل نقاط الاستدعاء في كامل المشروع شريطة عدم التحايل عليه بـ `any`."
    }
  },
  {
    id: "V2-SE-125",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "Quality Assurance",
    subtopic: "Dependency Auditing & Supply Chain",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do modern QA security gates enforce Lockfiles (`package-lock.json` / `packages.lock.json`) plus CVE vulnerability audits in CI?",
      ar: "لماذا تفرض بوابات الأمان والجودة الحديثة ملفات القفل (Lockfiles) وفحص الثغرات المعروفة (CVE Audit) آليا داخل CI؟"
    },
    correct: {
      en: "Lockfiles guarantee repeatable builds & catch silent supply-chain CVEs cleanly",
      ar: "Lockfile يثبّت الإصدارات عبر الأجهزة ويمنع التسلل الصامت للثغرات مع التدقيق"
    },
    distractors: [
      {
        en: "Lockfiles strip unused third-party JavaScript dependency modules out of final production containers",
        ar: "تضغط ملفات القفل المكتبات الخارجية وتزيلها من صور الإنتاج النهائية للحاويات تماما"
      },
      {
        en: "Upgrading transitive dependencies randomly on every `npm install` guarantees zero breaking changes",
        ar: "التحديث العشوائي التلقائي للاعتماديات عند كل بناء يضمن عدم حدوث أي عطل"
      },
      {
        en: "Supply chain CVEs never affect backend services unless written manually by in-house staff",
        ar: "ثغرات سلسلة التوريد لا تمس الخدمات إلا إذا كتبها موظفو الشركة أنفسهم"
      }
    ],
    explanation: {
      en: "80%+ of a modern codebase is third-party dependencies; deterministic lockfiles (`npm ci`) + CVE scanning prevent silent supply-chain hijacks.",
      ar: "أغلب الكود المشغل اليوم يعتمد على حزم خارجية؛ فتثبيت التبصيمات وفحص الثغرات ركن أساسي في أمان سلاسل الإمداد."
    }
  },

  // sess-se-qa-metrics-gates (8)
  {
    id: "V2-SE-126",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "Defect Density & Escaped Defects",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What does the 'Defect Escape Rate' metric measure, and why do teams value it alongside internal Defect Density?",
      ar: "ماذا يقيس مؤشر 'معدل تسرب العيوب' (Defect Escape Rate)، ولماذا تهتم به الفرق بجانب كثافة العيوب الداخلية؟"
    },
    correct: {
      en: "Share of bugs missed by dev/QA and hit by users in prod (`prod / total`)",
      ar: "نسبة العيوب التي أفلتت من الفحص واكتشفها المستخدم بالإنتاج من الإجمالي"
    },
    distractors: [
      {
        en: "Measures strictly how fast developers hit Merge on pull requests before security scans finish running",
        ar: "تقيس فقط مدى سرعة ضغط المطورين على زر الدمج قبل اكتمال فحوصات الأمان في خطوط الإنتاج"
      },
      {
        en: "The ratio of lines deleted compared to lines inserted in formatting commits",
        ar: "نسبة الأسطر المحذوفة إلى المضافة في تعديلات التنسيق"
      },
      {
        en: "Count of intentional HTTP 404 warnings logged by web search crawlers hourly",
        ar: "عدد تحذيرات 404 العادية المسجلة من زواحف البحث"
      }
    ],
    explanation: {
      en: "Finding 50 bugs in pre-merge testing with 1 escaped to prod beats '0 bugs logged internally' while 25 outages crash users!",
      ar: "ارتفاع العيوب المكتشفة داخل المختبر مع انخفاض المتسربة للإنتاج دليل قوة الفحص لا ضعفه؛ فالهدف حماية المستخدم لا تجميل الأرقام."
    }
  },
  {
    id: "V2-SE-127",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "Error Budgets & SLOs",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Site Reliability Engineering (SRE), how do Service Level Objectives (SLOs) and 'Error Budgets' end the constant war between Dev ('ship faster!') and Ops ('freeze releases!')?",
      ar: "في هندسة موثوقية المواقع (SRE)، كيف تنهي أهداف مستوى الخدمة (SLO) و'ميزانية الأخطاء' (Error Budget) الصراع التقليدي بين المطورين (أسرع!) والتشغيل (تجميد!)؟"
    },
    correct: {
      en: "99.9% SLO leaves 0.1% Error Budget: launch while positive, freeze if burned",
      ar: "الـ 0.1% ميزانية الأخطاء: ننشر الميزات ما دامت متاحة، ونجمد الإطلاق لو نضبت"
    },
    distractors: [
      {
        en: "Error budgets mandate disabling Prometheus dashboards completely whenever uptime slips below 99%",
        ar: "تفرض ميزانية الأخطاء إطفاء لوحات المراقبة والتنبيهات نهائيا بمجرد هبوط التوافر دون 99%"
      },
      {
        en: "Teams chase arbitrary 100.000% zero-failure perfection banning every code deployment permanently",
        ar: "تسعى الفرق لوهم 100.000% انعدام الأعطال بوقف كل التحديثات للأبد"
      },
      {
        en: "Error budgets measure financial fines automatically billed to individual on-call software developers",
        ar: "تقيس ميزانية الأخطاء الغرامات المالية المخصومة من رواتب المهندسين"
      }
    ],
    explanation: {
      en: "Shared objective numbers replace political blame with aligned policy: ship fast within safety budget, slow down automatically when reliability drops.",
      ar: "توحد ميزانية الأخطاء المطورين والتشغيل حول معيار رقمي موضوعي يضبط إيقاع السرعة مقابل الاستقرار."
    }
  },
  {
    id: "V2-SE-128",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "SLI vs SLO vs SLA",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Distinguish SLI (Indicator), SLO (Objective), and SLA (Agreement) accurately in production quality governance.",
      ar: "فرّق بدقة بين المؤشر (SLI) والهدف (SLO) والاتفاقية التعاقدية (SLA) في حوكمة جودة الإنتاج."
    },
    correct: {
      en: "SLI = measured value; SLO = internal goal; SLA = legal client contract + penalties",
      ar: "SLI = القياس الفعلي؛ SLO = الهدف الداخلي؛ SLA = العقد القانوني وعقوباته للعميل"
    },
    distractors: [
      {
        en: "External SLA sits stricter than internal SLO so engineers silence alerts until client penalties",
        ar: "يكون العقد SLA أشد صرامة من SLO الداخلي فيتجاهل المهندسون كل إنذار حتى تقع الغرامات"
      },
      {
        en: "SLI denotes automated SQL schema migrations while SLO governs frontend icon sprite bundles",
        ar: "يشير SLI لتهجير القاعدة و SLO لحزم أيقونات الواجهة"
      },
      {
        en: "All three represent synonymous UI automated Playwright assertion timeouts",
        ar: "تمثل الثلاثة مهلات اختبارات الواجهة الآلية بالترادف"
      }
    ],
    explanation: {
      en: "Internal SLO MUST stay tighter than external SLA (e.g., SLO 99.95% vs SLA 99.9%) giving an operational safety buffer to fix incidents before breaking contracts.",
      ar: "يبقى الهدف الداخلي SLO أشد صرامة من العقد الخارجي SLA لمنح الفريق هامش أمان للتدخل قبل المساس بالتزام العميل."
    }
  },
  {
    id: "V2-SE-129",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "Go/No-Go Release Checklist",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Before executing a high-risk production database schema migration & release, what essential Release Gate safeguards MUST pass?",
      ar: "قبل تنفيذ نشر إنتاجي وتهجير قاعدة بيانات حساس، ما بوابات الجاهزية (Release Gates) الضروري استيفاؤها؟"
    },
    correct: {
      en: "Passing CI checks, tested DB rollback + backup, clean scan, staging & alerts",
      ar: "نجاح CI، نسخة احتياطية وخطة تراجع مجربة، فحص أمان، اختبار Staging، ومراقبة مفعلة"
    },
    distractors: [
      {
        en: "Merging experimental code directly from personal developer laptops skipping backups and CI runs",
        ar: "الدمج المباشر من حاسوب المطور دون تشغيل اختبارات آلية أو أخذ نسخة احتياطية قبل التهجير"
      },
      {
        en: "Disable error logging temporarily so production dashboards stay strictly green on deploy night",
        ar: "تعطيل تسجيل الأخطاء مؤقتا ليلة الإطلاق كي تبدو اللوحة خضراء"
      },
      {
        en: "Deploy destructive `DROP COLUMN` changes simultaneously before rolling out new server code",
        ar: "حذف الأعمدة القديمة أولا قبل تحديث خوادم الكود الحية"
      }
    ],
    explanation: {
      en: "Zero-downtime migrations use Expand-Contract steps cleanly alongside tested backups & live health dashboards.",
      ar: "الإطلاق المحترف يفترض إمكانية حدوث عطل مفاجئ فيجهز النسخ الاحتياطي والتحديث المتوافق عكسيا (Expand-Contract) وخطة التراجع سلفا."
    }
  },
  {
    id: "V2-SE-130",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "Defect Severity vs Priority",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Differentiate Defect SEVERITY (technical impact) from Defect PRIORITY (business fix urgency) with an example.",
      ar: "ميّز بين 'شدة العطل' (Severity - الأثر التقني) و'أولوية الإصلاح' (Priority - الإلحاح التجاري) بمثال واضح."
    },
    correct: {
      en: "Homepage typo = Low Severity / High Priority; dead hidden tool crash = opposite",
      ar: "خطأ الشعار الرئيسي: شدة منخفضة وأولوية عالية؛ وعطل أداة قديمة مخفية بالعكس"
    },
    distractors: [
      {
        en: "Bug Severity measures browser button font size while Priority strictly ranks CPU cache hit ratios",
        ar: "الشدة تقيس حجم خط الأزرار بالواجهة والأولوية تقيس حصرا نسب إصابة كاش المعالج في الخادم"
      },
      {
        en: "Both labels always carry exact identical P1 urgency regardless of user traffic exposure",
        ar: "يحمل التصنيفان دائما نفس الأولوية القصوى بصرف النظر عن تعرض المستخدمين"
      },
      {
        en: "Low-severity defects must strictly crash payment gateways before QA logs them into trackers",
        ar: "يجب أن يُسقط العطل منخفض الشدة بوابة الدفع قبل تسجيله في نظام التتبع"
      }
    ],
    explanation: {
      en: "QA/Engineering assesses Severity (crash, data loss, minor visual); Product + Engineering triage Priority using frequency, user exposure, and business impact.",
      ar: "الشدة تصف عمق الخلل في البرنامج، والأولوية تحدد ترتيب الإصلاح بحسب تكرار الاستخدام وأهميته للمستخدمين والأعمال."
    }
  },
  {
    id: "V2-SE-131",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "MTTD & MTTR Metrics",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "During an outage timeline, how do MTTD (Mean Time to Detect) and MTTR (Mean Time to Recover/Restore) combine cleanly?",
      ar: "في مسار زمني لحادثة توقف إنتاجي، كيف يترابط متوسط زمن الاكتشاف (MTTD) ومتوسط زمن الاسترداد (MTTR)؟"
    },
    correct: {
      en: "Alerts cut MTTD to seconds; flags, automated rollbacks & runbooks slash MTTR fast",
      ar: "المراقبة والتنبيه تقلص زمن الاكتشاف MTTD؛ ومفاتيح الميزات والتراجع والكتيبات تقلص MTTR"
    },
    distractors: [
      {
        en: "Waiting passively for angry customer support emails drives MTTD cleanly down near zero minutes",
        ar: "الانتظار السلبي لشكاوى العملاء في البريد يخفض زمن اكتشاف الأعطال MTTD إلى الصفر تقريبا"
      },
      {
        en: "MTTR measures developer time spent debating blame in meetings instead of restoring traffic",
        ar: "يقيس MTTR وقت جدال المطورين لتوزيع اللوم بدلا من إعادة تشغيل الخدمة"
      },
      {
        en: "MTTD drops automatically when production telemetry logs are disabled completely",
        ar: "ينخفض MTTD تلقائيا عند تعطيل كل سجلات الإنتاج"
      }
    ],
    explanation: {
      en: "Total customer outage impact ~ MTTD + MTTR; fast rollback (`< 2 min`) + proactive canary alerts protect users far better than fragile 'hope nothing breaks' launches.",
      ar: "تقليص كلا الزمنين يقلل أثر الأخطاء الحتمية: التنبيه اللحظي يكشف المشكلة سريعا، والتراجع بضغطة زر يعيد الأمان قبل تفاقم الخسارة."
    }
  },
  {
    id: "V2-SE-132",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "Staging Environment Parity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does the Twelve-Factor App principle insist on Dev / Staging / Production Parity (same OS, Postgres engine, TLS setup, realistic data scale)?",
      ar: "لماذا يصر مبدأ التطبيقات الاثني عشر (12-Factor Dev/Prod Parity) على مطابقة بيئة التجربة Staging لبيئة الإنتاج قدر الإمكان؟"
    },
    correct: {
      en: "Catches SQLite vs Postgres, path-casing, proxy & empty-table mismatches early",
      ar: "يكشف مفاجآت اختلاف SQLite عن Postgres وحساسية المسارات والوكيل وبيانات الاختبار"
    },
    distractors: [
      {
        en: "Environment parity attempts to duplicate expensive enterprise datacenter power wattage inside laptops",
        ar: "تطابق البيئات يهدف إلى استنساخ استهلاك الكهرباء العالي لمراكز البيانات على أجهزة المطورين"
      },
      {
        en: "Using completely incompatible mock database products in testing maximizes production deployment confidence",
        ar: "استخدام محرك قواعد بيانات مختلف تماما في الاختبار يعزز ثقة الإنتاج"
      },
      {
        en: "Production parity skips container Dockerfiles completely opting for manual FTP file uploads",
        ar: "يستغني التطابق عن الحاويات تماما مفضلا رفع الملفات يدويا بـ FTP"
      }
    ],
    explanation: {
      en: "Containers (Docker), Infrastructure-as-Code, and identical PostgreSQL versions verify queries, indexes, and SSL headers cleanly before prod sees traffic.",
      ar: "استخدام نفس المحرك والتهيئة عبر Docker قبل الإنتاج يكشف أعطال الفهارس والأذونات والحساسية للأحرف الكبيرة مبكرا."
    }
  },
  {
    id: "V2-SE-133",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Release Gates",
    subtopic: "Smoke vs Sanity vs Load Testing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How do Smoke Testing, Sanity Testing, and Load/Stress Testing differ in purpose within a QA verification strategy?",
      ar: "كيف يختلف اختبار الدخان (Smoke Test) واختبار المعقولية (Sanity Test) واختبار الحمل/الضغط (Load/Stress) في أهدافها؟"
    },
    correct: {
      en: "Smoke verifies broad system vitality; Sanity checks one fix; Load tests scale bounds",
      ar: "Smoke لفحص الحياة بعد النشر؛ Sanity لإصلاح محدد؛ والحمل لقياس الأداء ونقطة الانهيار"
    },
    distractors: [
      {
        en: "Load suites delete remote Git repositories while Sanity inspects physical fan sensor thermal readings",
        ar: "حزمة الحمل تحذف المستودع بينما يفحص اختبار Sanity قراءات حرارة مراوح الخادم الفيزيائية"
      },
      {
        en: "Smoke tests run exhaustive multi-day performance simulations before verifying login buttons work",
        ar: "تشغل اختبارات الدخان محاكاة ضغط لأيام قبل التأكد من فتح شاشة الدخول"
      },
      {
        en: "Sanity checks ignore specific modified bug patches while repeating random unrelated UI styling",
        ar: "يتجاهل Sanity موضع الإصلاح المحدد ويركز على ألوان غير مرتبطة"
      }
    ],
    explanation: {
      en: "Quick Smoke gates catch broken builds in < 60 seconds; focused Sanity confirms targeted fixes; Load tests expose N+1 queries and connection-pool exhaustion before real traffic spikes.",
      ar: "كل اختبار يجيب عن سؤال محدد في الوقت المناسب: هل النظام حي؟ هل التعديل سليم؟ وهل يصمد أمام آلاف المستخدمين؟"
    }
  },

  // unit-se-version-control: 12 Qs across 3 sessions (4 + 3 + 5)
  {
    id: "V2-SE-134",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Git Object Graph Model",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Inside `.git/objects`, what four fundamental object types compose Git's content-addressable DAG rather than storing plain diffs per file?",
      ar: "داخل مجلد `.git/objects`، ما أنواع الكائنات الأربعة الأساسية التي تبني رسم Git الموجه اللادوري (DAG) بدلا من مجرد حفظ فروق نصوص متسلسلة؟"
    },
    correct: {
      en: "Blob (file bytes), Tree (dir), Commit (tree + parents + info), Annotated Tag",
      ar: "Blob (الملف)، Tree (الدليل)، Commit (الشجرة والآباء والوصف)، Annotated Tag"
    },
    distractors: [
      {
        en: "Database Table Row, Ethernet Hardware MAC Header, Virtual Page Frame, and Auth JWT Token Payload",
        ar: "صف قاعدة بيانات SQL، وترويسة MAC، وإطار صفحة ذاكرة RAM، وحمولة رمز التوثيق JWT"
      },
      {
        en: "Only chronological forward line-delta patches chained strictly along one linear branch",
        ar: "فروقات أسطر زمنية متسلسلة فقط على فرع وحيد"
      },
      {
        en: "Branch, Stash, Webhook, and Continuous Integration Artifact Logs",
        ar: "الفرع، والمخبأ Stash، و Webhook، وسجلات CI"
      }
    ],
    explanation: {
      en: "Each Git commit points to a full Tree snapshot (deduplicating unchanged Blobs cleanly by SHA hash!) and parent commit(s) - making checkout and branching O(1) lightweight pointer updates!",
      ar: "الالتزام في Git يشير للقطة كاملة مع إعادة مشاركة كل الملفات غير المعدلة بالتبصيمة (Blob)، مما يجعل الفروع مجرد مؤشرات بـ 41 بايتا!"
    }
  },
  {
    id: "V2-SE-135",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Detached HEAD & Branches",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What happens internally in Git when you see the state message `'You are in detached HEAD state'` after running `git checkout a1b2c3d`?",
      ar: "ماذا يحدث داخليا في Git عندما ترى رسالة `'detached HEAD state'` (رأس منفصل) بعد تشغيل `git checkout a1b2c3d`؟"
    },
    correct: {
      en: "`HEAD` points directly to a commit SHA, not a branch; attach a branch to keep work",
      ar: "`HEAD` يشير لإيداع لا لفرع؛ أنشئ فرعا (`git switch -c`) لحفظ إيداعاتك الجديدة"
    },
    distractors: [
      {
        en: "Git permanently corrupted `.git/objects` binary database erasing prior branch commit trees off disk",
        ar: "تلف مستودع `.git/objects` نهائيا ومسح جميع شجرات الإيداعات التاريخية السابقة من القرص"
      },
      {
        en: "Git commits made while detached push automatically straight to origin `main` bypassing PR checks",
        ar: "الإيداعات أثناء انفصال HEAD تُدفع تلقائيا لفرع `main` البعيد متجاوزة الحماية"
      },
      {
        en: "Your compiler loses virtual file paths forcing full machine OS reinstallation",
        ar: "يفقد المترجم مسارات الملفات ويجب إعادة تثبيت نظام التشغيل"
      }
    ],
    explanation: {
      en: "Normally `HEAD -> ref: refs/heads/main -> commit`. In detached HEAD, `HEAD -> commit`. Even if lost, `git reflog` recovers unreachable commits cleanly within ~30-90 days!",
      ar: "الوضع طبيعي تماما لفحص تاريخ قديم؛ ولو التزمت بشغل وأردت حفظه فما عليك إلا إنشاء فرع جديد يمسك به."
    }
  },
  {
    id: "V2-SE-136",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Reset Modes Soft Mixed Hard",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How do `git reset --soft HEAD~1`, `--mixed HEAD~1` (default), and `--hard HEAD~1` behave differently on your Index (Staging) and Working Directory?",
      ar: "كيف تختلف أوامر `git reset --soft HEAD~1` و `--mixed HEAD~1` (الافتراضي) و `--hard HEAD~1` تجاه منطقة التجهيز (Staging) وملفات العمل؟"
    },
    correct: {
      en: "`--soft` keeps staged changes; `--mixed` unstages keeping workspace edits; `--hard` wipes staging & files",
      ar: "`--soft` تبقي التجهيز؛ `--mixed` تلغيه وتبقي الملفات؛ `--hard` تمسح كليهما"
    },
    distractors: [
      {
        en: "`--soft` deletes uncommitted files cleanly whereas `--hard` preserves all staged index additions safely",
        ar: "`--soft` تحذف الملفات غير المحفوظة بينما `--hard` تحافظ على منطقة التجهيز"
      },
      {
        en: "`--mixed` sends an atomic revert pull request remotely to origin servers without touching local commits",
        ar: "`--mixed` ترسل طلب تراجع للخادم البعيد دون لمس الإيداعات المحلية"
      },
      {
        en: "`--hard` automatically cleans remote shared GitHub history for everyone without force-pushing",
        ar: "`--hard` تعدل سجل الخادم البعيد لجميع المطورين تلقائيا دون force-push"
      }
    ],
    explanation: {
      en: "Know the 3 trees in Git (HEAD, Index/Staging, Working Tree): `--soft` stops after moving HEAD; `--mixed` resets Index; `--hard` resets Working Tree too!",
      ar: "فهم الأشجار الثلاث في Git يزيل كل رهبة من `reset` ويحمي تعديلاتك المحلية من ضياع `--hard` غير المقصود."
    }
  },
  {
    id: "V2-SE-137",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Reset vs Revert on Shared Main",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A buggy commit `C4` was already pushed to shared `main` and pulled by 8 teammates. Why MUST you run `git revert C4` instead of `git reset --hard HEAD~1` + `push --force`?",
      ar: "تم دفع الإيداع المعيب `C4` بالفعل إلى الفرع المشترك `main` وسحبه 8 زملاء. لماذا يجب استخدام `git revert C4` بدلا من `git reset` مع `push --force`؟"
    },
    correct: {
      en: "`revert` appends a safe inverse commit `C5` keeping teammates' Git history intact",
      ar: "`revert` يضيف إيداعا عكسيا آمنا يحفظ التاريخ المشترك دون كسر فروع الزملاء"
    },
    distractors: [
      {
        en: "`git revert` quietly wipes commit `C4` directly off remote teammates' local SSD drives without merging",
        ar: "يمسح `git revert` الإيداع `C4` خلسة من أقراص جميع المطورين الآخرين عن بعد دون دمج"
      },
      {
        en: "`push --force` merges divergent histories safely even with branch protections enabled",
        ar: "يدمج الدفع القسري الفروع المتشعبة بأمان دون كسر التواريخ"
      },
      {
        en: "`revert` skips creating any commit entry completely leaving working files unstaged forever",
        ar: "يتجاهل `revert` إنشاء أي إيداع جديد تاركا التغييرات معلقة"
      }
    ],
    explanation: {
      en: "Never rewrite published shared history (`main`): append an inverse `revert` commit so normal `git pull` cleanly advances everyone.",
      ar: "قاعدة ذهبية في Git: لا تعِد كتابة التاريخ المنشور على فروع الفريق المشتركة؛ تراجع بإضافة إيداع عكسي نظيف."
    }
  },

  // sess-se-git-branch-rebase (3)
  {
    id: "V2-SE-138",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "Software Engineering",
    topic: "Branching & Rebase",
    subtopic: "Merge vs Squash vs Rebase",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Compare the history produced by Merge Commit (`--no-ff`), Squash Merge, and Rebase + Fast-Forward cleanly.",
      ar: "قارن بدقة بين السجل الناتج في Git عند الدمج الاعتيادي (`--no-ff`) والدمج المضغوط (`Squash Merge`) وإعادة الأساس (`Rebase`)؟"
    },
    correct: {
      en: "Merge keeps graph; Squash packs branch into 1 PR commit; Rebase replays linearly",
      ar: "Merge يحفظ التاريخ؛ Squash يضغطه بإيداع وحيد؛ و Rebase يعيد تطبيقه خطيا فوق `main`"
    },
    distractors: [
      {
        en: "Rebasing silently wipes upstream `main` commit history globally whenever replaying feature patches",
        ar: "يحذف Rebase إيداعات فرع `main` البعيدة نهائيا في كل مرة يُعاد فيها تطبيق التعديلات"
      },
      {
        en: "Squash merge duplicates every intermediate 'fix typo' commit permanently across release tags",
        ar: "يكرر Squash كل إيداعات التصليح العابرة بشكل منفصل في الفرع الرئيسي"
      },
      {
        en: "All three produce byte-for-byte identical commit SHA hashes on every parent branch",
        ar: "تنتج الطرق الثلاث نفس معرفات التبصيمة SHA حرفيا في جميع الأحوال"
      }
    ],
    explanation: {
      en: "Golden rule of Rebasing: cleanly `rebase` YOUR private feature branch onto `main` before PR; NEVER rebase a shared public branch others already based work upon!",
      ar: "القاعدة الذهبية لـ Rebase: استخدمه لتنظيف فرعك الشخصي قبل المراجعة؛ وإياك استخدامه على فرع عام يعتمد عليه غيرك."
    }
  },
  {
    id: "V2-SE-139",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "Software Engineering",
    topic: "Branching & Rebase",
    subtopic: "Trunk-Based Development",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do high-performing CI/CD teams often replace complex long-lived GitFlow (`develop`, `release/*`, 4-week feature branches) with Trunk-Based Development?",
      ar: "لماذا تستبدل فرق CI/CD المتقدمة نماذج الفروع الطويلة المعقدة (GitFlow) بالتطوير المرتكز على الجذع (Trunk-Based Development)؟"
    },
    correct: {
      en: "Short `< 1-2 day` branches + Feature Flags merge steadily to `main`, avoiding merge hell",
      ar: "فروع قصيرة (< يومين) مع أعلام الميزات تندمج باستمرار في `main` لتفادي جحيم التعارضات"
    },
    distractors: [
      {
        en: "GitFlow branching explicitly prohibits running cloud load balancers in front of production apps",
        ar: "يمنع نموذج GitFlow تقنيا تشغيل موازنات الأحمال السحابية أمام خوادم التطبيقات في الإنتاج"
      },
      {
        en: "Trunk-Based teams commit broken uncompiled syntax blindly straight into production servers without PR reviews",
        ar: "فرق الجذع تدفع شيفرة لا تترجم إلى الإنتاج دون فحص أو مراجعة"
      },
      {
        en: "Feature Flags eliminate automated unit testing inside continuous integration servers",
        ar: "أعلام الميزات تلغي الحاجة للاختبارات الآلية في خوادم التكامل"
      }
    ],
    explanation: {
      en: "Branch-by-abstraction / Feature Flags let half-finished features merge daily cleanly dark until complete, keeping `main` continuously green & deployable.",
      ar: "تقليص عمر الفروع مع إخفاء الميزات غير المكتملة خلف Feature Flags يحافظ على تكامل مستمر حقيقي ويقضي على صدمات الدمج."
    }
  },
  {
    id: "V2-SE-140",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "Software Engineering",
    topic: "Branching & Rebase",
    subtopic: "Interactive Rebase Cleanup",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What clean workflow does `git rebase -i main` (`pick`, `squash`/`fixup`, `reword`) enable before opening a Pull Request on your feature branch?",
      ar: "ما الاستخدام النظيف للأمر `git rebase -i main` (`pick`, `squash`, `fixup`, `reword`) قبل فتح طلب الدمج PR لفرع ميزتك؟"
    },
    correct: {
      en: "Combine messy local 'wip/typo' commits into logical clean commits ready for review",
      ar: "تجميع وتنقيح إيداعات 'wip/typo' المؤقتة برسائل واضحة تسهل مراجعتها وتتبعها لاحقا"
    },
    distractors: [
      {
        en: "Auto-purge untracked patterns matched in `.gitignore` straight from historical filesystem backups",
        ar: "حذف جميع الملفات المذكورة في `.gitignore` نهائيا من النسخ الاحتياطية التاريخية للقرص"
      },
      {
        en: "Push unencrypted database `.env` secrets safely up to public remote repositories",
        ar: "رفع ملفات الأسرار `.env` بأمان إلى المستودع العام البعيد"
      },
      {
        en: "Automatically resolve conflicting business logic choices inside peer production code without testing",
        ar: "حسم تعارضات منطق العمل في الكود الإنتاجي تلقائيا دون اختبار"
      }
    ],
    explanation: {
      en: "Clean commit hygiene turns noisy trial history into a crisp narrative of architectural changes without losing logical steps.",
      ar: "تنظيف السجل التفاعلي يجعل كل إيداع وحدة منطقية مفهومة تقبل الفحص والاسترجاع عند الضرورة."
    }
  },

  // sess-se-git-prs-bisect (5)
  {
    id: "V2-SE-141",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Git Bisect Binary Search",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A regression bug appeared somewhere among the last 1,000 commits between v1.0 (`good`) and `HEAD` (`bad`). Roughly how many commit test steps does `git bisect` take to pinpoint the exact guilty commit?",
      ar: "ظهر خطأ تراجع في مكان ما خلال آخر 1,000 إيداع بين النسخة السليمة v1.0 و `HEAD` المعطوب. كم خطوة فحص يحتاج `git bisect` تقريبا للعثور على الإيداع المسبب بالضبط؟"
    },
    correct: {
      en: "At most ~10 steps (`O(log2 N)` binary search over commits via `git bisect`)",
      ar: "نحو 10 فحوصات فقط (`O(log2 N)` بالبحث الثنائي عبر `git bisect`)"
    },
    distractors: [
      {
        en: "All 1,000 sequential steps testing every single Git commit chronologically forward from day one",
        ar: "فحص جميع الإيداعات الألف بالتسلسل الخطي الزمني إيداعا تلو الآخر من اليوم الأول حتى العطل"
      },
      {
        en: "Exactly 1 step guessing blindly via filename timestamp sorting",
        ar: "خطوة واحدة بالتخمين العشوائي لتواريخ الملفات"
      },
      {
        en: "About 500 steps averaging half the total commit chain length",
        ar: "نحو 500 خطوة تمثل منتصف السلسلة الكلية"
      }
    ],
    explanation: {
      en: "`2^10 = 1024`, so binary search locates the exact first bad commit out of 1,000 commits in 10 checks - or completely hands-free using `git bisect run npm test`!",
      ar: "البحث الثنائي يقلص الألف خطوة إلى عشر خطوات فقط، والأمر `bisect run` يشغل اختبارك آليا ليعطيك السطر والجاني خلال ثوان."
    }
  },
  {
    id: "V2-SE-142",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Merge Conflict Anatomy",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Inside a conflicted file showing `<<<<<<< HEAD ... ======= ... >>>>>>> feature-x`, what must a developer do before running `git add`?",
      ar: "في ملف يحوي تعارض دمج بين `<<<<<<< HEAD` و `=======` و `>>>>>>> feature-x`، ماذا يجب على المطور فعله قبل تنفيذ `git add`؟"
    },
    correct: {
      en: "Inspect both versions, synthesize clean working logic, remove markers, and run tests",
      ar: "فهم التعديلين معا ودمج المنطق الصحيح وإزالة علامات التعارض وتشغيل الاختبارات للتحقق"
    },
    distractors: [
      {
        en: "Leave `<<<<<<<` and `>>>>>>>` markers intact in source files so TypeScript chooses branches dynamically",
        ar: "ترك علامات التعارض `<<<<<<<` و `>>>>>>>` داخل الشيفرة كي يختار المترجم الصحيح وقت التشغيل"
      },
      {
        en: "Blindly overwrite the teammate's branch unconditionally discarding every security fix they pushed",
        ar: "تغليب تعديلك دائما بضغطة زر ومسح تعديلات زميلك الأمنية بلا قراءة"
      },
      {
        en: "Run `git reset --hard` immediately deleting both your feature work and conflict markers",
        ar: "تشغيل `git reset --hard` فورا لحذف عملك وعلامات التعارض معا"
      }
    ],
    explanation: {
      en: "Silent conflict-resolution mistakes often delete a teammate's bugfix! Always verify semantics AND re-run unit tests after resolving conflicts.",
      ar: "كثير من أخطاء الإنتاج تولد أثناء حل تعارض دمج بتغليب طرف عن عجل؛ لذا القراءة الواعية ثم إعادة الاختبار ضرورية."
    }
  },
  {
    id: "V2-SE-143",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Reflog Recovery Safety Net",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "You accidentally executed `git reset --hard HEAD~3` losing three recent committed features from `git log`. Why aren't those commits gone forever right away?",
      ar: "نفذت `git reset --hard HEAD~3` خطأً فاختفت آخر ثلاث إيداعات من `git log`. لماذا لم تضع تلك الإيداعات فعليا إلى الأبد فورا؟"
    },
    correct: {
      en: "`git reflog` records local `HEAD` moves (~30-90d); grab the dropped SHA and recover it",
      ar: "`git reflog` يسجل تحركات `HEAD` محليا لأشهر، فتستعيد منه معرف الإيداع الضائع بسهولة"
    },
    distractors: [
      {
        en: "GitHub servers continuously auto-snapshot unsaved local IDE editor tabs even ahead of `git commit`",
        ar: "يحفظ خادم GitHub تلقائيا جميع تبويبات المحرر غير المحفوظة محليا حتى قبل تنفيذ أي التزام"
      },
      {
        en: "Running `git gc --prune=now` immediately restores deleted working directory edits magically",
        ar: "تشغيل `git gc --prune=now` يعيد الملفات المحذوفة فورا تلقائيا"
      },
      {
        en: "Lost branch pointers rewrite BIOS boot history forcing immediate disk data recovery",
        ar: "تغير المؤشرات المفقودة سجل الإقلاع ولا تسترد إلا ببرامج القرص"
      }
    ],
    explanation: {
      en: "Committed snapshots stay safely in `.git/objects` until garbage collection (`reflog` expiry) sweeps unreachable objects. Note: *uncommitted* work wiped by `--hard` has no commit object and IS lost!",
      ar: "كل ما أودع بـ `commit` يظل محفوظا في كائنات Git ويمكن إنقاذه بـ `reflog` (بعكس التعديلات التي لم يُنفذ لها commit قبل `--hard`)."
    }
  },
  {
    id: "V2-SE-144",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Git Secrets & Filter-Repo",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A developer accidentally committed an AWS API key and pushed it to a public repo, then ran a new commit deleting the key. Why is the key STILL compromised, and what two fixes MUST occur?",
      ar: "أودع مطور مفتاح AWS سري بالخطأ ودفعه لمستودع عام ثم حذف السطر في إيداع ثان. لماذا يظل المفتاح مخترقا، وما الإجراءان الإلزاميان؟"
    },
    correct: {
      en: "Old commits still expose it; (1) REVOKE/ROTATE the key right away, then (2) scrub Git history & force-push",
      ar: "يظل مرئيا في التاريخ؛ يجب أولا إبطاله وتدويره فورا، ثم تنظيف سجل Git بـ `filter-repo`"
    },
    distractors: [
      {
        en: "Adding the leaked `.env` filename later to `.gitignore` magically deletes past remote commit copies",
        ar: "إضافة `.env` لاحقا إلى `.gitignore` يمسح النسخ القديمة من التاريخ البعيد تلقائيا"
      },
      {
        en: "Deleting the line in a follow-up commit removes historical blobs instantly from public forks",
        ar: "حذف السطر في إيداع لاحق يزيله فورا من ذاكرة كل النسخ والـ Forks"
      },
      {
        en: "Keeping the old key active safely works provided the repository temporarily switches private months later",
        ar: "إبقاء المفتاح القديما نشطا آمن بمجرد تحويل المستودع لخاص بعد أشهر"
      }
    ],
    explanation: {
      en: "Automated bots scrape pushed secrets in seconds! Rotate/revoke FIRST always (treat as exposed forever), plus pre-commit hooks/`.gitignore` prevent future leaks.",
      ar: "الزواحف تلتقط الأسرار المسربة خلال ثوان من الدفع؛ لذا تدوير المفتاح فورا هو الأولوية الأولى دائما قبل مسح السجل."
    }
  },
  {
    id: "V2-SE-145",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "git blame & git log -S",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When investigating WHY a puzzling edge-case line was added 3 years ago (`git log -S` / `git blame`), what makes historical commit inspection truly informative?",
      ar: "عند التحقق من سبب كتابة سطر غريب قبل 3 سنوات عبر `git blame` أو `git log -S`، ما الذي يجعل قراءة السجل مفيدة فعلا؟"
    },
    correct: {
      en: "Commit logs documenting 'WHY, constraints, and ticket refs' rather than lazy 'updated file' notes",
      ar: "رسائل الالتزام التي تشرح 'السبب والقيود والمراجع' بدلا من رسائل عائمة مثل 'تحديث ملف'"
    },
    distractors: [
      {
        en: "Automated emoji-only commit summaries strictly under 4 characters long",
        ar: "ملخصات التزام مكونة من رموز تعبيرية فقط دون أي كلمات"
      },
      {
        en: "Squashing all unrelated features over an entire year into one giant '2026 release' blob commit",
        ar: "ضغط كل ميزات سنة كاملة متفرقة في التزام ضخم واحد"
      },
      {
        en: "Rewriting every unrelated unchanged file with whitespace edits inside every commit",
        ar: "إعادة تنسيق عشرات الملفات غير ذات الصلة داخل كل التزام"
      }
    ],
    explanation: {
      en: "Focused commits paired with clear intent (`Conventional Commits` + problem context) act as living architectural archaeology years later.",
      ar: "رسائل الإيداع التي توثق النية والسياق تحفظ ذاكرة الفريق التقنية لسنوات قادمة."
    }
  },

  // unit-se-cicd-deployment: 16 Qs across 2 sessions (8 + 8)
  {
    id: "V2-SE-146",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "CI vs CD vs Deployment",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Distinguish Continuous Integration (CI), Continuous Delivery (CD), and Continuous Deployment accurately.",
      ar: "ميّز بدقة بين التكامل المستمر (CI) والتسليم المستمر (Continuous Delivery) والنشر المستمر (Continuous Deployment)."
    },
    correct: {
      en: "CI auto-verifies builds/tests; Continuous Delivery stays releasable; Deployment auto-ships",
      ar: "CI للبناء والاختبار الآلي؛ التسليم المستمر يبقيها جاهزة؛ النشر المستمر يطلق للإنتاج تلقائيا"
    },
    distractors: [
      {
        en: "Continuous Integration deploys uncompiled experimental branches straight onto external user client browsers",
        ar: "ينشر التكامل المستمر الفروع التجريبية غير المترجمة مباشرة على متصفحات العملاء الإنتاجية"
      },
      {
        en: "Continuous Delivery skips building artifacts altogether trusting manual SFTP uploads exclusively",
        ar: "التسليم المستمر يستغني عن البناء والاختبار لصالح رفع الملفات يدويا بـ FTP"
      },
      {
        en: "Continuous Deployment eliminates unit testing pipelines permanently inside GitHub Actions",
        ar: "النشر المستمر يلغي كل اختبارات الوحدات داخل مسارات البناء"
      }
    ],
    explanation: {
      en: "Notice that Continuous Deployment demands elite automated test coverage, observability, and feature flags/canary rollbacks because no human approves push-to-prod.",
      ar: "النشر المستمر التلقائي يعتمد على ثقة عالية جدا في الاختبارات الآلية والنشر التدريجي الآمن."
    }
  },
  {
    id: "V2-SE-147",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Build Once Deploy Many",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does the Twelve-Factor CI principle insist on 'Build Once, Deploy Many' (promoting the exact same immutable Docker image digest from Staging to Prod) instead of running `npm install && npm build` separately on production?",
      ar: "لماذا يشدد مبدأ 'ابْنِ مرة وانشر مرات متعددة' (تمرير نفس الصورة الثابتة عبر البيئات) بدلا من إعادة تشغيل `npm install && npm build` مجددا في بيئة الإنتاج؟"
    },
    correct: {
      en: "Prod rebuilds risk unseen dep drift invalidating Staging QA; ship the signed binary",
      ar: "إعادة البناء قد تجلب حزما مختلفة تبطل اختبار Staging؛ ترقية نفس الحزمة الموقعة أضمن"
    },
    distractors: [
      {
        en: "Embed plaintext production database credentials straight into immutable container build stage layers",
        ar: "تضمين كلمات مرور القاعدة بنص مكشوف داخل ملفات صورة الحاوية الثابتة لضمان سرعة الاتصال"
      },
      {
        en: "Docker containers prohibit passing runtime environment variables cleanly to backend APIs",
        ar: "تمنع حاويات Docker تمرير متغيرات البيئة وقت التشغيل إلى التطبيق"
      },
      {
        en: "Rebuilding from Git sources directly inside live servers runs ten times faster without registry caches",
        ar: "إعادة البناء من الصفر داخل خادم الإنتاج أسرع عشر مرات من سحب صورة جاهزة"
      }
    ],
    explanation: {
      en: "Build ONE immutable code artifact once, and inject environment-specific configs/secrets cleanly at runtime (`env vars` / Vault) across Dev/Staging/Prod!",
      ar: "الصورة البرمجية واحدة ومختبرة، وما يتبدل بين البيئات هو إعدادات التشغيل والأسرار المحقونة وقت البدء."
    }
  },
  {
    id: "V2-SE-148",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Pipeline Fail-Fast Ordering",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "To preserve developer productivity and fast feedback in CI, how should pipeline stages normally be ordered?",
      ar: "للحفاظ على إنتاجية المطورين وسرعة التغذية الراجعة في أنبوب CI، ما الترتيب الأمثل لمراحل الفحص؟"
    },
    correct: {
      en: "Fail-Fast leftmost: seconds-fast lint/types -> fast unit -> integration -> container build -> E2E/DAST",
      ar: "الفشل السريع أولا: تنسيق وأنواع بثوان -> وحدات سريعة -> تكامل -> حاوية -> متصفح وأمان"
    },
    distractors: [
      {
        en: "Run a 45-minute full Kubernetes browser stress test first before checking whether TypeScript compiles",
        ar: "تشغيل اختبار ضغط لمدة 45 دقيقة قبل التأكد حتى من ترجمة الكود دون أخطاء"
      },
      {
        en: "Skip build compilation entirely and jump straight to live production rollouts on push",
        ar: "تخطي البناء كليا والقفز للنشر الحي مباشرة"
      },
      {
        en: "Force unit tests sequentially one single line at a time over slow serial queues",
        ar: "تشغيل الاختبارات تسلسليا ببطء وتجاهل التشغيل المتوازي تماما"
      }
    ],
    explanation: {
      en: "Catching a missing semicolon or type error in 8 seconds beats waiting 25 minutes into an E2E browser job!",
      ar: "اكتشاف خطأ إملائي أو نوعي في 10 ثوان يوفر موارد البناء ووقت انتظار المطور."
    }
  },
  {
    id: "V2-SE-149",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Pipeline Secrets Hygiene",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What security best practices MUST govern credentials (DB passwords, deploy tokens, signing keys) inside CI/CD workflows like GitHub Actions?",
      ar: "ما الممارسات الأمنية الإلزامية لحماية بيانات الاعتماد والمفاتيح داخل مسارات CI/CD مثل GitHub Actions؟"
    },
    correct: {
      en: "Store masked/OIDC secrets in vaults and block external fork PRs from reading them",
      ar: "حفظ أسرار OIDC مشفرة وحجب السجلات ومنع وصول طلبات النسخ الخارجية لأسرار الإنتاج"
    },
    distractors: [
      {
        en: "Echo `$DATABASE_URL` strings right into public CI terminal output making deploy debug instantaneous",
        ar: "طباعة متغيرات الاتصال السرية في سجلات التشغيل العامة لتسريع اكتشاف أخطاء النشر بلحظة"
      },
      {
        en: "Grant external fork PRs full production cloud IAM keys on `pull_request_target` untrusted runs",
        ar: "منح طلبات الدمج من الخارج كامل مفاتيح السحابة الإنتاجية عند فتح الطلب"
      },
      {
        en: "Commit encrypted ZIP passwords openly inside public `README.md` setup instructions",
        ar: "كتابة كلمات سر فك الضغط في ملفات README العامة داخل المستودع"
      }
    ],
    explanation: {
      en: "Unverified PR builds running arbitrary user scripts with secret env vars is a notorious CI compromise vector; isolate PRs & favor keyless OIDC roles.",
      ar: "تشغيل كود طلب دمج خارجي مع تعريض أسرار الخادم يمكّن أي مخترق من سرقة المفاتيح فورا، لذا تعزل الصلاحيات وتُستخدم OIDC."
    }
  },
  {
    id: "V2-SE-150",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Infrastructure as Code IaC",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do DevOps teams provision servers, VPC networks, load balancers, and DB rules using Infrastructure as Code (Terraform/Pulumi) instead of clicking manually inside cloud web consoles ('ClickOps')?",
      ar: "لماذا تبني الفرق السحابية الشبكات والموازنات وقواعد البيانات عبر 'البنية التحتية ككود' (IaC مثل Terraform) بدلا من الضبط اليدوي بالنقر في لوحة التحكم؟"
    },
    correct: {
      en: "Git-reviewed declarative IaC rebuilds exact Staging/Prod environments in minutes",
      ar: "الكود التصريحي المراجع في Git يعيد بناء البيئات بدقة وتطابق تام خلال دقائق"
    },
    distractors: [
      {
        en: "Manual dashboard mouse clicks completely eliminate accidental configuration drift across cloud regions",
        ar: "الضبط اليدوي بالماوس داخل لوحات التحكم السحابية يمنع الانحراف والأخطاء البشرية عبر المناطق"
      },
      {
        en: "IaC tools refuse running on Linux containers forcing physical datacenter cable soldering",
        ar: "ترفض أدوات IaC العمل مع الحاويات وتتطلب لحام أسلاك مراكز البيانات يدويا"
      },
      {
        en: "Git version history slows down provisioning APIs ten times compared to clicking menus",
        ar: "تاريخ Git يبطئ توفير الخوادم عشر مرات مقارنة بالنقر على القوائم"
      }
    ],
    explanation: {
      en: "Manual 'snowflake' servers break silently when undocumented clicks drift between Staging and Production; IaC makes infrastructure auditable & repeatable.",
      ar: "الخادم المضبوط يدويا (Snowflake Server) يصبح لغزا عند تعطله أو استنساخه، أما IaC فيوثق كل منفذ وسياسة أمان كشيفرة."
    }
  },
  {
    id: "V2-SE-151",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Merge Queues",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "PR #101 (changing function signature) passed CI against old `main`, and PR #102 (calling the old signature) ALSO passed CI against old `main`. After merging both, `main` is broken! What CI guard prevents this 'Semantic Merge Break'?",
      ar: "نجح طلب #101 (تغيير توقيع دالة) ضد `main` القديم، ونجح #102 (استدعاء التوقيع القديم) أيضا ضد `main` القديم؛ وعند دمج كليهما انكسر `main`! أي آلية تمنع هذا 'الانكسار الدلالي'؟"
    },
    correct: {
      en: "Use a Merge Queue validating each PR rebased on pending queued PRs before `main`",
      ar: "طابور الدمج يختبر كل طلب مدمجا مع ما يسبقه في الطابور قبل اعتماده في `main`"
    },
    distractors: [
      {
        en: "Disable automated CI unit test gates whenever two teammates commit inside different folders safely",
        ar: "تعطيل بوابات اختبارات الوحدات في CI كلما عدّل زميلان مجلدين مختلفين في الوقت نفسه"
      },
      {
        en: "Merging all pull requests forcefully using `git push -f` discarding type checkers",
        ar: "دمج الطلبات قسرا متجاوزين فحوصات مدقق الأنواع"
      },
      {
        en: "Forbidding any repository from having more than one developer commit per month",
        ar: "منع أكثر من مطور واحد من الإيداع في المستودع شهريا"
      }
    ],
    explanation: {
      en: "Two green PRs can conflict semantically (even cleanly without Git text conflict markers!). Merge Queues guarantee `main` ALWAYS stays tested & green.",
      ar: "قد ينجح كل فرع منفردا وينكسر ناتج اجتماعهما رغم عدم وجود تعارض سطري! يضمن Merge Queue اختبار حالة الدمج المجمعة الفعلية قبل تحديث `main`."
    }
  },
  {
    id: "V2-SE-152",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Caching in CI Builds",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How can CI workflows safely cut dependency-install and compilation times from 6 minutes down to 45 seconds without risking stale corrupted artifacts?",
      ar: "كيف تسرّع مسارات CI زمن التثبيت والبناء من 6 دقائق إلى 45 ثانية بأمان دون المخاطرة ببقايا فاسدة؟"
    },
    correct: {
      en: "Key caches by lockfile hash (`package-lock.json`) keeping builds deterministic",
      ar: "ربط الكاش ببصمة ملف القفل (`package-lock.json`) لضمان ثبات البناء"
    },
    distractors: [
      {
        en: "Never expire CI build caches for 5 years even when library dependency packages receive security patches",
        ar: "إبقاء نفس الكاش خمس سنوات كاملة بلا تحديث حتى مع صدور ترقيات أمنية لحزم المشروع الخارجية"
      },
      {
        en: "Skip running compilation altogether in CI trusting developer local laptop `bin/` copies",
        ar: "إلغاء الترجمة في CI والاعتماد على نسخة جهاز المطور"
      },
      {
        en: "Install only half of declared production NuGet/npm dependencies during PR validations",
        ar: "تثبيت نصف الحزم فقط أثناء فحص طلبات الدمج"
      }
    ],
    explanation: {
      en: "Hash-keyed dependency + incremental layer caching gives huge speed with strict reproducibility.",
      ar: "تقييد الكاش بتبصيمة Lockfile يعطي سرعة التخطي عندما لا تتغير المكتبات، وصرامة التجديد الفوري بمجرد تعديل حزمة."
    }
  },
  {
    id: "V2-SE-153",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Artifact Signing & Provenance",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do production container pipelines increasingly sign built images cryptographically (Sigstore/Cosign) and emit SBOMs (Software Bill of Materials)?",
      ar: "لماذا توقع مسارات الحاويات الحديثة الصور تشفيريا (Sigstore/Cosign) وتنتج قائمة مكونات البرمجيات SBOM؟"
    },
    correct: {
      en: "Verify CI artifact integrity (no tampering) and pinpoint impacted services on CVEs",
      ar: "التأكد من سلامة الصورة ومنشئها الموثوق، ورصد الخدمات المتأثرة بأي ثغرة فورا"
    },
    distractors: [
      {
        en: "Cryptographic image signatures shrink compiled container filesystem layer tarballs by over 90% disk size",
        ar: "تضغط التواقيع التشفيرية حجم صور الحاويات وطبقات الملفات بأكثر من 90% من المساحة المطلوبة"
      },
      {
        en: "SBOM lists disable firewall verification inside Linux namespaces altogether",
        ar: "تعطل قوائم SBOM فحوصات الجدار الناري داخل مساحات الأسماء"
      },
      {
        en: "Signing containers prevents Kubernetes pods from requiring HTTP health probes cleanly",
        ar: "تمنع الصور الموقعة حاجة الحاويات لفحوصات الصحة"
      }
    ],
    explanation: {
      en: "When Log4j or OpenSSL zero-days drop, an indexed SBOM shows in seconds every affected service without grepping 200 repos.",
      ar: "مع تزايد هجمات سلاسل التوريد، يضمن التوقيع سلامة المصدر، وتسرّع SBOM حصر الحزم المكشوفة عند ظهور ثغرة عالمية."
    }
  },

  // sess-se-cicd-deploy-containers (8)
  {
    id: "V2-SE-154",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Containers vs Virtual Machines",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How do OS Containers (Docker) boot in milliseconds and pack far denser per host than full Virtual Machines?",
      ar: "كيف تقلع الحاويات (Docker Containers) في أجزاء من الثانية وتستوعب كثافة أعلى بكثير من الآلات الافتراضية الكاملة (VMs)؟"
    },
    correct: {
      en: "Containers use namespaces/cgroups while SHARING the host OS kernel directly",
      ar: "الحاويات تعزل بـ namespaces/cgroups مع مشاركة نواة المضيف لا تشغيل نواة مستقلة"
    },
    distractors: [
      {
        en: "Docker containers execute strictly inside sandboxed JavaScript browser workers bypassing CPU kernels",
        ar: "تعمل حاويات Docker حصرا داخل عمال JavaScript المعزولين بالمتصفح بعيدا عن نواة النظام"
      },
      {
        en: "Virtual machines share one unified guest registry kernel bypassing hypervisor isolation completely",
        ar: "تتشارك الآلات الافتراضية نواة واحدة دون أي طبقة عزل Hypervisor"
      },
      {
        en: "Containers strip out all network firewalls leaving filesystem directories globally writable across tenants",
        ar: "تزيل الحاويات العزل كليا وتفتح كل ملفات النظام للمستأجرين"
      }
    ],
    explanation: {
      en: "VM = Hardware-virtualized isolated Guest OS per instance (stronger hypervisor kernel isolation, heavier RAM/boot). Container = Process-level OS isolation sharing host kernel (ultra-lightweight & portable).",
      ar: "الآلة الافتراضية تعزل العتاد بنواة كاملة لكل ضيف؛ والحاوية تعزل العمليات بذكاء على النواة نفسها فتعطي خفة وتطابقا في النقل."
    }
  },
  {
    id: "V2-SE-155",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Blue-Green vs Canary",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Compare Blue-Green Deployment and Canary Deployment when guarding a risky production release.",
      ar: "قارن بين استراتيجية النشر الأزرق-الأخضر (Blue-Green) ونشر الكناري (Canary) عند حماية إطلاق إنتاجي حساس."
    },
    correct: {
      en: "Blue-Green keeps two full envs switching 100% cleanly; Canary rolls out 1% -> 5% -> 25% checking live error metrics",
      ar: "Blue-Green تجهز بيئتين وتبدل 100% فورا؛ Canary ترفع النسبة تدريجيا مع مراقبة الأخطاء"
    },
    distractors: [
      {
        en: "Blue-Green permanently drops 50% of active user sessions on cutover whereas Canary shuts off all servers simultaneously",
        ar: "تسقط Blue-Green نصف الجلسات دائما بينما توقف Canary جميع الخوادم معا"
      },
      {
        en: "Canary deploys untested alpha code to 100% of users instantaneously deleting old servers",
        ar: "تدفع Canary الكود غير المختبر لكل المستخدمين 100% دفعة واحدة مع حذف القديم"
      },
      {
        en: "Blue-Green requires zero database schema backward compatibility whereas Canary deletes telemetry dashboards",
        ar: "لا تشترط Blue-Green توافقا عكسيا لجداول القاعدة إطلاقا"
      }
    ],
    explanation: {
      en: "Both strategies require BACKWARD-COMPATIBLE DB schemas (old Blue & new Green versions coexisting briefly or rolling back safely without corrupting columns!).",
      ar: "كلا النمطين يقلص خطر التحديث الفادح: Blue-Green يمنح تراجعا بلمح البصر (بتكلفة مضاعفة الموارد مؤقتا)، و Canary يحصر الانفجار المحتمل في شريحة صغيرة أولا."
    }
  },
  {
    id: "V2-SE-156",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Expand-Contract DB Migration",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "You need to rename column `full_name` -> `display_name` in production without downtime while Blue/Rolling v1 and v2 API servers run side-by-side. Why is a raw `ALTER TABLE RENAME COLUMN` unsafe, and what fixes it?",
      ar: "تريد تغيير اسم عمود `full_name` إلى `display_name` دون توقف بينما تعمل خوادم v1 و v2 معا لحظة النشر. لمَ يعد `ALTER RENAME` المباشر خطرا، وما البديل الآمن؟"
    },
    correct: {
      en: "Expand-Contract: add new col + dual-write, switch v2 reads, drop `full_name` last",
      ar: "Expand-Contract: أضف الجديد واكتب بالاثنين، ثم بدّل قراءة v2، ثم احذف القديم"
    },
    distractors: [
      {
        en: "Execute `DROP TABLE users` and repopulate missing profile names from cached user browser cookies later",
        ar: "حذف جدول المستخدمين فورا وإعادة بنائه لاحقا من ذاكرة ملفات الارتباط المخزنة في متصفح العميل"
      },
      {
        en: "Pause all site logins for 4 hours on a weekday afternoon bypassing rolling upgrades",
        ar: "إيقاف تسجيل الدخول لأربع ساعات ظهر يوم عمل"
      },
      {
        en: "Ask database drivers cleanly to guess mismatched column aliases silently at runtime",
        ar: "تعديل أسماء الأعمدة في الإنتاج قبل كتابة الكود الجديد"
      }
    ],
    explanation: {
      en: "Expand-Contract (additive compatible changes first, cleanup deletions ONLY after old app pods die completely) is essential for zero-downtime CD and clean rollbacks!",
      ar: "التفكيك التدرجي يجعل كل نسخة متوافقة مع السابقة واللاحقة فيستحيل تعطل الطلبات أثناء النشر أو التراجع."
    }
  },
  {
    id: "V2-SE-157",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Feature Flags Decoupling",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How do Feature Flags decouple 'Code Deployment' (pushing tested binaries) from 'Feature Release' (exposing capabilities to users)?",
      ar: "كيف تفصل أعلام الميزات (Feature Flags) بين 'نشر الكود تقنيا' (Deployment) وبين 'إطلاق الميزة للمستخدمين' (Release)؟"
    },
    correct: {
      en: "Deploy code disabled behind flags, ramp safely (`5%->100%`), or kill-switch fast",
      ar: "رفع الكود مطفأ خلف مفتاح لفتحه تدريجيا لفئات محددة أو إيقافه بلحظة دون إعادة نشر"
    },
    distractors: [
      {
        en: "Feature toggles bypass compiler syntax parsing so broken uncompiled code ships smoothly live",
        ar: "تسمح أعلام الميزات بتجاوز فحص الصياغة في المترجم لتشغيل كود معطوب نحويا بالإنتاج"
      },
      {
        en: "Every feature flag remains hardcoded permanently forever without cleanup after full launch",
        ar: "تبقى كل الأعلام مهملة في الكود للأبد دون تنظيفها بعد الإطلاق الكامل"
      },
      {
        en: "Flags eliminate Kubernetes pod liveness checks across multi-region clusters",
        ar: "تلغي الأعلام فحوصات صحة الحاويات في العناقيد السحابية"
      }
    ],
    explanation: {
      en: "Kill switches shrink MTTR to seconds! Remember to pay down old completed feature flags periodically so code doesn't accumulate stale `if` branches.",
      ar: "توفر إغلاقا فوريا عند الأزمات واختبارات A/B دون انتظار خط البناء، مع ضرورة حذف الأعلام المنتهية لاحقا لتفادي تراكم الفروع الميتة."
    }
  },
  {
    id: "V2-SE-158",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Multi-Stage Dockerfiles & Non-Root",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why should production Dockerfiles utilize Multi-Stage Builds AND drop privileges to a Non-Root user (`USER appuser`)?",
      ar: "لماذا ينبغي لملفات `Dockerfile` الإنتاجية استخدام البناء متعدد المراحل (Multi-Stage Builds) وتشغيل التطبيق بمستخدم غير جذري (`USER appuser`)؟"
    },
    correct: {
      en: "Multi-stage drops bulky compilers for small fast images; non-root limits breach blast",
      ar: "متعدد المراحل يحذف المترجمات لحاوية صغيرة سريعة، والمستخدم غير الجذري يحد أثر الاختراق"
    },
    distractors: [
      {
        en: "Shipping giant compilers and `root` shells inside production pods cuts network container pull times",
        ar: "شحن المترجمات الكاملة وصلاحية الجذر يسرّع تنزيل وتشغيل الحاويات عبر الشبكة الإنتاجية فعليا"
      },
      {
        en: "Non-root processes run inside hardware Ring 0 bypassing Linux namespaces completely",
        ar: "العمليات غير الجذرية تعمل في وضع النواة Ring 0 متجاوزة العزل"
      },
      {
        en: "Multi-stage Dockerfiles embed PostgreSQL production backups directly into container layer 1",
        ar: "تخزن المراحل المتعددة نسخ قاعدة البيانات مباشرة داخل طبقات الصورة"
      }
    ],
    explanation: {
      en: "Copy ONLY compiled binaries (`dotnet publish` / Next `.next/standalone`) onto minimal distroless/alpine runtime stages under non-root UID.",
      ar: "لا داعي لوجود مترجمات وأدوات شبكة غير مستخدمة في الإنتاج، ولا لإعطاء التطبيق صلاحيات `root` داخل الحاوية."
    }
  },
  {
    id: "V2-SE-159",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Docker Layer Caching Order",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Inside a Dockerfile, why MUST you copy `package.json` / `.csproj` and install dependencies BEFORE copying volatile source code (`COPY . .`)?",
      ar: "في ملف `Dockerfile`، لماذا يجب نسخ `package.json` أو `.csproj` وتثبيت الحزم قبل نسخ الشيفرة المصدرية المتغيرة (`COPY . .`)؟"
    },
    correct: {
      en: "Edits break lower layers' cache; installing stable deps first reuses cached layers",
      ar: "تغير طبقة يبطل ما بعدها؛ تثبيت الحزم المستقرة أولا يحفظ الكاش عند تعديل الكود"
    },
    distractors: [
      {
        en: "Copying dependency `.csproj` manifests before full source files disables multi-core CPU compilation",
        ar: "نسخ ملفات الاعتماديات أولا يعطل تعدد الأنوية أثناء بناء المترجم في خطوط الإنتاج"
      },
      {
        en: "Docker deletes source folders completely if dependency restoration executes ahead of `COPY . .`",
        ar: "يحذف Docker مجلد الشيفرة إذا سبقته خطوة تثبيت الاعتماديات"
      },
      {
        en: "Source files always modify `node_modules` lock hashes upon formatting code whitespace",
        ar: "تعدل الملفات المصدرية بصمة الحزم كلما أعدنا تنسيق المسافات"
      }
    ],
    explanation: {
      en: "Putting `COPY package*.json ./ && RUN npm ci` before `COPY . .` shrinks rebuilds from minutes to seconds cleanly.",
      ar: "ترتيب تعليمات Docker من الأقل تغيرا إلى الأكثر تغيرا يستثمر تخزين الطبقات المؤقت بذكاء."
    }
  },
  {
    id: "V2-SE-160",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Liveness vs Readiness Probes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In container orchestration (Kubernetes), what dangerous outage happens if you use a heavy 'Database Dependency Check' inside a LIVENESS probe instead of a READINESS probe?",
      ar: "في تنسيق الحاويات (Kubernetes)، ما الخطر التشغيلي الذي يقع عند وضع فحص الاعتماد على قاعدة البيانات داخل مسبار الحياة (Liveness Probe) بدلا من مسبار الجاهزية (Readiness Probe)؟"
    },
    correct: {
      en: "DB checks in Liveness crash healthy pods on blips; Readiness simply stops traffic",
      ar: "وضعه في Liveness يسقط الحاويات السليمة عند أي تباطؤ؛ Readiness يوقف التوجيه"
    },
    distractors: [
      {
        en: "Kubernetes Readiness probes delete container Docker images permanently whenever latency ticks spike upward",
        ar: "تمسح مسابير الجاهزية صور الحاويات من العقد نهائيا بمجرد رصد أي ارتفاع عابر في زمن الاستجابة"
      },
      {
        en: "Liveness probes check CSS bundle colors once monthly rather than process responsiveness",
        ar: "يفحص مسبار الحياة ألوان التنسيقات مرة شهريا فقط"
      },
      {
        en: "Probes run purely inside developer browsers ignoring cluster pod scheduling state",
        ar: "تعمل المسابير داخل متصفح المطور فقط دون علاقة بجدولة الخوادم"
      }
    ],
    explanation: {
      en: "Liveness checks 'is this process deadlocked/broken internally -> restart me?'. Readiness checks 'am I ready right now to serve traffic (warmed up, DB reachable) -> include in Load Balancer?'.",
      ar: "التمييز حاسم: Liveness لإعادة إنعاش عملية ميتة داخليا، و Readiness لعزل العقدة مؤقتا عن الموازن دون تدميرها وقت تعافي القاعدة."
    }
  },
  {
    id: "V2-SE-161",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Immutable Infrastructure Principle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What operational philosophy separates 'Immutable Servers' (replace with fresh tested image) from legacy SSH 'Mutable Pet Servers'?",
      ar: "ما الفلسفة التشغيلية التي تفصل 'الخوادم الثابتة غير القابلة للتعديل' (Immutable Infrastructure) عن صيانة الخوادم يدويا عبر SSH؟"
    },
    correct: {
      en: "Never manually SSH-patch live servers ('Pets'); deploy fresh immutable CI images instead ('Cattle')",
      ar: "عدم ترقيع الخوادم الحية يدويا عبر SSH، بل استبدالها بصور CI جديدة ثابتة لمنع الانحراف"
    },
    distractors: [
      {
        en: "Immutable containers forbid persisting relational PostgreSQL business rows in external cloud volumes",
        ar: "تمنع الخوادم الثابتة حفظ بيانات المستخدمين نهائيا حتى على أقراص قواعد بيانات خارجية"
      },
      {
        en: "Mutable SSH hotfixes eliminate the need to commit configuration edits back into Git repositories",
        ar: "تغني الترقيعات اليدوية عبر SSH عن حفظ الإعدادات في Git تماما"
      },
      {
        en: "Immutable servers prohibit horizontal autoscaling across load balancer clusters",
        ar: "تمنع الخوادم الثابتة التوسع الأفقي خلف موازن الأحمال"
      }
    ],
    explanation: {
      en: "If Server B received a midnight SSH tweak forgotten on Server A, autoscaling new clones silently breaks! Immutable builds keep every replica 100% identical.",
      ar: "إذا عدّل مهندس ملفا يدويا على خادم لإنقاذ موقف دون تسجيله في الكود، سينهار أي خادم جديد يُنشأ لاحقا! الصور الثابتة تضمن التطابق التام."
    }
  },

  // unit-se-maintenance-evolution: 16 Qs across 2 sessions (8 + 8)
  {
    id: "V2-SE-162",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "4 Types of Software Maintenance",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Match the four classic IEEE categories of Software Maintenance accurately: Corrective, Adaptive, Perfective, Preventive.",
      ar: "طابق الأنواع الأربعة القياسية لصيانة البرمجيات بدقة: التصحيحية (Corrective)، والتكيفية (Adaptive)، والتحسينية (Perfective)، والوقائية (Preventive)؟"
    },
    correct: {
      en: "Corrective fixes bugs; Adaptive fits env shifts; Perfective upgrades; Preventive guards",
      ar: "التصحيحية للعيوب، التكيفية لتغير البيئة، التحسينية للأداء والميزات، والوقائية للأمان"
    },
    distractors: [
      {
        en: "Corrective builds greenfield apps from blank folders while Preventive buys extra domain trademarks",
        ar: "التصحيحية تنشئ أنظمة جديدة من الصفر تماما بينما تركز الصيانة الوقائية على شراء نطاقات إضافية"
      },
      {
        en: "Adaptive deletes automated regression tests whereas Perfective introduces deliberate server timeouts",
        ar: "التكيفية تحذف اختبارات التراجع والتحسينية تضيف بطئا مقصودا"
      },
      {
        en: "All four apply exclusively after completely decommissioning an application cleanly",
        ar: "تطبق الأنواع الأربعة حصرا بعد إغلاق النظام نهائيا"
      }
    ],
    explanation: {
      en: "Roughly ~75%+ of long-term maintenance budget goes to Perfective/Adaptive evolution and Preventive refactoring - not merely fixing bugs!",
      ar: "لا تقتصر الصيانة على 'ترقيع الأخطاء'؛ بل معظمها تكييف للبيئة وتحسينات ووقاية استباقية تطيل عمر النظام بسلام."
    }
  },
  {
    id: "V2-SE-163",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "Lehman's Laws of Evolution",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What core warning do Meir Lehman's 1st & 2nd Laws of Software Evolution ('Continuing Change' and 'Increasing Complexity') deliver to long-lived products?",
      ar: "ما التحذير الأساسي في قانوني مير ليمان الأول والثاني لتطور البرمجيات ('التغير المستمر' و'تزايد التعقيد') للمنتجات طويلة العمر؟"
    },
    correct: {
      en: "Real systems must evolve or decay, and evolution adds complexity without cleanup",
      ar: "الأنظمة الحية تضمر إن لم تتطور، والتطور يراكم التعقيد ما لم تقابله إعادة الهيكلة"
    },
    distractors: [
      {
        en: "Large enterprise codebases simplify themselves steadily over decades with zero deliberate cleanup",
        ar: "تتبسط الأنظمة المؤسسية الكبرى تلقائيا بمرور العقود دون حاجة لأي تدخل هندسي مقصود"
      },
      {
        en: "Freezing every dependency and UI screen permanently guarantees maximum enterprise customer competitiveness",
        ar: "تجميد كل الاعتماديات والشاشات للأبد يضمن تفوق المنتج في السوق"
      },
      {
        en: "Lehman's Laws prove rewriting systems cleanly from scratch every 6 months minimizes defects",
        ar: "تثبت قوانين ليمان أن إعادة بناء النظام من الصفر كل 6 أشهر تقلل العيوب"
      }
    ],
    explanation: {
      en: "Software entropy is natural as patches layer over old structures; regular incremental refactoring acts like mechanical maintenance preventing collapse.",
      ar: "التعقيد يتسلل طبيعيا مع تراكم التعديلات؛ وإهمال الصيانة الوقائية يحول النظام إلى 'كرة طين كبيرة' يستحيل تعديلها."
    }
  },
  {
    id: "V2-SE-164",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "Strangler Fig Pattern",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When modernizing a mission-critical fragile legacy monolith, why is Martin Fowler's 'Strangler Fig Pattern' overwhelmingly safer than a 'Big-Bang Full Rewrite'?",
      ar: "عند تحديث نظام قديم حيوي وهش (Legacy System)، لماذا يتفوق 'نمط التينة الخانقة' (Strangler Fig Pattern) بأمان ساحق على 'إعادة الكتابة الكاملة دفعة واحدة' (Big-Bang Rewrite)؟"
    },
    correct: {
      en: "Route requests through a proxy and migrate one slice at a time alongside legacy, avoiding risky big rewrites",
      ar: "ترحيل مسار تلو الآخر عبر وكيل توجيه بالتوازي مع القديم لتفادي أخطار إعادة البناء الشامل"
    },
    distractors: [
      {
        en: "Freeze all business features for 24 months while rewriting millions of lines before running anything live",
        ar: "تجميد كل متطلبات العمل سنتين كاملتين لإعادة بناء ملايين الأسطر قبل أي تشغيل حقيقي"
      },
      {
        en: "Delete legacy production database constraints randomly until existing forms stop compiling",
        ar: "حذف قيود قاعدة البيانات القديمة عشوائيا حتى تتوقف الشاشات السابقة"
      },
      {
        en: "Disable unit regression tests across the legacy system so engineers guess undocumented corner rules",
        ar: "تعطيل اختبارات التراجع وتخمين الحالات الحدية غير الموثقة في النظام القديم"
      }
    ],
    explanation: {
      en: "Big-Bang rewrites routinely overrun budgets 3x, omit obscure bugfixes encoded in legacy, and suffer 'Second System Syndrome'. Strangler Fig delivers verified incremental slices safely!",
      ar: "تغرس إعادة البناء الكاملة (Big-Bang) الفريق في سباق مستحيل ضد نظام قديم ما زال يتغير؛ أما التحديث التدريجي (Strangler) فيحقق قيمة آمنة من الشهر الأول."
    }
  },
  {
    id: "V2-SE-165",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "Characterization Testing",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Michael Feathers' 'Working Effectively with Legacy Code', what is a 'Characterization Test' before refactoring an ugly legacy function that has zero existing tests?",
      ar: "حسب كتاب التعامل مع الشيفرة القديمة (Legacy Code)، ما هو 'اختبار التوصيف' (Characterization Test) قبل لمس دالة معقدة بلا أي اختبارات؟"
    },
    correct: {
      en: "A safety-net test pinning existing outputs on real inputs BEFORE refactoring internals",
      ar: "اختبار يثبّت السلوك الحالي على مدخلات حقيقية كشبكة أمان قبل البدء بإعادة الهيكلة"
    },
    distractors: [
      {
        en: "Immediately rewriting legacy classes from scratch while silently discarding backward API contracts",
        ar: "إعادة كتابة الدوال فورا من الصفر مع تجاهل وإلغاء عقود التوافق القديمة للعملاء بصمت تام"
      },
      {
        en: "Naming JavaScript variables strictly after novel characters rather than domain terms",
        ar: "تسمية المتغيرات بأسماء شخصيات قصصية بدلا من مصطلحات المجال"
      },
      {
        en: "Skipping behavioral tests entirely because old code is assumed bug-free forever",
        ar: "تخطي الاختبار كليا بافتراض أن الكود القديم خالٍ من العيوب دائما"
      }
    ],
    explanation: {
      en: "First lock actual observable behavior into automated tests (breaking Seams cleanly for dependency injection if needed); ONLY THEN refactor safely under green tests.",
      ar: "إعادة الهيكلة بدون اختبارات أمان هي تعديل أعمى؛ تثبيت السلوك القائم أولا ثم تحسين البنية يحميك من كسر الميزات الخفية."
    }
  },
  {
    id: "V2-SE-166",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "Refactoring Strict Definition",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What exact rule defines true 'Refactoring' as formulated by Martin Fowler?",
      ar: "ما الشرط الدقيق الذي يعرف 'إعادة الهيكلة' (Refactoring) بالمعنى الهندسي الدقيق عند مارتن فاولر؟"
    },
    correct: {
      en: "Improve internal readability and design WITHOUT altering external behavior, guarded by passing tests",
      ar: "تحسين البنية الداخلية وتبسيط التصميم دون تبديل السلوك الخارجي مع بقاء الاختبارات ناجحة"
    },
    distractors: [
      {
        en: "Simultaneously rewriting database schemas, redesigning UI screens, and changing API pricing logic on one giant commit",
        ar: "تغيير شاشات الواجهة وقواعد التسعير وتسميات البيانات كلها معا في تعديل واحد ضخم"
      },
      {
        en: "Breaking public REST response payloads intentionally while claiming structural cleanup",
        ar: "كسر استجابات REST العامة عمدا بدعوى تنظيف الشيفرة"
      },
      {
        en: "Adding twenty new feature flags into untested classes without updating existing code layout",
        ar: "إضافة عشرين ميزة جديدة إلى أصناف غير مختبرة دون تحسينها"
      }
    ],
    explanation: {
      en: "Two hats: either wear the 'Adding Behavior' hat OR the 'Refactoring' hat - separating cleanup commits cleanly from feature behavior changes!",
      ar: "فصل تعديلات التنظيف عن تعديلات تغيير السلوك يجعل مراجعة الكود أوضح ويتيح التراجع الآمن عند الخطأ."
    }
  },
  {
    id: "V2-SE-167",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "API Versioning & Deprecation Policy",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When breaking changes MUST be made to a public HTTP API consumed by mobile apps and B2B partners, what maintenance discipline prevents breaking clients overnight?",
      ar: "عند الاضطرار لتغيير غير متوافق (Breaking Change) في واجهة HTTP عامة تستخدمها تطبيقات هواتف وشركاء، ما الانضباط الذي يمنع تعطلهم فجأة؟"
    },
    correct: {
      en: "Launch `/v2/`, emit `Deprecation`/`Sunset` headers, monitor usage down, retire `/v1/`",
      ar: "إطلاق `/v2/` مع ترويسات الإهمال ومراقبة انحسار الطلبات قبل إيقاف `/v1/`"
    },
    distractors: [
      {
        en: "Delete legacy JSON response keys silently Tuesday morning without notifying downstream API partners first",
        ar: "حذف الحقول القديمة من استجابة الخادم فجأة صباح الثلاثاء دون أي إنذار أو مهلة انتقال للعملاء"
      },
      {
        en: "Force mobile app stores magically to patch offline user phones within one millisecond globally",
        ar: "افتراض أن متاجر التطبيقات تحدث هواتف المستخدمين كلها في ميلي ثانية"
      },
      {
        en: "Rename integer JSON metrics permanently into nested arrays sharing identical `/v1/` URLs",
        ar: "تبديل نوع الحقول على المسار `/v1/` نفسه دون تغيير الإصدار"
      }
    ],
    explanation: {
      en: "Mobile clients and partner integrations lag weeks/months behind server deploys; explicit versioning + deprecation windows preserve reliability cleanly.",
      ar: "برامج العملاء على الهواتف لا تتحدث فورا؛ لذا يضمن التدرج عبر الإصدارات وفترة الانتقال عدم تعطل المستخدمين."
    }
  },
  {
    id: "V2-SE-168",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "Boy Scout Rule",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does applying the 'Boy Scout Rule' prudently keep aging codebases healthy over years?",
      ar: "كيف يحافظ تطبيق 'قاعدة الكشافة' (Boy Scout Rule) بحكمة على حيوية المستودعات البرمجية المتقادمة عبر السنين؟"
    },
    correct: {
      en: "Make small clean improvements near code you test without polluting other files",
      ar: "تحسينات موضعية صغيرة في ملفك المختبر دون بعثرة التعديل في ملفات بعيدة"
    },
    distractors: [
      {
        en: "Reformat and rename styles across 400 untouched repository files inside every small bugfix pull request",
        ar: "إعادة تنسيق وتعديل أسماء 400 ملف غير مرتبط بالمشكلة داخل كل طلب دمج عابر وصغير"
      },
      {
        en: "Delete unit tests inside adjacent modules so diffs look short cleanly",
        ar: "حذف اختبارات الوحدات المجاورة كي يبدو الفارق مختصرا"
      },
      {
        en: "Postpone all naming or helper extraction forever until the system collapses",
        ar: "تأجيل أي تحسين بسيط في الأسماء والدوال حتى ينهار النظام"
      }
    ],
    explanation: {
      en: "Incremental micro-cleanups inside touched context fight software decay continually without creating massive unreviewable diffs.",
      ar: "التحسين المستمر المتوازن داخل نطاق العمل يوقف تراكم الصدأ البرمجي دون إرباك مراجعة التغييرات."
    }
  },
  {
    id: "V2-SE-169",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Evolution",
    subtopic: "Bus Factor Documentation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why is a low 'Bus Factor' (`= 1`) an existential maintenance risk, and what reduces it permanently?",
      ar: "لماذا يشكل 'معامل الحافلة المنخفض' (`Bus Factor = 1`) خطرا وجوديا في الصيانة، وما الذي يقلصه بشكل دائم؟"
    },
    correct: {
      en: "Critical know-how trapped in 1 head; mitigate via rotation, reviews & Runbooks",
      ar: "معرفة حيوية محتكرة برأس شخص واحد؛ تحل بالتدوير والمراجعات وكتيبات التشغيل"
    },
    distractors: [
      {
        en: "Strictly block junior teammates from inspecting critical database migrations and infrastructure manifests",
        ar: "حجب ملفات التهجير والبنية التحتية الحساسة تماما عن بقية أعضاء الفريق ومراجعيها"
      },
      {
        en: "Write zero runbooks so operations teams guess database restore commands manually during crises",
        ar: "ترك التشغيل بلا أدلة طوارئ لتخمين الأوامر وقت الأزمات"
      },
      {
        en: "Hide configuration scripts solely inside personal private desktop folders permanently",
        ar: "حفظ سكربتات الإعداد على القرص الشخصي للمهندس وحده"
      }
    ],
    explanation: {
      en: "Raising Bus Factor means no critical deployment, rollback, or domain rule turns into tribal mystery when someone takes vacation or changes jobs.",
      ar: "تشارك المعرفة عبر المراجعة والتوثيق التطبيقي (Runbooks) يضمن استمرارية النظام مهما تغيرت الظروف."
    }
  },

  // sess-se-maint-observability-postmortem (8)
  {
    id: "V2-SE-170",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "3 Pillars of Observability",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What are the 'Three Pillars of Observability', and what distinct diagnostic question does each answer?",
      ar: "ما الركائز الثلاث للملاحظة والمراقبة (Three Pillars of Observability)، وما السؤال المحدد الذي تجيب عنه كل ركيزة؟"
    },
    correct: {
      en: "Metrics track counts, Logs store event records, Traces show cross-hop timings",
      ar: "Metrics للقياس العددي، Logs لتفاصيل الحدث، و Traces لمسار وزمن كل قفزة بالنظام"
    },
    distractors: [
      {
        en: "Assembly Call Stack Frames, BIOS Clocks, and CSS Layout Stylesheets compiled natively into jars",
        ar: "إطارات مكدس التجميع ومؤقتات نظام الإقلاع الأساسي وتنسيقات CSS المترجمة مع الحزمة"
      },
      {
        en: "Only plain unstructured `console.log` text lines deleting all latency metrics altogether",
        ar: "طباعات نصية عشوائية فقط دون أي قياسات زمنية أو تتبع"
      },
      {
        en: "Database Foreign Keys, Git Commits, and Sprint Burn-down Excel Sheets",
        ar: "المفاتيح الأجنبية، وإيداعات Git، وجداول احتراق السبرنت"
      }
    ],
    explanation: {
      en: "Metrics fire alerts ('p99 spiked at 02:14'); Correlation/Trace ID links straight to Logs and Traces pinpointing which SQL query or external call stalled!",
      ar: "ربط المقاييس والسجلات والتتبع عبر `trace_id`/`correlation_id` يختصر ساعات التخمين في الأزمات إلى دقائق."
    }
  },
  {
    id: "V2-SE-171",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Structured JSON Logging & PII Safety",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why should backend logs emit Structured JSON with `correlationId` AND explicitly scrub PII/credentials instead of raw text strings?",
      ar: "لماذا ينبغي لسجلات الخادم استخدام صيغة JSON المهيكلة مع `correlationId` وحجب البيانات الحساسة (PII/الأسرار) بدلا من النصوص الخام؟"
    },
    correct: {
      en: "Structured fields speed search, `correlationId` stitches hops, scrubbing hides JWTs",
      ar: "الحقول المهيكلة تسرع البحث، `correlationId` يربط المسار، والحجب يحمي الأسرار"
    },
    distractors: [
      {
        en: "Logging unmasked plaintext passwords and JWT tokens accelerates customer support troubleshooting cleanly",
        ar: "طباعة رموز JWT السرية وكلمات المرور بنص صريح في السجلات يسرّع مساعدة فريق الدعم الفني"
      },
      {
        en: "Plain free-form prose sentences parse 100x faster inside log aggregators than indexed JSON keys",
        ar: "الجمل النصية العشوائية تفهرس أسرع بمئة مرة من JSON المهيكل"
      },
      {
        en: "Correlation IDs overwrite PostgreSQL user primary keys silently during exceptions",
        ar: "تستبدل معرفات التتبع المفاتيح الأساسية للمستخدمين عند حدوث استثناء"
      }
    ],
    explanation: {
      en: "Observability without secret-redaction turns log storage into a breach target! Keep fields indexed, structured, and scrubbed cleanly.",
      ar: "من أخطر التسريبات الشائعة طباعة كامل ترويسة الطلب أو المتغيرات الحساسة في ملفات Log، لذا التنظيف والهيكلة أساسيان."
    }
  },
  {
    id: "V2-SE-172",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Blameless Postmortem Culture",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Following a major production outage caused by a junior engineer running the wrong database script, why do elite engineering orgs run 'Blameless Postmortems' instead of firing/shaming the individual?",
      ar: "بعد توقف إنتاجي سببه تشغيل مهندس شاب لسكربت قاعدة بيانات خاطئ، لماذا تجري المؤسسات المتقدمة 'مراجعة ما بعد الحادثة بلا لوم' (Blameless Postmortem) بدلا من معاقبة الشخص أو فضحه؟"
    },
    correct: {
      en: "Blaming individuals triggers cover-ups; finding missing guardrails stops anyone repeating the typo",
      ar: "العقاب يدفع للتستر؛ أما تحليل السبب الجذري فيسد الثغرات الوقائية للجميع"
    },
    distractors: [
      {
        en: "Blameless reviews excuse engineers completely from writing automated follow-up prevention tickets forever",
        ar: "تعفي المراجعة بلا لوم الفريق تماما من كتابة حلول تقنية وقائية"
      },
      {
        en: "Postmortems forbid documenting timelines, impact durations, or customer error rates",
        ar: "تمنع المراجعة توثيق التسلسل الزمني أو مدة الانقطاع"
      },
      {
        en: "Shaming mistakes publicly stops future servers from suffering hardware SSD wearout failures",
        ar: "توبيخ المخطئين علنا يمنع تعطل الأقراص الصلبة في المستقبل"
      }
    ],
    explanation: {
      en: "Human error is ALWAYS a symptom, never the root cause: 'Fix the system, not the blame' yields guardrails (confirmation prompts, CI automation, least-privilege prod access).",
      ar: "الخطأ البشري متوقع حتما؛ السؤال الهندسي الحقيقي هو: كيف نحصّن الأدوات والبيئة فلا يقدر إنسان على إسقاط الإنتاج بزلة عابرة؟"
    }
  },
  {
    id: "V2-SE-173",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Percentiles p95/p99 vs Average",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "An endpoint shows an impressive 'Average Latency = 45 ms', yet users complain it regularly freezes! Why MUST teams monitor Tail Latencies (`p95`, `p99`) rather than Average/Mean?",
      ar: "تظهر نقطة نهاية API متوسط استجابة مبهرا يساوي `45 ms`، ومع ذلك يشتكي المستخدمون من تجمد متكرر! لماذا لا بد من مراقبة 'كمون الذيل' (`p95`, `p99`) بدلا من المتوسط الحسابي (Average)؟"
    },
    correct: {
      en: "Averages mask rare 3,500ms spikes inside 99 fast hits that still hurt users & RPCs",
      ar: "المتوسط يخفي قفزات بطء كارثية كـ 3500ms خلف عشرات الردود السريعة فتتضرر التجربة"
    },
    distractors: [
      {
        en: "Tail percentile metrics discard slow error responses keeping strictly the single fastest cached ping",
        ar: "تتجاهل مقاييس `p99` كل الاستجابات البطيئة والأخطاء وتعرض أسرع استجابة مخزنة فقط دائما"
      },
      {
        en: "Means and medians track network packet corruption accurately when histograms stay empty",
        ar: "المتوسط الحسابي يرصد بدقة أعطال المهلات حتى عند غياب الرسوم التوزيعية"
      },
      {
        en: "Browser JavaScript freezes whenever backend servers transmit HTTP latency metrics above p50",
        ar: "يتجمد المتصفح تلقائيا إذا أرسل الخادم قياسات أعلى من p50"
      }
    ],
    explanation: {
      en: "If one page fires 20 parallel microservice calls each with 1% slow `p99` (`1 - 0.99^20 = ~18%`!), almost 1 in 5 full user page loads hits the slow tail!",
      ar: "المتوسط يخدع؛ أما `p95` و `p99` فتكشف ما يعانيه أبطأ 5% أو 1% من الطلبات بسبب الأقفال أو نفاذ التجمع أو الاستعلامات الثقيلة."
    }
  },
  {
    id: "V2-SE-174",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Alert Fatigue & Actionability",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "An SRE team receives 300 noisy Slack/Pager alerts every night where 98% require zero action ('CPU > 70% for 5 sec'). What failure occurs and how is alerting fixed?",
      ar: "يتلقى فريق المناوبة 300 تنبيه مزعج كل ليلة 98% منها لا يتطلب أي تدخل ('ارتفاع CPU عن 70% لـ 5 ثوان'). ما الخطر الناتج وكيف تُصلح التنبيهات؟"
    },
    correct: {
      en: "Alert Fatigue numbs ops; page on user-facing symptoms paired with Runbooks",
      ar: "إرهاق الإنذارات يفقدها أثرها؛ اقتصر في الإيقاظ على الأعراض الحقيقية مع كتيب حل"
    },
    distractors: [
      {
        en: "Emit 400 extra noisy low-severity CPU warning messages per minute so staff stay constantly alert",
        ar: "إرسال أربعمئة تنبيه إضافي في الدقيقة عن أي ارتفاع طفيف للمعالج كي ينتبه المناوبون دائما"
      },
      {
        en: "Mute Slack alert channels permanently across production nights removing observability coverage",
        ar: "كتم قنوات التنبيه نهائيا طوال الليل وإلغاء المراقبة"
      },
      {
        en: "Reboot production PostgreSQL databases automatically every time CPU touches 70%",
        ar: "إعادة تشغيل قاعدة البيانات تلقائيا كلما وصل استهلاك المعالج 70%"
      }
    ],
    explanation: {
      en: "Every wake-up page must be Urgent, Actionable, User-impacting, and tied to a clear Runbook ('If alert X fires -> diagnose A/rollback B'); move minor trends to daytime dashboards.",
      ar: "التنبيه الليلي للمهندس يجب أن يعني خطرا فعليا على المستخدم مع خطوات استجابة محددة؛ أما ارتفاع المعالج اللحظي العابر فيُسجل في الرسوم البيانية لا في إشعار الاستيقاظ."
    }
  },
  {
    id: "V2-SE-175",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Four Golden Signals Monitoring",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which four metrics define Google SRE's 'Four Golden Signals' for monitoring user-facing distributed systems?",
      ar: "ما المؤشرات الأربعة التي تشكل 'الإشارات الذهبية الأربع' (Four Golden Signals) لمراقبة الأنظمة الخدمية؟"
    },
    correct: {
      en: "Latency (p95/p99), Traffic (RPS), Errors (5xx/logic), Saturation (queue depth)",
      ar: "الكمون Latency، حجم الحركة Traffic، الأخطاء Errors، وتشبع الموارد Saturation"
    },
    distractors: [
      {
        en: "Planned Sprint Story Points, Total Author Count, User Dark Mode Selection, and CSS Code Volume",
        ar: "مجموع نقاط القصة المخططة، وعدد المبرمجين، وتفضيل الوضع الليلي، وعدد أسطر CSS"
      },
      {
        en: "Only Hard Disk Free Space while ignoring slow timeouts or HTTP 500 database errors cleanly",
        ar: "المساحة الحرة على القرص فقط مع تجاهل المهلات وأخطاء 500"
      },
      {
        en: "BIOS Fan RPM, Keyboard Click Counts, Local Git Stashes, and Slack Emoji Count",
        ar: "سرعة المراوح، وضغطات الكيبورد، وعدد الرموز في المحادثات"
      }
    ],
    explanation: {
      en: "Saturation gives early warning BEFORE errors hit users (e.g., DB connection pool hits 92% full -> scale before 503 storms begin!).",
      ar: "مراقبة التشبع (Saturation) كامتلاء تجمع الاتصالات أو الذاكرة تنبهك للاختناق الوشيك قبل تحوله إلى أخطاء 500 يواجهها العملاء."
    }
  },
  {
    id: "V2-SE-176",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "5 Whys Root Cause",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In incident postmortem analysis, how does the '5 Whys' technique uncover deeper systemic fixes beyond superficial surface triggers?",
      ar: "في تحليل ما بعد الحادثة، كيف تساعد تقنية 'الأسئلة الخمسة بـ لماذا' (5 Whys) في كشف الحلول النظامية الجذرية؟"
    },
    correct: {
      en: "Asking 'why?' repeatedly drills past immediate symptoms down to missing systemic safeguards/checklists",
      ar: "تكرار 'لماذا؟' يتجاوز الأعراض السطحية وصولا لغياب الضوابط الوقائية الجذرية"
    },
    distractors: [
      {
        en: "Asking five managers simultaneously who deserves blame without inspecting telemetry logs",
        ar: "سؤال خمسة مدراء عن المخطئ دون فحص السجلات أو التقنية"
      },
      {
        en: "Stopping cleanly at the very first technical exception message without finding missing automated safeguards",
        ar: "التوقف عند أول سبب سطحي دون استكشاف غياب الضوابط الوقائية"
      },
      {
        en: "Deleting all historical monitoring graphs five minutes after incidents resolve",
        ar: "مسح جميع الرسوم البيانية بعد حل الحادثة بخمس دقائق"
      }
    ],
    explanation: {
      en: "Note outages rarely have only ONE root cause; probing multiple contributing causal chains produces concrete assigned Action Items with owners & deadlines.",
      ar: "أغلب الأزمات تتظافر فيها عدة حلقات ضعف؛ والتدرج بـ لماذا يكشف مواضع الوقاية في البناء والاختبار والمراقبة."
    }
  },
  {
    id: "V2-SE-177",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Distributed Trace Context Propagation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In OpenTelemetry Distributed Tracing across 4 microservices (`Gateway -> Auth -> Quiz -> Postgres`), how does the tracer stitch independent spans from separate servers into ONE waterfall timeline?",
      ar: "في التتبع الموزع (OpenTelemetry) عبر 4 خدمات منفصلة، كيف يجمع المتتبع (Tracer) كل المقاطع (Spans) من خوادم مختلفة في خط زمني واحد؟"
    },
    correct: {
      en: "Forward standardized `traceparent` (`trace_id`, parent span) across every RPC/queue",
      ar: "تمرير ترويسة `traceparent` (`trace_id` والأب) عبر كل نداءات الخدمات وطوابير الرسائل"
    },
    distractors: [
      {
        en: "Roughly estimate flow timing comparing unsynchronized server system clocks with zero tracking headers",
        ar: "التخمين التقريبي بمقارنة ساعات الخوادم غير المتزامنة دون تمرير أي ترويسات ربط عبر الطلبات"
      },
      {
        en: "Running every production microservice inside one single unthreaded desktop process",
        ar: "تشغيل كل الخدمات الموزعة داخل عملية واحدة غير متعددة الخيوط"
      },
      {
        en: "Logging raw full database backups cleanly inside every client HTTP response header",
        ar: "إرسال نسخة قاعدة البيانات في ترويسات استجابة العميل"
      }
    ],
    explanation: {
      en: "Context propagation (`W3C traceparent`) turns fragmented multi-service logs into one crystal-clear flamegraph showing every downstream SQL and RPC hop!",
      ar: "تمرير السياق عبر W3C traceparent يربط رحلة الطلب كاملة من المتصفح إلى آخر استعلام قاعدة بيانات في مخطط واحد واضح."
    }
  }
];

export const SE_PART2_V2_BUNDLE = buildScopedQuestions(SE_PART2_SPECS);
