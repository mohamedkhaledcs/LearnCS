import { CanonicalConcept } from "../../schema/concept";
import { defineConcept, defineUnit, recommendUnit, requireUnit } from "./helpers";

export const SE_FUNDAMENTALS_UNIT = defineUnit({
  id: "unit-se-fundamentals",
  version: 1,
  isFreeTier: true,
  title: { en: "Software Engineering Fundamentals", ar: "أساسيات هندسة البرمجيات" },
  description: {
    en: "Contrast ad-hoc programming with disciplined software engineering: managing essential vs accidental complexity, trade-offs, technical debt, and modularity.",
    ar: "ميّز بين البرمجة الفردية والهندسة المنضبطة للبرمجيات: إدارة التعقيد والموازنات والديون التقنية والمعيارية."
  },
  difficulty: "beginner",
  estimatedMinutes: 60,
  tags: ["se-fundamentals", "technical-debt", "modularity"],
  prerequisites: [recommendUnit("unit-oop-classes-encapsulation")],
  objectives: {
    en: [
      "Explain why team-scale software fails without engineering discipline and maintainability.",
      "Distinguish Brooks' essential vs accidental complexity and conscious technical debt.",
      "Apply modularity, information hiding, high cohesion, and low coupling from day one."
    ],
    ar: [
      "تفسير أسباب فشل الأنظمة الضخمة دون انضباط هندسي وقابلية للصيانة.",
      "التمييز بين التعقيد الجوهري والعرضي وإدارة الديون التقنية الواعية.",
      "تطبيق إخفاء المعلومات والتماسك العالي والاقتران المنخفض منذ البداية."
    ]
  },
  interactiveModuleIds: ["oop-dispatch-visualizer"],
  externalReferences: [
    { title: "GeeksforGeeks: Software Engineering Overview", url: "https://www.geeksforgeeks.org/software-engineering/", type: "article", source: "GeeksforGeeks" },
    { title: "Martin Fowler: Software Architecture Guide", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" },
    { title: "The Twelve-Factor App Methodology", url: "https://12factor.net/", type: "documentation", source: "12Factor" }
  ],
  sessions: [
    {
      id: "sess-se-fund-discipline",
      title: { en: "Programming vs Software Engineering & Quality Pillars", ar: "البرمجة مقابل هندسة البرمجيات وركائز الجودة" },
      description: {
        en: "Why scaling from a 100-line solo script to a 50-engineer multi-year product requires systematic discipline, Chesterton's Fence caution, and ISO-25010 quality attributes.",
        ar: "لماذا يحتاج التحول من سكربت فردي إلى منتج يعيش سنوات مع عشرات المهندسين إلى انضباط هندسي وركائز الجودة الشاملة."
      },
      estimatedMinutes: 30,
      objectives: {
        en: ["Distinguish single-author scripts from systematic multi-year Software Engineering.", "Recall ISO-25010 quality attributes and Chesterton's Fence caution before deleting legacy code."],
        ar: ["التمييز بين كتابة الكود الفردية وهندسة البرمجيات المستدامة.", "تطبيق حذر Chesterton's Fence ومعايير جودة ISO-25010."]
      },
      sections: [
        {
          id: "sec-se-fund-disc-theory",
          type: "theory",
          isRequired: true,
          title: { en: "From Solo Hacking to Disciplined Engineering", ar: "من كتابة السكربت الفردي إلى هندسة البرمجيات الاحترافية" },
          content: {
            en: "Programming is writing working instructions for one computer right now. **Software Engineering** is keeping software *useful, secure, testable, and malleable* across *time, changing laws, and large collaborating teams* (which evolved directly out of the 1960s Software Crisis when giant systems collapsed massively over budget).\n\nThree everyday engineering habits separate pros from amateurs:\n1. **Separation of Concerns**: Never tangle raw HTTP parsing, VAT tax calculations, HTML PDF markup, and SQL queries inside a single 400-line route handler!\n2. **Brooks' No Silver Bullet**: **Essential complexity** lives inside the real problem domain (banking compliance, concurrency); **Accidental complexity** comes from brittle tooling, cryptic code, and missing tests.\n3. **Chesterton's Fence**: Never delete an unfamiliar safety check or guard clause until you read Git history, tests, and domain docs to prove *why* it existed (otherwise you quietly reopen an old outage!).",
            ar: "البرمجة هي كتابة أوامر تعمل على جهازك الآن. أما **هندسة البرمجيات** فهي فن بناء وتطوير وصيانة نظام يظل آمنا وسهل التعديل عبر **الزمن وتغير القوانين وعمل الفرق الكبيرة** (وقد نشأت كعلم استجابة لأزمة البرمجيات في الستينيات حين انهارت المشاريع الكبرى وفشلت).\n\nثلاث عادات هندسية تصنع الفارق:\n1. **فصل الاهتمامات**: لا تخلط قراءة HTTP وحساب الضرائب وتنسيق الفاتورة واستعلامات SQL في دالة واحدة! فلو تغير محرك الضريبة لن ينكسر الباقي.\n2. **نوعا التعقيد (بروكس)**: التعقيد الجوهري ينبع من صعوبة المشكلة الواقعية نفسها، بينما **التعقيد العرضي** نصنعه بأيدينا بسوء الأدوات والفوضى.\n3. **سياج تشيسترتون (Chesterton's Fence)**: لا تحذف فحصا أو قيدا غامضا في كود قديم قبل فحص تاريخ Git والاختبارات لتعرف لماذا وُضع أصلا!"
          }
        },
        {
          id: "sec-se-fund-disc-pitfalls",
          type: "pitfalls",
          isRequired: true,
          title: { en: "Quality Illusion Traps", ar: "أوهام قياس الجودة" },
          pitfalls: [
            { en: "Adding engineers late to an already-delayed project slows it down first (Brooks' Law): onboarding plus quadratic O(N^2) communication channels tax existing devs!", ar: "قانون بروكس: إضافة مبرمجين متأخرين لمشروع متعثر يزيد تأخيره أولا، لأن تدريب الجدد وتضخم قنوات التواصل تربيعيا يستنزف الفريق القائم!" }
          ]
        }
      ]
    },
    {
      id: "sess-se-fund-complexity-debt",
      title: { en: "Complexity Management, Technical Debt & Cohesion", ar: "إدارة التعقيد والديون التقنية والتماسك والاقتران" },
      description: {
        en: "Apply Information Hiding behind interfaces, High Cohesion + Loose Coupling, and conscious Technical Debt accounting without falling into DRY premature abstractions.",
        ar: "طبّق إخفاء المعلومات خلف الواجهات، والتماسك العالي والاقتران المنخفض، وإدارة الدين التقني بوعي دون تجريد مبكر خاطئ."
      },
      estimatedMinutes: 30,
      objectives: {
        en: ["Differentiate High Cohesion / Low Coupling and wrong DRY coincidence.", "Distinguish deliberate prudent Technical Debt (principal + interest) from sloppy hackwork."],
        ar: ["تمييز التماسك العالي والاقتران المنخفض عن التجريد المفرط الخاطئ.", "التمييز بين الدين التقني الواعي (أصل وفائدة) والفوضى المهملة."]
      },
      sections: [
        {
          id: "sec-se-fund-debt-theory",
          type: "theory",
          isRequired: true,
          title: { en: "Technical Debt, Information Hiding & Cohesion vs Coupling", ar: "الدين التقني، إخفاء المعلومات، والتماسك مقابل الاقتران" },
          content: {
            en: "- **Information Hiding (Parnas)**: Identify design decisions likely to evolve (e.g., Stripe vs PayPal gateway, disk format) and wall them behind one abstract interface. NEVER partition architecture purely as `Step1 -> Step2 -> Step3` scripts sharing global variables!\n- **High Cohesion + Loose Coupling**: Related domain behavior lives tightly inside one focused module (**High Cohesion**), while modules depend cleanly on tiny stable interfaces (**Low Coupling**).\n- **Conscious Technical Debt**: Sometimes launching a pilot 2 weeks early accepts a shortcut ('principal'), knowing every future edit pays ongoing 'interest' in extra carefulness until repaid via refactoring. **Sloppy un-tested hacks without error traps are NOT smart debt - just fragile liability!**\n- **DRY nuance**: Don't Duplicate Knowledge, YET don't blindly unify two totally unrelated domain rules just because two `if` lines look textually alike today (`Wrong Abstraction`).",
            ar: "- **إخفاء المعلومات (بارناس)**: اعزل القرارات المرشحة للتغيير (كمزود الدفع أو محرك التخزين) خلف واجهة مستقرة؛ ولا تقسم الكود أبدا كخطوات إجرائية تتشارك كل المتغيرات!\n- **تماسك عالٍ واقتران منخفض**: المهام المترابطة تسكن وحدة واحدة متماسكة، وتعتمد الوحدات على بعضها بأقل عدد من الروابط النظيفة.\n- **الدين التقني الواعي**: أحيانا تتقبل اختصارا محسوبا للإطلاق المبكر ('أصل الدين') مع خطة سداد بإعادة الهيكلة قبل أن تتراكم 'الفائدة' وتشل التطوير. أما الفوضى بلا اختبارات فهي مجرد إهمال مدمّر!\n- **احذر تطبيق DRY الأعمى**: تشابه سطرين نصيا بالصدفة لا يعني وحدة المعرفة؛ دمج سياسات مستقلة يخلق تجريدا خاطئا يتفجر لاحقا."
          }
        },
        {
          id: "sec-se-fund-viz",
          type: "interactive",
          isRequired: true,
          interactiveModuleId: "oop-dispatch-visualizer",
          title: { en: "Decoupling Modules Through Polymorphic Boundaries", ar: "فك الاقتران عبر الواجهات متعددة الأشكال" },
          content: {
            en: "See how calling an interface dispatches cleanly across concrete drivers without tangling dependencies.",
            ar: "جرّب في المحاكي كيف تنادي النواة واجهة عامة تتبدل تنفيذاتها بحرية دون تغيير كود الأعمال."
          }
        }
      ]
    }
  ]
});

export const NEW_SE_CONCEPTS: Record<string, CanonicalConcept> = {
  "concept-se-sdlc": defineConcept({
    id: "concept-se-sdlc",
    title: { en: "Software Development Life Cycle (SDLC)", ar: "دورة حياة تطوير البرمجيات SDLC" },
    description: {
      en: "Every stage from feasibility and requirements through architecture, coding, QA, and maintenance - comparing Waterfall, V-Model, Iterative, and Spiral.",
      ar: "كل مراحل البناء الهندسي من دراسة الجدوى والمتطلبات حتى الصيانة، ومقارنة نماذج الشلال وV-Model والتكراري والحلزوني."
    },
    units: [
      defineUnit({
        id: "unit-se-sdlc",
        version: 1,
        isFreeTier: true,
        title: { en: "Software Development Life Cycle (SDLC)", ar: "دورة حياة تطوير البرمجيات SDLC" },
        description: {
          en: "Master SDLC phases and compare Waterfall, V-Model verification/validation, Iterative/Incremental delivery, and Risk-Driven Spiral models.",
          ar: "أتقن مراحل دورة حياة البرمجيات وقارن بين نموذج الشلال Waterfall وV-Model والتطوير التكراري التدريجي والحلزوني."
        },
        difficulty: "beginner",
        estimatedMinutes: 70,
        tags: ["sdlc", "waterfall", "v-model", "spiral"],
        prerequisites: [recommendUnit("unit-se-fundamentals")],
        objectives: {
          en: [
            "Describe core SDLC stages: discovery, analysis, design, implementation, testing, deployment, maintenance.",
            "Contrast linear Waterfall/V-Model (Verification vs Validation) with iterative models.",
            "Select the right lifecycle model based on requirement volatility and safety criticality."
          ],
          ar: [
            "وصف مراحل SDLC السبع من التحليل والتصميم حتى النشر والصيانة.",
            "المقارنة بين الشلال وV-Model (التحقق مقابل المصادقة) والنماذج التكرارية.",
            "اختيار النموذج الأنسب بحسب استقرار المتطلبات ودرجة المخاطرة."
          ]
        },
        interactiveModuleIds: [],
        externalReferences: [
          { title: "GeeksforGeeks: Software Development Life Cycle (SDLC)", url: "https://www.geeksforgeeks.org/software-development-life-cycle-sdlc/", type: "article", source: "GeeksforGeeks" },
          { title: "GeeksforGeeks: Software Engineering Principles", url: "https://www.geeksforgeeks.org/software-engineering/", type: "article", source: "GeeksforGeeks" },
          { title: "Martin Fowler: Evolutionary Architecture", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" }
        ],
        sessions: [
          {
            id: "sess-se-sdlc-phases",
            title: { en: "Core SDLC Phases, Deliverables & Gate Criteria", ar: "مراحل دورة حياة البرمجيات ومخرجات كل مرحلة" },
            description: {
              en: "Walk through all SDLC stages, why bugs caught in requirements cost 100x less than post-launch, and how TELOS feasibility & Phase-Gate deliverables work.",
              ar: "تعلّم مراحل SDLC كاملة، ولماذا تكلف أخطاء الإنتاج 100 ضعف أخطاء المتطلبات، وكيف تعمل بوابات الجودة ودراسة الجدوى."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Sequence the 6-7 core SDLC stages and name each phase's tangible artifact.", "Audit ideas through TELOS Feasibility (Technical, Economic, Legal, Operational, Schedule)."],
              ar: ["ترتيب مراحل دورة الحياة وتحديد المخرج الملموس لكل مرحلة.", "تطبيق محاور الجدوى الخمسة TELOS قبل بدء البناء."]
            },
            sections: [
              {
                id: "sec-se-sdlc-phases-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The Complete SDLC Map & 10x-100x Cost Escalation Curve", ar: "خريطة مراحل SDLC الكاملة ومنحنى تضاعف تكلفة الأخطاء" },
                content: {
                  en: "Why do teams invest serious effort BEFORE typing line 1 of code? Because fixing a misunderstood business rule during **Requirements/Analysis** costs ~$100; catching it at **Design** costs ~$1,000; finding it in live **Production** (breaking migrations, invoicing wrong taxes, angering users) costs **10x to 100x** more!\n\n```\n[1. Planning & Feasibility (TELOS)]\n   -> [2. Requirements Analysis -> SRS]\n   -> [3. System & Arch Design -> SDD/ADRs]\n   -> [4. Implementation & Unit Tests]\n   -> [5. QA Integration & System Verification]\n   -> [6. Production Deployment]\n   -> [7. Operations, Monitoring & Evolution] (continuous feedback!)\n```\n\nEvery phase enforces a **Phase Gate**: verified artifacts (approved SRS, green security/load tests, signed rollback plan) prove readiness rather than optimistic verbal guesses ('almost done!'). Even when code ships to customers, ~60-80% of total lifetime software budget goes into **Operations & Maintenance**!",
                  ar: "لماذا نصرّ على التحليل قبل التسرع للبرمجة؟ لأن تصحيح متطلب مغلوط في **التحليل** يكلف تعديل سطرين في وثيقة، بينما اكتشافه بعد **الإطلاق** (مع بيانات حية خاطئة وهجرة جداول وتوقف عملاء) يكلف **10 إلى 100 ضعف**!\n\nتسلسل المراحل الأساسية:\n1. **التخطيط ودراسة الجدوى (TELOS)**: التقنية، والاقتصادية (ROI)، والتشغيلية (هل سيستخدمه الموظفون؟)، والقانونية (الخصوصية)، والزمنية.\n2. **تحليل المتطلبات (SRS)**: تثبيت *ماذا* نريد بدقة.\n3. **التصميم المعماري (SDD)**: تحديد *كيف* يُبنى عبر المكونات والجداول والواجهات.\n4. **التنفيذ والبرمجة**: بناء الشيفرة واختبارات الوحدات.\n5. **الاختبار وضمان الجودة**: فحص التكامل والأداء والأمان.\n6. **النشر والتسليم** ثم **التشغيل والصيانة والتطوير المستمر** (والتي تستحوذ غالبا على الحصة الأكبر من عمر النظام بعد الإطلاق!)."
                },
                questions: [
                  {
                    id: "q-se-sdlc-srs-sdd",
                    question: { en: "How do an SRS and an SDD differ across early SDLC stages?", ar: "ما الفرق الجوهري بين وثيقة SRS ووثيقة SDD في دورة الحياة؟" },
                    options: [
                      { id: "a", text: { en: "SRS specifies WHAT the software must do & quality targets; SDD defines HOW architecture, schemas & APIs realize it", ar: "SRS تحدد 'ماذا' سيفعل النظام وقيوده، بينما SDD تحدد 'كيف' سينفذ بالمعمارية والجداول والواجهات" } },
                      { id: "b", text: { en: "SDD is written exclusively for marketing pitches while SRS holds raw compiled docker binaries", ar: "SDD لعروض التسويق فقط و SRS تحتوي ملفات الحاويات المجمعة" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "SRS stays design-agnostic describing user & system requirements (WHAT), guiding engineers writing SDD blueprints (HOW).", ar: "تصف SRS المطلوب تحقيقه للعمل، ثم تترجم SDD ذلك إلى تصميم تقني." }
                  }
                ]
              },
              {
                id: "sec-se-sdlc-gate-example",
                type: "example",
                isRequired: true,
                title: { en: "Real TELOS Feasibility Decision Case", ar: "تطبيق عملي لدراسة الجدوى TELOS" },
                examples: [
                  {
                    title: { en: "AI Face-Recognition Exam Monitor", ar: "نظام مراقبة امتحانات بالبصمة الوجهية" },
                    description: {
                      en: "Technical & Schedule checks look easy using cloud APIs, Economic budget fits, YET Legal/Compliance (GDPR student biometrics consent laws) and Operational reality (poor webcam lighting in rural homes) flag major blockers early before coding a line!",
                      ar: "تقنيا وماليا قد يبدو المشروع سهلا، لكن الفحص القانوني (حظر تخزين البصمات الحيوية للطلاب دون موافقات صارمة) والتشغيلي (ضعف الكاميرات والإضاءة بالمنازل) يكشف عقبات حاسمة قبل هدر الميزانية!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-se-sdlc-waterfall-v",
            title: { en: "Waterfall, V-Model & Verification vs Validation", ar: "نموذج الشلال وV-Model والفرق بين Verification وValidation" },
            description: {
              en: "See where Waterfall excels vs fails, align left development specs to right test suites in V-Model, and internalize Verification vs Validation cleanly.",
              ar: "اعرف متى يناسب نموذج الشلال ومتى يفشل، وطابق كل مرحلة تطوير بنظيرتها الاختبارية في V-Model، وفرّق بدقة بين Verification وValidation."
            },
            estimatedMinutes: 22,
            objectives: {
              en: ["Match V-Model left specs (SRS, HLD, Code) to right test suites (System, Integration, Unit).", "Recite Boehm's rule: Verification ('built it right?') vs Validation ('built the right product?')."],
              ar: ["ربط جانبَي نموذج V بين التخطيط والاختبار.", "حفظ قاعدة التحقق ('هل بنيناه وفق المواصفة؟') مقابل المصادقة ('هل بنينا ما يحتاجه المستخدم فعلا؟')."]
            },
            sections: [
              {
                id: "sec-se-waterfall-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Waterfall, V-Model Pairing & Boehm's Golden Distinction", ar: "الشلال، نموذج حرف V، وفارق Verification مقابل Validation" },
                content: {
                  en: "**Waterfall** flows top-down through rigid signed phases. Fatal weakness on ambiguous web startups: working software & real customer feedback happen near the very END (finding out 9 months later you built the wrong UI forces reopening every locked doc backward!). Yet Waterfall fits **safety-critical embedded systems** (pacemakers, avionics) where hardware specs lock legally upfront!\n\n**The V-Model** bends Waterfall into a V pairing EVERY spec on the left directly with test design on the right:\n- `Business Needs` <---------> `Acceptance Testing`\n- `SRS Requirements` <---------> `System Testing`\n- `High-Level Design` <---------> `Integration Testing`\n- `Module Implementation` <---> `Unit Testing`\n\n**Memorize this forever (Barry Boehm)**:\n- **Verification** = *\"Are we building the product RIGHT?\"* (Does code/UI match written specs, CI checks, and architecture design?)\n- **Validation** = *\"Are we building the RIGHT product?\"* (Does this deployed software actually solve real users' needs in production?!)",
                  ar: "يسير **نموذج الشلال (Waterfall)** خطيا للأسفل عبر بوابات صارمة؛ عيبه القاتل في المنتجات المتغيرة هو تأخر النسخة العاملة وملاحظات العميل حتى النهاية (مما يعطل الكشف المبكر لسوء الفهم). لكنه يظل ممتازا في **الأنظمة الطبية والطيران** حيث المواصفات ثابتة ومعتمدة قانونيا قبل التصنيع.\n\n**نموذج V-Model** يثبت أن الاختبار يبدأ منذ التخطيط لا بعد انتهاء البرمجة؛ إذ يقابل كل مرحلة تطوير نظيرُها:\n- حاجة العمل <-> اختبار القبول\n- وثيقة المتطلبات SRS <-> اختبار النظام\n- المعمارية عالية المستوى <-> اختبار التكامل\n- كتابة الوحدة البرمجية <-> اختبار الوحدة\n\n**قاعدة ذهبية لا تُنسى**:\n- **Verification (التحقق)**: هل نبني المنتج *بالطريقة الصحيحة* وفق المواصفة؟\n- **Validation (التثبت/المصادقة)**: هل نبني *المنتج الصحيح* الذي يحقق قيمة حقيقية للمستخدم فعلا؟"
                }
              },
              {
                id: "sec-se-waterfall-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Passing All Unit Tests Yet Failing Business Validation", ar: "فخ النجاح 100% في الاختبارات مع فشل المنتج في السوق" },
                pitfalls: [
                  { en: "You can score 100% Verification (zero bugs matching a flawed SRS) and 0% Validation (users refuse using the finished checkout screen)! Early prototypes save both.", ar: "قد ينجح فريقك 100% في Verification (الكود مطابق للمواصفة بلا أخطاء) ويفشل 0% في Validation لأن المواصفة نفسها لم تحل مشكلة المستخدم الحقيقية!" }
                ]
              }
            ]
          },
          {
            id: "sess-se-sdlc-iterative-spiral",
            title: { en: "Iterative, Incremental, Prototyping & Spiral Models", ar: "النماذج التكرارية والتدريجية والحلزونية وإدارة المخاطر" },
            description: {
              en: "Contrast Incremental vs Iterative vs Vertical Slice delivery, throwaway prototypes vs production builds, and Boehm's Risk-Driven Spiral model.",
              ar: "ميّز بين التطوير التزايدي والتكراري والشريحة العمودية، واحذر تحويل النماذج التجريبية السريعة لإنتاج، وافهم النموذج الحلزوني المدفوع بالمخاطر."
            },
            estimatedMinutes: 23,
            objectives: {
              en: ["Contrast Incremental (piece-by-piece A, B, C) vs Iterative (refine v1 -> v2 -> v3 via feedback).", "Explain Boehm's Spiral Risk quadrant and why Vertical Slices beat horizontal layers."],
              ar: ["التمييز الدقيق بين التزايدي Incremental والتكراري Iterative والشريحة العمودية.", "توضيح ربع المخاطر في النموذج الحلزوني Spiral."]
            },
            sections: [
              {
                id: "sec-se-spiral-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Incremental vs Iterative, Vertical Slices & Spiral Risk Loops", ar: "التزايدي مقابل التكراري، الشريحة العمودية، والنموذج الحلزوني" },
                content: {
                  en: "- **Incremental Delivery**: Builds complete functional chunks sequentially (Month 1: Auth; Month 2: Catalog; Month 3: Payments).\n- **Iterative Delivery**: Builds a rough full loop early, then refines quality, UX, and polish over cycles (sketch -> clickable prototype -> v2 polish -> production).\n- **Vertical Slices beat Horizontal Layers**: Don't spend 4 months building ALL DB tables first, 4 months building ALL APIs, and 4 months on UI (finding out Month 9 that SQL types broke mobile!). Deliver thin end-to-end working slices (`Auth API + DB + UI` in Sprint 1) exposing integration bugs fast!\n- **Spiral Model (Boehm)**: Explicitly devotes a quadrant in EVERY cycle to **Risk Identification & Prototyping** (mitigating biggest technical/security unknowns before scaling costs).\n- **Warning**: Throwaway Prototypes lack locks, input sanitation, indexes, and tests - NEVER ship prototype code straight to prod!",
                  ar: "- **التزايدي (Incremental)**: تسليم ميزات مكتملة جزءا بعد جزء (شهر 1: تسجيل الدخول، شهر 2: السلة...).\n- **التكراري (Iterative)**: بناء نسخة أولية ثم تحسينها وتنقيحها عبر جولات ملاحظات متتالية.\n- **الشريحة العمودية (Vertical Slice)**: أسلم بكثير من بناء كل الجداول ثم كل الـ APIs ثم كل الواجهة أفقيا؛ هنا نُخرج ميزة متكاملة (قاعدة + خادم + واجهة) كل سبرنت لكشف أخطاء الربط مبكرا!\n- **النموذج الحلزوني (Spiral)**: يدمج المنهج التكراري مع **تحليل وتحييد المخاطر الكبرى** عبر نماذج تجريبية في كل دورة قبل ضخ الميزانية الضخمة.\n- **تنبيه**: النموذج التجريبي المصمم في يومين يفتقر للأقفال والأمان والفهارس، فلا تنقله للإنتاج بلا إعادة بناء محكمة!"
                }
              },
              {
                id: "sec-se-sdlc-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Choosing the Right SDLC Model for Any Project", ar: "كيف تختار منهجية SDLC المناسبة لأي مشروع؟" },
                content: {
                  en: "Use Waterfall/V-Model for stable regulated hardware/medical specs; Hybrid Iterative/Incremental for compliance + evolving UX fintech apps; Spiral when huge technical risks dominate; Agile vertical slices for dynamic product discovery.",
                  ar: "نموذج الشلال وV للمشاريع الحرجة ثابتة المتطلبات؛ الهجين للتطبيقات البنكية ذات قواعد الامتثال الثابتة والواجهات المتطورة؛ الحلزوني للمخاطر التقنية المجهولة؛ والرشاقة الرأسية لتطوير المنتجات المتغير."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-requirements": defineConcept({
    id: "concept-se-requirements",
    title: { en: "Requirements Engineering", ar: "هندسة المتطلبات" },
    description: {
      en: "Classify Functional vs Non-Functional constraints, elicit tacit field workflows, balance stakeholder clashes, and prioritize cleanly with MoSCoW.",
      ar: "تصنيف المتطلبات الوظيفية مقابل قيود الجودة غير الوظيفية، استنباط الاحتياجات الخفية من الميدان، حل التعارضات، وترتيب الأولويات بـ MoSCoW."
    },
    units: [
      defineUnit({
        id: "unit-se-requirements",
        version: 1,
        isFreeTier: false,
        title: { en: "Requirements Engineering", ar: "هندسة المتطلبات" },
        description: {
          en: "Learn how engineers discover what to build: functional vs non-functional constraints, stakeholder elicitation, MoSCoW prioritization, and requirement validation.",
          ar: "تعلّم اكتشاف احتياجات النظام: المتطلبات الوظيفية مقابل غير الوظيفية وتقنيات الاستنباط وتحديد الأولويات والتحقق من الاكتمال."
        },
        difficulty: "intermediate",
        estimatedMinutes: 65,
        tags: ["requirements", "nfr", "elicitation", "moscow"],
        prerequisites: [requireUnit("unit-se-sdlc")],
        objectives: {
          en: [
            "Classify Functional Requirements against Measurable Non-Functional Quality Attributes.",
            "Run interviews, workshops, observation, and user-story elicitation cleanly.",
            "Apply MoSCoW prioritization and detect ambiguous, conflicting, or untestable requirements."
          ],
          ar: [
            "التمييز الدقيق بين المتطلبات الوظيفية وسمات الجودة غير الوظيفية القابلة للقياس.",
            "استخدام المقابلات وورش العمل وقصص المستخدمين في استنباط المتطلبات.",
            "ترتيب الأولويات بـ MoSCoW واكتشاف التعارض والغموض قبل بدء البرمجة."
          ]
        },
        interactiveModuleIds: ["system-analysis-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Requirements Engineering Process", url: "https://www.geeksforgeeks.org/software-engineering-requirements-engineering-process/", type: "article", source: "GeeksforGeeks" },
          { title: "GeeksforGeeks: SRS Specification Format", url: "https://www.geeksforgeeks.org/software-requirement-specification-srs-format/", type: "article", source: "GeeksforGeeks" },
          { title: "Martin Fowler: Software Design & Domain Modeling", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" }
        ],
        sessions: [
          {
            id: "sess-se-req-func-nfr",
            title: { en: "Functional Requirements vs Non-Functional Quality Attributes", ar: "المتطلبات الوظيفية مقابل غير الوظيفية القابلة للقياس" },
            description: {
              en: "Distinguish WHAT the system does (Functional) from HOW WELL & UNDER WHAT LIMITS it behaves (NFRs & Constraints), replacing vague adjectives with measurable bounds.",
              ar: "افصل بين ماذا يفعل النظام (الوظيفية) ومدى جودته وأمانه وسرعته (غير الوظيفية والقيود) واستبدل الصفات المبهمة بأرقام قابلة للاختبار."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Classify Functional features, measurable NFRs (p95, uptime, RTO), and hard Constraints.", "Rewrite 'fast, secure, user-friendly' into objectively verifiable quantitative targets."],
              ar: ["تصنيف المتطلب الوظيفي مقابل غير الوظيفي مقابل القيد المفروض.", "تحويل 'سريع وآمن' إلى معايير رقمية قابلة للفحص."]
            },
            sections: [
              {
                id: "sec-se-req-func-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Functional vs Non-Functional (NFRs) vs Constraints", ar: "المتطلبات الوظيفية مقابل غير الوظيفية والقيود الصارمة" },
                content: {
                  en: "1. **Functional Requirements**: *What* features & reactions the system performs (`Issue PDF invoice on checkout`, `Send OTP on password reset`, `Block enrollment if prerequisite fails`).\n2. **Non-Functional Requirements (Quality Attributes / NFRs)**: *How fast, reliable, and secure* it performs (`API p95 <= 250ms at 2k RPS`, `99.95% uptime`, `TLS 1.3 + OWASP ASVS L2`, `WCAG AA RTL contrast`). Notice why NFRs dictate architecture far more than features! E.g., Banking apps prioritize **Security + ACID consistency** over shaving 5ms off latency.\n3. **Hard Constraints**: Non-negotiable external limits narrowing your design freedom (`GDPR EU data residency`, `$400/mo hosting cap`, `must run on Android 11`).\n4. **Clients vs Systems Level**: Clients understand business outcomes without raw API schemas; engineers require exact field types, error codes, and boundary rules.",
                  ar: "1. **المتطلبات الوظيفية (Functional)**: ماذا يفعل النظام (`إصدار فاتورة PDF عند الدفع`, `منع بدء الاختبار قبل قراءة الدروس`).\n2. **المتطلبات غير الوظيفية (NFRs / جودة النظام)**: كيف وبأي جودة يعمل (`زمن استجابة p95 <= 250ms`، `توافر 99.9%`، `دعم RTL`، `تشفير كلمات المرور بـ Argon2`). انتبه: صفة واحدة غائبة قد تغير المعمارية كلها! فالتطبيق البنكي يعطي الأولوية **للأمان وتماسك المعاملات** قبل بضع ميلي ثوانٍ.\n3. **القيود الصارمة (Constraints)**: حدود غير قابلة للتفاوض تضيق الحلول (استضافة داخل الدولة قانونيا، سقف ميزانية شهري).\n4. **فصل مستوى العميل عن المبرمج**: لا تضع جداول SQL داخل متطلب موجه للعميل، ولا تترك المبرمج بلا أنواع حقول ورموز أخطاء دقيقة!"
                }
              },
              {
                id: "sec-se-req-rewrite-example",
                type: "example",
                isRequired: true,
                title: { en: "Rewriting Vague NFRs Into Testable Contracts", ar: "تحويل الصفات الغائمة إلى شروط اختبار دقيقة" },
                examples: [
                  {
                    title: { en: "Bad vs Testable NFR Example", ar: "مقارنة صياغة رديئة بصياغة احترافية" },
                    description: {
                      en: "BAD: 'Search must be fast, user-friendly, and highly secure.' -> GOOD: 'Course search returns <= 20 results within p95 <= 200ms at 500 concurrent queries, obeys keyboard navigation, and passes parameterized SQLi audits.'",
                      ar: "رديء: 'البحث يكون سريعا وسهلا وآمنا'. احترافي: 'يعرض البحث حتى 20 نتيجة بزمن p95 <= 200ms تحت 500 طلب متزامن، ويدعم لوحة المفاتيح، ويمر بفحص الاستعلامات المعلمة ضد حقن SQL'."
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-se-req-elicitation-validation",
            title: { en: "Elicitation Techniques, Prioritization & Conflict Checks", ar: "استنباط المتطلبات وتحديد الأولويات والتحقق من التناسق" },
            description: {
              en: "Run field observation (catching tacit workarounds), interactive wireframes (IKIWISI), INVEST user stories, MoSCoW negotiation, and formal Change Control.",
              ar: "تطبيق الملاحظة الميدانية لكشف الأعمال غير المعلنة، والنماذج الأولية (IKIWISI)، وقصص INVEST، وترتيب MoSCoW، وحسم التعارضات."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Combine interviews, field shadowing, and clickable wireframes cleanly.", "Resolve stakeholder clashes via Risk-Based Policy negotiation & stop mid-sprint Scope Creep."],
              ar: ["الدمج بين المقابلات والمشاهدة الميدانية والشاشات التفاعلية.", "إدارة تعارض أصحاب المصلحة ومنع زحف النطاق."]
            },
            sections: [
              {
                id: "sec-se-req-elicit-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Elicitation Secret Weapons: Ethnography, Wireframes & MoSCoW", ar: "أسرار استنباط المتطلبات: الميدان، النماذج الأولية، وMoSCoW" },
                content: {
                  en: "- **Why Shadow / Observe Real Users?** Hospital nurses or warehouse clerks often rely on **tacit workarounds & handwritten sticky notes** they completely forget to mention during comfortable conference-room interviews!\n- **Clickable Wireframes (IKIWISI - I'll Know It When I See It)**: Showing realistic screens triggers immediate *'Wait, I need an export filter right here!'* discoveries in minutes rather than rewriting code months later.\n- **Silent NFR Checklists**: Clients rarely volunteer `RPO/RTO backups` or `Audit Logging` -> bring structured NFR checklists to kickoff.\n- **Resolving Clashes & Prioritizing (MoSCoW)**: Marketing demands 1-click guest checkout while Legal demands strict KYC identity checks -> surface conflict jointly and agree on a **Risk-Based Rule** (fast below `$50`, OTP/KYC above trigger). Rank features strictly via **MoSCoW** (*Must, Should, Could, Won't-have this release* - refusing to mark 100% as Must!). Route late additions through formal **Change Control / Backlog Triage** trading scope, never silently shrinking test quality.",
                  ar: "- **لماذا الملاحظة الميدانية (Shadowing)؟** الموظف بالميدان يمارس حلولا التفافية سريعة ينسى ذكرها تماما في اجتماعات قاعات الإدارة! مشاهدته وهو يعمل تكشف المتطلب الحقيقي.\n- **النماذج السلكية التفاعلية (IKIWISI)**: رؤية شاشة ملموسة تجعل العميل يصيح فورا 'لحظة! أحتاج زر الفلتر هنا!' في دقائق بدلا من شهور.\n- **قوائم فحص NFRs**: لا تتوقع أن يطلب العميل من تلقاء نفسه خطة النسخ الاحتياطي RTO أو أمان الجلسات؛ اسأل عنها بوعي.\n- **فض التعارضات والأولويات بـ MoSCoW**: عند تصادم قسم التسويق (دفع بضغطة) مع الأمن (تحقق هوية)، تفاوضوا علنا على سياسة مبنية على المخاطر (سلسة تحت سقف معين، وتوثيق فوقه). رتب بنود الإصدار في **Must / Should / Could / Won't** (ولا تجعل 100% Must!)."
                }
              },
              {
                id: "sec-se-req-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-analysis-visualizer",
                title: { en: "Interactive Requirements & Flow Workbench", ar: "مختبر تحليل المتطلبات وتدفقها التفاعلي" },
                content: {
                  en: "Explore actors, requirement classifications, and system boundaries inside the interactive System Analysis Visualizer.",
                  ar: "استخدم محاكي تحليل الأنظمة لتنظيم الفاعلين وتصنيف المتطلبات وحدود النظام."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-system-analysis": defineConcept({
    id: "concept-se-system-analysis",
    title: {
      en: "System Analysis, Requirements & Modeling",
      ar: "تحليل النظم والمتطلبات والنمذجة العملية"
    },
    description: {
      en: "Flagship bilingual mastery of Systems Analysis: stakeholder elicitation, TELOS feasibility + payback/ROI math, Context Diagrams, Level-0/1 DFDs, and Decision Tables.",
      ar: "وحدة متكاملة في تحليل النظم: الاستنباط والجدوى TELOS وحسابات العائد ROI ومخطط السياق Context ومخططات تدفق البيانات DFD وجداول القرار."
    },
    units: [
      defineUnit({
        id: "unit-se-system-analysis",
        version: 1,
        isFreeTier: true,
        title: {
          en: "System Analysis, Requirements & Modeling",
          ar: "تحليل النظم والمتطلبات والنمذجة العملية"
        },
        description: {
          en: "bridge business problems cleanly to engineering specifications using elicitation techniques, TELOS feasibility studies, SRS traceability, and DFD / Decision-Table process models.",
          ar: "اربط مشكلات العمل بالمواصفات الهندسية عبر استنباط المتطلبات ودراسات الجدوى TELOS ومخططات تدفق البيانات DFD وجداول القرارات."
        },
        difficulty: "intermediate",
        estimatedMinutes: 90,
        tags: ["system-analysis", "dfd", "feasibility", "srs", "decision-tables"],
        prerequisites: [requireUnit("unit-se-requirements")],
        objectives: {
          en: [
            "Run problem analysis and TELOS feasibility including concrete NPV/Payback/TCO calculations.",
            "Draft Context Diagrams and leveled Data Flow Diagrams (Level-0 / Level-1 DFDs) cleanly balancing inputs & outputs.",
            "Eliminate branching ambiguity using Decision Tables and verify bidirectional Traceability Matrices."
          ],
          ar: [
            "تنفيذ تحليل المشكلة ودراسة الجدوى TELOS مع حسابات التكلفة الإجمالية والعائد ROI.",
            "رسم مخطط السياق Context Diagram ومخططات تدفق البيانات DFD Level 0 و Level 1 دون ثغرات توازن.",
            "استخدام جداول القرار Decision Tables لإزالة غموض الشروط المتشابكة وبناء مصفوفة التتبع."
          ]
        },
        interactiveModuleIds: ["system-analysis-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Data Flow Diagrams (DFD)", url: "https://www.geeksforgeeks.org/what-is-dfddata-flow-diagram/", type: "article", source: "GeeksforGeeks" },
          { title: "GeeksforGeeks: Requirements & System Analysis", url: "https://www.geeksforgeeks.org/software-engineering-requirements-engineering-process/", type: "article", source: "GeeksforGeeks" },
          { title: "Martin Fowler: Architecture & Modeling", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" }
        ],
        sessions: [
          {
            id: "sess-sa-requirements-elicitation",
            title: { en: "System Investigation, Interviews & Domain Elicitation", ar: "تحليل المشكلة واستنباط المتطلبات الميداني" },
            description: {
              en: "Diagnose root business problems (PIECES framework), separate symptoms from causes, run structured interviews/JAD/shadowing, and capture clear Actors + Functional Goals.",
              ar: "شخص جذور المشكلات بإطار PIECES وفرّق بين العرض والسبب الحقيقي، وأدر مقابلات الاستنباط وورش JAD ووثّق الفاعلين والأهداف بدقة."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Apply PIECES framework (Performance, Information, Economy, Control, Efficiency, Service).", "Choose Interview vs Questionnaire vs Observation vs JAD Workshop accurately for each stakeholder group."],
              ar: ["تطبيق إطار PIECES لتشخيص مشكلات النظام القائم.", "اختيار أداة الاستنباط الأنسب (مقابلة، استبيان، ملاحظة، ورشة JAD)."]
            },
            sections: [
              {
                id: "sec-sa-elicit-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Becoming the Bridge: Diagnosing Root Causes With PIECES", ar: "مهمة محلل النظم: تشخيص الجذور لا الأعراض بإطار PIECES" },
                content: {
                  en: "A Systems Analyst translates messy human frustration (*'checkout feels broken and inventory reports are always wrong'*) into rock-solid architectural specifications! Never rush straight to UI mockups before diagnosing root causes.\n\nUse the **PIECES Checklist** to uncover hidden pain cleanly:\n- **P (Performance)**: High response time or low throughput during peak traffic.\n- **I (Information)**: Stale, duplicated, contradictory, or missing decision data.\n- **E (Economy)**: Rising manual operational errors, cloud waste, or support refunds.\n- **C (Control/Security)**: Unaudited admin edits, missing RBAC guards, data leaks.\n- **E (Efficiency)**: Staff copying CSV columns by hand across 3 spreadsheets.\n- **S (Service)**: Unreliable UX or slow partner onboarding.\n\n**Pick Your Elicitation Tool Wisely**:\n- **Interviews** -> deep executive strategy & complex exceptions (time-consuming).\n- **Questionnaires** -> statistical pulse across 5,000 scattered employees/users.\n- **Observation / Job Shadowing** -> uncovers *tacit workarounds* staff don't realize they do!\n- **JAD (Joint Application Development) Workshop** -> brings Legal, Sales, Ops, and Engineers in one room for 2 days solving clashes in real time!",
                  ar: "محلل النظم (System Analyst) هو **المترجم العبقري** بين لغة أصحاب الأعمال المليئة بالشكوى والغموض ولغة المهندسين التي تحتاج عقودا صارمة لا تحتمل التخمين! إياك أن تقفز لرسم شاشات قبل كشف السبب الجذري!\n\nاستخدم قائمة **PIECES** لتشخيص أوجاع النظام الحالي:\n- **الأداء (Performance)**: بطء أو اختناق وقت الذروة.\n- **المعلومات (Information)**: بيانات ناقصة أو مكررة أو متضاربة بين قسمين.\n- **الاقتصاد (Economy)**: هدر مالي أو كلفة تشغيل عالية.\n- **التحكم والأمان (Control)**: غياب التدقيق أو تداخل الصلاحيات.\n- **الكفاءة (Efficiency)**: موظفون ينقلون الأرقام يدويا بين عدة ملفات.\n- **الخدمة (Service)**: صعوبة استخدام وتكرار أخطاء.\n\n**كيف تجمع الحقيقة؟** المقابلات للمدراء والحالات المعقدة؛ الاستبيانات لآلاف الموظفين؛ **الملاحظة الميدانية** لكشف الحيل الضمنية غير المعلنة؛ و**ورشة العمل المشتركة JAD** لحسم التعارضات وجها لوجه في يومين بدل شهور مراسلات!"
                }
              },
              {
                id: "sec-sa-elicit-case",
                type: "example",
                isRequired: true,
                title: { en: "Case Study: University Clinic Booking Breakdown", ar: "دراسة حالة: فوضى حجز العيادات الجامعية" },
                examples: [
                  {
                    title: { en: "Separating User Symptom From System Root Cause", ar: "التمييز بين الشكوى الظاهرة والسبب الجذري" },
                    description: {
                      en: "Complaint: 'Phones stay busy 3 hours.' Shadowing reveals receptionists spend 4 minutes re-checking student ID cards inside two disconnected Excel sheets! Solution target: integrate SSO student lookup + 15-min atomic slot reservation lock.",
                      ar: "الشكوى: 'الهاتف مشغول دائما'. بالملاحظة الميدانية تبيّن أن الموظفة تضيع 4 دقائق لكل طالب في التحقق اليدوي بين ملفَي Excel منفصلين! فالمتطلب الحقيقي هو الربط الموحد وقفل الموعد ذريا لا مجرد إضافة هواتف أكثر!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-sa-srs-feasibility",
            title: { en: "Feasibility Studies (TELOS/ROI) & Acceptance Matrix", ar: "دراسات الجدوى TELOS وحساب العائد وبناء المواصفات" },
            description: {
              en: "Evaluate Technical, Economic (Payback/ROI/TCO), Legal, Operational, and Schedule feasibility quantitatively, plus Given-When-Then acceptance specs & Traceability.",
              ar: "تقييم الجدوى الشاملة TELOS بأرقام العائد وفترة الاسترداد، وصياغة معايير قبول Given-When-Then ومصفوفة التتبع."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Compute Payback Period, ROI = (Benefit - Cost)/Cost, and Total Cost of Ownership (TCO).", "Translate ambiguous stakeholder wishes into crisp Given-When-Then specs linked in an RTM."],
              ar: ["حساب فترة الاسترداد والعائد على الاستثمار ROI والتكلفة الكلية للملكية TCO.", "صياغة متطلبات قابلة للاختبار بـ Given-When-Then وربطها بمصفوفة التتبع."]
            },
            sections: [
              {
                id: "sec-sa-feas-theory",
                type: "theory",
                isRequired: true,
                title: { en: "TELOS Feasibility Math & Traceability Discipline", ar: "معادلات الجدوى الاقتصادية TELOS ودقة المواصفات" },
                content: {
                  en: "Before committing 6 months of salaries, prove viability cleanly:\n- **Economic Math**: Compare total **TCO** (build cost + annual cloud/ops/licensing/support) against quantified gains (saved labor hours, avoided SLA fines).\n  - `ROI = (Total_Net_Benefit - Total_Cost) / Total_Cost`\n  - `Payback Period` = months until cumulative savings cross cumulative cost (watch Time Value of Money / NPV for multi-year projects!).\n- **Operational & Schedule Fit**: Will warehouse workers actually use tablets with greasy gloves? Can MVP launch legally before Q4 regulatory cutoff?\n- **Verification Readiness**: Lock requirements under permanent stable IDs (`REQ-ORD-012`), write crisp **Given / When / Then** scenarios (`Given balance=$10 When buy($25) Then reject 422`), and track both Forward (every spec tested?) and Backward (no Gold-Plated unrequested bloat!) coverage via RTM.",
                  ar: "قبل حرق ميزانية فريق كامل لمدة 6 أشهر، يختبر محلل النظم الجدوى موضوعيا عبر **TELOS**:\n- **الجدوى الاقتصادية**: نحسب **التكلفة الكلية للملكية TCO** (تكلفة التطوير الأولية + اشتراكات السحابة والتشغيل والصيانة السنوية) مقابل الوفر المالي أو العائد الإضافي.\n  - `ROI = (صافي العائد - التكلفة) / التكلفة`\n  - `فترة الاسترداد (Payback)` = متى يغطي الوفر التراكمي ما أنفقناه؟\n- **التشغيلية والزمنية والقانونية**: هل يستطيع موظف المخزن التعامل مع شاشة معقدة بيد واحدة؟ وهل يتوافق التصميم مع قوانين حماية البيانات وموعد الإطلاق القانوني؟\n- ثم نوثق كل متطلب بمعرف دائم (`REQ-PAY-004`) وصيغة **Given / When / Then** قابلة للاختبار التلقائي مع مصفوفة التتبع لكشف أي نقص أو زيادة غير مطلوبة."
                }
              },
              {
                id: "sec-sa-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-analysis-visualizer",
                title: { en: "Interactive System Analysis & DFD Workbench", ar: "المختبر التفاعلي لتحليل النظم ومخططات التدفق" },
                content: {
                  en: "Build and inspect actors, functional/NFR flows, and balanced process nodes live in the System Analysis Visualizer!",
                  ar: "جرب بناء الفاعلين ومراقبة تدفق البيانات وتوازن العمليات داخل محاكي تحليل النظم التفاعلي."
                }
              }
            ]
          },
          {
            id: "sess-sa-dfd-process-modeling",
            title: { en: "DFD Diagrams, Decision Tables & Structured Analysis", ar: "مخططات تدفق البيانات DFD وجداول القرار والنمذجة الهيكلية" },
            description: {
              en: "Model how data transforms cleanly across External Entities, Processes, Data Stores, and Data Flows (Context -> Level 0 -> Level 1 DFDs) plus Decision Tables & Balancing Laws.",
              ar: "نمذجة تحولات البيانات من مخطط السياق Context حتى DFD Level 0 و Level 1 مع قواعد التوازن وجداول القرار لمطابقة كل الشروط الحدية."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Distinguish External Entity, Process, Data Store, and Data Flow DFD symbols and legal flow rules.", "Apply DFD Balancing between parent/child levels and build compact Decision Tables avoiding missing else branches."],
              ar: ["التمييز بين الكيان الخارجي والعملية ومخزن البيانات وتدفق البيانات وقواعد المنع في DFD.", "تطبيق قاعدة توازن المدخلات والمخرجات وبناء جداول القرار لكشف أي شرط منسي."]
            },
            sections: [
              {
                id: "sec-sa-dfd-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Mastering DFDs (Context -> Level 0 -> Level 1) & Decision Tables", ar: "إتقان مخططات تدفق البيانات DFD وجداول القرار بدون أخطاء" },
                content: {
                  en: "A **Data Flow Diagram (DFD)** maps *what data moves where and how processes transform it* (NOT control loops/code timing like flowcharts!). Four clean primitives:\n1. **External Entity** (Rectangle: Customer, Bank Gateway, Admin) - sources/sinks outside system boundary.\n2. **Process** (Rounded box with numbered Verb-Noun: `1.0 Validate Order`, `2.1 Deduct Inventory`).\n3. **Data Store** (Open box: `D1 Orders DB`, `D2 Audit Log`).\n4. **Data Flow** (Labeled arrow carrying real nouns: `Signed Receipt`, `Stock Query`).\n\n**Golden DFD Rules**:\n- **NO Black Holes** (Process takes inputs yet emits ZERO outputs) and **NO Miracles** (Process invents output data with ZERO inputs!).\n- **Never connect Entity <-> Entity, Entity <-> Store, or Store <-> Store directly!** ALL transfers MUST pass through an active validating Process (`2.0`)!\n- **Context Diagram (Level-0 Overview)**: Draws ONE single big circle (`0 System`) surrounded by External Entities cleanly showing system boundary.\n- **Level-0 / Level-1 Decomposition & Balancing**: When decomposing `Process 1` into `1.1, 1.2, 1.3`, exact net external inputs & outputs MUST match parent `Process 1`!\n\n**Decision Tables**: When discount logic has 3 boolean flags (`VIP?`, `Coupon?`, `Order>$100?`), `2^3 = 8` combinations easily miss edge cases in prose! A Decision Table lists all combinations systematically so zero unhandled branch escapes!",
                  ar: "مخطط تدفق البيانات (**DFD**) يتتبع *حركة البيانات وتحولها* (وليس ترتيب الحلقات أو التوقيت مثل Flowchart!). يتكون من 4 رموز فقط:\n1. **الكيان الخارجي (Entity)**: العميل أو بوابة الدفع خارج حدود النظام.\n2. **العملية (Process)**: فعل+اسم مرقّمان مثل `1.0 تحقق من الطلب`.\n3. **مخزن البيانات (Data Store)**: الجداول أو الملفات (`D1: Orders`).\n4. **تدفق البيانات (Flow)**: سهم يحمل اسما (لا فعلا!) للبيانات المنقولة.\n\n**قواعد صارمة لا تخرقها أبدا**:\n- ممنوع **الثقب الأسود** (عملية تدخلها بيانات ولا تخرج منها نتيجة!) وممنوع **المعجزة** (عملية تُخرج نتيجة بلا مدخلات!).\n- ممنوع اتصال كيان بكيان أو مخزن بمخزن أو كيان بمخزن مباشرة دون مرور بعملية فاحصة!\n- **مخطط السياق (Context Diagram)**: دائرة واحدة مركزية تمثل النظام كله وتوضح حدوده مع الكيانات الخارجية.\n- **قاعدة التوازن (Balancing)**: عند تفكيك العملية `1.0` إلى `1.1` و `1.2` يجب أن تتطابق جميع مداخلها ومخارجها الخارجية مع الأم!\n\n**جدول القرارات (Decision Table)**: لو عندك 3 شروط (عميل مميز + كوبون + الطلب > 100$)، فلديك `2^3 = 8` حالات قد تنساها بالكتابة الإنشائية! جدول القرار يحصرها في شبكة كاملة فلا يفوتك أي احتمال."
                },
                questions: [
                  {
                    id: "q-sa-dfd-illegal-flow",
                    question: { en: "Which DFD connection violates Data Flow Modeling rules?", ar: "أي وصلة في مخطط DFD تخالف قواعد النمذجة الهيكلية الصحيحة؟" },
                    options: [
                      { id: "a", text: { en: "A direct arrow from External Entity `Customer` straight into Data Store `D1 Accounts` bypassing any Process", ar: "سهم مباشر من الكيان الخارجي `العميل` نحو مخزن البيانات `الحسابات` متجاوزا أي عملية معالجة" } },
                      { id: "b", text: { en: "An arrow from Process `1.2 Issue Receipt` sending `Payment Record` into `D2 Ledger`", ar: "سهم من العملية `1.2 إصدار إيصال` يحفظ سجل الدفع في مخزن `الدفتر المحاسبي`" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "All data movements must pass through at least one Process validating and transforming the flow; external actors cannot touch Data Stores raw.", ar: "يجب أن تمر كل البيانات عبر عملية تعالجها وتحميها؛ يمنع وصول الكيان الخارجي مباشرة لمخزن البيانات." }
                  }
                ]
              },
              {
                id: "sec-sa-dfd-summary",
                type: "summary",
                isRequired: true,
                title: { en: "System Analysis Blueprint Recap", ar: "الخلاصة الكاملة لتحليل النظم" },
                content: {
                  en: "Great systems start by diagnosing PIECES pain, running honest Interviews + Observation + JAD, proving TELOS/ROI feasibility, modeling balanced Context -> Level 0/1 DFDs + Decision Tables, and locking verifiable specs before design.",
                  ar: "يبدأ التحليل الناجح بتشخيص PIECES، ثم استنباط صادق بالمشاهدة وورش JAD، وإثبات الجدوى TELOS/ROI، ونمذجة متوازنة بمخططات السياق وDFD وجداول القرار قبل الانتقال للتصميم المعماري."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-srs": defineConcept({
    id: "concept-se-srs",
    title: { en: "Software Requirements Specification (SRS)", ar: "وثيقة مواصفات متطلبات البرمجيات SRS" },
    description: {
      en: "IEEE-830/29148 document structure, RFC-2119 precision keywords (SHALL/SHOULD/MAY), external interfaces, RTM traceability, and avoiding HOW over-specification.",
      ar: "بنية وثيقة SRS القياسية، وكلمات الإلزام الدقيقة SHALL/SHOULD/MAY، والواجهات الخارجية، ومصفوفة التتبع RTM، وتجنب تقييد التنفيذ."
    },
    units: [
      defineUnit({
        id: "unit-se-srs",
        version: 1,
        isFreeTier: false,
        title: { en: "Software Requirements Specification (SRS)", ar: "وثيقة مواصفات متطلبات البرمجيات SRS" },
        description: {
          en: "Structure IEEE-830/29148 SRS specifications, write unambiguous verifiable criteria, avoid design over-specification, and maintain bidirectional traceability.",
          ar: "صمم وثيقة SRS وفق معايير IEEE واكتب معايير قبول قابلة للاختبار وحافظ على مصفوفة التتبع بين المتطلب والاختبار."
        },
        difficulty: "intermediate",
        estimatedMinutes: 55,
        tags: ["srs", "ieee-830", "traceability", "acceptance-criteria"],
        prerequisites: [requireUnit("unit-se-system-analysis")],
        objectives: {
          en: [
            "Organize an IEEE-standard SRS across scope, interfaces, constraints, and behavior.",
            "Rewrite vague adjectives ('fast', 'user-friendly') into testable quantitative bounds.",
            "Build a Requirements Traceability Matrix linking goals, SRS IDs, code, and test cases."
          ],
          ar: [
            "هيكلة وثيقة SRS القياسية بأقسامها: النطاق والواجهات والقيود والسلوك.",
            "تحويل العبارات الغامضة إلى شروط كمية واضحة قابلة للقياس والاختبار.",
            "إنشاء مصفوفة التتبع لربط كل متطلب بالكود وحالات الاختبار."
          ]
        },
        interactiveModuleIds: ["system-analysis-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Software Requirement Specification (SRS)", url: "https://www.geeksforgeeks.org/software-requirement-specification-srs-format/", type: "article", source: "GeeksforGeeks" },
          { title: "GeeksforGeeks: Requirements Engineering Process", url: "https://www.geeksforgeeks.org/software-engineering-requirements-engineering-process/", type: "article", source: "GeeksforGeeks" },
          { title: "GeeksforGeeks: Software Engineering Guide", url: "https://www.geeksforgeeks.org/software-engineering/", type: "article", source: "GeeksforGeeks" }
        ],
        sessions: [
          {
            id: "sess-se-srs-ieee-structure",
            title: { en: "IEEE SRS Structure, Scope & Verifiability Rules", ar: "هيكل وثيقة SRS القياسي وشروط الدقة والوضوح" },
            description: {
              en: "Organize IEEE-830 Sections 1, 2 (Context), and 3 (Specific Requirements), master SHALL vs SHOULD vs MAY, and keep internal HOW design out of SRS behavioral specs.",
              ar: "تنظيم أقسام معيار IEEE-830 (السياق مقابل المتطلبات المرقمة)، وضبط كلمات الإلزام SHALL/SHOULD/MAY، وتجنب فرض تفاصيل التنفيذ الداخلي."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Separate Section 2 Context/Assumptions cleanly from Section 3 Specific External Interfaces & NFRs.", "Apply `SHALL` (mandatory), `SHOULD` (recommended), `MAY` (optional) and write verifiable SRS clauses."],
              ar: ["الفصل بين القسم 2 (السياق والافتراضات) والقسم 3 (المتطلبات التفصيلية والواجهات).", "تطبيق معاني `SHALL` و `SHOULD` و `MAY` وصياغة متطلبات خالية من تفاصيل التصميم الداخلي."]
            },
            sections: [
              {
                id: "sec-se-srs-ieee-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Inside IEEE-830 / 29148 + The 5 Golden Qualities of Good Specs", ar: "هيكل معيار IEEE لوثيقة SRS وخصائص المواصفة المتقنة" },
                content: {
                  en: "A strong **SRS** creates a shared unambiguous baseline for four readers: **Clients** (scope), **Architects** (design), **QA** (tests), and **Maintainers** (intent).\n\n**IEEE-830 Anatomy**:\n- **Section 1 (Introduction)**: Purpose, Scope, Definitions, Overview.\n- **Section 2 (Overall Description)**: Product perspective (context/externals), User Classes, Operational Constraints, Assumptions/Dependencies.\n- **Section 3 (Specific Requirements)**: Numbered **External Interfaces** (UI/RTL accessibility, Hardware, API webhooks like Stripe/SMTP, protocols), **Functional Behaviors**, and **Measurable NFRs**.\n\n**RFC-2119 Precision Keywords**: `SHALL` = mandatory hard rule; `SHOULD` = strongly advised unless documented exception; `MAY` = optional allowance. Also guard **5 Pillars**: *Valid, Consistent, Complete, Realistic, Verifiable* - and NEVER embed premature HOW implementation traps like `'The API SHALL store sessions inside Redis hash key x on thread pool 4'` when the requirement really needs `'Session validation SHALL finish within 20ms at 5k RPS'`!",
                  ar: "وثيقة **SRS** هي المرجعية الهندسية والعقد المشترك بين 4 جهات: العميل (النطاق)، والمصمم، ومهندس الاختبار QA، وفريق الصيانة مستقبلا.\n\n**أقسام IEEE القياسية**:\n- **القسم 1**: المقدمة والنطاق والتعريفات.\n- **القسم 2 (الوصف العام)**: منظور المنتج، فئات المستخدمين، قيود البيئة، والافتراضات.\n- **القسم 3 (المتطلبات التفصيلية القابلة للاختبار)**: الواجهات الخارجية (الشاشة/RTL، العتاد، بوابات الدفع والبريد، البروتوكولات)، السلوك الوظيفي المرقّم، ومقاييس الجودة NFRs.\n\n**ألفاظ الإلزام**: **`SHALL`** إجبار قاطع، **`SHOULD`** توصية قوية، **`MAY`** خيار مسموح.\nتحقق من الخماسية الذهبية: **صحيحة، متسقة، مكتملة (تشمل أخطاء `else` والفشل!)، واقعية، وقابلة للاختبار** - ولا تقحم تفاصيل الكود (HOW) داخل المواصفة بدلا من وصف الأداء والسلوك (WHAT)!"
                }
              },
              {
                id: "sec-se-srs-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "TBD Time-Bombs & Design Bias Traps", ar: "أخطاء الترقيم المنهار وقنابل [TBD]" },
                pitfalls: [
                  { en: "Never leave `[TBD]` placeholders silently hidden before sign-off! Log each TBD with an owner, resolution deadline, and risk impact, blocking implementation of the affected module until resolved cleanly.", ar: "لا تترك عبارة `[TBD]` عائمة بلا مسؤول ولا موعد حسم! اربط كل بند معلق بمالك وتاريخ إغلاق واضح قبل السماح ببناء وحدته." }
                ]
              }
            ]
          },
          {
            id: "sess-se-srs-traceability-criteria",
            title: { en: "Acceptance Criteria, RTM Traceability & Anti-Patterns", ar: "معايير القبول ومصفوفة التتبع وأخطاء صياغة SRS" },
            description: {
              en: "Split compound clauses into atomic stable IDs (`REQ-AUTH-004`), link forward/backward Traceability Matrices, and use Negative Requirements explicitly.",
              ar: "تفريد البنود المركبة بمعرفات دائمة لا تتزحزح، وبناء مصفوفة التتبع الأمامية والخلفية RTM، وصياغة المتطلبات السلبية الآمنة."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Maintain immutable requirement IDs (`REQ-PAY-002`) instead of brittle hierarchical `3.2.1` numbers.", "Detect untested requirements (forward gaps) and Gold Plating (backward orphans) via RTM."],
              ar: ["استبدال الترقيم الشجري المتزحزح `3.2.1` بمعرفات ثابتة للأبد.", "استثمار مصفوفة التتبع لكشف الفجوات غير المختبرة والزيادات غير المطلوبة (Gold Plating)."]
            },
            sections: [
              {
                id: "sec-se-srs-rtm-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Atomic IDs, Traceability Matrices (RTM) & Negative Constraints", ar: "المعرفات الثابتة، مصفوفة التتبع RTM، والمتطلبات السلبية" },
                content: {
                  en: "- **Never number requirements solely with `3.2.1`, `3.2.2`**: Inserting one new line above shifts every number below, breaking Jira/Git/QA references! Always stamp permanent immutable keys like **`REQ-AUTH-004`**.\n- **Make Every Requirement Atomic**: Don't stuff authentication, PDF export, and role retention inside one giant paragraph - split them because each carries its own release milestone, owner, and pass/fail test!\n- **Bidirectional Traceability Matrix (RTM)**: Maps `[Business Goal <-> REQ-ID <-> Architecture/File <-> QA Test ID]`. Gives 3 superpowers:\n  1. **Forward Gaps**: Any `REQ` with zero linked test cases -> unverified promise!\n  2. **Backward Orphans**: Any implemented screen/button mapping to zero `REQ` -> unapproved **Gold Plating**!\n  3. **Instant Impact Analysis**: When `REQ-TAX-002` changes, RTM locates every impacted API, DB table, UI control, and test in 60 seconds!\n- **Write Negative Requirements Explicitly**: `'System SHALL NEVER log JWTs/passwords in plain stdout logs or grant paid quota during preview impersonation'`!",
                  ar: "- **لا تعتمد على ترقيم `3.2.1` وحده**: إدراج بند جديد يزيح الترقيم ويكسر المراجع في الاختبارات والتصميم! امنح كل متطلب معرفا ثابتا للأبد مثل **`REQ-AUTH-004`**.\n- **التفريد الذري (Atomicity)**: لا تدمج قيدين مختلفين في فقرة واحدة، فلكل متطلب مسؤول وأولوية واختبار مستقل.\n- **مصفوفة التتبع ثنائية الاتجاه (RTM)**: تربط `[هدف العمل <-> REQ-ID <-> الملف/API <-> حالة الاختبار]`: تكشف **المتطلبات غير المختبرة** (أماميا)، وتكشف **الإضافات الزائدة بلا طلب Gold Plating** (خلفيا)، وتجري **تحليل الأثر** لأي تغيير خلال ثوان!\n- **المتطلبات السلبية**: اذكر صراحة ما يُحظر فعله (*'يجب ألا تُطبع كلمات المرور في السجلات مطلقا'*)."
                }
              },
              {
                id: "sec-se-srs-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-analysis-visualizer",
                title: { en: "Trace Requirements Across SRS & Scenarios", ar: "مراجعة وتتبع بنود المواصفات في المحاكي" },
                content: {
                  en: "Walk through actors, SRS traceability links, and state edge cases using the System Analysis Visualizer.",
                  ar: "اختبر ربط المتطلبات والسيناريوهات الحدية عبر المحاكي التفاعلي."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-uml": defineConcept({
    id: "concept-se-uml",
    title: { en: "UML & Software System Modeling", ar: "النمذجة المرئية وتصميم المخططات بـ UML" },
    description: {
      en: "Precision UML Class/Object/Component diagrams (Composition vs Aggregation, diamond arrows), Use Case <<include>>/<<extend>>, Activity swimlanes, Sequence lifelines & FSMs.",
      ar: "مخططات الفئات والكائنات والمكونات، وحالات الاستخدام <<include>>/<<extend>>، ومخططات الأنشطة والسباحة، ومخططات التسلسل الزمني وآلات الحالات."
    },
    units: [
      defineUnit({
        id: "unit-se-uml-modeling",
        version: 1,
        isFreeTier: false,
        title: { en: "UML & Software System Modeling", ar: "النمذجة المرئية وتصميم المخططات بـ UML" },
        description: {
          en: "Communicate software design clearly via UML diagrams: Class/Component structures, Use Case & Activity flows, and Sequence & State Machine interactions.",
          ar: "عبّر عن تصميم الأنظمة عبر مخططات UML: مخططات الفئات والمكونات وحالات الاستخدام والأنشطة والتسلسل والآلات الحالتية."
        },
        difficulty: "intermediate",
        estimatedMinutes: 75,
        tags: ["uml", "class-diagram", "sequence-diagram", "state-machine"],
        prerequisites: [recommendUnit("unit-se-srs")],
        objectives: {
          en: [
            "Distinguish association, aggregation, composition, generalization, and dependency in Class Diagrams.",
            "Model actor-system goals in Use Case diagrams and parallel workflows in Activity diagrams.",
            "Trace time-ordered object messages in Sequence Diagrams and lifecycle transitions in State Machines."
          ],
          ar: [
            "التمييز بين علاقات التجميع والتركيب والوراثة والاعتمادية في مخططات الفئات.",
            "بناء مخططات حالات الاستخدام ومخططات الأنشطة المتفرعة.",
            "رسم رسائل الزمن المتتالية في Sequence Diagrams وانتقالات الحالة State Machines."
          ]
        },
        interactiveModuleIds: ["oop-dispatch-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Unified Modeling Language (UML)", url: "https://www.geeksforgeeks.org/unified-modeling-language-uml-introduction/", type: "article", source: "GeeksforGeeks" },
          { title: "Refactoring Guru: Design Patterns & Relationships", url: "https://refactoring.guru/design-patterns", type: "article", source: "Refactoring Guru" },
          { title: "roadmap.sh: Software Architect Guide", url: "https://roadmap.sh/software-architect", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-se-uml-class-component",
            title: { en: "Structural UML: Class Relationships, Multiplicity & Components", ar: "المخططات البنيوية: مخططات الفئات والعلاقات والمكونات" },
            description: {
              en: "Decode Class vs Object diagrams, `+ / - / #` visibility, `1..*` multiplicity, Filled vs Hollow diamonds (Composition vs Aggregation), Generalization vs Realization, and Ball-and-Socket Component plugs.",
              ar: "إتقان الفارق بين مخطط الفئات والكائنات، ومحددات `+ / - / #`، والتكوين vs التجميع، والوراثة vs تحقيق الواجهة، ومكونات Ball-and-Socket."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Distinguish Composition (filled diamond, exclusive lifetime `Order->Items`) vs Aggregation (hollow diamond).", "Distinguish Generalization (solid triangle) vs Realization (dashed triangle) and Provided/Required component sockets."],
              ar: ["التمييز الدقيق بين معين التكوين المملوء ومعين التجميع المفرغ.", "التمييز بين أسهم الوراثة وتحقيق الواجهة ومقابس المكونات."]
            },
            sections: [
              {
                id: "sec-se-uml-class-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Reading Every Line & Diamond in Structural UML Diagrams", ar: "فك شفرة كل خط ومعين وسهم في مخططات البنية UML" },
                content: {
                  en: "- **Class Diagram** shows static blueprints (`-` private, `+` public, `#` protected, multiplicity like `1..*` = one or more); **Object Diagram** captures one concrete runtime snapshot (`ahmedOrder: Order` with values!).\n- **Diamonds (`has-a`)**:\n  - **Composition (Filled Diamond `◆`)**: Exclusive ownership lifecycle - destroying Whole destroys Parts (`Order -> OrderItems`).\n  - **Aggregation (Hollow Diamond `◇`)**: Loose shared parts outliving container (`Department -> Professor`).\n- **Triangles (`is-a`)**:\n  - **Generalization (Solid line + hollow triangle)**: Inheritance from superclass.\n  - **Realization (Dashed line + hollow triangle)**: Implementing an Interface!\n- **Component Diagram (Ball-and-Socket)**: A **Lollipop/Ball** (Provided Interface exported by service) snaps cleanly into a **Socket** (Required Interface needed by caller) enforcing decoupled contracts!",
                  ar: "- **مخطط الأصناف** يرسم القوالب الساكنة (`-` خاص، `+` عام، `#` محمي، تعددية `1..*` = واحد أو أكثر)؛ بينما **مخطط الكائنات** يلتقط لقطة حية لمثيلات محددة بقيمها!\n- **المعينات (`يمتلك`)**: **التكوين (معين مصمت `◆`)** يعني ملكية حياة حصرية (حذف الطلب يحذف بنوده معه!)؛ **التجميع (معين مفرغ `◇`)** احتواء مرن تبقى فيه الأجزاء مستقلّة.\n- **المثلثات**: خط **متصل** بمثلث مفرغ = **وراثة**؛ خط **متقطع** بمثلث مفرغ = **تحقيق واجهة (Interface Realization)**.\n- **مخطط المكونات**: كرة (**Provided Interface**) ترتبط بمقبس (**Required Interface**) لخفض الاقتران!"
                }
              },
              {
                id: "sec-se-uml-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "oop-dispatch-visualizer",
                title: { en: "Inspect Live Class/Interface Hierarchies", ar: "معاينة تسلسل الأصناف والواجهات وتنفيذها" },
                content: {
                  en: "Test inheritance vs interface contracts cleanly inside the OOP Dispatch Visualizer.",
                  ar: "اختبر علاقة الوراثة مقابل الواجهات في المحاكي التفاعلي."
                }
              }
            ]
          },
          {
            id: "sess-se-uml-usecase-activity",
            title: { en: "Behavioral UML: Use Case Boundaries & Activity Workflows", ar: "مخططات حالات الاستخدام وتدفق الأنشطة" },
            description: {
              en: "Model human & timer/API Actors outside the System Boundary, master `<<include>>` vs `<<extend>>` arrow directions, and trace parallel Activity Fork/Join Swimlanes.",
              ar: "تحديد الفاعلين (البشر أو الأنظمة الخارجية) حول صندوق حدود النظام، وضبط اتجاه أسهم `<<include>>` و`<<extend>>`، ورسم مسارات السباحة Swimlanes."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Avoid micro-clicking Use Cases (`Click Button`) & draw System Boundaries + Actors cleanly.", "Verify arrow directions: `Base --<<include>>--> Sub` vs `Optional --<<extend>>--> Base` + Decision vs Fork/Join bars."],
              ar: ["تجنب رسم نقرات الأزرار كحالات استخدام، وحفظ اتجاه `<<include>>` مقابل `<<extend>>`.", "الفرق بين المعين (قرار شرطي) والشريط السميك (Fork/Join للتوازي) مع Swimlanes في مخططات الأنشطة."]
            },
            sections: [
              {
                id: "sec-se-uml-uc-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Use Case Boundaries (`<<include>>`/`<<extend>>`) & Activity Swimlanes", ar: "حدود حالات الاستخدام وأسهمها + حارات السباحة والتوازي في الأنشطة" },
                content: {
                  en: "In **Use Case Diagrams**:\n- **Actors** (stick figures outside the System Boundary box) include ANY external human role, third-party Stripe webhook, OR cron timer! Internal C# controllers belong *inside*, not as actors!\n- Write meaningful user **Goals** (`Checkout Order`), NOT micro UI clicks (`Enter Email`, `Click Button`).\n- **`Base --<<include>>--> Sub`**: Mandatory! Base ALWAYS runs Sub (`PlaceOrder --<<include>>--> VerifyStock`).\n- **`Extension --<<extend>>--> Base`**: Optional conditional hook pointing **BACKWARD into Base** (`ApplyPromoCode --<<extend>>--> PlaceOrder`)!\n\nIn **Activity Diagrams**:\n- **Diamond (`◇`)**: Exclusive conditional branch (`if / else`, ONE path runs).\n- **Thick Fork/Join Bar (`===`)**: Concurrent parallel threads launching together and syncing at Join!\n- **Swimlanes**: Vertical/horizontal columns assigning clear ownership showing *which* department/service triggers each handoff bottleneck!",
                  ar: "في **مخطط حالات الاستخدام (Use Case)**:\n- **الفاعل (Actor)** يقف **خارج** مستطيل حدود النظام ويشمل المستخدمين والأنظمة الخارجية والمؤقتات الزمنية (ولا يشمل الكلاسات الداخلية!).\n- ارسم أهدافا ذات قيمة (`إتمام الطلب`) لا نقرات متفرقة (`الضغط على زر`).\n- **`الأساسي --<<include>>--> الفرعي`**: إجباري في كل مرة.\n- **`الفرعي --<<extend>>--> الأساسي`**: خطوة اختيارية مشروطة، وسهمها يشير **باتجاه الأساسي**!\n\nفي **مخطط الأنشطة (Activity)**: **المعين `◇`** للتفرع الشرطي المتبادل `if/else`؛ و**الشريط السميك (Fork/Join)** للمسارات المتوازية بالتزامن؛ و**Swimlanes (حارات السباحة)** تكشف أي فريق أو خدمة يملك كل خطوة وأين يحدث الاختناق."
                }
              },
              {
                id: "sec-se-uml-uc-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Reversed `<<extend>>` Arrow Error", ar: "الخطأ الكلاسيكي في عكس اتجاه سهم `<<extend>>`" },
                pitfalls: [
                  { en: "Students constantly draw `Base --> Extend`. Remember: `Checkout --<<include>>--> Auth` points FROM Base TO Mandatory Sub; `PromoCode --<<extend>>--> Checkout` points FROM Optional Extension INTO Base so Base stays decoupled!", ar: "الخطأ الشائع رسم السهم من الأساسي إلى الميزة الاختيارية! تذكر: `<<include>>` تتجه نحو الفرعي الإجباري، بينما `<<extend>>` تتجه من الإضافي نحو الأساسي كي يبقى الأساسي غير مقترن بها!" }
                ]
              }
            ]
          },
          {
            id: "sess-se-uml-sequence-state",
            title: { en: "Sequence Lifelines & Finite State Machine Diagrams", ar: "مخططات التسلسل الزمني وآلات الحالات المحدودة" },
            description: {
              en: "Read synchronous (solid filled triangle), asynchronous (open stick arrow), dashed replies, `alt/opt/loop` combined fragments, and Finite State Machine Entry + Guard invariants.",
              ar: "قراءة الأسهم المتزامنة وغير المتزامنة وكتل `alt/opt/loop` في مخططات التسلسل الزمني، وبناء آلات الحالات الحارسة لمنع التسابق."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Distinguish Sync vs Async vs Reply arrows and `alt`/`opt`/`loop` fragments cleanly.", "Design Finite State Machines preventing concurrent invalid state transitions (`event [guard] / action` + `entry/`)."],
              ar: ["التمييز بين أسهم التزامن والتراخي والرد، وكتل `alt/opt/loop` في Sequence.", "بناء آلات حالات محدودة بالشرط الحارس وفعل الدخول `entry/` لمنع تسابق الطلبات."]
            },
            sections: [
              {
                id: "sec-se-uml-seq-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Sequence Time Flows (`alt`/`opt`/`loop`) & Crash-Proof State Machines", ar: "رسائل الزمن المتتالية وآلات الحالات المانعة للتعارض" },
                content: {
                  en: "**Sequence Diagrams** trace time vertically downward across vertical lifelines:\n- **Synchronous Call**: Solid line + **filled solid triangle** (caller waits blocked for response).\n- **Asynchronous Message**: Solid line + **open stick arrowhead** (fire-and-forget queue emit).\n- **Return Reply**: **Dashed line** + open arrow.\n- **Combined Fragments**: **`alt`** = `if / else` mutual choices; **`opt`** = optional `if`; **`loop`** = repeated sequence.\n\n**Finite State Machines (FSM)** eliminate production nightmares like concurrent clicks approving + refunding the same order twice! Label transitions strictly: **`Event [Guard] / Action`** (`approvePayment [balance >= total] / chargeCard()`). Attach idempotent setup inside **`entry /`** inside the target state itself so it ALWAYS runs regardless of which incoming transition arrow arrived!",
                  ar: "يرسم **مخطط التسلسل (Sequence)** الزمن نازلا من الأعلى للأسفل:\n- **نداء متزامن**: خط متصل برأس مثلث **مصمت** (ينتظر الرد).\n- **رسالة غير متزامنة**: خط متصل برأس سهم **مفتوح** (إرسال لطابور ومواصلة).\n- **الرد**: خط **متقطع** بسهم مفتوح.\n- إطارات التحكم: **`alt`** لبدائل `if/else`، و **`opt`** للشرط الاختياري، و **`loop`** للتكرار.\n\n**آلة الحالات المحدودة (FSM)**: تحمي عقود المعاملات من أخطاء التسابق والانتقالات الممنوعة! صغ الانتقال بالصيغة: **`الحدث [الشرط الحارس] / الفعل`**؛ وضع إجراءات التهيئة المشتركة في **`entry /`** داخل الحالة لتُنفذ دوما بأمان أيّا كان السهم الداخل إليها."
                }
              },
              {
                id: "sec-se-uml-seq-code",
                type: "code",
                isRequired: true,
                title: { en: "Guarded State Machine Transition in TypeScript", ar: "تنفيذ آلة حالات محمية بشرط حارس في TypeScript" },
                codeLanguage: "typescript",
                codeSnippet: `type OrderState = "PENDING" | "PAID" | "CANCELLED";\n\nfunction transition(state: OrderState, event: "PAY" | "CANCEL", balanceOk: boolean): OrderState {\n  if (state === "PENDING" && event === "PAY" && balanceOk) return "PAID";\n  if (state === "PENDING" && event === "CANCEL") return "CANCELLED";\n  throw new Error(\`Illegal transition: \${state} + \${event}\`);\n}`,
                codeExplanation: {
                  en: "Calling `" + "PAY" + "` concurrently after an order hits `PAID` or `CANCELLED` throws immediately instead of double-charging!",
                  ar: "إذا وصل نقران متزامنان للدفع، تنجح الأولى وتتحول الحالة إلى `PAID` بينما تُرفض الثانية فورا بدل سحب المال مرتين!"
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-architecture": defineConcept({
    id: "concept-se-architecture",
    title: { en: "Software Architecture & Architectural Styles", ar: "معمارية البرمجيات والأنماط المعمارية" },
    description: {
      en: "Dependency Rule across Layered/Clean/Hexagonal (Driving vs Driven Ports), Modular Monolith vs Microservices + Sagas, C4 Zooms, Fitness Functions & ADRs.",
      ar: "قاعدة الاعتماد للداخل في المعمارية السداسية والنظيفة، المونوليث المعياري مقابل الخدمات المصغرة وSaga، ونموذج C4، ودوال اللياقة، ووثائق ADR."
    },
    units: [
      defineUnit({
        id: "unit-se-architecture",
        version: 1,
        isFreeTier: false,
        title: { en: "Software Architecture & Architectural Styles", ar: "معمارية البرمجيات والأنماط المعمارية" },
        description: {
          en: "Design resilient application structures: Layered, Clean, and Hexagonal (Ports & Adapters), Monolith vs Modular Monolith vs Microservices, Event-Driven, and ADRs.",
          ar: "صمّم هياكل تطبيقات مرنة: المعمارية الطبقية والنظيفة والسداسية، المونوليث مقابل الخدمات المصغرة، والأنماط الحدثية ووثائق القرارات المعمارية ADR."
        },
        difficulty: "advanced",
        estimatedMinutes: 85,
        tags: ["architecture", "hexagonal", "microservices", "adr"],
        prerequisites: [requireUnit("unit-se-uml-modeling")],
        objectives: {
          en: [
            "Enforce inward dependency rule across Layered, Clean, and Hexagonal architectures.",
            "Compare Monolith, Modular Monolith, Microservices, and Event-Driven trade-offs objectively.",
            "Document architectural decisions and quality attribute trade-offs cleanly in ADRs."
          ],
          ar: [
            "تطبيق قاعدة الاعتمادية نحو النواة في المعمارية النظيفة والسداسية.",
            "المقارنة الموضوعية بين المونوليث والخدمات المصغرة والمعمارية الموجهة بالأحداث.",
            "توثيق القرارات المعمارية ومفاضلات الأداء والقابلية للصيانة في ADRs."
          ]
        },
        interactiveModuleIds: ["system-design-visualizer"],
        externalReferences: [
          { title: "Martin Fowler: Software Architecture Guide", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" },
          { title: "GeeksforGeeks: Software Architectural Design", url: "https://www.geeksforgeeks.org/software-engineering-architectural-design/", type: "article", source: "GeeksforGeeks" },
          { title: "roadmap.sh: Software Architect Roadmap", url: "https://roadmap.sh/software-architect", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-se-arch-layered-hexagonal",
            title: { en: "Layered, Clean & Hexagonal (Ports & Adapters)", ar: "المعمارية الطبقية والنظيفة والسداسية" },
            description: {
              en: "Enforce Clean/Hexagonal Inward Dependency Rules, differentiate Driving vs Driven adapters, and avoid Lasagna pass-through layers and Anemic Domain Models.",
              ar: "تطبيق قاعدة اتجاه الاعتماد نحو نواة العمل في المعمارية السداسية، وفصل المحولات القائدة عن المقادة، وتجنب الطبقات الصماء ونموذج البيانات المفرغ."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Enforce inward dependency direction so Core defines Ports implemented by outer Adapters.", "Spot & eliminate Sinkhole pass-through layers and Anemic Data-Bag Models."],
              ar: ["ضبط اتجاه الاعتماد للداخل: النواة تعرف المنافذ Ports والمحولات تنفذها لا العكس.", "تشخيص الطبقات الصماء (Sinkhole) ونموذج الكيانات الفارغة من المنطق (Anemic Domain)."]
            },
            sections: [
              {
                id: "sec-se-arch-hex-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The Inward Dependency Rule, Driving vs Driven & Clean Anti-Patterns", ar: "قاعدة الاتجاه للداخل، المحولات القائدة/المقادة، ومطبات الطبقات" },
                content: {
                  en: "Traditional 3-tier Layers often drag business rules into importing PostgreSQL directly (`Domain -> EF/Prisma`). **Clean & Hexagonal (Ports & Adapters)** flip that arrow:\n- **Core Domain/Application** defines small abstract **Ports** (`PaymentPort`, `OrderRepo`) with zero DB/HTTP imports.\n- **Driving Adapters** call *INTO* the app (REST Controller, GraphQL, CLI, Cron).\n- **Driven Adapters** are called *OUT BY* the app implementing Ports (PostgreSQL Adapter, Stripe Gateway, SendGrid Mailer).\n\nWatch two subtle traps:\n1. **Anemic Domain Model**: Entities stripped into dumb `get/set` bags while business invariants scatter across huge procedural Services.\n2. **Architecture Sinkhole (Lasagna)**: Requests hopping mechanically through 4 empty pass-through wrapper layers (`Controller -> Facade -> Service -> Repo -> DTO`) adding pure bloat without logic!",
                  ar: "في الطبقات التقليدية، غالبا ما تستورد طبقة الأعمال مكتبات قاعدة البيانات مباشرة. أما **المعمارية النظيفة والسداسية (Ports & Adapters)** فتقلب السهم للداخل:\n- **النواة (Core)**: لا تستورد شيئا خارجها؛ وتعرف واجهات **المنافذ (Ports)** فقط.\n- **المحولات القائدة (Driving)**: تدفع الطلب لداخل التطبيق (REST Controller، CLI، مهمة مجدولة).\n- **المحولات المقادة (Driven)**: يستدعيها التطبيق للخارج لتنفيذ المنافذ (PostgreSQL، Stripe، خدمة البريد).\n\nانتبه لآفتين شائعتين:\n1. **النموذج الهزيل (Anemic Domain)**: تحويل الكيانات لحقائب `get/set` جوفاء وتشتيت القواعد الحامية عبر خدمات متفرقة.\n2. **بالوعة الطبقات (Sinkhole)**: مرور الطلب عبر 4 طبقات تنسخ الكائنات دون أي منطق أعمال مفيد!"
                }
              },
              {
                id: "sec-se-arch-hex-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Leaky Core Imports Check", ar: "اختبار نقاء النواة" },
                pitfalls: [
                  { en: "Write an automated CI test verifying Domain source files NEVER import `pg`, `axios`, `express`, or `EntityFrameworkCore`!", ar: "أضف اختبارا آليا في CI يتحقق من أن ملفات النواة لا تستورد أبدا مكتبات HTTP أو قواعد البيانات!" }
                ]
              }
            ]
          },
          {
            id: "sess-se-arch-monolith-micro",
            title: { en: "Monolith vs Modular Monolith vs Microservices", ar: "المونوليث مقابل المونوليث المعياري والخدمات المصغرة" },
            description: {
              en: "Pick the Pragmatic Modular Monolith default, diagnose Distributed Monoliths, decouple with Event-Driven Kafka topics, and coordinate cross-service errors with Sagas.",
              ar: "اعرف متى يكفي المونوليث المعياري عن الخدمات المصغرة، وتجنب المونوليث الموزع، واستخدم الأحداث ونمط Saga للتعافي الموزع."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Avoid jumping prematurely to Microservices when a Modular Monolith offers zero RPC lag + local ACID.", "Recognize Distributed Monoliths (lockstep deploys + shared DB) and implement Sagas + Event Brokers."],
              ar: ["معرفة مزايا المونوليث المعياري ومخاطر الانتقال المتسرع للخدمات المصغرة.", "تشخيص فخ المونوليث الموزع وتنفيذ الأحداث ونمط Saga للتعويض."]
            },
            sections: [
              {
                id: "sec-se-arch-micro-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Modular Monolith Superpowers, Distributed Traps & Sagas", ar: "قوة المونوليث المعياري، المونوليث الموزع، ونمط Saga" },
                content: {
                  en: "For most growing startups, **Modular Monolith** beats 20 microservices cleanly: zero network RPC hops, trivial local ACID DB transactions, one debugger/deploy pipeline, AND strict module interfaces so hot parts can extract later if independent scaling/team count demands!\n\nGoing **Microservices** carelessly creates two disasters:\n1. **Distributed Monolith**: Tight synchronous HTTP call chains + sharing one Postgres schema -> forces lockstep deploys while inheriting ALL Fallacies of Distributed Computing (latency/drops/retries!).\n2. **Event-Driven + Saga Pattern**: Instead of `Checkout` calling Inventory + Email + Analytics synchronously (failing if Email hiccups!), emit one immutable `OrderPaid` event to a durable broker (**Kafka/RabbitMQ**). Across separate bounded DBs where 2PC locks don't scale, chain local ACID transactions via **Sagas** armed with **Compensating Transactions** (refunding payment if warehouse shipping step fails later!).",
                  ar: "لمعظم المشاريع والفرق الصغيرة، **المونوليث المعياري (Modular Monolith)** يتفوق بمراحل: صفر كمون شبكة داخلي، معاملات ACID محلية، تصحيح ونشر بسيطان، مع حدود وحدات نظيفة تتيح فصل أي خدمة لاحقا عند الحاجة!\n\nالتحول المتسرع إلى **الخدمات المصغرة** دون انضباط يوقعك في كارثتين:\n1. **المونوليث الموزع**: خدمات متشابكة بنداءات HTTP متزامنة تتشارك قاعدة بيانات واحدة! تخسر مرونة النشر المستقل وتتكبد أعطال الشبكة!\n2. **المعمارية الحدثية ونمط Saga**: بدلا من اتصال خدمة الدفع تزامنيا بخمس خدمات أخرى، تنشر حدث `OrderPaid` إلى وسيط دائم (**Kafka/RabbitMQ**). ولأن معاملات ACID لا تعبر قواعد بيانات منفصلة بسهولة، ننسق الخطوات بسلسلة معاملات محلية (**Saga**) تملك خطوات **تعويضية (Compensating)** للتراجع إن تعثرت خطوة لاحقة."
                }
              },
              {
                id: "sec-se-arch-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "system-design-visualizer",
                title: { en: "Explore Service Topologies & Event Brokers", ar: "استكشاف معماريات الخدمات والوسطاء في المحاكي" },
                content: {
                  en: "Compare single-service modular deployments against multi-service decoupled architectures in the System Design Visualizer.",
                  ar: "قارن بين بنية الخدمة الواحدة وتدفق الخدمات المفصولة بطوابير الأحداث في المحاكي."
                }
              }
            ]
          },
          {
            id: "sess-se-arch-adrs-quality",
            title: { en: "Quality Attributes, Conway's Law & ADRs", ar: "سمات الجودة وقانون كونواي ووثائق القرار المعماري ADR" },
            description: {
              en: "Organize architecture zoom levels cleanly with C4 (Context/Container/Component/Code), respect Conway's Law, run Timeboxed Spikes, automate Fitness Functions, and log ADRs.",
              ar: "تنظيم المعمارية بنموذج C4 ذي المستويات الأربعة، وقانون كونواي، والتجارب الاستكشافية Spikes، ودوال اللياقة المعمارية، وكتابة ADR."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Trace C4 Levels (Context -> Containers -> Components -> Code) & Conway's Law team alignment.", "Write lightweight ADRs + enforce automated CI Architecture Fitness Functions + Architectural Spikes."],
              ar: ["تطبيق مستويات C4 الأربعة ومراعاة قانون كونواي.", "توثيق قرارات التصميم في ADRs وبناء اختبارات اللياقة المعمارية."]
            },
            sections: [
              {
                id: "sec-se-arch-adr-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Hard-to-Reverse Bets, C4 Model, Conway's Law & ADRs", ar: "القرارات عالية الكلفة، نموذج C4، قانون كونواي، ووثائق ADR" },
                content: {
                  en: "**'Architecture is the stuff that's hard to change later'** (public REST/GraphQL schemas or multi-million-row identity PKs ripple forever, whereas CSS or private helpers swap easily!).\n\nFour Architect Super-Habits:\n1. **Conway's Law**: Systems mirror team communication structure! Align team squads around clean bounded business capabilities rather than isolated Frontend-team/DBA-silo barriers.\n2. **C4 Visualization**: Zoom progressively: *Context* (Users + Externals) -> *Containers* (Web/API/DBs) -> *Components* (Domain modules) -> *Code* (Classes).\n3. **Architecture Decision Records (ADRs)**: Short Git-versioned markdown docs capturing **Title + Status + Context + Options Considered + Chosen Decision + Trade-offs** (Sensitivity points vs Tradeoff points!).\n4. **Architectural Spikes & Fitness Functions**: Run short timeboxed prototype benchmarks (**Spike**) to verify risky speed guesses, and put automated **Fitness Functions** (`validate-architecture.ts`) in CI enforcing boundary rules forever!",
                  ar: "**المعمارية هي القرارات التي يصعب وتكلف إعادتها لاحقا** (كعقود الـ API العامة أو مفاتيح الجداول بملايين الصفوف، بعكس ألوان الواجهة!).\n\nأربع أدوات لكل معماري محترف:\n1. **قانون كونواي**: تعكس بنية برنامجك هيكل تواصل فريقك؛ فنظم الفرق حول نطاقات العمل لا كجزر منعزلة.\n2. **نموذج C4**: التكبير المتدرج: السياق (المستخدمون والأنظمة الخارجية) -> الحاويات (تطبيق، API، قاعدة بيانات) -> المكونات -> الكود.\n3. **وثيقة القرار المعماري (ADR)**: ملف خفيف في Git يسجل السياق، البدائل المدروسة، القرار المختار، والتنازلات المحسوبة (كي لا ينسى الفريق بعد عام *لماذا* اختار Postgres!).\n4. **التجارب الاستكشافية (Spikes) ودوال اللياقة (Fitness Functions)**: اختبر الفرضيات الصعبة رقميا مبكرا، واحمِ قيودك المعمارية باختبارات آلية في CI!"
                }
              },
              {
                id: "sec-se-arch-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Architectural Judgment Takeaways", ar: "خلاصة الحكمة المعمارية" },
                content: {
                  en: "Keep Domain cores pure via inward Ports & Adapters, default to clean Modular Monoliths, evolve via Sagas/Events when decoupled scaling justifies Ops cost, and guard every invariant with ADRs and Fitness Functions.",
                  ar: "حافظ على نقاء النواة بقاعدة الاعتماد للداخل، ابدأ بمونوليث معياري نظيف، تدرج للخدمات والأحداث والـ Saga عند الحاجة الحقيقية، ووثّق القرارات في ADRs مع فحص آلي مستمر."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-agile": defineConcept({
    id: "concept-se-agile",
    title: { en: "Agile Methodologies, Scrum & Kanban", ar: "المنهجيات الرشيقة وإطار Scrum وKanban" },
    description: {
      en: "Agile Manifesto pillars, Scrum accountabilities (PO, Developers, SM), Sprint ceremonies & DoD, Story Points vs Velocity misuse, Kanban WIP & Flow metrics.",
      ar: "قيم بيان Agile، أدوار Scrum، طقوس السبرنت وتعريف الإنجاز DoD، نقاط القصة وفخاخ القياس، وحدود WIP ومقاييس التدفق في Kanban."
    },
    units: [
      defineUnit({
        id: "unit-se-agile-scrum",
        version: 1,
        isFreeTier: true,
        title: { en: "Agile Methodologies, Scrum & Kanban", ar: "المنهجيات الرشيقة وإطار Scrum وKanban" },
        description: {
          en: "Learn Agile values, Scrum roles (PO, SM, Developers), Sprint ceremonies, empirical inspection/adaptation, Kanban WIP limits, and flow metrics.",
          ar: "تعلّم قيم Agile وأدوار Scrum وطقوس السبرنت والحد من العمل المتزامن WIP في Kanban ومقاييس التدفق."
        },
        difficulty: "beginner",
        estimatedMinutes: 60,
        tags: ["agile", "scrum", "kanban", "sprint"],
        prerequisites: [recommendUnit("unit-se-sdlc")],
        objectives: {
          en: [
            "Explain the Agile Manifesto values and why empirical feedback beats rigid plans.",
            "Run Scrum ceremonies (Planning, Daily, Review, Retrospective) with clear Definition of Done.",
            "Manage flow with Kanban WIP limits, cycle time, and throughput charts."
          ],
          ar: [
            "فهم قيم بيان Agile وسبب تفوق التغذية الراجعة المتكررة على التخطيط الجامد.",
            "تطبيق أدوار وطقوس Scrum وتعريف الإنجاز Definition of Done.",
            "ضبط التدفق في Kanban عبر حدود العمل الجارية WIP وزمن الدورة."
          ]
        },
        interactiveModuleIds: ["pm-scheduler-visualizer"],
        externalReferences: [
          { title: "The Agile Manifesto", url: "https://agilemanifesto.org/", type: "documentation", source: "Agile Alliance" },
          { title: "The Official Scrum Guide", url: "https://scrumguides.org/scrum-guide.html", type: "documentation", source: "Scrum Guides" },
          { title: "GeeksforGeeks: Agile Software Development", url: "https://www.geeksforgeeks.org/software-engineering-agile-software-development/", type: "article", source: "GeeksforGeeks" }
        ],
        sessions: [
          {
            id: "sess-se-agile-manifesto-scrum",
            title: { en: "Agile Manifesto, Scrum Roles & Sprint Ceremonies", ar: "بيان Agile وأدوار Scrum وطقوس السبرنت" },
            description: {
              en: "Separate true Agile responsiveness from chaotic no-planning myths, master PO/Devs/SM roles, inspect Review vs Retrospective, and protect Definition of Done.",
              ar: "افصل الرشاقة الحقيقية عن الفوضى، وأتقن أدوار PO والمطورين وSM، والفرق بين Review وRetrospective وتعريف الإنجاز DoD."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Identify the 4 Agile values and 3 Scrum accountabilities (PO WHAT/WHY, Devs HOW, SM coaching/impediments).", "Contrast Sprint Review (product Increment feedback) vs Retrospective (team process/quality) and enforce strict DoD."],
              ar: ["تحديد قيم Agile الأربع وأدوار Scrum الثلاثة بدقة.", "التفريق بين مراجعة المنتج Sprint Review وجلسة التحسين الداخلي Retrospective وأهمية DoD."]
            },
            sections: [
              {
                id: "sec-se-agile-scrum-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Empirical Control, 3 Scrum Roles & The Sanctity of `Done`", ar: "التحكم التجريبي في Scrum، الأدوار الثلاثة، وحرمة تعريف الإنجاز" },
                content: {
                  en: "The **Agile Manifesto** prioritizes working software, people collaboration, customer empathy, and responding to change MORE than rigid contract bureaucracy - **NOT zero architecture or chaotic un-tested shipping!**\n\n**Scrum Roles**:\n1. **Product Owner (PO)**: Maximizes product value & owns Product Backlog order (*WHAT* & *WHY*).\n2. **Developers**: Self-organize engineering estimates, design, coding & tests (*HOW*).\n3. **Scrum Master (SM)**: Coaches Scrum discipline and eliminates systemic team blockers.\n\n**Ceremonies**:\n- **Daily Scrum (<= 15m)**: Developers inspect Sprint Goal progress & coordinate pairing/blockers (NOT robotic status speeches to a boss!).\n- **Sprint Review**: Demo working shippable product Increment with stakeholders to adapt upcoming Backlog.\n- **Sprint Retrospective**: Internal team reflection on *HOW we worked* (tools, CI speed, code reviews) picking actionable process upgrades.\n- **Strict Definition of Done (DoD)**: Never defer testing into fake 'hardening sprints'! Un-tested half-done tickets hide exponential integration debt!",
                  ar: "**بيان Agile** يقدّم البرمجيات العاملة وتعاون البشر والعملاء والاستجابة للتغيير على العقود الجامدة والوثائق الصماء - **دون إلغاء التخطيط أو المعمارية!**\n\n**أدوار Scrum الثلاثة**:\n1. **مالك المنتج (PO)**: يعظّم القيمة ويرتب أولويات الـ Backlog (ماذا ولماذا).\n2. **المطورون (Developers)**: يديرون التنفيذ والتقدير والجودة باستقلالية (كيف).\n3. **Scrum Master**: يرعى المنهجية ويزيل العقبات التنظيمية.\n\n**طقوس السبرنت**:\n- **الوقفة اليومية (Daily Scrum)**: 15 دقيقة لتنسيق هدف السبرنت وكشف العوائق (لا سرد تقارير روتينية لمدير!).\n- **Sprint Review**: استعراض *المنتج العامل* أمام أصحاب المصلحة لتعديل الخطط.\n- **Sprint Retrospective**: جلسة داخلية للفريق لتحسين *طريقة العمل والأدوات*.\n- **تعريف الإنجاز (DoD)**: لا تؤجل الاختبار لـ 'سبرنت تصليح' لاحق! تراكم المهام غير المختبرة يخلق ديونا متفجرة تُفشل التوقعات!"
                }
              },
              {
                id: "sec-se-agile-scrum-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Relative Story Points & Zombie Cargo-Cult Scrum", ar: "فخاخ نقاط القصة وسكرام الشكلي (Cargo-Cult)" },
                pitfalls: [
                  { en: "Story Points (Fibonacci 1, 2, 3, 5, 8, 13) measure relative effort + uncertainty strictly FOR ONE TEAM! Comparing Velocity across two teams triggers Goodhart's Law point inflation overnight!", ar: "نقاط القصة (متسلسلة فيبوناتشي) مقياس نسبي داخلي للفريق الواحد فقط؛ ومقارنة سرعة فريقين بها يدفع لتضخيم الأرقام شكليا حسب قانون جودهارت!" }
                ]
              }
            ]
          },
          {
            id: "sess-se-agile-kanban-metrics",
            title: { en: "Kanban WIP Limits, Flow Metrics & Agile Antipatterns", ar: "حدود العمل في Kanban ومقاييس التدفق" },
            description: {
              en: "Manage continuous Support/SRE streams with Kanban WIP caps ('Stop starting, start finishing'), track Lead vs Cycle Time & DORA metrics, and detect review bottlenecks on CFDs.",
              ar: "ضبط التدفق المستمر في Kanban عبر حد الأعمال الجارية WIP، ومتابعة Lead Time مقابل Cycle Time ومقاييس DORA، وقراءة اختناقات مخططات CFD."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Pick Kanban for continuous unpredictable Ops/Support streams vs fixed Scrum Sprints.", "Distinguish Lead Time (request->live) vs Cycle Time (active work->live) & the 4 DORA metrics."],
              ar: ["تحديد متى يتفوق Kanban على Scrum (الدعم والعمليات SRE).", "التمييز بين Lead Time و Cycle Time ومعرفة مؤشرات DORA الأربعة."]
            },
            sections: [
              {
                id: "sec-se-kanban-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Kanban Flow, Lead vs Cycle Time & Elite DORA Metrics", ar: "منهجية Kanban ومقاييس التدفق والأداء الهندسي DORA" },
                content: {
                  en: "**Kanban** shines for Ops, SRE incidents, or continuous support streams where urgent tickets arrive nonstop and freezing a 2-week Sprint breaks reality!\n\n- **WIP Limits ('Stop Starting, Start Finishing')**: Capping parallel items per column stops context-switching across 6 stalled branches! When Code Review overflows its WIP limit, developers pause picking fresh backlog tickets and help clear peer reviews first!\n- **Lead Time vs Cycle Time**: **Lead Time** runs from customer/backlog request submission all the way to Production; **Cycle Time** ticks strictly once engineering starts (`In Progress -> Live`).\n- **4 True DORA Engineering Metrics** (forget fake Lines-of-Code or Velocity comparisons!):\n  1. *Deployment Frequency* + *Lead Time for Changes* (**Speed**)\n  2. *Change Failure Rate* + *Mean Time to Recovery MTTR* (**Stability**)\nSpeed and Stability rise *together* under strong CI & small batches!",
                  ar: "يتفوق **كانبان (Kanban)** لدى فرق الدعم الفني والعمليات SRE حيث تتدفق البلاغات العاجلة يوميا ويستحيل تجميد نطاق أسبوعين!\n\n- **حدود العمل الجاري (WIP Limits)**: تقييد المهام المفتوحة بالتوازي شعارها: *'توقف عن البدء وابدأ بالإنهاء!'*، فلو تكدست التذاكر في عمود مراجعة الكود، يتعاون الفريق لتصفيتها قبل سحب تذكرة جديدة.\n- **Lead Time مقابل Cycle Time**: يقيس **Lead Time** الرحلة الكاملة من دخول الطلب للقائمة حتى الإطلاق، بينما يقيس **Cycle Time** زمن التنفيذ الهندسي الفعلي فقط.\n- **مؤشرات DORA الأربعة المعتمدة** (بدلا من مقياس عدد الأسطر الساذج!):\n  1. **السرعة**: تكرار النشر + زمن وصول التغيير.\n  2. **الاستقرار**: نسبة فشل التغييرات + متوسط زمن الاسترداد MTTR."
                }
              },
              {
                id: "sec-se-kanban-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "pm-scheduler-visualizer",
                title: { en: "Interactive Lab: Kanban WIP Limits & Little's Law", ar: "المختبر التفاعلي: حدود WIP وقانون ليتل في Kanban" },
                content: {
                  en: "Open the **Kanban & Little's Law** tab below to shrink active WIP and measure real Cycle Time speedup plus QA bottleneck checks.",
                  ar: "افتح تبويب **قانون ليتل وWIP** أدناه لتقليص العمل المفتوح ومشاهدة تسارع زمن التسليم الفوري واكتشاف اختناق QA."
                }
              },
              {
                id: "sec-se-kanban-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Agile Flow Mastery Summary", ar: "خلاصة الرشاقة والتدفق" },
                content: {
                  en: "Real agility pairs empirical short feedback loops (Scrum Reviews or Kanban WIP pull systems) with strict DoD test quality and DORA telemetry rather than empty daily ceremonies.",
                  ar: "الرشاقة الحقيقية تجمع حلقات التغذية الراجعة القصيرة وحدود WIP الصارمة مع معيار إنجاز متين DoD ومؤشرات DORA الموضوعية لا مجرد طقوس شكلية."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-qa": defineConcept({
    id: "concept-se-qa",
    title: { en: "Software Quality Assurance & Code Reviews", ar: "ضمان جودة البرمجيات ومراجعة الشيفرة" },
    description: {
      en: "Proactive QA vs reactive QC, constructive peer reviews (small diffs, checklists, nit tags), SAST/DAST/Type safety, Defect Escape Rate & MTTD/MTTR.",
      ar: "الفرق بين ضمان الجودة الوقائي QA وضبط الجودة QC، ومراجعة الكود الفعالة، والفحص الساكن والحي SAST/DAST، ومؤشرات تسرب الأخطاء وزمن التعافي."
    },
    units: [
      defineUnit({
        id: "unit-se-quality-assurance",
        version: 1,
        isFreeTier: false,
        title: { en: "Software Quality Assurance & Code Reviews", ar: "ضمان جودة البرمجيات ومراجعة الشيفرة" },
        description: {
          en: "Contrast proactive Quality Assurance vs reactive Quality Control, structured peer code reviews, static analysis linters, and meaningful quality metrics.",
          ar: "ميّز بين ضمان الجودة الوقائي وضبط الجودة وأسس مراجعة الشيفرة الفعّالة وأدوات التحليل الساكن ومؤشرات الجودة."
        },
        difficulty: "intermediate",
        estimatedMinutes: 55,
        tags: ["qa", "code-review", "static-analysis", "quality"],
        prerequisites: [recommendUnit("unit-se-testing-methodologies")],
        objectives: {
          en: [
            "Differentiate process-focused QA from product-checking QC and prevent defects early.",
            "Conduct constructive code reviews checking correctness, readability, security, and tests.",
            "Integrate linters, SAST scanners, cyclomatic complexity checks, and defect metrics."
          ],
          ar: [
            "التمييز بين ضمان الجودة المنهجي QA وضبط الجودة اللاحق QC.",
            "تنفيذ مراجعة الشيفرة بشكل بنّاء يركز على الصحة والأمان والوضوح.",
            "توظيف أدوات التحليل الساكن والماسحات الأمنية ومقاييس التعقيد."
          ]
        },
        interactiveModuleIds: ["testing-qa-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Software Quality Assurance (SQA)", url: "https://www.geeksforgeeks.org/software-engineering-software-quality-assurance/", type: "article", source: "GeeksforGeeks" },
          { title: "GeeksforGeeks: Software Testing Basics", url: "https://www.geeksforgeeks.org/software-testing-basics/", type: "article", source: "GeeksforGeeks" },
          { title: "Martin Fowler: Testing & Quality Craft", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" }
        ],
        sessions: [
          {
            id: "sess-se-qa-reviews-static",
            title: { en: "QA vs QC, Peer Code Reviews & Static Analysis", ar: "ضمان الجودة مقابل ضبطها ومراجعة الشيفرة والتحليل الساكن" },
            description: {
              en: "Contrast process prevention (QA) with product inspection (QC), run focused 150-300 line PR reviews, automate formatting/lints, and layer SAST + DAST security scanners.",
              ar: "تحديد الفرق بين QA الوقائي وQC الكاشف، وفن مراجعة طلبات الدمج الصغيرة البناءة، وأتمتة الفحص الساكن والحي."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Distinguish QA (process/prevention) from QC (product inspection) + SAST vs DAST security checks.", "Practice healthy PR reviews: small diffs, automated linters first, 'why'-based critique & `nit:` tags."],
              ar: ["التمييز الدقيق بين QA وQC، وبين فحص الكود SAST واختبار التطبيق الحي DAST.", "تطبيق قواعد مراجعة الكود الناضجة والاعتماد على الفحص الآلي للتنسيق."]
            },
            sections: [
              {
                id: "sec-se-qa-theory",
                type: "theory",
                isRequired: true,
                title: { en: "QA vs QC, Peer Reviews & Automated Security Gates (SAST + DAST)", ar: "ضمان الجودة vs ضبطها، مراجعة الكود، وبوابات SAST و DAST" },
                content: {
                  en: "- **QA (Quality Assurance)**: *Proactive, Process-Oriented* (preventing bugs upfront via architecture checklists, type systems, CI gates, and dependency audits).\n- **QC (Quality Control)**: *Reactive, Product-Oriented* (testing built artifacts cleanly to detect bugs before shipment).\n\n**High-Signal Code Reviews**:\n1. Automate formatting/style completely via **Prettier / ESLint / linters** so humans never argue over semicolons and inspect **logic bugs, races, edge cases & security** cleanly!\n2. Keep PRs concise (**150-300 lines**): a 2,500-line monster PR produces exhausted `'LGTM!'` rubber-stamping!\n3. **Healthy Tone**: Critique code (*not the author!*), explain *why*, and prefix subjective minor polish clearly with `nit:`.\n4. **Static + Dynamic Security + Types**: Strict TypeScript/Rust compilers catch impossible null/DTO shapes across 100% of paths; **SAST** scans source code offline catching hardcoded keys/tainted SQL; **DAST** probes the live Staging app externally catching header/auth/config flaws; **Lockfiles (`package-lock.json`)** block quiet supply-chain attacks!",
                  ar: "- **ضمان الجودة (QA)**: استباقي يركز على **العملية والوقاية** من الخطأ قبل حدوثه عبر المعايير، الفحوصات الآلية، وقوائم المراجعة.\n- **ضبط الجودة (QC)**: تفاعلي يركز على **فحص المنتج** لاكتشاف العيوب قبل النشر.\n\n**أسرار مراجعة الكود الاحترافية**:\n1. فوّض التنسيق والمسافات لأدوات Linter/Prettier كي لا يهدر البشر طاقتهم في الشكليات ويركزوا على المنطق والأمان والسباقات!\n2. اجعل طلبات الدمج مركزة (150-300 سطر)، لأن تعديلا من ألفي سطر يُصيب المراجع بالإرهاق والموافقة السطحية.\n3. انقد الكود لا الشخص مع شرح السبب، وميّز الاقتراح الذوقي البسيط بوسم `nit:`.\n4. **طبّق طبقات الحماية معا**: فحص الأنواع الصارم (بدون `any`) + **SAST** لصيد الأسرار وتدفق الحقن في الكود + **DAST** لفحص الخادم الحي + ملفات **Lockfile** لتثبيت الاعتماديات."
                }
              },
              {
                id: "sec-se-qa-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Severity vs Priority & Why Mocked DB Tests Aren't Enough", ar: "الشدة مقابل الأولوية وأوهام الاختبارات الوهمية" },
                pitfalls: [
                  { en: "Never confuse Severity vs Priority: a glaring typo on your homepage logo is Low Severity (app works fine) yet High Priority (public embarrassment!); a crash inside a deprecated admin debug script is High Severity yet Low Priority!", ar: "الشدة التقنية غير الأولوية: خطأ إملائي في شعار الصفحة الرئيسية شدته منخفضة وأولويته عالية للسمعة؛ بينما عطل في صفحة إدارة قديمة مهجورة شدته عالية وأولويته منخفضة!" }
                ]
              }
            ]
          },
          {
            id: "sess-se-qa-metrics-gates",
            title: { en: "Quality Metrics, Coverage & Release Readiness Gates", ar: "مؤشرات الجودة وبوابات جاهزية الإطلاق" },
            description: {
              en: "Measure real effectiveness via Defect Escape Rate, MTTD/MTTR, Error Budgets (SLOs), and pre-release checklists preventing unverified prod rollouts.",
              ar: "قياس جودة النظام بصدق عبر نسبة تسرب الأخطاء، وزمن الاكتشاف والاسترداد MTTD/MTTR، وميزانية الأخطاء SLO، وقائمة بوابة الإطلاق."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Track Defect Escape Rate (`prod_bugs / total_bugs`), MTTD, and MTTR.", "Operate SRE Error Budgets cleanly (e.g., 99.9% SLO -> 0.1% budget) plus pre-release readiness checklists."],
              ar: ["حساب نسبة تسرب الأخطاء والتمييز بين زمن الاكتشاف MTTD وزمن الإصلاح MTTR.", "تطبيق ميزانية الأخطاء Error Budget وقائمة فحص جاهزية الإطلاق."]
            },
            sections: [
              {
                id: "sec-se-qa-metrics-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Metrics That Matter: Escape Rate, MTTD/MTTR & Error Budgets", ar: "المقاييس الحقيقية للجودة وميزانية الأخطاء Error Budget" },
                content: {
                  en: "- **Defect Escape Rate** (`prod_bugs / total_bugs`): Directly gauges how effectively dev + QA gates intercept failures BEFORE real customers suffer!\n- **MTTD (Mean Time to Detect)**: Slashed to seconds via smart telemetry/burn-rate alerts instead of angry support tickets!\n- **MTTR (Mean Time to Recover)**: Slashed to minutes via tested rollbacks, Feature Flags, and clear Runbooks.\n- **SRE Error Budgets**: With a `99.9%` uptime SLO (`0.1%` budget over 30 days = ~43 minutes allowed downtime), teams ship features fast while budget remains; once burned by outages, teams *objectively pause new features* and invest 100% into reliability fixes!\n- **Environment Parity + Pre-Release Gate**: Never trust SQLite mocks alone (test on real Postgres!), verify tested DB backups + rollback plans, clean security scans, staging smoke checks, and live alerts BEFORE shipping!",
                  ar: "- **نسبة تسرب الأخطاء (`أخطاء الإنتاج / إجمالي الأخطاء`)**: المقياس الصادق لمدى كفاءة بوابات الفحص قبل وصول الخلل للمستخدم!\n- **MTTD و MTTR**: المراقبة والتنبيه الذكي تقلص زمن الاكتشاف MTTD لثوان، ومفاتيح الميزات والتراجع السريع تقلص زمن التعافي MTTR لدقائق.\n- **ميزانية الأخطاء (Error Budget)**: هدف `99.9%` يمنحك هامش `0.1%` (~43 دقيقة شهريا)؛ ما دام الهامش متاحا نطلق ميزات جديدة بسرعة، وإذا استهلكته الأعطال يُجمّد طرح الميزات تلقائيا وتُوجه الطاقة للاستقرار دون صراع سياسي بين الفرق!\n- **بوابة الإطلاق**: نجاح اختبارات CI، التحقق من النسخة الاحتياطية وخطة التراجع على قاعدة حقيقية مطابقة للإنتاج، وفحص الأمان."
                }
              },
              {
                id: "sec-se-qa-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "testing-qa-visualizer",
                title: { en: "Interactive QA & Test Doubles Inspection Lab", ar: "المختبر التفاعلي لضمان الجودة ومقارنة البدائل" },
                content: {
                  en: "Switch across **Mocks vs Real DB** and **Test Pyramid Simulator** tabs to inspect why tautological mocks let SQL bugs escape.",
                  ar: "جرّب مختبر مقارنة قاعدة البيانات الحقيقية بالبدائل الوهمية واقتصاديات هرم الاختبارات لتقليل تسرب العيوب."
                }
              },
              {
                id: "sec-se-qa-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Release Confidence Checklist", ar: "الخلاصة العملية لضمان الجودة" },
                content: {
                  en: "Pair proactive QA (strong types, SAST, focused small reviews, real DB parity tests) with fast rollback/flag recovery and objective SLO Error Budgets for fearless, trustworthy releases.",
                  ar: "اجمع بين الوقاية المبكرة (فحص الأنواع، SAST، مراجعات صغيرة مركزة، اختبار بيئة مطابقة) وسرعة الاسترداد مع ميزانيات الأخطاء لنشر مطمئن وعالي الاعتمادية."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-git": defineConcept({
    id: "concept-se-git",
    title: { en: "Version Control, Git Internals & Collaboration", ar: "التحكم بالإصدارات وبنية Git والعمل الجماعي" },
    description: {
      en: "Git content-addressed immutable object DAG (Blob, Tree, Commit, Tag), HEAD pointers, Merge vs Squash vs Rebase, reset levels vs revert, reflog rescue & git bisect.",
      ar: "شجرة Git الداخلية غير القابلة للتعديل (Blob/Tree/Commit)، مؤشر HEAD، الدمج مقابل Squash و Rebase، الفرق بين reset و revert، والإنقاذ عبر reflog و git bisect."
    },
    units: [
      defineUnit({
        id: "unit-se-version-control",
        version: 1,
        isFreeTier: true,
        title: { en: "Version Control, Git Internals & Collaboration", ar: "التحكم بالإصدارات وبنية Git والعمل الجماعي" },
        description: {
          en: "Understand Git's immutable object DAG (blobs, trees, commits), branching, fast-forward vs 3-way merge vs rebase, PR collaboration, and git bisect.",
          ar: "افهم بنية كائنات Git الداخلية (Blobs وTrees وCommits)، والتفريع، والدمج مقابل إعادة الأساس Rebase، وطلبات السحب."
        },
        difficulty: "beginner",
        estimatedMinutes: 70,
        tags: ["git", "version-control", "branching", "rebase"],
        prerequisites: [recommendUnit("unit-se-fundamentals")],
        objectives: {
          en: [
            "Explain how Git stores snapshots via SHA hashes, blobs, trees, commits, and HEAD.",
            "Choose safely between merge commits, squash merges, and local rebasing.",
            "Resolve merge conflicts cleanly and locate regressions with git bisect."
          ],
          ar: [
            "تفسير كيف يخزن Git اللقطات عبر كائنات Blob وTree وCommit ومؤشر HEAD.",
            "الاختيار الواعي بين Merge وSquash وRebase دون كسر سجل الفريق.",
            "حل تعارضات الدمج واستخدام git bisect لاكتشاف الالتزام المسبب للعطل."
          ]
        },
        interactiveModuleIds: ["git-workflow-visualizer"],
        externalReferences: [
          { title: "Pro Git Official Book (Full Free Reference)", url: "https://git-scm.com/book/en/v2", type: "documentation", source: "Git" },
          { title: "GitHub Docs: About Git & Collaboration", url: "https://docs.github.com/en/get-started/using-git/about-git", type: "documentation", source: "GitHub" },
          { title: "roadmap.sh: Git & Version Control", url: "https://roadmap.sh/backend", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-se-git-internals-dag",
            title: { en: "Git Object Model: Blobs, Trees, Commits & HEAD", ar: "بنية Git الداخلية: Blobs وTrees وCommits" },
            description: {
              en: "Demystify Git's immutable content-addressed Merkle DAG, what Detached HEAD actually means, and how `--soft`/`--mixed`/`--hard` reset compare to safe `git revert`.",
              ar: "فهم شجرة كائنات Git غير القابلة للتعديل، ومعنى انفصال المؤشر Detached HEAD، والفرق القاتل بين `reset --hard` و `git revert`."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Explain Blobs (bytes), Trees (dirs), immutable SHA Commits, Annotated Tags, and Detached HEAD.", "Contrast `git reset --soft / --mixed / --hard` vs safe inverse `git revert`."],
              ar: ["شرح كائنات Blob وTree وCommit وحالة Detached HEAD.", "التفريق الدقيق بين درجات `git reset` الثلاث ومتى يُمنع استخدامه لصالح `git revert`."]
            },
            sections: [
              {
                id: "sec-se-git-dag-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Git Is a Snapshot Graph (Not Delta Patches!): Blobs, Trees, Commits", ar: "Git هو رسم بياني للقطات الكاملة لا مجرد فروقات أسطر!" },
                content: {
                  en: "Git stores complete **snapshots** inside an immutable content-addressed DAG using four objects:\n- **Blob**: Compressed raw file content (NOT filename!).\n- **Tree**: Directory listing mapping filenames/modes to Blobs or nested Trees.\n- **Commit**: Pointer to root Tree + Parent SHA(s) + author/timestamp/message.\n- **Annotated Tag**: Named release pointer (`v1.0.0`).\nBecause every commit's SHA cryptographically hashes all its contents and parent SHAs, objects NEVER mutate in place!\n\n- **Detached HEAD**: Usually `HEAD` points symbolically to `refs/heads/main`; checking out commit `a1b2c3d` directly detaches `HEAD` onto that SHA -> run `git switch -c fix-branch` before leaving so GC doesn't lose new work!\n- **`reset` vs `revert`**: `--soft` uncommits keeping files *staged*; `--mixed` (default) unstages keeping workspace edits; `--hard` **WIPES** staging + uncommitted files! On shared `main`, NEVER rewrite history with `reset`: run **`git revert`** to append a safe inverse commit!",
                  ar: "يخزن Git لقطات كاملة ضمن رسم موجه غير قابل للتعديل بأربعة كائنات: **Blob** (محتوى الملف وحده)، **Tree** (الدليل والأسماء)، **Commit** (يربط شجرة وآباء ووصفا ببصمة SHA ثابتة يستحيل تعديلها)، و**Annotated Tag**.\n\n- **انفصال `HEAD` (Detached HEAD)**: عادة يشير `HEAD` لاسم فرع، فإن فحصت معرف التزام مباشر تصبح معلقا؛ أنشئ فرعا (`git switch -c ...`) قبل التبديل كي لا تضيع إيداعاتك.\n- **`reset` مقابل `revert`**: حركات `reset` تعيد مؤشر الفرع للخلف (`--soft` يبقي التجهيز، `--mixed` يلغي التجهيز ويبقي تعديل الملفات، و `--hard` **يمسح الاثنين معا**!). على الفروع المشتركة مثل `main`، يُحظر إعادة كتابة التاريخ؛ استخدم **`git revert`** لإضافة التزام عكسي آمن يحفظ سجل الجميع."
                }
              },
              {
                id: "sec-se-git-rescue-code",
                type: "code",
                isRequired: true,
                title: { en: "Rescue After Accidental `git reset --hard` via Reflog", ar: "الإنقاذ الفوري بعد حذف إيداعات بالخطأ عبر `git reflog`" },
                codeLanguage: "bash",
                codeSnippet: `# Check where HEAD pointed before the mistaken hard reset:\ngit reflog -n 5\n# Restore your dropped commit cleanly onto a safe recovery branch:\ngit switch -c recovery-branch HEAD@{1}`,
                codeExplanation: {
                  en: "Git keeps local `HEAD` and branch tip movements inside `git reflog` for ~30-90 days even after `reset --hard` or deleted branches!",
                  ar: "يسجل Git كل تحركات `HEAD` محليا في `reflog` لأسابيع؛ فتستعيد منه معرف الالتزام المفقود وتنقذه في فرع جديد!"
                }
              }
            ]
          },
          {
            id: "sess-se-git-branch-rebase",
            title: { en: "Branching Strategies: Merge vs Squash vs Rebase", ar: "استراتيجيات التفريع والفرق بين Merge وRebase" },
            description: {
              en: "Choose cleanly between Fast-Forward/`--no-ff` Merge, Squash PR collapse, and local Rebase + safe `--force-with-lease`, plus Trunk-Based Development with Feature Flags.",
              ar: "اختر بوعي بين الدمج العادي و `--no-ff` و Squash وإعادة الأساس Rebase مع `--force-with-lease` وتطوير الجذع Trunk-Based."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Contrast Merge vs `--no-ff` vs Squash vs Rebase and the Golden Rule of Rebasing.", "Use `--force-with-lease` safely and explain Trunk-Based Development."],
              ar: ["المقارنة الدقيقة بين Merge و Squash و Rebase والقاعدة الذهبية لعدم إعادة أساس فروع مشتركة.", "أمان `--force-with-lease` ومنهجية Trunk-Based القصيرة."]
            },
            sections: [
              {
                id: "sec-se-git-merge-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Merge vs Squash vs Rebase + The Golden Rule", ar: "الدمج العادي مقابل Squash مقابل Rebase والقاعدة الذهبية" },
                content: {
                  en: "1. **Merge Commit** (`--no-ff` forces an explicit merge node even when linear): Preserves complete branch graph topology & every commit.\n2. **Squash Merge**: Collapses 12 messy `'wip / oops typo'` branch commits into **ONE clean atomic commit** on `main`.\n3. **Rebase**: Replays your local feature commits neatly one-by-one atop latest `main`, creating crystal-clear linear history. **GOLDEN RULE OF REBASING**: NEVER rebase commits already pushed to shared branches (`main` or team branches) - rebasing mints NEW SHA hashes splitting history! On your own private PR branch after interactive cleanup (`git rebase -i`), always push with **`git push --force-with-lease`** (which aborts safely if a reviewer/bot pushed upstream commits you haven't pulled!).\n4. **Trunk-Based Development**: Short `< 1-2 day` branches + Feature Flags eliminate slow multi-week 'merge hell' branches!",
                  ar: "1. **الدمج (Merge)**: يحفظ سجل الفرع وتفرعه كاملا (وخيار `--no-ff` يجبر إنشاء عقدة دمج تحفظ شكل الفرع بدلا من التقديم السريع).\n2. **الضغط (Squash)**: يجمع عشرات التزامات التجارب العشوائية في **التزام نظيف واحد** على `main`.\n3. **إعادة الأساس (Rebase)**: يعيد تطبيق التزاماتك خطيا فوق أحدث نقطة في `main`؛ وقاعدته الذهبية: **لا تُجرِ Rebase لفرع مشترك مع زملاء** لأنه يغير البصمات ويفجر التاريخ! وإن أعدت تنظيم فرعك الشخصي ادفعه بأمان عبر **`--force-with-lease`** الذي يرفض الكتابة إن سبقك أحد لتعديل البعيد.\n4. **تطوير الجذع (Trunk-Based)**: فروع قصيرة (< يومين) + أعلام الميزات تلغي كوابيس تعارضات الدمج المزمنة."
                }
              },
              {
                id: "sec-se-git-dag-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "git-workflow-visualizer",
                title: { en: "Interactive Lab: Git Merge vs Rebase DAG", ar: "مختبر عملي: الفرق البصري بين Merge و Rebase" },
                content: {
                  en: "Switch between Merge (`--no-ff` 2-parent node) and Rebase (replayed SHA hashes atop `main`) to see how each command alters commit topology.",
                  ar: "بدّل بين عمليتي Merge (حفظ عقدة الدمج التاريخية) و Rebase (إعادة كتابة البصمات فوق `main`) وشاهد التغيير على الرسم البياني."
                }
              },
              {
                id: "sec-se-git-branch-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Committing Secrets to `.git` History", ar: "فخ تسريب مفاتيح API داخل تاريخ Git" },
                pitfalls: [
                  { en: "Deleting a leaked API key in Commit #2 does NOT erase it from Commit #1 in `.git/objects`! Immediately (1) REVOKE/ROTATE the key as compromised, then (2) scrub history with `git filter-repo`.", ar: "حذف كلمة سر من آخر التزام لا يمحوها من الالتزامات السابقة! يجب فورا (1) إبطال وتدوير المفتاح لأن كشفه وقع فعلا، ثم (2) تنظيف التاريخ بـ `git filter-repo`." }
                ]
              }
            ]
          },
          {
            id: "sess-se-git-prs-bisect",
            title: { en: "Pull Requests, Conflict Resolution & Git Bisect", ar: "طلبات الدمج وحل التعارضات وتتبع الأعطال بـ Bisect" },
            description: {
              en: "Resolve `<<<<<<< / ======= / >>>>>>>` conflicts semantically, write high-signal commit logs answering 'WHY', and isolate bugs across 1,000 commits in 10 steps via `git bisect`.",
              ar: "حل تعارضات الدمج بفهم منطقي، وصياغة رسائل التزام تشرح السبب، وصيد الخلل وسط ألف إيداع في 10 خطوات عبر `git bisect`."
            },
            estimatedMinutes: 20,
            objectives: {
              en: ["Resolve 3-way merge conflicts cleanly preserving both intended fixes + verifying tests.", "Find regression commits across `N` commits in `O(log N)` steps using `git bisect run`."],
              ar: ["الدمج المنطقي الواعي أثناء حل التعارضات مع مسح العلامات وتشغيل الاختبار.", "تطبيق البحث الثنائي بالزمن اللوغاريتمي عبر `git bisect` لاكتشاف الخلل فورا."]
            },
            sections: [
              {
                id: "sec-se-git-bisect-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Clean Conflicts, Useful Logs & Binary Searching History (`git bisect`)", ar: "حل التعارضات بوعي، رسائل الالتزام الذكية، والبحث الثنائي بـ `git bisect`" },
                content: {
                  en: "When hitting `<<<<<<< HEAD ... ======= ... >>>>>>> feature`, NEVER click blind 'Accept Incoming' overwriting a teammate's security fix! Read both intents, synthesize the true combined logic, delete ALL markers, and **run tests before committing**.\n\n**`git bisect`**: A feature worked 1,000 commits ago (`good`) and fails today (`bad`). Instead of testing 1,000 builds linearly, **`git bisect`** binary-searches the DAG in just **~`log2(1000) ~ 10` checks** - and can run automatically with `git bisect run npm test`! Pair that with commit messages explaining **WHY** constraints exist rather than `'updated file'` so `git blame` saves future teammates hours!",
                  ar: "عند ظهور علامات التعارض، لا تضغط أبدا 'قبول تعديلي' عشوائيا متلفا إصلاح زميلك! اقرأ المنطقين، ادمجهما بوعي، احذف كل علامات `<<<` و `>>>`، وشغّل الاختبارات قبل الالتزام.\n\n**سلاح `git bisect`**: ميزة كانت تعمل قبل 1,000 التزام وتعطلت اليوم! بدلا من التجربة الخطية لـ 1,000 نسخة، ينفذ `bisect` **بحثا ثنائيا** ليكتشف الإيداع المسبب للعطل في **~10 خطوات فقط (`O(log N)`)**، ويمكن أتمتته بالكامل عبر `git bisect run <test>`!"
                }
              },
              {
                id: "sec-se-git-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Git Mastery Summary", ar: "الخلاصة العملية لـ Git" },
                content: {
                  en: "Respect immutable SHAs, keep PR branches clean via `revert` / local `rebase --force-with-lease`, rely on `reflog` for local rescues, and weaponize `git bisect` to isolate bugs in seconds.",
                  ar: "احترم ثبات بصمات التاريخ، استخدم `revert` على الفروع المشتركة و `--force-with-lease` بحذر على فروعك، واستفد من `reflog` للإنقاذ و`git bisect` للاكتشاف الخاطف."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-cicd": defineConcept({
    id: "concept-se-cicd",
    title: { en: "CI/CD Pipelines, Containers & Zero-Downtime Deployment", ar: "خطوط CI/CD والحاويات والنشر دون توقف" },
    description: {
      en: "Continuous Integration vs Delivery vs Deployment, Fail-Fast pipelines, Merge Queues, lockfile caching, signed multi-stage non-root containers, Blue-Green, Canary & Feature Flags.",
      ar: "الفرق بين CI والتسليم المستمر والنشر المستمر، خطوط الفشل السريع، طابور الدمج، كاش القفل، الحاويات غير الجذرية، والنشر دون توقف Blue-Green و Canary."
    },
    units: [
      defineUnit({
        id: "unit-se-cicd-deployment",
        version: 1,
        isFreeTier: false,
        title: { en: "CI/CD Pipelines, Containers & Zero-Downtime Deployment", ar: "خطوط CI/CD والحاويات والنشر دون توقف" },
        description: {
          en: "Automate build-test-security gates in Continuous Integration, build reproducible containers, and release safely via Blue-Green, Canary, and feature flags.",
          ar: "أتمت مراحل البناء والاختبار والأمان في التكامل المستمر CI، وابنِ حاويات موثوقة وانشر بأمان عبر Blue-Green وCanary."
        },
        difficulty: "intermediate",
        estimatedMinutes: 70,
        tags: ["ci-cd", "devops", "deployment", "containers"],
        prerequisites: [requireUnit("unit-se-version-control")],
        objectives: {
          en: [
            "Design fast CI pipelines running linting, unit/integration tests, and security scans.",
            "Differentiate Continuous Delivery (manual prod gate) vs Continuous Deployment.",
            "Execute Blue-Green, Rolling, and Canary rollouts with instant automated rollback."
          ],
          ar: [
            "تصميم خطوط CI سريعة تنفذ الفحص والاختبار والمسح الأمني لكل تعديل.",
            "التمييز بين التسليم المستمر والنشر المستمر التلقائي.",
            "تطبيق استراتيجيات Blue-Green وCanary والتراجع الفوري عند الفشل."
          ]
        },
        interactiveModuleIds: [],
        externalReferences: [
          { title: "GeeksforGeeks: CI/CD Concepts & Pipelines", url: "https://www.geeksforgeeks.org/ci-cd-continuous-integration-and-continuous-delivery/", type: "article", source: "GeeksforGeeks" },
          { title: "The Twelve-Factor App: Build, Release, Run", url: "https://12factor.net/", type: "documentation", source: "12Factor" },
          { title: "roadmap.sh: DevOps & CI/CD Roadmap", url: "https://roadmap.sh/devops", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-se-cicd-pipelines",
            title: { en: "Continuous Integration, Build Artifacts & Gates", ar: "التكامل المستمر وبوابات البناء والاختبار الآلي" },
            description: {
              en: "Contrast CI vs Delivery vs Deployment, order Fail-Fast CI stages, prevent broken `main` with Merge Queues, promote signed 'Build Once' images, and secure CI OIDC secrets + IaC.",
              ar: "افصل بين CI و Delivery و Deployment، ورتب مراحل الفشل السريع، واحمِ `main` بطابور الدمج Merge Queue، وروّج حزمة موقّعة واحدة دون إعادة بناء."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Order Fail-Fast CI stages (Lint/Types -> Unit -> Integration -> Container -> Slow E2E).", "Explain 'Build Once, Promote Artifact', Merge Queues, lockfile-hash caches, OIDC vaults & IaC."],
              ar: ["ترتيب خط البناء وفق مبدأ الفشل السريع، وتثبيت البناء بحزمة واحدة عبر Staging و Prod.", "فهم طابور الدمج Merge Queue وأمان الأسرار في CI والبنية ككود IaC."]
            },
            sections: [
              {
                id: "sec-se-ci-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The CI/CD Spectrum, Fail-Fast Speed, Build Once & Supply-Chain Safety", ar: "ثلاثية CI/CD، سرعة الفشل السريع، الترويج الموقّع، وأمان السحابة" },
                content: {
                  en: "1. **Continuous Integration (CI)**: Automatically merges, compiles, lints, and tests every PR. **Continuous Delivery**: Keeps every tested artifact releasable anytime behind *one human deploy click*; **Continuous Deployment**: Automatically ships every green build straight to live users!\n2. **Fail-Fast Ordering**: Run 5-second Lint & Typechecks FIRST -> fast Unit tests -> Integration DB tests -> Build Artifact -> 20-minute E2E/DAST last (never burn 30 minutes of cloud compute on a syntax typo!). Cache dependencies safely using **lockfile SHA keys (`hashFiles('package-lock.json')`)**.\n3. **Merge Queues Stop Semantic Collisions**: Two PRs both green against yesterday's `main` can collide once merged sequentially! A Merge Queue tests PR B cleanly *on top of PR A* before committing `main`.\n4. **Build Once + Signed SBOMs + IaC**: NEVER recompile from Git in Production (newer dependency drifts could break Staging guarantees!); promote the *EXACT same cryptographically signed digest* verified with SBOM vulnerability inventories, store OIDC short-lived secrets safely away from external fork PRs, and declare servers identically via Git-reviewed **IaC**!",
                  ar: "1. **التكامل المستمر CI**: دمج وفحص وبناء واختبار كل تعديل آليا باستمرار. **التسليم المستمر**: تجهيز نسخة مختبرة صالحة للإطلاق بضغطة بشرية في أي لحظة؛ و**النشر المستمر**: إطلاق كل نسخة ناجحة للإنتاج تلقائيا!\n2. **الفشل السريع (Fail-Fast)**: ضع الفحوصات الأسرع يسارا (تنسيق وأنواع بثوان -> اختبارات وحدات -> تكامل -> بناء -> اختبار متصفح أبطأ). واربط الكاش ببصمة ملف القفل.\n3. **طابور الدمج (Merge Queue)**: يحل تعارض طلبي دمج نجحا منفردين ثم كسرا `main` عند تلاحقهما باختبار كل طلب مدمجا مع سابقه.\n4. **ابنِ مرة واحدة وروّج نفس الحزمة**: لا تعد الترجمة في الإنتاج فتدخل حزم جديدة غير مختبرة؛ انشر نفس البصمة الموقعة تشفيريا مع قوائم SBOM للثغرات، واستعمل **البنية ككود IaC** والأسرار المحمية بـ OIDC بعيدا عن طلبات النسخ الخارجية."
                }
              },
              {
                id: "sec-se-ci-yaml",
                type: "code",
                isRequired: true,
                title: { en: "Fail-Fast Ordered CI Stage Layout", ar: "هيكلة سريعة ومرتبة لمراحل خط CI" },
                codeLanguage: "yaml",
                codeSnippet: `jobs:\n  lint_and_types:   # ~15s fail fast!\n    steps: [checkout, npm ci (cached by lockfile hash), npm run typecheck]\n  unit_and_db_int:  # needs: lint_and_types (~1m)\n    steps: [run postgres container, dotnet test, vitest]\n  build_and_sign:   # needs: unit_and_db_int -> Build ONCE & push SHA digest\n    steps: [docker build, cosign sign image, generate SBOM]`,
                codeExplanation: {
                  en: "Ordering trivial checks first cuts developer wait feedback loops dramatically while keeping artifact integrity signed once.",
                  ar: "ترتيب الفحص السريع أولا يختصر وقت انتظار المطور، ويحفظ الخطوة الأخيرة لإخراج صورة حاوية موثوقة وموقّعة مرة واحدة."
                }
              }
            ]
          },
          {
            id: "sess-se-cicd-deploy-containers",
            title: { en: "Containers, Blue-Green, Canary & Rollback Safety", ar: "الحاويات واستراتيجيات النشر Blue-Green وCanary" },
            description: {
              en: "Optimize Docker layers (deps before code!) + multi-stage non-root images + immutable servers, expand-contract DB migrations, Blue-Green vs Canary, and Readiness vs Liveness probes.",
              ar: "تحسين طبقات Docker متعددة المراحل غير الجذرية، والخوادم الثابتة (Cattle not Pets)، وتهجير القواعد دون توقف Expand-Contract، واستراتيجيات Blue-Green وCanary ومسارات الجاهزية."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Build lean secure containers (multi-stage, non-root, copy deps before app files, Immutable Servers).", "Execute Expand-Contract DB renames, Blue-Green/Canary rollouts, Feature Flags, and safe Readiness probes."],
              ar: ["بناء حاويات صغيرة آمنة (متعددة المراحل، مستخدم غير جذري، ترتيب نسخ الحزم قبل الكود) مع مبدأ الخادم الثابت.", "تطبيق تهجير Expand-Contract دون إسقاط v1، والتفريق بين Blue-Green و Canary و Liveness مقابل Readiness."]
            },
            sections: [
              {
                id: "sec-se-deploy-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Docker Best Practices, Expand-Contract DB & Zero-Downtime Rollouts", ar: "تأمين الحاويات، تهجير القواعد الآمن، والنشر التدريجي دون توقف" },
                content: {
                  en: "- **Clean Dockerfiles**: Copy `package*.json` / `.csproj` and install dependencies *BEFORE* `COPY . .` (so source edits reuse cached dependency layers!); strip heavy compilers using **Multi-stage builds**; execute as **non-root** user; treat pods as **Immutable Servers ('Cattle not Pets')** - never SSH-patch live boxes!\n- **Expand-Contract Database Renames** (`full_name -> display_name`): Renaming directly crashes running v1 nodes! Instead: (1) *Expand*: add `display_name`, dual-write & backfill -> (2) *Switch*: ship v2 reading `display_name` -> (3) *Contract*: drop `full_name` safely later!\n- **Rollout Patterns**:\n  - **Blue-Green**: Two identical full environments; instant atomic LB cutover (and sub-second switchback) - costs double infra temporarily.\n  - **Canary**: Shift `1% -> 5% -> 25% -> 100%` watching live error telemetry before exposing everyone!\n  - **Feature Flags**: Ship dark code behind config switches for progressive rollout or instant Kill-Switch rollback without rebuilding!\n- **K8s Probe Rule**: Never put external Postgres health checks inside **Liveness** probes (one brief DB hiccup causes Kubernetes to crash-loop restart ALL healthy API pods simultaneously!). Put external dependency readiness checks strictly in **Readiness** so traffic pauses gracefully!",
                  ar: "- **قواعد الحاويات المحترفة**: انسخ ملفات الحزم وثبّتها قبل نسخ الكود للاستفادة من الكاش؛ واستعمل **البناء متعدد المراحل** لإزالة المترجمات؛ وشغّل بمستخدم **غير جذري**؛ وعامل الخوادم ككائنات ثابتة لا تُعدَّل يدويا عبر SSH.\n- **تهجير Expand-Contract للقاعدة**: تغيير اسم عمود فجأة يُسقط خوادم v1 العاملة! الخطوات الآمنة: أضف العمود الجديد وانسخ واكتب في الاثنين (Expand)، ثم انشر v2 ليقرأ من الجديد، وأخيرا احذف القديم.\n- **استراتيجيات الإطلاق**: **Blue-Green** تهيئ بيئتين متطابقتين لتبديل فوري آمن مع رجعة لحظية؛ أما **Canary** فتُطلق لـ 1% ثم 5% ثم 25% مع مراقبة الأخطاء؛ و**أعلام الميزات Feature Flags** تتيح الإيقاف الفوري كـ Kill Switch.\n- **فخ مسابير Kubernetes**: فحص قاعدة البيانات داخل مسبار الحياة **Liveness** يجعل الكلاستر يعيد تشغيل كل حاويات التطبيق السليمة في حلقة أعطال عند تباطؤ القاعدة؛ الصواب وضعه في مسبار الجاهزية **Readiness** لإيقاف التوجيه مؤقتا بأمان!"
                }
              },
              {
                id: "sec-se-deploy-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Deployment Excellence Summary", ar: "خلاصة النشر الموثوق دون توقف" },
                content: {
                  en: "Fast Fail-Fast CI, signed single-build containers, backward-compatible Expand-Contract migrations, Canary/Feature-Flag rollouts, and well-tuned Readiness probes turn Friday deploys from panic into boring routine.",
                  ar: "بفضل سرعة CI والحاويات الموقعة وهجرات Expand-Contract وCanary وأعلام الميزات وفصل Readiness عن Liveness، يصبح النشر عملية روتينية آمنة في أي وقت."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-se-maintenance": defineConcept({
    id: "concept-se-maintenance",
    title: { en: "Software Maintenance, Refactoring & Observability", ar: "صيانة البرمجيات وإعادة الهيكلة والمراقبة" },
    description: {
      en: "4 Maintenance types, Lehman's Laws of Evolution, safe Refactoring behind Characterization Tests & Strangler Fig migrations, 3 Observability pillars (Metrics/Logs/Traces), Four Golden Signals & Blameless Postmortems.",
      ar: "أنواع الصيانة الأربعة وقوانين ليمان، وإعادة الهيكلة الآمنة باختبارات السلوك ونمط Strangler Fig، وأعمدة المراقبة الثلاثة والإشارات الذهبية ومراجعة الحوادث بلا لوم."
    },
    units: [
      defineUnit({
        id: "unit-se-maintenance-evolution",
        version: 1,
        isFreeTier: false,
        title: { en: "Software Maintenance, Refactoring & Observability", ar: "صيانة البرمجيات وإعادة الهيكلة والمراقبة" },
        description: {
          en: "Manage long-lived systems using Lehman's laws, corrective/adaptive/perfective/preventive maintenance, safe refactoring with characterization tests, and telemetry.",
          ar: "أدِر الأنظمة طويلة الأمد وفق قوانين ليمان، ونفذ إعادة الهيكلة الآمنة وبنِ المراقبة عبر السجلات والمقاييس وتقارير الحوادث."
        },
        difficulty: "intermediate",
        estimatedMinutes: 65,
        tags: ["maintenance", "refactoring", "observability", "postmortem"],
        prerequisites: [requireUnit("unit-se-cicd-deployment")],
        objectives: {
          en: [
            "Classify corrective, adaptive, perfective, and preventive software maintenance.",
            "Refactor legacy modules safely behind characterization tests and strangler-fig boundaries.",
            "Diagnose production failures via logs/metrics/traces and run blameless postmortems."
          ],
          ar: [
            "تصنيف الصيانة التصحيحية والتكيفية والتحسينية والوقائية للبرمجيات.",
            "إعادة هيكلة الكود الموروث بأمان عبر الاختبارات السلوكية ونمط Strangler Fig.",
            "استثمار السجلات والمقاييس والتتبع في مراقبة الإنتاج وكتابة تقارير الحوادث."
          ]
        },
        interactiveModuleIds: [],
        externalReferences: [
          { title: "GeeksforGeeks: Software Maintenance Types", url: "https://www.geeksforgeeks.org/software-engineering-software-maintenance/", type: "article", source: "GeeksforGeeks" },
          { title: "Martin Fowler: Refactoring & Legacy Evolution", url: "https://martinfowler.com/architecture/", type: "article", source: "Martin Fowler" },
          { title: "12Factor App: Logs & Admin Processes", url: "https://12factor.net/", type: "documentation", source: "12Factor" }
        ],
        sessions: [
          {
            id: "sess-se-maint-lehman-refactor",
            title: { en: "Maintenance Categories, Lehman's Laws & Legacy Refactoring", ar: "أنواع الصيانة وقوانين ليمان وإعادة هيكلة الشيفرة الموروثة" },
            description: {
              en: "Classify the 4 maintenance modes, internalize Lehman's Continuing Change + Increasing Complexity laws, tame monoliths via Strangler Fig & Characterization Tests, and practice Boy Scout cleanup cleanly.",
              ar: "صنّف أنواع الصيانة الأربعة، وافهم قوانين ليمان لتزايد التعقيد، وطوّق الأنظمة القديمة بـ Strangler Fig والاختبارات التوصيفية وإعادة الهيكلة المنضبطة."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Distinguish Corrective, Adaptive, Perfective, and Preventive maintenance cleanly.", "Refactor safely using Characterization Tests, Strangler Fig routing, and clean Boy-Scout scope."],
              ar: ["التمييز الدقيق بين الصيانة التصحيحية والتكيفية والتحسينية والوقائية.", "حماية إعادة الهيكلة بالاختبارات التوصيفية ونمط Strangler Fig وقاعدة الكشافة."]
            },
            sections: [
              {
                id: "sec-se-maint-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The 4 Maintenance Pillars, Lehman's Laws & Zero-Fear Legacy Change", ar: "الصيانة الأربعة، قوانين ليمان، وتطوير الشيفرة الموروثة دون خوف" },
                content: {
                  en: "Real software evolves constantly after launch! Know the **4 Maintenance Categories**:\n1. **Corrective**: Fixing bugs & outages.\n2. **Adaptive**: Adapting to OS upgrades, VAT tax changes, TLS/API deprecations.\n3. **Perfective**: Adding new user features, faster UX, optimization.\n4. **Preventive**: Refactoring coupling & adding regression tests to shrink future failure risk.\n\n**Lehman's Laws**: Real-world software MUST evolve continuously or grow useless - and evolution *inexorably raises structural complexity* unless teams intentionally invest in refactoring! To migrate a messy 10-year legacy billing monster safely:\n- Never freeze features for a risky 2-year 'Big Bang Rewrite'! Use **Strangler Fig**: place an edge proxy routing one clean slice at a time into the new service alongside running legacy!\n- Wrap untested code with **Characterization Tests** locking down what it *actually outputs today* BEFORE refactoring internal steps (**Refactoring preserves external observable behavior identically while improving design**!).\n- **API Sunset Etiquette**: Ship `/v2/`, return `Deprecation`/`Sunset` headers on `/v1/`, watch traffic drop near zero, then retire `/v1/`.",
                  ar: "عمل البرمجيات الحقيقي يبدأ بعد الإطلاق! وتنقسم **الصيانة إلى 4 أنواع**:\n1. **التصحيحية**: إصلاح الأخطاء والأعطال.\n2. **التكيفية**: مواكبة تغير البيئة والقوانين والأنظمة وواجهات API.\n3. **التحسينية**: رفع السرعة وتطوير الميزات وتجربة المستخدم.\n4. **الوقائية**: إعادة الهيكلة وإضافة اختبارات حماية لتقليل مخاطر المستقبل.\n\n**قوانين ليمان**: النظام الواقعي يضمحل إن توقف عن التطور، وتطوره المتواصل يزيد تعقيده حتميا ما لم تبذل الفرق جهدا منظما لإعادة الهيكلة! ولتحديث نظام موروث ضخم دون مغامرة توقف عامين:\n- طبّق **نمط Strangler Fig**: وكيل توجيه يرحّل مسارا تلو الآخر للنظام الجديد بالتوازي مع القديم حتى يموت القديم بهدوء.\n- ثبّت السلوك الفعلي الحالي عبر **اختبار توصيفي (Characterization Test)** قبل لمس البنية الداخلية (**فإعادة الهيكلة Refactoring تحسن التصميم دون تبديل السلوك الخارجي أبدا**!).\n- مع تطبيق **قاعدة الكشافة**: نظف ما تلمسه وتختبره في نطاق مهمتك دون إفساد مئات الملفات غير ذات الصلة."
                }
              },
              {
                id: "sec-se-maint-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Mixing Refactoring With Feature Behavior Edits", ar: "خطأ خلط إعادة الهيكلة بتغيير القواعد أو التصميم العام" },
                pitfalls: [
                  { en: "Never mix deep architectural refactoring and business pricing behavior edits inside one single huge commit! If tests fail, you won't know which change caused it.", ar: "لا تخلط إعادة الهيكلة العميقة مع تعديل منطق الأعمال في التزام واحد! افصل إعادة الهيكلة الحافظة للسلوك ثم نفذ الميزة الجديدة بأمان." }
                ]
              }
            ]
          },
          {
            id: "sess-se-maint-observability-postmortem",
            title: { en: "Telemetry (Logs/Metrics/Traces) & Blameless Postmortems", ar: "المراقبة الإنتاجية السجلات/المقاييس ومراجعة الحوادث" },
            description: {
              en: "Unite Metrics, Structured Logs, and Distributed `traceparent` Traces, watch tail p99 + Four Golden Signals cleanly, fight Alert Fatigue, and run Blameless Postmortems (5 Whys).",
              ar: "ادمج أعمدة المراقبة الثلاثة، وراقب ذيل الأداء p99 والإشارات الذهبية الأربعة، وكافح إرهاق التنبيهات، وأدِر مراجعات الحوادث بلا لوم مع الـ 5 Whys."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Combine Metrics (when/how much), Logs (what happened + scrubbed), Traces (where across hops) + Four Golden Signals.", "Fight Alert Fatigue via symptom-based paging and conduct Blameless Postmortems drilling root systemic guards."],
              ar: ["الجمع بين المقاييس والسجلات المهيكلة والتتبع الموزع مع الإشارات الذهبية الأربعة.", "علاج إرهاق الإنذارات وكتابة تقارير الحوادث بلا لوم مع أسلوب لماذا الخمس 5 Whys."]
            },
            sections: [
              {
                id: "sec-se-obs-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The 3 Observability Pillars, Tail p99, Four Golden Signals & Blameless Culture", ar: "أعمدة المراقبة، خدعة المتوسط vs p99، الإشارات الذهبية، ومراجعة بلا لوم" },
                content: {
                  en: "**Three Pillars**:\n1. **Metrics** (*When & How Much*): lightweight numeric series/counters.\n2. **Structured Logs** (*What Happened*): JSON fields (`service:pay status:500`) tagged by `correlationId` with **sensitive tokens/passwords scrubbed**!\n3. **Distributed Traces** (*Where time went*): propagates `traceparent` (`trace_id` + `parent_span_id`) headers across HTTP & queues stitching spans!\n\nWatch **Google SRE's Four Golden Signals**: **Latency** (track **p95 / p99 tails** - means hide 1 horrific 3.5s stall behind 99 fast 10ms cache hits!), **Traffic** (RPS), **Errors** (5xx + silent wrong output), and **Saturation** (CPU/RAM/DB-pool queue limits!). Combat **Alert Fatigue** by waking on-call humans strictly on actionable user-impacting *symptoms* backed by tested **Runbooks**.\n\nAfter an outage, run a **Blameless Postmortem** asking **5 Whys**: never punish the engineer who hit a typo (`punishment causes silence & cover-ups!`); ask *why the system lacked Staging safeguards, RBAC protection, or automated PR checks* and fix the system permanently!",
                  ar: "**أعمدة المراقبة الثلاثة**: **المقاييس Metrics** (كم ومتى) + **السجلات المهيكلة Logs** (ماذا حدث مع ربط `correlationId` وحجب الأسرار!) + **التتبع الموزع Traces** (عبر تمرير ترويسة `traceparent` لكشف أين ضاع الزمن بين الخدمات).\n\n**الإشارات الذهبية الأربعة**: **الكمون** (راقب **`p95/p99`** دائما لأن المتوسط يخفي 1% من المعاناة الكارثية!)، **حجم الحركة**، **الأخطاء**، و**تشبع الموارد**.\nولا ترهق المناوبين بإنذارات عشوائية (**Alert Fatigue**)؛ بل أيقظهم فقط على الأعراض الحقيقية الماسة بالعملاء مع كتيب إجراء Runbook جاهز.\n\nبعد أي حادث، أجرِ **مراجعة بلا لوم (Blameless Postmortem)** بسؤال **لماذا 5 مرات**: لأن معاقبة الموظف تدفع للتكتم؛ أما التركيز الهندسي فيكشف *لماذا سمح النظام بخطأ فردي أن يسقط الإنتاج؟* ليُغلق الثقب بضابط وقائي آلي للجميع للأبد!"
                }
              },
              {
                id: "sec-se-maint-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Sustainable Production Systems Recap", ar: "خلاصة استدامة البرمجيات والإنتاج" },
                content: {
                  en: "Sustainable engineering balances continuous maintenance against entropy via Characterization Tests, Strangler Fig boundaries, full-stack OpenTelemetry signals, symptom-focused paging, and blameless root-cause improvements.",
                  ar: "الهندسة المستدامة تقاوم تآكل التعقيد باختبارات السلوك التوصيفية وStrangler Fig وأعمدة المراقبة المترابطة والتنبيه الذكي وثقافة التعلم بلا لوم."
                }
              }
            ]
          }
        ]
      })
    ]
  })
};
