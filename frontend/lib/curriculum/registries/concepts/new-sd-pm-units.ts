import { CanonicalConcept } from "../../schema/concept";
import { defineConcept, defineUnit, recommendUnit, requireUnit } from "./helpers";

export const NEW_SD_PM_CONCEPTS: Record<string, CanonicalConcept> = {
  "concept-system-design": defineConcept({
    id: "concept-system-design",
    title: {
      en: "System Design & High-Throughput Scalability",
      ar: "تصميم الأنظمة والتوسع عالي الإنتاجية"
    },
    description: {
      en: "Horizontal scaling, L4/L7 load balancing, CDN/Cache-Aside/Stampede defense, Consistent Hashing, SQL Read Replicas & Sharding, Rate Limiting & classic Case Studies.",
      ar: "التوسع الأفقي، موازنات L4 و L7، الكاش وCDNs ومكافحة تدافع الكاش، التجزئة المتسقة، نسخ القراءة والشظايا، محددات المعدل ودراسات تصميم أنظمة."
    },
    units: [
      defineUnit({
        id: "unit-system-design",
        version: 1,
        isFreeTier: false,
        title: { en: "System Design & Distributed Scalability", ar: "تصميم الأنظمة والتوسع الموزع" },
        description: {
          en: "Architect high-throughput systems: Load Balancers, CDN & Cache invalidation, SQL Replication & Sharding, CAP theorem, Async Queues, Rate Limiting & Case Studies.",
          ar: "صمم أنظمة عالية الأداء: موازنات الحمل والتخزين المؤقت CDN وتكرار وتقسيم قواعد البيانات ونظرية CAP والطوابير ومحددات المعدل ودراسات حالة."
        },
        difficulty: "advanced",
        estimatedMinutes: 110,
        tags: ["system-design", "caching", "sharding", "cap", "load-balancing"],
        prerequisites: [recommendUnit("unit-se-architecture")],
        objectives: {
          en: [
            "Combine horizontal stateless scaling, L4/L7 load balancing, and health checks.",
            "Design Cache-Aside / Write-Through strategies and avoid cache stampedes.",
            "Apply CAP/PACELC, consistent hashing sharding, async queues, and rate limiters."
          ],
          ar: [
            "تصميم التوسع الأفقي وموازنات الحمل من الطبقتين الرابعة والسابعة.",
            "بناء استراتيجيات الكاش مثل Cache-Aside وWrite-Through وتفادي انهياره.",
            "تطبيق التجزئة بالتجزئة المتسقة ونظرية CAP ومحددات الطلبات Rate Limiters."
          ]
        },
        interactiveModuleIds: ["system-design-visualizer"],
        externalReferences: [
          { title: "roadmap.sh: System Design Guide", url: "https://roadmap.sh/system-design", type: "roadmap", source: "roadmap.sh" },
          { title: "GeeksforGeeks: System Design Tutorial", url: "https://www.geeksforgeeks.org/system-design-tutorial/", type: "article", source: "GeeksforGeeks" },
          { title: "12Factor App Cloud-Native Principles", url: "https://12factor.net/", type: "documentation", source: "12Factor" }
        ],
        sessions: [
          {
            id: "sess-sys-scaling-loadbalancer",
            title: { en: "Vertical/Horizontal Scaling & L4/L7 Load Balancers", ar: "التوسع الرأسي والأفقي وموازنات الحمل" },
            description: {
              en: "Contrast Vertical hardware limits vs stateless Horizontal scaling, L4 TCP vs L7 HTTP Load Balancers, Least-Connections routing, Consistent Hashing, and Graceful Draining.",
              ar: "المقارنة بين التوسع الرأسي والأفقي، وموازنات L4 مقابل L7، وتوجيه أقل الاتصالات، والتجزئة المتسقة، وإخلاء الحاويات السلس."
            },
            estimatedMinutes: 28,
            objectives: {
              en: ["Scale stateless web nodes horizontally (JWT/Redis sessions) instead of pinning in-RAM state.", "Choose L4 vs L7 load balancers, Least-Connections, Graceful Draining & Consistent Hashing."],
              ar: ["بناء خوادم عديمة الحالة للتوسع الأفقي عبر موازنات L4/L7.", "تطبيق Least-Connections وتفريغ الاتصالات السلس والتجزئة المتسقة."]
            },
            sections: [
              {
                id: "sec-sys-lb-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Stateless Horizontal Scaling vs Vertical Ceilings", ar: "التوسع الأفقي عديم الحالة مقابل قيود التوسع الرأسي" },
                content: {
                  en: "**Vertical Scaling (buying a bigger box)** hits hardware RAM, CPU core, and cost ceilings rapidly while leaving one Single Point of Failure! **Horizontal Scaling (N stateless web servers)** adds commodity nodes elastically and survives hardware crashes.\n\n- **Critical Prerequisite - Externalize State:** Store auth sessions inside **signed JWTs or external Redis clusters** rather than local in-process server RAM so any server can handle any follow-up request identically.\n- **Sticky Sessions Anti-Pattern:** Relying on cookie-pinned nodes breaks seamless failover whenever an instance scales down or restarts.",
                  ar: "**التوسع الرأسي (شراء خادم أكبر)** يصطدم سريعاً بسقف الذاكرة والمعالجات ويُبقي نقطة فشل وحيدة! أما **التوسع الأفقي** فيضيف عدة خوادم متوازية تتحمل الأعطال وتنمو بمرونة.\n\n- **الشرط الأساسي - خوادم عديمة الحالة (Stateless):** احفظ الجلسات في **JWT أو Redis مشترك** بدلاً من ذاكرة الخادم المحلية حتى يخدم أي خادم أي طلب تالٍ فوراً.\n- **عيب Sticky Sessions:** ربط المستخدم بخادم واحد يضيع جلسته عند إعادة التشغيل أو تقليص السعة."
                }
              },
              {
                id: "sec-sys-lb-routing",
                type: "theory",
                isRequired: true,
                title: { en: "L4 TCP vs L7 HTTP Load Balancers & Routing Policies", ar: "موازنات L4 مقابل L7 وخوارزميات التوجيه" },
                content: {
                  en: "- **L4 Load Balancer (Transport Layer):** Forwards raw TCP/UDP packets at ultra-low microsecond latency using `(IP, Port)` tuples without inspecting TLS payload bytes.\n- **L7 Load Balancer (Application Layer):** Terminates TLS, inspects HTTP methods, URL paths (`/api/` -> Go/ASP.NET cluster, `/static/` -> CDN/S3), cookies, and enforces per-endpoint rate limits.\n- **Least-Connections vs Round-Robin:** Simple Round-Robin blindly stacks heavy 4-second PDF exports onto busy nodes; **Least-Connections** checks live open requests and shields overloaded workers.",
                  ar: "- **موازن الطبقة الرابعة (L4):** يمرر حزم TCP/UDP بسرعة خاطفة اعتماداً على عنوان IP والمنفذ دون فك التشفير.\n- **موازن الطبقة السابعة (L7):** يفك تشفير TLS ويقرأ المسارات (`/api` مقابل `/static`) والترويسات ليوجّه بذكاء ويطبق تحديد المعدل.\n- **Least-Connections مقابل Round-Robin:** التوزيع الدائري الأعمى يكدس الطلبات الثقيلة على نفس الخادم البطيء، بينما **أقل الاتصالات** يحمي العقد المزدحمة."
                }
              },
              {
                id: "sec-sys-ch-drain-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Consistent Hashing Rings & Graceful Connection Draining", ar: "حلقات التجزئة المتسقة والتصفية الآمنة للاتصالات" },
                content: {
                  en: "- **Consistent Hashing Ring**: Placing `servers + vnodes + keys` onto a `0..2^32-1` ring guarantees adding or dropping 1 node moves only ~`1/N` keys instead of blowing up ~90% of caches!\n- **Graceful Connection Draining**: During deployments, remove an instance from Load Balancer health rotation first, allow active in-flight HTTP calls to finish cleanly, and ONLY then stop the process (never `SIGKILL` live user requests!).",
                  ar: "- **الحلقة المتسقة (Consistent Hashing)**: وضع الخوادم والمفاتيح على حلقة دائرية يضمن عند سقوط أو إضافة خادم ألا ينتقل سوى `1/N` فقط من المفاتيح بدلا من تدمير الكاش بأكمله!\n- **التصفية السلسة (Graceful Draining)**: أوقف إرسال الطلبات الجديدة للخادم أولا، وانتظر انتهاء الطلبات الجارية بسلام قبل إيقاف الحاوية."
                }
              },
              {
                id: "sec-sys-lb-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive System Architecture Simulator: Load Balancing & Routing", ar: "محاكي تصميم الأنظمة: موازنات الحمل والتوجيه" },
                content: {
                  en: "Experiment with stateless service scaling and Load Balancer traffic distribution inside the System Design Visualizer.",
                  ar: "اختبر توزيع الطلبات على الخوادم المتعددة وموازنات الحمل في محاكي تصميم الأنظمة التفاعلي."
                }
              }
            ]
          },
          {
            id: "sess-sys-caching-cdn",
            title: { en: "CDNs, Cache Policies, Eviction & Stampede Defense", ar: "شبكات CDN وسياسات الكاش والاستبدال ومنع الانهيار" },
            description: {
              en: "Master Cache-Aside vs Write-Through vs Write-Back durability risk, CDN `immutable` content hashing, Cache Penetration (Bloom Filters), and Stampede Singleflight + Jitter.",
              ar: "إتقان سياسات Cache-Aside وWrite-Back ومخاطره، وأسماء الملفات المشفرة لـ CDN، ومرشح بلوم ضد اختراق الكاش، وتوحيد الطلبات ضد تدافع الكاش."
            },
            estimatedMinutes: 28,
            objectives: {
              en: ["Compare Cache-Aside, Write-Through, and Write-Back crash loss.", "Defend databases against Cache Penetration (Bloom Filter + Negative Cache) & Stampede (Singleflight + TTL Jitter)."],
              ar: ["المقارنة بين استراتيجيات الكاش وخطر فقدان الكتابات المؤجلة.", "الدفاع عن القاعدة ضد اختراق الكاش بمرشح بلوم وتدافع الكاش بـ Singleflight."]
            },
            sections: [
              {
                id: "sec-sys-cache-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Cache Policies: Cache-Aside vs Write-Through vs Write-Back", ar: "سياسات التخزين المؤقت: Cache-Aside و Write-Through و Write-Back" },
                content: {
                  en: "- **Cache-Aside (Lazy Loading):** Application checks Redis first; on a miss, reads SQL, writes the key into Redis with a finite TTL, and returns.\n- **Write-Through:** Writes synchronously to BOTH Cache and SQL before acknowledging, keeping cached reads warm yet adding dual-write latency.\n- **Write-Back (Write-Behind):** Fastest write ACK directly from Redis while flushing batches to SQL asynchronously, **YET permanently loses acknowledged writes if the cache crashes before flushing!**",
                  ar: "- **Cache-Aside (التحميل الكسول):** يفحص التطبيق Redis أولاً؛ وعند الإخفاق يقرأ من القاعدة ويحفظ النتيجة في Redis بمهلة TTL.\n- **Write-Through:** يكتب في الكاش والقاعدة معاً قبل الرد؛ يحفظ تطابق البيانات مع زمن كتابة أعلى قليلاً.\n- **Write-Back:** أسرع تأكيد للكتابة من الذاكرة مع تفريغ لاحق للقرص، **لكنه يخسر التعديلات المؤكدة لو تعطل خادم الكاش قبل التفريغ!**"
                }
              },
              {
                id: "sec-sys-cdn-immutables",
                type: "theory",
                isRequired: true,
                title: { en: "Global Edge CDNs & Content-Hashed Immutable Assets", ar: "شبكات توزيع المحتوى CDN والأصول غير القابلة للتغيير" },
                content: {
                  en: "- **Edge PoPs:** Push static images, JS bundles, and read-heavy public JSON closest to users worldwide, cutting origin bandwidth and TLS RTT dramatically.\n- **Content-Hashed Immutable URLs (`app.8f3c1a.js`):** Emit `Cache-Control: public, max-age=31536000, immutable` so browsers & CDNs cache assets for a full year safely with zero stale-code bugs because every build edit changes the filename hash!",
                  ar: "- **نقاط الحافة (Edge PoPs):** تقرّب الملفات الثابتة وواجهات القراءة العامة من المستخدمين جغرافياً فتخفض الضغط عن الخادم الأصلي وزمن الشبكة.\n- **بصمة المحتوى (`app.8f3c1a.js`):** عند ضبط `immutable, max-age=31536000` يخزن المتصفح وCDN الملف سنة كاملة دون خوف من كود قديم لأن أي تعديل يغيّر البصمة واسم الملف فوراً!"
                }
              },
              {
                id: "sec-sys-cache-disasters",
                type: "theory",
                isRequired: true,
                title: { en: "Defending Against Cache Stampede (Singleflight + Jitter)", ar: "منع تدافع الكاش عبر Singleflight وعشوائية TTL" },
                content: {
                  en: "1. **Thundering Herd / Stampede:** A hot homepage key expires at 12:00:00 and 5,000 concurrent users simultaneously miss Redis and slam Postgres at once!\n2. **Singleflight Coalescing:** Coalesce identical in-flight misses on the app server so strictly **ONE request queries SQL** while peers await its shared promise.\n3. **TTL Jitter & Eviction:** Randomize expiration (`baseTTL + rand(0..15%)`) so batched keys expire smoothly; choose **LRU** (recency) vs **LFU** (hot access frequency) eviction policies thoughtfully.",
                  ar: "1. **تدافع الكاش (Stampede):** ينتهي مفتاح شهير لحظة الذروة فينقض 5,000 طلب متزامن على قاعدة البيانات معاً!\n2. **توحيد الطلبات (Singleflight):** يذهب **طلب واحد فقط** لجلب القيمة من Postgres وتنتظر بقية الطلبات المتطابقة نتيجته المشتركة.\n3. **عشوائية TTL والاستبدال:** إضافة `rand(+-10%)` لمهلة الانتهاء تمنع انتهاء المفاتيح في الثانية ذاتها مع الموازنة بين LRU و LFU."
                }
              },
              {
                id: "sec-sys-cache-penetration",
                type: "theory",
                isRequired: true,
                title: { en: "Blocking Cache Penetration (Bloom Filters & Negative Caching)", ar: "إيقاف اختراق الكاش عبر مرشحات بلوم والكاش السلبي" },
                content: {
                  en: "- **Cache Penetration Attack:** Malicious or broken clients spam bogus missing IDs (`userId=-999`) that NEVER exist in cache OR SQL, forcing repeated useless database lookups.\n- **Two-Layer Shield:** Front every lookup with an in-memory **Bloom Filter** rejecting impossible keys in `O(1)` microseconds, AND cache missing IDs briefly as explicit short-TTL **`NOT_FOUND` tombstones (Negative Caching)**!",
                  ar: "- **اختراق الكاش (Penetration):** إرسال آلاف الطلبات لمعرفات وهمية غير موجودة أصلاً يضرب قاعدة البيانات في كل مرة لعدم تخزينها في الكاش.\n- **الحصن الثنائي:** ضع **مرشح بلوم (Bloom Filter)** في الذاكرة لرفض المعرفات المستحيلة خلال ميكروثوانٍ، وخزّن المعرفات المفقودة بمهلة قصيرة كـ **كاش سلبي `NOT_FOUND`**!"
                }
              },
              {
                id: "sec-sys-cache-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive Lab: CDN Offload & Cache Hit Rate", ar: "المختبر التفاعلي: تأثير CDN ونسبة إصابة الكاش" },
                content: {
                  en: "Toggle CDN offload and adjust Cache Hit Rate inside the simulator to watch database read load plummet in real time.",
                  ar: "بدّل حالة شبكة CDN واضبط نسبة إصابة الكاش في المحاكي لمشاهدة هبوط ضغط القراءة على القاعدة."
                }
              },
              {
                id: "sec-sys-cache-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Unbounded Cache Without Eviction & Fixed TTL Storms", ar: "كاش بلا إزالة وتطابق أوقات الانتهاء" },
                pitfalls: [
                  { en: "Never set identical fixed `TTL = 3600s` on 100k items populated together at startup! Add `+-10%` random jitter so keys don't all expire and stampede at the exact same millisecond!", ar: "إياك أن تضع `TTL = 3600` ثابتا لمئة ألف مفتاح جُلبت معا! أضف عشوائية +-10% حتى لا تنتهي جميعها وتداهم القاعدة في الثانية نفسها!" }
                ]
              }
            ]
          },
          {
            id: "sess-sys-sharding-cap",
            title: { en: "Database Replication, Sharding & CAP Theorem", ar: "التكرار والتجزئة الشظية Sharding ونظرية CAP" },
            description: {
              en: "Scale reads first via Read Replicas (solving Read-Your-Writes lag!), avoid Timestamp Shard Hotspots, understand CAP CP vs AP tradeoffs cleanly, and recognize painful Cross-Shard JOINs.",
              ar: "توسيع القراءة بنسخ القراءة وحل تأخر القراءة لما كتبته، وتجنب الشظايا الساخنة عند التجزئة، واستيعاب نظرية CAP وصعوبات JOIN عبر الشظايا."
            },
            estimatedMinutes: 28,
            objectives: {
              en: ["Apply Caching + Read Replicas FIRST before costly Sharding + solve Read-Your-Writes lag.", "Select good uniform shard keys (never Monotonic Timestamps!) and weigh CAP CP vs AP under partitions."],
              ar: ["تدرج التوسع: كاش ثم نسخ قراءة ثم Sharding عند تضخم الكتابة أو الحجم، مع حل Read-Your-Writes.", "اختيار مفتاح شظية متوازن وفهم تنازل CP مقابل AP في نظرية CAP."]
            },
            sections: [
              {
                id: "sec-sys-shard-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Read Replicas -> Sharding Progression & Key Selection", ar: "التدرج من نسخ القراءة إلى Sharding واختيار مفتاح التقسيم" },
                content: {
                  en: "1. **Always Add Cache + Read Replicas BEFORE Sharding!** Read Replicas offload heavy read QPS effortlessly. Fix **Read-Your-Writes lag** after a profile edit (`t < 1s` async replication lag) by routing *that user's own fresh reads briefly* to Primary or tracking WAL LSN watermarks!\n2. **Database Sharding (Horizontal Partitioning)**: Split huge **writes/TB tables** across independent shards. Pick a high-cardinality uniform key (`hash(tenant_id)` or `user_id`)! **Never shard by `created_at` date** (100% of live inserts stampede today's single Hot Shard!) or skewed country IDs! Accept sharding pain early: cross-shard `JOIN`s, global `ORDER BY ... OFFSET`, and multi-shard transactions turn ultra-expensive!",
                  ar: "1. **توسع بتدرج ذكي**: ابدأ بالكاش + **نسخ القراءة (Read Replicas)**؛ فهي ترفع القراءة بسهولة دون تعقيد! ولو اشتكى مستخدم أنه حدّث صورته ولم تظهر فورا بسبب تأخر النسخة (**Read-Your-Writes**)، وجّه قراءاته الخاصة لثوانٍ للقاعدة الرئيسية أو تتبع موضع LSN.\n2. **التجزئة الشظية (Sharding)**: للأحجام ومعدلات الكتابة العملاقة فقط! اختر مفتاح تجزئة متوزعاً بانتظام (`hash(user_id)`)؛ واحذر مفتاح **التاريخ** (يصب كل كتابات اليوم على شظية واحدة ساخنة!)؛ وتقبل أن عمليات `JOIN` والترتيب العام العابر للشظايا تصبح مكلفة ومعقدة."
                }
              },
              {
                id: "sec-sys-cap-theory",
                type: "theory",
                isRequired: true,
                title: { en: "CAP Theorem Reality: CP vs AP Under Network Splits", ar: "حقيقة نظرية CAP: المفاضلة بين CP و AP عند الانقطاع" },
                content: {
                  en: "Network partitions (**P**) ALWAYS occur in real distributed data centers; during a split between nodes, a distributed datastore MUST pick one:\n- **CP (Consistency over Availability):** Rejects writes on isolated minority partitions preserving strict ledger / inventory balance accuracy.\n- **AP (Availability over Strict Consistency):** Keeps serving reads/writes on both sides cleanly and reconciles divergent versions asynchronously via CRDTs or LWW!",
                  ar: "بما أن انقطاع الشبكة (**P**) قَدَرٌ لا مفر منه بين الخوادم، عند وقوع الانقسام عليك الاختيار بين:\n- **CP (الاتساق الصارم):** يرفض الكتابة في الأقلية المعزولة لحماية الأرصدة البنكية والمخزون الحساس.\n- **AP (التوافر المستمر):** يقبل القراءة والكتابة باستمرار ويصالح التعارضات لاحقا عبر CRDTs."
                }
              },
              {
                id: "sec-sys-cap-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive Lab: Single DB vs Read Replicas vs Sharded DB", ar: "المختبر التفاعلي: مقارنة القاعدة المفردة ونسخ القراءة وSharding" },
                content: {
                  en: "Switch DB Topology between **Single Primary**, **Read Replicas**, and **Sharded** while raising traffic RPS to spot write saturation points.",
                  ar: "بدّل بنية قاعدة البيانات في المحاكي مع رفع معدل الطلبات لمشاهدة لحظة تشبع الكتابة والقراءة."
                }
              },
              {
                id: "sec-sys-cap-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Common Distributed DB Fallacies", ar: "أخطاء شائعة حول النسخ ونظرية CAP" },
                pitfalls: [
                  { en: "Read Replicas ONLY scale Reads (single primary handles writes)! And no database achieves simultaneous 100% linearizable Consistency + 100% Write Availability during a true network partition.", ar: "نسخ القراءة ترفع سعة القراءة فقط لا الكتابات! ويستحيل جمع الاتساق الخطي التام مع التوافر الكامل للكتابة معا لحظة انقطاع الشبكة." }
                ]
              }
            ]
          },
          {
            id: "sess-sys-queues-casestudies",
            title: { en: "Message Queues, Rate Limiting & URL/Feed Case Studies", ar: "طوابير الرسائل وتحديد المعدل ودراسات تصميم أنظمة واقعية" },
            description: {
              en: "Design Idempotent at-least-once consumers (`idempotency_key`), Token Bucket rate limiters, Base62 URL Shorteners, and Hybrid Push/Pull Celebrity Social Newsfeeds.",
              ar: "تطبيق المعالجة المحايدة للتكرار `idempotency_key` مع الطوابير، ومحددات المعدل Token Bucket، وتصميم مختصر الروابط وشريط أخبار المشاهير الهجين."
            },
            estimatedMinutes: 26,
            objectives: {
              en: ["Enforce idempotent workers under At-Least-Once delivery and pick Token Bucket over brittle Fixed Windows.", "Architect Base62 URL Shorteners & Hybrid Fanout-on-Write / Pull-on-Read Newsfeeds."],
              ar: ["ضمان عدم تكرار خصم المدفوعات عند إعادة محاولة الطابور عبر `idempotency_key`.", "تصميم أنظمة حقيقية كـ مختصر الروابط وشريط التواصل الاجتماعي الهجين."]
            },
            sections: [
              {
                id: "sec-sys-cases-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Idempotent Message Queues & Token Bucket Rate Limiters", ar: "طوابير الرسائل المحايدة للتكرار ومحدد المعدل Token Bucket" },
                content: {
                  en: "- **At-Least-Once + Idempotency**: Real brokers (Kafka/SQS) can deliver the same payment message twice after worker crash before ACK! Protect consumers with a **unique `idempotency_key` (`event_id`) inside an ACID DB unique constraint** so retries never double-charge!\n- **Rate Limiting**: Fixed per-minute counters suffer **2x edge spikes** (`59s` + `01s`!). Use **Token Bucket** (bounds long-term rate cleanly while allowing smooth short bursts!) or Sliding Window.",
                  ar: "- **طوابير الرسائل والحياد للتكرار**: الطوابير الموزعة تضمن التسليم 'مرة على الأقل' وقد تكرر الرسالة لو تعطل العامل قبل التأكيد! احمِ القاعدة بحفظ **`idempotency_key` فريد** داخل المعاملة فلا يُخصم المبلغ مرتين.\n- **تحديد المعدل (Rate Limiting)**: النافذة الثابتة تسمح بضعف الذروة عند الحدود؛ لذا يفضل **Token Bucket** لضبط المعدل مع سماح محسوب بالدفعات."
                }
              },
              {
                id: "sec-sys-cases-url-feed",
                type: "theory",
                isRequired: true,
                title: { en: "Classic Case Studies: Base62 URL Shortener & Hybrid Social Feed", ar: "دراسات تصميم الأنظمة: مختصر الروابط وشريط الأخبار الهجين" },
                content: {
                  en: "- **URL Shortener (`tiny.app/3a9X`)**: Allocate distributed unique IDs (`Snowflake` / counter ranges) -> **Base62 encode** -> serve HTTP `301/302` redirects heavily out of **Redis + CDN caches**!\n- **Social Feed (Hybrid Fanout!)**: Pre-push normal users' posts asynchronously into followers' Redis feed timelines on write (**fast reads!**), YET merge celebrities (`50M` followers!) dynamically on **read time** so one tweet doesn't stall queuing 50M Redis writes!",
                  ar: "- **تصميم مختصر الروابط**: ترميز **Base62** لمعرفات موزعة فريدة + كاش **Redis/CDN** لتحمل ملايين التحويلات بأقل ضغط على القاعدة.\n- **تصميم شريط الأخبار (النهج الهجين)**: ادفع منشورات العاديين فورا إلى كاش متابعيهم بالخلفية لقراءة خاطفة؛ أما **المشاهير** (50 مليون متابع) فادمج منشوراتهم **لحظة القراءة** لتفادي تضخم الكتابات المهلك!"
                }
              },
              {
                id: "sec-sys-cases-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive Lab: Async Queue Spike Absorption", ar: "المختبر التفاعلي: دور طوابير الرسائل في امتصاص ذروة الكتابات" },
                content: {
                  en: "Toggle **Async Queue** on/off under heavy write traffic inside the simulator to watch DB Write saturation respond immediately.",
                  ar: "فعّل وأوقف **الطابور غير المتزامن** في المحاكي تحت حمل كتابات مرتفع لملاحظة أثره على استقرار القاعدة."
                }
              },
              {
                id: "sec-sys-cases-summary",
                type: "summary",
                isRequired: true,
                title: { en: "System Design Foundations Recap", ar: "خلاصة مبادئ تصميم الأنظمة" },
                content: {
                  en: "Scale step-by-step: Stateless apps -> L7 LB + Read Replicas/Cache -> Bloom + Singleflight protections -> Consistent Sharding/CP-AP judgment -> Idempotent Queues & Hybrid Fanout.",
                  ar: "التوسع الصحيح يتدرج: خوادم عديمة الحالة -> موازن L7 وكاش ونسخ قراءة -> حماية Stampede/Penetration -> Sharding/CAP -> طوابير محايدة للتكرار وحلول هجينة."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-system-design-distributed": defineConcept({
    id: "concept-system-design-distributed",
    title: {
      en: "System Design & Distributed Systems",
      ar: "تصميم الأنظمة والأنظمة الموزعة"
    },
    description: {
      en: "Production distributed architecture: L4/L7 traffic routing, Cache-Aside consistency, Consistent Hashing, Replication lag & Quorum/Raft Split-Brain, CAP/PACELC, Transactional Outbox, Backpressure & SLO Burn-Rate Alerting.",
      ar: "الأنظمة الموزعة الإنتاجية: موازنات L4/L7، التجزئة المتسقة، تأخر النسخ، الإجماع Quorum/Raft ومنع Split-Brain، نظريتا CAP/PACELC، نمط Transactional Outbox، الضغط المرتد، والمراقبة الموزعة."
    },
    units: [
      defineUnit({
        id: "unit-system-design-distributed",
        version: 1,
        isFreeTier: false,
        title: { en: "System Design & Distributed Systems", ar: "تصميم الأنظمة والأنظمة الموزعة" },
        description: {
          en: "Master deep distributed architecture tradeoffs: Load Balancing & Caching layers, CAP/PACELC + Raft quorums, and async Queues, Outbox durability, Backpressure & OpenTelemetry Observability.",
          ar: "أتقن موازنات الأنظمة الموزعة العميقة: طبقات الموازنة والكاش، نظريات CAP وPACELC وإجماع Raft، والطوابير الموزعة ونمط Outbox والضغط المرتد والمراقبة الشاملة."
        },
        difficulty: "advanced",
        estimatedMinutes: 90,
        tags: ["distributed-systems", "raft", "cap", "outbox", "backpressure", "observability"],
        prerequisites: [requireUnit("unit-system-design")],
        objectives: {
          en: [
            "Design resilient stateless edge routing with health probes, consistent vnode rings, and cache defenses.",
            "Analyze CAP + PACELC tradeoffs, Split-Brain fencing tokens / Raft quorums, and Read-Your-Writes guarantees.",
            "Eliminate dual-write bugs via Transactional Outbox, absorb bursts via Queues/DLQs/Backpressure, and wire distributed telemetry."
          ],
          ar: [
            "تصميم التوجيه الموزع وموازنات الحمل المتسقة وحلقات العقد الافتراضية.",
            "تحليل نظريتي CAP و PACELC ومنع انقسام القيادة Split-Brain بنصاب Raft والرموز الحارسة.",
            "حل مشكلة الكتابة المزدوجة بنمط Transactional Outbox وضبط الطوابير والضغط المرتد والمراقبة الإنتاجية."
          ]
        },
        interactiveModuleIds: ["system-design-visualizer"],
        externalReferences: [
          { title: "Martin Fowler: Patterns of Distributed Systems", url: "https://martinfowler.com/articles/patterns-of-distributed-systems/", type: "article", source: "Martin Fowler" },
          { title: "The Secret Lives of Data: Raft Consensus Visualized", url: "https://thesecretlivesofdata.com/raft/", type: "article", source: "The Secret Lives of Data" },
          { title: "roadmap.sh: System Design & Distributed Systems", url: "https://roadmap.sh/system-design", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-sd-scalability-load-balancing",
            title: { en: "Distributed Scaling, L4/L7 Load Balancing & Edge Caching", ar: "التوسع الموزع، موازنات L4/L7، وطبقات التخزين المؤقت" },
            description: {
              en: "Scale stateless workloads globally using DNS/Anycast edges, L4 vs L7 Gateways, Consistent Hashing with Virtual Nodes, and Stampede/Thundering Herd isolation.",
              ar: "توسيع الأحمال عالميا عبر حواف Anycast وموازنات L4 و L7 والحلقات المتسقة ذات العقد الافتراضية وحماية قواعد البيانات من التدافع."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Explain how Virtual Nodes equalize heterogeneous shard distribution on a Consistent Hash Ring.", "Coordinate Edge CDN caching, Cache-Aside TTL jitter, and Singleflight DB shielding."],
              ar: ["تفسير دور العقد الافتراضية في منع البقع الساخنة داخل حلقة التجزئة المتسقة.", "دمج كاش الحافة CDN مع عشوائية TTL وتوحيد الطلبات Singleflight."]
            },
            sections: [
              {
                id: "sec-sd-scale-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Virtual Nodes on Hash Rings & Multi-Layer Caching Pipelines", ar: "العقد الافتراضية في التجزئة المتسقة وبنية الكاش متعددة الطبقات" },
                content: {
                  en: "If you assign 1 physical server to just 1 point on a hash ring, random spacing skews traffic wildly (one server gets 45% of keys, another gets 4%!). Mapping each real machine to **100-200 Virtual Nodes** spread around the ring smooths distribution evenly AND splits failover load uniformly across ALL peers when a node drops!\n\nCombine **Edge & Core Shields** cleanly:\n```\nBrowser -> CDN Edge (Geo Anycast + static immutables)\n   -> L7 API Gateway (TLS term, Auth, Token Bucket Rate Limit)\n   -> Stateless API Cluster (Singleflight lock + Bloom ID filter)\n   -> Distributed Redis Cache (Cache-Aside + TTL Jitter)\n   -> Primary DB + Read Replicas\n```",
                  ar: "إذا وضعت كل خادم كنقطة وحيدة على حلقة التجزئة المتسقة، قد يستحوذ خادم واحد على 45% من المفاتيح مصادفة! بتوزيع كل خادم فعلي كـ **100-200 عقدة افتراضية (Virtual Nodes)** يتساوى الحمل بعدالة فائقة، وإذا تعطل خادم تتقاسم بقية الخوادم حمله بالتساوي!\n\nمسار الطلب المحصّن بالطبقات:\n`المتصفح -> حافة CDN -> بوابة L7 (تحديد المعدل + TLS) -> خوادم التطبيق عديمة الحالة (Singleflight + مرشح بلوم) -> كاش Redis (Cache-Aside + Jitter) -> قاعدة البيانات الرئيسية ونسخ القراءة`."
                }
              },
              {
                id: "sec-sd-scale-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive Distributed Architecture Sandbox", ar: "مختبر تصميم الأنظمة الموزعة التفاعلي" },
                content: {
                  en: "Inspect end-to-end distributed request hops, CDN hit rates, cache misses, and failover paths live in the System Design Visualizer.",
                  ar: "جرّب محاكاة مسار الطلبات عبر CDN وموازنات الحمل والكاش وتجاوز الأعطال مباشرة في المحاكي."
                }
              }
            ]
          },
          {
            id: "sess-sd-cap-consistency-partition",
            title: { en: "CAP/PACELC, Consensus Quorums & Replication Guarantees", ar: "نظريتا CAP وPACELC والإجماع الموزع وتناسق النسخ" },
            description: {
              en: "Analyze CAP during partitions and PACELC during normal operation, stop Split-Brain dual leaders via Raft Majority Quorums & Fencing Tokens, and verify quorum intersection `R + W > N`.",
              ar: "موازنات CAP و PACELC في السلم والانقسام، ومنع انقسام القائد Split-Brain عبر نصاب أغلبية Raft والرموز الحارسة، وشرط تداخل القراءة والكتابة `R + W > N`."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Distinguish CAP partition choices from PACELC normal-operation latency vs consistency tradeoffs.", "Prevent Split-Brain via Raft majority quorums (`> N/2`), monotonic Term epochs, and `R + W > N` quorums."],
              ar: ["الجمع بين نظرية CAP عند الانقسام ونظرية PACELC في الحالة الاعتيادية.", "منع Split-Brain بنصاب الأغلبية `> N/2` وأرقام الحقبة Fencing Tokens ومعادلة النصاب `R + W > N`."]
            },
            sections: [
              {
                id: "sec-sd-cap-theory",
                type: "theory",
                isRequired: true,
                title: { en: "PACELC, Split-Brain Raft Quorums & `R + W > N` Linearizability", ar: "PACELC، منع انقسام القيادة في Raft، ومعادلة النصاب `R + W > N`" },
                content: {
                  en: "**CAP** focuses strictly on Partition (**P**) failure behavior (choose **CP** rejecting minority writes OR **AP** serving potentially stale/divergent updates). **PACELC** adds the *Else* half: even when there is *zero* network partition (**E**), distributed DBs STILL trade **Latency** against strong synchronous **Consistency** (e.g., Cassandra/Dynamo tune Latency `L`, Spanner/Postgres Sync pick Consistency `C`).\n\n- **Split-Brain Nightmare**: Two partitioned islands both elect a 'Leader' corrupting ledger rows! **Raft / Paxos Consensus** kills Split-Brain via **Strict Majority Quorums (`> N / 2`)** (at most ONE half of any partitioned cluster holds a majority!) plus monotonically increasing **Fencing Tokens / Term Numbers** rejected if stale!\n- **Tunable Quorums (`N=5`)**: Requiring **`W + R > N`** (e.g., Write to `W=3`, Read from `R=3`: `3+3 > 5`) mathematically guarantees at least 1 replica overlaps carrying the latest written version!",
                  ar: "نظرية **CAP** تحكم فقط وقت **انقطاع الشبكة (P)** (اختر الاتساق الصارم CP أو التوافر AP). وتكملها **PACELC**: حتى عندما تكون الشبكة سليمة (Else)، تظل الموازنة بين **زمن الاستجابة (L)** و**الاتساق الفوري (C)** قائمة!\n\n- **كابوس انقسام العقل (Split-Brain)**: عزل شبكي يجعل عقدتين تظنان أن كلتيهما القائد! يمنعه إجماع **Raft** بشرطين: (1) **نصاب أغلبية صارم (`> N/2`)** فلا تنال الأغلبية أكثر من مجموعة واحدة؛ و(2) **أرقام حقب/رموز تصاعدية (Fencing Tokens)** ترفض أوامر القائد المخلوع!\n- **نصاب القراءة والكتابة (`R + W > N`)**: عند نسخ البيانات على 5 عقد، إذا كتبت على 3 وقرأت من 3 (`3 + 3 > 5`) تتقاطع المجموعتان حتما في عقدة واحدة على الأقل تحمل أحدث نسخة!"
                }
              },
              {
                id: "sec-sd-cap-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Why Read-Your-Writes Breaks on Async Replicas", ar: "لماذا يرى المستخدم بياناته القديمة بعد التعديل مباشرة؟" },
                pitfalls: [
                  { en: "If a user updates their avatar (written to Primary) and immediately refreshes (routed to a 200ms-lagging Replica), old data appears! Route that user's short post-write reads to Primary or pass replication LSN watermarks.", ar: "عند تحديث الملف الشخصي في الأساسي ثم التحديث الفوري من نسخة قراءة متأخرة بـ 200ms، يظن المستخدم أن التعديل ضاع! وجّه قراءاته الخاصة لثوانٍ إلى الأساسي أو تتبع موضع LSN." }
                ]
              },
              {
                id: "sec-sd-cap-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive Lab: Quorum & Replication Topology", ar: "المختبر التفاعلي: بنية النسخ والتوزيع الموزع" },
                content: {
                  en: "Inspect Read Replica vs Sharded availability SLAs and SPOF alerts dynamically inside the System Design Visualizer.",
                  ar: "اختبر أثر النسخ والتقسيم الموزع على مستوى الخدمة SLA ونقاط الفشل في المحاكي التفاعلي."
                }
              }
            ]
          },
          {
            id: "sess-sd-queues-observability",
            title: { en: "Async Queues, Outbox Durability & Distributed Telemetry", ar: "الطوابير الموزعة، نمط Transactional Outbox والمراقبة الإنتاجية" },
            description: {
              en: "Solve dual-write atomicity failures with Transactional Outbox, absorb traffic spikes via Message Queues + DLQs + Backpressure, and instrument End-to-End traces & SLO Burn Alerts.",
              ar: "حل مشكلة الكتابة المزدوجة بنمط Transactional Outbox، وامتصاص الذروات بطوابير الرسائل وDLQ والضغط المرتد، وتفعيل التتبع الموزع وإنذارات SLO."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Prevent Dual-Write split failures (DB succeeds + Kafka fails) cleanly with Transactional Outbox.", "Design DLQs with bounded exponential backoff + Backpressure + traceparent SLO observability."],
              ar: ["منع تلف الاتساق بين القاعدة ووسيط الرسائل via Transactional Outbox.", "إدارة طوابير الرسائل الفاشلة DLQ، والضغط المرتد Backpressure، ومراقبة التتبع الموزع وإنذارات استنزاف الميزانية."]
            },
            sections: [
              {
                id: "sec-sd-outbox-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Solving Dual-Write Atomicity With Transactional Outbox", ar: "حل معضلة الكتابة المزدوجة بنمط Transactional Outbox" },
                content: {
                  en: "**Dual-Write Bug**: Calling `await db.saveOrder(); await kafka.publish();` fails catastrophically whenever DB commits yet Kafka times out (lost event!) or Kafka sends yet DB rolls back!\n**Solution: Transactional Outbox Pattern**! Insert BOTH the `orders` row AND an `outbox_events` row **inside the SAME single local ACID DB transaction!** Then an async publisher tails/polls `outbox_events` forwarding to Kafka, while **Idempotent Consumers (`idempotency_key`)** discard occasional duplicates cleanly!",
                  ar: "**مأزق الكتابة المزدوجة**: حفظ الطلب في القاعدة ثم إرسال حدث إلى Kafka في خطوتين منفصلتين ينهار لو نجحت الأولى وتعطلت الثانية!\n**الحل المعماري (Transactional Outbox)**: احفظ صف الطلب وصف الحدث في جدول `outbox_events` **داخل نفس معاملة قاعدة البيانات الواحدة (ACID)**! ثم يقرأ ناشر بالخلفية جدول Outbox ويرسله إلى Kafka بأمان تام (ومع `idempotency_key` في المستهلك لا خوف من التكرار)."
                }
              },
              {
                id: "sec-sd-backpressure-telemetry",
                type: "theory",
                isRequired: true,
                title: { en: "Backpressure, Dead Letter Queues & Distributed SLO Telemetry", ar: "الضغط المرتد وطوابير DLQ والمراقبة الموزعة بـ SLO" },
                content: {
                  en: "- **Queues + Backpressure + DLQ**: Absorb 10x sudden spikes cleanly inside Kafka/RabbitMQ, emit HTTP `429 Retry-After` when downstream pools saturate (**Backpressure** preventing OOM!), and after N capped retries with jittered exponential backoff, park poison pills cleanly into a **Dead Letter Queue (DLQ)** for ops inspection!\n- **Distributed Telemetry**: Thread W3C `traceparent` across HTTP & Kafka headers uniting Prometheus metrics, scrubbed structured logs, and Jaeger spans - alerting ops strictly on **SLO error-budget burn rates** rather than noisy CPU spikes!",
                  ar: "- **المرونة تحت الضغط**: استخدم **طوابير الرسائل** لامتصاص ذروات التحميل المفاجئة؛ وإذا تشبعت الخوادم طبّق **الضغط المرتد Backpressure** (`429 Retry-After`)؛ وانقل الرسائل الفاسدة المتكررة إلى **طابور الرسائل الميتة DLQ**!\n- **المراقبة الموزعة**: اربط كل قفزة عبر ترويسة `traceparent` وأطلق الإنذار وفق معدل استنزاف ميزانية أخطاء SLO لا على ضوضاء عابرة."
                }
              },
              {
                id: "sec-sd-outbox-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Interactive Lab: Async Buffering & Peak Utilization", ar: "المختبر التفاعلي: امتصاص الذروة ومراقبة التشبع" },
                content: {
                  en: "Test enabling Async Queue buffering under sudden high RPS bursts in the simulator below.",
                  ar: "جرّب تفعيل الطابور غير المتزامن في المحاكي تحت ضغط طلبات مرتفع وراقب زمن الاستجابة ونسبة التشبع."
                }
              },
              {
                id: "sec-sd-outbox-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Distributed Architecture Golden Checklist", ar: "القائمة الذهبية لتصميم الأنظمة الموزعة" },
                content: {
                  en: "Balance Edge Anycast + Virtual Node hash rings + Stampede defenses; respect CAP/PACELC + Raft quorums; and anchor async messaging in Transactional Outbox, Idempotency Keys, Backpressure, DLQs, and traceparent telemetry.",
                  ar: "اجمع بين حلقات العقد الافتراضية ودفاعات الكاش، ووازن بين CAP وPACELC ونصاب Raft، وثبّت الرسائل غير المتزامنة بـ Outbox ومفاتيح الحياد وBackpressure وDLQ والتتبع الموزع."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-pm-planning": defineConcept({
    id: "concept-pm-planning",
    title: {
      en: "Project Initiation, Scope, Estimation & Scheduling",
      ar: "بدء المشاريع، تحديد النطاق، التقدير والجدولة الزمنية"
    },
    description: {
      en: "Iron Triangle tradeoffs, Business Case -> Project Charter, 100% Rule WBS decompositions, Scope Creep vs Gold Plating, Analogous/Parametric/3-Point PERT & Forward/Backward Critical Path Method (CPM).",
      ar: "مثلث القيود، ميثاق المشروع، هيكل تفكيك العمل WBS وقاعدة 100%، التقدير المعلمي وثلاثي النقاط PERT، ومسار الجدولة الحرج CPM بالفائض الزمني."
    },
    units: [
      defineUnit({
        id: "unit-pm-initiation-scope",
        version: 1,
        isFreeTier: true,
        title: { en: "Project Initiation, Charter & WBS Scope Planning", ar: "بدء المشروع، الميثاق، وتخطيط النطاق بـ WBS" },
        description: {
          en: "Navigate the Triple Constraint Iron Triangle, distinguish Sponsor vs PM accountability, build a Project Charter from the Business Case, decompose deliverables via 100% WBS, and stop Scope Creep & Gold Plating.",
          ar: "وازن بين قيود النطاق والزمن والتكلفة والجودة، وحدد دور الراعي ومدير المشروع، وابنِ ميثاق المشروع وتفكيك النطاق WBS وفق قاعدة 100% مع منع زحف النطاق."
        },
        difficulty: "beginner",
        estimatedMinutes: 65,
        tags: ["pm-initiation", "charter", "wbs", "scope-creep", "iron-triangle"],
        prerequisites: [recommendUnit("unit-se-requirements")],
        objectives: {
          en: [
            "Balance the Iron Triangle (Scope, Time, Cost, Quality) and clarify Sponsor vs PM authority.",
            "Draft Project Charters from approved Business Cases and apply the WBS 100% Rule & Scope Statements.",
            "Distinguish external Scope Creep vs internal Gold Plating and enforce formal Change Control."
          ],
          ar: [
            "تطبيق مثلث القيود الثلاثي وتحديد صلاحيات الممول مقابل مدير المشروع.",
            "تحويل الحالة التجارية لميثاق مشروع وبناء WBS وفق قاعدة 100%.",
            "التمييز بين زحف النطاق وطلاء الذهب وإدارتهما عبر طلبات التغيير الرسمية."
          ]
        },
        interactiveModuleIds: ["pm-scheduler-visualizer"],
        externalReferences: [
          { title: "PMI / PMBOK Project Charter & WBS Concepts", url: "https://www.pmi.org/standards/pmbok", type: "documentation", source: "PMI" },
          { title: "Atlassian: Project Scope & WBS Guide", url: "https://www.atlassian.com/work-management/project-management/work-breakdown-structure", type: "article", source: "Atlassian" }
        ],
        sessions: [
          {
            id: "sess-pm-project-charter",
            title: { en: "Iron Triangle, Governance Roles & Project Charter", ar: "مثلث القيود والحوكمة وميثاق المشروع Project Charter" },
            description: {
              en: "See why quality collapses whenever Scope rises while Time & Budget stay locked, separate Sponsor executive funding from PM daily execution, and trace Business Case -> Charter kickoff.",
              ar: "موازنة مثلث القيود الثلاثي، وتفريق مسؤولية الراعي Sponsor عن مدير المشروع PM، وتحويل دراسة الحالة التجارية لميثاق انطلاق المشروع."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Explain Triple Constraint impacts on Quality and contrast Sponsor vs PM duties.", "Explain why Business Case precedes the formal Project Charter granting PM authority."],
              ar: ["شرح أثر أي تعديل بمثلث القيود على الجودة وأدوار الراعي vs مدير المشروع.", "تسلسل الحالة التجارية ثم اعتماد ميثاق المشروع."]
            },
            sections: [
              {
                id: "sec-pm-charter-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The Iron Triangle (Scope, Time, Cost & Quality)", ar: "مثلث القيود الذهبي (النطاق والزمن والتكلفة والجودة)" },
                content: {
                  en: "Every engineering project lives inside the **Iron Triangle (Scope, Schedule/Time, Cost/Resources)** bounding **Quality**! Trying to shove 40% more features (**Scope up**) into a locked deadline (**Time fixed**) with the same team/budget (**Cost fixed**) inevitably crushes **Quality** (skipped automated tests, unpatched security flaws, rising defect rates).\n\n- **Explicit Tradeoff Rule:** Whenever stakeholders expand Scope after baseline sign-off, teams must either extend Timeline, expand Budget/capacity, or descope lower-priority features cleanly.",
                  ar: "كل مشروع محكوم بمثلث **النطاق (Scope)، الزمن (Time)، والتكلفة (Cost)** حول قلب **الجودة (Quality)**! توسيع الميزات بنسبة 40% مع تثبيت الوقت والميزانية لا بد أن يضرب الجودة بإلغاء الاختبارات ومراكمة الأعطال!\n\n- **قاعدة الموازنة الواعية:** أي توسع في النطاق بعد التثبيت يستوجب صراحةً إما تمديد الجدول أو زيادة الميزانية أو إسقاط ميزة أقل أولوية."
                }
              },
              {
                id: "sec-pm-sponsor-charter",
                type: "theory",
                isRequired: true,
                title: { en: "Sponsor vs PM Governance & Business Case -> Charter", ar: "دور الراعي مقابل مدير المشروع وتحويل الحالة التجارية لميثاق" },
                content: {
                  en: "- **Sponsor vs Project Manager:** The **Sponsor** champions executive alignment, controls corporate funding/budgets, and unblocks cross-department escalations. The **Project Manager (PM)** owns day-to-day execution, WBS planning, risk logs, and delivery cadence.\n- **Business Case -> Project Charter:** First the **Business Case** justifies strategic ROI and cost/payback viability; next the signed **Project Charter** formally authorizes the project into existence, sets milestone success metrics, and grants the PM authority to assign team resources!",
                  ar: "- **الراعي (Sponsor) مقابل مدير المشروع (PM):** يتولى **الراعي** المواءمة الاستراتيجية وتأمين التمويل وحسم التصعيدات التنفيذية الكبرى؛ بينما يقود **مدير المشروع** التخطيط اليومي والجدولة والمخاطر والتسليم.\n- **الحالة التجارية ثم الميثاق (Project Charter):** تبرر **الحالة التجارية** جدوى الاستثمار مالياً واستراتيجياً أولاً؛ ثم يصدر **الميثاق** رسمياً ليمنح المشروع الشرعية ويعطي مدير المشروع صلاحية استخدام الموارد."
                }
              },
              {
                id: "sec-pm-charter-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive PM Workbench: Schedule, Flow & Risk Simulator", ar: "مختبر إدارة المشاريع التفاعلي: الجدولة والتدفق والمخاطر" },
                content: {
                  en: "Launch the **PM Scheduler Visualizer** to model baseline timelines, critical slack bottlenecks, and contingency risk budgets before committing your Project Charter.",
                  ar: "شغّل **محاكي إدارة المشاريع** لنمذجة الجداول الزمنية وحساب احتياطي المخاطر قبل اعتماد ميثاق المشروع."
                }
              }
            ]
          },
          {
            id: "sess-pm-scope-wbs",
            title: { en: "WBS Decomposition (100% Rule) & Scope Creep Control", ar: "هيكل تفكيك العمل WBS وقاعدة 100% والتحكم بالزحف" },
            description: {
              en: "Enforce the WBS 100% Rule down to deliverable Work Packages (without forgetting QA & PM effort!), publish clear Scope Exclusions, kill Scope Creep & Gold Plating via Change Control.",
              ar: "بناء هيكل WBS بقاعدة 100% شاملا للاختبار والإدارة، وتوثيق المستبعدات بوضوح، والتفريق الصارم بين زحف النطاق وطلاء الذهب عبر نظام طلبات التغيير."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Enforce the deliverable-oriented WBS 100% Rule & Explicit Scope Statement Exclusions.", "Differentiate Scope Creep (unapproved external adds) vs Gold Plating (unrequested internal team polish) and route changes formally."],
              ar: ["تطبيق قاعدة 100% لهيكل المخرجات WBS وتوضيح حدود خارج النطاق.", "تمييز زحف النطاق عن طلاء الذهب وتمرير أي طلب عبر إدارة التغيير الرسمية."]
            },
            sections: [
              {
                id: "sec-pm-wbs-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The WBS 100% Rule & Explicit Scope Exclusions", ar: "هيكل تفكيك العمل WBS وقاعدة 100% وتوثيق المستبعدات" },
                content: {
                  en: "A **Work Breakdown Structure (WBS)** decomposes total project **Deliverables** hierarchically (NOT random verb wishlists) down to small **Work Packages** you can estimate and verify cleanly:\n```\nLearnCS Launch (100%)\n ├── 1. Backend API (1.1 Auth, 1.2 Assessment Engine)\n ├── 2. Frontend UI (2.1 Unit Reader, 2.2 RTL Themes)\n ├── 3. QA & Security Audit (Pen-test, Playwright Suite)\n └── 4. Project Management & Release Ops\n```\n**The 100% Rule:** Every child level MUST sum to 100% of its parent's in-scope deliverables & PM/QA effort - missing nothing and adding nothing outside scope! Document explicit **Out-of-Scope Exclusions** upfront too.",
                  ar: "يفكك **هيكل تفكيك العمل (WBS)** مخرجات المشروع هرمياً إلى **حزم عمل (Work Packages)** قابلة للتقدير والمتابعة، ويجب أن يخضع **لقاعدة 100%**: يغطي 100% من مخرجات وأعمال النطاق المعتمد (بما في ذلك الاختبار والأمان وإدارة المشروع دون نقصان أو زيادة!) مع سرد واضح لما هو **خارج النطاق (Exclusions)** لتفادي الخلافات لاحقاً."
                }
              },
              {
                id: "sec-pm-scope-creep",
                type: "theory",
                isRequired: true,
                title: { en: "Scope Creep vs Gold Plating & Formal Change Control", ar: "زحف النطاق مقابل طلاء الذهب ونظام إدارة التغيير" },
                content: {
                  en: "**Two Silent Schedule Killers:**\n- **Scope Creep:** Uncontrolled unplanned requests added externally by clients/execs (*'Hey VP wants an AI chatbot added before Friday without extending dates!'*).\n- **Gold Plating:** Developers adding unrequested 'cool extra animations or custom themes' on their own bypassing specs - burning budget/time and risking untested defects!\n\n**Cure:** Log a formal **Change Request**, evaluate cost/schedule/risk impact transparently, and obtain written approval BEFORE modifying the baseline!",
                  ar: "**آفتان تدمران الجداول:**\n- **زحف النطاق (Scope Creep):** توسع غير مضبوط بطلبات خارجية متلاحقة دون تمديد وقت أو تكلفة.\n- **طلاء الذهب (Gold Plating):** إضافات يبتكرها المطورون من تلقاء أنفسهم دون طلب العميل، فتضيع الساعات وتُدخل عيوباً غير مختبرة!\n\n**العلاج الوحيد:** تسجيل طلب تغيير رسمي (Change Request)، وتقييم أثره على الزمن والكلفة والمخاطر، ثم اعتماده كتابياً قبل تعديل خط الأساس."
                }
              },
              {
                id: "sec-pm-scope-lab",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: Modeling WBS Work Packages in Schedule Paths", ar: "المختبر التفاعلي: نمذجة حزم عمل WBS وتأثير التغيير" },
                content: {
                  en: "Adjust task durations inside **PERT & Critical Path** to observe how adding unscheduled Work Packages delays total project delivery.",
                  ar: "اختبر في **حاسبة الجدول والمسار الحرج** كيف يؤدي حقن حزم عمل غير مخططة لتمديد موعد التسليم النهائي."
                }
              },
              {
                id: "sec-pm-wbs-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Forgetting Cross-Cutting Work Inside WBS", ar: "نسيان مهام QA والتهجير والتوثيق في هيكل WBS" },
                pitfalls: [
                  { en: "Never skip QA, load testing, data migration, security reviews, and PM coordination in your WBS! They consume 30-45% of real project effort.", ar: "إياك أن تبني WBS بالبرمجة فقط متجاهلا اختبارات QA والتهجير والأمان وإدارة الإطلاق؛ فهذه تستهلك 30-45% من الجهد الفعلي!" }
                ]
              }
            ]
          }
        ]
      }),

      defineUnit({
        id: "unit-pm-estimation-scheduling",
        version: 1,
        isFreeTier: false,
        title: { en: "Effort Estimation, PERT & Critical Path Scheduling", ar: "تقدير الجهد، PERT، وجدولة المسار الحرج" },
        description: {
          en: "Master Analogous vs Parametric vs Bottom-Up estimation, compute PERT `(O + 4M + P)/6`, build Gantt charts & Network Diagrams, and run Forward/Backward Pass Critical Path (CPM) + Crashing/Fast Tracking.",
          ar: "قارن بين التقدير القياسي والمعلمي والتصاعدي، واحسب متوسط PERT، وارسم شبكات المهام ومسارها الحرج CPM بالفائض الزمني Float ومقارنة Crashing vs Fast Tracking."
        },
        difficulty: "intermediate",
        estimatedMinutes: 75,
        tags: ["estimation", "pert", "critical-path", "gantt", "crashing"],
        prerequisites: [requireUnit("unit-pm-initiation-scope")],
        objectives: {
          en: [
            "Pick Analogous, Parametric, Bottom-Up, or 3-Point PERT `(O + 4M + P)/6` with contingency vs management reserves.",
            "Execute Forward Pass (`ES, EF`) and Backward Pass (`LS, LF`) to pinpoint zero-float Critical Path tasks.",
            "Compress delayed timelines cleanly knowing Crashing (cost up) vs Fast Tracking (rework risk up)."
          ],
          ar: [
            "اختيار أسلوب التقدير المناسب وحساب PERT ثلاثي النقاط والتمييز بين احتياطي الطوارئ واحتياطي الإدارة.",
            "تنفيذ المسح الأمامي والخلفي لتحديد المهام الحرجة ذات الفائض الصفري.",
            "ضغط الجدول المتأخر عبر Crashing (رفع الكلفة) مقابل Fast Tracking (رفع خطر الإعادة)."
          ]
        },
        interactiveModuleIds: ["pm-scheduler-visualizer"],
        externalReferences: [
          { title: "Atlassian: Critical Path Method Explained", url: "https://www.atlassian.com/work-management/project-management/critical-path-method", type: "article", source: "Atlassian" },
          { title: "GeeksforGeeks: PERT & CPM Project Management", url: "https://www.geeksforgeeks.org/difference-between-pert-and-cpm/", type: "article", source: "GeeksforGeeks" }
        ],
        sessions: [
          {
            id: "sess-pm-estimation-techniques",
            title: { en: "Estimation Techniques, Story Points & 3-Point PERT", ar: "تقنيات تقدير الجهد، نقاط القصة، وPERT ثلاثي النقاط" },
            description: {
              en: "Contrast Analogous, Parametric, Bottom-Up rollups, and PERT `(O + 4M + P)/6`, plus Contingency Reserve (known-unknowns inside baseline) vs Management Reserve.",
              ar: "قارن التقدير بالقياس والمعلمي والتجميع التصاعدي ومنهج PERT ثلاثي النقاط، مع التمييز بين احتياطي الطوارئ (بيد PM) واحتياطي الإدارة."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Compute 3-Point PERT weighted mean `(O + 4M + P) / 6` & standard deviation `(P - O) / 6`.", "Distinguish Contingency Reserve (known risks inside baseline under PM control) vs Management Reserve."],
              ar: ["حساب متوسط PERT ثلاثي النقاط وانحرافه المعياري.", "التفريق بين احتياطي الطوارئ واحتياطي الإدارة."]
            },
            sections: [
              {
                id: "sec-pm-est-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Estimation Tools: Analogous, Parametric vs Bottom-Up", ar: "تقنيات التقدير: القياسي والمعلمي والتجميع التصاعدي" },
                content: {
                  en: "1. **Analogous (Top-Down):** Fast rough analogy from a similar past application (*low accuracy, great early executive ballpark before specs crystallize!*).\n2. **Parametric:** Scales verified statistical ratios (*e.g., 12 CRUD endpoints x 15 hrs/endpoint = 180 hrs*).\n3. **Bottom-Up WBS Rollup:** Sums granular Work-Package estimates (**highest accuracy**, slowest to produce, requires a complete WBS).",
                  ar: "1. **التقدير القياسي (Analogous):** تشبيه سريع بمشروع سابق متشابه (سريع جداً في المراحل المبكرة لكنه تقريبي).\n2. **التقدير المعلمي (Parametric):** حساب رقمي من معدلات تاريخية مثبتة (مثلاً 15 ساعة لكل شاشة × 12 شاشة).\n3. **التقدير التصاعدي (Bottom-Up):** جمع تقديرات حزم العمل الدقيقة في WBS (**أعلى دقة ممكنة** لكنه يتطلب هيكلاً مكتملاً ووقتاً أطول)."
                }
              },
              {
                id: "sec-pm-pert-formula",
                type: "theory",
                isRequired: true,
                title: { en: "3-Point Beta PERT `(O + 4M + P) / 6` & Confidence Spread", ar: "تقدير PERT ثلاثي النقاط والانحراف المعياري للثقة" },
                content: {
                  en: "Single-point guesses hide risk! **3-Point PERT** blends three honest scenarios (**Optimistic `O`**, **Most Likely `M`**, **Pessimistic `P`**):\n- **`Expected Time E = (O + 4M + P) / 6`** (example: `O=4, M=7, P=16` -> `(4 + 28 + 16)/6 = 8 days`!)\n- **`Std Dev SD = (P - O) / 6`** -> `(16 - 4)/6 = 2 days`, yielding ~`68%` confidence inside `[E - SD, E + SD]` (`6..10 days`).",
                  ar: "التخمين برقم واحد يخفي المخاطر! يجمع **تقدير PERT** ثلاثة سيناريوهات (**المتفائل `O`، المرجح `M`، المتشائم `P`**):\n- **`المدة المتوقعة E = (O + 4M + P) / 6`** (مثال: `O=4, M=7, P=16` -> `(4 + 28 + 16)/6 = 8 أيام`).\n- **`الانحراف المعياري SD = (P - O) / 6`** يمنحك نطاق ثقة واقعياً للتسليم بدلاً من التفاؤل الأعمى."
                },
                questions: [
                  {
                    id: "q-pm-pert-calc",
                    question: { en: "A database migration has Optimistic=2d, Most Likely=5d, Pessimistic=14d. What is its PERT expected duration?", ar: "تهجير قاعدة بيانات تقديره المتفائل 2 يوم، المرجح 5 أيام، والمتشائم 14 يوما. ما المدة المتوقعة وفق PERT؟" },
                    options: [
                      { id: "a", text: { en: "6 days (`(2 + 4*5 + 14) / 6 = 36 / 6`)", ar: "6 أيام (`(2 + 20 + 14) / 6`)" } },
                      { id: "b", text: { en: "7 days (unweighted average `(2 + 5 + 14) / 3`)", ar: "7 أيام (متوسط بسيط دون وزن `4M`)" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "Beta PERT weights the Most Likely value 4x (`(2 + 20 + 14)/6 = 6`), pulling skew realistically.", ar: "يعطي PERT وزنا مضاعفا للقيمة المرجحة 4 مرات ثم يقسم على 6." }
                  }
                ]
              },
              {
                id: "sec-pm-reserves-budget",
                type: "theory",
                isRequired: true,
                title: { en: "Contingency Reserve vs Management Reserve", ar: "احتياطي الطوارئ (بيد المدير) مقابل احتياطي الإدارة" },
                content: {
                  en: "Not all budget buffers obey the same governance rule:\n- **Contingency Reserve:** Covers identified **'known-unknowns'** documented in the Risk Register, sits **INSIDE** the Cost Baseline, and lies under **Project Manager authority**.\n- **Management Reserve:** Covers unforeseeable **'unknown-unknowns'** (sudden regulatory bans or vendor bankruptcy), sits **OUTSIDE** the Cost Baseline, and requires **Executive Sponsor sign-off**.",
                  ar: "لا تتساوى جميع الهوامش المالية في الصلاحية:\n- **احتياطي الطوارئ (Contingency):** يغطي مخاطر محددة معروفة مسبقاً في السجل ويقع **داخل خط الأساس تحت صلاحية مدير المشروع**.\n- **احتياطي الإدارة (Management Reserve):** للطوارئ غير المتوقعة إطلاقاً ويقع **خارج خط الأساس ويتطلب موافقة الراعي التنفيذي**."
                }
              },
              {
                id: "sec-pm-est-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: 3-Point PERT Estimator", ar: "المختبر التفاعلي: حاسبة التقدير ثلاثي النقاط PERT" },
                content: {
                  en: "Adjust Optimistic (O), Most Likely (M), and Pessimistic (P) estimates inside the PM Workbench to inspect Beta expected duration and spread.",
                  ar: "عدّل القيم المتفائلة والمرجحة والمتشائمة في حاسبة PERT لمشاهدة المدة المتوقعة ونطاق الثقة."
                }
              },
              {
                id: "sec-pm-est-example",
                type: "example",
                isRequired: true,
                title: { en: "Cone of Uncertainty & Student Syndrome", ar: "مخروط عدم اليقين ومتلازمة الطالب" },
                examples: [
                  {
                    title: { en: "Why Early +/-50% Estimates Tighten Over Sprints", ar: "كيف تضيق التقديرات تدريجيا" },
                    description: {
                      en: "At Project Charter kickoff before specs exist, scope ambiguity yields a wide +/-50% estimate variance (Cone of Uncertainty). Guard against 'Student Syndrome' (delaying work because estimates have padding) and Parkinson's Law ('work expands to fill available schedule')!",
                      ar: "في بداية المشروع قد يصل التفاوت إلى +/-50% حتى تتضح المواصفات! واحذر 'متلازمة الطالب' (تأجيل البدء حتى اللحظة الأخيرة بسبب هامش الأمان) وقانون باركنسون!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-pm-scheduling-critical-path",
            title: { en: "Critical Path Method (CPM), Float, Gantt & Crashing", ar: "المسار الحرج CPM، الفائض الزمني، جانت وضغط الجدول" },
            description: {
              en: "Compute Forward Pass (ES/EF) + Backward Pass (LS/LF) + Total Float = LS - ES, identify Gantt blind spots, and compare Crashing vs Fast Tracking tradeoffs.",
              ar: "تنفيذ المسح الأمامي والخلفي لحساب الفائض الزمني وتحديد المسار الحرج، ومعرفة حدود مخطط جانت، والمقارنة بين Crashing وFast Tracking."
            },
            estimatedMinutes: 40,
            objectives: {
              en: ["Compute Total Float (`LS - ES` or `LF - EF`) cleanly across dependency DAGs.", "Distinguish Critical Path tasks (`Float = 0`) and weigh Crashing (cost/team up) vs Fast Tracking (rework risk up)."],
              ar: ["حساب الفائض الزمني الكلي بدقة وتحديد مهام المسار الحرج.", "التمييز بين Crashing (زيادة موارد/كلفة) وFast Tracking (توازي مراحل وخطر إعادة عمل)."]
            },
            sections: [
              {
                id: "sec-pm-cpm-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Forward/Backward CPM Pass, Gantt Charts & Schedule Compression", ar: "حسابات المسار الحرج CPM، مخططات جانت، وضغط الجدول الزمني" },
                content: {
                  en: "**Gantt Charts** visualize calendar start/end dates & milestones cleanly for executives, **YET simple horizontal bars obscure complex multi-dependency chains and exact Float slack!** That's why schedules need the **Critical Path Method (CPM)**:\n1. **Forward Pass** (start `0`): `EF = ES + Duration`; when converging multiple predecessors, take **`MAX(predecessor EFs)`**!\n2. **Backward Pass** (from final `EF`): `LS = LF - Duration`; when branching to multiple successors, take **`MIN(successor LSs)`**!\n3. **Total Float (Slack) = `LS - ES`**: Any task with **`Float == 0`** sits on the **Critical Path** (the longest duration sequence through the DAG!) - *any 1-day delay on a critical task delays the entire launch by 1 day!*\n\n**Compressing Late Schedules (ONLY target Critical Path tasks!)**:\n- **Crashing**: Throws extra developers/overtime at a task (**raises Dollar Cost**, watch Brooks' Law!).\n- **Fast Tracking**: Runs normally sequential stages in parallel (**raises Rework Risk**, e.g., coding UI before API contract stabilizes!).",
                  ar: "يعرض **مخطط جانت (Gantt)** التواريخ والمعالم بوضوح رائع للإدارة، **لكنه يخفي تشابك الاعتماديات المعقد والفائض الزمني**! هنا يأتي **أسلوب المسار الحرج (CPM)**:\n1. **المسح الأمامي**: `النهاية المبكرة EF = ES + المدة`؛ وعند التقاء مسارين نأخذ **الأكبر MAX** (لن تبدأ المهمة قبل انتهاء أبطأ متطلباتها).\n2. **المسح الخلفي**: `البداية المتأخرة LS = LF - المدة`؛ وعند التفرع نأخذ **الأصغر MIN**.\n3. **الفائض الكلي (`Float = LS - ES`)**: المهام التي يساوي فائضها **صفرا** تشكل **المسار الحرج** (أطول مسار في الشبكة)؛ **أي تأخير ليوم واحد فيها يؤخر انتهاء المشروع كله**!\n\n**تقليص الجدول المتأخر (طبقها على المسار الحرج فقط!)**:\n- **Crashing**: إضافة موارد/ساعات إضافية -> **يرفع التكلفة المالية**.\n- **Fast Tracking**: تشغيل مراحل متتالية بالتوازي (برمجة الواجهة قبل تثبيت الـ API) -> **يرفع خطر إعادة العمل!**"
                }
              },
              {
                id: "sec-pm-cpm-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: Live CPM Critical Path & Total Float", ar: "المختبر التفاعلي: حساب المسار الحرج CPM والفائض الزمني" },
                content: {
                  en: "Vary task durations for parallel branches (`B` vs `C`) inside **PERT & Critical Path** to watch zero-slack Critical tasks flip dynamically!",
                  ar: "عدّل مدد المهام المتوازية لتلاحظ تغير المهام الحرجة ذات الفائض الصفري ومجموع مدة المشروع مباشرة."
                }
              },
              {
                id: "sec-pm-cpm-table",
                type: "example",
                isRequired: true,
                title: { en: "Worked CPM Network Walkthrough", ar: "مثال عملي محسوب لحساب المسار الحرج والفائض" },
                examples: [
                  {
                    title: { en: "Critical Track vs Parallel Branch With Slack", ar: "المسار الحرج مقابل فرع متوازٍ بفائض" },
                    description: {
                      en: "Setup(2d) -> DB(6d) -> Deploy(2d) totals 10d (`Critical Path`, Float=0). Meanwhile Parallel Docs(3d) branching after Setup leaves `6 - 3 = 3 days` of Total Float (Docs can slip 2 days safely without shifting Launch day 10!).",
                      ar: "المسار `إعداد(2) -> قاعدة(6) -> نشر(2)` مجموعه 10 أيام (حرج وفائضه صفر!). بينما مهمة `توثيق(3)` الموازية لـ `قاعدة(6)` تملك فائض `6 - 3 = 3 أيام` يمكن أن تتأخر فيه بأمان دون تأخير التسليم!"
                    }
                  }
                ]
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-pm-delivery": defineConcept({
    id: "concept-pm-delivery",
    title: {
      en: "Lean Flow, Kanban Metrics, Risk & Stakeholder Governance",
      ar: "تدفق العمل الرشيق، مقاييس Kanban، وإدارة المخاطر وأصحاب المصلحة"
    },
    description: {
      en: "Little's Law (`WIP = Throughput * CycleTime`), Pull policies & Bottleneck CFDs, Burnup vs Burndown scope clarity, Qualitative/Quantitative EMV Risks & Power/Interest Matrices.",
      ar: "قانون ليتل في كانبان، سياسات السحب الصريحة، قراءة الاختناقات في CFD ومخطط Burnup، تحليل المخاطر الكمي EMV، ومصفوفة القوة والاهتمام لأصحاب المصلحة."
    },
    units: [
      defineUnit({
        id: "unit-pm-kanban-metrics",
        version: 1,
        isFreeTier: false,
        title: { en: "Kanban Flow, Little's Law & Delivery Metrics", ar: "تدفق Kanban، قانون ليتل ومقاييس التسليم" },
        description: {
          en: "Apply Little's Law mathematically, enforce explicit Pull exit policies & Ready-for-QA WIP buffers, spot widening bottleneck bands on CFDs, and reveal scope bloat with Burnup charts.",
          ar: "طبّق قانون ليتل رياضيا في تقليل زمن التسليم، واضبط سياسات السحب الصريحة، واقرأ اختناقات مخطط التدفق التراكمي CFD، وكشف زيادة النطاق بـ Burnup."
        },
        difficulty: "intermediate",
        estimatedMinutes: 60,
        tags: ["kanban", "littles-law", "cfd", "burnup", "metrics"],
        prerequisites: [recommendUnit("unit-se-agile-scrum")],
        objectives: {
          en: [
            "Derive why lowering WIP lowers average Cycle Time cleanly under Little's Law (`L = lambda * W`).",
            "Read widening bands on Cumulative Flow Diagrams (CFDs) and contrast Burnup vs Burndown charts."
          ],
          ar: [
            "إثبات كيف يقلص خفض العمل الجاري WIP زمن الدورة تلقائيا وفق قانون ليتل.",
            "تشخيص الاختناقات في مخطط التدفق التراكمي CFD وتفوق مخطط Burnup في كشف تغير النطاق."
          ]
        },
        interactiveModuleIds: ["pm-scheduler-visualizer"],
        externalReferences: [
          { title: "Atlassian: Five Agile Flow & Burnup Charts", url: "https://www.atlassian.com/agile/project-management/metrics", type: "article", source: "Atlassian" },
          { title: "Kanbanize: Cumulative Flow Diagrams & Little's Law", url: "https://businessmap.io/kanban-resources/getting-started/what-is-kanban", type: "article", source: "Businessmap" }
        ],
        sessions: [
          {
            id: "sess-pm-kanban-flow",
            title: { en: "Kanban Pull Flow, Explicit Policies & Little's Law", ar: "تدفق السحب Kanban والسياسات الصريحة وقانون ليتل" },
            description: {
              en: "Calculate delivery speed using Little's Law (`Avg Cycle Time = WIP / Throughput`), enforce explicit Pull/Exit criteria per column, and handle full Ready-for-QA queues constructively.",
              ar: "تطبيق قانون ليتل لحساب زمن الدورة الفعلي، وضبط سياسات السحب الموضوعية، والتعامل السليم عند امتلاء عمود المراجعة والاختبار."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Compute average Cycle Time = WIP / Throughput via Little's Law (`24 WIP / 8 weekly = 3 wks`).", "Enforce Pull Policies + Dev swarming when QA columns hit their WIP ceiling."],
              ar: ["حساب متوسط زمن الدورة باستخدام معادلة قانون ليتل.", "تطبيق قواعد السحب وتعاون المطورين عند امتلاء حد QA بدلا من تخطيه."]
            },
            sections: [
              {
                id: "sec-pm-flow-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Little's Law Math (`Avg Cycle Time = WIP / Throughput`)", ar: "الأساس الرياضي لقانون ليتل في سرعة التسليم" },
                content: {
                  en: "**Little's Law** proves that for any stable delivery pipeline:\n`Avg WIP (L) = Throughput (lambda) x Avg Cycle Time (W)` -> so **`Cycle Time = WIP / Throughput`**!\n\n- **Concrete Proof:** Suppose your team completes `8 tickets/week` while carrying **`24` simultaneous half-finished tickets (`WIP = 24`)**. Every new feature waits **`24 / 8 = 3 weeks`** to ship! Cut concurrent WIP from `24` down to **`8`** while keeping `8/week` throughput -> average delivery plunges from **3 weeks to 1 week (`3x faster`)** with zero extra hiring!",
                  ar: "يثبت **قانون ليتل (Little's Law)** في التدفق المستقر أن:\n`متوسط زمن الدورة = حجم العمل الجاري WIP / معدل الإنجاز`\n\n- **البرهان بالأرقام:** إذا أنهى فريقك `8` تذاكر أسبوعياً بينما يفتح **`24` تذكرة بالتوازي**، فتنتظر كل ميزة `24 / 8 = 3 أسابيع` لتصل للعميل! إذا قلّصت التوازي إلى **`8` فقط** بنفس المطورين، ينخفض وقت التسليم إلى **أسبوع واحد فقط (أسرع 3 مرات!)**."
                }
              },
              {
                id: "sec-pm-pull-policies",
                type: "theory",
                isRequired: true,
                title: { en: "Explicit Pull Policies & Swarming QA WIP Ceilings", ar: "سياسات السحب الصريحة وتكاتف الفريق عند امتلاء حد QA" },
                content: {
                  en: "- **Explicit Column Exit Policies:** Define crisp Definition-of-Ready rules per column (e.g., *'May enter QA only when unit suite is green + API docs updated'*), eliminating half-baked handoff bounce-backs.\n- **Swarming When QA Hits `3/3 Full`:** Finished dev tickets sit cleanly inside a `'Ready for QA'` queue - rather than ignoring WIP limits to dump ticket #4, idle engineers **swarm to help test or fix blockers** so finished items cross Done fast!",
                  ar: "- **سياسات السحب الصريحة:** حدد شروطاً موضوعية للانتقال بين الأعمدة (مثلاً: اجتياز اختبارات الوحدة وتوثيق الـ API) لمنع تمرير مهام غير مكتملة.\n- **التكاتف (Swarming) عند امتلاء عمود الاختبار (`3/3`):** لا تتجاوز سقف WIP بدفع مهمة رابعة؛ بل يتعاون المطور المتاح مع فريق الاختبار لإنهاء المتكدس وإخراجه للإنتاج سريعاً!"
                }
              },
              {
                id: "sec-pm-flow-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: Little's Law & QA WIP Cap", ar: "المختبر التفاعلي: قانون ليتل وحدود WIP في Kanban" },
                content: {
                  en: "Open **Kanban & Little's Law** to cut concurrent WIP and observe average delivery Cycle Time collapse immediately.",
                  ar: "افتح تبويب **قانون ليتل وWIP** لمحاكاة خفض التوازي ومشاهدة تسارع التسليم الفوري."
                }
              },
              {
                id: "sec-pm-flow-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Raising WIP Limits to Hide Bottlenecks", ar: "فخ رفع سقف WIP لإخفاء الاختناقات" },
                pitfalls: [
                  { en: "Automatically raising the In-QA WIP limit whenever tickets pile up simply turns congestion into massive hidden rework queues and destroys Cycle Time predictability!", ar: "رفع سقف WIP في أي لحظة يمتلئ فيها العمود يلغي الغرض من النظام كليا ويحوله لتراكم خفي للعيوب وتضخم أزمنة الانتظار." }
                ]
              }
            ]
          },
          {
            id: "sess-pm-metrics-reporting",
            title: { en: "CFD Bottlenecks, Burnup Charts & Agile Health Metrics", ar: "مخططات CFD وBurnup ومقاييس التسليم الصحية" },
            description: {
              en: "Diagnose widening bottleneck bands on Cumulative Flow Diagrams (CFDs), use Burnup charts exposing hidden scope additions, and pair Monte Carlo probabilistic forecasting safely.",
              ar: "قراءة اتساع الأشرطة في مخطط CFD لاكتشاف الاختناقات، وكشف تغيرات النطاق بمخطط Burnup مقابل Burndown، والتنبؤ الاحتمالي بمونت كارلو."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Identify Review/QA bottlenecks from vertically widening bands inside Cumulative Flow Diagrams.", "Pick Burnup charts over Burndown charts whenever backlog scope fluctuates actively."],
              ar: ["رصد اختناق مرحلة المراجعة بمجرد رؤية اتساع شريطها عموديا في مخطط CFD.", "تفسير تفوق مخطط Burnup في إظهار إضافات النطاق بوضوح."]
            },
            sections: [
              {
                id: "sec-pm-charts-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Cumulative Flow Diagrams (CFD): Reading Bottlenecks Early", ar: "مخططات التدفق التراكمي CFD واكتشاف الاختناقات مبكراً" },
                content: {
                  en: "A **Cumulative Flow Diagram (CFD)** plots stacked daily ticket counts across board states (*Done*, *QA*, *Code Review*, *In Progress*):\n- **Vertical Distance** across one band = live **WIP** queued in that workflow column.\n- **Horizontal Distance** from arrival curve to Done curve = empirical **Cycle Time**.\n- **Bottleneck Signal:** Whenever the **Code Review band keeps widening vertically** week after week while the top Done line climbs flat, reviews are starving downstream QA and escalating lead times!",
                  ar: "يرسم **مخطط التدفق التراكمي (CFD)** تكدس البطاقات يومياً في كل مرحلة (*Done, QA, Review, In Progress*):\n- **المسافة العمودية** لأي شريط = حجم **WIP** المتراكم داخله حالياً.\n- **المسافة الأفقية** حتى خط الإنجاز = **زمن الدورة الفعلي**.\n- **إشارة الاختناق:** إذا اتسع **شريط المراجعة عمودياً باطراد** أسبوعاً بعد أسبوع دون صعود خط Done بنفس الوتيرة، فمرحلة المراجعة تختنق وتحتاج تدخلاً فورياً!"
                }
              },
              {
                id: "sec-pm-burnup-montecarlo",
                type: "theory",
                isRequired: true,
                title: { en: "Burnup vs Burndown Scope Clarity & Monte Carlo Forecasts", ar: "تفوق مخطط Burnup في كشف النطاق وتنبؤ مونت كارلو الاحتمالي" },
                content: {
                  en: "- **Burnup vs Burndown:** A single **Burndown** curve mixes work completed with mid-sprint scope additions (making a busy team appear stuck flat!). A **Burnup Chart** plots **Completed Work** and **Total Scope** as two distinct curves so unapproved mid-project scope creep stands out immediately.\n- **Monte Carlo Forecasting:** Rather than betting credibility on one fragile launch date, simulate historical weekly throughput distributions 10,000 times (`85%` delivery confidence by May 14).",
                  ar: "- **Burnup مقابل Burndown:** يخلط خط Burndown الواحد بين الجهد المنجز وإضافات النطاق فيبدو الفريق وكأنه لم ينجز! أما **Burnup** فيفصل **خط العمل المنجز** عن **خط إجمالي النطاق** لفضح أي توسع طارئ بصرياً فوراً.\n- **التنبؤ الاحتمالي (Monte Carlo):** محاكاة التوزيع التاريخي للإنتاجية تعطي مواعيد تسليم بمستوى ثقة 85% بدل تخمين متفائل هش."
                }
              },
              {
                id: "sec-pm-metrics-lab",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: WIP Scaling & Delivery Throughput Curve", ar: "المختبر التفاعلي: تأثير ضبط WIP على زمن التسليم" },
                content: {
                  en: "Adjust **Active WIP** and **Weekly Throughput** inside **Kanban & Little's Law** to simulate flow stability and bottleneck buildup.",
                  ar: "حرّك شريط **WIP ومعدل الإنجاز** في محاكي Kanban لملاحظة انخفاض زمن التسليم واختفاء التكدس."
                }
              },
              {
                id: "sec-pm-charts-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Data-Driven Flow Summary", ar: "خلاصة قيادة التدفق بالبيانات" },
                content: {
                  en: "Limit WIP using Little's Law to accelerate Cycle Time, catch widening CFD bands early before work stalls, and communicate transparently with Burnup charts + probabilistic confidence dates.",
                  ar: "قلّص التوازي وفق قانون ليتل لتسريع التسليم، واكتشف الاختناقات مبكرا من اتساع أشرطة CFD، واعرض التقدم بشفافية بمخططات Burnup."
                }
              }
            ]
          }
        ]
      }),

      defineUnit({
        id: "unit-pm-risk-stakeholders",
        version: 1,
        isFreeTier: false,
        title: { en: "Risk Governance & Stakeholder Communication", ar: "حوكمة المخاطر وإدارة أصحاب المصلحة" },
        description: {
          en: "Manage Risk Registers continuously (Qualitative vs Quantitative EMV `P * Impact`), pick Avoid/Mitigate/Transfer/Accept strategies, and map Stakeholders on Power/Interest Matrices + Escalation RACI.",
          ar: "إدارة سجل المخاطر باستمرار (التحليل النوعي vs الكمي EMV)، واستراتيجيات الاستجابة الأربعة، ومصفوفة القوة والاهتمام لأصحاب المصلحة والتواصل الاحترافي."
        },
        difficulty: "intermediate",
        estimatedMinutes: 60,
        tags: ["risk-management", "emv", "stakeholders", "raci", "governance"],
        prerequisites: [requireUnit("unit-pm-estimation-scheduling")],
        objectives: {
          en: [
            "Compute Expected Monetary Value (`EMV = Probability x Impact`) and differentiate Issue vs Risk.",
            "Match Avoid, Transfer (third-party processor / insurance), Mitigate, and Accept strategies cleanly.",
            "Tailor stakeholder communication cadences using Power/Interest Grids (Manage Closely vs Keep Satisfied)."
          ],
          ar: [
            "حساب القيمة النقدية المتوقعة EMV والتفرقة بين الخطر المستقبلي والمشكلة الحادثة فعلا.",
            "اختيار استراتيجية الاستجابة (التجنب، النقل، التخفيف، القبول) بدقة.",
            "توظيف مصفوفة القوة والاهتمام (Power/Interest Grid) لضبط التواصل مع أصحاب المصلحة."
          ]
        },
        interactiveModuleIds: ["pm-scheduler-visualizer"],
        externalReferences: [
          { title: "Atlassian: Risk Registers & Response Plans", url: "https://www.atlassian.com/work-management/project-management/risk-management", type: "article", source: "Atlassian" },
          { title: "PMI: Stakeholder Engagement & Matrix", url: "https://www.pmi.org/standards/pmbok", type: "documentation", source: "PMI" }
        ],
        sessions: [
          {
            id: "sess-pm-risk-management",
            title: { en: "Risk Identification, EMV Scoring & Mitigation Plans", ar: "اكتشاف المخاطر وتحليل EMV وخطط التخفيف" },
            description: {
              en: "Distinguish uncertain future Risks from already-happened Issues, run Qualitative vs Quantitative EMV scoring, and apply Avoid / Transfer / Mitigate / Accept cleanly.",
              ar: "افصل بين الخطر المحتمل والمشكلة الواقعة فعليا، وطبق التحليل النوعي والكمي `EMV = الاحتمال × الأثر`، واختر التجنب أو النقل أو التخفيف أو القبول."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Distinguish Risk vs Issue and Qualitative probability/impact ranking vs Quantitative EMV.", "Select Avoid/Transfer (e.g., Stripe checkout removing raw PCI PAN liability), Mitigate, or Accept."],
              ar: ["التمييز بين الخطر (مستقبلي) والمشكلة (حالية) والتحليل النوعي vs الكمي.", "اختيار استراتيجية الاستجابة الملائمة عمليا."]
            },
            sections: [
              {
                id: "sec-pm-risk-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Risk vs Issue + Qualitative Scoring vs Quantitative EMV", ar: "الخطر مقابل المشكلة والتحليل النوعي مقابل الكمي EMV" },
                content: {
                  en: "A **Risk** is an *uncertain future event* that may hurt or help objectives; an **Issue** is a *problem ALREADY occurring today* (e.g., staging TLS cert expired right now)! Review Risk Registers continuously every sprint.\n\n- **Qualitative Risk Analysis:** Fast relative **Likelihood x Impact** tiers (`High/Med/Low`) sorting top threats inside your Risk Register.\n- **Quantitative EMV Math:** Computes expected exposure **`EMV = Probability x Impact`** (e.g., `25%` chance of a `$40,000` delay = `$10,000` Contingency Reserve allocation!).",
                  ar: "**الخطر (Risk)** حدث *مستقبلي محتمل*؛ أما **المشكلة (Issue)** فهي واقعة *تحدث الآن* وتحتاج معالجة فورية! ويُحدَّث سجل المخاطر في كل دورة.\n\n- **التحليل النوعي:** ترتيب سريع للاحتمال والأثر (`عالٍ/متوسط/منخفض`).\n- **التحليل الكمي (`EMV`):** يحسب **`القيمة النقدية المتوقعة = الاحتمال × الأثر المالي`** لتقدير الميزانية الاحتياطية المطلوبة بدقة."
                },
                questions: [
                  {
                    id: "q-pm-risk-emv",
                    question: { en: "A third-party API vendor outage carries a 20% probability this quarter and would cost $50,000 in SLA penalties. What is the Quantitative EMV?", ar: "تعطل مزود خارجي احتماله 20% هذا الربع وكلفته عند الوقوع 50,000 دولار. ما القيمة الكميّة المتوقعة EMV؟" },
                    options: [
                      { id: "a", text: { en: "$10,000 (`0.20 * $50,000`)", ar: "10,000 دولار (`0.20 * 50,000`)" } },
                      { id: "b", text: { en: "$250,000 (`$50,000 / 0.20`)", ar: "250,000 دولار" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "EMV multiplies event Probability (`0.20`) times Monetary Impact (`$50,000`), guiding Contingency Reserve allocation.", ar: "نضرب احتمال الوقوع (`0.20`) في قيمة الأثر المالي لتقدير التعرض المالي المتوقع." }
                  }
                ]
              },
              {
                id: "sec-pm-risk-responses",
                type: "theory",
                isRequired: true,
                title: { en: "The 4 Threat Response Strategies (Avoid, Transfer, Mitigate, Accept)", ar: "استراتيجيات مواجهة المخاطر الأربع (التجنب، النقل، التخفيف، القبول)" },
                content: {
                  en: "1. **Avoid:** Eliminate the threat source altogether (e.g., *delegate checkout to hosted Stripe Elements rather than storing raw card PANs locally*).\n2. **Transfer:** Shift financial/compliance impact externally (cyber insurance or bonded third-party processor).\n3. **Mitigate:** Lower likelihood or blast radius via architectural spikes, multi-AZ failovers, backups, and canary rollouts.\n4. **Accept:** Consciously carry minor exposure (*Active*: reserve Contingency + fallback runbook; *Passive*: monitor only).",
                  ar: "1. **التجنب (Avoid):** إزالة سبب الخطر كلياً (مثل عدم حفظ أرقام البطاقات محلياً واعتماد بوابة Stripe).\n2. **النقل (Transfer):** تحويل الأثر المالي أو القانوني لطرف خارجي كالتأمين أو المزود المرخص.\n3. **التخفيف (Mitigate):** تقليص الاحتمال أو الضرر بالنسخ الاحتياطية والإطلاق التدريجي واختبارات التحمل.\n4. **القبول (Accept):** القبول الواعي لمخاطر طفيفة مع تخصيص خطة طوارئ احتياطية."
                }
              },
              {
                id: "sec-pm-risk-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: Quantitative Risk EMV & Response Picker", ar: "المختبر التفاعلي: حاسبة المخاطر EMV واستراتيجيات الاستجابة" },
                content: {
                  en: "Switch to **Risk EMV & Strategy** inside the workbench to calculate exposure budgets (`Probability x Impact`) and compare responses.",
                  ar: "افتح تبويب **حاسبة EMV والمخاطر** لحساب احتياطي الطوارئ ومقارنة خطط الاستجابة."
                }
              },
              {
                id: "sec-pm-risk-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Why Late Stakeholders Break Projects", ar: "كارثة اكتشاف أصحاب المصلحة المتأخرين" },
                pitfalls: [
                  { en: "Skipping early Stakeholder Identification frequently introduces surprise legal compliance or InfoSec requirements right before launch when fixing architecture costs 50x more!", ar: "إهمال حصر أصحاب المصلحة مبكرا يجلب مفاجآت قانونية أو أمنية قبيل الإطلاق مباشرة في الوقت الأعلى تكلفة للتغيير!" }
                ]
              }
            ]
          },
          {
            id: "sess-pm-stakeholder-communication",
            title: { en: "Stakeholder Power/Interest Grid & RACI Communications", ar: "مصفوفة القوة والاهتمام، مصفوفة RACI والتواصل القيادي" },
            description: {
              en: "Map every stakeholder cleanly on the 2x2 Power/Interest Matrix, pair clear RACI accountabilities, and structure concise executive escalation updates without status clutter.",
              ar: "تحديد أسلوب التواصل الأنسب عبر مصفوفة القوة والاهتمام الرباعية (Manage Closely vs Keep Satisfied)، وضبط المسؤوليات بمصفوفة RACI ورسائل التصعيد."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Place High-Power/High-Interest -> Manage Closely; High-Power/Low-Interest -> Keep Satisfied; Low/High -> Keep Informed; Low/Low -> Monitor.", "Clarify RACI roles ensuring exactly ONE single Accountable (`A`) per deliverable."],
              ar: ["تطبيق المربعات الأربعة لمصفوفة القوة والاهتمام على أصحاب المصلحة الفعليين.", "استخدام مصفوفة RACI وضمان وجود مسؤول ختامي واحد (`A`) لكل مخرج."]
            },
            sections: [
              {
                id: "sec-pm-stake-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The 2x2 Stakeholder Power vs Interest Matrix", ar: "مصفوفة القوة والاهتمام (2×2) لأصحاب المصلحة" },
                content: {
                  en: "Identify ALL stakeholders on Day 1 and tailor communication cadence cleanly via the **Power/Interest Matrix**:\n1. **High Power + High Interest** (*Product VP, Core Business Lead*) -> **Manage Closely:** Involve continuously in demos, architecture reviews, and scope tradeoffs.\n2. **High Power + Low Daily Interest** (*Legal Counsel, InfoSec CISO, CFO*) -> **Keep Satisfied:** Send crisp milestone compliance briefs without flooding them in Jira noise!\n3. **Low Power + High Interest** (*Power Users, Support Leads*) -> **Keep Informed:** Share changelogs and UX feedback channels.\n4. **Low Power + Low Interest** -> **Monitor** with lightweight release notes.",
                  ar: "احصر أصحاب المصلحة منذ اليوم الأول واضبط إيقاع التواصل وفق **مصفوفة القوة والاهتمام (2×2)**:\n1. **قوة عالية + اهتمام عالٍ** (قائد المنتج، راعي التمويل) -> **إدارة عن كثب (Manage Closely):** مشاركة مستمرة في المراجعات والقرارات.\n2. **قوة عالية + اهتمام يومي منخفض** (القانونية، المدير المالي، الأمن السيبراني) -> **إبقاؤهم راضين (Keep Satisfied):** تقارير معالم موجزة دون إغراقهم بتفاصيل المهام اليومية!\n3. **قوة منخفضة + اهتمام عالٍ** (المستخدمون، الدعم) -> **إبقاؤهم على اطلاع**.\n4. **قوة واهتمام منخفضان** -> **مراقبة خفيفة**."
                }
              },
              {
                id: "sec-pm-raci-escalation",
                type: "theory",
                isRequired: true,
                title: { en: "RACI Ownership Matrix & Clear Escalation Protocols", ar: "مصفوفة المسؤوليات RACI وقواعد التصعيد القيادي" },
                content: {
                  en: "Every critical deliverable row in a **RACI Matrix** separates four crystal-clear roles:\n- **R (Responsible):** Engineers/designers executing the actual build.\n- **A (Accountable):** **STRICTLY ONE single final decision owner per deliverable!** If two managers hold `'A'`, blockers die in ambiguity.\n- **C (Consulted):** Two-way technical/domain advisers (*DBA, Security Architect*).\n- **I (Informed):** One-way recipients notified after milestones ship.",
                  ar: "تفصل **مصفوفة RACI** الصلاحيات بوضوح لكل مخرج:\n- **R (المنفذ):** من يكتب الكود أو يصمم المخرج فعلياً.\n- **A (المسؤول النهائي):** **شخص واحد فقط في كل صف يملك قرار الاعتماد والمساءلة!** توزيع `A` على عدة أشخاص يضيع المسؤولية.\n- **C (المستشار):** خبراء تواصل ثنائي الاتجاه مثل أمن المعلومات.\n- **I (المُعلَم):** من يَصِلهم إشعار التقدم أو الإطلاق."
                }
              },
              {
                id: "sec-pm-stake-lab",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: Aligning Schedule & Risk Buffers for Stakeholders", ar: "المختبر التفاعلي: تجهيز بيانات الجدول والمخاطر لأصحاب المصلحة" },
                content: {
                  en: "Use the **PM Scheduler Workbench** to simulate realistic PERT/CPM delivery bounds and EMV reserve asks before presenting to high-power sponsors.",
                  ar: "استخدم **محاكي إدارة المشاريع** لحساب مدى التسليم الواقعي وميزانية احتياطي المخاطر EMV قبل عرضها على الراعي التنفيذي."
                }
              },
              {
                id: "sec-pm-risk-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Project Governance Capstone Summary", ar: "خلاصة القيادة والحوكمة الرشيدة للمشاريع" },
                content: {
                  en: "Strong engineering delivery pairs Charter clarity and 100% WBS scope discipline with PERT/CPM critical-path awareness, lean Little's Law Kanban WIP flow, proactive EMV Risk Registers, and tailored Stakeholder communication.",
                  ar: "تسليم المشاريع الاحترافي يجمع وضوح الميثاق وانضباط WBS 100%، مع وعي المسار الحرج وتدفق Kanban وفق قانون ليتل، وسجل المخاطر EMV والتواصل الموجّه عبر مصفوفة القوة والاهتمام."
                }
              }
            ]
          }
        ]
      })
    ]
  })
};
