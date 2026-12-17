import type { LearningSession } from "../../schema/concept";

export const SESSION3_EXTENSIONS_PART4: Record<string, LearningSession[]> = {
  "unit-se-cicd-deployment": [
    {
      id: "sess-se-cicd-gitops-sbom-rollback",
      title: {
        en: "GitOps Reconciliation, SLSA/SBOM Provenance & Feature-Flag Rollbacks",
        ar: "مزامنة GitOps، قائمة المواد البرمجية SBOM، والتراجع التدريجي الآمن"
      },
      description: {
        en: "Eliminate manual drift via declarative GitOps pull loops, harden software supply chains with SBOMs + SLSA provenance signatures, and pair instant feature-flag kill switches with container rollbacks.",
        ar: "اقضِ على اختلافات الخوادم اليدوية بنموذج GitOps التلقائي، وأمّن سلسلة توريد البرمجيات بقوائم SBOM والتوقيع، واجمع بين إطفاء الميزات اللحظي والتراجع الفوري عن الحاويات."
      },
      objectives: {
        en: [
          "Contrast imperative push deployments (`CI runs kubectl apply`) against pull-based GitOps drift loops",
          "Generate Software Bills of Materials (SBOMs) and inspect image CVE policies before prod admission",
          "Design dual rollback safety: decouple bad releases with traffic-shift / feature kill-switches without dropping DB data"
        ],
        ar: [
          "مقارنة النشر بالدفع المباشر من CI بنموذج السحب المستمر GitOps لكشف أي انحراف يدوي",
          "توليد قوائم مكونات البرمجيات SBOM وفحص الثغرات الخطرة كشرط قبل الإنتاج",
          "تصميم خطة تراجع مزدوجة تحفظ بيانات القاعدة وتطفئ الميزة المعطلة فوراً"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "SLSA Supply-Chain Security Framework Levels",
          url: "https://slsa.dev/spec/v1.0/levels",
          type: "documentation",
          source: "SLSA",
          category: "CI/CD Security",
          language: "bilingual",
          description: {
            en: "Industry standard protecting build pipelines, provenance attestations, and artifact integrity.",
            ar: "معيار SLSA لحماية خطوط البناء وتوثيق مصدر الحزم التنفيذية."
          }
        },
        {
          title: "GitHub Docs: Securing CI/CD Deployments with OIDC",
          url: "https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect",
          type: "documentation",
          source: "GitHub Docs",
          category: "DevSecOps",
          language: "bilingual",
          description: {
            en: "Replacing fragile long-lived cloud secrets with short-lived federated OIDC build identities.",
            ar: "استبدال المفاتيح السرية طويلة الأمد بتوثيق OIDC مؤقت وآمن في CI."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-cicd-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Declarative GitOps, Supply-Chain Attestation & Backward-Safe Rollbacks",
            ar: "أتمتة GitOps وسلامة التوريد وقابلية التراجع العكسي"
          },
          content: {
            en: `Even after adopting Docker + CI pipelines, two invisible failures still catch mature teams off guard: **manual hotfix server drift** and **irreversible database changes breaking rollbacks**.

### 1. Declarative GitOps Pull Loops (No SSH Edits)
Instead of CI pushing raw imperative commands to production clusters (which leaves CI holding powerful cluster-admin credentials), a **GitOps controller inside the cluster** (like ArgoCD or Flux) continuously compares **live cluster state** against your signed **Git config repo**. If someone SSHs in to hot-edit a port manually, GitOps detects drift immediately and reconciles back to Git truth! Plus, rolling back infrastructure equals one clean \`git revert\` commit.

### 2. SBOMs & Supply-Chain Hardening
When a critical zero-day hits a popular logging or JSON library overnight, knowing within seconds *which running production images include it* saves hours of blind panic. Modern CI pipelines generate a signed **SBOM (Software Bill of Materials)** alongside every built image and block deployment if \`CRITICAL\` CVEs stay unpatched.

### 3. Safe Backward-Compatible Schema Rule
To roll back application containers cleanly without downtime, **never drop an active column in the same deploy you deploy new app code reading only the new schema**: expand first (\`v1\` & \`v2\` both work), migrate, deploy, and drop old fields cleanly in the *next* release!`,
            ar: `حتى بعد اعتماد الحاويات وخطوط البناء، يقع كثيرون في فخَّين كبيرين: **التعديلات اليدوية العشوائية على الخوادم** و**تغييرات قاعدة البيانات التي تمنع التراجع عند حدوث عطل**!

### 1. نموذج GitOps بالسحب التلقائي
بدلاً من منح أداة CI صلاحيات إدارية كاملة لدفع التعديلات للخادم، يعمل عامل GitOps داخل الكتلة لمقارنة الوضع الحي باستمرار مع **مستودع الإعدادات في Git**. أي تعديل يدوي مباشر يظهر كانحراف يُصحح آلياً، ويصبح التراجع عن أي إطلاق مجرد \`git revert\`.

### 2. قوائم SBOM وأمان سلسلة التوريد
إصدار قائمة مكونات البرمجيات الموقعة مع كل حاوية يتيح لك في ثوانٍ معرفة أي صورة حاوية تتأثر بثغرة أمنية جديدة يوم اكتشافها وحظر الصور عالية الخطورة.

### 3. القاعدة الذهبية لترحيل قاعدة البيانات (Expand-Contract)
لا تحذف عموداً قديماً في نفس التحديث الذي تتوقف فيه النسخة الجديدة عن استخدامه؛ لأنك لو احتجت التراجع للنسخة السابقة فستنهار فوراً لغياب العمود! أضف الجديد أولاً، وتأكد من استقرار النسخة، ثم نظّف القديم لاحقاً.`
          }
        },
        {
          id: "sec-se-cicd-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Expand-Contract DB Migration Checklist & Immutable Image Digest Pinning",
            ar: "ترحيل القاعدة الآمن (Expand-Contract) وتثبيت بصمة الصورة"
          },
          codeLanguage: "text",
          codeSnippet: `# Step 1 (Expand - Safe for both Old & New app pods simultaneously):
ALTER TABLE users ADD COLUMN full_name TEXT;

# Step 2 (Backfill & ship App v2 writing BOTH display_name + full_name):
# If App v2 crashes -> Instant rollback to App v1 reads display_name cleanly!

# Step 3 (Only AFTER App v2 runs 100% healthy for days):
ALTER TABLE users DROP COLUMN display_name;

# Container Manifest Pinning (Immutable SHA256 digest over mutable :latest tag):
image: ghcr.io/learncs/api@sha256:9f84b10c7c3a8d4e1f0a5c22...`,
          expectedOutput: `Zero downtime rollback path preserved throughout entire migration window.`,
          content: {
            en: `Notice **two reliability rules** demonstrated above:
1. Pinning \`@sha256:...\` rather than mutable tags like \`:latest\` or \`:prod\` guarantees Kubernetes/Docker pulls the **exact byte-identical verified image** tested in Staging - preventing surprise mismatches during autoscaling.
2. Dual-writing briefly during Step 2 guarantees hitting **Rollback** from App \`v2\` back to App \`v1\` loses zero newly registered user rows cleanly!`,
            ar: `تأمل القاعدتين المطبقتين أعلاه:
1. تثبيت بصمة \`@sha256:...\` بدلاً من الوسم المتغير \`:latest\` يضمن أن كل خادم جديد ينشأ وقت الضغط يسحب النسخة نفسها التي نالت الموافقة حرفياً.
2. الترحيل المرحلي على ثلاث خطوات يتيح التراجع الفوري نحو النسخة \`v1\` دون أي توقف أو فقدان بيانات.`
          },
          questions: [
            {
              id: "chk-se-cicd-s3-a",
              question: {
                en: "Why should production Kubernetes manifests reference immutable `@sha256` container image digests instead of mutable `:latest` tags?",
                ar: "لماذا يُلزم الإنتاج بالإشارة إلى بصمة الحاوية الثابتة `@sha256` بدلاً من وسم `:latest` المتغير؟"
              },
              options: [
                { id: "a", text: { en: "Because `@sha256` digests double network transmission throughput on LANs", ar: "لأن بصمة `@sha256` تضاعف سرعة كرت الشبكة الفيزيائية مرتين" } },
                { id: "b", text: { en: "Because mutable tags can drift, making autoscaled nodes run mismatched code", ar: "لأن الوسم المتغير قد يستبدل لاحقاً فيشغّل التوسع التلقائي شيفرة مختلفة عن المختبرة" } },
                { id: "c", text: { en: "Because Docker forbids HTTPS TLS connections unless images end with hashes", ar: "لأن Docker يمنع اتصالات HTTPS المشفرة ما لم ينتهِ اسم الصورة ببصمة" } },
                { id: "d", text: { en: "Because immutable digests erase every Dockerfile layer on disk permanently", ar: "لأن البصمات الثابتة تمحو جميع طبقات البناء من القرص بعد دقيقة" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Content-addressed `@sha256` digests guarantee bit-for-bit reproducibility across staging, production rollouts, autoscaling events, and rollbacks.",
                ar: "بصمة `@sha256` فريدة للمحتوى؛ فتضمن تشغيل ذات النسخة المختبرة بالضبط أثناء التوسع أو التراجع."
              }
            }
          ]
        },
        {
          id: "sec-se-cicd-s3-lab",
          type: "interactive",
          interactiveModuleId: "git-workflow-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Simulating GitOps Release Branches & Instant Reverts",
            ar: "المختبر التفاعلي: محاكاة فروع الإصدار والتراجع الفوري عبر Git"
          },
          content: {
            en: `Open the Git Workflow Visualizer above to trace release history cleanly:
- Watch how a bad commit merged onto \`main\` can be **cleanly undone via \`git revert\`** without rewriting shared history (unlike \`git reset --hard\`), triggering an automated safe GitOps rebuild and rollback!`,
            ar: `استخدم محاكي تدفق Git أعلاه لمتابعة مسار الإطلاق:
- لاحظ كيف يضيف أمر \`git revert\` التزاماً عكسياً نظيفاً يلغي الخطأ بأمان في سجل الفريق ويطلق خط نشر التراجع تلقائياً دون تدمير التاريخ المشترك.`
          }
        },
        {
          id: "sec-se-cicd-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "GitOps, SBOM & Rollback Safety Summary",
            ar: "خلاصة GitOps وأمان سلسلة الإمداد والتراجع"
          },
          content: {
            en: `- **Never trust unpinned \`:latest\`**: Deploy immutable SHA256 image digests signed and scanned cleanly with an SBOM.
- **Keep cluster state in Git**: Prefer pull-based GitOps drift checks over risky manual SSH hotfixes.
- **Protect Rollbacks**: Always split destructive \`DROP COLUMN\` schema edits into separate post-stabilization migrations.`,
            ar: `- **تجنب الوسم غير المثبّت \`:latest\`**: استخدم بصمة \`sha256\` وقائمة SBOM موقّعة.
- **المستودع مصدر الحقيقة**: التزم بمسار GitOps بدلاً من التعديل اليدوي على الخوادم.
- **احفظ طريق العودة**: افصل خطوات حذف الأعمدة أو تعديلات القاعدة المخربة عن إطلاق الشيفرة الجديد.`
          },
          questions: [
            {
              id: "chk-se-cicd-s3-b",
              question: {
                en: "Which dangerous failure happens if a team drops an old column `users.username` inside the SAME deployment rolling out App v2, and App v2 immediately crashes forcing a rollback to v1?",
                ar: "ماذا يحدث لو حذف الفريق عمود `users.username` في نفس لحظة إطلاق النسخة v2 ثم انهارت v2 واضطر للتراجع للنسخة v1؟"
              },
              options: [
                { id: "a", text: { en: "App v1 fails on missing column errors and cannot safely run against the DB", ar: "تنهار النسخة v1 فور إعادتها لأنها ما زالت تطلب العمود المحذوف في الاستعلامات" } },
                { id: "b", text: { en: "Git automatically restores deleted SQL schema rows inside browser cookies", ar: "يستعيد Git أعمدة SQL المحذوفة تلقائياً من كوكيز المتصفح" } },
                { id: "c", text: { en: "Kubernetes silently translates missing columns into 404 HTML cache pages", ar: "يحوّل Kubernetes الأعمدة الناقصة إلى صفحات تخزين مؤقت 404" } },
                { id: "d", text: { en: "Feature flags bypass SQL table existence checks at hardware CPU level", ar: "تتجاوز أعلام الميزات فحوصات وجود الجداول في مستوى المعالج" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Because `username` was dropped prematurely, rolling back the binary to v1 breaks every query referencing `username` cleanly - making rollback impossible without DB downtime.",
                ar: "حذف العمود مبكراً يكسر طريق التراجع، فتتعطل النسخة v1 تماماً عند استعادتها؛ لذا يجب تأخير الحذف وفق Expand-Contract."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-se-maintenance-evolution": [
    {
      id: "sess-se-maint-slos-techdebt-audit",
      title: {
        en: "Error-Budget Burn Alerts, Dependency Audits & Safe Service Retirement",
        ar: "تنبيهات استنزاف ميزانية الأخطاء، تدقيق الاعتماديات، وإيقاف الخدمات القديمة بأمان"
      },
      description: {
        en: "Alert only on actionable SLO burn rates instead of noisy CPU threshold spikes, keep dependency upgrades low-risk with automated small cadence PRs, and decommission legacy endpoints using scream tests.",
        ar: "اربط التنبيهات بمعدل حرق ميزانية الأخطاء الحقيقي بدل إنذارات المعالج المزعجة، وتعلّم جدولة تحديثات المكتبات بأمان وإخراج الخدمات المتقادمة تدريجياً."
      },
      objectives: {
        en: [
          "Configure Multi-Window SLO Burn Rate alerts that wake on-call engineers ONLY when user impact threatens SLAs",
          "Tame software rot using small automated dependency updates rather than painful 3-year big-bang upgrades",
          "Decommission dead legacy services cleanly via read-only deprecation, shadow logging, and reversible scream tests"
        ],
        ar: [
          "ضبط تنبيهات معدل حرق الأخطاء كي توقظ المطور المناوب فقط عند تهديد تجربة المستخدم الفعلية",
          "السيطرة على تقادم الاعتماديات بتحديثات متكررة صغيرة بدلاً من ترقيات ضخمة مرة كل ثلاث سنوات",
          "تفكيك وإغلاق الخدمات المهملة عبر مراقبة الاستخدام وإيقافات تجريبية قابلة للإرجاع"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Google SRE Workbook: Alerting on SLOs (Multi-Window Burn Rates)",
          url: "https://sre.google/workbook/alerting-on-slos/",
          type: "documentation",
          source: "Google SRE",
          category: "Observability",
          language: "bilingual",
          description: {
            en: "Eliminating on-call alert fatigue by paging on sustained error-budget burn rather than transient CPU blips.",
            ar: "تصفية التنبيهات المزعجة والاعتماد على معدل استنزاف ميزانية الأخطاء."
          }
        },
        {
          title: "Martin Fowler: Strangler Fig Application Migration",
          url: "https://martinfowler.com/bliki/StranglerFigApplication.html",
          type: "article",
          source: "Martin Fowler",
          category: "System Evolution",
          language: "bilingual",
          description: {
            en: "Incrementally intercepting and migrating legacy behavior safely without risky Big-Bang rewrites.",
            ar: "ترحيل الأنظمة الموروثة تدريجياً دون مجازفة إعادة الكتابة الشاملة دفعة واحدة."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-maint-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Actionable SLO Alerting, Managing Rot & Decommissioning Legacy",
            ar: "التنبيه الذكي بـ SLO وإدارة التقادم وتقاعد الأنظمة بأمان"
          },
          content: {
            en: `Maintaining software in production for years means fighting **entropy (software rot)** and **on-call burnout** simultaneously:

1. **Alert on Symptoms (SLO Burn Rate), Diagnose via Causes (CPU/RAM)**: Waking a developer at 3 AM because CPU briefly touched 85% while every user checkout succeeded in 40 ms ruins morale and spawns **alert fatigue**. Instead, page humans ONLY when 5xx errors or slow p99 tails burn **>= 2% of your monthly Error Budget inside 1 hour**! Keep CPU/disk telemetry on diagnostic dashboards to speed root-cause hunting *once paged*.
2. **Continuous Small Dependency Hygiene**: Waiting 3 years to jump \`v1 -> v4\` creates massive breaking upgrades stacked onto zero institutional memory. Automated small weekly dependency PRs verified by solid tests keep security CVEs closed cheaply!
3. **Graceful Retirement ('Scream Testing')**: Before hard-deleting an ancient API endpoint showing zero logs, set telemetry alerts, announce a deprecation header/sunset date, return \`410 Gone\` / route disable toggle behind an instant flag first - **never delete backups until weeks pass silently**.`,
            ar: `صيانة الأنظمة لسنوات تعني مواجهة جبهتين معاً: **تآكل الاعتماديات** و**إرهاق فرق المناوبة** بسبب التنبيهات العشوائية!

1. **نَبّه عند تأثر المستخدم (SLO) وشخّص بأعراض العتاد**: إيقاظ المهندس الساعة 3 فجراً لأن المعالج بلغ 85% بينما جميع الطلبات تنجح بسلاسة يخلق إرهاق التنبيهات (Alert Fatigue)! اصنع إنذار النداء العاجل فقط عندما يستهلك الخطأ نسبة حقيقية من ميزانية الأخطاء الشهرية.
2. **التحديث التدريجي المستمر**: تأجيل ترقية المكتبات 3 سنوات يحولها إلى أزمة كسر شامل؛ التحديثات الأسبوعية الصغيرة مع اختبارات قوية تقضي على هذا الخطر.
3. **تفكيك الأنظمة القديمة باختبار الصراخ (Scream Test)**: لا تحذف خدمة قديمة فجأة؛ راقب استخدامها أولاً، ثم عطلها مؤقتاً عبر راية قابلة للإرجاع للتأكد من عدم تضرر طرف صامت قبل الحذف النهائي.`
          }
        },
        {
          id: "sec-se-maint-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Computing SLO Error Budget Burn & Safe Deprecation Middleware",
            ar: "حساب استنزاف ميزانية الأخطاء وإعلان توقف المسارات القديمة (Sunset Header)"
          },
          codeLanguage: "typescript",
          codeSnippet: `// Example SLO: 99.9% availability monthly => Error Budget = 0.1% failed requests
function checkSloBurnAlert(totalReqsWindow: number, error5xxCount: number, sloTarget = 0.999): string {
  if (totalReqsWindow < 100) return "OK (low traffic sample)";
  const allowedErrorRate = 1 - sloTarget; // 0.001
  const actualErrorRate = error5xxCount / totalReqsWindow;
  const burnMultiplier = actualErrorRate / allowedErrorRate;
  return burnMultiplier >= 14.4
    ? \`PAGE ON-CALL: Burning 30d budget at \${burnMultiplier.toFixed(1)}x speed!\`
    : "OK: Within Error Budget";
}

console.log(checkSloBurnAlert(10_000, 150)); // 1.5% errors = 15x faster than 0.1% budget!
console.log(checkSloBurnAlert(10_000, 4));   // Minor noise cleanly absorbed`,
          expectedOutput: `PAGE ON-CALL: Burning 30d budget at 15.0x speed!\nOK: Within Error Budget`,
          content: {
            en: `Notice how multiplying \`burnRate = actualErrorRate / allowedErrorRate\` makes alerting intuitive across services of wildly different sizes:
- Burning **14.4x faster** consumes **2% of an entire 30-day SLO allowance in just 1 hour** - a clear user-impacting incident worth immediate intervention.
- Transient 4-error blips never clutter engineer Slack channels or wake sleeping staff unnecessarily!`,
            ar: `معادلة مضاعف الاستنزاف تجعل قرار التنبيه موضوعياً عبر كل الخدمات:
- معدل حرق يفوق **14.4 ضعفاً** يعني أن 2% من ميزانية أخطاء الشهر الكامل تضيع خلال ساعة واحدة فقط، مما يستدعي تدخلاً فورياً.
- أما 4 أخطاء عابرة وسط 10,000 طلب فتُمتص بهدوء دون إزعاج المطورين.`
          },
          questions: [
            {
              id: "chk-se-maint-s3-a",
              question: {
                en: "Why should high-urgency on-call pager alerts trigger on sustained SLO Burn Rate rather than single 1-minute CPU spikes?",
                ar: "لماذا يفضّل ربط تنبيهات المناوبة العاجلة بمعدل حرق SLO المستمر بدلاً من ارتفاع المعالج لدقيقة واحدة؟"
              },
              options: [
                { id: "a", text: { en: "Because CPU spikes do not automatically equal failed user requests, reducing alert fatigue", ar: "لأن ارتفاع المعالج المؤقت لا يعني دائماً فشل المستخدمين، مما يمنع إرهاق التنبيهات" } },
                { id: "b", text: { en: "Because modern Linux kernels forbid reading CPU telemetry counters", ar: "لأن نواة لينكس تمنع برامج المراقبة من قراءة استهلاك المعالج" } },
                { id: "c", text: { en: "Because SLO burn metrics permanently fix SQL database locks themselves", ar: "لأن مؤشرات SLO تعالج قفل قواعد البيانات تلقائياً بدون تدخل" } },
                { id: "d", text: { en: "Because disabling CPU alarms compresses log storage into RAID 0 arrays", ar: "لأن تعطيل إنذار المعالج يضغط السجلات داخل مصفوفات RAID 0" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Paging strictly on user-facing error budget consumption guarantees engineers investigate real user pain cleanly while troubleshooting CPU/disk inside graphs afterwards.",
                ar: "التنبيه على تأثير المستخدم الفعلي يضمن عدم إزعاج المهندس إلا في المشكلات المؤثرة، مع إبقاء مقاييس المعالج للتشخيص اللاحق."
              }
            }
          ]
        },
        {
          id: "sec-se-maint-s3-lab",
          type: "interactive",
          interactiveModuleId: "system-design-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Spotting Bottleneck Degradation & P95/P99 Latency Shifts",
            ar: "المختبر التفاعلي: مراقبة تدهور الكمون P95 وتأثير العنق الزجاجي"
          },
          content: {
            en: `Open the System Design Simulator above to inspect maintenance bottlenecks over time:
- Push arrival RPS up toward storage saturation and watch **P95 latency soar nonlinearly cleanly long before throughput caps out**!
- Toggle caching or async buffers to witness immediate tail-latency stabilization cleanly.`,
            ar: `استخدم محاكي تصميم الأنظمة أعلاه لمراقبة مؤشرات الإنتاج عبر الوقت:
- ارفع معدل الطلبات قرب تشبع قاعدة البيانات لتشاهد قفزة **الكمون P95** بشكل حاد قبل الانهيار الكامل.
- جرب تفعيل الكاش والطوابير غير المتزامنة لتلمس أثرها الفوري على استقرار النظام.`
          }
        },
        {
          id: "sec-se-maint-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Sustainable Operations & Evolution Summary",
            ar: "خلاصة الاستدامة والصيانة وتطور الأنظمة"
          },
          content: {
            en: `- **Symptom-driven Paging**: Wake on SLO user burn; graph resources for deep diagnosis.
- **Keep Tech Debt Visible**: Refactor using Strangler Fig + characterization tests without freezing business launches.
- **Scream Tests**: Turn off legacy routes reversibly via flags first before destroying historical data/tables.`,
            ar: `- **تنبيه يركز على الأعراض**: استجب عند استنزاف SLO، واستخدم الرسوم البيانية لتحديد الجذر.
- **عزل إعادة الهيكلة**: حدّث الموروث تدريجياً بغطاء اختبارات الوصف (Characterization Tests).
- **اختبار الصراخ قبل الهدم**: عطل المسارات القديمة مؤقتاً بقابلية الإرجاع قبل حذفها نهائياً.`
          },
          questions: [
            {
              id: "chk-se-maint-s3-b",
              question: {
                en: "What is the safest first operational check before permanently deleting an old API endpoint that appears unused in access logs?",
                ar: "ما الإجراء الأسلم قبل الحذف النهائي لنقطة API قديمة تبدو غير مستخدمة في السجلات؟"
              },
              options: [
                { id: "a", text: { en: "Announce deprecation headers and disable it temporarily behind a reversible toggle", ar: "إعلان التوقف وتمريرها بتعطيل مؤقت قابل للإرجاع السريع (Scream Test) قبل الحذف النهائي" } },
                { id: "b", text: { en: "Drop the underlying database tables immediately without staging validation", ar: "حذف جداول قاعدة البيانات المرتبطة بها فوراً من الإنتاج" } },
                { id: "c", text: { en: "Turn off structured logs across all backend services cleanly", ar: "إيقاف السجلات المهيكلة في كافة خدمات الخلفية" } },
                { id: "d", text: { en: "Rewrite HTTP GET routes directly into unauthenticated WebSocket tunnels", ar: "تحويل مسارات GET فوراً إلى قنوات اتصال غير مصادق عليها" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Disabling reversibly (returning HTTP 410 / Sunset first behind a flag) verifies whether hidden cron jobs or partners still rely on it before irreversible teardown.",
                ar: "التعطيل القابل للإرجاع يكشف أي عميل صامت أو مهمة مجدولة ما زالت تعتمد عليها دون مجازفة فقدان البيانات."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-pm-initiation-scope": [
    {
      id: "sess-pm-scope-baseline-ccb",
      title: {
        en: "Scope Baseline Governance, Change Control Board & Sign-Off Closure",
        ar: "حوكمة خط الأساس للنطاق، لجنة التحكم بالتغيير CCB، وإغلاق التسليمات"
      },
      description: {
        en: "Protect project teams cleanly against unbudgeted ad-hoc scope bloat: anchor the Scope Baseline (Scope Statement + WBS + WBS Dictionary), route revisions via Change Control Boards, and verify formal Sponsor acceptance.",
        ar: "احمِ فريق العمل من التوسع العشوائي غير الممول: ثبت خط أساس النطاق، ومرّر الطلبات عبر لجنة التحكم بالتغيير (CCB)، ونفّذ إجراءات قبول المخرجات رسمياً."
      },
      objectives: {
        en: [
          "Explain the 3 components of the official Scope Baseline (Scope Statement + WBS + WBS Dictionary)",
          "Route late change proposals through Change Control Board (CCB) triage rather than informal chat promises",
          "Run formal Deliverable Validate Scope sign-offs before closing project milestones cleanly"
        ],
        ar: [
          "شرح المكونات الثلاثة لخط أساس النطاق (بيان النطاق، هيكل WBS، وقاموس WBS)",
          "توجيه أي طلب تغيير عبر مسار لجنة التحكم بالتغيير CCB بدلاً من الوعود الشفهية في المحادثات",
          "تنفيذ خطوات التحقق الرسمي من المخرجات وقبول الراعي قبل إغلاق المرحلة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "PMI: Scope Management & Change Control Concepts",
          url: "https://www.pmi.org/pmbok-guide-standards",
          type: "documentation",
          source: "PMI",
          category: "Project Management",
          language: "bilingual",
          description: {
            en: "Foundational project governance separating approved baselines from formal change control revisions.",
            ar: "مرجع إدارة النطاق وتثبيت خط الأساس والتحكم الرسمي بالتغييرات."
          }
        },
        {
          title: "Atlassian: Managing Scope Creep Cleanly",
          url: "https://www.atlassian.com/work-management/project-management/scope-creep",
          type: "article",
          source: "Atlassian",
          category: "Scope Governance",
          language: "bilingual",
          description: {
            en: "Practical tactics identifying hidden gold plating and unauthorized scope growth early.",
            ar: "خطوات عملية لاكتشاف زحف النطاق المبكر والتعامل المهني معه."
          }
        }
      ],
      sections: [
        {
          id: "sec-pm-scope-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Locking the Scope Baseline, Running CCB Reviews & Formal Acceptance",
            ar: "تثبيت خط أساس النطاق ولجنة التغيير CCB وإغلاق التسليمات"
          },
          content: {
            en: `Once stakeholders sign the Charter and WBS, the team establishes the **Scope Baseline**: a three-part contract pairing **(1) Project Scope Statement** (including explicit Scope Exclusions!), **(2) WBS Hierarchy**, and **(3) WBS Dictionary** (acceptance definitions per work package).

### 1. Saying "Yes, Via Process" Through the Change Control Board (CCB)
When an executive casually texts a developer *"Just add PDF export quickly before Friday"*, unstructured teams say *"sure"* - quietly leaking days of unestimated engineering + QA work (**Scope Creep**). Disciplined PMs log a **Change Request (CR)** showing exact Time/Budget/Risk cost and bring it to the **CCB** (Sponsor + PM + Tech Lead): approve extra budget/days cleanly, swap out an equal-sized feature cleanly, or defer it to Phase 2!

### 2. Validate Scope vs Control Quality
- **Control Quality** happens first *internally*: QA verifies software meets bug-free specs.
- **Validate Scope** happens *externally*: Client / Sponsor formally reviews the working increment against WBS Dictionary acceptance rules and signs **Phase Acceptance**.`,
            ar: `بعد اعتماد الميثاق وتفكيك العمل، يُثبَّت **خط أساس النطاق (Scope Baseline)** كمرجع ملزم من ثلاثة عناصر: **بيان النطاق (مع قائمة المستبعدات الصريحة)** + **هيكل WBS** + **قاموس WBS** الذي يوضح معيار قبول كل حزمة عمل.

### 1. قول "نعم عبر الآلية الصحيحة" أمام لجنة CCB
عندما يطلب مسؤول في محادثة عابرة إضافة ميزة قبل الجمعة دون تمديد الموعد، تؤدي الاستجابة العشوائية إلى **زحف النطاق**. يوثق مدير المشروع طلباً رسمياً (CR) يوضح الكلفة الزمنية والمالية لتختار **لجنة التحكم بالتغيير (CCB)**: إما إضافة ميزانية ووقت، أو استبدال ميزة مكافئة، أو ترحيلها للمرحلة الثانية.

### 2. التحقق من النطاق مقابل ضبط الجودة
- **ضبط الجودة (Control Quality)**: فحص داخلي يثبت خلو العمل من الأخطاء.
- **التحقق من النطاق (Validate Scope)**: عرض رسمي يحصل به المشروع على توقيع قبول العميل أو الراعي.`
          }
        },
        {
          id: "sec-pm-scope-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "WBS Dictionary Entry & Change Request Impact Evaluation",
            ar: "نموذج بطاقة قاموس WBS وتقييم طلب تغيير في لجنة CCB"
          },
          codeLanguage: "text",
          codeSnippet: `=== WBS Work Package 2.3: Checkout Coupon Validation ===
Included: Fixed % & flat EGP discount codes, per-user redemption limit = 1.
Excluded: Multi-tier B2B wholesale pricing rules (Phase 2).
Acceptance: 99.9% integration test pass + audit row written per redemption.

=== Change Request CR-014 Triage ===
Request: "Support stackable double-promo codes in v1 checkout."
Impact : +3.5 Dev days, +2 QA security regression days, +1 risk (negative subtotal edge).
CCB Decision Options:
  [A] Defer CR-014 to Milestone 2 (keep v1 launch Friday intact)
  [B] Swap out WBS 2.4 CSV Export cleanly to fund CR-014 inside same sprint`,
          expectedOutput: `Baseline integrity preserved cleanly without silent schedule erosion.`,
          content: {
            en: `Notice why **Explicit Exclusions** inside WBS 2.3 save hours of conflict later:
- When a stakeholder asks *"Why aren't B2B tiered bulk discounts here yet?"*, you point calmly to a signed exclusion line agreed on Day 1 rather than arguing from memory!
- Option **[B]** exemplifies mature scope trade-off negotiation: giving stakeholders *freedom to reprioritize* while strictly defending finite team hours!`,
            ar: `توثيق **المستبعدات الصريحة (Excluded)** في قاموس WBS يغلق باب الجدل المستقبلي تماماً، كما تمنح خيارات لجنة **CCB** العميل حرية اختيار ما يدخل النطاق مع حماية وقت الفريق من التآكل الصامت.`
          },
          questions: [
            {
              id: "chk-pm-scope-s3-a",
              question: {
                en: "Which artifact combines the Project Scope Statement, WBS tree, and WBS Dictionary to govern project change requests?",
                ar: "أي مرجع يجمع بين بيان النطاق وشجرة WBS وقاموس WBS ليُقاس عليه أي طلب تغيير؟"
              },
              options: [
                { id: "a", text: { en: "The Official Scope Baseline", ar: "خط أساس النطاق الرسمي (Scope Baseline)" } },
                { id: "b", text: { en: "Daily Compiler Warning Log", ar: "سجل تحذيرات المترجم اليومي" } },
                { id: "c", text: { en: "Public CDN CSS Caching Manifest", ar: "ملف إعدادات التخزين المؤقت لخطوط الواجهة" } },
                { id: "d", text: { en: "Emergency Database Rollback Script", ar: "ملف التراجع الطارئ لقاعدة البيانات" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "The Scope Baseline comprises Scope Statement + WBS + WBS Dictionary, acting as the official yardstick against which CCB evaluates all proposed additions.",
                ar: "يتكون خط أساس النطاق من بيان النطاق وهيكل WBS وقاموسه، ويمثل الميزان الرسمي الذي تحاكمه لجنة CCB."
              }
            }
          ]
        },
        {
          id: "sec-pm-scope-s3-lab",
          type: "interactive",
          interactiveModuleId: "pm-scheduler-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Inspecting How Scope Additions Shift Schedule Critical Paths",
            ar: "المختبر التفاعلي: قياس أثر إضافة مهام جديدة على المسار الحرج"
          },
          content: {
            en: `Open the PM Scheduler Visualizer above to observe scope-to-schedule impact:
- Inspect baseline tasks and total delivery span.
- Notice adding an unbudgeted task directly onto a zero-float Critical Path chain pushes the **entire final delivery milestone outward day-for-day** unless swapped cleanly with lower-priority scope!`,
            ar: `استخدم محاكي جدولة المشاريع لملاحظة أثر التوسع غير المخطط:
- راقب طول المسار الأساسي للمهام وتوقيت الإنجاز النهائي.
- أدرك أن إضافة مهمة جديدة على سلسلة المسار الحرج تؤخر موعد الإطلاق يوماً بيوم ما لم تُستبدل بمهمة أقل أولوية.`
          }
        },
        {
          id: "sec-pm-scope-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Baseline Governance & Acceptance Summary",
            ar: "خلاصة حوكمة النطاق وإغلاق المخرجات"
          },
          content: {
            en: `- **Three-piece Scope Baseline**: Always maintain Scope Statement + WBS + WBS Dictionary together.
- **Zero Side-Door Requests**: Funnelling ad-hoc feature asks through Change Control protects velocity, quality, and deadlines.
- **Formal Acceptance**: Quality Verification (internal) comes before Sponsor Scope Validation (external sign-off).`,
            ar: `- **ثالوث خط الأساس**: بيان النطاق + شجرة WBS + قاموسها مع توضيح المستبعدات.
- **إغلاق الأبواب الجانبية**: تمرير الطلبات الجديدة عبر CCB يصون الجودة والموعد.
- **تسلسل القبول**: ضبط الجودة الداخلي يسبق قبول العميل الرسمي للمخرجات.`
          },
          questions: [
            {
              id: "chk-pm-scope-s3-b",
              question: {
                en: "How do internal `Control Quality` and client-facing `Validate Scope` differ in execution order and purpose?",
                ar: "ما الفرق التنظيمي والزمني بين ضبط الجودة الداخلي (`Control Quality`) والتحقق من النطاق (`Validate Scope`)؟"
              },
              options: [
                { id: "a", text: { en: "Control Quality checks internal correctness first before Validate Scope seeks formal Sponsor acceptance", ar: "يفحص Control Quality صحة المخرج داخلياً أولاً قبل عرضها على الراعي للقبول الرسمي في Validate Scope" } },
                { id: "b", text: { en: "Validate Scope deletes unit tests permanently before internal QA reviews begin", ar: "يحذف Validate Scope اختبارات الوحدة نهائياً قبل بدء الفحص الداخلي" } },
                { id: "c", text: { en: "Control Quality computes PERT variances solely after project closure finishes", ar: "يحسب Control Quality تباين PERT بعد إغلاق المشروع تماماً" } },
                { id: "d", text: { en: "Both processes execute exclusively inside database ACID isolation transactions", ar: "كلاهما إجراآن تقنيان يخصان مستوى عزل المعاملات في القاعدة فقط" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Teams verify deliverable correctness internally via Control Quality first, then present tested increments to customers/sponsors during Validate Scope for formal sign-off.",
                ar: "تُراجع الجودة داخلياً أولاً لاكتشاف العيوب قبل أن يحصل المشروع على موافقة العميل والراعي الرسمية."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-pm-estimation-scheduling": [
    {
      id: "sess-pm-evm-resource-leveling",
      title: {
        en: "Resource Leveling, Earned Value Management (SPI/CPI) & Re-Baselining",
        ar: "تسوية الموارد، إدارة القيمة المكتسبة (SPI/CPI)، وإعادة ضبط خط الأساس"
      },
      description: {
        en: "Fix unrealistic CPM schedules when one specialist is assigned to three parallel tasks via Resource Leveling/Smoothing, track budget vs progress truthfully with EVM (EV, PV, AC, CPI, SPI), and re-baseline cleanly.",
        ar: "عالج الجداول الوهمية الناتجة عن تعارض الموارد عبر التسوية والتنعيم، وراقب صحة الجدول والميزانية موضوعياً عبر إدارة القيمة المكتسبة (EVM)، وتعلّم توقيت إعادة خط الأساس."
      },
      objectives: {
        en: [
          "Contrast Resource Leveling (may extend project finish date) vs Resource Smoothing (stays within Free/Total Float)",
          "Calculate Earned Value metrics cleanly: Cost Performance Index (`CPI = EV / AC`) and Schedule Index (`SPI = EV / PV`)",
          "Interpret CPI < 1 or SPI < 1 early warning signals objectively to adjust forecasts (`EAC`) before crisis"
        ],
        ar: [
          "التمييز بين تسوية الموارد (قد يمدد تاريخ الانتهاء) وتنعيم الموارد (يتحرك ضمن الفائض الزمني فقط)",
          "حساب مؤشرات القيمة المكتسبة بدقة: كفاءة التكلفة `CPI = EV / AC` وكفاءة الجدول `SPI = EV / PV`",
          "تفسير إنذارات هبوط المؤشرات تحت 1.0 لحساب التقدير عند الإتمام EAC مبكراً"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 35,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "PMI: Earned Value Management Essentials",
          url: "https://www.pmi.org/learning/library/earned-value-management-systems-analysis-8026",
          type: "article",
          source: "PMI",
          category: "Earned Value",
          language: "bilingual",
          description: {
            en: "Applying PV, EV, AC, CPI, and SPI objectively across engineering milestones.",
            ar: "تطبيق مؤشرات القيمة المكتسبة لقياس الأداء الفعلي للجدول والميزانية."
          }
        },
        {
          title: "Atlassian: Resource Leveling vs Resource Smoothing",
          url: "https://www.atlassian.com/work-management/project-management/resource-leveling",
          type: "article",
          source: "Atlassian",
          category: "Scheduling",
          language: "bilingual",
          description: {
            en: "Resolving overloaded specialist bottlenecks cleanly without fantasy parallel timelines.",
            ar: "معالجة تعارض الموارد الحرجة عند اشتراك متخصص واحد في مهام متوازية."
          }
        }
      ],
      sections: [
        {
          id: "sec-pm-est-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "When CPM Meets Reality: Resource Leveling & Earned Value Math",
            ar: "مواجهة الجدول بالواقع: تسوية الموارد وإدارة القيمة المكتسبة"
          },
          content: {
            en: `Pure Critical Path networks assume infinite staff: Task B and Task C sit in parallel cleanly on paper, yet both require **the single Senior DB Architect**! Running both simultaneously schedules 16-hour days inside spreadsheets. Two scheduling adjustments resolve this:
- **Resource Smoothing**: Shifts tasks *strictly within their available Total Float*, never pushing the project finish date later! Works only if float covers conflicts.
- **Resource Leveling**: Delays dependent or conflicting tasks until the shared specialist frees up - which **can extend the critical path and end date** honestly!

### Earned Value Management (EVM): Truth Over "% Budget Spent"
Spending 50% of budget halfway through time sounds on track **until you discover only 30% of real WBS scope is built!** EVM integrates Scope + Time + Cost into three clean numbers:
- **PV (Planned Value)**: Planned worth scheduled to finish by today (\$50k).
- **EV (Earned Value)**: Planned worth of work *actually completed* by today (\$30k).
- **AC (Actual Cost)**: Cash actually burned by today (\$40k).
Then check: **\`SPI = EV / PV = 0.60\` (< 1.0 means behind schedule!)** and **\`CPI = EV / AC = 0.75\` (< 1.0 means over budget / low value per dollar!)**.`,
            ar: `يفترض مخطط المسار الحرج مثالية توفر الأشخاص؛ فقد يضع مهمتين بالتوازي رغم اعتمادهما على **نفس مهندس قواعد البيانات الوحيد**! لحل هذا التضارب نستخدم:
- **تنعيم الموارد (Smoothing)**: تحريك المهام غير الحرجة *ضمن فائضها الزمني فقط* دون تغيير موعد النهاية.
- **تسوية الموارد (Leveling)**: تأخير المهام المتزاحمة لحين تفرّغ الشخص المشترك، مما **قد يمدّد تاريخ نهاية المشروع** لكنه يقدم خطة صادقة قابلة للتنفيذ.

### إدارة القيمة المكتسبة EVM: كشف الحقيقة وراء الميزانية
صرف 50% من الميزانية في منتصف الزمن قد يبدو طبيعياً، لكن لو أُنجز 30% فقط من العمل فالمشروع متأخر ومكلف! نقيس:
- **PV (القيمة المخططة)**: قيمة العمل المقرر إنجازه حتى اليوم (50 ألف).
- **EV (القيمة المكتسبة)**: القيمة المخططة لما **أُنجز فعلاً** حتى اليوم (30 ألف).
- **AC (التكلفة الفعلية)**: ما دُفع فعلياً حتى اليوم (40 ألف).
هنا يعطي **\`SPI = EV / PV = 0.60\` (تأخر زمني)** و**\`CPI = EV / AC = 0.75\` (تجاوز ميزانية)**. كل قيمة تحت **\`1.0\`** هي جرس إنذار واضح.`
          }
        },
        {
          id: "sec-pm-est-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Calculating SPI, CPI & Projected Final Cost (EAC)",
            ar: "حساب مؤشرات القيمة المكتسبة والتكلفة المتوقعة عند الإتمام EAC"
          },
          codeLanguage: "python",
          codeSnippet: `def earned_value_report(bac: float, pv: float, ev: float, ac: float) -> dict:
    spi = round(ev / pv, 2)
    cpi = round(ev / ac, 2)
    # Estimate At Completion assuming current cost efficiency persists:
    eac = round(bac / cpi, 2)
    return {
        "SPI": spi,
        "CPI": cpi,
        "schedule_status": "On/Ahead" if spi >= 1.0 else "Behind Schedule",
        "cost_status": "Under/On Budget" if cpi >= 1.0 else "Over Budget",
        "EAC_projected_total": eac,
    }

print(earned_value_report(bac=100_000, pv=50_000, ev=30_000, ac=40_000))`,
          expectedOutput: `{'SPI': 0.6, 'CPI': 0.75, 'schedule_status': 'Behind Schedule', 'cost_status': 'Over Budget', 'EAC_projected_total': 133333.33}`,
          content: {
            en: `See how powerfully **\`EAC = BAC / CPI\`** forecasts trouble long before cash runs dry:
- Original total project budget (\`BAC\`) was \`$100,000\`. Because every \`$1\` spent is delivering only \`$0.75\` of completed WBS value (\`CPI = 0.75\`), continuing at this pace will cost **\`$133,333\`**!
- Surfacing \`+$33k\` projected overrun halfway in gives the Sponsor and CCB real choices early.`,
            ar: `انظر كيف تنبّئك معادلة \`EAC = BAC / CPI\` مبكراً قبل نفاد الميزانية:
- الميزانية الأصلية (\`BAC\`) كانت \`100,000\`، وبما أن كفاءة الإنفاق \`0.75\` فقط، فإن استمرار نفس الأداء سيرفع التكلفة النهائية إلى \`133,333\`؛ مما يمنح الإدارة وقتاً مبكراً لتعديل المسار.`
          },
          questions: [
            {
              id: "chk-pm-est-s3-a",
              question: {
                en: "If a project hits month 3 with Planned Value (PV) = $40k, Earned Value (EV) = $50k, and Actual Cost (AC) = $45k, what is its true status?",
                ar: "إذا بلغ المشروع شهره الثالث وكانت القيمة المخططة PV = 40k، المكتسبة EV = 50k، والتكلفة الفعلية AC = 45k، فما حالته الصحيحة؟"
              },
              options: [
                { id: "a", text: { en: "Ahead of schedule (SPI = 1.25) AND under budget (CPI = 1.11)", ar: "متقدم عن الجدول (SPI = 1.25) وداخل/تحت الميزانية (CPI = 1.11)" } },
                { id: "b", text: { en: "Behind schedule cleanly and significantly over budget", ar: "متأخر عن الجدول ومتجاوز للميزانية بشكل حرج" } },
                { id: "c", text: { en: "Exactly 50% behind on Earned Value requiring immediate shutdown", ar: "متأخر بنسبة 50% في القيمة المكتسبة ويجب إغلاقه فوراً" } },
                { id: "d", text: { en: "EVM math invalid whenever EV exceeds planned PV", ar: "الحساب غير صالح رياضياً متى تجاوزت EV قيمة PV" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "SPI = EV/PV = 50/40 = 1.25 (> 1 means ahead of planned schedule), and CPI = EV/AC = 50/45 = 1.11 (> 1 means earning more value per dollar spent!).",
                ar: "بما أن `SPI = 50/40 = 1.25` أكبر من 1 فالمشروع متقدم زمنياً، وبما أن `CPI = 50/45 = 1.11` أكبر من 1 فتكلفة الإنجاز أقل من المخطط."
              }
            }
          ]
        },
        {
          id: "sec-pm-est-s3-lab",
          type: "interactive",
          interactiveModuleId: "pm-scheduler-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Examining Total Float Buffers for Resource Smoothing",
            ar: "المختبر التفاعلي: استغلال الفائض الزمني لتنعيم الموارد دون تأخير الإطلاق"
          },
          content: {
            en: `Use the PM Scheduler Visualizer above to separate flexible from rigid tasks:
- Locate **Critical Path tasks (\`Float = 0\`)**: moving any of these by 1 day directly delays the end date (**Resource Leveling impact**).
- Locate **off-critical tasks (\`Float > 0\`)**: sliding those inside their Float window resolves specialist bottlenecks with **zero end-date delay (Resource Smoothing)**!`,
            ar: `استخدم محاكي جدولة المشاريع لتمييز المهام المرنة عن الحرجة:
- حدّد مهام المسار الحرج (**\`Float = 0\`**): أي إزاحة لها لحل تعارض الأشخاص تؤخر نهاية المشروع حتماً (Leveling).
- وحدد المهام ذات الفائض الموجب (**\`Float > 0\`**): يمكنك تحريكها داخل فائضها لفض الاشتباك دون أي تأخير نهائي (Smoothing).`
          }
        },
        {
          id: "sec-pm-est-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Resource Constraints & Earned Value Checklist",
            ar: "خلاصة قيود الموارد وإدارة القيمة المكتسبة"
          },
          content: {
            en: `- **Smoothing vs Leveling**: Smoothing preserves the finish date inside Total Float; Leveling prevents impossible specialist overloads even if the end date slips.
- **Memorize EVM signs cleanly**: **\`> 1.0\` is GOOD** for both \`SPI (EV/PV)\` and \`CPI (EV/AC)\`; **\`< 1.0\` signals delay or overspend**.
- **Never hide variance**: Re-baseline ONLY via formal CCB approval when original assumptions change permanently.`,
            ar: `- **التنعيم مقابل التسوية**: التنعيم يحافظ على موعد النهاية باستخدام الفائض فقط، والتسوية تحل التضارب المستحيل حتى لو امتد الموعد.
- **قاعدة المؤشرات**: كل نتيجة **فوق \`1.0\` ممتازة** في \`SPI\` و\`CPI\`، وكل قيمة **تحت \`1.0\` تعني تأخراً أو تجاوز تكلفة**.
- **أمانة خط الأساس**: لا تعِد ضبط خط الأساس سراً لإخفاء التأخير، بل فقط بقرار CCB رسمي.`
          },
          questions: [
            {
              id: "chk-pm-est-s3-b",
              question: {
                en: "Which scheduling technique strictly preserves the committed project end date by adjusting non-critical tasks ONLY within their available Float?",
                ar: "أي أسلوب جدولة يلتزم تماماً بموعد تسليم المشروع الأصلي عبر تحريك المهام غير الحرجة داخل فائضها الزمني فقط؟"
              },
              options: [
                { id: "a", text: { en: "Resource Smoothing", ar: "تنعيم الموارد (Resource Smoothing)" } },
                { id: "b", text: { en: "Unbounded Crashing", ar: "الضغط العشوائي للتكاليف بدون قيود" } },
                { id: "c", text: { en: "Zero-Float Leveling", ar: "إلغاء كل الفوائض وإعادة البداية" } },
                { id: "d", text: { en: "Deleting Critical Paths", ar: "حذف المسار الحرج من مخطط الشبكة" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Resource Smoothing balances workload strictly inside Total/Free Float so completion deadlines stay untouched, whereas Resource Leveling can shift critical paths and extend finish dates.",
                ar: "يعيد تنعيم الموارد توزيع العمل داخل هامش الفائض فقط فلا يمس الموعد النهائي للمشروع."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-pm-kanban-metrics": [
    {
      id: "sess-pm-sle-monte-carlo-review",
      title: {
        en: "Service Level Expectations (SLE), Flow Efficiency & Cycle-Time Outliers",
        ar: "توقعات مستوى الخدمة (SLE)، كفاءة التدفق، وتحليل شواذ زمن الدورة"
      },
      description: {
        en: "Stop quoting fake 'average cycle time' promises to users: set 85th-percentile Service Level Expectations (SLE), expose massive invisible wait queues with Flow Efficiency audits, and run weekly Aging WIP reviews.",
        ar: "توقّف عن إعطاء وعود بناءً على المتوسط المضلل: استبدله بنسبة الثقة 85% (SLE)، واكتشف أزمنة الانتظار الميتة بقياس كفاءة التدفق (Flow Efficiency)، وعالج المهام الشائخة أسبوعياً."
      },
      objectives: {
        en: [
          "Why 85th-percentile SLE outperforms mean average cycle times on skewed real-world work items",
          "Calculate Flow Efficiency (`Active Touch Time / Total Lead Time`) uncovering hidden review/approval queues",
          "Conduct Aging WIP reviews catching stalled cards early before they become cycle-time outliers"
        ],
        ar: [
          "تفسير تفوّق المئين 85 (SLE) على المتوسط الحسابي في التنبؤ بوقت إنجاز المهام ذات التوزيع المنحرف",
          "حساب كفاءة التدفق لكشف نسبة الانتظار الميت أمام بوابات المراجعة والاعتماد",
          "إدارة اجتماعات مراجعة الأعمال الشائخة (Aging WIP) لإنقاذ المهام المعلّقة مبكراً"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Kanban Guide: Service Level Expectation (SLE) & Flow Metrics",
          url: "https://kanbanguides.org/english/",
          type: "documentation",
          source: "Kanban Guides",
          category: "Flow Delivery",
          language: "bilingual",
          description: {
            en: "Official Kanban standard defining WIP, Cycle Time, Throughput, Work Item Age, and SLE.",
            ar: "الدليل القياسي لأربعة مقاييس لتدفق كانبان وتوقعات مستوى الخدمة SLE."
          }
        },
        {
          title: "ActionableAgile / Dan Vacanti: Forecasting Beyond Averages",
          url: "https://roadmap.sh/engineering-manager",
          type: "roadmap",
          source: "roadmap.sh",
          category: "Delivery Metrics",
          language: "bilingual",
          description: {
            en: "Why percentiles (85th) beat average delivery dates across engineering workflows.",
            ar: "أهمية المئينيات الإحصائية في وعود التسليم الهندسية."
          }
        }
      ],
      sections: [
        {
          id: "sec-pm-metrics-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Percentiles Over Averages: SLE, Flow Efficiency & Work Item Age",
            ar: "المئينيات قبل المتوسطات: SLE وكفاءة التدفق وعمر البطاقات"
          },
          content: {
            en: `Imagine 9 tasks finish in **1 day**, and 1 blocked security task takes **41 days**. The **"average cycle time" equals 5 days** - yet ZERO tasks actually took 5 days, and promising stakeholders "typically 5 days" breaks trust whenever another item hits 25 days!

### 1. Service Level Expectation (SLE) Using 85th Percentile
Healthy Kanban teams sort finished Cycle Times and read the **85th percentile** (e.g., **"85% of our items finish in 6 days or fewer"**). Pair this live during standups with **Work Item Age**: if an active card hits Day 4 (above half the 6-day SLE) and sits stuck awaiting DB review, teammates swarm to clear it *before* it misses SLE!

### 2. Flow Efficiency Reveals Where Time Really Leaks
\`Flow Efficiency = (Active Work Hours / Total Cycle Time Hours) * 100%\`. Most engineering teams are shocked to measure **10% to 15% Flow Efficiency**! Why? Developers finish coding in **6 hours**, then the PR sits idle **48 hours** waiting across QA handoffs, Staging deploys, and approval queues! Fixing wait queues yields 5x speedups without making anyone type faster.`,
            ar: `تخيّل أن 9 مهام انتهت في **يوم واحد** ومهمة عالقة استغرقت **41 يوماً**. المتوسط الحسابي يساوي **5 أيام**، رغم أن هذه المدة لا تمثل الواقع إطلاقاً!

### 1. توقع مستوى الخدمة (SLE) عند المئين 85
تقيس فرق Kanban الناضجة المئين 85 (مثال: **"85% من مهامنا تنجز خلال 6 أيام أو أقل"**). وخلال الاجتماع اليومي يراقب الفريق **عمر المهمة النشطة (Work Item Age)**، فإذا بلغت بطاقة اليوم الرابع دون حركة ينصبّ الاهتمام على فك عقدتها قبل كسر سقف الـ SLE.

### 2. كفاءة التدفق (Flow Efficiency): أين يضيع الوقت فعلاً؟
تُحسب بقسمة **ساعات العمل الفعلي على إجمالي زمن بقاء البطاقة منذ بدئها**؛ وتصدم كثير من الفرق عندما تكتشف أن الكفاءة لا تتجاوز **10% إلى 15%**! السبب أن البرمجة تستغرق 6 ساعات بينما تنتظر التذكرة يومين في طوابير المراجعة أو الاعتماد! تقليص طوابير الانتظار يسرّع التسليم 5 أضعاف دون إجهاد المطورين.`
          }
        },
        {
          id: "sec-pm-metrics-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Computing 85th-Percentile SLE & Flow Efficiency From Board Logs",
            ar: "حساب توقع الخدمة 85% SLE وكفاءة التدفق من سجل البطاقات"
          },
          codeLanguage: "python",
          codeSnippet: `import math

def flow_metrics(cycle_days: list[float], active_touch_hours: float, elapsed_hours: float) -> dict:
    sorted_days = sorted(cycle_days)
    idx_85 = math.ceil(0.85 * len(sorted_days)) - 1
    sle_85 = sorted_days[idx_85]
    efficiency_pct = round((active_touch_hours / elapsed_hours) * 100, 1)
    return {
        "mean_misleading": round(sum(cycle_days) / len(cycle_days), 1),
        "SLE_85pct_days": sle_85,
        "flow_efficiency_pct": efficiency_pct,
    }

# Skewed realistic sample + 8h active coding across 64h total wait/review cycle:
print(flow_metrics([1, 1, 2, 2, 2, 3, 3, 4, 18, 24], active_touch_hours=8, elapsed_hours=64))`,
          expectedOutput: `{'mean_misleading': 6.0, 'SLE_85pct_days': 18, 'flow_efficiency_pct': 12.5}`,
          content: {
            en: `Inspect every metric reported above closely:
1. Notice how **8 out of 10 cards finished within 4 days**, yet the 2 outliers pushed the mean to \`6.0\` and the honest \`85th percentile SLE\` to \`18\` days until outliers get rooted out!
2. \`flow_efficiency_pct = 12.5%\` tells leaders immediately: **"Stop trying to make devs type 10% faster - attack the 56 hours of review/handoff waiting!"**`,
            ar: `تأمل الأرقام الحقيقية المستخلصة من المثال:
1. رغم أن 80% من البطاقات انتهت في 4 أيام، رفع شذوذ بطاقتين المئين 85 إلى \`18\` يوماً حتى يُعالج سبب العرقلة.
2. كفاءة التدفق **12.5%** ترسل رسالة حاسمة للإدارة: **"التأخير لا يكمن في سرعة البرمجة، بل في 56 ساعة انتظار المراجعة والتسليم!"**`
          },
          questions: [
            {
              id: "chk-pm-metrics-s3-a",
              question: {
                en: "If a feature takes 5 active engineering hours yet waits 45 hours in code review and QA handoffs (50h total), what is its Flow Efficiency?",
                ar: "إذا استغرقت ميزة 5 ساعات عمل فعلي لكنها بقيت 45 ساعة في انتظار المراجعة والاختبار (الإجمالي 50 ساعة)، فما كفاءة التدفق؟"
              },
              options: [
                { id: "a", text: { en: "10% Flow Efficiency", ar: "كفاءة تدفق 10% فقط" } },
                { id: "b", text: { en: "90% Flow Efficiency", ar: "كفاءة تدفق 90% مثالية" } },
                { id: "c", text: { en: "50% Balanced Efficiency", ar: "كفاءة تدفق متوازنة 50%" } },
                { id: "d", text: { en: "100% Optimal Throughput", ar: "كفاءة تدفق كاملة 100%" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Flow Efficiency = 5h active / 50h total elapsed = 10%, demonstrating why shrinking queue wait times speeds delivery dramatically.",
                ar: "كفاءة التدفق = `5 / 50 = 10%`، مما يثبت أن تقليل وقت الانتظار في الطوابير هو أسرع طريق لتعجيل التسليم."
              }
            }
          ]
        },
        {
          id: "sec-pm-metrics-s3-lab",
          type: "interactive",
          interactiveModuleId: "pm-scheduler-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Shrinking Cycle Times & Queue Waiting Under Tight WIP",
            ar: "المختبر التفاعلي: تقليص الانتظار في الطوابير بخفض حدود العمل WIP"
          },
          content: {
            en: `Use the PM Scheduler Workbench above to observe how WIP alters Flow Efficiency directly:
- Watch intermediate **"Waiting / Review" queue lengths drop sharply** once upstream WIP ceilings stop flooding downstream reviewers with 12 simultaneous unreviewed PRs!`,
            ar: `استخدم محاكي التدفق أعلاه لمشاهدة ارتباط حدود WIP بكفاءة التدفق:
- راقب انكماش طوابير الانتظار فور وضع حد منطقي للمهام قيد التنفيذ يوقف إغراق المراجعين بعشرات التذاكر معاً!`
          }
        },
        {
          id: "sec-pm-metrics-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Flow Delivery & Forecasting Summary",
            ar: "خلاصة مقاييس التدفق والتنبؤ الصادق"
          },
          content: {
            en: `- **Never trust single averages on skewed data**: Communicate honest 85th-percentile SLE ranges + outlier lessons.
- **Measure Work Item Age daily**: Intervene early on stuck items instead of discovering them only after completion on a CFD.
- **Attack wait states before work speed**: Raising Flow Efficiency from 10% to 30% cuts customer lead times cleanly in third!`,
            ar: `- **تجنب الاعتماد على المتوسط وحده**: قدّم توقعات 85% SLE وعالج الحالات الشاذة.
- **راقب عمر المهام الجارية يومياً**: حرّك المهام المتعثرة قبل أن تصبح تأخيراً ضخماً.
- **هاجم أزمنة الانتظار**: رفع كفاءة التدفق من 10% إلى 30% يقلّص زمن التسليم للثلث فوراً.`
          },
          questions: [
            {
              id: "chk-pm-metrics-s3-b",
              question: {
                en: "Why should daily standups focus on `Work Item Age` of open cards rather than exclusively reciting what everyone finished yesterday?",
                ar: "لماذا ينبغي للاجتماع اليومي متابعة عمر المهام المفتوحة (`Work Item Age`) بدلاً من مجرد سرد ما فعله كل فرد أمس؟"
              },
              options: [
                { id: "a", text: { en: "Because Work Item Age catches stalled blockers while there is still time to swarm and save the SLE", ar: "لأن متابعة عمر البطاقة تكشف العوائق الجارية بينما لا يزال هناك متسع لإنقاذها قبل كسر SLE" } },
                { id: "b", text: { en: "Because yesterday's Git history is permanently wiped every midnight by Kanban boards", ar: "لأن تاريخ Git يحذف تلقائياً كل ليلة في لوحات كانبان" } },
                { id: "c", text: { en: "Because older tickets automatically convert CPU cores into extra L2 cache RAM", ar: "لأن التذاكر القديمة تضيف تلقائياً مساحة كاش للمعالج" } },
                { id: "d", text: { en: "Because aging reports erase all explicit pull exit definitions cleanly", ar: "لأن تقارير العمر تلغي سياسات السحب الصريحة بين الأعمدة" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Cycle Time is a lagging metric measured ONLY after a task ends; Work Item Age is a live leading signal letting teams rescue blocked items immediately.",
                ar: "زمن الدورة لا يُعرف إلا بعد انتهاء المهمة، أما عمر البطاقة المفتوحة فهو مؤشر قيادي حي للتدخل الفوري."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-pm-risk-stakeholders": [
    {
      id: "sess-pm-risk-triggers-escalation",
      title: {
        en: "Risk Triggers, Secondary Risks, Crisis Comms & Project Closure",
        ar: "مؤشرات الخطر المبكرة، المخاطر الثانوية، اتصالات الأزمات، وإغلاق المشروع"
      },
      description: {
        en: "Catch threats early with explicit Risk Triggers, plan around Secondary Risks spawned by mitigations themselves, execute disciplined crisis war-room communications, and archive Lessons Learned cleanly.",
        ar: "التقط التهديدات قبل انفجارها عبر مؤشرات الإنذار المبكر، واحسب حساب المخاطر الثانوية الناتجة عن خطط المعالجة نفسها، وأتقن التواصل وقت الأزمات وإغلاق الدروس المستفادة."
      },
      objectives: {
        en: [
          "Pair every high-priority Risk Register row with an objective quantitative Trigger + named Risk Owner",
          "Account for Secondary Risks and Residual Risks spawned directly by implementing a risk response",
          "Lead structured crisis status updates (Impact / Action / Owner / ETA) and complete formal Administrative Closure"
        ],
        ar: [
          "ربط كل خطر مرتفع الأولوية بمؤشر تفعيل رقمي واضح ومالك مسؤول للمتابعة",
          "احتساب المخاطر الثانوية والمخاطر المتبقية الناتجة مباشرة عن تطبيق خطة المواجهة",
          "صياغة تقارير الأزمات القيادية بوضوح وإتمام الإغلاق الإداري والدروس المستفادة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "PMI: Risk Register, Triggers & Secondary Risks",
          url: "https://www.pmi.org/pmbok-guide-standards",
          type: "documentation",
          source: "PMI",
          category: "Risk Governance",
          language: "bilingual",
          description: {
            en: "Standard methodology connecting quantitative risk monitoring to contingency fallbacks and administrative closure.",
            ar: "المنهجية القياسية لمراقبة المخاطر وتفعيل خطط الطوارئ وإغلاق المشاريع."
          }
        },
        {
          title: "Google SRE: Incident Management & Crisis Communication",
          url: "https://sre.google/sre-book/managing-incidents/",
          type: "documentation",
          source: "Google SRE",
          category: "Crisis Governance",
          language: "bilingual",
          description: {
            en: "Structured incident commander vs communications lead roles keeping updates calm and actionable.",
            ar: "تقسيم أدوار إدارة الأزمات وقنوات التواصل التنفيذي الهادئة."
          }
        }
      ],
      sections: [
        {
          id: "sec-pm-risk-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Triggers, Secondary Risks & Disciplined Crisis Communication",
            ar: "مؤشرات الإنذار، المخاطر الثانوية، والتواصل الهادئ وقت الأزمات"
          },
          content: {
            en: `A common mistake is filling a **Risk Register spreadsheet** once during kickoff and ignoring it until disaster hits! Living governance tracks **three critical properties**:

### 1. Risk Triggers + Contingency Plans
A **Risk Trigger** is an early-warning indicator showing a threat is about to materialize so the **Risk Owner** fires the pre-approved fallback immediately instead of debating for days! Example: *"If third-party Payment Sandbox certification isn't signed 10 days before launch (Trigger), activate pre-built Backup Gateway B (Contingency)."*

### 2. Secondary Risks vs Residual Risks
- **Residual Risk**: What smaller threat *remains left over* even after applying your mitigation (e.g., dual multi-AZ DB reduces outage risk from 10% down to 0.1%).
- **Secondary Risk**: A *brand-new threat created BY your chosen mitigation*! Example: switching to an external vendor mitigates engineering delay (**Avoid/Transfer**), yet creates **vendor API downtime risk (Secondary Risk)**!

### 3. Administrative Closure & Lessons Learned
No project is complete at prod launch: verify final vendor invoices, release shared contractors cleanly, and archive **actionable Lessons Learned** (specific templates/alerts fixed, NOT vague *"communicate better"* bullets!).`,
            ar: `من الأخطاء الشائعة إعداد سجل المخاطر يوم الانطلاق ثم نسيانه حتى تقع الكارثة! الإدارة الحية تعتمد ثلاثة مفاهيم عملية:

### 1. مؤشرات التفعيل وخطط الطوارئ
**مؤشر الخطر (Trigger)** هو علامة تحذير مبكرة تنبئ باقتراب وقوع التهديد ليطلق **مالك الخطر** الخطة الاحتياطية فوراً؛ مثلاً: *"إذا لم تُعتمد بيئة الدفع قبل الإطلاق بعشرة أيام (Trigger)، نفعّل بوابة الدفع البديلة الجاهزة (Contingency)."*

### 2. الخطر المتبقي مقابل الخطر الثانوي
- **الخطر المتبقي (Residual Risk)**: النسبة الضئيلة التي تبقى بعد تطبيق الحماية.
- **الخطر الثانوي (Secondary Risk)**: خطر **جديد ينشأ بسبب حلّك نفسه**! فالاستعانة بمزود خارجي تمنع تأخير البرمجة لكنها تُدخل خطر توقف خدمة المزود أو تغيّر أسعاره.

### 3. الإغلاق الرسمي والدروس المستفادة
لا ينتهي المشروع عند النشر: اقفل العقود والفواتير، وسجّل **دروساً عملية ملموسة** تعدل قوائم الفحص والقوالب القادمة بدلاً من جمل عامة لا تُنفذ.`
          }
        },
        {
          id: "sec-pm-risk-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Executive Crisis Update Template & Risk Register Schema",
            ar: "قالب تقرير الأزمات القيادي وسجل مراقبة المؤشرات"
          },
          codeLanguage: "text",
          codeSnippet: `=== Risk Register Row R-09 ===
Threat    : Payment Webhook TLS Cert Expiry / Gateway Hang
Owner     : Payments Lead (Ali)
Trigger   : Staging webhook error rate > 2% OR cert expiry < 14 days
Fallback  : Switch checkout traffic to Backup Provider B feature flag
Secondary : Customer duplicate charge if Retry webhook idempotency misses!

=== Clean Crisis Update Cadence (Max 5 Lines) ===
[STATUS: YELLOW] Payment Webhook Degraded (P1)
- Impact : ~8% checkout retries slowed; zero duplicate charges recorded
- Action : Traffic shifted to Backup Gateway B; TLS chain renewal live
- Next   : Verified recovery update in 20 minutes (16:20 UTC)`,
          expectedOutput: `Clear single-glance executive status aligning engineering action with stakeholder expectations.`,
          content: {
            en: `Notice **two crisp disciplines** in this operational template:
1. Notice how logging the **Secondary Risk** (*duplicate charge during retry failover*) forces engineering to add **idempotency keys** BEFORE switching traffic in panic!
2. Notice the **5-line Crisis Update format**: stakeholders panic over silence or vague technical jargon; giving exact **Impact + Active Mitigation + Next Timestamp** prevents constant hallway interruptions during triage.`,
            ar: `لاحظ الانضباط العملي المزدوج في هذا النموذج:
1. تسجيل **الخطر الثانوي** (احتمال السحب المكرر عند التحويل لبوابة الطوارئ) أجبر الفريق على تأمين مفاتيح منع التكرار مسبقاً قبل أي أزمة.
2. رسالة الحالة القصيرة (**الأثر + الإجراء الجاري + توقيت التحديث القادم**) تطمئن أصحاب القرار وتمنع إرباك المهندسين بالأسئلة الجانبية أثناء المعالجة.`
          },
          questions: [
            {
              id: "chk-pm-risk-s3-a",
              question: {
                en: "Which term describes a brand-new hazard introduced directly BECAUSE a team implemented a specific risk mitigation strategy?",
                ar: "أي مصطلح يصف خطراً جديداً نشأ مباشرة نتيجة تطبيق الفريق لخطة معالجة خطرٍ سابق؟"
              },
              options: [
                { id: "a", text: { en: "Secondary Risk", ar: "الخطر الثانوي (Secondary Risk)" } },
                { id: "b", text: { en: "Sunk Cost Fallacy", ar: "مغالطة التكلفة الغارقة" } },
                { id: "c", text: { en: "Positive Total Float", ar: "الفائض الزمني الموجب" } },
                { id: "d", text: { en: "Work Package Decomposition", ar: "تفكيك حزم العمل WBS" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Mitigation actions frequently create new side hazards (Secondary Risks), whereas leftover severity from the original threat is called Residual Risk.",
                ar: "بينما يسمى ما تبقى من التهديد الأصلي خطراً متبقياً، يُدعى التهديد الجديد المترتب على الحل نفسه خطراً ثانوياً."
              }
            }
          ]
        },
        {
          id: "sec-pm-risk-s3-lab",
          type: "interactive",
          interactiveModuleId: "pm-scheduler-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Pairing Risk Triggers With Schedule Contingencies",
            ar: "المختبر التفاعلي: ربط مؤشرات الخطر باحتياطي الجدول الزمني"
          },
          content: {
            en: `Open the PM Scheduler Visualizer above to review how risk contingency affects critical milestones:
- Inspect how **pre-allocating buffer days cleanly before final launch** lets the team absorb a triggered contingency fallback without defaulting on contractual dates!`,
            ar: `استخدم محاكي جدولة المشاريع لربط المخاطر بالزمن:
- شاهد كيف يحمي تخصيص هامش طوارئ محسوب قبل الموعد النهائي خطة الإطلاق عند تفعيل أحد مؤشرات الخطر.`
          }
        },
        {
          id: "sec-pm-risk-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Risk Governance & Project Closure Summary",
            ar: "خلاصة حوكمة المخاطر وإغلاق المشاريع"
          },
          content: {
            en: `- **Triggers Make Registers Active**: Every Top-10 risk needs an objective early warning indicator + named owner.
- **Inspect Secondary Risks**: Always ask *"What new failure does our fallback create?"*
- **Separate Crisis Commander & Comms**: Protect incident engineers while keeping stakeholders updated cleanly on exact intervals.`,
            ar: `- **تفعيل السجل بالمؤشرات**: كل خطر جوهري يرتبط بعلامة إنذار مبكر ومالك محدد.
- **حساب المخاطر الثانوية**: اسأل دائماً: ما العيب الجديد الذي تجلبه خطتنا البديلة؟
- **تنظيم تواصل الأزمات**: افصل المتحدث المحدِّث للإدارة عن المهندسين المنفذين للإصلاح مع توقيت تحديث ثابت.`
          },
          questions: [
            {
              id: "chk-pm-risk-s3-b",
              question: {
                en: "Why must formal Project Closure occur even after software launches cleanly to production users?",
                ar: "لماذا يظل الإغلاق الرسمي للمشروع (Administrative Closure) ضرورياً حتى بعد إطلاق التطبيق بنجاح للمستخدمين؟"
              },
              options: [
                { id: "a", text: { en: "To settle final contracts, release team allocations cleanly, and institutionalize concrete Lessons Learned", ar: "لتسوية العقود وتحرير الفريق وتوثيق الدروس المستفادة العملية في إجراءات المؤسسة" } },
                { id: "b", text: { en: "To permanently delete source repositories and drop automated production monitoring alerts", ar: "لحذف مستودعات الشيفرة نهائياً وإيقاف جميع تنبيهات المراقبة" } },
                { id: "c", text: { en: "To convert Agile Scrum stories retroactively into fixed-cost Waterfall change orders", ar: "لتحويل كل قصص العمل بأثر رجعي إلى مستندات شلال ثابتة" } },
                { id: "d", text: { en: "To bypass Change Control Board records for undocumented post-launch scope edits", ar: "لتجاوز سجلات لجنة التحكم بالتغيير لإجراء تعديلات غير موثقة" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Administrative Closure prevents zombie open budgets, documents formal Sponsor handover acceptance, frees assigned staff, and turns experience into reusable org process improvements.",
                ar: "الإغلاق الإداري يسد الحسابات والعقود، ويوثق قبول الراعي الرسمي، ويحفظ التحسينات العملية للمشاريع القادمة."
              }
            }
          ]
        }
      ]
    }
  ]
};
