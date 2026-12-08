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
                title: { en: "Stateless Horizontal Scaling, L4 vs L7 & Graceful Draining", ar: "التوسع الأفقي عديم الحالة، موازن L4/L7، والإطفاء الآمن" },
                content: {
                  en: "**Vertical Scaling (bigger box)** hits hardware RAM/CPU ceilings quickly and leaves one Single Point of Failure! **Horizontal Scaling (N stateless web servers)** adds nodes elastically and survives crashes - PROVIDED session tokens live in **JWTs or external Redis** instead of server RAM!\n\n- **L4 vs L7 Load Balancers**: **L4** forwards TCP/IP streams ultra-fast by IP:Port; **L7** decrypts TLS, reads URL paths (`/api/` -> Go, `/static/` -> S3), HTTP Host headers, cookies, and enforces per-endpoint rate limits!\n- **Routing Policies**: *Round-Robin* blindly piles heavy 4s PDF exports onto one busy server; **Least-Connections** checks free worker concurrency!\n- **Consistent Hashing Ring**: Placing `servers + vnodes + keys` onto a `0..2^32-1` ring guarantees adding/dropping 1 node moves only ~`1/N` keys instead of blowing up 90% of caches!\n- **Graceful Draining**: Deregister an instance from LB new traffic first, wait for active in-flight HTTP calls to complete cleanly, THEN exit (never `SIGKILL` live traffic!).",
                  ar: "**التوسع الرأسي** (شراء خادم أقوى) يصطدم سريعا بسقف العتاد ويترك نقطة فشل وحيدة؛ بينما **التوسع الأفقي** يضيف عشرات الخوادم المتوازية بمرونة بشرط أن تكون **عديمة الحالة Stateless** (حفظ الجلسات في Redis أو JWT لا في ذاكرة خادم واحد!).\n\n- **موازنات L4 مقابل L7**: موازن **L4** يمرر رزم TCP/IP بسرعة عالية دون فك التشفير؛ أما **L7** فينهي TLS ويفحص مسار URL والترويسات وملفات الارتباط لتوجيه `/api` لخادم والصور لآخر.\n- **Least-Connections**: يتجنب تكديس الطلبات البطيئة على خادم مزدحم بعكس التوزيع الدائري الأعمى.\n- **الحلقة المتسقة (Consistent Hashing)**: تضمن عند سقوط أو إضافة خادم ألا ينتقل سوى `1/N` فقط من المفاتيح!\n- **التصفية السلسة (Graceful Draining)**: أوقف إرسال الطلبات الجديدة للخادم قبل إطفائه، وانتظر انتهاء الطلبات الجارية."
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
                title: { en: "Caching Strategies, Immutable CDN Assets & Three Cache Disasters", ar: "استراتيجيات الكاش وCDN والكوارث الثلاث في التخزين المؤقت" },
                content: {
                  en: "- **Cache-Aside (Lazy Loading)**: Check Redis -> Hit returns immediately; Miss reads SQL, sets Redis + TTL, returns.\n- **Write-Back**: Fastest writes (acks Redis before flushing async to SQL), **YET loses recent acknowledged writes permanently if Redis crashes!**\n- **Content-Hashed CDN (`app.8f3c1a.js`) + `Cache-Control: max-age=31536000, immutable`**: Browsers & global edge nodes cache assets 1 full year safely with zero stale-JS bugs because any edit flips the hash filename!\n\n**Three Cache Attacks/Disasters & Cures**:\n1. **Cache Stampede (Thundering Herd)**: Hot key expires at 12:00 and 5,000 requests slam Postgres simultaneously -> fix with **Singleflight request coalescing** (1 flight fetches SQL, peers await result), randomized **TTL Jitter**, or async background refresh!\n2. **Cache Penetration**: Bots spam non-existent `userId=-999` bypassing cache straight to SQL -> block via **in-memory Bloom Filter** + short-TTL **Negative Caching (`NOT_FOUND`)**!\n3. **Eviction Policies**: **LRU** drops oldest unused keys; **LFU** tracks hot frequency.",
                  ar: "- **Cache-Aside**: يفحص Redis أولا؛ عند الإصابة يرد فورا؛ وعند الإخفاق يقرأ من القاعدة ويحفظه بمهلة TTL.\n- **Write-Back**: أسرع كتابة (يرد فورا من الكاش ثم يفرغ بالخلفية)، **لكنه يضيع التعديلات المؤكدة لو سقط خادم الكاش قبل التفريغ**!\n- **CDN ذو البصمة (`app.8f3c1a.js`)**: نأمر المتصفح بحفظ الملف عاما كاملا بأمان لأن أي تعديل يبدل اسم الملف فيجلب الجديد فورا!\n\n**كوارث الكاش الثلاث وحلولها**:\n1. **تدافع الكاش (Stampede)**: ينتهي مفتاح شهير فينقض 5 آلاف طلب على Postgres معا؛ الحل: **Singleflight** (طلب واحد يجلب والبقية تنتظره) + **عشوائية TTL**!\n2. **اختراق الكاش (Penetration)**: طلبات لمعرفات وهمية غير موجودة تضرب القاعدة دوما؛ الحل: **مرشح بلوم (Bloom Filter)** يرفض المعرف غير الموجود في O(1) + **التخزين السلبي Negative Caching**!"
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
                title: { en: "Read Replicas -> Sharding Progression + CAP Theorem Reality", ar: "التدرج من نسخ القراءة إلى Sharding + حقيقة نظرية CAP" },
                content: {
                  en: "1. **Always Add Cache + Read Replicas BEFORE Sharding!** Read Replicas offload heavy read QPS effortlessly. Fix **Read-Your-Writes lag** after a profile edit (`t < 1s` async replication lag) by routing *that user's own fresh reads briefly* to Primary or tracking WAL LSN watermarks!\n2. **Database Sharding (Horizontal Partitioning)**: Split huge **writes/TB tables** across independent shards. Pick a high-cardinality uniform key (`hash(tenant_id)` or `user_id`)! **Never shard by `created_at` date** (100% of live inserts stampede today's single Hot Shard!) or skewed country IDs! Accept sharding pain early: cross-shard `JOIN`s, global `ORDER BY ... OFFSET`, and multi-shard transactions turn ultra-expensive!\n3. **CAP Theorem**: Network partitions (**P**) ALWAYS occur in real networks; during a split, you MUST pick either **CP** (Consistency: block/fail writes on isolated minority preserving strict ledger accuracy) OR **AP** (Availability: keep accepting reads/writes locally and reconcile conflicts later via CRDTs/LWW)!",
                  ar: "1. **توسع بتدرج ذكي**: ابدأ بالكاش + **نسخ القراءة (Read Replicas)**؛ فهي ترفع القراءة بسهولة دون تعقيد! ولو اشتكى مستخدم أنه حدّث صورته ولم تظهر فورا بسبب تأخر النسخة (**Read-Your-Writes**)، وجّه قراءاته الخاصة لثوانٍ للقاعدة الرئيسية أو تتبع موضع LSN.\n2. **التجزئة الشظية (Sharding)**: للأحجام ومعدلات الكتابة العملاقة فقط! اختر مفتاح تجزئة متوزعاً بانتظام (`hash(user_id)`)؛ واحذر مفتاح **التاريخ** (يصب كل كتابات اليوم على شظية واحدة ساخنة!)؛ وتقبل أن عمليات `JOIN` والترتيب العام العابر للشظايا تصبح مكلفة ومعقدة.\n3. **نظرية CAP**: بما أن انقطاع الشبكة (**P**) قَدَرٌ لا مفر منه، عند الانقسام عليك الاختيار بين **CP** (الاتساق الصارم برفض المعزول كالأرصدة البنكية) أو **AP** (التوافر المستمر مع المصالحة لاحقا)."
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
                title: { en: "Idempotent Queues, Token Bucket & Classic Architecture Case Studies", ar: "طوابير آمنة، محدد المعدل، ودراسات حالة واقعية متكاملة" },
                content: {
                  en: "- **At-Least-Once + Idempotency**: Real brokers (Kafka/SQS) can deliver the same payment message twice after worker crash before ACK! Protect consumers with a **unique `idempotency_key` (`event_id`) inside an ACID DB unique constraint** so retries never double-charge!\n- **Rate Limiting**: Fixed per-minute counters suffer **2x edge spikes** (`59s` + `01s`!). Use **Token Bucket** (bounds long-term rate cleanly while allowing smooth short bursts!) or Sliding Window.\n- **URL Shortener (`tiny.app/3a9X`)**: Allocate distributed unique IDs (`Snowflake` / counter ranges) -> **Base62 encode** -> serve HTTP `301/302` redirects heavily out of **Redis + CDN caches**!\n- **Social Feed (Hybrid Fanout!)**: Pre-push normal users' posts asynchronously into followers' Redis feed timelines on write (**fast reads!**), YET merge celebrities (`50M` followers!) dynamically on **read time** so one tweet doesn't stall queuing 50M Redis writes!",
                  ar: "- **طوابير الرسائل والحياد للتكرار**: الطوابير الموزعة تضمن التسليم 'مرة على الأقل' وقد تكرر الرسالة لو تعطل العامل قبل التأكيد! احمِ القاعدة بحفظ **`idempotency_key` فريد** داخل المعاملة فلا يُخصم المبلغ مرتين.\n- **تحديد المعدل (Rate Limiting)**: النافذة الثابتة تسمح بضعف الذروة عند الحدود (`11:59:59` + `12:00:01`)؛ لذا يفضل **Token Bucket** لضبط المعدل مع سماح محسوب بالدفعات.\n- **تصميم مختصر الروابط**: ترميز **Base62** لمعرفات موزعة فريدة + كاش **Redis/CDN** لتحمل ملايين التحويلات بأقل ضغط على القاعدة.\n- **تصميم شريط الأخبار (النهج الهجين)**: ادفع منشورات العاديين فورا إلى كاش متابعيهم بالخلفية لقراءة خاطفة؛ أما **المشاهير** (50 مليون متابع) فادمج منشوراتهم **لحظة القراءة** لتفادي تضخم الكتابات المهلك!"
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
                title: { en: "Transactional Outbox, Backpressure, DLQs & Distributed Tracing", ar: "نمط Transactional Outbox، الضغط المرتد، والتتبع الموزع" },
                content: {
                  en: "**Dual-Write Bug**: Calling `await db.saveOrder(); await kafka.publish();` fails catastrophically whenever DB commits yet Kafka times out (lost event!) or Kafka sends yet DB rolls back!\n**Solution: Transactional Outbox Pattern**! Insert BOTH the `orders` row AND an `outbox_events` row **inside the SAME single local ACID DB transaction!** Then an async publisher tails/polls `outbox_events` forwarding to Kafka, while **Idempotent Consumers (`idempotency_key`)** discard occasional duplicates cleanly!\n\n**Reliability Under Load**:\n- **Queues + Backpressure + DLQ**: Absorb 10x sudden spikes cleanly inside Kafka/RabbitMQ, emit HTTP `429 Retry-After` when downstream pools saturate (**Backpressure** preventing OOM!), and after N capped retries with jittered exponential backoff, park poison pills cleanly into a **Dead Letter Queue (DLQ)** for human/ops inspection!\n- **Distributed Telemetry**: Thread W3C `traceparent` across HTTP & Kafka headers uniting Prometheus metrics, scrubbed structured logs, and Jaeger spans - alerting ops strictly on **SLO error-budget burn rates** rather than noisy CPU spikes!",
                  ar: "**مأزق الكتابة المزدوجة**: حفظ الطلب في القاعدة ثم إرسال حدث إلى Kafka في خطوتين منفصلتين ينهار لو نجحت الأولى وتعطلت الثانية!\n**الحل المعماري (Transactional Outbox)**: احفظ صف الطلب وصف الحدث في جدول `outbox_events` **داخل نفس معاملة قاعدة البيانات الواحدة (ACID)**! ثم يقرأ ناشر بالخلفية جدول Outbox ويرسله إلى Kafka بأمان تام (ومع `idempotency_key` في المستهلك لا خوف من التكرار).\n\n- **المرونة تحت الضغط**: استخدم **طوابير الرسائل** لامتصاص ذروات التحميل المفاجئة؛ وإذا تشبعت الخوادم طبّق **الضغط المرتد Backpressure** (رفض `429 Retry-After`)؛ وانقل الرسائل الفاسدة المتكررة إلى **طابور الرسائل الميتة DLQ** كي لا تسد الطابور!\n- **المراقبة الموزعة**: اربط كل قفزة عبر ترويسة `traceparent` وأطلق الإنذار وفق معدل استنزاف ميزانية أخطاء SLO لا على ضوضاء عابرة."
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
        interactiveModuleIds: ["system-analysis-visualizer"],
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
                title: { en: "The Iron Triangle, Sponsor vs PM & Charter Kickoff Authority", ar: "مثلث القيود الذهبي، الراعي مقابل المدير، وسلطة ميثاق المشروع" },
                content: {
                  en: "Every project lives inside the **Iron Triangle (Scope, Schedule/Time, Cost/Resources)** bounding **Quality**! Trying to shove 40% more features (**Scope up**) into the same deadline (**Time fixed**) with the same budget (**Cost fixed**) silently squeezes **Quality** (dropping tests, security audits, accumulating bugs!).\n\n- **Sponsor vs Project Manager**: The **Sponsor** champions business alignment, controls corporate funding/budgets, and resolves executive cross-department escalations. The **Project Manager (PM)** owns day-to-day planning, WBS schedules, risk tracking, and team delivery!\n- **Business Case -> Project Charter**: First the **Business Case** justifies financial ROI & strategic necessity; next the approved **Project Charter** formally authorizes the project into existence, sets high-level milestones/success criteria, and grants the PM authority to allocate team resources!",
                  ar: "كل مشروع محكوم بمثلث **النطاق (Scope)، الزمن (Time)، والتكلفة (Cost)** حول قلب **الجودة (Quality)**! توسيع الميزات مع تثبيت الوقت والميزانية لا بد أن يضرب الجودة بإلغاء الاختبارات ومراكمة الأعطال!\n\n- **الراعي (Sponsor) مقابل مدير المشروع (PM)**: يتولى **الراعي** المواءمة الاستراتيجية وتأمين التمويل وحسم التصعيدات التنفيذية الكبرى؛ بينما يقود **مدير المشروع** التخطيط اليومي والجدولة والمخاطر والتسليم.\n- **الحالة التجارية ثم الميثاق (Project Charter)**: تبرر **الحالة التجارية** جدوى الاستثمار ماليا واستراتيجيا أولا؛ ثم يصدر **الميثاق** رسميا ليمنح المشروع الشرعية ويعطي مدير المشروع صلاحية استخدام الموارد."
                }
              },
              {
                id: "sec-pm-charter-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-analysis-visualizer",
                title: { en: "Scope, Constraints & Stakeholder Sandbox", ar: "استكشاف نطاق المشروع وأصحاب المصلحة" },
                content: {
                  en: "Use the System Analysis Visualizer to align high-level scope goals, boundaries, and key constraints clearly.",
                  ar: "نظم أهداف النطاق وحدود المشروع وأصحاب المصلحة بصريا داخل المحاكي التفاعلي."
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
                title: { en: "The 100% Rule in WBS + Stopping Scope Creep & Gold Plating", ar: "قاعدة 100% في هيكل WBS + إيقاف زحف النطاق وطلاء الذهب" },
                content: {
                  en: "A **Work Breakdown Structure (WBS)** decomposes total project **Deliverables** hierarchically (NOT random verb wishlists) down to small **Work Packages** you can estimate and verify cleanly:\n```\nLearnCS Launch (100%)\n ├── 1. Backend API (1.1 Auth, 1.2 Assessment Engine)\n ├── 2. Frontend UI (2.1 Unit Reader, 2.2 RTL Themes)\n ├── 3. QA & Security Audit (Pen-test, Playwright Suite)\n └── 4. Project Management & Release Ops\n```\n**The 100% Rule**: Every child level MUST sum to 100% of its parent's in-scope deliverables & PM/QA effort - missing nothing and adding nothing outside scope! Document explicit **Out-of-Scope Exclusions** upfront too!\n\n**Two Silent Project Killers**:\n- **Scope Creep**: Uncontrolled unplanned requests added externally by clients/execs (*'Hey VP wants an AI chatbot added before Friday without extending dates!'*).\n- **Gold Plating**: Developers adding unrequested 'cool animations / custom ORM themes' on their own bypassing specs -> burning budget/time and risking untested defects! **Cure**: Log a formal Change Request, evaluate cost/schedule/risk, and require approval BEFORE modifying the baseline!",
                  ar: "يفكك **هيكل تفكيك العمل (WBS)** مخرجات المشروع هرميا إلى **حزم عمل (Work Packages)** قابلة للتقدير والمتابعة، ويجب أن يخضع **لقاعدة 100%**: يغطي 100% من مخرجات وأعمال النطاق المعتمد (بما في ذلك الاختبار والأمان وإدارة المشروع دون نقصان أو زيادة!) مع سرد واضح لما هو **خارج النطاق (Exclusions)**.\n\n**آفتان تدمران الجداول**:\n- **زحف النطاق (Scope Creep)**: توسع غير مضبوط بطلبات خارجية متلاحقة دون تمديد وقت أو تكلفة.\n- **طلاء الذهب (Gold Plating)**: إضافات يبتكرها المطورون من تلقاء أنفسهم دون طلب العميل، فتضيع الساعات وتُدخل عيوبا غير مختبرة!\n**العلاج الوحيد**: تسجيل طلب تغيير رسمي (Change Request)، تقييم أثره على الزمن والكلفة والمخاطر، ثم اعتماده أو ترحيله لإصدار لاحق."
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
        interactiveModuleIds: [],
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
                title: { en: "4 Estimation Tools, PERT Formula & Two Reserves", ar: "تقنيات التقدير الأربع، معادلة PERT، ونوعا الاحتياطي" },
                content: {
                  en: "1. **Analogous (Top-Down)**: Fast rough analogy from a similar past app (*low accuracy, great early ballpark!*).\n2. **Parametric**: Scales statistical ratios (*e.g., 12 API endpoints x 15 hrs/endpoint = 180 hrs*).\n3. **Bottom-Up WBS Rollup**: Sums fine work-package estimates (**highest accuracy**, slowest to compute, requires full WBS).\n4. **3-Point PERT**: Handles uncertainty instead of naive single guesses (`Optimistic O, Most Likely M, Pessimistic P`):\n   - `Expected Time E = (O + 4M + P) / 6` (example: `O=4, M=7, P=16` -> `(4 + 28 + 16)/6 = 8 days`!)\n   - `Std Dev SD = (P - O) / 6` -> `(16 - 4)/6 = 2 days`.\n\n**Two Budget Buffers**:\n- **Contingency Reserve**: Covers identified **'known-unknowns'** in your Risk Register, sits *INSIDE* cost baseline under **PM authority**.\n- **Management Reserve**: Covers unforeseeable **'unknown-unknowns'**, sits *OUTSIDE* baseline requiring executive sponsor sign-off!",
                  ar: "1. **التقدير القياسي (Analogous)**: تشبيه سريع بمشروع سابق (سريع لكنه تقريبي في البدايات).\n2. **التقدير المعلمي (Parametric)**: حساب رقمي من معدلات تاريخية (مثلا 10 ساعات لكل شاشة × 12 شاشة).\n3. **التقدير التصاعدي (Bottom-Up)**: جمع تقديرات حزم العمل الدقيقة في WBS (**أعلى دقة** لكنه يتطلب هيكلا مكتملا ويأخذ وقتا).\n4. **PERT ثلاثي النقاط**: يوازن التفاؤل بالتشاؤم عبر المتفائل `O` والمرجح `M` والمتشائم `P`:\n   `المتوقع E = (O + 4M + P) / 6`! (مثلا `O=4, M=7, P=16` -> `(4 + 28 + 16)/6 = 8 أيام`).\n\n**الفرق بين الاحتياطيين**: **احتياطي الطوارئ (Contingency)** يغطي المخاطر *المحددة مسبقا* ويقع **داخل خط الأساس وبصلاحية PM**؛ أما **احتياطي الإدارة** فللمجهول غير المتوقع ويقع **خارج خط الأساس**."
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
        interactiveModuleIds: [],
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
                title: { en: "Little's Law Magic (`W = L / lambda`) & Swarming Blocked Columns", ar: "سحر قانون ليتل وتكاتف الفريق عند امتلاء حدود WIP" },
                content: {
                  en: "**Little's Law** proves that for any stable delivery flow:\n`Avg WIP (L) = Throughput (lambda) x Avg Cycle Time (W)` -> so **`Cycle Time = WIP / Throughput`**!\nReal math example: Suppose your team ships `8 tickets/week` while carrying **`24` simultaneous half-finished tickets (`WIP = 24`)**. Each new ticket takes **`24 / 8 = 3 weeks`** to ship! Cut WIP cleanly from `24` down to **`8`** while keeping `8/week` throughput -> average customer delivery drops from **3 weeks to 1 week (`3x faster`)** with the SAME headcount!\n\n- **Explicit Column Policies**: Define crisp exit rules (e.g., *'May pull to QA only after unit suite green + OpenAPI docs updated'*), eliminating premature half-baked handoffs!\n- **When QA hits its WIP Limit (`3/3 full`)**: Finished dev tickets wait inside a `'Ready for QA'` queue - instead of violating WIP by pushing ticket #4, the idle developer **swarms to help write/debug QA tests** clearing the bottleneck faster!",
                  ar: "يثبت **قانون ليتل (Little's Law)** في التدفق المستقر أن:\n`متوسط زمن الدورة = حجم العمل الجاري WIP / معدل الإنجاز`\n**مثال رقمي مذهل**: لو ينهي فريقك `8` تذاكر أسبوعيا، ولكنه يفتح **`24` تذكرة بالتوازي**، فستنتظر كل ميزة جديدة `24 / 8 = 3 أسابيع` لتصل للعميل! إذا قلّصت التوازي **WIP** إلى **`8` فقط**، سيتسلم العميل كل ميزة خلال **أسبوع واحد فقط (أسرع 3 مرات بنفس المطورين)**!\n\n- **السياسات الصريحة**: شروط موضوعية للانتقال بين الأعمدة تمنع التمرير المبكر للأكواد الناقصة.\n- **عند بلوغ حد QA (مثلا 3/3)**: لا تدفع مهمة رابعة متجاوزا الحد! بل تتعاون مع فريق الاختبار لفك الاختناق سريعا."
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
                title: { en: "Reading CFDs Like an X-Ray + Burnup vs Burndown Clarity", ar: "قراءة مخطط CFD كأشعة إكس + Burnup مقابل Burndown" },
                content: {
                  en: "1. **Cumulative Flow Diagram (CFD)**: Plots stacked daily card counts across columns (*Done*, *QA*, *Review*, *In Progress*):\n   - **Vertical gap** across a color band = current **WIP** sitting in that stage.\n   - **Horizontal gap** between arrival line and Done line = approx **Cycle Time**.\n   - If the **Code Review band keeps widening vertically** week after week, arrivals outpace review completions -> **Review is a severe bottleneck!**\n2. **Burnup vs Burndown**: A single **Burndown** line conflates work completed with mid-sprint scope increases (making progress look flat even if devs shipped cleanly!). A **Burnup Chart** plots *BOTH* **Completed Work** (line climbing up) AND **Total Scope** (top threshold line) separately - making sudden mid-project scope creep **visually unmistakable instantly!**\n3. **Probabilistic Forecasting**: Instead of guessing 1 exact fragile launch date, simulate historical daily throughputs via **Monte Carlo (`85%` confidence by May 14)**!",
                  ar: "1. **مخطط التدفق التراكمي (CFD)**: يرسم تكدس البطاقات يوميا في كل عمود: المسافة العمودية داخل أي شريط = **حجم WIP** فيه؛ والمسافة الأفقية حتى خط الإنجاز Done = **زمن الدورة**. إذا رأيت **شريط المراجعة يتسع عموديا باطراد** بينما لا يرتفع خط Done بذات المعدل، فالمراجعة عنق زجاجة حتمي!\n2. **Burnup مقابل Burndown**: خط Burndown الواحد يخلط الإنجاز مع تغير النطاق؛ أما **Burnup** فيرسم خطين منفصلين (**العمل المنجز** و **إجمالي النطاق**)، فيكشف بصريا فورا أي إضافات زحفت للنطاق!\n3. **التنبؤ الاحتمالي**: محاكاة التوزيع التاريخي للإنتاجية عبر **مونت كارلو** تعطي تواريخ موثوقة بنسبة ثقة 85% بدلا من تخمين متفائل هش."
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
        interactiveModuleIds: [],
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
                title: { en: "Risk vs Issue, EMV Math & The 4 Threat Responses", ar: "الخطر مقابل المشكلة، حساب EMV، واستراتيجيات المواجهة الأربع" },
                content: {
                  en: "A **Risk** is an *uncertain future event* that may help (Opportunity) or hurt (Threat); an **Issue** is a *problem ALREADY happening today* (e.g., staging SSL cert expired right now)! Track risks continuously, NOT once at kickoff!\n\n- **Qualitative Analysis**: Scores relative Likelihood x Impact (`High/Med/Low`) rapidly prioritizing your Risk Register.\n- **Quantitative Analysis (EMV)**: Computes financial exposure **`EMV = Probability x Impact`** (e.g., `25%` chance of a `$40,000` regulatory delay = `$10,000` contingency budget needed!), or simulates schedule outcomes via **Monte Carlo**.\n\n**4 Threat Response Strategies**:\n1. **Avoid**: Eliminate the threat entirely (e.g., *integrate Stripe Elements instead of storing credit cards locally*, removing PCI breach exposure of PAN numbers cleanly!).\n2. **Transfer**: Shift risk impact/liability externally (cyber insurance or hosted third-party compliance processor!).\n3. **Mitigate**: Lower likelihood OR impact via early Architectural Spikes, redundancy, canary rollouts, backups.\n4. **Accept**: Consciously take minor risk (*Active*: earmark contingency budget/fallback plan; *Passive*: wait if tiny).",
                  ar: "**الخطر (Risk)** حدث *مستقبلي محتمل*؛ أما **المشكلة (Issue)** فهي واقعة *تحدث الآن* وتحتاج حلا فوريا! ولا يُغلق سجل المخاطر بعد الأسبوع الأول، بل يُراجع في كل سبرنت!\n\n- **التحليل النوعي**: تصنيف سريع (عالٍ/متوسط/منخفض) لترتيب الأولويات.\n- **التحليل الكمي (EMV)**: **`القيمة المتوقعة = الاحتمال × الأثر المالي`** لتقدير الميزانية الاحتياطية المطلوبة ومحاكاة التواريخ عبر مونت كارلو.\n\n**استراتيجيات المواجهة الأربع**:\n1. **التجنب (Avoid)**: إزالة سبب الخطر كليا (مثل عدم حفظ أرقام البطاقات الائتمانية في قاعدة بياناتك وتمريرها لـ Stripe!).\n2. **النقل (Transfer)**: تحويل الأثر والمسؤولية لطرف خارجي كالتأمين أو المزود المختص.\n3. **التخفيف (Mitigate)**: تقليص الاحتمال أو الضرر عبر نماذج استكشافية ونسخ احتياطية وإطلاق تدريجي.\n4. **القبول (Accept)**: قبول خطر منخفض (بنشاط عبر تخصيص احتياطي وخطة طوارئ)."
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
                title: { en: "Power/Interest Grid & RACI Ownership Rules", ar: "مصفوفة القوة/الاهتمام وضبط المسؤوليات بمصفوفة RACI" },
                content: {
                  en: "Identify ALL stakeholders on Day 1! Then map every person/group on the **2x2 Power vs Interest Grid** (because flooding executives with 50 Slack Jira alerts wastes everyone's time!):\n1. **High Power + High Interest** (*Product VP, Core Business Lead*) -> **Manage Closely**: Engage actively in key architectural reviews, demos, and scope tradeoffs!\n2. **High Power + Low Interest** (*Legal Counsel, Security CISO, CFO*) -> **Keep Satisfied**: Send crisp milestone compliance summaries without drowning them in daily tech noise!\n3. **Low Power + High Interest** (*Power-users, QA reps*) -> **Keep Informed**: Share changelogs & feedback channels.\n4. **Low Power + Low Interest** -> **Monitor** with periodic lightweight announcements.\n\n**RACI Matrix Hygiene**: *Responsible* (builds it), **Accountable** (**EXACTLY ONE decision owner per row!** If everyone is 'A', nobody owns blockers!), *Consulted* (2-way expert input), *Informed* (1-way updates).",
                  ar: "ارصد كل أصحاب المصلحة منذ اليوم الأول، ثم صنّفهم وفق **مصفوفة القوة والاهتمام (2×2)** لاختيار إيقاع التواصل الذكي:\n1. **قوة عالية + اهتمام عالٍ** (مدير المنتج، راعي التمويل) -> **إدارة عن كثب (Manage Closely)**: إشراك نشط في القرارات والمراجعات.\n2. **قوة عالية + اهتمام يومي منخفض** (الشؤون القانونية، المدير المالي، الأمن السيبراني) -> **إبقاءه راضيا (Keep Satisfied)**: نقاط تحقق موجزة دون إغراقه بتفاصيل الكود اليومية!\n3. **قوة منخفضة + اهتمام عالٍ** (المستخدمون النهائيون، الدعم) -> **إبقاؤهم على اطلاع**.\n4. **قوة واهتمام منخفضان** -> **مراقبة خفيفة**.\n\n**مصفوفة RACI**: تحدد المنفذ (`R`)، و**المسؤول النهائي المخول بالاعتماد (`A`: شخص واحد فقط في كل صف كي لا تضيع المسؤولية!)**، والمستشار (`C`)، والمُعلَم (`I`)."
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
