import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 74. sess-sa-requirements-elicitation (need 3)
  {
    id: "V2-DT4-001",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Elicitation",
    subtopic: "PIECES Diagnostic Framework",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Warehouse clerks report identical order SKU numbers showing 15 units in Shipping yet 9 units in Billing due to manual CSV uploads. Which PIECES category flags this primarily?",
      ar: "يشكو موظفو المستودع من ظهور رصيد الصنف 15 وحدة في الشحن و9 في الفوترة بسبب رفع CSV يدويا. أي تصنيف في PIECES يصف الخلل؟"
    },
    correct: {
      en: "Information (contradictory stale duplicated records across systems)",
      ar: "المعلومات (Information: تضارب وتكرار وتقادم البيانات بين الأنظمة)"
    },
    distractors: [
      {
        en: "Efficiency strictly measuring cloud infrastructure CPU energy utilization percentages",
        ar: "الكفاءة المرتبطة حصرا باستهلاك طاقة المعالجات في الخوادم السحابية"
      },
      {
        en: "Security Control measuring encrypted HTTPS handshake cipher key lengths",
        ar: "الأمان والتحكم بقياس أطوال مفاتيح التشفير في بروتوكول HTTPS"
      },
      {
        en: "Throughput throughput measuring peak packet bandwidth per network switch port",
        ar: "الأداء بقياس أقصى سعة حزم شبكية لكل منفذ في المبدل"
      }
    ],
    explanation: {
      en: "In PIECES, inaccurate, stale, duplicated, or contradicting operational data falls cleanly under Information defects (triggering Control/Economy symptoms next).",
      ar: "تضارب الأرقام وتكرارها وعدم تزامنها هو عيب جوهري في ركيزة المعلومات قبل أثره الاقتصادي."
    }
  },
  {
    id: "V2-DT4-002",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Elicitation",
    subtopic: "Observation vs Interviews",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why should a Systems Analyst pair stakeholder Interviews with direct Shadowing / On-Site Observation?",
      ar: "لماذا يجمع محلل النظم بين المقابلات الشخصية والملاحظة الميدانية المباشرة أثناء العمل؟"
    },
    correct: {
      en: "Uncovers unspoken sticky-note workarounds people omit or rationalize in interviews",
      ar: "تكشف الحيل الورقية والخطوات الضمنية التي ينساها الموظفون في المقابلات"
    },
    distractors: [
      {
        en: "Replaces formal SRS specifications completely eliminating written test sign-offs",
        ar: "تستغني كليا عن كتابة وثيقة المواصفات SRS واعتماد معايير القبول"
      },
      {
        en: "Forces staff to rewrite SQL database triggers personally ahead of prototyping",
        ar: "تجبر الموظفين على كتابة استعلامات SQL بأنفسهم قبل النمذجة"
      },
      {
        en: "Ensures executives never adjust business priorities throughout software delivery",
        ar: "تضمن عدم تغيير أولويات العمل لدى الإدارة طوال مدة التطوير"
      }
    ],
    explanation: {
      en: "Users describe idealized workflows in conference rooms yet rely on hidden Excel calculators and double-entry checks in practice; observation reveals reality.",
      ar: "الناس يصفون المسار النظري في المقابلات ويغفلون خطوات استثنائية يفعلونها يوميا بالعادة."
    }
  },
  {
    id: "V2-DT4-003",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Quality",
    subtopic: "Testable SMART NFRs",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Which Non-Functional Requirement rewrite fixes vague wording like 'Search must be fast and reliable' cleanly?",
      ar: "أي صياغة لمتطلب غير وظيفي تعالج العبارة الغامضة 'يجب أن يكون البحث سريعا وموثوقا'؟"
    },
    correct: {
      en: "Search p95 latency <= 250ms at 500 RPS with 99.95% monthly uptime",
      ar: "زمن استجابة p95 للبحث <= 250ms عند 500 طلب/ث بتوافر 99.95% شهريا"
    },
    distractors: [
      {
        en: "Search utilizes optimal modern cloud caches for an exceptionally responsive user feel",
        ar: "يستخدم البحث أفضل تقنيات التخزين المؤقت السحابية لتجربة فائقة السلاسة"
      },
      {
        en: "Users perceive search responses noticeably quicker than previous desktop spreadsheets",
        ar: "يشعر المستخدمون بأن نتائج البحث أسرع بوضوح من جداول البيانات القديمة"
      },
      {
        en: "Backend queries execute cleanly using asynchronous TypeScript services on load balancers",
        ar: "تعمل استعلامات الخادم الخلفي عبر خدمات غير متزامنة خلف موزعات حمل"
      }
    ],
    explanation: {
      en: "Quality requirements must carry measurable thresholds, percentiles (`p95`), and traffic conditions so QA can verify pass/fail objectively.",
      ar: "المتطلب القابل للاختبار يشترط أرقاما وحدود قياس (المئين 95 والضغط) لا نعوتا إنشائية."
    }
  },

  // 75. sess-sa-srs-feasibility (need 3)
  {
    id: "V2-DT4-004",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Feasibility Study",
    subtopic: "TCO vs Initial Build Cost",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "An automation proposal costs `$40,000` to build, plus `$1,000/month` in cloud/support ops, while saving `$3,000/month` in manual labor. What is the real Net Monthly Benefit and Payback Period?",
      ar: "مشروع أتمتة يكلف `40,000$` للبناء و`1,000$/شهر` للتشغيل بينما يوفر `3,000$/شهر` عمالة يدوية. ما صافي الوفر الشهري وفترة الاسترداد؟"
    },
    correct: {
      en: "$2,000/mo net benefit paying back in 20 months",
      ar: "وفر صافي 2,000$/شهر وفترة استرداد 20 شهرا"
    },
    distractors: [
      {
        en: "$3,000/mo net benefit paying back completely in just 13.3 months",
        ar: "وفر صافي 3,000$/شهر واسترداد كامل في 13.3 شهرا فقط"
      },
      {
        en: "$4,000/mo combined operating budget failing to break even within five years",
        ar: "ميزانية تشغيل 4,000$/شهر تعجز عن التعادل خلال خمس سنوات"
      },
      {
        en: "$1,000/mo operational gain paying back the build outlay in 40 months",
        ar: "ربح تشغيلي 1,000$/شهر يسترد كلفة البناء خلال 40 شهرا"
      }
    ],
    explanation: {
      en: "Always subtract ongoing TCO (ops/licensing/support) from gross savings: `3000 - 1000 = $2,000/mo`, then `40,000 / 2,000 = 20 months`.",
      ar: "تُحسب فترة الاسترداد على صافي الوفر (العائد الإجمالي مطروحا منه كلفة التشغيل الدورية)."
    }
  },
  {
    id: "V2-DT4-005",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "SRS Document",
    subtopic: "Implementation-Free Spec",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why should a Software Requirements Specification (`SRS`) avoid dictating specific table column names or JS npm package names unless mandated externally?",
      ar: "لماذا ينبغي لوثيقة SRS تجنب فرض أسماء أعمدة جداول محددة أو مكتبات برمجية معينة ما لم تكن مفروضة خارجيا؟"
    },
    correct: {
      en: "SRS captures WHAT system behavior must satisfy leaving HOW to Design",
      ar: "تركز SRS على ما يجب تحقيقه سلوكيا وتترك كيفية البناء لمرحلة التصميم"
    },
    distractors: [
      {
        en: "SQL schemas cannot be validated inside databases unless documentation hides schemas",
        ar: "تعجز قواعد SQL عن التحقق من الجداول إذا وردت أسماؤها بالوثائق"
      },
      {
        en: "Package managers break automated CI deployments when npm dependencies change names",
        ar: "تتعطل أنظمة النشر المستمر إذا تغيرت أسماء الحزم المذكورة في المواصفات"
      },
      {
        en: "Stakeholders review code syntax line-by-line strictly inside SRS documents",
        ar: "يراجع أصحاب المصلحة شيفرة البرمجة سطرا بسطر داخل وثيقة المتطلبات"
      }
    ],
    explanation: {
      en: "Premature design lock-in restricts architects from picking superior storage/algorithms later; SRS defines testable behaviors, constraints, and SLAs.",
      ar: "الالتزام المبكر بتفاصيل التنفيذ يقيد المصمم دون داعٍ؛ المتطلب يصف السلوك والقيود."
    }
  },
  {
    id: "V2-DT4-006",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Feasibility Study",
    subtopic: "Schedule Feasibility Cuts",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Mandatory tax e-invoicing law takes effect in 10 weeks (`Schedule Constraint`), while full wish-list scope estimates at 24 weeks. What sound Schedule Feasibility response applies?",
      ar: "يدخل قانون الفاتورة الإلكترونية حيز التنفيذ بعد 10 أسابيع، بينما يقدر النطاق الكامل بـ 24 أسبوعا. ما القرار الهندسي السليم؟"
    },
    correct: {
      en: "Descope to legal MVP compliance features for Week 10 and defer extras",
      ar: "تقليص المرحلة الأولى للحد الأدنى القانوني القابل للإطلاق وترحيل الكماليات"
    },
    distractors: [
      {
        en: "Double developer overtime across all 24-week modules demanding instant magic delivery",
        ar: "مضاعفة ساعات العمل الإضافي لكل الوحدات على أمل إنهاء 24 أسبوعا بعشرة"
      },
      {
        en: "Skip automated integration QA checks entirely to deploy unfinished billing schemas",
        ar: "إلغاء اختبارات التكامل والجودة تماما لشحن نظام فواتير غير مكتمل"
      },
      {
        en: "Submit unverified initial cost guesses as legally binding delivery dates forever",
        ar: "اعتماد التقديرات الأولية غير المؤكدة كتواريخ ملزمة دون تعديل النطاق"
      }
    ],
    explanation: {
      en: "When deadline is fixed and non-negotiable (legal compliance), adjusting Scope into MVP Phase 1 + Phase 2 preserves quality under Brooks's Law limits.",
      ar: "عند ثبات الموعد القانوني، حماية الجودة تعني ضبط النطاق عبر تسليم مرحلي منضبط."
    }
  },

  // 76. sess-sa-dfd-process-modeling (need 3)
  {
    id: "V2-DT4-007",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Data Flow Diagrams",
    subtopic: "Miracle Process Defect",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In Data Flow Diagram (`DFD`) rules, what flaw is called a 'Miracle Process'?",
      ar: "في قواعد مخططات تدفق البيانات (`DFD`)، ما الخلل المسمى 'العملية المعجزة' (Miracle Process)؟"
    },
    correct: {
      en: "A process emitting output flows despite having zero incoming data inputs",
      ar: "عملية تُخرج تدفقات بيانات دون أن يدخلها أي مدخل أو مصدر بيانات"
    },
    distractors: [
      {
        en: "An automatic cron job reading an external API and writing rows into logs",
        ar: "مهمة مجدولة تقرأ من واجهة خارجية وتكتب صفوفا في السجلات"
      },
      {
        en: "A balanced child Level-1 diagram expanding parent context arrows cleanly",
        ar: "مخطط فرعي من المستوى الأول يوازن أسهم السياق الأب بدقة"
      },
      {
        en: "Two processes communicating indirectly by sharing a persistent SQL data store",
        ar: "عمليتان تتواصلان عبر القراءة والكتابة في مخزن بيانات مشترك"
      }
    ],
    explanation: {
      en: "Outputs cannot appear out of thin air without input data flows (Miracle); conversely inputs with zero outputs make a Black Hole.",
      ar: "لا توجد بيانات تُنتج من العدم؛ كل عملية يجب أن تملك مدخلا ومخرجا منطقيا."
    }
  },
  {
    id: "V2-DT4-008",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Data Flow Diagrams",
    subtopic: "Decision Table Completeness",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "You build a Decision Table for shipping discounts with 3 binary conditions (`IsVIP: Y/N`, `OrderOver100: Y/N`, `Express: Y/N`). How many distinct rule combinations must exist before consolidation (`2^n`)?",
      ar: "تبني جدول قرارات لشحن الطلبات مع 3 شروط ثنائية (`IsVIP`, `Over100`, `Express`). كم تركيبة مستقلة تتواجد نظريا قبل الاختصار (`2^n`)؟"
    },
    correct: {
      en: "8 combinations (2^3), catching missing policy combinations cleanly",
      ar: "8 تركيبات (2^3) لضمان عدم سقوط أي حالة دون قاعدة"
    },
    distractors: [
      {
        en: "6 combinations adding three condition branches times two boolean columns",
        ar: "6 تركيبات بجمع ثلاثة شروط ضرب عمودين منطقيين فقط"
      },
      {
        en: "3 combinations mapping one linear output per standalone independent condition",
        ar: "3 تركيبات بتخصيص نتيجة خطية واحدة لكل شرط منفرد"
      },
      {
        en: "9 combinations matching three-by-three matrix cross intersections everywhere",
        ar: "9 تركيبات تطابق تقاطعات مصفوفة ثلاثة في ثلاثة بالكامل"
      }
    ],
    explanation: {
      en: "A complete decision table starts with `2^k` columns for k binary inputs (checking whether each rule maps to actions, then merging `Don't Care (-)` rows safely).",
      ar: "الاكتمال الحسابي يعني تغطية `2^k` حالة لثلاثة شروط (8 حالات) قبل دمج غير المؤثرة."
    }
  },
  {
    id: "V2-DT4-009",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Process & Data Rules",
    subtopic: "Context Diagram Boundaries",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Should a DFD Context Diagram (Level 0) display internal SQL Data Stores (`D1 Users DB`) or external Entities interacting with the system?",
      ar: "هل يُظهر مخطط السياق (Context Diagram Level 0) مخازن البيانات الداخلية أم الكيانات الخارجية المتفاعلة مع النظام فقط؟"
    },
    correct: {
      en: "Only External Entities and a single Process 0 bubble, omitting internal DB stores",
      ar: "الكيانات الخارجية وفقاعة عملية واحدة (النظام 0) دون كشف المخازن الداخلية"
    },
    distractors: [
      {
        en: "Every normalized B+Tree table schema plus internal class method lifelines",
        ar: "جميع جداول قاعدة البيانات المفهرسة مع مخطط تسلسل الفئات الداخلي"
      },
      {
        en: "Direct communication arrows connecting External Entities bypassing the system completely",
        ar: "أسهم اتصال مباشرة بين الكيانات الخارجية متجاوزة النظام تماما"
      },
      {
        en: "Loop flowcharts detailing `if/else` programming control branch order step-by-step",
        ar: "مخططات تدفق برمجية تشرح تسلسل الشروط والحلقات خطوة بخطوة"
      }
    ],
    explanation: {
      en: "Level 0 treats the entire software system as one black-box Process `0`, exposing strictly external boundary inputs and outputs (`Level 1` opens internal stores).",
      ar: "مخطط السياق يرسم حدود النظام الخارجي ككتلة واحدة؛ المخازن وتفاصيل العمليات تبدأ في المستوى الأول."
    }
  },

  // 77. sess-se-uml-class-component (need 3)
  {
    id: "V2-DT4-010",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Dependency vs Association Arrow",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a UML Class Diagram, when should you draw a Dashed Open Arrow (`Dependency: A - - -> B`) rather than a Solid Association line (`A ---> B`)?",
      ar: "في مخطط الفئات UML، متى ترسم سهما متقطعا (`Dependency: A - - -> B`) بدل الخط المتصل (`Association: A ---> B`)؟"
    },
    correct: {
      en: "When A temporarily uses B in a parameter/local variable without storing a field",
      ar: "عندما تستخدم A الفئة B مؤقتا في معامل دالة أو متغير محلي دون تخزينها كحقل"
    },
    distractors: [
      {
        en: "When class A inherits parent properties and overrides virtual methods from B",
        ar: "عندما ترث الفئة A خصائص الأب وتعيد تعريف الدوال الافتراضية من B"
      },
      {
        en: "When A owns B exclusively in Composition so destroying A destroys B",
        ar: "عندما تمتلك A الفئة B ملكية تامة بحيث يفنى B بفناء A"
      },
      {
        en: "When class A holds a permanent list collection field referencing multiple B instances",
        ar: "عندما تحتفظ الفئة A بقائمة حقول دائمة تشير إلى عدة كائنات B"
      }
    ],
    explanation: {
      en: "Solid lines represent structural field relationships (`has-a` attributes); dashed Dependency shows transient usage (accepting a `Logger` arg or factory return).",
      ar: "الخط المتصل للسمات الدائمة، والمتقطع لعلاقة اعتماد عابرة أو مؤقتة داخل الدوال."
    }
  },
  {
    id: "V2-DT4-011",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Multiplicity Interpretation",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "An association links `Customer (1)` -------- `(0..*) Order`. What does that UML multiplicity dictate cleanly?",
      ar: "علاقة تربط `Customer (1)` -------- `(0..*) Order`. ماذا يعني هذا التعدد في UML؟"
    },
    correct: {
      en: "Each Order belongs to 1 Customer; a Customer has 0 or more Orders",
      ar: "كل طلب يخص عميلا واحدا بالضبط، والعميل قد يملك صفرا أو أكثر من الطلبات"
    },
    distractors: [
      {
        en: "Every Customer must place at least one order before account row insertion succeeds",
        ar: "يجب على كل عميل إنشاء طلب واحد على الأقل قبل حفظ حسابه"
      },
      {
        en: "A single Order can split evenly across multiple distinct shared customer owners",
        ar: "يمكن أن ينتمي الطلب الواحد إلى عدة عملاء مشتركين في آن معا"
      },
      {
        en: "Deleting any historical Order row immediately cascades deleting its Customer account",
        ar: "حذف أي طلب تاريخي يطلق تلقائيا حذف حساب العميل بأكمله"
      }
    ],
    explanation: {
      en: "Read multiplicity on the far end of the link: from Customer look toward Order (`0..*` orders); from Order look toward Customer (`1` exact customer).",
      ar: "يُقرأ التعدد عند الطرف المقابل لكل كائن في المخطط."
    }
  },
  {
    id: "V2-DT4-012",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Composition Cascade Lifecycle",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why should `Invoice` -> `InvoiceLineItem` use UML Composition (Filled Diamond) while `Course` -> `Student` uses simple Association / Aggregation?",
      ar: "لماذا تُرسم `Invoice` -> `InvoiceLineItem` بعلاقة Composition (معين مصمت) بينما `Course` -> `Student` ارتباط بسيط أو Aggregation؟"
    },
    correct: {
      en: "Line items have zero independent life outside their Invoice; Students outlive Courses",
      ar: "بنود الفاتورة تفقد معناها ووجودها بحذف الفاتورة، أما الطالب فيستمر مستقلا عن المقرر"
    },
    distractors: [
      {
        en: "Aggregation executes automatic SQL CASCADE deletes across database foreign keys",
        ar: "علاقة Aggregation تفرض حذف SQL متسلسلا عبر المفاتيح الأجنبية"
      },
      {
        en: "Composition prohibits storing numeric quantities or price fields inside child objects",
        ar: "تمنع علاقة Composition حفظ الأرقام أو الأسعار داخل الفئات الفرعية"
      },
      {
        en: "Course modules cannot inherit interface signatures when linked via hollow diamonds",
        ar: "تعجز وحدات المقرر عن وراثة الواجهات عند ربطها بمعين مفرغ"
      }
    ],
    explanation: {
      en: "Composition signals whole-owned lifetime (`one invoice owns these exact line items`); deleting a semester course should never delete Student entities!",
      ar: "التكوين المصمت يعكس التبعية الكاملة في دورة الحياة والملكية الحصرية."
    }
  },

  // 78. sess-se-uml-usecase-activity (need 3)
  {
    id: "V2-DT4-013",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Arrow Direction on Extend vs Include",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "In a UML Use Case Diagram, students frequently draw `PlaceOrder` - -<<extend>>- -> `ApplyCoupon` pointing OUTWARD. Why is that arrow direction wrong?",
      ar: "في مخطط حالات الاستخدام، يخطئ كثيرون برسم السهم من `PlaceOrder` نحو `ApplyCoupon` بوسم `<<extend>>`. ما الخطأ هنا؟"
    },
    correct: {
      en: "<<extend>> must point FROM optional ApplyCoupon BACKWARD into base PlaceOrder",
      ar: "سهم <<extend>> يجب أن يشير من الإضافة الاختيارية عائدا نحو الحالة الأساسية PlaceOrder"
    },
    distractors: [
      {
        en: "Optional features must use solid generalization arrows rather than dashed stereotypes",
        ar: "المزايا الاختيارية تستخدم أسهم وراثة متصلة لا أسهما متقطعة"
      },
      {
        en: "ApplyCoupon represents an external database Actor sitting outside boundary lines",
        ar: "ApplyCoupon تمثل فاعلا خارجيا يجب رسمه خارج حدود النظام"
      },
      {
        en: "<<include>> arrows always point from shared sub-steps backwards into caller goals",
        ar: "أسهم <<include>> تشير دوما من الخطوة الفرعية المشتركة عائدة للحالة الأب"
      }
    ],
    explanation: {
      en: "`Base --<<include>>--> MandatorySub` (`PlaceOrder` actively depends on `Pay`), whereas `OptionalExtension --<<extend>>--> Base` (`ApplyCoupon` hooks onto `PlaceOrder` so `PlaceOrder` stays oblivious/decoupled).",
      ar: "الحالة الأساسية تعرف ما تشمله (`include`) لكنها تجهل ما يمتد إليها اختياريا؛ لذا يشير سهم التمديد للداخل."
    }
  },
  {
    id: "V2-DT4-014",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Join Synchronization Bar",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In a UML Activity Diagram after a Fork Bar splits into parallel flows (`Charge Card` + `Reserve Inventory`), how does the Join Bar behave before `Send Confirmation`?",
      ar: "في مخطط الأنشطة بعد انشطار التنفيذ بالتوازي عند شريط Fork (`خصم البطاقة` و`حجز المخزون`)، كيف يتصرف شريط التجميع Join قبل `إرسال التأكيد`؟"
    },
    correct: {
      en: "Blocks synchronization until ALL incoming parallel branches complete",
      ar: "ينتظر المزامنة حتى تكتمل كافة المسارات المتوازية الداخلة معا"
    },
    distractors: [
      {
        en: "Proceeds immediately as soon as whichever parallel flow arrives first passes",
        ar: "يواصل التقدم فورا بمجرد وصول أسرع مسار متوازٍ دون انتظار البقية"
      },
      {
        en: "Acts identically to an XOR Diamond skipping one branch entirely based on condition",
        ar: "يعمل تماما كمعين القرار متجاهلا أحد المسارين حسب الشرط"
      },
      {
        en: "Terminates the diagram immediately if swimlanes cross departmental boundaries",
        ar: "ينهي المخطط فورا إذا عبر التدفق حدود مسارات الأقسام Swimlanes"
      }
    ],
    explanation: {
      en: "Unlike a Merge Diamond (which passes ANY incoming XOR branch without waiting), a Join Bar synchronizes concurrent threads so BOTH must finish.",
      ar: "شريط Join للالتقاء المتزامن الإلزامي لكل الفروع، بخلاف معين الدمج الذي يمرر فرعا واحدا."
    }
  },
  {
    id: "V2-DT4-015",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "System Boundary Actors",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Inside an e-learning Use Case Diagram (`LearnCS`), which candidate is an INVALID Actor that actually belongs INSIDE the system box?",
      ar: "في مخطط حالات الاستخدام لمنصة `LearnCS`، أي عنصر من التالي غير صالح كفاعل خارجي ويجب أن يكون داخل النظام؟"
    },
    correct: {
      en: "JwtAuthController class handling HTTP login endpoints inside backend API",
      ar: "فئة JwtAuthController البرمجية التي تعالج تسجيل الدخول داخل الخادم"
    },
    distractors: [
      {
        en: "Student learner browsing interactive visualizers and taking quizzes",
        ar: "الطالب المتعلم الذي يتصفح المحاكيات التفاعلية ويؤدي الاختبارات"
      },
      {
        en: "External Stripe Payment Gateway returning asynchronous webhook confirmations",
        ar: "بوابة الدفع الخارجية Stripe التي ترسل إشعارات الدفع للنظام"
      },
      {
        en: "Nightly OS Cron Scheduler triggering spaced-repetition revision alerts",
        ar: "مجدول النظام الليلي Cron الذي يطلق تنبيهات المراجعة المتباعدة"
      }
    ],
    explanation: {
      en: "Actors sit strictly OUTSIDE our software boundary (humans, external APIs, external timers); internal controllers/DB services are implementation parts inside the box.",
      ar: "الفاعل يمثل جهة أو منظومة خارج حدود برمجياتنا تتفاعل معها، لا وحدات كود داخلية."
    }
  },

  // 79. sess-se-uml-sequence-state (need 3)
  {
    id: "V2-DT4-016",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Sequence Activation Bars",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a UML Sequence Diagram, what does the narrow vertical white/gray rectangle (Execution Occurrence / Activation Bar) sitting along a Lifeline indicate?",
      ar: "في مخطط التسلسل الزمني، على ماذا يدل المستطيل العمودي الضيق المرسوم على خط حياة كائن (Activation Bar)؟"
    },
    correct: {
      en: "The time span during which that object is actively executing or awaiting nested calls",
      ar: "الفترة الزمنية التي يكون فيها الكائن قيد التنفيذ الفعلي أو ينتظر استدعاءاته"
    },
    distractors: [
      {
        en: "Database row lock isolation timeouts applied statically during compilation",
        ar: "مهل أقفال صفوف قاعدة البيانات المطبقة وقت الترجمة"
      },
      {
        en: "Deprecated asynchronous UDP callbacks dropped prior to response completion",
        ar: "استدعاءات UDP غير المتزامنة المهملة قبل اكتمال الرد"
      },
      {
        en: "Permanent heap destruction immediately freeing the object pointer slot",
        ar: "التدمير الدائم للكائن وتحرير مؤشره من الذاكرة فورا"
      }
    ],
    explanation: {
      en: "An activation box visualizes call-stack scope vertically over time (top-down); an X at the bottom of a lifeline denotes object destruction.",
      ar: "يعبر عن نشاط التنفيذ المتواصل للدالة المستدعاة، بينما ترمز علامة X لتدمير الكائن."
    }
  },
  {
    id: "V2-DT4-017",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "FSM Illegal State Transition Bug",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "An Order has states `{PENDING, PAID, SHIPPED, REFUNDED}`. Shipping workers click 'Ship' 1ms after Finance clicks 'Refund' concurrently. How does a strict State Machine prevent sending free items?",
      ar: "طلب حالاته `{PENDING, PAID, SHIPPED, REFUNDED}`. ضغط عامل الشحن 'شحن' بعد لحظة من استرداد المالية. كيف تمنع آلة الحالات الصارمة شحن بضاعة مجانية؟"
    },
    correct: {
      en: "Allows Ship ONLY transitioning from PAID so REFUNDED rejects Ship atomically",
      ar: "تجيز الانتقال إلى SHIPPED من PAID فقط، وترفض التحول من REFUNDED ذريا"
    },
    distractors: [
      {
        en: "Enables independent boolean flags isShipped and isRefunded mutated concurrently",
        ar: "تتيح علمين منفصلين isShipped وisRefunded يُعدلان بالتوازي بحرية"
      },
      {
        en: "Hides the Ship button strictly via client CSS while allowing any backend POST",
        ar: "تخفي زر الشحن بـ CSS بالمتصفح مع قبول أي طلب POST بالخادم"
      },
      {
        en: "Creates two duplicate copies of each order record isolating Finance from Shipping",
        ar: "تنشئ نسختين من سجل الطلب لفصل المالية عن الشحن بالكامل"
      }
    ],
    explanation: {
      en: "Replacing loose boolean bags (`isPaid`, `isRefunded`) with one enum State column + guarded atomic `UPDATE ... WHERE status = 'PAID'` eliminates invalid concurrent states.",
      ar: "الانتقالات الصريحة في عمود حالة واحد تمنع التناقض وتغلق سباقات النقر المتزامن."
    }
  },
  {
    id: "V2-DT4-018",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Self-Call Recursion Frame",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a UML Sequence Diagram, how do you represent an object calling one of its own helper/validation methods cleanly?",
      ar: "في مخطط التسلسل الزمني، كيف تمثل استدعاء الكائن لدالة مساعدة داخل نفسه؟"
    },
    correct: {
      en: "A looped self-message arrow leaving and returning to the same lifeline with stacked activation",
      ar: "سهم دائري يعود إلى خط الحياة نفسه مع تراكب شريط التنفيذ"
    },
    distractors: [
      {
        en: "Spawning a brand-new identical Lifeline column beside the caller every method step",
        ar: "إنشاء عمود خط حياة جديد مطابق بجوار المستدعي مع كل خطوة"
      },
      {
        en: "Drawing a dashed <<extend>> arrow linking across two separate UML Class boxes",
        ar: "رسم سهم متقطع بوسم <<extend>> يربط بين مربعي فئتين منفصلتين"
      },
      {
        en: "Placing an initial filled circle Start node mid-way between lifelines",
        ar: "وضع دائرة بداية مصمتة في المنتصف بين خطوط الحياة المختلفة"
      }
    ],
    explanation: {
      en: "Self-messages loop right back onto the object's own lifeline and stack a narrower nested activation bar showing nested call depth.",
      ar: "الرسالة الذاتية تعود لنفس خط الحياة وتُظهر مستطيلا متداخلا يعبر عن عمق الاستدعاء."
    }
  },

  // 80. sess-se-arch-layered-hexagonal (need 2)
  {
    id: "V2-DT4-019",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Software Architecture",
    subtopic: "Pure Domain Dependency Leak",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "Your `StudentService.cs` imports `Microsoft.EntityFrameworkCore` and `HttpContext` directly in core grading logic. What architectural rule is violated?",
      ar: "تستورد `StudentService.cs` حزم `EntityFrameworkCore` و`HttpContext` مباشرة داخل منطق الدرجات الأساسي. أي مبدأ معماري ينتهكه هذا؟"
    },
    correct: {
      en: "Core business logic depends outward on frameworks breaking Dependency Rule",
      ar: "يعتمد المنطق الجوهري للخارج على أطر التوصيل والقاعدة مخالفا قاعدة الاعتمادية"
    },
    distractors: [
      {
        en: "Too many decoupled interface abstractions create an unnecessary Sinkhole layer",
        ar: "كثرة الواجهات المعزولة تسبب طبقة ممر فارغ غير ضرورية"
      },
      {
        en: "Microservices cannot compile unless every HTTP controller embeds raw SQL strings",
        ar: "لا تُترجم الخدمات المصغرة إلا إذا حوى كل متحكم HTTP نصوص SQL خام"
      },
      {
        en: "High cohesion improves because framework libraries merge cleanly inside entities",
        ar: "تتحسن الجودة لأن مكتبات الأطر تندمج مباشرة مع كيانات المجال"
      }
    ],
    explanation: {
      en: "Under Clean/Hexagonal Architecture, inner Domain/Application layers depend ZERO on HTTP or ORMs; Controllers call in and Infrastructure Repositories implement domain Ports.",
      ar: "جوهر الأعمال يجب أن يبقى نقيا مستقلا عن الويب وقاعدة البيانات لتسهيل الاختبار والتبديل."
    }
  },
  {
    id: "V2-DT4-020",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Software Architecture",
    subtopic: "Rich vs Anemic Entities",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How do you transform an Anemic `Order` class (just public getters/setters while `OrderService` computes transitions) into a Rich Domain Model?",
      ar: "كيف تحوّل فئة `Order` فقيرة (مجرد Getters/Setters بينما المنطق في الخدمة) إلى نموذج مجال غني (Rich Domain Model)؟"
    },
    correct: {
      en: "Move invariant-protecting behaviors like order.cancel() and state checks into Order",
      ar: "نقل السلوكيات الحامية للقواعد مثل order.cancel() وشروط الحالة داخل Order"
    },
    distractors: [
      {
        en: "Inject SMTP mail senders and Postgres connection strings straight into getters",
        ar: "حقن مرسلات البريد وسلاسل اتصال قاعدة البيانات داخل دوال القراءة"
      },
      {
        en: "Duplicate order status checks strictly inside React frontend form buttons",
        ar: "تكرار فحوصات حالة الطلب حصرا داخل أزرار نماذج React بالواجهة"
      },
      {
        en: "Expose all fields publicly so any controller mutates order states arbitrarily",
        ar: "جعل كل الحقول عامة كي يعدلها أي متحكم بالطريقة التي يريدها"
      }
    ],
    explanation: {
      en: "Rich domain entities pair private/guarded data with the exact domain methods protecting invariants (without coupling DB/network adapters inside entities).",
      ar: "الكيان الغني يحمي قواعده وسلامة حالته بنفسه بدوال معبرة دون التورط في استدعاءات I/O."
    }
  },

  // 81. sess-se-arch-monolith-micro (need 3)
  {
    id: "V2-DT4-021",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Modular Monolith Enforcement",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does a 'Modular Monolith' avoid collapsing into an unmaintainable 'Big Ball of Mud'?",
      ar: "كيف يتجنب 'المونوليث المعياري' التحول إلى كتلة متشابكة عشوائية (Big Ball of Mud)؟"
    },
    correct: {
      en: "Strict bounded module APIs prohibiting cross-module imports or table joins",
      ar: "فرض حدود صارمة بواجهات عامة للوحدات ومنع التطفل على جداول وكود الآخرين"
    },
    distractors: [
      {
        en: "Splitting every tiny controller class immediately into 30 separate Kubernetes pods",
        ar: "تفكيك كل متحكم صغير فورا إلى ثلاثين حاوية Kubernetes منفصلة"
      },
      {
        en: "Sharing one global mutable dictionary across every domain namespace directly",
        ar: "مشاركة قاموس عام متغير بين جميع نطاقات المجال مباشرة"
      },
      {
        en: "Routing every in-memory function call lazily over localhost TLS HTTP gateways",
        ar: "توجيه كل استدعاء دالة في الذاكرة قسرا عبر بوابات HTTP مشفرة"
      }
    ],
    explanation: {
      en: "Enforcing module boundaries via compiler visibility (`internal` in C# / architecture tests) + separate schemas gives microservice modularity with monolith simplicity.",
      ar: "الانضباط في الواجهات العامة ومنع الترابط الخفي يعطي مرونة الخدمات بتكلفة تشغيل واحدة."
    }
  },
  {
    id: "V2-DT4-022",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Saga Compensating Transactions",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "In an Order Saga (`Reserve Inventory -> Charge Card -> Ship`), charging the card FAILS after Inventory already committed locally. How does Saga restore consistency cleanly?",
      ar: "في نمط Saga (`حجز المخزون -> خصم البطاقة -> الشحن`)، فشل خصم البطاقة بعد تثبيت حجز المخزون. كيف يستعيد Saga التناسق؟"
    },
    correct: {
      en: "Triggers compensating transaction `releaseInventory()` asynchronously backwards",
      ar: "ينفذ معاملة تعويضية عكسية `releaseInventory()` لإلغاء الحجز"
    },
    distractors: [
      {
        en: "Holds a global 2PC database lock blocking Inventory Postgres rows across services",
        ar: "يحجز قفلا موزعا 2PC يعطل صفوف المخزون عبر كل الخدمات حتى الدفع"
      },
      {
        en: "Silently drops the failed payment letting Warehouse ship items uncharged safely",
        ar: "يتجاهل فشل الدفع صمتا ويشحن المخزون للعميل دون تحصيل"
      },
      {
        en: "Replays PostgreSQL WAL binary logs backward deleting committed remote disk writes",
        ar: "يعيد قراءة سجل WAL عكسيا لمسح التثبيتات السابقة في خدمة بعيدة"
      }
    ],
    explanation: {
      en: "Since isolated service DBs cannot use shared local ACID rollback, Sagas coordinate forward steps paired with idempotent semantic undo (compensating) actions.",
      ar: "تستحيل الـ Rollback المشتركة مع انفصال قواعد البيانات؛ لذا تُصلح النتيجة بمعاملة تعويضية مكافئة."
    }
  },
  {
    id: "V2-DT4-023",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "When Microservices Justify Cost",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Which legitimate scaling or organizational trigger genuinely justifies extracting a specific subsystem into an independent Microservice?",
      ar: "أي دافع تقني أو تنظيمي حقيقي يبرر فعلا فصل جزء محدد إلى خدمة مصغرة مستقلة (Microservice)؟"
    },
    correct: {
      en: "Radically different scaling/GPU needs or independent autonomous team cadence",
      ar: "اختلاف جذري في متطلبات التوسع/العتاد أو استقلال فرق كبيرة بالإطلاق"
    },
    distractors: [
      {
        en: "A 2-developer MVP startup wanting Kubernetes orchestration on resumes early",
        ar: "رغبة فريق ناشئ من مطورين اثنين في تعقيد النشر من اليوم الأول"
      },
      {
        en: "Calling synchronous CRUD joins faster than local single-process RAM method calls",
        ar: "الحصول على استدعاءات أسرع من مناداة الدوال المباشرة في الذاكرة"
      },
      {
        en: "Sharing one single monolithic PostgreSQL schema across twenty isolated pods",
        ar: "تشغيل عشرين خدمة تشترك جميعها في جداول قاعدة بيانات واحدة"
      }
    ],
    explanation: {
      en: "Extracting heavy video transcoding (GPU workers) or high-load search engines - or scaling 100+ engineers smoothly without merge collisions - warrants separate services.",
      ar: "تُبرر الخدمة المستقلة عند تباين الحاجة للعتاد أو تضخم الفرق لدرجة تعوق العمل في مستودع ومجرى واحد."
    }
  },

  // 82. sess-se-arch-adrs-quality (need 2)
  {
    id: "V2-DT4-024",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "Inverse Conway Maneuver",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Using the 'Inverse Conway Maneuver', how should an engineering director structure 30 engineers to build clean decoupled Billing, Curriculum, and Auth services?",
      ar: "وفقا لمناورة كونواي العكسية (Inverse Conway)، كيف تهيكل فريقا من 30 مهندسا لبناء وحدات مفصولة للفوترة والمناهج والمصادقة؟"
    },
    correct: {
      en: "Organize small cross-functional stream teams owning each bounded domain end-to-end",
      ar: "تكوين فرق صغيرة متعددة التخصصات يمتلك كل منها مجالا محددا بالكامل"
    },
    distractors: [
      {
        en: "Separate into horizontal Frontend, Backend, QA, and DBA silos requiring tickets between all four",
        ar: "تقسيمهم إلى صوامع أفقية منفصلة (واجهة، خادم، اختبار، قواعد) بتذاكر تمرير"
      },
      {
        en: "Merge all 30 developers onto one shared weekly release ticket without domain leads",
        ar: "جمع الثلاثين مطورا على مهمة أسبوعية عامة واحدة دون ملاك مجالات"
      },
      {
        en: "Outsource schema modeling externally leaving UI developers guessing table columns",
        ar: "فصل تصميم الجداول خارجيا وترك مطوري الواجهة يخمنون الأعمدة"
      }
    ],
    explanation: {
      en: "Conway's Law notes architecture mirrors team comms; cross-functional domain squads naturally foster decoupled contracts and clear ownership.",
      ar: "تقسيم الفرق حسب مجالات العمل يعكس تلقائيا حدودا معمارية نظيفة ومسؤولية كاملة."
    }
  },
  {
    id: "V2-DT4-025",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "Quality Attribute Tradeoff",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why are architectural decisions always about Trade-offs rather than chasing '100% of every Quality Attribute' (`Consistency + Ultra-Low Latency + Zero Cost`)?",
      ar: "لماذا تدور القرارات المعمارية دائما حول الموازنة (Trade-offs) لا تحقيق 100% من كل السمات معا (تناسق فوري + سرعة قصوى + أقل كلفة)؟"
    },
    correct: {
      en: "Optimizing one quality like synchronous consistency or encryption directly taxes latency/cost",
      ar: "تحسين سمة كالتناسق المتزامن أو التشفير الشديد يضغط مباشرة على الكمون أو الكلفة"
    },
    distractors: [
      {
        en: "Because enterprise hardware lacks parallel cores to optimize modularity alongside tests",
        ar: "لأن العتاد المؤسسي يفتقر للأنوية اللازمة لتحسين الموديولية والاختبار معا"
      },
      {
        en: "Agile Sprints prohibit tracking non-functional requirements until post-release patching",
        ar: "تمنع سبرنتات Agile متابعة سمات الجودة حتى ما بعد الإطلاق"
      },
      {
        en: "ADRs force engineering teams never to revise early database architecture selections",
        ar: "وثائق ADR تجبر الفرق على عدم مراجعة قرارات قواعد البيانات مستقبلا"
      }
    ],
    explanation: {
      en: "Strong synchronous replication improves Consistency at the cost of Latency/Availability; rich observability adds tiny CPU overhead; architects pick explicit priorities.",
      ar: "لا يوجد حل خالٍ من الكلفة؛ المعماري يختار التضحيات الواعية بما يناسب أولويات المنتج."
    }
  },

  // 83. sess-se-git-internals-dag (need 2)
  {
    id: "V2-DT4-026",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Blob Deduplication Content Address",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Suppose 5,000 commits untouched a 2 MB `hero.png` image in your repository. Does `.git/objects` store 5,000 separate copies of that 2 MB image?",
      ar: "إذا لمس 5,000 Commit المستودع دون تعديل صورة `hero.png` (2 MB)، هل يخزن `.git/objects` 5,000 نسخة من الصورة؟"
    },
    correct: {
      en: "No, all 5,000 Tree objects reference the exact same SHA Blob once",
      ar: "لا، جميع كائنات Tree تشير إلى بصمة Blob الوحيدة نفسها مرة واحدة"
    },
    distractors: [
      {
        en: "Yes, Git's snapshot architecture copies every unchanged binary blob per commit cleanly",
        ar: "نعم، لأن بنية اللقطات تنسخ كل ملف ثنائي غير معدل مع كل التزام"
      },
      {
        en: "Git stores only incremental XOR pixel diffs for PNG files inside commit objects",
        ar: "يخزن Git فروقات البكسل المتزايدة فقط للصور داخل كائنات الالتزام"
      },
      {
        en: "Unmodified files migrate completely out of history onto detached staging tags",
        ar: "تنتقل الملفات غير المعدلة خارج التاريخ تماما إلى وسوم مرحلية منفصلة"
      }
    ],
    explanation: {
      en: "Content-addressed storage deduplicates identical files globally across history automatically via their content SHA hash.",
      ar: "العنونة بالمحتوى تمنح توفيرا تلقائيا: نفس البايتات تنتج نفس الهاش فتُخزن مرة واحدة وتشير إليها كل اللقطات."
    }
  },
  {
    id: "V2-DT4-027",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Version Control",
    subtopic: "Working Tree vs Staging vs HEAD",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Which Git command lets you discard uncommitted edits inside `auth.ts` restoring it back to the clean committed state? (Watch out for destructive wipes!)",
      ar: "أي أمر في Git يتراجع عن تعديلات غير مثبتة في `auth.ts` ويعيده لحالة آخر التزام؟"
    },
    correct: {
      en: "git restore auth.ts (discarding working-directory changes to that file)",
      ar: "git restore auth.ts (استعادة الملف لحالة المستودع وحذف التعديل غير المثبت)"
    },
    distractors: [
      {
        en: "git branch -d auth.ts deleting isolated file tags locally",
        ar: "git branch -d auth.ts لحذف وسوم الملف المعزولة محليا"
      },
      {
        en: "git fetch origin pulling untouched remote history into working buffers",
        ar: "git fetch origin لسحب التاريخ البعيد نحو مساحة العمل مباشرة"
      },
      {
        en: "git tag auth.ts pinning unstaged bytes directly onto HEAD",
        ar: "git tag auth.ts لتثبيت التغييرات غير المرحّلة مباشرة على الرأس"
      }
    ],
    explanation: {
      en: "`git restore <file>` resets working-tree edits cleanly from index/HEAD (`--staged` unstages index back to working tree safely without losing edits).",
      ar: "يعيد `git restore <file>` الملف لآخر نسخة نظيفة؛ بينما `--staged` تفك التجهيز فقط دون خسارة العمل."
    }
  },

  // 84. sess-se-git-prs-bisect (need 3)
  {
    id: "V2-DT4-028",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Automating Git Bisect",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "You ran `git bisect start HEAD v2.1.0`, and have an automated `npm test` returning exit code 0 on pass and 1 on fail. Which command finds the exact breaking commit hands-free?",
      ar: "بدأت `git bisect start HEAD v2.1.0` ولديك اختبار آلي `npm test` يُرجع 0 للنجاح و1 للفشل. أي أمر يحدد الالتزام المسبب آليا؟"
    },
    correct: {
      en: "git bisect run npm test",
      ar: "git bisect run npm test"
    },
    distractors: [
      {
        en: "git log --reverse --verify running every historical file statically",
        ar: "git log --reverse --verify لفحص كل ملف تاريخي ساكنا"
      },
      {
        en: "git rebase --exec npm test rewriting pushed commits backward",
        ar: "git rebase --exec npm test لإعادة كتابة الالتزامات المدفوعة للخلف"
      },
      {
        en: "git blame -L 1,100 comparing binary file timestamps sequentially",
        ar: "git blame -L 1,100 لمقارنة أختام الزمن الثنائية بالتسلسل"
      }
    ],
    explanation: {
      en: "`git bisect run <cmd>` executes `<cmd>` at each binary-search midpoint automatically (`exit 0` -> good, nonzero -> bad, `125` -> skip unbuildable commit), pinpointing the culprit in O(log N) commits.",
      ar: "ينفذ البحث الثنائي أوتوماتيكيا ويستثني الالتزامات غير القابلة للبناء إن أعيد رمز 125."
    }
  },
  {
    id: "V2-DT4-029",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Small Focused Pull Requests",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why do high-performing teams enforce small (< ~300 lines) focused Pull Requests instead of one 4,000-line monthly PR?",
      ar: "لماذا تفضّل الفرق عالية الأداء طلبات السحب (PR) الصغيرة والمركزة (< ~300 سطر) بدل PR ضخم من 4,000 سطر كل شهر؟"
    },
    correct: {
      en: "Reviewers catch genuine subtle bugs instead of skimming blindly and typing LGTM",
      ar: "يكتشف المراجعون العلل الدقيقة فعلا بدل التصفح السطحي والموافقة الآلية"
    },
    distractors: [
      {
        en: "Git refuses compressing commits containing over five hundred edited source lines",
        ar: "يرفض Git ضغط الالتزامات التي تحوي أكثر من خمسمئة سطر معدل"
      },
      {
        en: "Smaller PRs skip automated CI builds speeding merges by bypassing linters",
        ar: "تتخطى الطلبات الصغيرة اختبارات CI الآلية لتسريع الدمج"
      },
      {
        en: "GitHub disables three-way conflict merges once diffs cross three files",
        ar: "تعطل منصة GitHub الدمج الثلاثي متى تجاوز الفرق ثلاثة ملفات"
      }
    ],
    explanation: {
      en: "Studies consistently show defect detection collapses above ~400 LOC; small atomic PRs shorten review turnaround, limit merge conflicts, and allow clean `git revert`.",
      ar: "القدرة على رصد الأخطاء تنهار مع ضخامة التغيير؛ الطلب الصغير يُراجع بعمق ويُدمج بأمان."
    }
  },
  {
    id: "V2-DT4-030",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "Git Collaboration & Debugging",
    subtopic: "Commit Why vs What",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "When leaving code comments and Git commit descriptions, why document 'WHY a strange guard exists' instead of literally paraphrasing 'WHAT the line does'?",
      ar: "عند كتابة التعليقات ورسائل Commit، لماذا تشرح 'لماذا يوجد هذا القيد الغريب' بدل إعادة شرح 'ماذا يفعل السطر' حرفيا؟"
    },
    correct: {
      en: "Code diffs already show WHAT changed; WHY prevents teammates breaking crucial invariants",
      ar: "الكود يوضح ماذا تغيّر أصلا؛ شرح السبب يمنع زملاءك من كسر حماية مقصودة مستقبلا"
    },
    distractors: [
      {
        en: "Syntax highlighters refuse formatting comments longer than five descriptive code words",
        ar: "ترفض محررات الكود تنسيق التعليقات التي تصف أكثر من خمس كلمات"
      },
      {
        en: "Runtime JIT optimizers parse commit trailers dynamically to tune memory bounds",
        ar: "يقرأ محسن التشغيل رسائل الالتزام لضبط حدود الذاكرة تلقائيا"
      },
      {
        en: "Stating WHAT keeps commit diffs hidden from git log blame tools",
        ar: "ذكر 'ماذا' يخفي الفروقات عن أدوات git log وblame"
      }
    ],
    explanation: {
      en: "Months later a teammate seeing a weird `max(L, ...)` or 50ms sleep might delete it as dead code unless a crisp WHY comment explains the race or edge bug it guards.",
      ar: "لولا شرح الدافع والسبب (مثل منع خطأ خارجي أو سباق خيوط) قد يحذف المطور التالي سطرا مهما ظنا أنه زائد."
    }
  },

  // 85. sess-sys-scaling-loadbalancer (need 3)
  {
    id: "V2-DT4-031",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "Stateless Auth for Horizontal Scaling",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Adding a 2nd Node.js API server behind Round-Robin causes users to get randomly logged out on every second click. What caused this and what fixes it cleanly?",
      ar: "بعد إضافة خادم API ثانٍ خلف موازن الحمل، يخرج المستخدم عشوائيا من جلسته عند كل نقرة ثانية. ما السبب والحل الصحيح؟"
    },
    correct: {
      en: "In-memory server sessions aren't shared; store sessions in Redis or stateless JWTs",
      ar: "الجلسات محصورة بذاكرة خادم واحد؛ انقلها إلى Redis مشترك أو JWT بلا حالة"
    },
    distractors: [
      {
        en: "Round-Robin deletes browser HTTPS cookies inside L4 TCP packet headers",
        ar: "يمسح موازن Round-Robin ملفات تعريف الارتباط داخل ترويسات TCP"
      },
      {
        en: "Horizontal scaling forbids connecting multiple web instances onto one Postgres DB",
        ar: "يمنع التوسع الأفقي اتصال عدة خوادم ويب بقاعدة Postgres واحدة"
      },
      {
        en: "Clients must resolve distinct domain names individually per API machine instance",
        ar: "يجب على العميل استخدام نطاق DNS مختلف لكل خادم API على حدة"
      }
    ],
    explanation: {
      en: "If Server 1 creates an in-RAM cookie map, Server 2 lacks that state. Externalizing session state into Redis (or signed stateless JWTs) lets any instance handle any request.",
      ar: "مشاركة الحالة في مخزن مركزي سريع (Redis) أو استخدام توكن موقع تجعل جميع الخوادم متكافئة."
    }
  },
  {
    id: "V2-DT4-032",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "L4 vs L7 Tradeoff",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When might ultra-high-throughput gaming or database proxy traffic favor an L4 Load Balancer over an L7 HTTP Load Balancer?",
      ar: "متى يُفضّل لخدمة ألعاب فائقة التدفق أو موزع قواعد بيانات استخدام موازن L4 بدل موازن HTTP في الطبقة السابعة L7؟"
    },
    correct: {
      en: "Forwards raw TCP/UDP packets without costly TLS termination or HTTP parsing",
      ar: "يمرر حزم TCP/UDP مباشرة بسرعة قصوى دون كلفة فك TLS أو تحليل HTTP"
    },
    distractors: [
      {
        en: "Needs complex regex routing inspecting REST cookies and JSON body tokens",
        ar: "يحتاج فحص المسارات وملفات تعريف الارتباط ومحتوى JSON في الطلبات"
      },
      {
        en: "Must inject custom `X-Forwarded-For` application headers onto GraphQL queries",
        ar: "يتوجب عليه حقن ترويسات HTTP مخصصة داخل استعلامات GraphQL"
      },
      {
        en: "Caches rendered static HTML pages directly at global browser edge locations",
        ar: "يخزن صفحات HTML المولدة مؤقتا مباشرة على خوادم الحافة العالمية"
      }
    ],
    explanation: {
      en: "L4 NAT/DSR operates strictly at transport IP:Port level delivering millions of PPS with tiny latency when URL-level HTTP inspection isn't required.",
      ar: "موازن L4 يتعامل مع النقل الخام بكلفة معالجة ضئيلة، بينما L7 أذكى لفحص URL والهوية والكاش."
    }
  },
  {
    id: "V2-DT4-033",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "System Design",
    subtopic: "Consistent Hash Virtual Nodes",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In Consistent Hashing, if Server 2 crashes on a ring with 100-200 Virtual Nodes per physical host, how does failover impact the remaining cluster?",
      ar: "في التجزئة المتسقة مع 100-200 عقدة افتراضية لكل خادم مادي، إذا سقط الخادم رقم 2، كيف يتأثر بقية العنقود؟"
    },
    correct: {
      en: "Server 2's keys spread evenly across all surviving servers preventing cascading hot-spots",
      ar: "تتوزع مفاتيح الخادم الساقط بالتساوي نسبيا على كل الأقران الناجين بلا نقطة اختناق"
    },
    distractors: [
      {
        en: "The single clockwise neighbor next to Server 2 receives 100% of fallen traffic",
        ar: "يتلقى الجار الوحيد التالي باتجاه الساعة 100% من ضغط الخادم الساقط"
      },
      {
        en: "Roughly 95% of cached items across every surviving server miss immediately",
        ar: "تفقد كل الخوادم الناجية قرابة 95% من مخزون الكاش لديها فجأة"
      },
      {
        en: "Hash lookups degrade linearly to O(N) table scans across every Redis machine",
        ar: "يتدهور البحث في التجزئة إلى مسح خطي O(N) عبر كافة الآلات"
      }
    ],
    explanation: {
      en: "Without virtual nodes, the lone immediate clockwise neighbor absorbs 100% of a dead server's load (potentially cascading crashes); vnodes balance it evenly.",
      ar: "العقد الافتراضية تمنع انهيار جار واحد بتحمله الحمل كله وتوزع التبعات بعدالة."
    }
  },

  // 86. sess-sys-caching-cdn (need 3)
  {
    id: "V2-DT4-034",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "Cache Invalidation Race Condition",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In Cache-Aside mutations (`Update Profile`), why is 'Update DB first, then DELETE cache key' safer than 'Set new value in cache + DB concurrently'?",
      ar: "في تحديث البيانات مع Cache-Aside، لماذا يكون 'تحديث القاعدة ثم حذف مفتاح الكاش' أكثر أمانا من الكتابة المباشرة في الاثنين؟"
    },
    correct: {
      en: "Avoids two concurrent writers interleaving stale cached data permanently until TTL",
      ar: "يتفادى تداخل كاتبين متزامنين يترك قيمة قديمة عالقة في الكاش حتى انتهاء TTL"
    },
    distractors: [
      {
        en: "Redis forbids overwriting existing keys until prior entries time out naturally",
        ar: "يمنع Redis الكتابة فوق المفاتيح القائمة قبل انتهاء مهلة صلاحيتها"
      },
      {
        en: "Deleting cache automatically restarts Postgres connection pools clearing dead queries",
        ar: "حذف الكاش يعيد تشغيل مجمعات اتصال القاعدة تلقائيا لتنظيفها"
      },
      {
        en: "Cache-Aside writes update CDN edge nodes globally before reaching origin databases",
        ar: "تحدّث كتابات Cache-Aside خوادم الحافة عالميا قبل وصولها لقاعدة الأصل"
      }
    ],
    explanation: {
      en: "Slow Thread A writes DB v1, Fast Thread B writes DB v2 + Cache v2, then lagging A sets Cache v1 -> permanent stale v1! Invalidating (DELETE) prevents holding stale values across lazy misses.",
      ar: "التأخير بين طلبين متزامنين قد يعكس الترتيب في الكاش ويثبت قيمة قديمة؛ الحذف أدق وأسلم."
    }
  },
  {
    id: "V2-DT4-035",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "LFU vs LRU Eviction Fit",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "A nightly analytics scan reads 1,000,000 archived old videos once. Why can pure `LRU` eviction destroy Redis hit rates here where `LFU` protects hot items?",
      ar: "يمسح تقرير ليلي مليون فيديو قديم لمرة واحدة فقط. لماذا يفسد `LRU` معدل الإصابة هنا بينما يحمي `LFU` المفاتيح الساخنة؟"
    },
    correct: {
      en: "LRU flushes timeless popular keys out for one-off sequential scan clutter; LFU retains frequency",
      ar: "يطرد LRU المفاتيح الأكثر شعبية بسبب المسح العابر، أما LFU فيتمسك بالتكرار العالي"
    },
    distractors: [
      {
        en: "LRU deletes keys solely at fixed midnight cron intervals while LFU evicts hourly",
        ar: "يحذف LRU المفاتيح عند منتصف الليل فقط بينما يعمل LFU كل ساعة"
      },
      {
        en: "LFU stores infinite historical hit counts inside physical swap partitions safely",
        ar: "يخزن LFU عدادات القراءة كاملة بلا حدود داخل مساحة التبديل على القرص"
      },
      {
        en: "LRU compresses cold image buffers automatically breaking cache serialization checksums",
        ar: "يضغط LRU بيانات الصور الباردة تلقائيا مفسدا بصمات التحقق"
      }
    ],
    explanation: {
      en: "Pure LRU is vulnerable to sequential scan pollution (promoting 1-hit scan items over 10,000-hit staples); LFU tracks access frequency with decay.",
      ar: "القراءة المتسلسلة الواحدة لملفات قديمة تطرد مفاتيح يومية مهمة في LRU؛ LFU يزن التكرار الفعلي."
    }
  },
  {
    id: "V2-DT4-036",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "Caching & CDNs",
    subtopic: "TTL Jitter Anti-Avalanche",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why add random Jitter (e.g., `3600 + rand(-300..+300)` sec) when bulk-warming 200,000 cache keys after server startup?",
      ar: "لماذا نضيف تشتتا عشوائيا Jitter (`3600 +- 300s`) عند تعبئة 200,000 مفتاح كاش معا بعد الإقلاع؟"
    },
    correct: {
      en: "Spreads key expirations over time preventing a synchronized Cache Avalanche",
      ar: "يوزع انتهاء الصلاحية على فترات زمنية مانعا انهيارا متزامنا على قاعدة البيانات"
    },
    distractors: [
      {
        en: "Encrypts Redis key timings against timing-based cryptographic side channels",
        ar: "يشفر توقيتات مفاتيح Redis ضد هجمات القنوات الجانبية الزمنية"
      },
      {
        en: "Doubles CDN storage quota across regional cloud edge data centers",
        ar: "يضاعف السعة التخزينية المتاحة في مراكز بيانات شبكات التوصيل"
      },
      {
        en: "Eliminates the need for primary-key indexes inside underlying Postgres tables",
        ar: "يلغي الحاجة إلى فهارس المفاتيح الأساسية في جداول Postgres التحتية"
      }
    ],
    explanation: {
      en: "Setting identical TTL = 3600s on every key causes all 200,000 entries to expire simultaneously 1 hour later, flooding Postgres.",
      ar: "انتهاء مئات الآلاف في الثانية نفسها يدمر القاعدة (Cache Avalanche)؛ الـ Jitter يفتت الذروة."
    }
  },

  // 87. sess-sys-sharding-cap (need 3)
  {
    id: "V2-DT4-037",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Directory vs Hash Sharding",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What operational pain hits when resharding a `hash(user_id) % 8` PostgreSQL cluster up to `16` shards compared to Virtual Bucket / Consistent Hash Ring sharding?",
      ar: "ما المشقة التشغيلية عند توسيع تجزئة `hash(user_id) % 8` في قواعد البيانات إلى `16` شظية مقارنة بالدلاء المنطقية الافتراضية؟"
    },
    correct: {
      en: "Naive modulo shifts nearly all existing user rows across physical databases",
      ar: "تغيير المقسوم عليه يُجبر نقل معظم الصفوف الموجودة بين الخوادم"
    },
    distractors: [
      {
        en: "PostgreSQL refuses accepting SELECT joins unless shard count equals prime numbers",
        ar: "ترفض PostgreSQL تنفيذ SELECT ما لم يكن عدد الشظايا عددا أوليا"
      },
      {
        en: "Database write-ahead logs corrupt automatically past 8 primary partition nodes",
        ar: "يفسد سجل WAL تلقائيا بعد تجاوز ثماني عقد تقسيم رئيسية"
      },
      {
        en: "Application servers lose JWT cryptographic keys during partition rebalances",
        ar: "تفقد خوادم التطبيق مفاتيح JWT التشفيرية أثناء موازنة الشظايا"
      }
    ],
    explanation: {
      en: "Pre-allocating e.g. 1,024 logical virtual shards mapped onto physical hosts lets you migrate selected logical buckets live instead of rewriting ~90% of rows.",
      ar: "تقسيم البيانات إلى 1024 دلوًا منطقيا ثابتا يوزع على الخوادم يسهل الترحيل الانتقائي عند التوسع."
    }
  },
  {
    id: "V2-DT4-038",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Hot Key / Celebrity Skew",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Even when sharding cleanly by `hash(user_id)`, one mega-merchant accounts for 40% of all platform traffic, pinning Shard #3 at 100% CPU. How can architecture cure Hotspot Skew?",
      ar: "حتى مع التجزئة بـ `hash(user_id)`، يولد تاجر عملاق 40% من الطلبات فيختنق الخادم 3 وحده. كيف نعالج انحياز المفتاح الساخن؟"
    },
    correct: {
      en: "Key salting (`merchantId_0..k`), dedicated tenant shard, or heavy read caching",
      ar: "تمليح المفتاح (`id_0..k`) أو عزل التاجر في شظية خاصة أو التخزين المؤقت المكثف"
    },
    distractors: [
      {
        en: "Add 50 synchronous 2PC read locks around Shard 3 queries globally",
        ar: "إضافة 50 قفلا متزامنا 2PC حول استعلامات الخادم الثالث"
      },
      {
        en: "Replace hashing with auto-increment integer IDs grouped purely by calendar week",
        ar: "استبدال التجزئة بمعرفات متسلسلة مجمعة حسب أسبوع التقويم"
      },
      {
        en: "Route every user login across public DNS TXT records bypassing Redis caches",
        ar: "توجيه دخول كل المستخدمين عبر سجلات DNS النصية متجاوزا Redis"
      }
    ],
    explanation: {
      en: "Hot partition skew breaks uniform hash assumptions; salting high-write keys (`key + rand(1..8)`), isolating VIP tenants, and absorption via Redis fix the hot shard.",
      ar: "تمليح المفتاح يفتته على شظايا أو يعزله بكلفة متوقعة ليحمي بقية الأقران."
    }
  },
  {
    id: "V2-DT4-039",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Distributed Data & CAP",
    subtopic: "Why C+A Cannot Ignore P",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why do distributed systems engineers dismiss vendor claims of offering a 'CA' distributed cluster across multiple datacenters?",
      ar: "لماذا يرفض مهندسو الأنظمة الموزعة ادعاء أي قاعدة بيانات موزعة عبر مراكز بيانات أنها 'CA' بالكامل؟"
    },
    correct: {
      en: "Physical network partitions are inevitable so clusters must pick CP or AP",
      ar: "انقطاعات الشبكة الفيزيائية حتمية، لذا وقت الانفصال يجب الاختيار بين CP أو AP"
    },
    distractors: [
      {
        en: "Distributed fiber cables guarantee 100.00% packet delivery without hardware failures",
        ar: "تضمن كابلات الألياف الضوئية الموزعة توصيل 100% من الحزم بلا أعطال مادية"
      },
      {
        en: "PostgreSQL Primary-Replica setups operate strictly inside shared single CPU cores",
        ar: "تعمل أنظمة النسخ الأولي-التابع حصرا داخل نواة معالج واحدة مشتركة"
      },
      {
        en: "CAP Theorem applies strictly to NoSQL stores excluding relational SQL engines",
        ar: "تنطبق نظرية CAP على قواعد NoSQL فقط دون محركات SQL العلائقية"
      }
    ],
    explanation: {
      en: "Network cables get severed, switches reboot, packets drop (`P` ALWAYS occurs over time). When partitioned, you either reject minority writes (`CP`) or allow divergence (`AP`).",
      ar: "انقطاع الشبكة واقع فيزيائي لا يمكن منعه، فيفرض وقت حدوثه التضحية إما بالتوافر أو بالتناسق الصارم."
    }
  },

  // 88. sess-sys-queues-casestudies (need 3)
  {
    id: "V2-DT4-040",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "301 vs 302 in URL Shortener",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "When building a URL Shortener (`bit.ly` clone) that charges customers for click analytics, why choose HTTP `302 Found` / `307` over `301 Moved Permanently`?",
      ar: "عند بناء مختصر روابط يوفر إحصاءات دقيقة للنقرات، لماذا نختار `302`/`307` مؤقت بدلا من `301 Moved Permanently`؟"
    },
    correct: {
      en: "Browsers cache 301 permanently skipping our server so repeat clicks go uncounted",
      ar: "المتصفح يخبئ 301 للأبد ولا يزور خادمنا مجددا فتسقط إحصاءات النقر اللاحقة"
    },
    distractors: [
      {
        en: "301 status headers strip Base62 encoded path tokens across Chrome links",
        ar: "تحذف ترويسة 301 رموز Base62 من مسارات الروابط في المتصفح"
      },
      {
        en: "HTTP 302 encrypts target URLs automatically bypassing CDN edge servers",
        ar: "يشفر الرمز 302 الروابط المستهدفة تلقائيا متجاوزا خوادم CDN"
      },
      {
        en: "Snowflake IDs collide deterministically whenever edge caches serve 301 codes",
        ar: "تتصادم معرفات Snowflake حتما كلما قدمت الحافة رمز 301"
      }
    ],
    explanation: {
      en: "301 saves origin bandwidth by instructing browsers to jump straight to destination later; 302 keeps traffic routing through your redirector for live click telemetry.",
      ar: "إرجاع 301 يعني عدم رجوع المتصفح لخادمك في المرات القادمة؛ 302 تضمن مرور الزائر فتُسجل الزيارة."
    }
  },
  {
    id: "V2-DT4-041",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "Fixed Window Boundary Burst",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "An API sets a Fixed Window limit of `100 req/min`. Client fires 100 requests at `00:59` and 100 requests at `01:01`. What breaks in that 2-second burst?",
      ar: "حددت واجهة برمجة حدا للنافذة الثابتة `100 طلب/دقيقة`. أرسل العميل 100 طلب عند `00:59` و100 أخرى عند `01:01`. ما الخلل في تينك الثانيتين؟"
    },
    correct: {
      en: "200 requests slip through in 2 seconds doubling the intended limit",
      ar: "يمر 200 طلب خلال ثانيتين متجاوزا ضعف الحد المسموح للدقيقة"
    },
    distractors: [
      {
        en: "Redis automatically blocks client requests globally at boundary 01:00",
        ar: "يحجب Redis طلبات العميل تلقائيا عند حدود الدقيقة الواحدة"
      },
      {
        en: "Token buckets overflow integer bounds rejecting valid single requests hourly",
        ar: "تطفح دلاء الرموز رافضة الطلبات السليمة كل ساعة"
      },
      {
        en: "Latency improves while queue consumers rebalance Kafka partition leaders",
        ar: "يتحسن الكمون أثناء إعادة توازن قادة أقسام Kafka في الطابور"
      }
    ],
    explanation: {
      en: "Fixed minute buckets reset counters cleanly at `:00`; Sliding Window Log/Counter or Token Bucket prevents boundary bursts cleanly.",
      ar: "تصفير العداد على رأس الدقيقة يسمح بتكديس حصتين متلاصقتين على الحد؛ النافذة المنزلقة أو Token Bucket تحلها."
    }
  },
  {
    id: "V2-DT4-042",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "QPS Back-of-the-Envelope Check",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "With ~100,000 seconds/day (`86,400`), if a service gets `43.2 Million` requests/day with a `3x` evening traffic spike, what are Average QPS and Peak QPS?",
      ar: "باعتبار اليوم قرابة `86,400` ثانية، إذا استقبلت خدمة `43.2 مليون` طلب/يوم بذروة مسائية `3x`، فما متوسط الطلبات في الثانية والذروة؟"
    },
    correct: {
      en: "500 avg QPS and 1,500 peak QPS",
      ar: "المتوسط 500 طلب/ث والذروة 1,500 طلب/ث"
    },
    distractors: [
      {
        en: "5,000 avg QPS and 15,000 peak QPS under daily load math",
        ar: "المتوسط 5,000 طلب/ث والذروة 15,000 طلب/ث حسابيا"
      },
      {
        en: "50 avg QPS and 150 peak QPS across global HTTP edges",
        ar: "المتوسط 50 طلب/ث والذروة 150 طلب/ث عبر الخوادم"
      },
      {
        en: "1,500 avg QPS and 4,500 peak QPS factoring TLS setup handshakes",
        ar: "المتوسط 1,500 طلب/ث والذروة 4,500 طلب/ث مع حساب TLS"
      }
    ],
    explanation: {
      en: "`43,200,000 / 86,400 = 500` requests/sec average (`43.2 / 86.4 = 0.5 x 1000`); multiply by `3x` peak factor -> `1,500 QPS`!",
      ar: "`43.2 مليون / 86,400 = 500` بالثانية وسطيا، وبضربها في معامل الذروة 3 تعطي `1,500 QPS`."
    }
  },

  // 89. sess-sd-scalability-load-balancing (need 3)
  {
    id: "V2-DT4-043",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Load Balancing",
    subtopic: "Least Connections vs Round Robin",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Node A got stuck processing 20 slow 8-second AI streaming responses while Node B sits idle finishing 5ms health calls. Why does `Least Connections` beat `Round Robin`?",
      ar: "العقدة A منشغلة بـ 20 طلب ذكاء اصطناعي بطيئا بينما العقدة B خاملة. لماذا يتفوق `Least Connections` على `Round Robin` هنا؟"
    },
    correct: {
      en: "Sends new requests to idle Node B with fewest open active streams",
      ar: "يوجه الطلبات الجديدة نحو العقدة الأقل اتصالات مفتوحة نشطة"
    },
    distractors: [
      {
        en: "Drops long streaming requests permanently after two seconds cleanly at Edge",
        ar: "يسقط الطلبات الطويلة نهائيا بعد ثانيتين عند البوابة الطرفية"
      },
      {
        en: "Alternates strictly 1-for-1 disregarding current server queue depth evenly",
        ar: "يوزع بالتناوب الصارم متجاهلا تماما طوابير الخوادم المحملة"
      },
      {
        en: "Moves active encrypted TCP sockets live mid-stream from Node A to B",
        ar: "ينقل مقابس TCP المشفرة الحية في منتصف الطلب من A إلى B"
      }
    ],
    explanation: {
      en: "Round Robin assumes uniform tiny request durations; Least Connections (and EWMA latency tracking) avoids overloading busy servers hosting long-lived streams.",
      ar: "Round Robin يغفل تفاوت مدة الطلبات؛ تتبع أقل اتصالات مفتوحة يوازن الحمل الواقعي فورا."
    }
  },
  {
    id: "V2-DT4-044",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Caching Strategies",
    subtopic: "CDN Shield / Request Coalescing",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why put an Origin Shield caching tier between 50 global CDN PoPs and your backend Postgres/S3 origin?",
      ar: "لماذا توضع طبقة Origin Shield وسيطة بين 50 نقطة توزيع CDN عالمية وخادم الأصل Postgres/S3؟"
    },
    correct: {
      en: "Collapses duplicate cold cache misses across global PoPs into one origin fetch",
      ar: "يدمج عشرات الطلبات المفقودة من مختلف القارات في جلبة واحدة للأصل"
    },
    distractors: [
      {
        en: "Replaces TLS certificates automatically across local developer laptops in dev mode",
        ar: "يستبدل شهادات TLS تلقائيا على أجهزة المطورين المحلية"
      },
      {
        en: "Forces browsers never to store immutable hashed JS bundles past 10 seconds",
        ar: "يجبر المتصفحات على عدم تخزين ملفات JS الممهورة بأكثر من 10 ثوان"
      },
      {
        en: "Eliminates database write replication lag on primary ACID banking writes",
        ar: "يلغي تأخر النسخ في قواعد بيانات البنوك المحاسبية الأساسية"
      }
    ],
    explanation: {
      en: "Without an Origin Shield, 50 regional CDN edges seeing a newly published video all miss independently and hit your origin 50x at once.",
      ar: "بدونه تهاجم كل نقاط الحافة العالمية خادم الأصل في اللحظة نفسها عند نشر محتوى جديد."
    }
  },
  {
    id: "V2-DT4-045",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Scalability",
    subtopic: "Graceful Shutdown SIGTERM Drain",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "During a Kubernetes rolling deploy, why must a shutting-down pod fail its `/health/ready` readiness check on `SIGTERM` BEFORE closing the HTTP server 15s later?",
      ar: "أثناء النشر المتدرج في Kubernetes، لماذا ترفض الحاوية فحص الجاهزية `/ready` عند استلام `SIGTERM` قبل إغلاق HTTP بـ 15 ثانية؟"
    },
    correct: {
      en: "Stops Load Balancers sending new traffic while letting in-flight requests finish",
      ar: "يمنع موزع الحمل من إرسال طلبات جديدة بينما يكمل المعالجة للطلبات الجارية"
    },
    distractors: [
      {
        en: "Reboots the underlying Linux VM kernel wiping ephemeral disk cache partitions",
        ar: "يعيد إقلاع نواة Linux ماحيا أقسام التخزين المؤقت بالكامل"
      },
      {
        en: "Kills open client sockets instantly triggering fast TCP RST retries immediately",
        ar: "يقطع المقابس المفتوحة فورا مطلقا إشارات إعادة ضبط سريعة"
      },
      {
        en: "Promotes read-only replica databases to primary leaders during deployment rollouts",
        ar: "يرقّي النسخ التابعة للقراءة إلى قادة أثناء عمليات النشر"
      }
    ],
    explanation: {
      en: "Readiness removal unregisters endpoints across Envoy/ALB targets (`drain delay`), avoiding mid-request `502 Bad Gateway` failures cleanly.",
      ar: "سحب الحاوية من تدوير الموزع وإمهال الطلبات النشطة يمنع أخطاء 502 أثناء الإطلاقات."
    }
  },

  // 90. sess-sd-cap-consistency-partition (need 3)
  {
    id: "V2-DT4-046",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Consistency Models",
    subtopic: "PACELC Applied Contrast",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does PACELC classify DynamoDB/Cassandra (`tunable eventual`) vs PostgreSQL Synchronous Replication/Spanner during NORMAL healthy network operation (`Else` branch)?",
      ar: "كيف تصنف نظرية PACELC كلا من Cassandra/Dynamo مقابل Spanner/Postgres المتزامن أثناء استقرار الشبكة (فرع Else)؟"
    },
    correct: {
      en: "Cassandra chooses lower Latency (PA/EL) while Spanner favors Consistency (PC/EC)",
      ar: "تختار Cassandra كمونا أقل (PA/EL) بينما Spanner تفضّل التناسق الصارم (PC/EC)"
    },
    distractors: [
      {
        en: "Both stores halt all global queries permanently until zero replication lags occur",
        ar: "يوقف كلاهما الاستعلامات تماما حتى ينعدم تأخر النسخ عالميا"
      },
      {
        en: "CAP already covers normal healthy network latency vs strong consistency tradeoffs",
        ar: "تغطي نظرية CAP وحدها مفاضلة السرعة والتناسق في الأوضاع السليمة تماما"
      },
      {
        en: "Eventual stores serialize cross-continent distributed transactions synchronously per write",
        ar: "تثبت قواعد التناسق اللاحق كل المعاملات العابرة للقارات تزامنيا"
      }
    ],
    explanation: {
      en: "CAP says nothing about healthy days (`99.9%` of the time!). PACELC captures that even when unpartitioned (`E`), async Dynamo optimizes `L` while Spanner pays sync RTT for `C`.",
      ar: "تُكمل PACELC صورة CAP بتوضيح المفاضلة الدائمة بين زمن الاستجابة والتناسق في الأيام العادية السليمة."
    }
  },
  {
    id: "V2-DT4-047",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Replication & Quorum",
    subtopic: "W + R > N Quorum Math",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "In a Dynamo-style replicated store with `N = 5` replicas, if writes demand fast quorum `W = 2`, what MINIMUM `R` read nodes guarantees overlap with the latest write?",
      ar: "في مخزن منسوخ بـ `N = 5` نسخ، إذا تطلب التحديث موافقة `W = 2`، فما أقل عدد لقراءة `R` يضمن تقاطعه مع أحدث كتابة؟"
    },
    correct: {
      en: "R = 4 (satisfying W + R > N: 2 + 4 = 6 > 5)",
      ar: "R = 4 (ليحقق شرط التقاطع W + R > N: 2 + 4 > 5)"
    },
    distractors: [
      {
        en: "R = 2 (matching identical quorum size across reads and writes symmetrically)",
        ar: "R = 2 (بالتماثل مع عدد عقد الكتابة في المجموعات)"
      },
      {
        en: "R = 3 (exactly half plus one ignoring write quorum overlap bounds)",
        ar: "R = 3 (بأخذ الأغلبية الثابتة بغض النظر عن تقليل W إلى 2)"
      },
      {
        en: "R = 1 (relying solely on primary local read caches cleanly without quorum)",
        ar: "R = 1 (بالاعتماد على القراءة الفردية دون الحاجة للتقاطع)"
      }
    ],
    explanation: {
      en: "By the Pigeonhole Principle, any write subset of 2 and read subset of 4 from 5 replicas MUST overlap by >= 1 up-to-date replica.",
      ar: "وفقا لمبدأ برج الحمام، تقاطع مجموعتين أحجامهما 2 و4 من أصل 5 مضمون بعقدة أحدث واحدة على الأقل."
    }
  },
  {
    id: "V2-DT4-048",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Replication Failure Modes",
    subtopic: "Causal vs Eventual Anomaly",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Bob replies 'Yes!' to Alice's deleted photo comment, yet User C reading from an out-of-order eventual replica sees Bob's reply BEFORE Alice's question exists. What minimal guarantee prevents this confusion?",
      ar: "أجاب بوب 'نعم!' على سؤال أليس، لكن مستخدما ثالثا رأى إجابة بوب قبل ظهور سؤال أليس بسبب النسخ غير المتزامن. أي ضمان يمنع ذلك؟"
    },
    correct: {
      en: "Causal Consistency (enforced via Lamport timestamps / Version Vectors)",
      ar: "التناسق السببي Causal Consistency (عبر الساعات المنطقية أو متجهات الإصدار)"
    },
    distractors: [
      {
        en: "Random Sharding dropping foreign-key reply timestamps silently at ingestion",
        ar: "التجزئة العشوائية التي تسقط طوابع التوقيت الأجنبية صمتا عند الإدخال"
      },
      {
        en: "Weak Write-Back caching flushing unsorted random arrays every ten minutes",
        ar: "تخزين Write-Back الذي يرحل مصفوفات عشوائية غير مرتبة كل عشر دقائق"
      },
      {
        en: "Dropping read replicas completely in favor of unindexed client polling timers",
        ar: "إزالة نسخ القراءة نهائيا لصالح مؤقتات استطلاع عشوائية في المتصفح"
      }
    ],
    explanation: {
      en: "Causal Consistency preserves cause-before-effect order across all readers (stronger than pure Eventual, cheaper/available under partitions than Linearizability).",
      ar: "التناسق السببي يحفظ ترتيب السبب والنتيجة لكل القراء دون تكلفة التناسق الخطي العالمي."
    }
  },

  // 91. sess-sd-queues-observability (need 3)
  {
    id: "V2-DT4-049",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Asynchronous Messaging",
    subtopic: "Kafka Partition Ordering Rule",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In Apache Kafka, `OrderCreated`, `OrderPaid`, and `OrderCancelled` must process strictly in order per order, yet you scale throughput across 12 Topic Partitions. What Partition Key must you choose?",
      ar: "في Kafka، يجب معالجة أحداث الطلب الواحد بترتيبها عبر موضوع من 12 قسما (Partitions). ما مفتاح التجزئة الصحيح؟"
    },
    correct: {
      en: "Use orderId as the Kafka Partition Key",
      ar: "تعيين orderId كمفتاح للقسم (Partition Key)"
    },
    distractors: [
      {
        en: "Leave partition key null so Round-Robin spreads one order's events evenly",
        ar: "ترك المفتاح فارغا ليوزع التناوب الدائري أحداث الطلب نفسه عشوائيا"
      },
      {
        en: "Hash the random millisecond timestamp so all sequential events pick distinct shards",
        ar: "تجزئة الطابع الزمني بالملي ثانية لبعثرة الأحداث المتتالية على الأقسام"
      },
      {
        en: "Spin up 12 consumer threads reading concurrently inside the exact same 1 partition",
        ar: "تشغيل 12 مستهلكا متنافسا يقرؤون بالتوازي من القسم الفردي نفسه"
      }
    ],
    explanation: {
      en: "Kafka preserves FIFO order strictly WITHIN a single partition; keying by `orderId` hashes every event for that order into the SAME ordered partition.",
      ar: "يضمن Kafka الترتيب داخل القسم الواحد فقط؛ جعل `orderId` مفتاحا يوجه كل أحداث الطلب نفسه لنفس القسم."
    }
  },
  {
    id: "V2-DT4-050",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Reliability Patterns",
    subtopic: "Exponential Backoff + Full Jitter",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "After a 5-second database blip drops 5,000 workers, all 5,000 retry synchronously at `2s`, `4s`, and `8s`, flattening the recovering DB repeatedly. What stops Retry Storms?",
      ar: "بعد تعثر قاعدة البيانات لـ 5 ثوان، تعيد 5,000 مهمة المحاولة معا عند 2s ثم 4s ثم 8s فتسقط القاعدة مجددا. ما العلاج؟"
    },
    correct: {
      en: "Exponential Backoff paired with randomized Jitter plus a Retry Budget/Circuit Breaker",
      ar: "التراجع الأسي مصحوبا بتشتت عشوائي Jitter وحد أقصى أو قاطع دائرة"
    },
    distractors: [
      {
        en: "Tight zero-delay immediate `while(true)` loops retrying failed sockets faster",
        ar: "حلقات إعادة محاولة فورية بلا أي تأخير لضمان نجاح أسرع"
      },
      {
        en: "Increasing timeout budgets statically to ten minutes across frontend HTTP buttons",
        ar: "رفع مهلة الانتظار لعشر دقائق ثابتة في أزرار الواجهة الأمامية"
      },
      {
        en: "Disabling idempotency checks globally while queuing duplicate retry payloads",
        ar: "تعطيل فحوص عدم التكرار عالميا أثناء تكدس رسائل الإعادة"
      }
    ],
    explanation: {
      en: "Deterministic backoff (`2, 4, 8`) still synchronizes waves; Full Jitter (`rand(0, min(cap, base * 2^attempt))`) spreads retries uniformly while a Circuit Breaker stops futile calls.",
      ar: "التراجع الموحد لا يمنع الموجات المتزامنة؛ إضافة العشوائية Jitter تشتت الحمل وتمنح القاعدة وقت التعافي."
    }
  },
  {
    id: "V2-DT4-051",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Observability",
    subtopic: "High Cardinality Prometheus Trap",
    difficulty: "hard",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "An engineer attaches `user_id` and `request_id` as labels onto a Prometheus latency metric `http_request_duration_seconds`. What production failure hits TSDB?",
      ar: "أضاف مهندس `user_id` و`request_id` كوسوم (Labels) على مقياس Prometheus للزمن. ما العطل الإنتاجي الذي سيضرب قاعدة المقاييس؟"
    },
    correct: {
      en: "Unbounded cardinality explosion crashing Prometheus RAM via millions of time series",
      ar: "انفجار الكاردينالية يستهلك ذاكرة Prometheus وينهيها بملايين السلاسل الزمنية"
    },
    distractors: [
      {
        en: "W3C traceparent headers delete user authentication JWTs mid-flight on proxies",
        ar: "تحذف ترويسات التتبع رموز مصادقة المستخدم في الوسطاء"
      },
      {
        en: "Telemetry drops p99 histograms down below p50 medians artificially everywhere",
        ar: "يهبط مقياس p99 حسابيا دون الوسيط p50 على كافة العقد"
      },
      {
        en: "Prometheus converts labeled counters into persistent ACID SQL schemas automatically",
        ar: "يحول Prometheus العدادات تلقائيا إلى جداول SQL محمية"
      }
    ],
    explanation: {
      en: "Metrics need bounded low-cardinality labels (`method`, `route_template`, `status_class`); high-cardinality `request_id` / `user_id` belong inside Structured Logs and Distributed Traces!",
      ar: "المقاييس تحتمل قيما محدودة العدد (مثل المسار والحالة)، أما `user_id` و`trace_id` فمكانها السجلات والتتبع الموزع."
    }
  }
];

export const SESSION_DEPTH_TOPUP_PART4_BUNDLE = buildScopedQuestions(SPECS);
