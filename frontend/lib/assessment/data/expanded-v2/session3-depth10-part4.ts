import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 20. unit-se-cicd-deployment | sess-se-cicd-gitops-sbom-rollback (S3Q-191 .. S3Q-200)
  {
    id: "S3Q-191", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "GitOps Operations", subtopic: "Pull vs Push CD", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Why does **Pull-based GitOps** (ArgoCD/Flux inside cluster) offer cleaner security than imperative **Push CD** scripts?", ar: "لماذا يوفر **نموذج السحب GitOps** داخل الكتلة أماناً أفضل من **الدفع المباشر Push CD** من خادم البناء؟" },
    correct: { en: "External CI never holds cluster-admin keys; in-cluster controller detects drift", ar: "لا تحتاج أداة CI الخارجية لحمل مفاتيح مدير الكتلة، ويكتشف العامل الداخلي أي انحراف يدوي" },
    distractors: [
      { en: "Because pull loops eliminate Git repositories entirely from infra tracking", ar: "لأن حلقات السحب تلغي استخدام مستودعات Git تماماً في البنية التحتية" },
      { en: "Because push deploys compress TLS keys inside browser cookies", ar: "لأن الدفع يضغط مفاتيح التشفير داخل كوكيز المتصفح" },
      { en: "Because GitOps runs databases strictly over UDP without TCP locks", ar: "لأن GitOps يشغّل قواعد البيانات عبر UDP دون أقفال" }
    ],
    explanation: { en: "Only the GitOps agent inside the private VPC reads signed Git desired state, reconciling unauthorized manual tweaks cleanly.", ar: "يتحقق وكيل داخلي من توافق الخوادم مع المستودع الموقّع باستمرار دون كشف صلاحيات الكتلة القصوى للخارج." }
  },
  {
    id: "S3Q-192", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Supply Chain Security", subtopic: "SBOM & SLSA", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "When a critical zero-day vulnerability strikes a widely used open-source library overnight, how does storing a signed **SBOM** per build help immediately?", ar: "عند اكتشاف ثغرة خطيرة مفاجئة في مكتبة مفتوحة المصدر، كيف تفيدك قائمة **SBOM** المحفوظة لكل إصدار فوراً؟" },
    correct: { en: "Instantly inventories every running container/service carrying the affected dependency", ar: "تحصر خلال ثوانٍ جميع الحاويات والخدمات الحية التي تحتوي تلك المكتبة المتأثرة" },
    distractors: [
      { en: "Automatically rewrites and patches upstream external open-source codebases", ar: "تعيد كتابة وترقيع المكتبات الخارجية المفتوحة المصدر تلقائياً" },
      { en: "Converts vulnerable JSON parsers seamlessly into read-only hardware registers", ar: "تحوّل محلل JSON المصاب تلقائياً إلى سجل عتاد للقراءة فقط" },
      { en: "Bypasses all network firewalls cleanly for expedited hotfix deploys", ar: "تتخطى جدران الحماية لتسريع نشر التحديثات السريعة" }
    ],
    explanation: { en: "An SBOM acts like an ingredients nutrition label for your artifacts, enabling instant CVE blast-radius queries across dozens of services.", ar: "تمثل قائمة SBOM بطاقة مكونات لكل صورة حاوية، فتحدد فوراً أين تقبع المكتبة المصابة دون فحص كل مستودع يدوياً." }
  },
  {
    id: "S3Q-193", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Immutable Artifacts", subtopic: "SHA256 Digest vs Latest", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Why must production deployments reference immutable `@sha256:...` digests instead of mutable tags like `:latest`?", ar: "لماذا يجب تثبيت صور الحاويات الإنتاجية ببصمة المحتوى الثابتة `@sha256:...` بدلاً من وسم `:latest`؟" },
    correct: { en: "Mutable tags can be overwritten, causing autoscaled nodes to pull unverified code", ar: "الوسم المتغير قد يستبدل لاحقاً فيسحب التوسع التلقائي شيفرة مختلفة لم تمر بالاختبار" },
    distractors: [
      { en: "Because Docker forbids HTTPS networking unless images start with hashes", ar: "لأن Docker يمنع اتصالات الشبكة ما لم يبدأ الاسم ببصمة" },
      { en: "Because SHA256 shrinks Dockerfile layer sizes down under 4 kilobytes", ar: "لأن بصمة SHA256 تضغط حجم الصورة تحت 4 كيلوبايت" },
      { en: "Because mutable tags erase PostgreSQL WAL write logs at restart", ar: "لأن الوسوم المتغيرة تحذف سجلات قاعدة البيانات عند الإعادة" }
    ],
    explanation: { en: "Pinning exact cryptographic digest guarantees every container replica runs byte-for-byte identical verified builds across rollouts and rollbacks.", ar: "بصمة SHA256 لا تتغير أبداً لمحتوى معين؛ فتتطابق الحاوية المختبرة مع النسخة المنشورة والتراجع حرفياً." }
  },
  {
    id: "S3Q-194", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Zero-Downtime DB", subtopic: "Expand-Contract Rollbacks", difficulty: "hard", type: "scenario", slotIndex: 3,
    question: { en: "You want to rename database column `name` -> `full_name` safely while rolling App v1 -> App v2 with instant zero-downtime rollback. What order is safe?", ar: "تريد إعادة تسمية عمود `name` إلى `full_name` بأمان مع بقاء التراجع الفوري للنسخة v1 ممكناً دون توقف. ما الترتيب الصحيح؟" },
    correct: { en: "Expand adding `full_name`, dual-write & verify v2, drop old `name` in later release", ar: "أضف `full_name` أولاً (Expand)، واكتب في الاثنين مع v2، ولا تحذف `name` إلا في تحديث لاحق" },
    distractors: [
      { en: "Execute `ALTER TABLE DROP COLUMN name` inside the same deploy as v2 startup", ar: "حذف العمود القديم فوراً أثناء لحظة تشغيل النسخة الجديدة v2" },
      { en: "Shut down production API traffic for 4 hours while renaming columns manually", ar: "إيقاف الموقع 4 ساعات كاملة لإعادة التسمية يدوياً" },
      { en: "Disable transactional ACID durability cleanly during column updates", ar: "تعطيل ضمانات ACID أثناء تعديل الأعمدة" }
    ],
    explanation: { en: "Keeping both columns populated during transition lets App v1 and App v2 run side-by-side cleanly so reverting App v2 loses zero compatibility.", ar: "أسلوب Expand-Contract يضمن توافق كلتا النسختين مع قاعدة البيانات طوال نافذة النشر فيظل التراجع مأموناً 100%." }
  },
  {
    id: "S3Q-195", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Pipeline Security", subtopic: "OIDC Federated Auth", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "How does **OIDC (OpenID Connect) Federation** harden cloud deploys inside GitHub Actions / GitLab CI?", ar: "كيف يعزز توثيق **OIDC** أمان النشر السحابي في خطوط GitHub Actions مقارنة بحفظ مفاتيح دائمة؟" },
    correct: { en: "Issues short-lived temporary tokens per workflow run instead of long-lived static keys", ar: "يمنح رموز وصول مؤقتة قصيرة العمر لكل تشغيل بدلاً من تخزين مفاتيح سرية ثابتة قد تتسرب" },
    distractors: [
      { en: "Encodes plaintext database passwords directly inside HTML repository READMEs", ar: "يكتب كلمات مرور القاعدة بنص واضح داخل ملفات README" },
      { en: "Shares single root AWS secret keys cleanly across all third-party PR forks", ar: "يشارك مفتاح الجذر الوحيد مع كل فروع المساهمين الخارجيين" },
      { en: "Skips verifying TLS intermediate CA signatures during production container push", ar: "يتخطى فحص شهادات TLS أثناء رفع الحاويات" }
    ],
    explanation: { en: "Short-lived OIDC tokens scoped to exact branch/env expire in minutes, leaving zero static long-lived secrets lying around to steal!", ar: "تنتهي صلاحية توكن OIDC خلال دقائق ويرتبط بالفرع والبيئة تحديداً، فلا توجد مفاتيح دائمة معرضة للسرقة." }
  },
  {
    id: "S3Q-196", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Container Hygiene", subtopic: "Layer Caching Order", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "In a Dockerfile, why should `COPY package*.json ./` + `npm ci` execute BEFORE `COPY . .` (your app source code)?", ar: "في ملف Dockerfile، لماذا يوضع نسخ `package*.json` وتثبيت الحزم `npm ci` قبل نسخ الشيفرة `COPY . .`؟" },
    correct: { en: "Unchanged dependency layers hit build cache even when source files edit constantly", ar: "للاستفادة من كاش طبقة الاعتماديات وعدم إعادة تحميلها عند كل تعديل بسيط في الشيفرة" },
    distractors: [
      { en: "Because Docker images crash if application JS bundles exist before lockfiles", ar: "لأن الحاوية تنهار لو وُجدت ملفات الشيفرة قبل ملفات الحزم" },
      { en: "Because running `npm ci` after source copies turns containers into UID 0 root", ar: "لأن تنفيذ التثبيت لاحقاً يحول الحاوية إلى صلاحية الجذر" },
      { en: "Because source code files strip JSON syntax highlighting automatically", ar: "لأن نسخ الكود يحذف تلوين ملفات JSON في البناء" }
    ],
    explanation: { en: "Docker invalidates cache downstream of any changed instruction; placing rarely modified manifest installs above frequently changed code saves minutes per build.", ar: "أي تعديل في طبقة يبطل كاش كل الطبقات التي تليها؛ فوضع الثوابت أولاً والمتغيرات أخيراً يسرع البناء بأضعاف." }
  },
  {
    id: "S3Q-197", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "CI Speed", subtopic: "Fail-Fast Ordering", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "What is the purpose of ordering CI stages **Fail-Fast**: Lint/Typecheck (~10s) -> Unit (~30s) -> Build & E2E (~5m)?", ar: "ما الغرض من ترتيب مراحل خط CI بمبدأ **الفشل السريع (Fail-Fast)**: فحص الأسلوب (10ث) ثم الوحدة (30ث) ثم التكامل (5د)؟" },
    correct: { en: "Surfaces typos or broken types in seconds before wasting 5m compute on slow suites", ar: "كشف الأخطاء النحوية وبسيطة المنطق في ثوانٍ قبل إهدار دقائق في الاختبارات الثقيلة" },
    distractors: [
      { en: "Reverses git merge queues automatically into quadratic testing loops", ar: "يعيد طوابير الدمج إلى حلقات اختبار تربيعية" },
      { en: "Forces browsers to cache old assets cleanly until E2E finishes", ar: "يجبر المتصفحات على حفظ الملفات القديمة لحين انتهاء الاختبارات" },
      { en: "Translates static SAST alerts silently into green checkmarks", ar: "يحوّل تنبيهات الأمان الساكنة صامتاً إلى علامات نجاح خضراء" }
    ],
    explanation: { en: "Cheap fast stages catch most trivial regressions immediately, conserving CI runner budget and unblocking PR iteration rapidly.", ar: "البدء بالفحوصات الرخيصة يعطي المطور نتيجة سريعة في ثوانٍ ويوفر موارد الخوادم من العمل الضائع." }
  },
  {
    id: "S3Q-198", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Kubernetes Probes", subtopic: "Readiness vs Liveness", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "If an API container temporarily slows down warming up Redis cache cleanly at boot, which Kubernetes probe should fail while NOT killing the pod?", ar: "إذا احتاجت حاوية وقتاً إضافياً للاتصال بالكاش عند الإقلاع، أي فحص يجب أن يوقف مرور الزوار مؤقتاً **دون قتل** وإعادة تشغيل الحاوية؟" },
    correct: { en: "Readiness Probe (removes from load balancer until ready, without restart)", ar: "فحص الجاهزية (Readiness Probe) لإخراجها من موزن الحمل مؤقتاً دون قتلها" },
    distractors: [
      { en: "Liveness Probe crashing the pod into an endless crash-loop immediately", ar: "فحص الحياة (Liveness Probe) لقتل الحاوية وإعادتها فوراً في حلقة انهيار" },
      { en: "Static SAST linter halting incoming production user web browsers", ar: "أداة الفحص الساكن SAST بإيقاف متصفحات المستخدمين" },
      { en: "BIOS UEFI diagnostic halting motherboard CPU voltage rails", ar: "فحص BIOS بفصل الطاقة عن المعالج" }
    ],
    explanation: { en: "Failing Readiness pauses traffic cleanly; failing Liveness restarts a genuinely hung deadlocked container.", ar: "يمنع Readiness توجيه الطلبات لحاوية ما زالت تتهيأ، أما Liveness فيعيد تشغيل الحاوية العالقة تماماً فقط." }
  },
  {
    id: "S3Q-199", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "GitOps Recovery", subtopic: "Revert vs Reset", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "When rolling back a faulty deploy recorded on the shared `main` GitOps branch, why prefer `git revert` over rewriting history via `git reset --force`?", ar: "عند التراجع عن نشر معطوب على فرع `main` المشترك في GitOps، لماذا يُفضل `git revert` على إعادة كتابة التاريخ بـ `reset --force`؟" },
    correct: { en: "Appends an inverse commit preserving audit history cleanly without breaking teammates", ar: "يضيف التزاماً عكسياً يحفظ سجل التدقيق ولا يكسر نسخ الزملاء أو المراقبة" },
    distractors: [
      { en: "Deletes all production database backups synchronously to save SSD disk blocks", ar: "يمحو النسخ الاحتياطية لقاعدة البيانات لتوفير مساحة القرص" },
      { en: "Disables CI security tests temporarily until feature flags delete automatically", ar: "يعطل اختبارات الأمان مؤقتاً حتى تُحذف أعلام الميزات" },
      { en: "Reverts strictly browser local storage tabs bypassing cloud container images", ar: "يتراجع فقط في تخزين المتصفح متجاهلاً حاويات الخوادم" }
    ],
    explanation: { en: "`git revert` creates an auditable forward rollback commit triggering safe GitOps re-reconciliation without destructive force pushes.", ar: "يحفظ `git revert` تاريخ الحادث كاملاً ويُنشئ خطوة للأمام تدفع عامل GitOps للعودة نحو الصورة السليمة." }
  },
  {
    id: "S3Q-200", unitId: "unit-se-cicd-deployment", sessionId: "sess-se-cicd-gitops-sbom-rollback",
    domain: "Software Engineering", topic: "Artifact Promotion", subtopic: "Build Once Principle", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why does strict CI/CD enforce **Build Once, Promote Everywhere** instead of running `npm install && build` freshly per Staging and Prod?", ar: "لماذا يصرّ مهندسو CI/CD على مبدأ **ابْنِ مرة واحدة ورقِّ عبر البيئات** بدلاً من إعادة البناء منفرداً للبيئة التجريبية والإنتاج؟" },
    correct: { en: "Rebuilding later risks subtle lockfile/network drift so Prod differs from what QA tested", ar: "إعادة البناء قد تسحب نسخة حزمة مختلفة أو متغيراً طارئاً فتصبح نسخة الإنتاج غير المختبرة" },
    distractors: [
      { en: "Because compilers refuse translating TypeScript files twice cleanly on same servers", ar: "لأن المترجمات تمنع ترجمة ملفات TypeScript مرتين على نفس الجهاز" },
      { en: "Because staging containers automatically skip reading configuration environment secrets", ar: "لأن حاويات التجربة ترفض قراءة متغيرات البيئة والإعدادات" },
      { en: "Because promoting artifacts injects new database schema changes invisibly", ar: "لأن ترقية الحزمة تضيف تعديلات خفية في جداول القاعدة" }
    ],
    explanation: { en: "Bake config-agnostic immutable images once cleanly and inject environment secrets/URLs at runtime so QA and Prod run identical compiled bits!", ar: "بناء الحزمة مرة واحدة وتمرير الإعدادات بمتغيرات البيئة يضمن أن ما اختبره فريق الجودة هو نفسه تماماً ما يصل للإنتاج." }
  },

  // 21. unit-se-maintenance-evolution | sess-se-maint-slos-techdebt-audit (S3Q-201 .. S3Q-210)
  {
    id: "S3Q-201", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "SLO Alerting", subtopic: "Burn Rate vs CPU", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Why should 3 AM on-call pages fire on **SLO Error Budget Burn Rate** (e.g., 5xx spikes affecting users) instead of transient CPU threshold blips?", ar: "لماذا يجب ربط نداء الاستيقاظ الطارئ الساعة 3 فجراً بمعدل حرق **SLO** المتصل بتأثر المستخدم بدل ارتفاع مؤقت في المعالج؟" },
    correct: { en: "High CPU with 100% healthy latency isn't an outage; paging on symptoms stops alert fatigue", ar: "ارتفاع المعالج مع نجاح واستقرار الطلبات ليس عطلاً؛ والتنبيه على الأثر الفعلي يمنع إرهاق الفريق" },
    distractors: [
      { en: "Because Linux kernels prohibit graphing CPU metrics inside Grafana telemetry", ar: "لأن نواة لينكس تمنع رسم مخططات استهلاك المعالج في لوحات المراقبة" },
      { en: "Because SLO burn alerts automatically restart failed customer mobile devices", ar: "لأن تنبيهات SLO تعيد تشغيل هواتف العملاء المتأثرين تلقائياً" },
      { en: "Because paging solely on error budgets deletes cloud billing logs safely", ar: "لأن الاعتماد على ميزانية الأخطاء يمحو فواتير السحابة تلقائياً" }
    ],
    explanation: { en: "Reserve pages strictly for user-facing error budget consumption, while keeping resource metrics on dashboards for fast diagnosis.", ar: "اجعل التنبيه الصارخ حصراً على تضرر الخدمة للمستخدمين، وأبقِ استهلاك المعالج والذاكرة كأداة تشخيص مساعدة." }
  },
  {
    id: "S3Q-202", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Software Rot", subtopic: "Dependency Cadence", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What maintenance risk happens when a team ignores third-party package updates for 3 full years?", ar: "ما الخطر الصياني الذي يضرب الفريق إذا أهمل تحديث المكتبات الخارجية لثلاث سنوات متتالية؟" },
    correct: { en: "Piles up breaking jumps and unpatched CVEs into an expensive migration crisis", ar: "تتراكم قفزات التوافق وثغرات الأمان لتتحول إلى أزمة ترقية ضخمة مكلفة" },
    distractors: [
      { en: "Older libraries automatically compile faster onto new ARM processor registers", ar: "تعمل المكتبات القديمة أسرع تلقائياً على المعالجات الحديثة" },
      { en: "Git merges code cleanly without running regression testing suites ever", ar: "تختفي حاجة اختبارات الانحدار تلقائياً مع تقادم المكتبات" },
      { en: "Legacy endpoints automatically switch over into zero-trust mTLS clusters", ar: "تتحول نقاط الاتصال القديمة تلقائياً إلى بنية الثقة الصفرية" }
    ],
    explanation: { en: "Frequent small updates backed by green tests amortize upgrade cost cleanly compared to painful multi-major-version emergencies.", ar: "التحديثات الدورية الصغيرة مع اختبارات قوية تقسم العبء بسلاسة وتغلق الثغرات الأمنية أولاً بأول." }
  },
  {
    id: "S3Q-203", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Legacy Sunset", subtopic: "Scream Testing", difficulty: "medium", type: "scenario", slotIndex: 0,
    question: { en: "Before deleting an unreferenced legacy billing table or route showing zero logs for 2 weeks, how does a **Scream Test** reduce catastrophic mistakes?", ar: "قبل حذف مسار أو جدول فواتير قديم يبدو خالياً من الزيارات لأسبوعين، كيف يحميك **اختبار الصراخ (Scream Test)**؟" },
    correct: { en: "Disables access reversibly via toggle first to see if a monthly batch cron screams", ar: "تعطل الوصول مؤقتاً بقابلية الإرجاع الفوري لمراقبة ما إذا كان تقرير شهري خفي يعتمد عليه" },
    distractors: [
      { en: "Deletes all production backups cleanly so old queries throw disk exceptions", ar: "تمحو جميع النسخ الاحتياطية لتطلق الاستعلامات أخطاء قرص واضحة" },
      { en: "Sends loud browser sound alerts across developer laptops during CI builds", ar: "تصدر أصوات إنذار عالية عبر متصفحات المطورين أثناء البناء" },
      { en: "Renames foreign SQL keys randomly inside live primary transactional clusters", ar: "تعيد تسمية المفاتيح الأجنبية عشوائياً داخل قاعدة الإنتاج الحية" }
    ],
    explanation: { en: "Monthly/quarterly accounting scripts don't show up in 14-day logs! Reversibly disabling or returning 410 before actual purge catches silent callers safely.", ar: "المهام الشهرية أو الربع سنوية لا تظهر في سجلات أسبوعين! التعطيل المؤقت يكشف أي جهة متأثرة مع إمكانية الإرجاع في ثانية." }
  },
  {
    id: "S3Q-204", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Error Budget Math", subtopic: "Burn Rate Interpretation", difficulty: "hard", type: "code-trace", slotIndex: 1,
    question: { en: "Given a 30-day **99.9% SLO** (0.1% monthly error budget), if current errors sit at **1.0%** (`10x` burn rate), how quickly is the entire 30-day budget wiped out?", ar: "إذا كان الهدف الشهري **99.9%** (أي ميزانية أخطاء `0.1%` لمدة 30 يوماً)، وارتفع معدل الخطأ الحالي إلى **1.0%** (10 أضعاف)، متى تنفد ميزانية الشهر كلها؟" },
    correct: { en: "In just 3 days (30 days / 10x burn rate)", ar: "خلال 3 أيام فقط (30 يوماً ÷ 10)" },
    distractors: [
      { en: "In 300 days assuming errors drop smoothly at midnight", ar: "خلال 300 يوم بافتراض هبوط الأخطاء كل ليلة" },
      { en: "In 1 millisecond draining kernel RAM caches completely", ar: "في 1 مللي ثانية بتصفير كاش الذاكرة" },
      { en: "Never cleanly because 1% error stays permanently valid below 100%", ar: "لا تنفد أبداً ما دامت النسبة أقل من 100%" }
    ],
    explanation: { en: "Burning budget at 10x allowable average consumes 30 days' allowance in 30 / 10 = 3 days (or 2% of month in ~1.4 hours).", ar: "الحرق بعشرة أضعاف المعدل المسموح يلتهم رصيد الثلاثين يوماً في 3 أيام فقط؛ لذا تستدعي هذه القفزة تنبيهاً فورياً." }
  },
  {
    id: "S3Q-205", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Blameless Postmortems", subtopic: "Systemic Guardrails", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Why do elite engineering organizations run **Blameless Postmortems** after severe production outages?", ar: "لماذا تعتمد المؤسسات الهندسية الناضجة **مراجعات الحوادث الخالية من اللوم (Blameless Postmortems)** بعد الأعطال الكبرى؟" },
    correct: { en: "Human honesty exposes broken tooling/guardrails so systems get fixed", ar: "تشجع الصراحة التامة لكشف فجوات الأدوات والضوابط ومنع تكرار الخطأ بنيوياً" },
    distractors: [
      { en: "To bypass writing real automated tests and monitoring telemetry logs", ar: "لتجنب كتابة اختبارات آلية أو تتبع مقاييس الأداء لاحقاً" },
      { en: "To delete Git commit author metadata quietly after bad hotfixes", ar: "لمحو أسماء مؤلفي التعديلات من سجل Git بعد أي خطأ" },
      { en: "To avoid communicating status updates openly with enterprise clients", ar: "لتفادي إخبار العملاء بحدوث انقطاع في الخدمة" }
    ],
    explanation: { en: "If firing or shaming an engineer awaits a mistake, people hide errors; fixing the missing safety check (e.g., staging lock/flag) fixes it forever.", ar: "معاقبة الأفراد تدفع لإخفاء المعلومات، بينما تحسين الحماية والاختبارات يمنع وقوع الخطأ من أي مهندس مستقبلاً." }
  },
  {
    id: "S3Q-206", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Telemetry Pillars", subtopic: "Trace Correlation", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "In microservice outages, how do **Distributed Tracing (`traceparent`)** IDs connect logs across 5 backend services?", ar: "في أعطال الخدمات المصغرة، كيف يربط **التتبع الموزع (`traceparent`)** سجلات خمس خدمات مختلفة لطلب واحد؟" },
    correct: { en: "Propagates one shared Trace ID through every hop to stitch the latency timeline", ar: "يمرر معرف تتبع واحداً عبر كل الخدمات لجمع خط الزمن ومعرفة أين تركز الكمون" },
    distractors: [
      { en: "Replaces structured JSON logs strictly with binary core dumps", ar: "يستبدل السجلات النصية بملفات انهيار ثنائية غير مقروءة" },
      { en: "Encrypts local SSD sectors cleanly using per-hour TLS rotation", ar: "يشفر قطاعات القرص بمفاتيح تتبدل كل ساعة" },
      { en: "Halts downstream queues whenever metrics report under 100 RPS", ar: "يوقف طوابير الرسائل إذا قل الضغط عن 100 طلب بالثانية" }
    ],
    explanation: { en: "Without a propagated Trace ID, correlating errors across asynchronous queues and microservices requires guessing timestamps blindly.", ar: "بدون معرف التتبع الموحد يستحيل عملياً ربط سطر خطأ في خدمة الدفع بالطلب الأصلي في بوابة الدخول." }
  },
  {
    id: "S3Q-207", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Lehman's Laws", subtopic: "Increasing Complexity", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "What does Lehman's Law of **Increasing Complexity** warn happens to long-lived production code without active refactoring?", ar: "ماذا يحذر قانون ليمان **لتزايد التعقيد (Increasing Complexity)** من حدوثه للأنظمة الحية إذا أُهملت إعادة الهيكلة؟" },
    correct: { en: "Accumulates patches that rot structure, slowing future edits exponentially", ar: "تتراكم الترقيعات فتتآكل البنية وتصبح الإضافات اللاحقة أبطأ وأكثر خطورة" },
    distractors: [
      { en: "Old unused classes disappear cleanly out of Git folders automatically", ar: "تختفي الفئات المهملة تلقائياً من مستودع Git بمرور الوقت" },
      { en: "Unit test suites gain extra code coverage magically each month", ar: "تزداد تغطية الاختبارات تلقائياً كل شهر دون كتابة اختبارات" },
      { en: "Database indexes rebalance themselves into constant O(1) heaps", ar: "تعيد فهارس القاعدة ترتيب نفسها في زمن O(1) ذاتياً" }
    ],
    explanation: { en: "Software entropy climbs as quick fixes layer on top of quick fixes unless engineers invest continuously in structural cleanup.", ar: "تراكم الإصلاحات السريعة يضخّم الفوضى المعمارية ما لم يواكبه تنظيف مستمر وحماية بالاختبارات." }
  },
  {
    id: "S3Q-208", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Tail Latency", subtopic: "Average vs P99", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "Why does checking strictly **Mean/Average** response time mask severe production bugs hurting real users?", ar: "لماذا تخفي متابعة **المتوسط الحسابي** فقط لزمن الاستجابة أعطالاً حقيقية مؤلمة للمستخدمين؟" },
    correct: { en: "99 fast cache hits hide 1 excruciating 12-second tail timeout (P99)", ar: "99 استجابة كاش سريعة تخفي في المتوسط طلبًا بطيئًا يستغرق 12 ثانية عند P99" },
    distractors: [
      { en: "Because CPU registers calculate averages purely over hexadecimal keys", ar: "لأن المعالجات تحسب المتوسطات على القيم الست عشرية فقط" },
      { en: "Because P99 telemetry converts HTTP errors cleanly back into 200 OKs", ar: "لأن مقاييس P99 تحول أخطاء الشبكة إلى ردود سليمة تلقائياً" },
      { en: "Because databases ignore WHERE predicates whenever averages stabilize", ar: "لأن قواعد البيانات تتجاهل شروط البحث عند استقرار المتوسط" }
    ],
    explanation: { en: "On high-traffic platforms, even a 1% P99 stall ruins thousands of customer sessions every hour cleanly obscured by a pretty 35 ms mean!", ar: "1% من مليون طلب يساوي 10 آلاف مستخدم غاضب يومياً حتى لو بدا المتوسط العام 35 مللي ثانية!" }
  },
  {
    id: "S3Q-209", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Legacy Safety", subtopic: "Characterization Tests", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "Before refactoring an undocumented tangled legacy billing function lacking unit tests, what must you write FIRST?", ar: "قبل البدء في إعادة هيكلة دالة حسابات قديمة معقدة لا تملك أي اختبارات، ما أول خطوة آمنة؟" },
    correct: { en: "Characterization Tests locking existing observable outputs cleanly", ar: "اختبارات توصيف (Characterization Tests) تثبّت السلوك والمخرجات الحالية كما هي" },
    distractors: [
      { en: "Delete every confusing helper branch permanently in one commit", ar: "حذف جميع الفروع المربكة دفعة واحدة في التزام أولي" },
      { en: "Merge feature edits directly alongside structural renaming diffs", ar: "خلط تغيير سلوك الميزات الجديدة مع إعادة الهيكلة في نفس الطلب" },
      { en: "Turn off production error alerts silently while deploying tweaks", ar: "إطفاء تنبيهات الأخطاء الإنتاجية مؤقتاً أثناء نشر التعديلات" }
    ],
    explanation: { en: "Characterization tests record exact current inputs/outputs (even quirks!) so structural cleanup never alters behavior unintentionally.", ar: "اختبارات التوصيف تعمل كصندوق أمان: أي تعديل هيكلي يغيّر مخرجاً حالياً يُكتشف فوراً قبل خروجه للإنتاج." }
  },
  {
    id: "S3Q-210", unitId: "unit-se-maintenance-evolution", sessionId: "sess-se-maint-slos-techdebt-audit",
    domain: "Software Engineering", topic: "Maintenance Modes", subtopic: "Preventive vs Adaptive", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Upgrading a backend framework specifically to comply with a newly released Postgres major engine version exemplifies which maintenance category?", ar: "تحديث إطار العمل ليتوافق مع إصدار رئيسي جديد من PostgreSQL أو نظام التشغيل يمثّل أي نوع صيانة؟" },
    correct: { en: "Adaptive Maintenance", ar: "الصيانة التكيفية (Adaptive Maintenance)" },
    distractors: [
      { en: "Corrective Maintenance fixing live null crash defects", ar: "الصيانة التصحيحية لإصلاح عطل انهيار فعلي" },
      { en: "Gold-Plating scope bloat violating WBS baseline agreements", ar: "تذهيب النطاق المخالف لاتفاق خط الأساس" },
      { en: "Emergency rollback canceling recent production PRs", ar: "التراجع الطارئ لإلغاء نشر حديث فاشل" }
    ],
    explanation: { en: "Corrective fixes bugs; Adaptive keeps software compatible with shifting OS/cloud/DB environments; Perfective improves perf/features; Preventive removes tech debt.", ar: "التكيفية تواكب تغير البيئة المحيطة من أنظمة وواجهات وقواعد، بينما التصحيحية تعالج العلل والتحسينية تطوّر الأداء." }
  },

  // 22. unit-pm-initiation-scope | sess-pm-scope-baseline-ccb (S3Q-211 .. S3Q-220)
  {
    id: "S3Q-211", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Scope Governance", subtopic: "Scope Baseline Trio", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Which three approved artifacts form the official **Project Scope Baseline**?", ar: "ما العناصر الثلاثة المعتمدة التي تشكل **خط أساس النطاق الرسمي (Scope Baseline)** للمشروع؟" },
    correct: { en: "Project Scope Statement, WBS, and WBS Dictionary", ar: "بيان النطاق وهيكل تفكيك العمل WBS وقاموس WBS" },
    distractors: [
      { en: "Daily Slack chat messages, CSS layouts, and git reflog snapshots", ar: "محادثات Slack اليومية وملفات التنسيق وسجلات git" },
      { en: "Individual unit test mocks, Dockerfiles, and RAID 5 parities", ar: "مقلدات الاختبار وملفات الحاويات وبتات تكافؤ الأقراص" },
      { en: "Monthly developer bonus spreadsheets and unverified vendor bids", ar: "جداول مكافآت الموظفين وعروض الأسعار غير المعتمدة" }
    ],
    explanation: { en: "The Scope Statement defines boundaries/exclusions, WBS decomposes deliverables 100%, and WBS Dictionary details work package specs/acceptance.", ar: "يحدد البيان الحدود والمستبعدات، ويفصل WBS المخرجات كاملة، ويشرح القاموس تفاصيل كل حزمة وقبولها." }
  },
  {
    id: "S3Q-212", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Change Control", subtopic: "CCB Function", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "When an executive requests a new unbudgeted dashboard widget in Week 4, what is the role of the **Change Control Board (CCB)**?", ar: "إذا طلب مدير تنفيذي إضافة أداة جديدة غير ممولة في الأسبوع الرابع، ما دور **لجنة التحكم بالتغيير (CCB)**؟" },
    correct: { en: "Review quantified time/budget/risk impact and approve, swap, or defer cleanly", ar: "مراجعة الأثر الزمني والمالي والمخاطر ثم إما الاعتماد بتمويل أو المبادلة أو التأجيل" },
    distractors: [
      { en: "Force engineers into unpaid overtime while concealing schedule drift", ar: "إجبار المهندسين على العمل الإضافي دون تسجيل تغير في الجدول" },
      { en: "Bypass QA regression testing so UI ships faster silently on Friday", ar: "إلغاء اختبارات الجودة لضمان النشر السريع قبل العطلة" },
      { en: "Delete finalized WBS exclusions directly without notifying the Sponsor", ar: "حذف قائمة المستبعدات خفية دون علم الراعي الممول" }
    ],
    explanation: { en: "CCB preserves Iron Triangle honesty: extra scope either receives budget/time, trades out equal scope, or waits until v2.", ar: "تصون CCB صدق مثلث القيود: أي إضافة تدخل فقط بمقابل زمني أو مالي أو باستبدال ميزة أخرى." }
  },
  {
    id: "S3Q-213", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Scope Protection", subtopic: "Exclusions Value", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Why does writing explicit **Out-of-Scope / Exclusions** inside the Scope Statement save major conflict at project sign-off?", ar: "لماذا يمنع تدوين **قائمة المستبعدات (Exclusions)** صراحة في بيان النطاق نزاعات كبرى يوم التسليم؟" },
    correct: { en: "Clarifies upfront what clients won't receive in v1, eliminating false assumptions", ar: "يوضح مبكراً ما لن يغطيه الإصدار الأول ويقضي على الافتراضات الوهمية" },
    distractors: [
      { en: "Compresses WBS hierarchy structures cleanly under one database node", ar: "يضغط شجرة WBS بأكملها داخل جدول واحد بقاعدة البيانات" },
      { en: "Allows team members to ignore agreed Definition of Done tests safely", ar: "يسمح للفريق بتجاهل شروط القبول والتعريف المتفق عليه" },
      { en: "Converts variable Kanban WIP buffers into infinite work piles", ar: "يحول حدود Kanban إلى طوابير مفتوحة بلا قيود" }
    ],
    explanation: { en: "Unwritten assumptions always clash at delivery; explicitly listing what is Phase 2 locks mutual clarity from Day 1.", ar: "ما لا يُكتب صراحةً أنه مستبعد يفترضه بعض الأطراف ضمنياً داخل العقد؛ فكتابتها تحمي الجميع." }
  },
  {
    id: "S3Q-214", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Scope vs Quality", subtopic: "Process Sequencing", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Why must internal **Control Quality** happen BEFORE external **Validate Scope**?", ar: "لماذا يجب تنفيذ **ضبط الجودة الداخلي (Control Quality)** قبل **التحقق من النطاق (Validate Scope)** مع العميل؟" },
    correct: { en: "Delivers internally verified bug-free artifacts cleanly to clients for sign-off", ar: "لتسليم مخرجات مختبرة وسليمة للعميل عند جلسة القبول الرسمي بدل عرض أخطاء محرجة" },
    distractors: [
      { en: "Because clients run automated compiler linters prior to engineering devs", ar: "لأن العملاء يشغلون أدوات فحص الشيفرة قبل المطورين" },
      { en: "Because Validate Scope deletes staging PostgreSQL databases afterward", ar: "لأن جلسة التحقق تمحو قاعدة التجربة فوراً بعد الاجتماع" },
      { en: "Because Control Quality measures only PERT optimistic variance formulas", ar: "لأن ضبط الجودة يحسب فقط تباين التقديرات المتفائلة" }
    ],
    explanation: { en: "Showing buggy unverified builds at acceptance ruins stakeholder confidence; internal QA verifies correctness first.", ar: "عرض عمل مليء بالعيوب للراعي يهز الثقة؛ التأكد الداخلي أولاً يسهّل الحصول على توقيع التسليم." }
  },
  {
    id: "S3Q-215", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Gold Plating vs Scope Creep", subtopic: "Root Distinction", difficulty: "medium", type: "scenario", slotIndex: 0,
    question: { en: "A developer builds an unrequested 3D avatar physics animation to delight users, slipping auth work by 3 days. Which anti-pattern occurred?", ar: "أضاف مطور حركة 3D غير مطلوبة على الأفاتار لإبهار المستخدمين فتأخرت مهام المصادقة 3 أيام. ما اسم هذه المشكلة؟" },
    correct: { en: "Gold Plating - extra unrequested internal tweaks harming core baseline", ar: "التذهيب (Gold Plating): إضافات داخلية غير مطلوبة تستنزف الوقت والميزانية" },
    distractors: [
      { en: "Clean Value Engineering cutting essential security bugs rapidly", ar: "هندسة قيمة نظيفة تختصر الثغرات الأمنية بسرعة" },
      { en: "Strict Change Control Board sign-off honoring customer contracts", ar: "موافقة رسمية من لجنة التحكم بالتغيير CCB" },
      { en: "Resource Smoothing adjusting non-critical tasks strictly within Float", ar: "تنعيم الموارد داخل الفائض الزمني المتاح فقط" }
    ],
    explanation: { en: "Scope Creep usually arrives externally from unapproved stakeholder asks; Gold Plating comes internally from well-meaning devs adding unapproved polish!", ar: "زحف النطاق يأتي غالباً من طلبات عملاء غير موثقة، أما التذهيب فينبع من داخل الفريق بإضافة تجميلات لم يطلبها أحد." }
  },
  {
    id: "S3Q-216", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "WBS Design", subtopic: "100% Rule", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "According to the **WBS 100% Rule**, what happens if a team builds only feature boxes in WBS and forgets **QA + DevOps + PM coordination**?", ar: "بحسب **قاعدة 100% في هيكل WBS**، ماذا يحدث إذا ضمّ الهيكل الميزات البرمجية فقط ونسي مهام **الاختبار والنشر والإدارة**؟" },
    correct: { en: "Violates 100% totality and silently under-budgets true project effort", ar: "يخالف القاعدة ويؤدي لتقدير ناقص يفشل في استيعاب الجهد الحقيقي للتسليم" },
    distractors: [
      { en: "Compresses Critical Path durations artificially to zero days cleanly", ar: "يختصر مدة المسار الحرج واقعياً إلى الصفر" },
      { en: "Triggers instant automated sponsor bonus disbursement automatically", ar: "يصرف مكافآت الإنجاز تلقائياً فور التخطيط" },
      { en: "Replaces unit tests cleanly inside all frontend React components", ar: "يغني عن كتابة الاختبارات في الواجهات الأمامية" }
    ],
    explanation: { en: "WBS must cover 100% of BOTH product deliverables AND essential management, QA, security, and rollout work packages.", ar: "يجب أن يشمل WBS نسبة 100% من العمل: المنتج إضافة لاختبارات القبول والترحيل والإدارة، وإلا ظهرت مفاجآت التأخير." }
  },
  {
    id: "S3Q-217", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Project Governance", subtopic: "Sponsor vs PM", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Who authorizes initial project funding, signs the Charter, and resolves cross-department organizational escalations?", ar: "من يملك صلاحية اعتماد الميزانية وتوقيع ميثاق المشروع وحل التضاربات الإدارية العليا بين الأقسام؟" },
    correct: { en: "The Project Sponsor", ar: "راعي المشروع (Project Sponsor)" },
    distractors: [
      { en: "The automated GitHub CI build workflow runner cleanly", ar: "مشغّل البناء الآلي داخل GitHub Actions" },
      { en: "An entry-level QA intern triaging minor layout typos", ar: "متدرب فحص الجودة المسؤول عن الأخطاء البسيطة" },
      { en: "External vendor hosting sales agents outside the company", ar: "مندوب المبيعات لدى مزود الاستضافة الخارجي" }
    ],
    explanation: { en: "The Sponsor owns the business case & money; the PM owns day-to-day execution, tracking, and risk escalation up to the Sponsor.", ar: "يرعى الـ Sponsor المشروع مالياً ويحمي صلاحياته مؤسسياً، بينما يدير الـ PM التنفيذ والجدول اليومي." }
  },
  {
    id: "S3Q-218", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "WBS Dictionary", subtopic: "Work Package Specs", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "What practical information lives inside the **WBS Dictionary** that does NOT fit on tiny visual boxes of the WBS diagram?", ar: "ما التفاصيل العملية التي يضمها **قاموس WBS** ولا تتسع لها مربعات الرسم الشجري المختصر؟" },
    correct: { en: "Included details, explicit exclusions, owner, milestones & acceptance rules", ar: "وصف الحزمة، والمستبعدات الدقيقة، والمسؤول، ومعايير القبول والتكلفة التقديرية" },
    distractors: [
      { en: "Compiled C++ bytecode assembly instructions per individual variable", ar: "تعليمات لغة الآلة المترجمة لكل متغير برمجي" },
      { en: "Production database user passwords stored completely unhashed", ar: "كلمات مرور مستخدمي قاعدة البيانات بدون تشفير" },
      { en: "Random stakeholder guesses made after final postmortem audit closes", ar: "تخمينات عشوائية تُكتب بعد إغلاق المشروع نهائياً" }
    ],
    explanation: { en: "The WBS diagram shows hierarchy clearly, while the paired WBS Dictionary nails unambiguous acceptance specs per leaf package.", ar: "الرسم يعطي النظرة الشاملة، والقاموس يوضح لكل ورقة عمل ما بداخلها وما خارجها وكيف تُقبل رسمياً." }
  },
  {
    id: "S3Q-219", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Triple Constraint", subtopic: "Iron Triangle Trade", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "According to the Iron Triangle, if Sponsor insists on **+30% Scope** cleanly while keeping **Deadline & Budget strictly fixed**, what inevitably suffers?", ar: "وفق مثلث القيود، إذا أصر الراعي على **زيادة النطاق 30%** مع إبقاء **الوقت والميزانية ثابتين تماماً**، ما الذي ينهار حتمياً؟" },
    correct: { en: "Internal & external Quality collapses cleanly under rushed shortcuts", ar: "الجودة الداخلية والخارجية (كثرة الأخطاء والديون التقنية تحت الضغط)" },
    distractors: [
      { en: "Quality doubles simultaneously thanks to longer unpaid weekend shifts", ar: "تتضاعف الجودة تلقائياً مع زيادة ساعات السهر غير المخططة" },
      { en: "Hardware servers run SQL commits at faster gigahertz clocks cleanly", ar: "تزداد سرعة معالجات الخوادم تلقائياً لاستيعاب الإضافات" },
      { en: "Remaining project scope shrinks backwards cleanly to match budgets", ar: "ينكمش النطاق المتبقي من تلقاء نفسه لمطابقة الميزانية" }
    ],
    explanation: { en: "Quality sits at the center of Scope, Time, and Cost; pulling Scope outward without flexing Time or Cost breaks quality instantly.", ar: "الجودة هي قلب المثلث؛ تمديد أي ضلع دون تعديل الآخرين يضرب الجودة واستقرار الإطلاق فوراً." }
  },
  {
    id: "S3Q-220", unitId: "unit-pm-initiation-scope", sessionId: "sess-pm-scope-baseline-ccb",
    domain: "Project Management", topic: "Scope Verification", subtopic: "Formal Sign-off", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "What milestone triggers the transition from active build/QA delivery into official Milestone Acceptance during **Validate Scope**?", ar: "ما الإجراء الفعلي الذي يحسم انتقال المخرج من البناء والاختبار إلى القبول النهائي في **Validate Scope**؟" },
    correct: { en: "Sponsor / client confirms deliverables meet criteria and signs acceptance", ar: "مراجعة الراعي أو العميل للمخرج العامل وتوقيع الموافقة الرسمية طبقاً للمعايير" },
    distractors: [
      { en: "Developers merge their local branches silently Friday at midnight", ar: "دمج المطورين فروعهم المحلية صامتاً في منتصف الليل" },
      { en: "Static linters warn zero trailing spaces exist in Markdown templates", ar: "خلو ملفات Markdown من المسافات الزائدة في الفحص الآلي" },
      { en: "Monitoring tools scale Kubernetes replicas down cleanly to zero", ar: "خفض عدد نسخ الحاويات في الخادم إلى الصفر تلقائياً" }
    ],
    explanation: { en: "Formal documented acceptance freezes completed scope cleanly, unlocks milestone payments, and feeds directly into Project Closure.", ar: "التوقيع الموثق يحسم تسليم المرحلة قانونياً ومالياً ويمنع استمرار التعديلات اللانهائية على المراحل المنجزة." }
  },

  // 23. unit-pm-estimation-scheduling | sess-pm-evm-resource-leveling (S3Q-221 .. S3Q-230)
  {
    id: "S3Q-221", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Resource Constraints", subtopic: "Leveling vs Smoothing", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "How does **Resource Leveling** differ clearly from **Resource Smoothing** on a critical-path schedule?", ar: "ما الفارق الجوهري بين **تسوية الموارد (Resource Leveling)** و**تنعيم الموارد (Resource Smoothing)**؟" },
    correct: { en: "Leveling resolves overallocations even if it shifts the Critical Path end date", ar: "التسوية تحل تعارض الأشخاص حتى لو أدت لتأخير موعد نهاية المشروع؛ أما التنعيم فيبقى ضمن الفائض" },
    distractors: [
      { en: "Smoothing freely extends launch deadlines across unbudgeted extra years", ar: "التنعيم يمدد موعد الإطلاق بحرية لسنوات إضافية غير ممولة" },
      { en: "Leveling doubles staff overtime permanently inside PERT risk logs", ar: "التسوية تفرض عملاً إضافياً دائماً داخل سجلات المخاطر" },
      { en: "Both require deleting half of WBS scope tasks prior to estimation", ar: "كلاهما يتطلب حذف نصف مهام WBS قبل جدولة المشروع" }
    ],
    explanation: { en: "Smoothing stays inside existing Total Float so end date never slips; Leveling fixes impossible specialist collisions even when finish date extends.", ar: "التنعيم مقيد بالموعد النهائي (يتحرك ضمن Float فقط)، بينما تفرض التسوية جدولاً واقعياً ولو تأخر التسليم." }
  },
  {
    id: "S3Q-222", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Earned Value", subtopic: "CPI Interpretation", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "In Earned Value Management (EVM), what does **CPI = 0.80** (`EV / AC = 0.80`) signal about budget health?", ar: "في إدارة القيمة المكتسبة (EVM)، على ماذا يدل مؤشر **CPI = 0.80** (`EV / AC`) بخصوص صحة الميزانية؟" },
    correct: { en: "Over budget: earning only $0.80 of completed value per $1 spent", ar: "تجاوز الميزانية: كل 1 دولار مُنفق ينتج ما قيمته 0.80 دولار فقط من الإنجاز" },
    distractors: [
      { en: "Under budget cleanly saving 20% surplus cash for profit margins", ar: "تحت الميزانية مع توفير 20% فائض نقدي صافي للربح" },
      { en: "Ahead of planned deadline by exactly eighty percent sprint progress", ar: "متقدم زمنياً على الموعد بنسبة 80% كاملة" },
      { en: "Zero defects escaped cleanly during automated QA staging pipelines", ar: "عدم تسرب أي أخطاء برمجية نحو البيئة الإنتاجية" }
    ],
    explanation: { en: "Whenever CPI < 1.0, actual expenditures exceed earned progress value; at CPI=0.80, forecasted final cost climbs +25% above baseline (`BAC / 0.8`).", ar: "أي قيمة للمؤشر أقل من 1 تعني تدهوراً؛ فمقابل كل دولار يدفع المشروع يكتسب قيمة 80 سنتاً فقط." }
  },
  {
    id: "S3Q-223", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "EVM Calculations", subtopic: "SPI Formula", difficulty: "medium", type: "code-trace", slotIndex: 0,
    question: { en: "At Week 5, Planned Value (`PV`) = **$60,000**, Earned Value (`EV`) = **$45,000**, and Actual Cost (`AC`) = **$45,000**. What are `SPI` and `CPI`?", ar: "في الأسبوع الخامس: القيمة المخططة `PV = 60,000`، والقيمة المكتسبة `EV = 45,000`، والتكلفة الفعلية `AC = 45,000`. كم يساوي `SPI` و`CPI`؟" },
    correct: { en: "SPI = 0.75 (behind schedule) and CPI = 1.00 (on budget)", ar: "SPI = 0.75 (متأخر زمنياً) و CPI = 1.00 (مطابق لتكلفة الإنجاز)" },
    distractors: [
      { en: "SPI = 1.33 ahead cleanly and CPI = 0.75 overspending", ar: "SPI = 1.33 متقدم زمنياً وCPI = 0.75 متجاوز للميزانية" },
      { en: "SPI = 1.00 on deadline and CPI = 0.75 burning extra funds", ar: "SPI = 1.00 منضبط وCPI = 0.75 يهدر الميزانية" },
      { en: "Both equal zero because project work hasn't hit 100% done", ar: "كلاهما صفر لأن المشروع لم يكتمل 100% بعد" }
    ],
    explanation: { en: "SPI = EV/PV = 45k/60k = 0.75 (behind schedule!). CPI = EV/AC = 45k/45k = 1.00 (spending matches what's built, simply moving too slowly).", ar: "قيمة `SPI = 45/60 = 0.75` تفضح تأخراً زمنياً رغم أن إنفاق كل دولار حقق مقابله المخطط (`CPI = 1.0`)." }
  },
  {
    id: "S3Q-224", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Cost Forecasting", subtopic: "EAC Projection", difficulty: "hard", type: "code-trace", slotIndex: 1,
    question: { en: "With total original Budget At Completion (`BAC`) = **$120,000** and current cost index `CPI = 0.75`, what is the realistic Estimate At Completion (`EAC = BAC / CPI`)?", ar: "بميزانية أصلية `BAC = 120,000` ومؤشر أداء تكلفة حالي `CPI = 0.75`، ما التكلفة الكلية المتوقعة عند الإتمام `EAC = BAC / CPI`؟" },
    correct: { en: "$160,000 (+$40,000 projected overrun)", ar: "$160,000 (بزيادة متوقعة قدرها $40,000 فوق الميزانية)" },
    distractors: [
      { en: "$90,000 delivering $30k surplus cash effortlessly back to Sponsors", ar: "$90,000 بتوفير فائض 30 ألف دولار للراعي تلقائياً" },
      { en: "$120,000 remaining magically immune to current spending efficiency", ar: "$120,000 ثابتة دون تأثر بانخفاض كفاءة الإنفاق الحالية" },
      { en: "$480,000 multiplying original total budget linearly by four", ar: "$480,000 بضرب الميزانية الأصلية في أربعة" }
    ],
    explanation: { en: "120,000 / 0.75 = 160,000! Without corrective scope or efficiency changes, historical cost drift escalates final spend cleanly.", ar: "بقسمة `120,000 / 0.75` نحصل على `160,000`؛ وهذا يمنح الإدارة إنذاراً مبكراً لتعديل المسار." }
  },
  {
    id: "S3Q-225", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "EVM Fallacy", subtopic: "Ignoring Earned Value", difficulty: "easy", type: "scenario", slotIndex: 2,
    question: { en: "Why does checking strictly `'50% budget spent at week 5 of 10 = On Track'` dangerously mislead project sponsors?", ar: "لماذا يعد الاكتفاء بتقرير `'أنفقنا 50% من الميزانية في منتصف الوقت = نحن على المسار الصحيح'` مضللاً وخطراً؟" },
    correct: { en: "Ignores Earned Value: you may have burned 50% cash for only 20% real output", ar: "يتجاهل القيمة المكتسبة EV: فقد تكون صرفت 50% من المال على 20% فقط من الإنجاز" },
    distractors: [
      { en: "Because financial budgets auto-refill every Friday cleanly under Agile sprints", ar: "لأن الميزانيات المالية تتجدد تلقائياً كل أسبوع في أسلوب Agile" },
      { en: "Because WBS tasks consume zero developer hours during initial planning weeks", ar: "لأن مهام WBS لا تستهلك أي ساعات عمل في النصف الأول" },
      { en: "Because actual spending metrics remain secret even from executive Sponsors", ar: "لأن أرقام الإنفاق الفعلي تظل سرية حتى بعد إغلاق المشروع" }
    ],
    explanation: { en: "Comparing Planned Cash vs Actual Cash alone blinds leaders to actual completed scope (`EV`), hiding silent disasters until money runs out.", ar: "مقارنة المنفق بالمخطط المالي فقط تخفي تأخر الإنجاز الحقيقي حتى ينفد المال والمشروع لم ينتهِ." }
  },
  {
    id: "S3Q-226", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Schedule Compression", subtopic: "Crashing vs Fast Tracking", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Which schedule recovery choice **adds financial cost/resources** rather than **overlapping sequential dependencies**?", ar: "أي أسلوب لضغط الجدول الزمني **يزيد التكلفة بإضافة موارد** على المسار الحرج بدلاً من **تشغيل المراحل المتتالية بالتوازي**؟" },
    correct: { en: "Crashing (adding cost/headcount to critical tasks)", ar: "الضغط بالإمكانيات (Crashing): إضافة موارد أو تكلفة لتسريع مهام المسار الحرج" },
    distractors: [
      { en: "Fast Tracking running tests blindly before coding stabilizes", ar: "المسار السريع (Fast Tracking) بتشغيل مراحل متتابعة معاً" },
      { en: "Deleting Acceptance Criteria from WBS Dictionaries silently", ar: "حذف معايير القبول من قاموس WBS بصمت" },
      { en: "Zero-Float Resource Smoothing across late milestones", ar: "تنعيم الموارد المتأخرة مع إبقاء الصفر فائضاً" }
    ],
    explanation: { en: "Crashing trades higher Money for faster Critical Path tasks; Fast Tracking overlaps tasks in parallel risking costly rework!", ar: "يقايض Crashing المال بالوقت عبر زيادة الموارد على المهام الحرجة، بينما يجازف Fast Tracking بإعادة العمل من التداخل." }
  },
  {
    id: "S3Q-227", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Three-Point PERT", subtopic: "Beta Formula", difficulty: "easy", type: "code-trace", slotIndex: 0,
    question: { en: "For an API migration estimated Optimistic = **4d**, Most Likely = **7d**, Pessimistic = **16d**, what is PERT expected duration `(O + 4M + P) / 6`?", ar: "لتقدير ترحيل API بقيم: متفائل = 4 أيام، مرجح = 7 أيام، متشائم = 16 يوماً، كم يبلغ متوسط PERT وفق `(O + 4M + P) / 6`؟" },
    correct: { en: "8 days ((4 + 28 + 16) / 6)", ar: "8 أيام ((4 + 28 + 16) / 6)" },
    distractors: [
      { en: "9 days ignoring weighting heavily on Most Likely estimates", ar: "9 أيام بتساوي الأوزان وإهمال ثقل الاحتمال المرجح" },
      { en: "4 days picking purely best-case optimistic assumptions cleanly", ar: "4 أيام باعتماد التقدير المتفائل المثالي وحده" },
      { en: "16 days padding every single sprint conservatively cleanly", ar: "16 يوماً باعتماد أسوأ تقدير متشائم دوماً" }
    ],
    explanation: { en: "(4 + 4*7 + 16) / 6 = 48 / 6 = 8 days, pulling weight naturally toward realistic tail delays.", ar: "المعادلة تعطي وزناً أربع مرات للقيمة المرجحة مع مراعاة ذيل التأخير المتشائم فتعطي 8 أيام." }
  },
  {
    id: "S3Q-228", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Reserves", subtopic: "Contingency vs Management", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "How does **Contingency Reserve** authority differ from **Management Reserve**?", ar: "كيف تختلف صلاحية التصرف في **احتياطي الطوارئ (Contingency)** عن **احتياطي الإدارة (Management Reserve)**؟" },
    correct: { en: "PM spends Contingency for known-unknown risks; Sponsor controls Management", ar: "يدير مدير المشروع احتياطي الطوارئ للمخاطر المتوقعة؛ بينما يحتاج احتياطي الإدارة لموافقة الراعي" },
    distractors: [
      { en: "Contingency stays excluded from total project funding approvals", ar: "يظل احتياطي الطوارئ مستبعداً من التمويل والتكلفة المرجعية" },
      { en: "Management Reserve pays for scheduled weekly Friday lunches automatically", ar: "يُصرف احتياطي الإدارة تلقائياً للمكافآت الأسبوعية الصغيرة" },
      { en: "Engineers freely redirect Management Reserve without executive CCB review", ar: "ينفق المطورون احتياطي الإدارة بحرية دون مراجعة اللجنة العليا" }
    ],
    explanation: { en: "Contingency sits inside Cost Baseline for identified Risk Register items; Management sits outside baseline requiring formal approval for unknown-unknown shocks.", ar: "احتياطي الطوارئ جزء من خط الأساس لمخاطر مسجلة مسبقاً، أما احتياطي الإدارة فيحفظ للمفاجآت غير المتوقعة ويعتمد من الإدارة العليا." }
  },
  {
    id: "S3Q-229", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Critical Path Integrity", subtopic: "Zero Float Rule", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "If a task on your project network has **Total Float = 0**, what happens when it slips by **2 days**?", ar: "إذا كانت إحدى المهام تملك **فائضاً زمنياً كلياً = 0** وتأخرت يومين، فما الأثر الفوري؟" },
    correct: { en: "Project final completion date slips cleanly by at least 2 days", ar: "يتأخر تاريخ انتهاء المشروع النهائي يومين كاملين على الأقل" },
    distractors: [
      { en: "Subsequent off-critical tasks absorb the lag effortlessly inside buffers", ar: "تمتص المهام غير الحرجة هذا التأخير دون أي مساس بالموعد" },
      { en: "Earned Value CPI jumps upward immediately above 1.50 automatically", ar: "يقفز مؤشر كفاءة التكلفة تلقائياً فوق 1.50" },
      { en: "Hardware servers schedule critical tasks twice per parallel core", ar: "تشغّل الخوادم المهمة مرتين على الأنوية بالتوازي" }
    ],
    explanation: { en: "Zero Total Float defines the Critical Path: zero buffer exists before delaying the whole project completion milestone!", ar: "انعدام الفائض هو تعريف المسار الحرج؛ أي تأخير عليه يُرحّل موعد التسليم مباشرة بنفس المقدار." }
  },
  {
    id: "S3Q-230", unitId: "unit-pm-estimation-scheduling", sessionId: "sess-pm-evm-resource-leveling",
    domain: "Project Management", topic: "Baseline Integrity", subtopic: "When to Re-Baseline", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "When is updating (`re-baselining`) an approved Cost or Schedule Baseline legitimately allowed?", ar: "متى يُسمح رسمياً بإعادة ضبط (`Re-Baselining`) خط أساس الجدول أو التكلفة المعتمد؟" },
    correct: { en: "Only after formal CCB approval of major scope shifts, never to hide slippage", ar: "فقط بقرار رسمي من CCB عند تغيير جوهري في النطاق، وليس لإخفاء التأخير وتجميل المؤشرات" },
    distractors: [
      { en: "Every Friday afternoon automatically so SPI and CPI stay at 1.00 always", ar: "تلقائياً كل جمعة كي يبدو مؤشرا SPI وCPI دائماً عند 1.00" },
      { en: "Whenever any single developer underestimates a 2-hour CSS styling task", ar: "كلما أخطأ مطور واحد في تقدير مهمة تنسيق بسيطة لساعتين" },
      { en: "Before writing a Charter or defining any stakeholder WBS boundaries", ar: "قبل كتابة ميثاق المشروع وتحديد حدود النطاق أصلاً" }
    ],
    explanation: { en: "Resetting baselines frequently erases learning and camouflages real variances; re-baseline solely via governed change orders.", ar: "إعادة الضبط المتكررة تزوّر الأداء وتخفي الفجوات؛ لا تُعدّل الخط المرجعي إلا بتغيير معتمد من لجنة CCB." }
  },

  // 24. unit-pm-kanban-metrics | sess-pm-sle-monte-carlo-review (S3Q-231 .. S3Q-240)
  {
    id: "S3Q-231", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Delivery Forecasting", subtopic: "85th Percentile SLE", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Why does promising delivery expectations using **85th-percentile SLE** (`85% finish <= 6 days`) beat quoting mean averages (`avg = 4.2 days`)?", ar: "لماذا يتفوق استخدام **المئين 85 (SLE)** (`85% ينجزون خلال <= 6 أيام`) على إعطاء وعود بالمتوسط الحسابي البسيط؟" },
    correct: { en: "Captures skewed outlier tails honestly instead of misleading with average claims", ar: "يعكس ذيول التأخير غير المتماثلة بصدق ولا يضلل العملاء بمتوسط تخلفه معظم المهام الصعبة" },
    distractors: [
      { en: "Forces WIP caps to double upward cleanly whenever slow tasks stall", ar: "يجبر حدود WIP على التضاعف تلقائياً كلما تعثرت مهمة" },
      { en: "Replaces unit tests with visual Kanban column labels exclusively", ar: "يستبدل اختبارات الوحدة بعناوين أعمدة لوحة كانبان فقط" },
      { en: "Eliminates code review queues mathematically across large teams", ar: "يزيل طوابير مراجعة الشيفرة رياضياً لدى الفرق الكبيرة" }
    ],
    explanation: { en: "Software delivery times skew strongly right (10x rare blockers); percentiles set realistic probabilistic SLA expectations.", ar: "أزمنة المهام البرمجية غير متماثلة وتتأثر بالعوائق الطارئة؛ فالمئين 85 يمنح توقعاً واقعياً يحفظ مصداقية الفريق." }
  },
  {
    id: "S3Q-232", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Flow Efficiency", subtopic: "Touch vs Wait Time", difficulty: "easy", type: "code-trace", slotIndex: 1,
    question: { en: "A ticket requires **6 hours** of active engineering/testing yet takes **60 total hours** from Started to Done due to PR and Staging wait queues. Compute Flow Efficiency.", ar: "استغرقت تذكرة **6 ساعات عمل فعلي** من البرمجة والاختبار، لكنها مكثت **60 ساعة** في اللوحة بسبب انتظار المراجعة والنشر. كم تساوي كفاءة التدفق؟" },
    correct: { en: "10% Flow Efficiency", ar: "كفاءة تدفق 10%" },
    distractors: [
      { en: "90% Flow Efficiency showing minimal wait waste", ar: "90% أي انعدام وقت الانتظار الميت تقريباً" },
      { en: "54% Flow Efficiency dividing queues evenly", ar: "54% بتقسيم الطوابير بالتساوي" },
      { en: "600% Speed Efficiency multiplying active touch", ar: "600% كفاءة سرعة بمضاعفة العمل" }
    ],
    explanation: { en: "Flow Efficiency = Active Work / Total Elapsed = 6 / 60 = 10% (the remaining 90% is pure waiting!).", ar: "الكفاءة = `6 / 60 = 10%`، أي أن 90% من عمر الميزة قُضي منتظراً على الرف وليس قيد العمل!" }
  },
  {
    id: "S3Q-233", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Flow Governance", subtopic: "Aging WIP Trigger", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "What makes **Work Item Age** more actionable during a Tuesday standup than **Cycle Time**?", ar: "ما الذي يجعل مقياس **عمر البطاقة الجارية (Work Item Age)** أكثر فائدة في الاجتماع اليومي من **زمن الدورة (Cycle Time)**؟" },
    correct: { en: "Work Item Age flags stalled IN-PROGRESS cards early while we can still fix them", ar: "يكشف البطاقات المعلقة حالياً قبل فوات الأوان، بينما زمن الدورة لا يُعرف إلا بعد انتهائها" },
    distractors: [
      { en: "Cycle Time ignores card movement across Doing columns permanently", ar: "يتجاهل زمن الدورة حركة البطاقات داخل أعمدة العمل تماماً" },
      { en: "Work Item Age reboots database caches automatically when tickets turn stale", ar: "يعيد عمر البطاقة تصفير كاش القاعدة تلقائياً عند التأخر" },
      { en: "Cycle Time doubles team throughput without lowering WIP limits", ar: "يضاعف زمن الدورة معدل الإنجاز دون تقليل حدود WIP" }
    ],
    explanation: { en: "Cycle Time measures past history cleanly; Work Item Age acts as a live dashboard smoke detector warning against SLE violations.", ar: "زمن الدورة أثر رجعي للتقييم؛ أما عمر البطاقة النشطة فهو إنذار فوري للتدخل قبل تجاوز الوعد." }
  },
  {
    id: "S3Q-234", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Queue Optimization", subtopic: "Hitting Wait States", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "With Flow Efficiency sitting at 12%, which investment halves customer Lead Times fastest cleanly?", ar: "مع كفاءة تدفق لا تتجاوز 12%، أي خطوة تقلّص زمن انتظار العميل إلى النصف بأسرع ما يمكن؟" },
    correct: { en: "Automate review/QA unblock queues and enforce WIP limits to slash wait idle time", ar: "معالجة طوابير انتظار المراجعة والبيئة وتطبيق حدود WIP لتقليص الـ 88% وقت انتظار" },
    distractors: [
      { en: "Mandate faster keyboard typing speeds cleanly across IDE development tools", ar: "إلزام المطورين بالكتابة السريعة على لوحة المفاتيح بأي ثمن" },
      { en: "Raise WIP caps up to 50 so every developer pulls 8 parallel tickets", ar: "رفع حد WIP إلى 50 كي يفتح كل مطور 8 مهام متوازية" },
      { en: "Delete all code review approvals and staging QA tests permanently", ar: "إلغاء مراجعات الكود والاختبارات المرحلية نهائياً" }
    ],
    explanation: { en: "When 88% of duration is pure queue wait time, cutting idle waits by 50% slashes lead time cleanly without stressing engineers!", ar: "الضغط على الـ 12% زمن برمجة لا يحقق شيئاً يذكر، بينما تقليص الـ 88% وقت انتظار الطوابير يحدث فرقاً هائلاً." }
  },
  {
    id: "S3Q-235", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Little's Law", subtopic: "WIP Effect", difficulty: "easy", type: "code-trace", slotIndex: 0,
    question: { en: "By **Little's Law** (`Avg Cycle Time = WIP / Throughput`), if a stable team closes `3 items/day` with `WIP = 18`, what happens if strict WIP drops cleanly to `6` at same throughput?", ar: "بقانون ليتل (`Avg Cycle Time = WIP / Throughput`)، إذا أنجز فريق `3 مهام/يوم` مع `WIP = 18`، كم يصبح زمن الدورة عند خفض WIP إلى `6` بنفس المعدل؟" },
    correct: { en: "Cycle time shrinks 3x from 6 days down to 2 days!", ar: "ينخفض متوسط زمن الدورة ثلاث مرات من 6 أيام إلى يومين فقط!" },
    distractors: [
      { en: "Cycle time grows backward cleanly from 6 up to 18 days", ar: "يتضاعف زمن الدورة إلى 18 يوماً تلقائياً" },
      { en: "Throughput instantly collapses permanently down toward zero tasks", ar: "ينهار معدل الإنجاز فوراً ليصل إلى صفر مهمة" },
      { en: "WIP reduction deletes Done cards from Cumulative Flow charts", ar: "يحذف تقليل WIP البطاقات المكتملة من مخطط CFD" }
    ],
    explanation: { en: "18 / 3 = 6 days cycle time -> dropping bloated WIP cleanly down to 6 / 3 = 2 days transforms responsiveness dramatically.", ar: "عند تقليص تكدس المهام المفتوحة من 18 إلى 6، يمر العمل أسرع ثلاث مرات ويصل العميل في يومين بدل ستة." }
  },
  {
    id: "S3Q-236", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Burnup vs Burndown", subtopic: "Scope Transparency", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "What vital visual signal does a **Burnup Chart** reveal instantly that standard flat **Burndown Charts** disguise silently?", ar: "ما المعلومة البصرية الحاسمة التي يكشفها **مخطط Burnup** بوضوح مقارنة بمخطط **Burndown** التقليدي؟" },
    correct: { en: "Separates Done progress line from Scope line, exposing mid-project scope creep", ar: "يفصل خط الإنجاز عن خط إجمالي النطاق الأعلى فيفضح أي زيادة مضافة أثناء العمل" },
    distractors: [
      { en: "Monitors Kubernetes Liveness container HTTP statuses cleanly", ar: "يراقب استجابات جاهزية الحاويات على مدار الساعة" },
      { en: "Tracks hourly CPU L1 cache hit rates per developer workstation", ar: "يسجل نسب إصابة كاش L1 على أجهزة المطورين" },
      { en: "Sorts risk probabilities numerically inside EMV payoff tables", ar: "يرتب احتمالات المخاطر رقمياً في جدول EMV" }
    ],
    explanation: { en: "On a Burndown chart, adding 10 points cancels out finishing 10 points making the line look completely stalled; Burnup tracks cumulative scope separately.", ar: "في مخطط Burndown يتعادل إنجاز 10 نقاط مع إضافة 10 نقاط جديدة فيبدو الفريق كأنه واقف! بينما يفصل Burnup الخطين بوضوح." }
  },
  {
    id: "S3Q-237", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "CFD Analysis", subtopic: "Widening Band Warning", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Looking at a Cumulative Flow Diagram (CFD), what does the vertical band **`'In Code Review'`** growing rapidly wider every week warn you?", ar: "عند قراءة مخطط التدفق التراكمي (CFD)، بمَ ينذرك اتساع الشريط الرأسي لعمود **'قيد المراجعة'** أسبوعاً بعد آخر؟" },
    correct: { en: "Review arrivals exceed departures: a severe PR bottleneck is piling up", ar: "الداخل إلى المراجعة أسرع من الخارج منها، ما يعني اختناقاً متراكماً في المراجعة" },
    distractors: [
      { en: "All review bottlenecks disappeared smoothly as throughput doubled", ar: "تلاشت الاختناقات تماماً وتضاعفت سرعة الإغلاق النهائي" },
      { en: "No work entered Development stage during the past two sprints", ar: "لم تدخل أي مهام جديدة إلى مرحلة التطوير منذ أسابيع" },
      { en: "Project Closure and final invoicing finished completely on track", ar: "انتهت إجراءات الإغلاق وتسوية الفواتير وفق الجدول" }
    ],
    explanation: { en: "In CFD bands, vertical gap equals WIP queue length while horizontal distance approximates Lead Time; widening vertical bands scream bottleneck!", ar: "المسافة العمودية في CFD تمثل عدد المهام المتراكمة في العمود؛ لذا اتساعها يشير مباشرة لعنق زجاجة يستلزم التدخل." }
  },
  {
    id: "S3Q-238", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Kanban Discipline", subtopic: "Pull vs Push", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Under strict Kanban **Explicit Pull Policies**, when `Ready for QA (WIP limit = 3)` already holds 3 items, what must developers do?", ar: "تحت **سياسة السحب الصريحة** في كانبان، إذا امتلأ عمود `جاهز للاختبار` بحدّه الأقصى `WIP = 3`، ماذا يفعل المطورون؟" },
    correct: { en: "Stop pushing more code and swarm/help QA unblock finished items first", ar: "التوقف عن دفع مهام جديدة والتعاون مع QA لإنهاء العالق وتحرير مساحة في الطابور" },
    distractors: [
      { en: "Bump WIP limit upward arbitrarily from 3 to 15 to look neat", ar: "رفع حد WIP فوراً من 3 إلى 15 لتمرير الشيفرة الجديدة شكلياً" },
      { en: "Create an unmonitored side backlog folder skipping QA entirely", ar: "إنشاء قائمة جانبية سرية تتجاوز الاختبار نحو الإنتاج" },
      { en: "Reopen old closed Done tickets to pad team velocity points", ar: "إعادة فتح تذاكر مغلقة قديمة لرفع أرقام السرعة" }
    ],
    explanation: { en: "Raising WIP caps hides bottlenecks instantly; swarming on the blockage speeds total Done delivery cleanly.", ar: "زيادة حد WIP لإخفاء الازدحام تلغي فائدة النظام تماماً؛ الحل مساعدة عنق الزجاجة ليتحرك التدفق." }
  },
  {
    id: "S3Q-239", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Skewed Metrics", subtopic: "Percentile Calculation", difficulty: "medium", type: "code-trace", slotIndex: 0,
    question: { en: "Sorted cycle times of 10 cards are `[1, 1, 2, 2, 2, 3, 3, 4, 15, 22]` days. Which statement accurately describes 80%-90% (`SLE`) vs Mean (`5.5d`)?", ar: "أزمنة 10 مهام مرتبة هي `[1, 1, 2, 2, 2, 3, 3, 4, 15, 22]` يوماً. أي عبارة تصف المئين `SLE` بدقة مقارنة بالمتوسط `5.5`؟" },
    correct: { en: "80% finish <= 4d, yet rare 15-22d outliers pull 85th SLE up toward 15d", ar: "80% انتهت في <= 4 أيام، لكن الحالتين الشاذتين (15-22) ترفعان المئين 85 نحو 15 يوماً" },
    distractors: [
      { en: "Every single card guarantees delivery strictly before Day 5", ar: "تضمن اللوحة إنجاز كل مهمة دون استثناء قبل اليوم الخامس" },
      { en: "Mean 5.5 days accurately predicts typical normal card speed cleanly", ar: "المتوسط 5.5 أيام يصف بدقة زمن التنفيذ الطبيعي لكل بطاقة" },
      { en: "Outliers of 15-22 days mathematically drop 85th percentile to 1 day", ar: "الحالات الشاذة تخفض المئين 85 إلى يوم واحد رياضياً" }
    ],
    explanation: { en: "Inspecting BOTH the core cluster (<= 4d) AND high percentile tail (15d) targets root-cause review of what stalled those two cards!", ar: "فصل الشريحة الاعتيادية (4 أيام) عن ذيل التأخير الشاذ (15-22) يكشف ما سبب تلك العرقلة لتفاديها مستقبلاً." }
  },
  {
    id: "S3Q-240", unitId: "unit-pm-kanban-metrics", sessionId: "sess-pm-sle-monte-carlo-review",
    domain: "Project Management", topic: "Delivery Policies", subtopic: "Definition of Ready", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "What failure does an **Explicit Pull Entry Criterion** (Definition of Ready) stop before developers pull a card into Doing?", ar: "ما الهدر الذي يمنعه **معيار السحب الصريح** (Definition of Ready) قبل سحب التذكرة لعمود التنفيذ؟" },
    correct: { en: "Prevents blocked starts missing mockups, API specs, or test accounts", ar: "يمنع بدء العمل على مهام ناقصة التصاميم أو مواصفات الـ API أو الحسابات فتتعطل فوراً" },
    distractors: [
      { en: "Stops GitHub pull requests from checking whitespace cleanly", ar: "يمنع فحوصات التنسيق من العمل على طلبات الدمج" },
      { en: "Disables SQL indexing during schema production deployments", ar: "يعطل فهارس قاعدة البيانات أثناء النشر الإنتاجي" },
      { en: "Automatically raises monthly salaries cleanly per ticket move", ar: "يرفع الميزانية المالية تلقائياً مع حركة التذكرة" }
    ],
    explanation: { en: "Pulling ambiguous unrefined cards bloats WIP immediately as devs park blocked cards waiting days for missing clarifications!", ar: "بدء تذكرة غير ناضجة يجمّدها داخل WIP أياماً بانتظار الإجابات؛ فالمتطلبات الجاهزة تحمي انسياب التدفق." }
  },

  // 25. unit-pm-risk-stakeholders | sess-pm-risk-triggers-escalation (S3Q-241 .. S3Q-250)
  {
    id: "S3Q-241", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Risk Monitoring", subtopic: "Triggers & Owners", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Why does assigning every major Risk Register item both a **Trigger** and a single named **Risk Owner** prevent last-minute panic?", ar: "لماذا يمنع ربط كل خطر كبير بـ **مؤشر إنذار (Trigger)** و**مالك وحيد (Risk Owner)** الارتباك في اللحظة الأخيرة؟" },
    correct: { en: "Turns static warnings into early alerts with someone clear activating the fallback", ar: "يحوّل التحذير الساكن لمراقبة حية مع مسؤول محدد يطلق خطة الطوارئ فور ظهور العلامة" },
    distractors: [
      { en: "Guarantees zero server downtime permanently without staging load tests", ar: "يضمن انعدام الأعطال التقنية تماماً دون اختبارات ضغط" },
      { en: "Deletes secondary residual risks automatically out of budget spreadsheets", ar: "يمحو المخاطر الثانوية والمتبقية تلقائياً من الميزانية" },
      { en: "Converts unknown unpredictable emergencies into zero-cost critical tasks", ar: "يحوّل المفاجآت غير المتوقعة إلى مهام مجانية" }
    ],
    explanation: { en: "Triggers detect warning smoke early; single named accountability avoids bystander effect ('I thought Ops was watching that!').", ar: "المؤشر يعطيك وقت استجابة قبل وقوع الحدث، ووضوح المالك يزيل اتكال الأقسام على بعضها." }
  },
  {
    id: "S3Q-242", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Risk Responses", subtopic: "Secondary vs Residual", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "To **Transfer** server uptime liability, your startup hires a managed third-party Auth SaaS, which introduces a **new outage dependency risk** if that vendor hits a downtime spike. What is this new risk called?", ar: "لنقل مخاطر خوادم الدخول استعانت شركتك بمزود سحابي خارجي، مما خلق خطراً جديداً هو توقف خدمة المزود نفسه. ما اسم هذا الخطر؟" },
    correct: { en: "A Secondary Risk created directly by implementing the mitigation", ar: "خطر ثانوي (Secondary Risk) نشأ مباشرة عن قرار المعالجة نفسه" },
    distractors: [
      { en: "An Accepted Passive Reserve already budgeted in Management Reserves", ar: "احتياطي سلبي مدمج سلفاً داخل ميزانية الإدارة العليا" },
      { en: "Earned Value CPI outperformance exceeding baseline targets cleanly", ar: "تفوق مؤشر كفاءة التكلفة على الخطة المرجعية" },
      { en: "Positive Total Float protecting non-critical test deliverables", ar: "فائض زمني موجب يحمي المهام غير الحرجة" }
    ],
    explanation: { en: "Mitigating or transferring threat A routinely introduces side-hazard B (**Secondary Risk**), while leftover likelihood of threat A is **Residual Risk**.", ar: "كل حل تقني قد يولد خطراً جديداً يُدعى خطراً ثانوياً (مثل اعتمادية طرف ثالث)، أما ما تبقى من الأصل فهو متبقٍ (Residual)." }
  },
  {
    id: "S3Q-243", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Crisis Leadership", subtopic: "Status Cadence", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "During a severe live P1 outage, why should crisis updates pair **Impact + Action + Next Update Timestamp** while separating Comms Lead from Incident Engineers?", ar: "أثناء عطل إنتاج حرج (P1)، لماذا تفصل المنهجية السليمة متحدث الاتصالات عن المهندس المصلح مع ذكر الأثر والإجراء والوقت القادم؟" },
    correct: { en: "Keeps executives calmly informed without interrupting engineers fixing root causes", ar: "تطمئن الإدارة بانتظام دون إرباك المهندسين بالأسئلة الجانبية أثناء المعالجة" },
    distractors: [
      { en: "Forces developers to explain assembly register states directly inside sales meetings", ar: "تجبر المطورين على شرح تفاصيل السجلات داخل اجتماعات المبيعات" },
      { en: "Suppresses public incident tracking completely until client SLAs expire silently", ar: "تخفي تقارير العطل كلياً لحين انتهاء عقود الخدمة" },
      { en: "Doubles cloud CPU limits cleanly inside container runtime namespaces", ar: "تضاعف موارد المعالج تلقائياً داخل فضاءات الحاويات" }
    ],
    explanation: { en: "Giving stakeholders clear predictability (`Next update at 14:30 UTC`) shields deep debugging focus from anxious ad-hoc pings.", ar: "تحديد ساعة التحديث القادم يمنح الأطراف وضوحاً ويحمي تركيز المصلح من المقاطعة المتكررة." }
  },
  {
    id: "S3Q-244", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Quantitative Risk", subtopic: "EMV Math", difficulty: "easy", type: "code-trace", slotIndex: 1,
    question: { en: "A key vendor migration faces a **20% probability** of slipping 2 weeks, triggering a **$50,000** contractual penalty. What is its Expected Monetary Value (**EMV = P * Impact**)?", ar: "تواجه هجرة خدمة من مزود احتمال **20%** للتأخر أسبوعين مما يسبب غرامة **$50,000**. ما القيمة النقدية المتوقعة للمخاطرة (**EMV**)؟" },
    correct: { en: "-$10,000 threat exposure (0.20 * -$50,000)", ar: "-$10,000 تعرّض مالي محتمل (`0.20 × 50,000`)" },
    distractors: [
      { en: "-$50,000 regardless of low likelihood probability weights", ar: "-$50,000 كاملة بغض النظر عن نسبة الاحتمال" },
      { en: "-$250,000 dividing impact inversely by small likelihood fraction", ar: "-$250,000 بقسمة الخسارة على نسبة الاحتمال" },
      { en: "$0 zero financial contingency reserve needed cleanly", ar: "صفر دولار ولا حاجة لأي احتياطي طوارئ" }
    ],
    explanation: { en: "EMV weights threat magnitude by probability (0.20 * -$50k = -$10k), summing across Top risks to size Contingency Reserves rationally!", ar: "بضرب الاحتمال في الأثر نحسب الاحتياطي الموضوعي المناسب في سجل المخاطر (10 آلاف دولار لهذا الخطر)." }
  },
  {
    id: "S3Q-245", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Stakeholder Mapping", subtopic: "Power/Interest Grid", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "How should a PM manage a stakeholder sitting in **High Power / Low Interest** (e.g., Chief Legal Counsel or Cloud Finance Director)?", ar: "كيف تتعامل مع صاحب مصلحة يقع في مربع **قوة عالية / اهتمام يومي منخفض** (مثل المستشار القانوني العام أو المدير المالي)؟" },
    correct: { en: "Keep Satisfied cleanly with concise milestone briefs avoiding operational clutter", ar: "أبقِه راضياً (**Keep Satisfied**) بتقارير موجزة عند المعالم الكبرى دون إغراقه بتفاصيل يومية" },
    distractors: [
      { en: "Ignore them completely until production deploys silently bypass policy reviews", ar: "تجاهله تماماً حتى يتم النشر الإنتاجي دون موافقات قانونية أو مالية" },
      { en: "Pull them manually into every 15-minute daily developer standup meeting", ar: "أدخِله قسراً في جميع اجتماعات المطورين اليومية الصغيرة" },
      { en: "Assign them RACI `Responsible` daily CSS ticket coding execution", ar: "عيّنه مسؤولاً تنفيذياً (R) لكتابة مهام الواجهة اليومية" }
    ],
    explanation: { en: "High-Power/Low-Interest sponsors hate daily noise yet can veto launch instantaneously if blindsided - concise milestone alignment keeps them satisfied!", ar: "أصحاب القوة العالية والاهتمام اليومي المنخفض يكرهون الإزعاج لكنهم يملكون إيقاف المشروع عند المفاجآت؛ الملخصات المحورية تكفيهم." }
  },
  {
    id: "S3Q-246", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Ownership Clarity", subtopic: "RACI Rule", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What fatal ownership rule breaks whenever a task row in a **RACI Matrix** assigns **three separate names to `A` (Accountable)**?", ar: "ما قاعدة الحوكمة التي تنكسر عندما تضع مصفوفة **RACI** ثلاثة أشخاص مختلفين في خانة المساءلة النهائية **`A`**؟" },
    correct: { en: "Splits final decision accountability - every row must hold EXACTLY ONE `A`", ar: "تتشتت المسؤولية وتضيع ساعة الحسم؛ يجب وجود **`A` واحد فقط** لكل بند" },
    distractors: [
      { en: "Forces Agile teams cleanly into Kanban infinite WIP policies", ar: "تجبر الفرق على تطبيق طوابير مفتوحة لا نهائية" },
      { en: "Cancels Risk Register EMV quantitative formulas unconditionally", ar: "تلغي حسابات القيمة النقدية المتوقعة للمخاطر" },
      { en: "Deletes CI continuous test pipelines across production branches", ar: "تمسح اختبارات خطوط التكامل المستمر" }
    ],
    explanation: { en: "'When everyone is accountable, nobody is!' Multiple `R` doers or `C/I` reviewers are fine, yet final sign-off `A` MUST belong strictly to 1 role.", ar: "قاعدة الرقابة الأساسية: قد يتعدد المنفذون `R` والمستشارون `C`، لكن صاحب الكلمة والقرار النهائي `A` يكون واحداً فقط." }
  },
  {
    id: "S3Q-247", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Threat Responses", subtopic: "Avoid vs Mitigate", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Dropping an unstable legacy SDK module completely and rewriting the small helper in-house eliminates that vendor's failure probability (`P = 0%`). Which strategy is this?", ar: "الاستغناء التام عن مكتبة خارجية غير مستقرة وإعادة كتابة الدالة داخلياً ليصبح احتمال عطلها **صفر%** يمثّل أي استجابة؟" },
    correct: { en: "Avoid (changing plan to eliminate the threat entirely)", ar: "التجنب (Avoid): تعديل الخطة لإزالة التهديد من جذوره نهائياً" },
    distractors: [
      { en: "Accept (do nothing cleanly and absorb outage impact later)", ar: "التقبل (Accept): ترك الخطر دون تدخل وانتظار وقوعه" },
      { en: "Transfer (buying external third-party insurance coverage)", ar: "النقل (Transfer): تحويل العبء المالي لطرف مؤمِّن خارجي" },
      { en: "Ignorance (deleting the risk silently from project registers)", ar: "التجاهل بإخفاء السطر من السجل فقط" }
    ],
    explanation: { en: "Mitigate lowers likelihood or impact above zero; Avoid alters scope/plan to wipe out the threat route completely.", ar: "التخفيف يقلص الاحتمال أو الأثر، بينما التجنب يزيل سبب الخطر بالكامل بتغيير المسار." }
  },
  {
    id: "S3Q-248", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Organizational Learning", subtopic: "Actionable Lessons", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Which Lessons Learned note from Project Closure actually prevents the same failure from hitting Project #2?", ar: "أي ملاحظة في وثيقة الدروس المستفادة عند الإغلاق تمنع فعلاً تكرار الخطأ في المشروع القادم؟" },
    correct: { en: "Added Stripe webhook HMAC signature step into standard Launch Checklist template", ar: "إدراج بند فحص توقيع webhooks تلقائياً في قالب قائمة فحص الإطلاق المعتمدة" },
    distractors: [
      { en: "'Everyone promises verbally to test harder and communicate better next time'", ar: "'اتفق الفريق شفهياً على الاجتهاد والتواصل بشكل أفضل في المرة القادمة'" },
      { en: "'Blame junior engineer on Slack so staff avoid clicking deploy buttons'", ar: "'تحميل اللوم لفرد محدد لتخويف الفريق عند النشر'" },
      { en: "'Delete historical Risk Register EMV tabs to keep folders minimal'", ar: "'حذف أرشيف سجل المخاطر لتنظيف مجلدات المؤسسة'" }
    ],
    explanation: { en: "Good intentions evaporate inside 6 weeks; updating shared checklists, CI gates, and contract templates makes learning permanent!", ar: "النوايا الحسنة تُنسى مع أول ضغط عمل؛ تثبيت الدرس في القوالب وبوابات CI يحول الخبرة لحماية مستدامة." }
  },
  {
    id: "S3Q-249", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Risk vs Issue", subtopic: "Temporal Distinction", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "On Thursday morning your primary staging database goes down right before demo day (`P = 100% happened now`). Should this go into **Risk Register** or **Issue Log**?", ar: "صباح الخميس تعطلت قاعدة التجربة فعلياً قبل العرض ساعات قليلة (وقعت بنسبة 100%). أين تُسجل هذه المشكلة؟" },
    correct: { en: "Issue Log (it is a realized present crisis demanding immediate remediation)", ar: "سجل المشكلات (Issue Log) لأنها أزمة حالية واقعة تتطلب حلاً فورياً" },
    distractors: [
      { en: "Qualitative Future Risk Watchlist monitored monthly", ar: "قائمة المخاطر المستقبلية المحتملة التي تُراجع شهرياً" },
      { en: "Marketing Phase-2 Wishlist deferred behind product backlogs", ar: "قائمة أمنيات التسويق للمرحلة القادمة" },
      { en: "WBS Out-of-Scope Exclusions contract rider", ar: "ملحق المستبعدات غير المشمولة في العقد" }
    ],
    explanation: { en: "Risks sit in the future (`0% < P < 100%` uncertainty); once realized today, they turn into active Issues needing urgent action.", ar: "الخطر احتمال مستقبلي غير مؤكد بعد، أما ما وقع الآن بنسبة 100% فهو مشكلة حاضرة (Issue) تتطلب التنفيذ الفوري." }
  },
  {
    id: "S3Q-250", unitId: "unit-pm-risk-stakeholders", sessionId: "sess-pm-risk-triggers-escalation",
    domain: "Project Management", topic: "Stakeholder Alignment", subtopic: "Late Discovery Risk", difficulty: "easy", type: "scenario", slotIndex: 3,
    question: { en: "What costly surprise frequently hits teams that wait until **Launch Week** before introducing InfoSec or Legal Compliance stakeholders?", ar: "ما المفاجأة المكلفة التي تضرب الفرق التي تؤخر إشراك **أمن المعلومات أو الشؤون القانونية** حتى أسبوع الإطلاق؟" },
    correct: { en: "Immediate launch veto forcing last-minute architecture & consent rewrites", ar: "رفض فوري للإطلاق يفرض إعادة هندسة مسارات الحفظ والموافقات في اللحظة الحرجة" },
    distractors: [
      { en: "Automatic waiver freeing databases from encrypting user credentials cleanly", ar: "إعفاء تلقائي يبيح حفظ كلمات المرور دون تشفير" },
      { en: "Sudden halving of total story point estimates across QA pipelines", ar: "انخفاض مفاجئ لنصف تقديرات الوقت في الاختبار" },
      { en: "Instant elevation of project Scope Baseline budgets by Sponsors", ar: "مضاعفة فورية لميزانية المشروع من الراعي دون أسئلة" }
    ],
    explanation: { en: "Mapping Power/Interest on Day 1 catches gatekeeping compliance/security actors early so audit checks weave naturally into milestones.", ar: "تحديد أصحاب القرار القانونيين والأمنيين من اليوم الأول يدمج متطلباتهم بسلاسة بدل تلقي فيتو إيقاف ليلة الإطلاق." }
  }
];

export const SESSION3_DEPTH10_PART4 = buildScopedQuestions(SPECS);
