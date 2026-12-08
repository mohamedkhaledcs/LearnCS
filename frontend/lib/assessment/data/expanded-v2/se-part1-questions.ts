import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SE_PART1_SPECS: ScopedQuestionSpec[] = [
  // unit-se-design-principles: 5 Qs across 3 sessions
  {
    id: "V2-SE-001",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-srp-ocp",
    domain: "Software Engineering",
    topic: "Clean Design Principles",
    subtopic: "SRP Definition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Under Robert C. Martin's refined definition of the Single Responsibility Principle (SRP), what does 'one reason to change' actually mean?",
      ar: "وفق التعريف الدقيق لمبدأ المسؤولية الواحدة (SRP)، ماذا يعني حقا أن يكون للصنف 'سبب واحد للتغيير'؟"
    },
    correct: {
      en: "A module should answer to ONE cohesive stakeholder actor instead of tangling tax, PDF, and SQL rules",
      ar: "يخدم المكون جهة مسؤولة متماسكة واحدة (Actor) بدلا من خلط الضرائب و PDF واستعلامات SQL"
    },
    distractors: [
      {
        en: "Every class may legally contain strictly one public method and at most ten executable lines of source code",
        ar: "يجب أن يحتوي كل صنف على دالة عامة واحدة فقط وبحد أقصى عشرة أسطر برمجية"
      },
      {
        en: "Applications must run inside separate OS processes for every single domain field persisted in SQL",
        ar: "يجب أن يعمل كل حقل في قاعدة البيانات داخل عملية نظام تشغيل مستقلة كليا"
      },
      {
        en: "Classes should never call helper interfaces or extract functions across external source modules",
        ar: "يُمنع الصنف من استدعاء أي واجهات مساعدة أو تقسيم الوظائف عبر وحدات منفصلة"
      }
    ],
    explanation: {
      en: "SRP is not 'only one function'; it binds cohesive logic belonging to one stakeholder/actor so accounting policy changes don't break PDF layout rendering.",
      ar: "لا يعني SRP حصر الصنف في دالة واحدة، بل فصل المسؤوليات التي تملكها جهات عمل مختلفة حتى لا يكسر تعديل المحاسبة كود التقارير أو الحفظ."
    }
  },
  {
    id: "V2-SE-002",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-creational-structural",
    domain: "Software Engineering",
    topic: "Design Patterns",
    subtopic: "Adapter vs Decorator",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "You wrap an existing third-party class cleanly inside a wrapper object. What distinguishes Structural pattern ADAPTER from DECORATOR?",
      ar: "غلّفت صنفا خارجيا داخل غلاف (Wrapper). ما الفارق الوظيفي الذي يميز نمط المحول (Adapter) عن المزخرف (Decorator)؟"
    },
    correct: {
      en: "Adapter changes an incompatible interface to fit callers; Decorator wraps same interface adding behavior",
      ar: "Adapter يبدّل الواجهة لتوافق المتصل؛ Decorator يحفظ الواجهة نفسها مضيفا سلوكا متراكبا"
    },
    distractors: [
      {
        en: "Adapter enforces strictly singleton global memory instances while Decorator enforces thread pool queues",
        ar: "يفرض Adapter وجود نسخة وحيدة عالميا بينما يدير Decorator طوابير الخيوط"
      },
      {
        en: "Decorator eliminates inheritance and polymorphism whereas Adapter forbids runtime interface implementations",
        ar: "يلغي Decorator تعدد الأشكال تماما بينما يمنع Adapter تطبيق الواجهات وقت التشغيل"
      },
      {
        en: "Adapter duplicates objects lazily via cloning while Decorator builds complex immutable trees step by step",
        ar: "ينسخ Adapter الكائنات كسولا بينما يبني Decorator أشجارا معقدة خطوة بخطوة"
      }
    ],
    explanation: {
      en: "Adapter bridges mismatched interfaces (`LegacyXml -> JsonReader`); Decorator stacks features transparently (`Buffered(Encrypted(Stream))`) keeping the same interface.",
      ar: "المحول يوفق بين واجهتين مختلفتين، والمزخرف يكدس إضافات (كالتخزين والتشفير) دون تغيير واجهة المستدعي."
    }
  },
  {
    id: "V2-SE-003",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "Software Engineering",
    topic: "Design Patterns",
    subtopic: "Strategy Pattern",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A checkout engine has a growing 15-branch `if/else` chain computing shipping costs for Air, Sea, Express, Drone, and Local Pickup. Which Behavioral pattern cleans this up?",
      ar: "يحتوي محرك الدفع على سلسلة `if/else` من 15 فرعا لحساب الشحن (جوي، بحري، سريع، طائرة، استلام محلي). أي نمط سلوكي ينظمها بنظافة؟"
    },
    correct: {
      en: "Strategy Pattern: expose a `ShippingStrategy` interface with swappable rule classes",
      ar: "نمط الاستراتيجية: تعريف واجهة `ShippingStrategy` وحقن كل قاعدة شحن كصنف مستقل"
    },
    distractors: [
      {
        en: "Singleton Pattern hardcoding global mutable shipping tariff decimals in shared mutable static vars",
        ar: "نمط الوحيد (Singleton) الذي يثبّت كل أسعار الشحن العالمية كمتغيرات عشرية عامة مشتركة دائما"
      },
      {
        en: "Memento Pattern snapshotting every intermediate RAM stack frame across checkout retries",
        ar: "نمط التذكار (Memento) لتصوير إطارات المكدس أثناء محاولات الدفع"
      },
      {
        en: "Flyweight Pattern forcing every international shipping carrier into identical byte payloads",
        ar: "نمط الوزن الخفيف (Flyweight) لإجبار كل شركات الشحن على حمولات متطابقة"
      }
    ],
    explanation: {
      en: "Strategy turns conditional branches into polymorphic swappable algorithms satisfying Open-Closed Principle cleanly.",
      ar: "يحول نمط Strategy الشروط المتفرعة المتكررة إلى كائنات متبادلة الواجهة يسهل إضافة طرق شحن جديدة دون تعديل الكود القديم."
    }
  },
  {
    id: "V2-SE-004",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "Software Engineering",
    topic: "Clean Code Judgment",
    subtopic: "Over-Engineering & YAGNI",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When is applying heavy Enterprise Factory-AbstractBuilder-Strategy layers harmful instead of clean engineering?",
      ar: "متى يصبح تطبيق طبقات معقدة من الأنماط (AbstractFactory-Builder-Strategy) ضارا بدلا من كونه هندسة نظيفة؟"
    },
    correct: {
      en: "When speculative abstractions violate YAGNI/KISS, splitting simple code across 12 unneeded files",
      ar: "عندما تخرق التجريدات الوهمية YAGNI و KISS وتبعثر منطقا بسيطا عبر 12 ملفا بلا مبرر حقيقي"
    },
    distractors: [
      {
        en: "Whenever a small 2-person module achieves automated 90% test coverage using simple plain functions",
        ar: "كلما حققت وحدة صغيرة تغطية اختبارات 90% باستخدام دوال واضحة وبسيطة"
      },
      {
        en: "Whenever interfaces clarify real external payment providers already switched between Stripe and PayPal",
        ar: "كلما فصلت الواجهات مزودي دفع حقيقيين يتم التبديل بينهما فعليا كـ Stripe و PayPal"
      },
      {
        en: "Whenever developers prefer clear descriptive names rather than cryptic single-letter identifiers",
        ar: "كلما التزم المطورون بأسماء دوال واضحة بدلا من الاختصارات الغامضة"
      }
    ],
    explanation: {
      en: "Patterns earn their complexity cost when real volatility/coupling warrants decoupling; premature abstraction obscures simple readable code.",
      ar: "الأنماط أداة لعلاج التعقيد الفعلي لا لخلقه؛ مبدأ YAGNI (لن تحتاج إليها الآن) يحفظ البساطة حتى تظهر الحاجة."
    }
  },
  {
    id: "V2-SE-005",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "Software Engineering",
    topic: "Design Patterns",
    subtopic: "Observer Pattern Pitfall",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What classic runtime bug strikes applications using the Observer / EventEmitter pattern carelessly?",
      ar: "ما الخطأ الشائع وقت التشغيل الذي يضرب التطبيقات عند استخدام نمط المراقب (Observer / EventEmitter) دون حذر؟"
    },
    correct: {
      en: "Lapsed Listener leaks when short-lived subscribers stay pinned in long-lived publisher lists",
      ar: "تسرب الذاكرة (Lapsed Listener) لبقاء المشتركين المؤقتين مرتبطين بقوائم ناشر طويل العمر"
    },
    distractors: [
      {
        en: "The compiler silently removes all polymorphic interfaces reducing runtime objects into integers",
        ar: "يحذف المترجم جميع الواجهات متعددة الأشكال صمتا محولا الكائنات لأعداد صحيحة"
      },
      {
        en: "Subjects block garbage collectors from persisting database tables into PostgreSQL disks",
        ar: "تمنع المصادر حفظ جداول قاعدة البيانات في أقراص PostgreSQL"
      },
      {
        en: "Adding a second observer forces event listeners back into synchronous single-file batch scripts",
        ar: "إضافة مراقب ثان تحول المستمعين قسرا إلى نصوص دفعية أحادية الملف"
      }
    ],
    explanation: {
      en: "Because the subject holds strong references to registered observers, failing to unsubscribe keeps closed UI views or handlers pinned in memory!",
      ar: "احتفاظ الناشر بمراجع للمراقبين يمنع جامع القمامة من تحريرهم بعد انتهاء الحاجة إليهم، لذا يلزم فك الاشتراك عند التدمير."
    }
  },

  // unit-se-fundamentals: 16 Qs across 2 sessions (8 + 8)
  {
    id: "V2-SE-006",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Programming vs Software Engineering",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does IEEE define Software Engineering differently from writing isolated solo scripts (programming)?",
      ar: "كيف يختلف تعريف هندسة البرمجيات (Software Engineering) عن مجرد كتابة نصوص برمجية فردية سريعة (Programming)؟"
    },
    correct: {
      en: "Applies disciplined quantifiable engineering across teams, requirements, verification, and maintenance",
      ar: "تطبيق منهج هندسي منظم وقابل للقياس يشمل المتطلبات والفرق والتوثيق والاختبار والصيانة طويلة الأمد"
    },
    distractors: [
      {
        en: "Software Engineering rejects compiler tools in favor of memorizing binary hardware opcodes exclusively",
        ar: "ترفض هندسة البرمجيات أدوات الترجمة مفضلة حفظ شيفرات الآلة الثنائية يدويا"
      },
      {
        en: "Programming always requires 50-person project managers while Software Engineering fits only one hobby developer",
        ar: "تتطلب البرمجة دائما فرق إدارة من 50 شخصا بينما تناسب هندسة البرمجيات مطورا هاويا واحدا فقط"
      },
      {
        en: "Software Engineering replaces coding entirely with drawing unexecutable flowchart slides permanently",
        ar: "تستغني هندسة البرمجيات عن البرمجة تماما برسم مخططات نظرية غير قابلة للتنفيذ"
      }
    ],
    explanation: {
      en: "As famously framed: programming is getting it working once; software engineering is keeping it evolvable, reliable, and affordable across years and multi-person teams.",
      ar: "البرمجة عنصر داخل هندسة البرمجيات التي تعنى بدورة حياة النظام كاملة وجودته وتعاونه عبر الزمن."
    }
  },
  {
    id: "V2-SE-007",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Brooks Essential vs Accidental Complexity",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Fred Brooks' 'No Silver Bullet', what separates Essential Complexity from Accidental Complexity?",
      ar: "في مقالة فريد بروكس الشهيرة 'لا رصاصة فضية'، ما الفارق بين التعقيد الجوهري (Essential Complexity) والتعقيد العرضي (Accidental Complexity)؟"
    },
    correct: {
      en: "Essential complexity belongs inherently to problem rules; Accidental comes from weak tools, glue, & setup",
      ar: "الجوهري ينبع من طبيعة المشكلة نفسها، والعرضي من ضعف الأدوات والبيئة وتكرار الكود"
    },
    distractors: [
      {
        en: "Essential complexity covers UI typography bugs while Accidental complexity covers memory hardware registers",
        ar: "يشمل التعقيد الجوهري أخطاء الخطوط الواجهة بينما يشمل العرضي مسجلات الذاكرة"
      },
      {
        en: "Good languages remove 100% of Essential business rules leaving zero domain edge cases",
        ar: "اللغات الجيدة تزيل 100% من القواعد الجوهرية للعمل فلا تبقى حالات حدية"
      },
      {
        en: "Accidental complexity refers strictly to accidental runtime variable typos deleted at compile time",
        ar: "التعقيد العرضي يشير حصرا لأخطاء الطباعة العفوية المحذوفة وقت الترجمة"
      }
    ],
    explanation: {
      en: "Modern IDEs, frameworks, and GC eliminate much Accidental complexity, yet no tool eliminates Essential banking, compliance, or distributed-consistency complexity.",
      ar: "تقلص اللغات والأطر الحديثة التعقيد العرضي كثيرا، لكن التعقيد الجوهري لمتطلبات الأعمال الواقعية يتطلب تصميما وفهما عميقا دوما."
    }
  },
  {
    id: "V2-SE-008",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Iron Triangle Scope-Cost-Time",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What trade-off does the classic Software Project Management 'Iron Triangle' (Scope, Time, Cost/Resources, Quality) express?",
      ar: "ما الموازنة التي يعبر عنها 'المثلث الحديدي' (النطاق، الزمن، الكلفة/الموارد، والجودة) في إدارة مشاريع البرمجيات؟"
    },
    correct: {
      en: "Adding Scope while cutting Time forces higher Cost/team or degraded Quality",
      ar: "توسيع النطاق مع تقليص المدة يستلزم رفع الميزانية أو الإضرار بجودة المنتج"
    },
    distractors: [
      {
        en: "Adding ten engineers late to a delayed project immediately slices remaining release time precisely in half",
        ar: "إضافة عشرة مطورين متأخرين لمشروع متعثر تضمن تقليص المدة المتبقية إلى النصف فورا وبلا كلفة"
      },
      {
        en: "Cutting automated tests raises long-term maintainability and halves maintenance engineering expense",
        ar: "حذف الاختبارات الآلية يرفع قابلية الصيانة طويلة الأمد ويخفض التكلفة للنصف"
      },
      {
        en: "Doubling hardware RAM eliminates all feature ambiguity between customers and engineering teams",
        ar: "مضاعفة ذاكرة السيرفر تزيل كل غموض المتطلبات بين العملاء والفريق الهندسي"
      }
    ],
    explanation: {
      en: "Every constraint pulls on the others; furthermore Brooks's Law warns that adding staff late actually slows down due to onboarding communication overhead.",
      ar: "تترابط أضلاع المثلث الأربعة حتميا، وإضافة أشخاص في مشروع متأخر تزيد تأخيره مؤقتا (قانون بروكس)."
    }
  },
  {
    id: "V2-SE-009",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Software Crisis Causes",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What recurring industry failure originally coined the term 'Software Crisis' and birthed Software Engineering as a discipline in 1968?",
      ar: "ما الفشل المتكرر الذي أدى لصياغة مصطلح 'أزمة البرمجيات' (Software Crisis) وتأسيس هندسة البرمجيات عام 1968؟"
    },
    correct: {
      en: "Giant systems routinely blew budgets, slipped deadlines, failed needs, and collapsed",
      ar: "تجاوز المشاريع الكبرى للميزانية والوقت باستمرار وإخفاقها في تلبية الحاجة وانهيار صيانتها"
    },
    distractors: [
      {
        en: "Global silicon supply shortages stopped chipmakers from manufacturing hardware CPU circuit boards",
        ar: "نقص السيليكون العالمي أوقف مصانع الإلكترونيات عن صب اللوحات الأم ومعالجات الحواسيب المادية"
      },
      {
        en: "Early high-level programming languages banned using lowercase ASCII variable names inside loops",
        ar: "منعت اللغات المبكرة استخدام الأحرف الصغيرة في تسمية المتغيرات داخل الحلقات"
      },
      {
        en: "Every installed desktop computer exhausted hard disk capacity cleanly due to CSS image sprites",
        ar: "استنفد كل حاسوب مكتبي سعة القرص الصلب بسبب صور تنسيقات الويب"
      }
    ],
    explanation: {
      en: "As hardware power exploded, ad-hoc coding collapsed at enterprise scale, demanding architecture, modularity, QA, and engineering discipline.",
      ar: "مع تضخم حجم البرمجيات عجزت الأساليب الارتجالية عن السيطرة على الأخطاء والتكلفة، فنشأ الانضباط الهندسي البرمجي."
    }
  },
  {
    id: "V2-SE-010",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Cost of Defect Over Time",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do software teams invest heavily in Requirements Reviews and Automated CI Checks early rather than catching all bugs in Production?",
      ar: "لماذا تستثمر الفرق الهندسية مبكرا في مراجعة المتطلبات وفحوصات CI الآلية بدلا من انتظار كشف الأخطاء في بيئة الإنتاج؟"
    },
    correct: {
      en: "Fixing requirement errors post-launch costs ~10x-100x more than catching them at spec/design time",
      ar: "إصلاح خطأ المتطلبات بعد الإطلاق يكلف 10-100 ضعف تكلفة اكتشافه في مرحلة المواصفات"
    },
    distractors: [
      {
        en: "Bugs discovered in production violate international HTTP protocol port permissions on routers",
        ar: "الأخطاء المكتشفة في الإنتاج تخالف أذونات منافذ HTTP على موجهات الإنترنت"
      },
      {
        en: "Fixing requirements early deletes unit tests automatically saving database disk partitions",
        ar: "إصلاح المتطلبات مبكرا يحذف اختبارات الوحدات تلقائيا موفرا مساحة القرص"
      },
      {
        en: "CI systems compile binary patches without needing human requirements or developer approval",
        ar: "تترجم أنظمة CI التصحيحات مباشرة دون حاجة لمواصفات بشرية أو مراجعة"
      }
    ],
    explanation: {
      en: "Early bugs invalidate code, tests, docs, migrations, and customer trust downstream ('shift-left quality' catches flaws at lowest leverage cost).",
      ar: "كل خطأ مبكر ينتقل عبر مراحل التصميم والتنفيذ والبيانات والعملاء، لذا فاكتشافه يسار الدورة (Shift Left) أوفر بكثير."
    }
  },
  {
    id: "V2-SE-011",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Non-Functional vs Functional Pillars",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which collection lists classic ISO 25010 Software Quality Attributes alongside Functional Correctness?",
      ar: "أي مجموعة تسرد خصائص جودة البرمجيات القياسية (ISO 25010) بجانب الصحة الوظيفية؟"
    },
    correct: {
      en: "Maintainability, Reliability, Security, Performance, Usability, Portability, Compat",
      ar: "الصيانة، الموثوقية، الأمان، كفاءة الأداء، سهولة الاستخدام، النقل، والتوافقية"
    },
    distractors: [
      {
        en: "Processor GHz Clock Frequency, SATA Bus Voltage Rail, Fiber Cable Hue, and Display Glass Bezel",
        ar: "تردد ساعة المعالج والجهد الكهربائي لناقل البيانات ولون كابل الإيثرنت وسمك إطار الشاشة"
      },
      {
        en: "Line Count Maximization, Duplicate Helper Explosion, and Implicit Global State",
        ar: "تعظيم عدد الأسطر، ومضاعفة التكرار، والاعتماد على الحالة العامة الضمنية"
      },
      {
        en: "Only visual CSS animations regardless of crash resistance or password safety",
        ar: "الاعتماد على حركات الواجهة البصرية فقط بغض النظر عن الأعطال وأمان البيانات"
      }
    ],
    explanation: {
      en: "High-quality engineering balances internal maintainability/testability alongside user-visible security, reliability, and UX.",
      ar: "تقيس هندسة البرمجيات الجودة الشاملة من المنظور الداخلي (الصيانة والتوسع) والخارجي (الأمان والسرعة وتجربة المستخدم)."
    }
  },
  {
    id: "V2-SE-012",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Brooks's Law",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What does Brooks's Law (`n(n-1)/2` communication channels) warn regarding a late software project?",
      ar: "بماذا ينذر 'قانون بروكس' (`n(n-1)/2` قنوات تواصل) بخصوص مشروع برمجي متأخر عن جدوله؟"
    },
    correct: {
      en: "Adding people mid-crunch slows progress initially due to onboarding drag and O(n^2) sync links",
      ar: "إضافة مبرمجين لمشروع متأخر تؤخره مبدئيا لعبء الإعداد وتضخم قنوات التواصل تربيعيا"
    },
    distractors: [
      {
        en: "Software teams larger than two engineers never communicate over Slack or code reviews effectively",
        ar: "الفرق الأكبر من مطورين اثنين لا تتواصل أبدا بفاعلية في مراجعات الكود"
      },
      {
        en: "Doubling team headcount doubles execution speed instantly with zero synchronization friction",
        ar: "مضاعفة عدد الفريق تضاعف سرعة الإنجاز فورا بلا أي احتكاك تنسيقي"
      },
      {
        en: "Software builds slow down quadratically strictly when git branches exceed ten commits",
        ar: "تتباطأ بناءات البرمجيات تربيعيا فقط عندما تتجاوز فروع Git عشر إيداعات"
      }
    ],
    explanation: {
      en: "Software development isn't easily partitionable without coordination cost; ramp-up consumes senior engineers' capacity first.",
      ar: "ترابط المكونات والاعتماديات يجعل تقسيم المهام المتأخرة مكلفا تنسيقيا عند استقدام أعضاء جدد في اللحظة الأخيرة."
    }
  },
  {
    id: "V2-SE-013",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-discipline",
    domain: "Software Engineering",
    topic: "SE Foundations",
    subtopic: "Conway's Law Intuition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In socio-technical systems design, what does Conway's Law observe?",
      ar: "في تصميم الأنظمة الاجتماعية التقنية، ماذا يلاحظ 'قانون كونواي' (Conway's Law)؟"
    },
    correct: {
      en: "Systems end up mirroring the communication structure and team boundaries of their parent organization",
      ar: "تعكس معمارية الأنظمة البرمجية بنية التواصل وحدود الفرق داخل المؤسسة التي بنتها"
    },
    distractors: [
      {
        en: "Compressing source directories reduces server network bandwidth proportionally across microservices",
        ar: "ضغط مجلدات المصدر يقلص استهلاك الشبكة بنفس النسبة بين الخدمات"
      },
      {
        en: "Open-source repositories require twice as many database tables as proprietary corporate projects",
        ar: "تحتاج المشاريع مفتوحة المصدر إلى ضعف عدد جداول قواعد البيانات عادة"
      },
      {
        en: "Frontend teams always execute code twice as fast when separated physically from backend teams",
        ar: "تعمل فرق الواجهة الأمامية أسرع بمرتين دوما عند فصلها تماما عن الخادم"
      }
    ],
    explanation: {
      en: "Teams structure code along team seams ('Inverse Conway Maneuver' intentionally aligns cross-functional teams to desired clean bounded contexts).",
      ar: "تنعكس حدود الفرق على حدود الوحدات وواجهات API، ولذا تعيد الشركات الناجحة تنظيم الفرق وفق السياقات المعمارية المستهدفة."
    }
  },

  // sess-se-fund-complexity-debt (8)
  {
    id: "V2-SE-014",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "Cohesion vs Coupling",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What architectural goal guides healthy modular design regarding Cohesion and Coupling?",
      ar: "ما القاعدة الذهبية التي توجه التصميم النمطي السليم بين التماسك (Cohesion) والاقتران (Coupling)؟"
    },
    correct: {
      en: "Aim for High Cohesion (focused module responsibility) and Loose Coupling (few inter-module links)",
      ar: "السعي لتماسك داخلي عالٍ (مهمة مترابطة لكل وحدة) واقتران خارجي منخفض (أقل تشابك)"
    },
    distractors: [
      {
        en: "Maximize global Tight Coupling across all modules while lowering internal Cohesion into scattered buckets",
        ar: "تعظيم الاقتران الوثيق بين كل الوحدات وتفكيك التماسك الداخلي لأجزاء متناثرة"
      },
      {
        en: "Place every database query, UI JSX markup, and auth check inside one massive 5000-line helper module",
        ar: "جمع استعلامات القاعدة والواجهة والمصادقة داخل ملف ضخم واحد من 5000 سطر"
      },
      {
        en: "Eliminate interfaces cleanly by forcing every function to mutate global shared singleton maps directly",
        ar: "الاستغناء عن الواجهات بتعديل خرائط عامة مشتركة مباشرة من كل دالة"
      }
    ],
    explanation: {
      en: "High cohesion makes a module easy to understand/reuse; low coupling ensures edits in Billing rarely break Notifications.",
      ar: "التماسك العالي يبقي ما يتغير معا في مكان واحد، والاقتران المنخفض يعزل أثر التعديل عن بقية أجزاء النظام."
    }
  },
  {
    id: "V2-SE-015",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "Technical Debt Metaphor",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When Ward Cunningham coined 'Technical Debt', what exact financial analogy did he warn engineers and managers about?",
      ar: "عندما صاغ وارد كننغهام مصطلح 'الدين التقني' (Technical Debt)، ما التشبيه المالي الدقيق الذي حذر منه؟"
    },
    correct: {
      en: "Conscious shortcuts speed today ('principal') while charging 'interest' slowing all future changes",
      ar: "الاختصار المقصود يسرّع اليوم (أصل الدين)، لكنه يفرض فائدة تبطئ كل تعديل مستقبلي"
    },
    distractors: [
      {
        en: "Sloppy hastily pasted broken code automatically matures into clean maintainable architecture with age",
        ar: "الكود المتعجل الرديء يتحول تلقائيا إلى معمارية نظيفة قابلة للصيانة بمرور الوقت"
      },
      {
        en: "Technical debt tracks monthly cloud hosting AWS GPU rental invoice arrears strictly",
        ar: "الدين التقني يحسب فقط فواتير استضافة الخوادم الشهرية المتأخرة"
      },
      {
        en: "Paying back refactoring costs zero sprint velocity once automated formatters indent lines",
        ar: "تسديد إعادة الهيكلة لا يكلف أي وقت من السبرنت بمجرد تنسيق الأسطر تلقائيا"
      }
    ],
    explanation: {
      en: "Prudent deliberate debt can be smart to validate a market, provided teams schedule refactoring paydown rather than compounding chaos.",
      ar: "الاستدانة المدروسة أداة تجارية مشروعة أحيانا، أما ترك الفوائد تتراكم دون تسديد (Refactoring) فيشل سرعة التطوير كليا."
    }
  },
  {
    id: "V2-SE-016",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "Separation of Concerns",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why is mixing SQL query building, password hashing math, and HTTP response formatting inside one single controller function bad practice?",
      ar: "لماذا يعد خلط بناء استعلامات SQL وحسابات تشفير كلمات المرور وتنسيق استجابات HTTP داخل دالة تحكم واحدة ممارسة سيئة؟"
    },
    correct: {
      en: "Violates Separation of Concerns: blocks isolated unit tests and tangles security, formatting, and SQL",
      ar: "ينتهك فصل الاهتمامات فيصعّب الاختبار المعزول ويشابك الأمن بالتنسيق وقواعد البيانات"
    },
    distractors: [
      {
        en: "CPU caches throw segmentation errors whenever functions simultaneously touch strings and database sockets",
        ar: "تطلق ذواكر الكاش أخطاء تجزئة كلما لمست الدالة نصوصا ومقابس قاعدة بيانات معا"
      },
      {
        en: "Modern REST clients prohibit servers from performing password checks before formatting HTTP status codes",
        ar: "تمنع عميلات REST الخادم من فحص كلمة المرور قبل تنسيق رموز حالة HTTP"
      },
      {
        en: "Compiling layered helper classes triples RAM latency across backend microservice threads",
        ar: "تنظيم الكود في طبقات خدمات يضاعف زمن استجابة الذاكرة ثلاث مرات"
      }
    ],
    explanation: {
      en: "Separating Controller (HTTP) -> Domain Service (business rules) -> Repository (persistence) keeps logic clean, testable, and swappable.",
      ar: "فصل العرض/HTTP عن منطق الأعمال وعن طبقة الحفظ يبقي كل طبقة صغيرة وسهلة الاختبار والتبديل."
    }
  },
  {
    id: "V2-SE-017",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "Encapsulation & Information Hiding",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "According to David Parnas's Information Hiding principle, on what basis should a large system be decomposed into modules?",
      ar: "وفقا لمبدأ إخفاء المعلومات (Information Hiding) لديفيد بارناس، على أي أساس يجب تقسيم النظام الكبير إلى وحدات؟"
    },
    correct: {
      en: "Hide volatile design choices (DB engine, file format, gateway) behind a stable abstract interface",
      ar: "عزل كل قرار مرشح للتغيير (محرك التخزين أو بوابة الدفع) خلف واجهة مجردة ثابتة"
    },
    distractors: [
      {
        en: "Partition strictly by sequential flowchart execution order (`Step1`, `Step2`, `Step3`) sharing all internal structs globally",
        ar: "التقسيم حسب تسلسل الخطوات الإجرائي مع إتاحة كل البنى الداخلية بشكل عام للجميع"
      },
      {
        en: "Encrypt module source file names so junior team members cannot inspect implementation bodies",
        ar: "تشفير أسماء ملفات الوحدات كي لا يطلع المطورون الجدد على تفاصيل التنفيذ"
      },
      {
        en: "Copy identical domain struct definitions independently across 15 microservices avoiding shared contracts",
        ar: "تكرار بنى البيانات يدويا في 15 خدمة دون عقود واجهات موحدة"
      }
    ],
    explanation: {
      en: "Hiding volatile implementation secrets behind stable contracts allows swapping PostgreSQL, Stripe, or caches without breaking callers.",
      ar: "كل وحدة تخفي سرا هندسيا قابلا للتغيير، فتصبح الواجهة جدار حماية يمنع تسرب التعديلات إلى بقية المنظومة."
    }
  },
  {
    id: "V2-SE-018",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "DRY vs Accidental Duplication",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Rule of Three & DRY caution: why should you NOT merge two code snippets merely because their 4 lines look superficially identical between totally unrelated business rules (e.g., Tax Expiry vs Cache TTL)?",
      ar: "لماذا يحذر الخبراء من دمج مقطعين برمجيين لمجرد تشابه 4 أسطر ظاهريا بين قاعدتي عمل غير مرتبطتين أصلا (مثل مهلة ضريبة ومهلة كاش)؟"
    },
    correct: {
      en: "Matching lines between separate rules isn't shared knowledge; merging them builds rigid conditional bloat",
      ar: "التشابه النصي المصادف لا يعني وحدة المعرفة؛ ودمج قواعد مختلفة يصنع تجريدا هشا معقدا"
    },
    distractors: [
      {
        en: "DRY means literally banning any identical variable name like `id` across separate files globally",
        ar: "يعني مبدأ DRY حرفيا منع تكرار أي اسم متغير مثل `id` في ملفات مختلفة"
      },
      {
        en: "Shared helper functions always degrade CPU instruction pipelines below direct copy-pasted code",
        ar: "تضعف الدوال المساعدة المشتركة أداء خطوط أنابيب المعالج دوما مقارنة بالنسخ واللصق"
      },
      {
        en: "Merge conflicts occur exclusively inside shared `utils/` folders under distributed Git",
        ar: "تقع تعارضات الدمج حصرا داخل مجلدات الأدوات المساعدة في Git"
      }
    ],
    explanation: {
      en: "DRY stands for 'single authoritative representation of KNOWLEDGE', not blind deduplication of coincidental lines ('duplication is far cheaper than the wrong abstraction').",
      ar: "DRY يتعلق بعدم تكرار الحقيقة/السياسة الواحدة في النظام؛ أما جمع قواعد مختلفة الأسباب في دالة واحدة فيكسر فك الارتباط."
    }
  },
  {
    id: "V2-SE-019",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "Chesterton's Fence",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "While cleaning up legacy production code, how does Chesterton's Fence guide safe refactoring before deleting an odd `if` check you don't yet understand?",
      ar: "أثناء تنظيف شيفرة قديمة (Legacy Code)، بماذا يوصي مبدأ 'سياج تشيسترتون' (Chesterton's Fence) قبل حذف شرط `if` غريب لا تفهم سببه؟"
    },
    correct: {
      en: "Never delete unfamiliar checks before inspecting Git history, tests, and domain rules for why they exist",
      ar: "لا تحذف أي فحص غامض قبل مراجعة سجل Git والاختبارات وفهم سببه كي لا تعيد ثغرة قديمة"
    },
    distractors: [
      {
        en: "Delete every line older than 6 months immediately because legacy constraints automatically expire cleanly",
        ar: "احذف كل سطر أقدم من 6 أشهر فورا لأن قيود النظام القديمة تنتهي صلاحيتها تلقائيا"
      },
      {
        en: "Rewrite the entire module from scratch in a different programming language before reading tests",
        ar: "أعد كتابة الوحدة كاملة بلغة برمجة أخرى قبل قراءة الاختبارات"
      },
      {
        en: "Disable unit test suites temporarily whenever deletions trigger edge-case assertion failures",
        ar: "عطل حزم الاختبارات مؤقتا كلما كشفت عملية الحذف فشلا في الحالات الحدية"
      }
    ],
    explanation: {
      en: "That weird check might prevent race conditions, leap-year bugs, or regulatory edge cases; verify history via `git log -S` and write regression tests before touching.",
      ar: "غالبا ما يحمي ذلك السطر الغريب حالة حدية نادرة؛ لذا نتحقق بسجل Git والاختبارات أولا قبل التعديل."
    }
  },
  {
    id: "V2-SE-020",
    unitId: "unit-se-fundamentals",
    sessionId: "sess-se-fund-complexity-debt",
    domain: "Software Engineering",
    topic: "Complexity & Technical Debt",
    subtopic: "Cyclomatic Complexity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What does McCabe's Cyclomatic Complexity metric quantify on a function's Control Flow Graph, and why does extreme score (> 15) signal risk?",
      ar: "ماذا يقيس مؤشر التعقيد الدوراني (Cyclomatic Complexity) لدالة برمجية، ولماذا ينذر ارتفاعه الشديد (> 15) بالخطر؟"
    },
    correct: {
      en: "Linearly independent paths (`if/while/case` branches) estimating test burden",
      ar: "عدد المسارات المستقلة خطيا (`if/while/case`) لقياس صعوبة الاختبار واحتمال العيوب"
    },
    distractors: [
      {
        en: "Total heap RAM bytes allocated across recursive arrays inside every class divided by host CPU core count",
        ar: "إجمالي بايتات الذاكرة المحجوزة عوديا داخل جميع المصفوفات مقسوما على عدد أنوية المعالج في الخادم"
      },
      {
        en: "Maximum character length of variable identifiers across PostgreSQL migration SQL scripts",
        ar: "أقصى طول محارف لأسماء المتغيرات في سكربتات هجرة SQL"
      },
      {
        en: "The exact Big-O worst-case sorting complexity of binary trees measured in clock ticks",
        ar: "التعقيد الزمني الأسوأ لخوارزميات الفرز مقاسا بدورات الساعة"
      }
    ],
    explanation: {
      en: "Each independent decision point adds a branch path requiring dedicated test cases; refactoring into small guard clauses & focused helpers slashes complexity.",
      ar: "كل فرع شرطي يضيف مسارا يحتاج اختبارا، وتفكيك الدوال المتشعبة بـ Early Returns والدوال المساعدة يخفض التعقيد والأخطاء."
    }
  },

  // unit-se-sdlc: 14 Qs across 3 sessions (5 + 4 + 5)
  {
    id: "V2-SE-021",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "SDLC Core Phases",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What logical progression summarizes the six fundamental phases of the Software Development Life Cycle (SDLC)?",
      ar: "ما التتابع المنطقي الذي يلخص المراحل الأساسية الست لدورة حياة تطوير البرمجيات (SDLC)؟"
    },
    correct: {
      en: "Plan -> Requirements -> Design -> Implement -> QA Testing -> Deploy & Maintain",
      ar: "التخطيط -> المتطلبات -> التصميم -> التنفيذ -> الاختبار -> النشر والصيانة"
    },
    distractors: [
      {
        en: "Implementation Coding -> Immediate Public Release -> Requirements Guessing -> Architecture Sketches",
        ar: "كتابة الشيفرة -> الإطلاق الفوري للجمهور -> تخمين المتطلبات لاحقا -> رسم المعمارية أخيرا"
      },
      {
        en: "Testing -> Deleting Requirements -> Rewriting Hardware Firmware -> Sales Launch",
        ar: "الاختبار -> حذف المتطلبات -> إعادة كتابة عتاد الجهاز -> الإطلاق"
      },
      {
        en: "Maintenance -> UI Styling -> Coding -> Feasibility Check -> Skipping Testing",
        ar: "الصيانة -> تنسيق الواجهة -> البرمجة -> دراسة الجدوى -> تخطي الاختبار"
      }
    ],
    explanation: {
      en: "Whether executed sequentially (Waterfall) or repeatedly in short cycles (Agile), every real product moves through feasibility, requirements, design, build, verify, and operate/evolve.",
      ar: "سواء طبقت المراحل تسلسليا مرة واحدة أو تكررت أسبوعيا في دورات Agile، فكل منتج يمر بهذه المراحل الهندسية."
    }
  },
  {
    id: "V2-SE-022",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Feasibility Study Dimensions",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Before committing 12 months of engineering budget in Phase 1 (Planning), what dimensions should a Feasibility Study evaluate?",
      ar: "قبل رصد ميزانية هندسية لعام كامل في المرحلة الأولى (التخطيط)، ما الأبعاد التي تقيمها دراسة الجدوى (Feasibility Study)؟"
    },
    correct: {
      en: "Technical, Economic (ROI), Operational (fit), Legal/Compliance, and Schedule feasibility",
      ar: "الجدوى التقنية والاقتصادية والتشغيلية (توافق بيئة العمل) والقانونية والزمنية"
    },
    distractors: [
      {
        en: "Strictly auditing hover gradient colors and kerning typography on public marketing landing hero banners",
        ar: "تقييم ألوان تدرج الأزرار وتباعد الحروف في الواجهة التسويقية الرئيسية قبل التوقيع النهائي"
      },
      {
        en: "Only developer favorite IDE themes without inspecting licensing costs or hardware limits",
        ar: "تفضيلات المبرمجين لمحرر الأكواد فقط دون فحص التكاليف والقيود"
      },
      {
        en: "Only exact database primary key column widths across zero-row test fixtures",
        ar: "عروض أعمدة المفاتيح الأساسية فقط في جداول فارغة تماما"
      }
    ],
    explanation: {
      en: "Stopping a legally impossible or economically negative project during week 1 saves millions downstream.",
      ar: "اكتشاف العوائق التقنية أو القانونية أو الاقتصادية في أسبوع التخطيط الأول يوفر كلفة فشل مشروع ضخم لاحقا."
    }
  },
  {
    id: "V2-SE-023",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Exit Gate Criteria",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In disciplined engineering workflows, what is the purpose of a 'Phase Gate / Definition of Done' check before advancing?",
      ar: "في مسارات العمل المنضبطة، ما الغرض من 'معايير الخروج / تعريف الإتمام' (Phase Gate / Definition of Done) قبل الانتقال للمرحلة التالية؟"
    },
    correct: {
      en: "Enforce objective verified outputs (approved specs, tests, scans) over hopeful guesses",
      ar: "التحقق من مخرجات موضوعية مختبرة (مواصفة، اختبارات، مسح أمان، توثيق) لا وعودا شفوية"
    },
    distractors: [
      {
        en: "Forbid software engineers permanently from interacting with real end users across release quarters",
        ar: "منع مهندسي البرمجيات نهائيا من التحدث المباشر مع العملاء النهائيين طوال أرباع السنة كاملة"
      },
      {
        en: "Force manual paper printing of every source file onto physical filing cabinets nightly",
        ar: "إلزام طباعة كل ملفات الشيفرة ورقيا في خزائن أرشيف يوميا"
      },
      {
        en: "Skip automated integration builds whenever unit developers feel confident locally",
        ar: "تخطي اختبارات التكامل الآلية كلما شعر المطور بالثقة محليا"
      }
    ],
    explanation: {
      en: "Clear exit criteria stop 'almost done' bugs from cascading silently downstream into expensive rework.",
      ar: "معايير التحقق تمنع ترحيل المهام الناقصة أو المعيبة للمرحلة اللاحقة تحت وهم 'انتهى 90%'."
    }
  },
  {
    id: "V2-SE-024",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Deployment vs Maintenance Weight",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Across a multi-year production software system's total lifetime cost, which SDLC phase typically consumes the largest share (often 60%+)?",
      ar: "عبر العمر الكامل لنظام برمجي إنتاجي يمتد لسنوات، أي مرحلة من مراحل SDLC تستهلك عادة النسبة الأكبر من التكلفة (غالبا أكثر من 60%)؟"
    },
    correct: {
      en: "Operations & Maintenance (bug fixes, upgrades, updates)",
      ar: "التشغيل والصيانة والتطوير (إصلاح أعطال، ترقيات، ميزات)"
    },
    distractors: [
      {
        en: "Initial domain feasibility slide drafting during week one",
        ar: "إعداد شرائح دراسة الجدوى الأولية خلال الأسبوع الأول فقط"
      },
      {
        en: "Buying initial project management SaaS accounts on day one",
        ar: "شراء تراخيص أدوات إدارة المهام في اليوم الأول"
      },
      {
        en: "Final server shutdown script execution at system retirement",
        ar: "تشغيل سكربت إطفاء الخوادم عند تقاعد النظام نهائيا"
      }
    ],
    explanation: {
      en: "Software lives far longer in maintenance than initial build; optimizing readability, tests, and clean architecture optimizes the dominant 60-80% lifetime cost.",
      ar: "تقضي البرمجيات معظم عمرها بعد الإطلاق، لذا فالقراءة السهلة والاختبارات والمعمارية النظيفة تخفض الكلفة الحقيقية الأضخم."
    }
  },
  {
    id: "V2-SE-025",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Deliverables Mapping",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Pair the two core engineering deliverables: SRS (Software Requirements Specification) vs SDD/ADD (Software Design Document / Architecture).",
      ar: "قارن بين المخرجين الأساسيين: وثيقة المتطلبات SRS مقابل وثيقة التصميم المعماري SDD:"
    },
    correct: {
      en: "SRS covers WHAT & quality targets; SDD covers HOW modules, APIs & schemas build it",
      ar: "SRS تحدد 'ماذا' يفعله النظام، و SDD تحدد 'كيف' يبنى عبر المكونات والجداول والواجهات"
    },
    distractors: [
      {
        en: "SRS details manual C++ register assembly optimizations while SDD manages team finance payroll",
        ar: "تسرد وثيقة SRS حيل التجميع اليدوية بينما تنظم SDD خطط رواتب المطورين السنوية في الشركة"
      },
      {
        en: "SDD precedes stakeholder interviews cleanly while SRS is written strictly after final server rollout",
        ar: "تسبق SDD مقابلات أصحاب المصلحة تماما بينما تكتب SRS بعد النشر النهائي"
      },
      {
        en: "Both documents consist exclusively of raw binary database SQL table backups",
        ar: "تتألف الوثيقتان حصرا من نسخ احتياطية ثنائية لقاعدة البيانات"
      }
    ],
    explanation: {
      en: "Keeping WHAT (problem space / requirements) clear before HOW (solution space / design) ensures engineering solves the right customer problem cleanly.",
      ar: "فصل 'ماذا نريد' عن 'كيف نبنيه' يضمن حل مشكلة العمل الصحيحة قبل الغرق في تفاصيل التنفيذ."
    }
  },

  // sess-se-sdlc-waterfall-v (4)
  {
    id: "V2-SE-026",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "When Waterfall Succeeds",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In what rare scenario is a classic plan-driven Waterfall or V-Model STILL a sound engineering choice rather than an anti-pattern?",
      ar: "في أي سيناريو لا يزال نموذج الشلال (Waterfall) أو نموذج V المعتمد على التخطيط الصارم خيارا هندسيا سليما وليس خطأ شائعا؟"
    },
    correct: {
      en: "Safety-critical / regulated embedded hardware with stable pre-audited specs",
      ar: "الأنظمة الحرجة للسلامة والطيران والطب حيث المواصفات مستقرة ومعتمدة قانونيا مسبقا"
    },
    distractors: [
      {
        en: "Experimental consumer social apps iterating weekly product hypotheses seeking uncertain market fit",
        ar: "تطبيقات التواصل الناشئة التي تختبر فرضيات منتج متغيرة أسبوعيا في سوق غامض المعالم"
      },
      {
        en: "Prototype AI products whose user workflow changes continuously upon initial customer feedback",
        ar: "منتجات الذكاء الاصطناعي التجريبية التي تتبدل واجهاتها باستمرار وفق آراء العملاء"
      },
      {
        en: "Any codebase aiming explicitly to eliminate all unit testing prior to release day",
        ar: "أي مشروع يهدف لإلغاء جميع اختبارات الوحدات تماما قبل يوم الإطلاق"
      }
    ],
    explanation: {
      en: "Waterfall fails badly under volatile/unknown requirements, but excels when formal compliance, fixed specs, and safety traceability dominate.",
      ar: "يفشل الشلال مع تغير المتطلبات المستمر وغموض السوق، لكنه مناسب حين تكون المواصفات ثابتة ومحكومة برقابة سلامة صارمة."
    }
  },
  {
    id: "V2-SE-027",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "V-Model Test Pairing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In the V-Model (Verification & Validation), how do the ascending right-arm testing stages pair directly with the descending left-arm engineering stages?",
      ar: "في نموذج V (V-Model)، كيف تقترن مراحل الاختبار الصاعدة على اليمين مباشرة بمراحل التحليل والتصميم النازلة على اليسار؟"
    },
    correct: {
      en: "Code <-> Unit; Architecture <-> Integration; SRS <-> System; Business <-> Acceptance",
      ar: "الكود <-> الوحدات؛ المعمارية <-> التكامل؛ SRS <-> النظام؛ العمل <-> القبول"
    },
    distractors: [
      {
        en: "Business Requirements <-> Single Line Unit Assertions only; Coding <-> Production UX Customer Surveys",
        ar: "احتياجات العمل <-> اختبارات الوحدات فقط؛ وكتابة الكود <-> استبيانات العملاء أخيرا"
      },
      {
        en: "V-Model delays thinking about any tests entirely until code finishes months later",
        ar: "يؤجل نموذج V التفكير في أي اختبار كليا حتى انتهاء كل الشيفرة بعد أشهر"
      },
      {
        en: "V-Model deletes integration testing when static CSS styles compile without warnings",
        ar: "يحذف نموذج V اختبار التكامل إذا تجمعت تنسيقات الواجهة بلا أخطاء"
      }
    ],
    explanation: {
      en: "In V-Model, test planning happens concurrently with each left-hand artifact: Acceptance criteria derive directly from Business Requirements, Integration tests from Architecture.",
      ar: "تصمم خطة كل اختبار مبكرا بالتوازي مع مرحلة التوصيف المقابلة له، مما يكشف تناقض المتطلبات مبكرا."
    }
  },
  {
    id: "V2-SE-028",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "Verification vs Validation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "According to Barry Boehm's famous distinction, what separates Verification from Validation?",
      ar: "وفقا للتمييز الشهير لباري بوم، ما الفرق بين التحقق (Verification) والمصادقة/التثبت (Validation)؟"
    },
    correct: {
      en: "Verification: built to spec? Validation: meets actual user need?",
      ar: "Verification: هل طابق المواصفة؟ Validation: هل لبى حاجة المستخدم الحقيقية؟"
    },
    distractors: [
      {
        en: "Verification runs nightly SQL backups whereas Validation executes frontend CSS syntax linters",
        ar: "التحقق ينفذ النسخ الاحتياطي الليلي للقاعدة والمصادقة تفحص تلوين وصياغة الواجهة فقط"
      },
      {
        en: "Validation inspects unit functions before coding begins while Verification deploys Kubernetes containers",
        ar: "المصادقة تفحص الدوال قبل كتابة الكود بينما التحقق ينشر حاويات الإنتاج"
      },
      {
        en: "Both terms denote running production load benchmarks strictly after project cancellation",
        ar: "يشير المصطلحان كلاهما إلى اختبارات الحمل بعد إلغاء المشروع"
      }
    ],
    explanation: {
      en: "You can pass Verification (0 bugs against the written spec) yet fail Validation (nobody can use it or the spec solved the wrong business problem!).",
      ar: "قد يطابق البرنامج المواصفات المكتوبة حرفيا (ينجح في Verification) لكنه يفشل في نفع المستخدم فعليا (يفشل في Validation)."
    }
  },
  {
    id: "V2-SE-029",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "Late Discovery Risk",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What single operational flaw causes traditional Waterfall projects on dynamic web products to suffer huge late surprises?",
      ar: "ما العيب التشغيلي الرئيسي الذي يوقع مشاريع الشلال التقليدية في مفاجآت مكلفة متأخرة عند تطوير منتجات الويب المتغيرة؟"
    },
    correct: {
      en: "Working software and customer feedback arrive far too late after months of assumptions",
      ar: "تأخر وصول نسخة عاملة وملاحظات العملاء الحقيقية لنهاية المشروع بعد شهور من الافتراضات"
    },
    distractors: [
      {
        en: "Sequential Waterfall forces engineering teams to switch Git hosting and SQL engines every weekend",
        ar: "يفرض نموذج الشلال تبديل مستودع Git ومحرك قواعد البيانات كل أسبوع بين المزودين السحابيين"
      },
      {
        en: "Waterfall prevents developers from writing automated documentation diagrams in phase two",
        ar: "يمنع الشلال المطورين من رسم مخططات التصميم في المرحلة الثانية"
      },
      {
        en: "Waterfall limits runtime web traffic strictly below 10 concurrent sessions per hour",
        ar: "يقيد الشلال زيارات الويب الفعلية دون 10 جلسات في الساعة"
      }
    ],
    explanation: {
      en: "Deferring integration and real user validation until month 10 compounds wrong assumptions into costly rewrites.",
      ar: "تأجيل التكامل والتجربة الميدانية يراكم سوء الفهم ويجعل التعديل في اللحظة الأخيرة باهظ الثمن."
    }
  },

  // sess-se-sdlc-iterative-spiral (5)
  {
    id: "V2-SE-030",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Iterative vs Incremental",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In engineering delivery, how does Iterative refinement complement Incremental delivery?",
      ar: "في تسليم البرمجيات، كيف يكمل التطوير التكراري (Iterative) التسليم التزايدي (Incremental)؟"
    },
    correct: {
      en: "Incremental ships complete slices A then B; Iterative refines one module repeatedly via feedback cycles",
      ar: "التزايدي يسلم أجزاء جديدة مكتملة قطعة بقطعة؛ التكراري ينقح نفس الميزة بدورات مراجعة"
    },
    distractors: [
      {
        en: "Iterative forbids updating previously written modules whereas Incremental forces shipping nothing until year two",
        ar: "التكراري يمنع تحديث أي وحدة قديمة بينما التزايدي يؤجل التسليم للعام الثاني"
      },
      {
        en: "Incremental deletes earlier modules upon releasing module B so codebase sizes shrink linearly",
        ar: "التزايدي يحذف الوحدة الأولى فور إضافة الثانية ليتقلص الكود دائما"
      },
      {
        en: "Iterative runs solely inside hardware BIOS firmware while Incremental builds static CSS files",
        ar: "التكراري يقتصر على برمجيات BIOS الثابتة بينما التزايدي لتنسيق الواجهات فقط"
      }
    ],
    explanation: {
      en: "Modern Agile/Evo teams combine BOTH: ship usable vertical slices incrementally AND refine designs iteratively on real feedback.",
      ar: "تجمع الفرق الحديثة بينهما: تقديم قيمة قابلة للاستخدام تدريجيا مع تنقيح وتحسين التصميم في كل دورة."
    }
  },
  {
    id: "V2-SE-031",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Spiral Model Risk Loop",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What core focus distinguishes Boehm's Spiral Model from plain iterative coding loops?",
      ar: "ما التركيز الجوهري الذي يميز النموذج الحلزوني (Spiral Model) عن مجرد الحلقات التكرارية العادية؟"
    },
    correct: {
      en: "Every cycle identifies and mitigates top technical/business RISKS via prototypes",
      ar: "كل دورة تحدد وتخفف أكبر المخاطر التقنية والعملية مبكرا عبر النماذج الأولية"
    },
    distractors: [
      {
        en: "Teams assign rotating Git pull request reviewers strictly clockwise across spreadsheet rows weekly",
        ar: "توزيع مراجعي طلبات الدمج عشوائيا أسبوعيا بحركة دائرية باتجاه عقارب الساعة عبر جدول الفريق"
      },
      {
        en: "Skipping risk analysis altogether so coding accelerates without architecture evaluation",
        ar: "تخطي تحليل المخاطر كليا لتسريع كتابة الكود بلا مراجعة معمارية"
      },
      {
        en: "Increasing feature prices geometrically on each release milestone regardless of scope",
        ar: "مضاعفة تسعير المنتج هندسيا مع كل إصدار بغض النظر عن الميزات"
      }
    ],
    explanation: {
      en: "Each spiral quadrant: (1) Determine objectives, (2) Identify & resolve risks, (3) Develop & verify level, (4) Plan next iteration.",
      ar: "النموذج الحلزوني يجمع التكرار بتحليل المخاطر المستمر (أداء، أمان، جدوى تقنية) لحماية المشاريع الكبيرة عالية الخطورة."
    }
  },
  {
    id: "V2-SE-032",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Throwaway vs Evolutionary Prototype",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What costly technical debt trap happens when teams deploy a quick 'Throwaway Prototype' straight into production instead of rebuilding cleanly?",
      ar: "ما فخ الديون التقنية المكلف الذي تقع فيه الفرق عندما تنقل 'نموذجا أوليا مؤقتا' (Throwaway Prototype) مباشرة للإنتاج دون إعادة بنائه؟"
    },
    correct: {
      en: "Sloppy code without validation, locks, indexes, or tests collapses under prod load",
      ar: "الكود المتعجل المفتقر للتحقق والأقفال والفهارس والاختبارات ينهار بالإنتاج ويعيق النمو"
    },
    distractors: [
      {
        en: "Fragile throwaway hacks always compile ten times faster than disciplined modular architectures",
        ar: "الأكواد التجريبية المرتجلة تترجم دائما في البيئة الإنتاجية أسرع بعشر مرات من المتقنة"
      },
      {
        en: "Customers reject prototypes exclusively because wireframe fonts are not aligned strictly centered",
        ar: "يرفض العملاء النماذج الأولية فقط لأن محاذاة خطوط المسودة غير موسطة"
      },
      {
        en: "Production compilers prohibit deploying any prototype whose Git history started earlier than Monday",
        ar: "تمنع المترجمات الإنتاجية نشر أي كود بدأ تاريخه قبل يوم الاثنين"
      }
    ],
    explanation: {
      en: "Throwaway prototypes validate UI/UX/feasibility quickly and MUST be discarded afterward; Evolutionary prototypes start cleanly with real architecture & tests.",
      ar: "الغرض من النموذج السريع استكشاف الفكرة والمخاطر؛ أما استبقاؤه في الإنتاج كبديل للمنتج الهندسي فيدفن الفريق بالصيانة والعيوب."
    }
  },
  {
    id: "V2-SE-033",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Vertical Slice vs Horizontal Layers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do iterative teams favor delivering a slim 'Vertical Slice' (UI + API + DB for 1 core user journey) over spending 3 months building 100% of DB schemas before any UI exists?",
      ar: "لماذا تفضل الفرق التكرارية تسليم 'شريحة عمودية' متكاملة (واجهة + API + قاعدة بيانات لرحلة واحدة) على قضاء 3 أشهر في بناء كل الجداول قبل وجود أي شاشة؟"
    },
    correct: {
      en: "Proves E2E integration early, exposes DB/API mismatches fast, and demos real working software quickly",
      ar: "تثبت التكامل الفعلي مبكرا، وتكشف أخطاء العقود والبيانات بسرعة، وتقدم ميزة قابلة للتجربة"
    },
    distractors: [
      {
        en: "Building horizontal DB layers first guarantees SQL foreign keys never change after frontends appear",
        ar: "بناء طبقات قاعدة البيانات أولا يضمن ثبات المفاتيح الأجنبية للأبد عند ظهور الواجهات"
      },
      {
        en: "Vertical slices omit database persistence entirely by storing user entities inside browser URL strings",
        ar: "تلغي الشرائح العمودية قواعد البيانات تماما وتخزن السجلات في روابط المتصفح"
      },
      {
        en: "PostgreSQL refuses creating new migrations after a frontend login page compiles once",
        ar: "يرفض PostgreSQL قبول تهجيرات جداول جديدة بعد بناء صفحة تسجيل الدخول"
      }
    ],
    explanation: {
      en: "Horizontal silos hide integration pain until the end; vertical slicing tests architecture + deployment + UX seamlessly from Iteration 1.",
      ar: "العمل في صوامع أفقية يؤجل صدمة التكامل للنهاية، بينما تختبر الشريحة العمودية المسار بأكمله منذ الدورة الأولى."
    }
  },
  {
    id: "V2-SE-034",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Choosing Model by Risk",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which SDLC strategy best matches a 6-month project where core billing rules are legally fixed, BUT customer reporting UX needs real feedback across releases?",
      ar: "أي استراتيجية SDLC أنسب لمشروع مدته 6 أشهر قواعد فوترته ثابتة قانونيا، لكن واجهة تقاريره تحتاج آراء المستخدمين عبر الإصدارات؟"
    },
    correct: {
      en: "Hybrid approach: freeze strict compliance rules early while iterating UX & reports in staged sprints",
      ar: "نهج هجين: تثبيت ضوابط الامتثال مبكرا مع تطوير وتنقيح الواجهات والتقارير بدورات متتالية"
    },
    distractors: [
      {
        en: "Pure blind Cowboy Coding skipping version control, requirements, and release testing altogether",
        ar: "البرمجة العشوائية (Cowboy Coding) متخطية التحكم بالإصدارات والمتطلبات والاختبارات"
      },
      {
        en: "Pure frozen Waterfall hiding every preview screen from customers until day 180",
        ar: "شلال مجمد تماما يحجب كل معاينة للشاشات عن العملاء حتى اليوم الأخير 180"
      },
      {
        en: "Spiral Prototype discarded completely every Friday without archiving schema migrations",
        ar: "نموذج تجريبي يُحذف بالكامل كل جمعة دون حفظ تهجيرات البيانات"
      }
    ],
    explanation: {
      en: "Real engineering picks rigor where change is illegal/dangerous and rapid iteration where user behavior requires discovery.",
      ar: "الهندسة الناضجة توظف الصرامة في الجوانب المحكومة بالقانون والتوافق، والمرونة التكرارية في واجهات التجربة والميزات المتغيرة."
    }
  },

  // unit-se-requirements: 15 Qs across 2 sessions (7 + 8)
  {
    id: "V2-SE-035",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Functional vs Non-Functional",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Classify these two requirements accurately: (R1) 'Learners earn +15 XP upon passing a session check.' (R2) 'Checkout API p99 latency must stay under 200 ms at 5,000 RPS.'",
      ar: "صنّف هذين المتطلبين بدقة: (R1) 'يكسب المتعلم +15 XP عند اجتياز اختبار الجلسة.' (R2) 'يجب ألا يتجاوز زمن استجابة API نسبة p99 عن 200 ms عند 5000 طلب/ثانية.'"
    },
    correct: {
      en: "R1 is a Functional Requirement; R2 is a Non-Functional (Performance Quality) Requirement",
      ar: "R1 متطلب وظيفي (Functional)، بينما R2 متطلب غير وظيفي خاص بجودة الأداء (Non-Functional)"
    },
    distractors: [
      {
        en: "R1 is Non-Functional Scalability; R2 is a Functional UI Button Rule",
        ar: "R1 متطلب قابلية توسع غير وظيفي، و R2 قاعدة زر واجهة وظيفية"
      },
      {
        en: "Both R1 and R2 represent internal CSS styling guidelines unrelated to backend engineering",
        ar: "يمثل كلاهما إرشادات تنسيق واجهة CSS فقط دون صلة بهندسة الخادم"
      },
      {
        en: "R2 is strictly optional cosmetic polish because performance never affects architecture selection",
        ar: "R2 مجرد تحسين جمالي اختياري لأن الأداء لا يؤثر أبدا على اختيار المعمارية"
      }
    ],
    explanation: {
      en: "Functional = WHAT behaviors/rules the system performs. Non-Functional (Quality Attributes / Constraints) = HOW WELL (latency, availability, security, usability) it must operate, heavily driving architecture!",
      ar: "المتطلبات الوظيفية تصف سلوك النظام وميزاته، أما غير الوظيفية فتصف جودة تشغيله وقيوده (السرعة، الأمان، التوافر) وهي المحرك الأكبر للمعمارية."
    }
  },
  {
    id: "V2-SE-036",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Testable NFR Writing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why is 'The web platform must feel fast and secure for all users' considered a BAD Non-Functional Requirement?",
      ar: "لماذا يُعد المتطلب 'يجب أن يكون الموقع سريعا وآمنا لكل المستخدمين' متطلبا غير وظيفي رديئا هندسيا؟"
    },
    correct: {
      en: "Vague words ('fast') aren't testable; quantitative SLOs (`p95<=250ms`) verify",
      ar: "الصفات العائمة لا تقبل القياس؛ تلزم حدود رقمية (`p95<=250ms`) للتحقق الموضوعي"
    },
    distractors: [
      {
        en: "Operational latency and cryptographic security metrics should stay completely excluded from system specs",
        ar: "ينبغي عدم ذكر قيود الأمان والأداء وزمن الاستجابة مطلقا داخل وثائق المواصفات الهندسية"
      },
      {
        en: "Naming the word 'users' turns performance guidelines automatically into functional bugs",
        ar: "ذكر كلمة 'المستخدمين' يحول إرشادات الأداء تلقائيا إلى أخطاء وظيفية"
      },
      {
        en: "Non-functional constraints are prohibited in Agile stories unless written in C++ syntax",
        ar: "تُمنع القيود غير الوظيفية في قصص Agile ما لم تُكتب بصيغة لغة C++"
      }
    ],
    explanation: {
      en: "If QA and engineering cannot write a pass/fail verification test for a requirement, ambiguity fuels endless disputes at release.",
      ar: "ما لا يمكن قياسه بمقياس عددي أو اختبار قاطع يولد نزاعا عند التسليم: هل 'سريع' يعني نصف ثانية أم 5 ثوانٍ؟"
    }
  },
  {
    id: "V2-SE-037",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "NFR Trade-offs",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which classic Non-Functional Requirement tension must architects negotiate when designing an online banking API?",
      ar: "أي تعارض تقليدي بين المتطلبات غير الوظيفية يجب أن يوازنه المعماري عند تصميم نظام بنكي؟"
    },
    correct: {
      en: "Strict Security & ACID consistency (MFA, encryption) trading slight UX speed",
      ar: "الأمان الصارم واتساق ACID (التحقق المتعدد والتشفير) مقابل بعض السرعة والسلاسة"
    },
    distractors: [
      {
        en: "Enabling AES database encryption automatically doubles relational SQL index query scan throughput speeds",
        ar: "تفعيل تشفير تخزين قاعدة البيانات يضاعف دائما سرعة استعلامات الفهارس SQL إلى الضعف تلقائيا"
      },
      {
        en: "Removing audit logs increases regulatory banking compliance metrics across audits",
        ar: "حذف سجلات التدقيق يرفع التوافق الرقابي القانوني للمصارف تلقائيا"
      },
      {
        en: "Higher security strictly forbids automated integration testing suites from executing locally",
        ar: "ارتفاع الأمان يمنع تشغيل حزم اختبارات التكامل الآلية محليا"
      }
    ],
    explanation: {
      en: "Quality attributes interact (Cost vs Availability 99.999%, Security vs Latency, Consistency vs Partition Latency); engineers make explicit informed trade-offs.",
      ar: "خصائص الجودة تتجاذب (التكلفة مقابل التوافر العالي، الأمان مقابل السرعة والبساطة)، وهنا يبرز دور الموازنة الهندسية الواعية."
    }
  },
  {
    id: "V2-SE-038",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Constraint vs NFR",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Under requirements classification, how does a 'System/Project Constraint' ('Must deploy strictly on on-premise Linux without third-party clouds due to healthcare law') differ from a flexible functional feature?",
      ar: "في تصنيف المتطلبات، كيف يختلف 'قيد النظام/المشروع' ('يجب النشر محليا على Linux دون سحابة خارجية لقانون حماية المرضى') عن الميزة الوظيفية العادية؟"
    },
    correct: {
      en: "Constraints rigidly restrict solution choices (legal, OS, compliance, budget)",
      ar: "القيود حدود غير تفاوضية تضيق الحلول الممكنة (قوانين، ميزانية، بيئة تشغيل)"
    },
    distractors: [
      {
        en: "Constraints reflect optional cosmetic aesthetic hints developers may bypass whenever sprints tighten",
        ar: "القيود تعني مجرد اقتراحات شكلية ثانوية يجوز تخطيها أو إهمالها كلما ضاق الوقت في السبرنت"
      },
      {
        en: "Project constraints apply solely to frontend UI hover CSS properties in web browsers",
        ar: "تنطبق قيود المشروع حصرا على تنسيقات الأزرار في المتصفح"
      },
      {
        en: "Functional features restrict hardware choice whereas constraints describe user login clicks",
        ar: "الميزات الوظيفية تحدد نوع الخادم بينما القيود تصف نقرات تسجيل الدخول"
      }
    ],
    explanation: {
      en: "Constraints (GDPR residency, C#/.NET enterprise mandate, budget ceiling) act as hard boundaries within which engineering chooses architectures.",
      ar: "القيد ليس ميزة تضاف، بل سقف وحد لا يجوز تجاوزه عند تصميم الحل."
    }
  },
  {
    id: "V2-SE-039",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Availability Percentage Math",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "An enterprise SaaS SLA commits to '99.9% Availability' (Three Nines) per 30-day month (~43,200 minutes). Roughly how much TOTAL downtime per month stays within SLA?",
      ar: "اتفاقية خدمة SLA تلتزم بتوافر `99.9%` ('ثلاث تسعات') شهريا (شهر من 30 يوما = 43,200 دقيقة). كم أقصى مدة توقف مسموحة تقريبا؟"
    },
    correct: {
      en: "About 43 minutes per month",
      ar: "نحو 43 دقيقة في الشهر"
    },
    distractors: [
      {
        en: "About 7.2 hours per month",
        ar: "نحو 7.2 ساعات في الشهر"
      },
      {
        en: "Under 26 seconds per month",
        ar: "أقل من 26 ثانية في الشهر"
      },
      {
        en: "About 3 full days per month",
        ar: "نحو 3 أيام كاملة في الشهر"
      }
    ],
    explanation: {
      en: "`0.1%` downtime = `0.001 * 43,200 min = 43.2 min` per month! (`99.99%` cuts that to `~4.3 min` per month, driving drastically higher multi-region redundancy cost).",
      ar: "نسبة التوقف `0.1%` من 43,200 دقيقة تساوي ~43.2 دقيقة شهريا؛ أما `99.99%` فتهبط إلى 4 دقائق فقط مما يضاعف كلفة التكرار والتعافي الآلي."
    }
  },
  {
    id: "V2-SE-040",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Domain & User vs System Req",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why should User Requirements (plain clear domain language for stakeholders) remain distinguished from detailed System Requirements (formal technical specs)?",
      ar: "لماذا ينبغي الفصل بين 'متطلبات المستخدم' (بلغة الأعمال الواضحة لأصحاب المصلحة) و'متطلبات النظام' (المواصفات التقنية الدقيقة)؟"
    },
    correct: {
      en: "Users review plain goals without cryptic APIs; devs need strict edge & type specs",
      ar: "العميل يراجع أهداف العمل لا الجداول، والمطور يحتاج تحديدا دقيقا للأنواع والحالات الحدية"
    },
    distractors: [
      {
        en: "User requirements document hardware Linux kernel drivers while System specs list staff favorites",
        ar: "متطلبات المستخدم تصف تعريفات نواة Linux بينما تسرد مواصفات النظام ألوان تفضيلات الموظفين"
      },
      {
        en: "Developers discard User Requirements completely once a contract invoice clears finance",
        ar: "يهمل المطورون متطلبات المستخدم كليا فور توقيع العقد المالي"
      },
      {
        en: "System requirements intentionally contradict user goals to challenge QA engineering teams",
        ar: "تعاند متطلبات النظام أهداف المستخدم عمدا لاختبار فريق الجودة"
      }
    ],
    explanation: {
      en: "Translating understandable high-level user statements into rigorous verifiable system rules bridges business intent and exact implementation.",
      ar: "الربط الدقيق بين لغة العميل (للمصادقة) والمواصفة التفصيلية (للبناء والاختبار) يمنع فجوات التفسير."
    }
  },
  {
    id: "V2-SE-041",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Implicit NFR Discovery",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which team role prevents crucial implicit Non-Functional Requirements (backups, accessibility WCAG, audit logs, GDPR deletion) from being forgotten until launch week?",
      ar: "ما الذي يمنع نسيان المتطلبات غير الوظيفية الضمنية (كالنسخ الاحتياطي، وسهولة الوصول، وسجلات التدقيق، وحذف البيانات) حتى أسبوع الإطلاق؟"
    },
    correct: {
      en: "Use structured elicitation checklists covering security, recovery (RPO/RTO), observability, & privacy",
      ar: "استخدام قوائم فحص مهيكلة تشمل الأمان والتعافي والخصوصية والمراقبة مع القصص الوظيفية"
    },
    distractors: [
      {
        en: "Hoping clients naturally volunteer PostgreSQL indexing strategies and TLS key rotation lifetimes in kickoff calls",
        ar: "انتظار أن يقترح العميل بنفسه استراتيجيات الفهرسة وتدوير مفاتيح التشفير"
      },
      {
        en: "Assuming frameworks automatically ship custom GDPR legal workflows without configuration",
        ar: "افتراض أن أطر البرمجة تطبق سياسات الخصوصية القانونية وحدها تلقائيا"
      },
      {
        en: "Omitting logs and backups purposefully so disk storage bills stay strictly zero in year one",
        ar: "إهمال السجلات والنسخ الاحتياطي عمدا لتوفير تكلفة التخزين في العام الأول"
      }
    ],
    explanation: {
      en: "Customers rarely mention RPO/RTO or audit logs until data disappears; proactive engineering checklists surface them early.",
      ar: "نادرا ما يطلب المستخدم غير التقني متطلبات التدقيق أو زمن الاسترداد، فمسؤولية المهندس استنباطها وطرحها مبكرا."
    }
  },

  // sess-se-req-elicitation-validation (8)
  {
    id: "V2-SE-042",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "Elicitation Techniques",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When digitizing an existing busy hospital clinic workflow, why is Ethnography / Job Shadowing vital IN ADDITION to executive interviews?",
      ar: "عند رقمنة عمل مستشفى أو عيادة مزدحمة، لماذا تعد الملاحظة الميدانية (Shadowing/Ethnography) حيوية بجانب مقابلات المدراء؟"
    },
    correct: {
      en: "Staff use silent workarounds and encounter real bottlenecks often forgotten in conference-room talks",
      ar: "العاملون بالميدان يمارسون حلولا ضمنية ويواجهون عوائق فعلية لا تُذكر في الاجتماعات"
    },
    distractors: [
      {
        en: "Hospital nurses know exact SQL schema normalization rules better than senior backend database architects",
        ar: "الممرضون يعرفون قواعد التطبيع SQL BCNF أدق من مهندسي قواعد البيانات"
      },
      {
        en: "Shadowing deletes legal compliance audits from hospital EHR deployment checklists automatically",
        ar: "الملاحظة الميدانية تلغي متطلبات التدقيق القانوني من إطلاق الأنظمة الطبية"
      },
      {
        en: "Executive interviews never expose project budgets or broad business goals reliably",
        ar: "مقابلات المدراء لا تكشف مطلقا عن الميزانيات أو الأهداف العامة للمؤسسة"
      }
    ],
    explanation: {
      en: "What managers THINK happens differs from actual floor practice; observing real daily work uncovers critical edge cases early.",
      ar: "ما يصفه المدير نظريا يختلف غالبا عن واقع التشغيل اليومي السريع، لذا تكشف الملاحظة المباشرة الاستثناءات الخفية."
    }
  },
  {
    id: "V2-SE-043",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "MoSCoW Prioritization",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In the MoSCoW prioritization framework, what do the four priority tiers represent for a release milestone?",
      ar: "في إطار ترتيب الأولويات MoSCoW، ماذا تمثل الفئات الأربع لأي إصدار محدد؟"
    },
    correct: {
      en: "Must (core), Should (important), Could (nice polish), Won't (out of release)",
      ar: "يجب (أساسي)، ينبغي (مهم وله بديل)، يمكن (تحسين)، لن يُشمل (مؤجل)"
    },
    distractors: [
      {
        en: "Calendar Months, Two-Week Sprints, Peer Code Reviews, and Weekly Builds ordered monotonically by SHA hash",
        ar: "الشهور التقويمية والسباقات ومراجعات الكود والبناءات الأسبوعية مرتبة زمنيا حسب بصمة الإيداع"
      },
      {
        en: "Mandatory Microservices, Optional SQL Joins, Cached CDN Rules, and Windows Drivers",
        ar: "خدمات مصغرة إلزامية وربط SQL اختياري وقواعد كاش وتعريفات نظام"
      },
      {
        en: "Every stakeholder marks 100% of wishlist items as 'Must-have' ensuring infinite overtime",
        ar: "إلزام كل صاحب مصلحة بوسم 100% من رغباته كـ Must-have"
      }
    ],
    explanation: {
      en: "Disciplined MoSCoW avoids labeling everything P0 ('Must' stays <= ~60% capacity) so scope slips cleanly from Could/Should without slipping launch quality.",
      ar: "الانضباط في MoSCoW يبقي الأساسيات (Must) منجزة بموثوقية مع هامش مرن يؤجل الإضافات عند ضغط الوقت دون التضحية بالجودة."
    }
  },
  {
    id: "V2-SE-044",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "Scope Creep Defense",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Three weeks before launch, a stakeholder emails directly asking an engineer to sneak in 'just one tiny custom export dashboard'. How do disciplined teams resist destructive Scope Creep?",
      ar: "قبل الإطلاق بثلاثة أسابيع، يطلب أحد أصحاب المصلحة مباشرة من المبرمج 'إضافة لوحة تصدير صغيرة على الهامش'. كيف تواجه الفرق المحترفة زحف النطاق (Scope Creep)؟"
    },
    correct: {
      en: "Route through Change Control / Backlog Triage, estimate schedule/cost impact, and trade scope or defer",
      ar: "توجيهه لإدارة التغيير وتقدير كلفته الزمنية لمبادلة النطاق أو ترحيله للإصدار التالي"
    },
    distractors: [
      {
        en: "Secretly code unreviewed undocumented changes straight onto production Friday evening bypassing QA",
        ar: "برمجة الطلب خلسة ونشره للإنتاج ليلة الجمعة متجاوزا الاختبارات"
      },
      {
        en: "Flatly ignore all stakeholder feedback forever after kickoff even critical regulatory fixes",
        ar: "رفض جميع طلبات العملاء للأبد بعد الافتتاح حتى التعديلات التنظيمية الحرجة"
      },
      {
        en: "Delete unit tests silently so new unbudgeted features appear finished ahead of deadline",
        ar: "حذف اختبارات الوحدات صمتا لتبدو الميزة غير المجدولة منجزة قبل الموعد"
      }
    ],
    explanation: {
      en: "Saying 'not yet / let's trade off' via transparent triage protects delivery commitments and code stability while respecting stakeholder needs.",
      ar: "العملية المنضبطة لا ترفض التغيير تعنتا، بل تكشف كلفته الحقيقية وتوازن بينه وبين الزمن أو ميزات أخرى."
    }
  },
  {
    id: "V2-SE-045",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Validation",
    subtopic: "Conflict Resolution",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Sales demands Frictionless 1-click guest checkout (no verification), while Fraud Compliance requires verified phone OTP + KYC on high orders. How should Requirements Engineering handle this contradiction?",
      ar: "يطلب قسم المبيعات شراء بضغطة واحدة للضيف بلا تحقق، بينما يفرض الامتثال الأمني رمز OTP وتحقق هوية للطلبات الكبيرة. كيف يعالج مهندس المتطلبات هذا التعارض؟"
    },
    correct: {
      en: "Surface the conflict openly and set risk rules (1-click low risk, OTP high risk)",
      ar: "إبراز التعارض علنا والاتفاق على حد مخاطر (سلاسة تحت سقف، وتحقق فوقه)"
    },
    distractors: [
      {
        en: "Silently implement whichever department manager emailed latest without informing opposing stakeholders",
        ar: "تنفيذ طلب آخر بريد إلكتروني ورد صمتا دون إعلام بقية أصحاب المصلحة بالتعارض الواقع أبدا"
      },
      {
        en: "Implement both contradictory rules on alternating random page refreshes continuously",
        ar: "تطبيق القاعدتين المتناقضتين عشوائيا بالتناوب عند كل تحديث صفحة"
      },
      {
        en: "Remove checkout API endpoints entirely delaying engineering start indefinitely",
        ar: "إلغاء واجهات الدفع كليا وتأجيل التطوير إلى أجل غير مسمى"
      }
    ],
    explanation: {
      en: "Surfacing and reconciling conflicting stakeholder needs BEFORE coding turns contradictory specs into coherent conditional business rules.",
      ar: "كشف التضارب مبكرا والتفاوض على قاعدة موحدة يحمي النظام من الارتباك القانوني أو الهدر التطويري."
    }
  },
  {
    id: "V2-SE-046",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Validation",
    subtopic: "Validation Criteria Checks",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "During a formal Requirements Validation review, which five quality properties must the analyst audit across the full spec set?",
      ar: "خلال مراجعة التحقق من صحة المتطلبات (Requirements Validation)، ما الخصائص الخمس التي يفحصها المحلل عبر المواصفات؟"
    },
    correct: {
      en: "Validity, Consistency, Completeness, Realism (feasible cost/tech), and Verifiability (objectively testable)",
      ar: "الصحة والاتساق والاكتمال والواقعية (القابلية للتنفيذ) والقابلية للاختبار الموضوعي"
    },
    distractors: [
      {
        en: "Word-count inflation, passive ambiguous phrasing, hidden assumptions, untested goals, and proprietary jargon",
        ar: "تضخيم عدد الكلمات، الصياغة الغامضة المجهولة، الافتراضات المخفية، وتجنب الاختبار"
      },
      {
        en: "Color contrast ratios strictly without inspecting error paths, timeout boundaries, or domain rules",
        ar: "تباين الألوان فقط دون فحص حالات الخطأ والمهل وقواعد العمل"
      },
      {
        en: "Single-developer preference rankings replacing customer sign-off completely",
        ar: "ترجيحات مبرمج واحد فقط بدلا من موافقة العميل الفعلية"
      }
    ],
    explanation: {
      en: "Catching missing failure paths (Completeness) or contradictory rules (Consistency) on paper is vastly cheaper than debugging production outages.",
      ar: "فحص هذه الخمس يكتشف التناقضات والنواقص قبل كتابة أي سطر برمجي."
    }
  },
  {
    id: "V2-SE-047",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "Personas & Edge-Case Scenarios",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why are Concrete User Personas + Exception Scenarios (e.g., offline mobile loss mid-payment) crucial alongside 'Happy Path' stories?",
      ar: "لماذا تعد الشخصيات الافتراضية الواقعية وسيناريوهات الاستثناء (مثل انقطاع الشبكة أثناء الدفع) ضرورية بجانب سيناريو النجاح الاعتيادي؟"
    },
    correct: {
      en: "Real race bugs, data loss, and outages hide in failure/edge paths, not ideal happy flows",
      ar: "معظم الأخطاء الخطيرة والسباقات وكوارث الإنتاج تختبئ في مسارات الفشل لا المسار المثالي"
    },
    distractors: [
      {
        en: "Happy flow unit tests refuse compiling cleanly unless paired with UI theme color palettes per role",
        ar: "المسار الاعتيادي لا يترجم أصلا برمجيا إلا عند إرفاق لوحات ألوان الواجهة لكل شخصية مستخدم"
      },
      {
        en: "Exception flows replace database primary keys completely reducing SQL schema design time",
        ar: "تحل تدفقات الاستثناء محل المفاتيح الأساسية في قواعد البيانات"
      },
      {
        en: "Network timeouts never impact financial APIs provided JSON request keys remain lowercase",
        ar: "انقطاع الشبكة لا يؤثر مطلقا على واجهات الدفع ما دامت مفاتيح JSON صغيرة"
      }
    ],
    explanation: {
      en: "Idempotency keys, retries, partial saves, and friendly error recovery only emerge cleanly when requirements examine non-happy flows deliberately.",
      ar: "مفاتيح عدم التكرار والرسائل الواضحة والاسترداد لا تُبنى إلا عند توثيق مسارات الفشل منذ مرحلة المتطلبات."
    }
  },
  {
    id: "V2-SE-048",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "User Stories INVEST",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Agile backlog refinement, what does the INVEST acronym advise for writing strong User Stories?",
      ar: "في تنقيح متطلبات Agile، بماذا يوصي اختصار INVEST عند كتابة قصص المستخدم (User Stories)؟"
    },
    correct: {
      en: "Independent, Negotiable, Valuable, Estimable, Small (fits 1 sprint), Testable",
      ar: "مستقلة، قابلة للتفاوض، قيمة، قابلة للتقدير، صغيرة، وقابلة للاختبار"
    },
    distractors: [
      {
        en: "Infinite, Non-negotiable, Vague, Enormous, Secretive, Technical-only",
        ar: "لا نهائية، غير قابلة للتفاوض، غامضة، ضخمة، سرية، وتقنية بحتة"
      },
      {
        en: "Internal-only, Network-bound, Versioned, Encrypted, Serialized, Typed",
        ar: "داخلية فقط، مربوطة بالشبكة، مرقمة، مشفرة، متسلسلة، ومنمطة"
      },
      {
        en: "Isolated from business goals while omitting all acceptance tests until after rollout",
        ar: "معزولة عن أهداف العمل مع تأجيل اختبارات القبول حتى ما بعد النشر"
      }
    ],
    explanation: {
      en: "An Epic must be sliced down until each story is Small enough to deliver & verify cleanly within a single iteration.",
      ar: "القصة الجيدة توضح (من + ماذا + لماذا) بحجم يتيح إكمالها واختبارها في دورة واحدة دون تعليق."
    }
  },
  {
    id: "V2-SE-049",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "Why Prototyping Aids Discovery",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do low-fidelity Clickable Wireframes / Paper Prototypes dramatically improve requirements discovery over 100-page text documents?",
      ar: "لماذا تحسّن النماذج السلكية التفاعلية (Wireframes/Prototypes) اكتشاف المتطلبات بشكل مذهل مقارنة بوثائق نصية من 100 صفحة؟"
    },
    correct: {
      en: "Concrete mock screens trigger instant 'Wait, we also need X here!' feedback fast",
      ar: "الشاشات الملموسة تستفز المستخدم وتكشف الاحتياجات المنسية ('نحتاج كذا هنا!') خلال دقائق"
    },
    distractors: [
      {
        en: "Interactive Figma wireframes compile automatically into clustered production PostgreSQL schemas",
        ar: "تتحول النماذج الأولية السلكية تلقائيا إلى قواعد بيانات PostgreSQL إنتاجية عالية الاعتمادية"
      },
      {
        en: "Figma frames legally eliminate all GDPR and cybersecurity encryption obligations",
        ar: "تلغي تصاميم Figma قانونيا التزامات الأمان وحماية الخصوصية"
      },
      {
        en: "Text documents require expensive physical router switches to read in browsers",
        ar: "تتطلب الوثائق النصية أجهزة توجيه باهظة الثمن لعرضها"
      }
    ],
    explanation: {
      en: "Visual feedback uncovers implicit workflow assumptions in minutes before weeks of code are spent.",
      ar: "العميل قد لا يستوعب وصفا نصيا، لكنه يلاحظ الفجوات العملية فورا عند رؤية تدفق شاشات حقيقي."
    }
  },

  // unit-se-srs: 16 Qs across 2 sessions (8 + 8)
  {
    id: "V2-SE-050",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "IEEE 830 / 29148 Core Role",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What purpose does the IEEE 830 / ISO/IEC/IEEE 29148 Software Requirements Specification (SRS) standard serve?",
      ar: "ما الدور الذي يخدمه المعيار القياسي IEEE 830 / ISO 29148 لوثيقة مواصفات متطلبات البرمجيات (SRS)؟"
    },
    correct: {
      en: "Lock Scope, Interfaces, Functions & NFR baseline cleanly without dictating code design",
      ar: "مرجعية واضحة للنطاق والواجهات والسلوك وجودة التشغيل دون فرض تفاصيل التنفيذ"
    },
    distractors: [
      {
        en: "Dictate exact C# variable capitalization rules, brace styles, and inline SQL query text syntax strictly",
        ar: "فرض أسلوب تسمية المتغيرات وتنسيق الأقواس وصياغة استعلامات SQL النصية بالتفصيل داخل الكود"
      },
      {
        en: "Replace Git commit logs and automated integration tests inside continuous pipelines",
        ar: "استبدال سجل Git واختبارات التكامل الآلية داخل خطوط التوصيل"
      },
      {
        en: "Force Agile teams never to edit specifications after Sprint 1 starts under any circumstance",
        ar: "منع فرق Agile من تعديل المواصفات نهائيا بعد بدء السبرنت الأول"
      }
    ],
    explanation: {
      en: "An SRS captures complete verifiable external behavior and boundaries as a single source of truth between client, architecture, dev, and QA.",
      ar: "توفر وثيقة SRS مرجعا موحدا دقيقا يتوافق عليه العميل والمطور وفريق الجودة بشأن السلوك الخارجي والقيود."
    }
  },
  {
    id: "V2-SE-051",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "SRS Major Sections",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In standard IEEE SRS structure, what belongs in Section 2 (Overall Description) vs Section 3 (Specific Requirements)?",
      ar: "في البنية القياسية لوثيقة SRS، ما الذي يوضع في القسم الثاني (الوصف العام) مقابل القسم الثالث (المتطلبات التفصيلية)؟"
    },
    correct: {
      en: "Sec 2 maps context (users, constraints); Sec 3 lists numbered testable requirements",
      ar: "القسم 2 يشرح السياق والقيود؛ والقسم 3 يضم المتطلبات المرقمة القابلة للاختبار"
    },
    distractors: [
      {
        en: "Section 2 stores compiled Dockerfiles; Section 3 prints corporate office staff desk telephone extensions",
        ar: "القسم 2 يضم ملفات Docker المجمعة، والقسم 3 يسرد أرقام هواتف مكاتب الموظفين والعملاء"
      },
      {
        en: "Section 3 summarizes rough vague ideas while Section 2 holds automated C++ unit assertions",
        ar: "القسم 3 يلخص أفكارا عائمة بينما يضم القسم 2 شيفرات اختبارات C++"
      },
      {
        en: "Section 2 covers hardware wiring pins solely while Section 3 covers company HR vacations",
        ar: "القسم 2 يغطي دبابيس العتاد فقط والقسم 3 يغطي إجازات الموارد البشرية"
      }
    ],
    explanation: {
      en: "Structure cleanly flows from Purpose & Glossary (Sec 1) -> Context & Constraints (Sec 2) -> Precise Numbered Verifiable Requirements (Sec 3).",
      ar: "يتدرج المستند من التعريف والمصطلحات ثم السياق العام والقيود وأخيرا المتطلبات المرقمة الدقيقة للتنفيذ والاختبار."
    }
  },
  {
    id: "V2-SE-052",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "Unambiguous & Modifiable IDs",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why should every individual requirement in an SRS have a unique stable immutable ID (e.g., `REQ-AUTH-004`) instead of relying solely on Section numbers (`3.2.1`)?",
      ar: "لماذا يجب منح كل متطلب في وثيقة SRS معرفا فريدا ثابتا (مثل `REQ-AUTH-004`) بدلا من الاعتماد على ترقيم الفقرات (`3.2.1`) فقط؟"
    },
    correct: {
      en: "Adding a line shifts `3.2.1 -> 3.2.2` breaking links; `REQ-AUTH-004` stays stable",
      ar: "إضافة فقرة يزيح الأرقام فيكسر مراجع الاختبار؛ بخلاف المعرف المستقر `REQ-AUTH-004`"
    },
    distractors: [
      {
        en: "Standard word processors crash silently once nested decimal outline bullets exceed depth level two",
        ar: "تنهار برامج تحرير النصوص وتفشل في الحفظ متى تجاوز الترقيم العشري المتداخل مستويين"
      },
      {
        en: "Databases import `REQ-` prefixed strings straight as live authentication middleware tables",
        ar: "تستورد قواعد البيانات السلاسل البادئة بـ `REQ-` مباشرة كجداول مصادقة"
      },
      {
        en: "Stable IDs allow developers to ignore acceptance tests whenever scope requirements change",
        ar: "المعرفات الثابتة تتيح للمبرمجين تجاهل اختبارات القبول عند تغيير النطاق"
      }
    ],
    explanation: {
      en: "Stable Requirement IDs preserve traceability links cleanly across tests, commits, and tickets throughout the life of the system.",
      ar: "ثبات المعرف يضمن عدم انقطاع سلاسل التتبع إلى الاختبارات والرمز المصدري مهما اعيد ترتيب الوثيقة."
    }
  },
  {
    id: "V2-SE-053",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "Design Bias Anti-Pattern",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Spot the SRS error: 'REQ-012: The system shall cache quiz lookups in a Redis v7 cluster running a Red-Black binary heap every 30s.' Why is this problematic unless imposed by infrastructure policy?",
      ar: "اكتشف الخطأ في المتطلب التالي: 'REQ-012: يجب أن يخزن النظام الاختبارات مؤقتا في عنقود Redis v7 عبر كومة ثنائية حمراء-سوداء كل 30 ثانية.' لمَ يعد ذلك إشكاليا ما لم يكن قيدا مفروضا؟"
    },
    correct: {
      en: "Over-constrains internal HOW design in an SRS instead of WHAT latency/behavior",
      ar: "يقيد تفاصيل التصميم الداخلي (كيف) في المواصفات بدلا من الأداء والسلوك (ماذا)"
    },
    distractors: [
      {
        en: "Distributed Redis caches synchronously drop stored keys upon every TCP keepalive probe on port 6379",
        ar: "ذاكرة Redis الموزعة تمسح مفاتيحها المخزنة تزامنيا عند كل نبضة فحص اتصال على المنفذ 6379"
      },
      {
        en: "SRS guidelines prohibit mentioning numbers such as 30 seconds in timing constraints",
        ar: "تمنع قواعد SRS ذكر أرقام مثل 30 ثانية في مواصفات التوقيت"
      },
      {
        en: "SRS requirements must describe JavaScript browser syntax rather than server performance targets",
        ar: "يجب أن تصف متطلبات SRS صياغة JavaScript للمتصفح بدلا من أهداف أداء الخادم"
      }
    ],
    explanation: {
      en: "State the requirement goal (e.g., `p95 lookup <= 50ms`, freshness lag `<= 30s`); let architects choose in-memory vs Redis vs CDN freely.",
      ar: "وصف الأداء وتأخر التحديث المطلوب يترك للمعماري حرية اختيار التقنية الأنسب دون تقييد مبكر."
    }
  },
  {
    id: "V2-SE-054",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "External Interfaces (EI)",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What concrete boundaries should the 'External Interface Requirements' section of an SRS specify clearly?",
      ar: "ما الحدود العملية التي يجب أن يحددها قسم 'متطلبات الواجهات الخارجية' (External Interfaces) في وثيقة SRS بوضوح؟"
    },
    correct: {
      en: "UI accessibility/RTL, hardware, external APIs/webhooks, & protocols",
      ar: "واجهات المستخدم/RTL والعتاد وواجهات API الخارجية والبروتوكولات"
    },
    distractors: [
      {
        en: "Private helper method local argument names hidden deep inside internal domain implementation entities",
        ar: "أسماء المتغيرات المحلية ومعاملات الدوال الخاصة المختبئة داخل تفاصيل الكيانات الداخلية للمشروع"
      },
      {
        en: "Individual keyboard switch manufacturing dates on QA tester laptops",
        ar: "تواريخ تصنيع مفاتيح لوحات المفاتيح على أجهزة المختبرين"
      },
      {
        en: "Unvalidated vague aspirations saying 'integrate smoothly with future tools someday'",
        ar: "عبارات عامة مبهمة مثل 'التكامل بسلاسة مع أدوات المستقبل يوما ما'"
      }
    ],
    explanation: {
      en: "Integration surprises destroy timelines; specifying external gateways, payload limits, error codes, and UI language/RTL boundaries prevents late chaos.",
      ar: "تفصيل حدود التفاعل مع العالم الخارجي والخدمات واللغات منذ البداية يمنع مفاجآت التكامل المكلفة."
    }
  },
  {
    id: "V2-SE-055",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "TBDs and Open Questions",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What does a disciplined engineering team do if an SRS legitimately still contains unresolved `[TBD]` placeholders before implementation?",
      ar: "ماذا يفعل الفريق الهندسي المنضبط إذا احتوت وثيقة SRS مؤقتا على نقاط غير محسومة `[TBD]` قبل التنفيذ؟"
    },
    correct: {
      en: "Assign owner, deadline & impact per TBD, blocking build approval until resolved",
      ar: "تسجيل كل TBD بمسؤول وموعد وأثر، ومنع اعتماد البناء المتأثر به قبل حسمه رسميا"
    },
    distractors: [
      {
        en: "Allow frontend and backend programmers to pick conflicting undocumented private assumptions silently",
        ar: "ترك مبرمجي الواجهة والخادم يختار كل منهما افتراضا متناقضا منفصلا بصمت دون مراجعة"
      },
      {
        en: "Ship `[TBD]` sections unaltered straight into customer database SQL constraints",
        ar: "ترحيل بنود `[TBD]` كما هي مباشرة إلى قيود قاعدة بيانات العملاء"
      },
      {
        en: "Delete TBD sections quietly right before stakeholder sign-off to make counts look complete",
        ar: "حذف بنود `[TBD]` خلسة قبل التوقيع كي تبدو الوثيقة مكتملة ظاهريا"
      }
    ],
    explanation: {
      en: "A tracked open TBD is honest and manageable; hidden unvoiced guesses across engineers cause subtle mismatched bugs.",
      ar: "الاعتراف الواضح بالثغرات مع تعيين مسؤول وموعد لإغلاقها يمنع البناء على رمال متحركة."
    }
  },
  {
    id: "V2-SE-056",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "Shall vs Should Language",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In formal SRS authoring (RFC 2119 / IEEE conventions), how are 'SHALL', 'SHOULD', and 'MAY' differentiated cleanly?",
      ar: "في صياغة مواصفات SRS الرسمية (وفق أعراف IEEE و RFC 2119)، كيف يُفرّق بدقة بين SHALL و SHOULD و MAY؟"
    },
    correct: {
      en: "`SHALL` is mandatory; `SHOULD` is recommended unless justified; `MAY` signals optional permission",
      ar: "`SHALL` إلزامية قاطعة؛ و `SHOULD` توصية قوية؛ و `MAY` خيار مسموح عند الحاجة"
    },
    distractors: [
      {
        en: "`SHALL` indicates future wishful wishlist features while `MAY` enforces critical security bans",
        ar: "`SHALL` تشير لأمنيات مستقبلية بينما تفرض `MAY` الحظر الأمني الإلزامي"
      },
      {
        en: "All three words are stylistic synonyms used interchangeably purely for prose variety",
        ar: "الكلمات الثلاث مترادفات أسلوبية متطابقة المعنى تماما للتنويع النصي فقط"
      },
      {
        en: "`SHOULD` forces database rollback errors whereas `SHALL` logs informational debug traces",
        ar: "`SHOULD` تطلق أخطاء تراجع القاعدة بينما تسجل `SHALL` ملاحظات التتبع"
      }
    ],
    explanation: {
      en: "Using unambiguous modal verbs prevents legal/QA ambiguity over whether an encryption rule or timeout limit is mandatory.",
      ar: "توحيد دلالة الأفعال الإلزامية يمنع الجدل بين المطورين والعميل والمختبرين حول الإلزامية."
    }
  },
  {
    id: "V2-SE-057",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "SRS Audience Multiplicity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Who are the four main engineering & business audiences actively consuming a high-quality SRS?",
      ar: "من هم الجمهور الأربعة الرئيسيون الذين يستخدمون وثيقة SRS عالية الجودة فعليا؟"
    },
    correct: {
      en: "Clients (scope), Devs (architecture), QA (tests), and Maintainers (history)",
      ar: "العملاء للنطاق، المطورون للتصميم، QA للاختبار، والصيانة لفهم القصد"
    },
    distractors: [
      {
        en: "Hardware CPU instruction schedulers, internet DNS root servers, Linux kernel bootloaders, and GPU drivers",
        ar: "مجدولات تعليمات المعالج وخوادم أسماء DNS الجذرية ومحمل إقلاع نواة النظام وتعريفات بطاقة العرض"
      },
      {
        en: "Only external legal lawyers after project termination without involving programmers",
        ar: "المحامون الخارجيون بعد فشل المشروع فقط دون إشراك المبرمجين"
      },
      {
        en: "End users browsing public documentation help articles on mobile phones",
        ar: "المستخدمون النهائيون المتصفحون لصفحة الأسئلة الشائعة فقط"
      }
    ],
    explanation: {
      en: "Because product owners, architects, testers, and future maintainers all rely on it, clarity + precision + structured organization matter deeply.",
      ar: "تعدد الجهات المستفيدة يفسر ضرورة التوازن بين وضوح لغة الأعمال ودقة التفصيل القابل للاختبار."
    }
  },

  // sess-se-srs-traceability-criteria (8)
  {
    id: "V2-SE-058",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Traceability Matrix RTM",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What concrete engineering risks does a Requirements Traceability Matrix (RTM) expose across `Requirement -> Design/Code -> Test Case` links?",
      ar: "ما المخاطر الهندسية الملموسة التي تكشفها مصفوفة تتبع المتطلبات (RTM) عبر روابط `المتطلب -> التصميم/الكود -> حالة الاختبار`؟"
    },
    correct: {
      en: "Spots forward gaps (untested specs), backward orphans (gold-plated unrequested code), and edit blast radius",
      ar: "كشف الفجوات غير المختبرة والأكواد الزائدة بلا متطلب وتقدير أثر أي تعديل"
    },
    distractors: [
      {
        en: "Measuring physical hard drive platter rotation speeds during database index sorting",
        ar: "قياس سرعة دوران الأقراص الصلبة أثناء فرز فهارس القاعدة"
      },
      {
        en: "Computing floating-point GPU vertex shaders automatically across mobile render engines",
        ar: "حساب مظللات الرسوميات تلقائيا عبر محركات الهواتف"
      },
      {
        en: "Replacing peer code reviews with automated email word-count alerts inside project management tools",
        ar: "استبدال مراجعات الكود بتنبيهات عدّ الكلمات في البريد الإلكتروني"
      }
    ],
    explanation: {
      en: "Bi-directional traceability proves every requirement is tested and implemented, and shows exactly which tests/modules need re-verification if REQ-14 changes.",
      ar: "التتبع ثنائي الاتجاه يضمن تغطية كل متطلب باختبار ويمنع الكود اليتيم غير المطلوب، ويسرع حصر الأثر عند التعديل."
    }
  },
  {
    id: "V2-SE-059",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Gherkin Given-When-Then",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What makes Behavior-Driven Acceptance Criteria in `Given / When / Then` format so effective for engineers and QA?",
      ar: "ما الذي يجعل صياغة معايير القبول بصيغة `Given / When / Then` (Gherkin) فعالة للغاية للمطورين وفريق الجودة؟"
    },
    correct: {
      en: "Pairs Given state, When action, and Then outcomes cleanly to guide automated tests",
      ar: "تربط الشروط Given والحدث When والنتيجة Then فتحول المتطلب مباشرة لاختبار آلي"
    },
    distractors: [
      {
        en: "Automatically compiles natural English acceptance bullets straight into bare-metal CPU binary logic",
        ar: "تحول الجمل الإنجليزية مباشرة إلى شيفرة آلة تنفيذية كاملة دون الحاجة لبرمجة خادم أو قواعد"
      },
      {
        en: "It omits failure states so engineers focus strictly on optimistic positive test cases only",
        ar: "تستبعد حالات الخطأ ليركز المطورون على مسار النجاح فقط"
      },
      {
        en: "It hides business thresholds inside nested regular expressions readable solely by compilers",
        ar: "تخفي حدود العمل داخل تعابير نمطية معقدة لا يقرؤها البشر"
      }
    ],
    explanation: {
      en: "Example: 'Given Session 1 is NOT passed, When Learner visits Session 2, Then API returns 403 SESSION_LOCKED and UI shows the lock banner.' Zero ambiguity!",
      ar: "تلك الصيغة تربط الحالة والمدخل والنتيجة بدقة تجعل المختبر والمطور متفقين تماما على معنى 'منجز بنجاح'."
    }
  },
  {
    id: "V2-SE-060",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "SRS Ambiguity Detection",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Detect the ambiguity defect in: 'The admin table exports CSV logs only after the manager or supervisor approves old rows.' Why must this be rewritten?",
      ar: "اكتشف الغموض في: 'يصدر جدول المدير سجلات CSV فقط بعد موافقة المدير أو المشرف على الصفوف القديمة.' لمَ يجب إعادة صياغتها؟"
    },
    correct: {
      en: "'Old rows' lacks a cutoff age, and 'admin' vs 'manager/supervisor' stays ambiguous",
      ar: "'الصفوف القديمة' بلا حد أيام، وعبارة 'المدير أو المشرف' تترك الدور غامضا"
    },
    distractors: [
      {
        en: "Standard RFC CSV exports cannot represent uppercase English characters or ISO timestamp dates inside files",
        ar: "صيغة CSV المعيارية لا تقبل حفظ الأحرف الإنجليزية الكبيرة أو التواريخ القياسية داخل الجداول"
      },
      {
        en: "Requirements must never clarify which user role is authorized to trigger data exports",
        ar: "ينبغي ألا تحدد المتطلبات مطلقا أي دور وظيفي يملك صلاحية التصدير"
      },
      {
        en: "Mentioning 'CSV' violates HTTP transport protocols for encrypted enterprise downloads",
        ar: "ذكر 'CSV' يخالف بروتوكولات نقل HTTP للملفات المشفرة"
      }
    ],
    explanation: {
      en: "Fuzzy words ('old', 'fast', 'intuitive', 'etc.', 'all reasonable cases') fail testability; replace with quantified thresholds and exact RBAC roles.",
      ar: "الصفات النسبية ('قديما'، 'مناسبا'، 'سريعا'، 'إلخ') تعد ألغاما في المواصفات ويجب استبدالها بحدود دقيقة وأدوار صريحة."
    }
  },
  {
    id: "V2-SE-061",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Gold Plating Anti-Pattern",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is 'Gold Plating' in software delivery, and why does it hurt engineering teams?",
      ar: "ما المقصود بـ 'الطلاء بالذهب / التذهيب' (Gold Plating) في تسليم البرمجيات، ولماذا يضر بالفرق الهندسية؟"
    },
    correct: {
      en: "Devs add unrequested features outside specs, burning time and adding maintenance risk",
      ar: "إضافة المطورين ميزات لم يطلبها العميل أو تعقيدا زائدا خارج المواصفة مبددين الوقت والأمان"
    },
    distractors: [
      {
        en: "Authoring comprehensive regression unit checks validating explicit boundary contracts requested by QA",
        ar: "كتابة اختبارات تراجع آلية شاملة تغطي جميع الشروط الحدية الدقيقة المطلوبة من فريق ضمان الجودة"
      },
      {
        en: "Encrypting database password hashes using industry-standard Argon2id instead of plaintext MD5",
        ar: "تشفير كلمات المرور بمعيار Argon2id بدلا من تخزينها بنص مكشوف"
      },
      {
        en: "Running automated accessibility and RTL checks before releasing bilingual UI updates",
        ar: "إجراء فحوصات إتاحة الوصول ودعم RTL قبل إطلاق تحديثات الواجهة"
      }
    ],
    explanation: {
      en: "Unlike clean engineering quality (tests, security, refactoring inside existing scope), Gold Plating builds unasked-for product scope at negative ROI.",
      ar: "الاهتمام بالأمان والنظافة والاختبارات واجب هندسي؛ أما التذهيب فهو اختراع ميزات تسويقية غير مطلوبة على حساب الوقت والاستقرار."
    }
  },
  {
    id: "V2-SE-062",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Verifiable Timeout Criterion",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which rewrite transforms 'The system should handle session locking nicely' into a valid testable Acceptance Criterion?",
      ar: "أي صياغة تحوّل الجملة 'ينبغي أن يتعامل النظام مع قفل الجلسات بلطف' إلى معيار قبول صحيح وقابل للاختبار؟"
    },
    correct: {
      en: "'GET /sessions/{N+1} before passing N returns 403 SESSION_LOCKED & lock UI'",
      ar: "'طلب GET /sessions/{N+1} قبل اجتياز N يعيد 403 SESSION_LOCKED ويعرض القفل'"
    },
    distractors: [
      {
        en: "'Unlocking curriculum sessions should feel genuinely encouraging and snappy on modern student browsers'",
        ar: "'ينبغي أن تبدو شاشات فتح الجلسات مشجعة وسريعة التجاوب بصريا على مختلف الحواسيب الحديثة'"
      },
      {
        en: "'The database uses nicely formatted IDs so sections store strings cleanly somehow'",
        ar: "'تستخدم قاعدة البيانات معرفات لطيفة التنسيق لحفظ الأقسام بسلاسة'"
      },
      {
        en: "'Learners usually prefer friendly dialogs unless backend timeouts happen occasionally'",
        ar: "'يفضل المتعلمون عادة نوافذ ودودة ما لم تحدث مهلات خادم أحيانا'"
      }
    ],
    explanation: {
      en: "Observable inputs, HTTP status/error code, and explicit UI state make verification deterministic and automatable.",
      ar: "تحديد المدخل والحالة ورمز الخطأ وسلوك الواجهة المتوقع يجعل التحقق حاسما وقابلا للأتمتة."
    }
  },
  {
    id: "V2-SE-063",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Negative Requirements",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why must a thorough SRS explicitly list Negative Requirements / Non-Goals ('The system SHALL NOT...') alongside positive capabilities?",
      ar: "لماذا ينبغي لوثيقة SRS المتقنة أن تدرج صراحة المتطلبات السلبية / ما هو خارج النطاق ('SHALL NOT / Out of Scope') بجانب الميزات الإيجابية؟"
    },
    correct: {
      en: "Prevent security leaks and clarify strict out-of-scope boundaries up front",
      ar: "تمنع أخطاء الأمان الخطيرة كتسريب الأسرار وتوضح الحدود المستبعدة من نطاق المشروع"
    },
    distractors: [
      {
        en: "Negative constraints forbid automated QA unit suites from asserting boolean `false` fail checks",
        ar: "تمنع المتطلبات السلبية أطر الاختبار الآلية من إرجاع قيمة منطقية خاطئة `false` عند الإخفاق"
      },
      {
        en: "They shorten total binary file size by compiling `if (!valid)` branches out of servers",
        ar: "تقلص حجم الملف التنفيذي بإزالة شروط التحقق من الشيفرة"
      },
      {
        en: "They prevent teams from listing any external dependencies inside `package.json`",
        ar: "تمنع الفرق من إدراج أي حزم خارجية داخل ملف الاعتماديات"
      }
    ],
    explanation: {
      en: "Explicit boundaries like 'SuperAdmin preview SHALL NOT mutate learner subscription rows' guard security invariants explicitly.",
      ar: "تحديد الممنوعات والحدود الصريحة يمنع السهو الأمني وسوء الفهم حول الميزات غير المشمولة."
    }
  },
  {
    id: "V2-SE-064",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Atomic Single-Requirement Rule",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why should compound paragraphs bundling five unrelated rules into one `REQ-09` item be split into atomic singular requirements?",
      ar: "لماذا يجب تفكيك الفقرة المركبة التي تدمج خمس قواعد مختلفة في بند واحد `REQ-09` إلى متطلبات ذرية مفردة؟"
    },
    correct: {
      en: "Each rule holds its own owner, priority, release target, and RTM test status",
      ar: "لكل قاعدة أولوية ومسؤول وتوقيت إطلاق وحالة اختبار مستقلة بمصفوفة التتبع"
    },
    distractors: [
      {
        en: "Modern Markdown parsers fail to render ordered lists exceeding three numeric words per bullet clause",
        ar: "ترفض محركات Markdown تقنيا عرض نقاط القوائم المتسلسلة التي تتجاوز ثلاث كلمات في كل بند"
      },
      {
        en: "Splitting paragraphs lets teams avoid reviewing non-functional latency criteria entirely",
        ar: "تفكيك الفقرات يتيح للفرق تجنب مراجعة معايير الأداء نهائيا"
      },
      {
        en: "Databases forbid columns storing more than one sentence per specification table row",
        ar: "تمنع قواعد البيانات تخزين أكثر من جملة واحدة في كل صف جدول"
      }
    ],
    explanation: {
      en: "If 4 sub-rules pass and 1 fails, a giant bundled requirement hides whether `REQ-09` passed or failed and blocks fine prioritization.",
      ar: "دمج عدة قواعد في بند واحد يربك حالة النجاح الجزئي؛ أما الذرية فتمنح كل قاعدة هويتها واختبارها المستقل."
    }
  },
  {
    id: "V2-SE-065",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Change Impact Analysis",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Mid-project, regulation updates password expiration policy in `REQ-SEC-012`. Which benefit of maintaining traceability links pays off immediately?",
      ar: "في منتصف المشروع تغيرت لائحة انتهاء صلاحية كلمات المرور في `REQ-SEC-012`. ما الفائدة الفورية لوجود روابط التتبع (Traceability)؟"
    },
    correct: {
      en: "Impact Analysis maps affected APIs, DB migrations, UI screens, and tests in minutes without misses",
      ar: "تحليل الأثر يحدد فورا كل API وتهجير وشاشة واختبار متأثرين كي لا يُنسى أي جزء"
    },
    distractors: [
      {
        en: "Traceability automatically writes valid SQL update scripts without human review",
        ar: "يكتب التتبع تلقائيا سكربتات تحديث SQL صالحة دون مراجعة بشرية"
      },
      {
        en: "Traceability reverts user accounts cleanly backward across Git commit snapshots without code changes",
        ar: "يرجع التتبع حسابات المستخدمين للخلف عبر Git دون تعديل الكود"
      },
      {
        en: "It exempts updated security code from running automated regression pipelines",
        ar: "يعفي الشيفرة الأمنية المحدثة من تشغيل اختبارات التراجع الآلية"
      }
    ],
    explanation: {
      en: "Without traceability, changing a core rule leaves stale tests, forgotten frontend validations, or outdated API docs behind.",
      ar: "التتبع يمنع التعديل الجزئي الأعمى ويضمن تحديث الكود والتوثيق والاختبار معا."
    }
  },

  // unit-se-uml-modeling: 15 Qs across 3 sessions (5 + 5 + 5)
  {
    id: "V2-SE-066",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Composition vs Aggregation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a UML Class Diagram, what ownership semantics differentiate a Filled Black Diamond (Composition) from a Hollow White Diamond (Aggregation)?",
      ar: "في مخطط الأصناف UML، ما دلالة الملكية التي تفرق المعين الأسود المملوء (Composition) عن المعين الأبيض المفرغ (Aggregation)؟"
    },
    correct: {
      en: "Composition owns part lifetime exclusively (Order -> Items); Aggregation shares independent parts (Dept -> Prof)",
      ar: "التكوين ملكية حياة حصرية (حذف الكل يحذف الأجزاء)، والتجميع مشاركة لأجزاء مستقلة"
    },
    distractors: [
      {
        en: "Hollow diamonds force runtime garbage collection whereas filled diamonds disable constructors completely",
        ar: "المعين المفرغ يفرض جمع القمامة بينما المملوء يمنع وجود البوانئ"
      },
      {
        en: "Filled diamonds depict Interface Inheritance while hollow diamonds depict SQL primary keys solely",
        ar: "المعين المملوء يمثل وراثة الواجهات بينما المفرغ يمثل المفاتيح الأساسية"
      },
      {
        en: "Both diamonds enforce asynchronous RPC over HTTP between separate cloud servers",
        ar: "كلا المعينين يفرض استدعاءات RPC غير متزامنة عبر الشبكة"
      }
    ],
    explanation: {
      en: "If a `Unit` is deleted, its `UnitSessions` and `Sections` make no sense standalone (Composition); if a `Playgroup` disbands, `Students` still exist (Aggregation).",
      ar: "أسئلة الاختبار والمقابلة تركز دائما على ارتباط دورة الحياة: هل يموت الجزء بفناء الكل (Composition) أم يستقل عنه (Aggregation)؟"
    }
  },
  {
    id: "V2-SE-067",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Generalization vs Realization",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In UML notation, how do Generalization (`IS-A` class inheritance) and Realization (implementing an Interface) differ visually?",
      ar: "في ترميز UML، كيف يختلف سهم التعميم/الوراثة (Generalization) عن سهم تحقيق الواجهة (Realization) بصريا؟"
    },
    correct: {
      en: "Generalization uses a SOLID line + hollow triangle; Realization uses a DASHED line + hollow triangle",
      ar: "الوراثة بخط متصل ومثلث مفرغ نحو الأب؛ والتحقيق بخط متقطع ومثلث مفرغ نحو الواجهة"
    },
    distractors: [
      {
        en: "Realization draws an open diamond while Generalization draws two parallel wavy arrows",
        ar: "التحقيق يُرسم بمعين مفتوح والوراثة بسهمين متوازيين متموجين"
      },
      {
        en: "Generalization uses dashed open arrows strictly while Realization uses thick dotted lines without heads",
        ar: "الوراثة تستخدم خطا متقطعا بسهم مفتوح والتحقيق خطا منقطا بلا رأس"
      },
      {
        en: "UML forbids drawing interfaces completely so both use plain undirected straight lines",
        ar: "يمنع UML رسم الواجهات تماما فيستعملان خطا مستقيما بلا رأس"
      }
    ],
    explanation: {
      en: "Remember: Hollow Triangle = subtype relationship (solid = extends concrete/abstract class, dashed = implements interface contract); simple dashed open arrow = Dependency (`uses-a`).",
      ar: "المثلث المفرغ يعني علاقة نوعية (متصل = extends، متقطع = implements)، والسهم المفتوح المتقطع يعني اعتمادا مؤقتا (Dependency)."
    }
  },
  {
    id: "V2-SE-068",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Visibility & Multiplicity",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a UML Class box attribute/method signature like `- balance: decimal` vs `+ deposit(amt: decimal): void`, what do `-`, `+`, `#` and `1..*` signify?",
      ar: "في صندوق الصنف في UML مثل `- balance: decimal` و `+ deposit(): void`، علامَ تدل رموز `-` و `+` و `#` وتعددية `1..*`؟"
    },
    correct: {
      en: "`-` private, `+` public, `#` protected; multiplicity `1..*` requires one or more related instances",
      ar: "`-` خاص، `+` عام، `#` محمي؛ والتعددية `1..*` تعني ارتباط كائن واحد على الأقل دائما"
    },
    distractors: [
      {
        en: "`-` subtracts fields dynamically at runtime whereas `+` appends integers to foreign tables",
        ar: "`-` يطرح الحقول وقت التشغيل بينما يجمع `+` الأعداد مع جداول أخرى"
      },
      {
        en: "`#` forbids subclasses from accessing fields while `1..*` limits lists strictly to one optional element",
        ar: "`#` تمنع الأصناف الفرعية من الوصول بينما تقيد `1..*` القائمة بعنصر وحيد اختياري"
      },
      {
        en: "`+` marks deprecated functions slated for removal while `0..1` forces infinite collection sizes",
        ar: "`+` تشير لدوال مهجورة ستحذف بينما تعني `0..1` مجموعات لا نهائية"
      }
    ],
    explanation: {
      en: "Visibility symbols (`+` public, `-` private, `#` protected, `~` package) and multiplicities (`1`, `0..1`, `0..*`, `1..*`) make domain cardinality explicit.",
      ar: "هذه الرموز القياسية توثق التغليف (Encapsulation) وقواعد التعدد الإلزامية قبل كتابة مخطط SQL والأصناف."
    }
  },
  {
    id: "V2-SE-069",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Component Diagram Connectors",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a UML Component Diagram, what does the 'Ball-and-Socket' (`o` lollipop + `(` socket) connector model between two subsystems?",
      ar: "في مخطط المكونات (Component Diagram)، ماذا تمثل وصلة 'الكرة والمقبس' (Lollipop `o` + Socket `(`) بين نظامين فرعيين؟"
    },
    correct: {
      en: "Provided Interface (ball) snapped to Required Interface (socket) decoupling callers",
      ar: "واجهة مقدمة (كرة المزود) تتصل بواجهة مطلوبة (مقبس المستهلك) لفك الاقتران"
    },
    distractors: [
      {
        en: "Physical high-voltage power sockets mounted inside datacenter backup UPS rack battery assemblies",
        ar: "قوابس ومقابس الكهرباء المادية المثبتة داخل بطاريات خزائن الخوادم في مراكز البيانات"
      },
      {
        en: "An inheritance hierarchy converting microservices automatically into one monolithic binary file",
        ar: "تسلسل وراثة يحول الخدمات المصغرة إلى ملف واحد مترابط"
      },
      {
        en: "Direct raw memory pointer sharing bypassing TCP/HTTP serialization across networks",
        ar: "مشاركة مؤشرات الذاكرة الخام مباشرة عبر الشبكة دون تحويل البيانات"
      }
    ],
    explanation: {
      en: "Components wire through explicit Provided/Required contracts so implementations (e.g., Stripe vs PayPal adapter) stay independently replaceable.",
      ar: "تمثل العقود بين المكونات البرمجية الكبيرة كالمكتبات والخدمات لتأكيد استقلالية التنفيذ خلف واجهة مستقرة."
    }
  },
  {
    id: "V2-SE-070",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Class vs Object Diagram",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a UML Class Diagram differ in abstraction level from an Object Diagram?",
      ar: "كيف يختلف مخطط الأصناف (Class Diagram) في مستوى التجريد عن مخطط الكائنات (Object Diagram)؟"
    },
    correct: {
      en: "Class Diagrams model static blueprints; Object Diagrams show live instant snapshots",
      ar: "مخطط الأصناف يصف القوالب الساكنة، ومخطط الكائنات يلتقط مثيلات حية بلحظة زمنية"
    },
    distractors: [
      {
        en: "Object Diagrams apply exclusively to non-OO assembly kernels whereas Class Diagrams inspect SQL triggers",
        ar: "مخططات الكائنات تنطبق حصرا على لغات التجميع بينما تفحص مخططات الأصناف مشغلات قواعد SQL"
      },
      {
        en: "Class Diagrams trace exact network microsecond timing latency across server clusters",
        ar: "تتبع مخططات الأصناف زمن استجابة الشبكة بالميكروثانية عبر الخوادم"
      },
      {
        en: "Object Diagrams compile binary methods without allocating heap instances dynamically",
        ar: "تترجم مخططات الكائنات الدوال دون حجز كائنات في الذاكرة"
      }
    ],
    explanation: {
      en: "Think blueprint (Class: `User` + `Order`) vs concrete debug trace (`ali: User` linked to `ord91: Order`) verifying whether complex recursive graphs make sense.",
      ar: "مخطط الكائنات أداة اختبار ذهنية مفيدة جدا للتحقق من حالات معقدة لمخطط الأصناف عبر أمثلة حقيقية ملموسة."
    }
  },

  // sess-se-uml-usecase-activity (5)
  {
    id: "V2-SE-071",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "<<include>> vs <<extend>>",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a UML Use Case diagram, distinguish `<<include>>` from `<<extend>>` arrows accurately.",
      ar: "في مخطط حالات الاستخدام (Use Case Diagram)، فرّق بدقة بين علاقة `<<include>>` وعلاقة `<<extend>>`."
    },
    correct: {
      en: "`Base --<<include>>--> Sub` always executes Sub; `Ext --<<extend>>--> Base` adds optional conditional flow",
      ar: "`<<include>>` إلزامية من الأساسي للفرعي دائما؛ و `<<extend>>` اختيارية مشروطة نحو الأساسي"
    },
    distractors: [
      {
        en: "`<<extend>>` points strictly from Base into mandatory sub-flows while `<<include>>` models rare errors",
        ar: "تتجه `<<extend>>` من الأساسي إلى الخطوات الإلزامية بينما تصف `<<include>>` الأخطاء النادرة"
      },
      {
        en: "Both arrows depict Java class inheritance between database SQL entity tables solely",
        ar: "يمثل السهمان وراثة الأصناف في Java بين جداول قاعدة البيانات فقط"
      },
      {
        en: "`<<include>>` executes asynchronously only when end users cancel payments mid-checkout",
        ar: "تعمل `<<include>>` غير متزامنة فقط إذا ألغى المستخدم الدفع"
      }
    ],
    explanation: {
      en: "Note arrow direction carefully! Base -> `<<include>>` -> Authenticate (always required). ApplyCoupon -> `<<extend>>` -> Checkout (optional extension).",
      ar: "انتبه لاتجاه السهم: `<<include>>` يتجه من الاستخدام الأساسي نحو المشترك الإلزامي، أما `<<extend>>` فيتجه من الإضافي الاختياري نحو الأساسي!"
    }
  },
  {
    id: "V2-SE-072",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "System Boundary & Actors",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Inside a Use Case Diagram, can an 'Actor' represent an external Stripe Payment Gateway or scheduled Timer Clock rather than only a human person?",
      ar: "في مخطط حالات الاستخدام، هل يمكن أن يكون 'الفاعل' (Actor) بوابة دفع خارجية مثل Stripe أو مؤقتا زمنيا بدلا من إنسان فقط؟"
    },
    correct: {
      en: "Yes: Actors represent any external user role, third-party API, or timer outside System Boundary",
      ar: "نعم: يمثل الفاعل أي مستخدم أو نظام خارجي أو مؤقت زمني يتفاعل من خارج مربع الحدود"
    },
    distractors: [
      {
        en: "No: internal controller C# classes inside your backend API count as Actors inside the boundary",
        ar: "لا، بل تعد أصناف المتحكمات البرمجية الداخلية فاعلين داخل مربع الحدود"
      },
      {
        en: "Actors may exclusively represent paying subscribers never system administrators or cron jobs",
        ar: "لا يمثل الفاعل إلا المشتركين الدافعين دون المدراء أو المهام المجدولة"
      },
      {
        en: "External APIs sit strictly inside the rectangle box because servers run over HTTPS",
        ar: "توضع الخدمات الخارجية داخل المربع لأنها تعمل عبر HTTPS"
      }
    ],
    explanation: {
      en: "Anything outside our system boundary that initiates use cases (Primary Actor on left) or responds to them (Secondary Actor on right, like SMS/Stripe gateway) is an Actor.",
      ar: "الحد الفاصل (System Boundary) يوضح ما نبنيه نحن، وكل جهة تتفاعل معه من الخارج (بشر، مؤقت، نظام بنكي) هي Actor."
    }
  },
  {
    id: "V2-SE-073",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Activity Fork/Join vs Decision/Merge",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a UML Activity Diagram, what distinguishes a Diamond Decision/Merge node from a Thick Bar Fork/Join node?",
      ar: "في مخطط النشاط (Activity Diagram)، ما الفارق بين المعين (Decision/Merge) وبين الشريط السميك (Fork/Join)؟"
    },
    correct: {
      en: "Diamonds split into mutually exclusive `if/else` paths; Fork/Join bars launch parallel threads and sync",
      ar: "المعين للتفرع الشرطي المتبادل `if/else`؛ والشريط السميك لإطلاق مسارات متوازية وتجميعها"
    },
    distractors: [
      {
        en: "Diamonds spawn OS multithreaded processes across CPU cores while Thick Bars loop sequential SQL retries",
        ar: "المعين يولد خيوطا متوازية على المعالج بينما الشريط السميك ينفذ تكرارات متسلسلة"
      },
      {
        en: "Thick Bars depict static inheritance hierarchies while Diamonds depict UI React component trees",
        ar: "الشريط السميك يصور الوراثة الساكنة والمعين يصور شجرة واجهة المستخدم"
      },
      {
        en: "Fork/Join terminates program exceptions permanently skipping every downstream step in workflows",
        ar: "ينهي Fork/Join الاستثناءات قسرا متخطيا كل الخطوات اللاحقة"
      }
    ],
    explanation: {
      en: "Branching (Diamond `[valid]` / `[invalid]`) takes ONE path; Concurrency (Fork `===`) runs EmailNotification AND InvoicePDF concurrently until Join waits for both!",
      ar: "الشرط يختار فرعا واحدا فقط؛ أما Fork فتشغل عدة مهام معا (كإرسال بريد وإنشاء فاتورة) وينتظر Join انتهاء الجميع."
    }
  },
  {
    id: "V2-SE-074",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Activity Swimlanes",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do systems analysts partition a UML Activity Diagram into vertical or horizontal 'Swimlanes'?",
      ar: "لماذا يقسم محللو الأنظمة مخطط النشاط إلى 'حارات سباحة' (Swimlanes) رأسية أو أفقية؟"
    },
    correct: {
      en: "Clarifies WHICH actor/dept/service owns each step and spotlights handoff bottlenecks",
      ar: "لتحديد مسؤولية كل خطوة (فاعل/قسم/خدمة) وإبراز نقاط التسليم والاختناقات"
    },
    distractors: [
      {
        en: "Physically separates TLS encrypted packet streams from static CSS layout sheets inside client browsers",
        ar: "لفصل تدفقات الشبكة المشفرة بـ TLS عن ملفات تنسيق CSS الثابتة داخل متصفحات المستخدمين"
      },
      {
        en: "To force PostgreSQL engines to partition relational disk indexes across RAID controllers",
        ar: "لإجبار قواعد البيانات على تقسيم الفهارس عبر وحدات RAID"
      },
      {
        en: "To conceal confidential database credentials visually inside engineering documentation diagrams",
        ar: "لإخفاء كلمات مرور القواعد بصريا داخل رسوم التوثيق"
      }
    ],
    explanation: {
      en: "Swimlanes answer both WHAT step runs next and WHO executes it (Learner | Frontend | API Gateway | Payment Provider).",
      ar: "حارات السباحة تجعل المساءلة واضحة وتبرز كل انتقال عبر الشبكة أو بين الإدارات قد يتطلب معالجة أخطاء أو مهلة."
    }
  },
  {
    id: "V2-SE-075",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Use Case Anti-Pattern",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which pitfall turns a helpful high-level Use Case Diagram into cluttered noise?",
      ar: "أي خطأ يحوّل مخطط حالات الاستخدام المفيد إلى فوضى مربكة عديمة الجدوى؟"
    },
    correct: {
      en: "Listing tiny UI clicks ('Enter Email', 'Click Save') as separate Use Cases instead of full user goals",
      ar: "جعل نقرات الواجهة الصغيرة كحالات استخدام بدلا من تمثيل أهداف المستخدم الكاملة ذات القيمة"
    },
    distractors: [
      {
        en: "Grouping related authentication flows clearly around meaningful goals like 'Authenticate User' and 'Enroll in Plan'",
        ar: "تجميع الخطوات المترابطة حول أهداف واضحة مثل 'تسجيل الدخول' و'الاشتراك في باقة'"
      },
      {
        en: "Drawing a clear rectangular boundary distinguishing system internals from external actors",
        ar: "رسم إطار واضح يفصل حدود النظام عن الفاعلين الخارجيين"
      },
      {
        en: "Pairing visual oval use cases with concise structured text pre/post-condition descriptions",
        ar: "إرفاق حالات الاستخدام بوصف نصي موجز يوضح الشروط المسبقة والنتائج"
      }
    ],
    explanation: {
      en: "Each Use Case oval should deliver a complete observable goal of value to an actor ('Submit Assessment'), leaving granular UI micro-steps to sequence/activity/text flows.",
      ar: "حالة الاستخدام تصف هدفا قيما مكتملا؛ أما خطوات الشاشة والحقول فتفصّل في الوصف النصي أو مخططات التسلسل."
    }
  },

  // sess-se-uml-sequence-state (5)
  {
    id: "V2-SE-076",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Sequence Sync vs Async Messages",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a UML Sequence Diagram, how do Synchronous Calls, Asynchronous Messages, and Return Messages differ in arrowhead notation?",
      ar: "في مخطط التسلسل (Sequence Diagram)، كيف تختلف أسهم الاستدعاء المتزامن (Synchronous) والرسالة غير المتزامنة (Asynchronous) والرد (Return)؟"
    },
    correct: {
      en: "Sync = solid + filled triangle; Async = solid + open arrowhead; Return = dashed + open arrowhead",
      ar: "المتزامن: متصل برأس مصمت؛ غير المتزامن: متصل برأس مفتوح؛ الرد: متقطع بسهم مفتوح"
    },
    distractors: [
      {
        en: "Async calls use filled black diamonds whereas Synchronous calls use thick hollow triangles",
        ar: "غير المتزامن يستخدم معينا أسود مملوءا والمتزامن مثلثا مفرغا سميكا"
      },
      {
        en: "Return replies use thick solid filled squares while asynchronous messages never show vertical lifelines",
        ar: "الردود تستخدم مربعات مصمتة وغير المتزامن بلا خطوط حياة عمودية"
      },
      {
        en: "Sequence Diagrams depict static class attributes completely omitting time-ordered interaction messages",
        ar: "تصف مخططات التسلسل الصفات الساكنة للأصناف وتهمل ترتيب الزمن كليا"
      }
    ],
    explanation: {
      en: "Visualizing sync blocking (`Client ->> AuthAPI`) vs async background fanout (`API -> EmailQueue`) immediately reveals timeout and cascading-latency bottlenecks!",
      ar: "تمييز الانتظار المتزامن عن الطابور غير المتزامن يكشف مبكرا سلاسل الاختناق الزمني (Latency Chains) بين الخدمات."
    }
  },
  {
    id: "V2-SE-077",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Sequence Alt / Opt / Loop Frames",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Inside a Sequence Diagram, what do Combined Fragment frames labeled `alt`, `opt`, and `loop` express?",
      ar: "داخل مخطط التسلسل (Sequence Diagram)، ماذا تعبر أطر التجزئة المركبة (Combined Fragments) الموسومة بـ `alt` و `opt` و `loop`؟"
    },
    correct: {
      en: "`alt`: `if/else` choices; `opt`: optional conditional block; `loop`: repeated cycle",
      ar: "`alt`: مسارات شرطية؛ `opt`: كتلة مشروطة اختيارية؛ `loop`: حلقة تكرار"
    },
    distractors: [
      {
        en: "`alt`: alternate CPU hardware ring swap; `opt`: compiler flag pass; `loop`: unbounded infinite OS thrashing",
        ar: "`alt`: تبديل حلقة المعالج؛ `opt`: تمريرة المترجم البرمجي؛ `loop`: خطأ تخبط لا نهائي بالنظام"
      },
      {
        en: "`alt`: database column rename `ALTER`; `opt`: optional CSS styling; `loop`: local loopback driver",
        ar: "`alt`: تعديل جدول SQL؛ `opt`: تنسيق CSS اختياري؛ `loop`: واجهة الشبكة المحلية"
      },
      {
        en: "They indicate network packets compressed into ZIP payloads prior to SSL parsing",
        ar: "تشير لحزم شبكة مضغوطة بـ ZIP قبل فك التشفير"
      }
    ],
    explanation: {
      en: "`alt` lets one clean diagram cover both `[token valid]` success and `[401/403 rejected]` failure flows clearly.",
      ar: "تتيح هذه الأطر توثيق الشروط (مثل نجاح الدفع أم فشله) والحلقات بوضوح دون رسم عشرات المخططات المنفصلة."
    }
  },
  {
    id: "V2-SE-078",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "State Machine Guards & Actions",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "On a UML State Machine transition labeled `submitPayment [balance >= total] / chargeCard()`, what do the three parts represent?",
      ar: "على انتقال في مخطط الآلة ذات الحالات (State Machine) مكتوب عليه `submitPayment [balance >= total] / chargeCard()`، ماذا تمثل الأجزاء الثلاثة؟"
    },
    correct: {
      en: "Event (`submitPay`), Guard (`[bal >= total]`), Action (`charge()`)",
      ar: "الحدث (`submitPay`)، الشرط الحارس (`[bal >= total]`)، والفعل"
    },
    distractors: [
      {
        en: "Database table name, CSS viewport width, and OS process exit integer",
        ar: "اسم جدول القاعدة، وعرض الشاشة، ورمز خروج العملية"
      },
      {
        en: "Network IP header, array slice index, and compiler inline macro expansion",
        ar: "ترويسة IP، وفهرس المصفوفة، وتوسيع الماكرو البرمجي"
      },
      {
        en: "Git branch identifier, commit author role, and deployment Kubernetes pod limit",
        ar: "اسم فرع Git، ودور الكاتب، وحد حاوية Kubernetes"
      }
    ],
    explanation: {
      en: "Formal syntax `event [guard] / action` rigorously specifies state transitions for Orders, Payments, Subscriptions, or Auth workflows!",
      ar: "الصيغة `حدث [شرط] / إجراء` تحسم متى ينتقل الكيان (كالطلب أو الاشتراك) من حالة لأخرى دون انتقالات غير شرعية مثل شحن طلب ملغى!"
    }
  },
  {
    id: "V2-SE-079",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "State Machine Bug Prevention",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why should backend engineers explicitly model a Finite State Machine for entities like `SubscriptionRequest` (`Pending -> Approved/Rejected`, never `Approved -> Rejected`)?",
      ar: "لماذا ينبغي لمهندسي الخادم نمذجة آلة الحالات المحدودة (Finite State Machine) بوضوح لكيانات مثل `طلب اشتراك` (`Pending -> Approved/Rejected`)؟"
    },
    correct: {
      en: "Stops invalid transitions, concurrent double approvals & skipped checks cleanly",
      ar: "منع الانتقالات غير الشرعية والاعتماد المزدوج عند التسابق وتجاوز الخطوات الإلزامية"
    },
    distractors: [
      {
        en: "Because relational PostgreSQL servers forbid string `status` enum columns exceeding 5 characters",
        ar: "لأن قواعد البيانات العلائقية ترفض تقنيا حفظ أعمدة الحالة النصية الأطول من خمسة أحرف"
      },
      {
        en: "Finite state machines convert HTTP POST JSON bodies into hardware CPU interrupt instructions",
        ar: "تحول آلات الحالات حزم POST JSON إلى مقاطعات معالج عتادية"
      },
      {
        en: "Using a state diagram guarantees database writes stay fast without creating primary indexes",
        ar: "استخدام مخطط الحالة يغني عن فهارس قواعد البيانات نهائيا"
      }
    ],
    explanation: {
      en: "Explicit legal transitions verified in domain logic/atomic SQL updates prevent double-refunds, double-charges, or unlocked-before-paid bugs.",
      ar: "حصر الانتقالات المسموحة مع فحص الحالة الذري في القاعدة يحمي الأنظمة المالية والتعليمية من أخطاء التكرار والتجاوز."
    }
  },
  {
    id: "V2-SE-080",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Entry vs Exit Actions in State",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a State Machine node, why are `entry / ...` actions placed inside the State box rather than duplicated on five separate incoming transition arrows?",
      ar: "في عقدة مخطط الحالات، لماذا توضع أفعال الدخول `entry / ...` داخل صندوق الحالة نفسها بدلا من تكرارها على خمسة أسهم دخول متفرقة؟"
    },
    correct: {
      en: "Runs entry setup cleanly across all incoming transition edges, avoiding duplicates",
      ar: "تنفيذ التهيئة بأمان أيا كان المسار الداخل للحالة ومنع التكرار أو نسيان خطوة"
    },
    distractors: [
      {
        en: "Because UML `entry` hooks only execute when applications boot inside offline debugger step mode",
        ar: "لأن أفعال الدخول `entry` تعمل فقط عندما يقلع البرنامج في وضع التصحيح أحادي المستخدم"
      },
      {
        en: "Because UML diagrams prohibit labeling any text on transition arrows between circles",
        ar: "لأن UML تمنع كتابة أي نص على أسهم الانتقال بين الحالات"
      },
      {
        en: "Because `exit` and `entry` blocks pause database connection pools permanently upon errors",
        ar: "لأن كتل الدخول والخروج توقف اتصالات قاعدة البيانات دائما"
      }
    ],
    explanation: {
      en: "Just like `try/finally` resource cleanup (`exit`), state `entry` guarantees uniform initialization cleanly.",
      ar: "وضع أفعال التهيئة في `entry` وأفعال التنظيف في `exit` يوحّد السلوك ويمنع إغفاله عند إضافة انتقال جديد لاحقا."
    }
  },

  // unit-se-architecture: 14 Qs across 3 sessions (4 + 5 + 5)
  {
    id: "V2-SE-081",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Software Architecture",
    subtopic: "Dependency Direction in Clean Arch",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In Clean / Hexagonal (Ports & Adapters) Architecture, what is the golden Dependency Rule between Core Domain logic and Infrastructure (DB, HTTP, Mailer)?",
      ar: "في المعمارية النظيفة / السداسية (Clean / Hexagonal Ports & Adapters)، ما قاعدة اتجاه الاعتماد (Dependency Rule) الذهبية بين نواة الأعمال والبنية التحتية (القاعدة والويب والبريد)؟"
    },
    correct: {
      en: "Dependencies point strictly INWARD: Domain defines Port interfaces; outer DB/UI Adapters implement them",
      ar: "تتجه الاعتماديات للداخل: النواة تعرف المنافذ Ports والمحولات الخارجية تنفذها لا العكس"
    },
    distractors: [
      {
        en: "Core domain entities import PostgreSQL EF/SQL drivers directly so SQL strings live inside business rules",
        ar: "تستورد كيانات الأعمال تعريفات PostgreSQL مباشرة لتسكن استعلامات SQL وسط القواعد"
      },
      {
        en: "UI CSS styling templates determine backend PostgreSQL foreign key constraints cleanly",
        ar: "قوالب تنسيق الواجهة تحدد قيود المفاتيح الأجنبية في قاعدة البيانات"
      },
      {
        en: "Infrastructure routers bypass application use-cases writing straight into domain private fields",
        ar: "تتجاوز موجهات الشبكة حالات الاستخدام وتكتب في الحقول الخاصة مباشرة"
      }
    ],
    explanation: {
      en: "By reversing dependency with Interfaces (Dependency Inversion), domain tests run in milliseconds without booting Postgres or SMTP servers!",
      ar: "عكس الاعتماد via Ports/Interfaces يبقي منطق الأعمال خالصا ومستقلا عن تبديل قاعدة البيانات أو إطار الويب."
    }
  },
  {
    id: "V2-SE-082",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Software Architecture",
    subtopic: "Sinkhole Anti-Pattern in Layered",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What risk does the 'Architecture Sinkhole' anti-pattern cause in overly rigid classic N-Tier Layered architectures?",
      ar: "ما المشكلة التي يسببها النمط المضاد 'البالوعة المعمارية' (Architecture Sinkhole) في المعماريات الطبقية التقليدية المتصلبة؟"
    },
    correct: {
      en: "Requests traverse 4 empty wrapper pass-through layers adding zero business rules",
      ar: "تمرير الطلبات آليا عبر 4 طبقات وسيطة فارغة دون أي منطق أعمال حقيقي"
    },
    distractors: [
      {
        en: "Writing thorough domain invariant validation checks inside core entities before database persistence",
        ar: "وجود تحققات قواعد أعمال صارمة داخل كيانات النطاق قبل حفظ الصفوف في قاعدة PostgreSQL"
      },
      {
        en: "Database engines compress tables automatically whenever controllers skip validation helpers",
        ar: "تضغط قواعد البيانات الجداول تلقائيا عند تخطي دوال التحقق"
      },
      {
        en: "Strict unit testing breaks compiler builds when controllers delegate queries cleanly",
        ar: "اختبارات الوحدات الصارمة تعطل الترجمة عند تفويض الاستعلامات"
      }
    ],
    explanation: {
      en: "Classic layering excels when business policies evolve independently, yet Pragmatic Clean Architecture avoids empty pass-through plumbing for trivial read queries (e.g., CQRS reads).",
      ar: "الالتزام الأعمى بطبقات فارغة لقراءة بسيطة يخلق تعقيدا عرضيا؛ لذا تفرق العمارة الواعية بين المسارات الغنية بالمنطق والاستعلامات البسيطة."
    }
  },
  {
    id: "V2-SE-083",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Software Architecture",
    subtopic: "Driving vs Driven Adapters",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Hexagonal Architecture (Ports & Adapters), how do Primary/Driving Adapters differ from Secondary/Driven Adapters?",
      ar: "في المعمارية السداسية (Hexagonal Ports & Adapters)، كيف تختلف المحولات القائدة (Driving) عن المحولات المقادة (Driven)؟"
    },
    correct: {
      en: "Driving Adapters call IN (REST, CLI); Driven Adapters are called OUT (DB, Stripe)",
      ar: "القائدة تدفع الطلب للداخل (REST/CLI)؛ والمقادة يستدعيها التطبيق للخارج (DB/الدفع)"
    },
    distractors: [
      {
        en: "Driving adapters execute raw database migrations whereas Driven adapters parse CSS browser styling layouts",
        ar: "المحولات القائدة تنفذ تهجيرات القاعدة والمقادة تحلل قياسات وألوان المتصفح في الواجهة الأمامية"
      },
      {
        en: "Driven adapters override domain invariants freely whereas Driving adapters execute inside kernel hardware rings",
        ar: "المقادة تتجاوز قواعد النطاق بحرية والقائدة تعمل داخل نواة النظام"
      },
      {
        en: "Both adapter categories prohibit writing mock implementations inside unit test runners",
        ar: "كلا النوعين يمنع كتابة محاكيات (Mocks) داخل مشغلات الاختبار"
      }
    ],
    explanation: {
      en: "Left side drives app use cases; right side gets driven by domain ports -> cleanly test core business rules with fast in-memory fakes!",
      ar: "هذا التماثل يتيح تشغيل المنطق نفسه من الويب أو سطر الأوامر (Driving) مع استبدال قواعد البيانات في الاختبار ببدائل في الذاكرة (Driven)."
    }
  },
  {
    id: "V2-SE-084",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Software Architecture",
    subtopic: "Anemic Domain Model Risk",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What problem characterizes an 'Anemic Domain Model' anti-pattern?",
      ar: "ما المشكلة التي تصف النمط المضاد 'نموذج النطاق الهزيل' (Anemic Domain Model)؟"
    },
    correct: {
      en: "Entities become dumb data bags while domain rules scatter into fat Services, risking broken invariants",
      ar: "تحول الكيانات لحقائب بيانات خالية من القواعد، فتتشتت القيود في الخدمات وتتعرض للتعارض"
    },
    distractors: [
      {
        en: "Domain classes enforce state transition methods and reject invalid operations cleanly in one place",
        ar: "فرض الأصناف لقواعد الانتقال الصارمة ورفض العمليات غير الشرعية في مكان واحد"
      },
      {
        en: "SQL schemas shrink below 4 normal tables leaving foreign key constraints intact",
        ar: "تقليص الجداول دون 4 جداول مع إبقاء القيود سليمة"
      },
      {
        en: "Frontend pages fetch REST JSON directly instead of querying physical SSD disk blocks",
        ar: "قراءة الواجهات لـ JSON بدلا من قطاعات القرص مباشرة"
      }
    ],
    explanation: {
      en: "Rich domain objects encapsulate invariants (`unitProgress.markPassed()` enforcing rules) instead of letting any random service call `entity.Status = 'Passed'` unguarded.",
      ar: "وضع القواعد والسلوك داخل الكائنات (Rich Domain) يحمي سلامة البيانات أينما استُخدمت بدلا من تكرار التحققات في كل خدمة."
    }
  },

  // sess-se-arch-monolith-micro (5)
  {
    id: "V2-SE-085",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Modular Monolith Sweet Spot",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do most early-to-mid-stage teams today succeed far better starting with a 'Modular Monolith' rather than launching 18 distributed Microservices on day one?",
      ar: "لماذا تنجح معظم الفرق المبتدئة والمتوسطة اليوم ببدء 'المونوليث النمطي' (Modular Monolith) بدلا من إطلاق 18 خدمة مصغرة (Microservices) من اليوم الأول؟"
    },
    correct: {
      en: "Zero network hops, atomic ACID txs, easy debugging, plus clean module boundaries enabling future split",
      ar: "انعدام كمون الشبكة وتوفر معاملات ACID وسهولة التصحيح مع حدود واضحة تسهّل الفصل لاحقا"
    },
    distractors: [
      {
        en: "Microservices cannot run inside cloud Kubernetes containers or Docker images in modern production",
        ar: "الخدمات المصغرة لا تعمل مطلقا داخل حاويات Docker أو Kubernetes"
      },
      {
        en: "Modular monoliths execute Python loops strictly faster than distributed compiled Go hardware clusters",
        ar: "المونوليث النمطي يشغل حلقات Python أسرع حتما من عناقيد Go الموزعة"
      },
      {
        en: "Database schema sharing across 18 microservices eliminates all distributed consistency challenges permanently",
        ar: "مشاركة قاعدة بيانات واحدة بين 18 خدمة تلغي كل تحديات الاتساق الموزع"
      }
    ],
    explanation: {
      en: "Microservices solve organizational & independent-scaling bottlenecks at huge distributed-systems cost (network failures, distributed tracing, eventual consistency, DevOps tax).",
      ar: "الخدمات المصغرة تعالج مشاكل الفرق الكبيرة والتوسع المستقل بتكلفة عالية في الشبكة والاتساق الموزع والتشغيل؛ فلا تنفع قبل استقرار الحدود."
    }
  },
  {
    id: "V2-SE-086",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Distributed Monolith Trap",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What deadly architectural failure turns Microservices into a 'Distributed Monolith' (getting the WORST of both worlds)?",
      ar: "ما الخطأ المعماري القاتل الذي يحوّل الخدمات المصغرة إلى 'مونوليث موزع' (Distributed Monolith) يجمع عيوب النمطين معا؟"
    },
    correct: {
      en: "Chatty synchronous chains + shared DB forcing lockstep deploys while compounding network failures",
      ar: "نداءات متزامنة متشابكة مع قاعدة بيانات مشتركة تجبر النشر المتزامن مع أعطال الشبكة"
    },
    distractors: [
      {
        en: "Isolating each bounded context strictly behind its own private database and asynchronous domain events",
        ar: "عزل كل سياق محدود بقاعدة بياناته الخاصة وأحداث النطاق غير المتزامنة"
      },
      {
        en: "Adopting strict OpenAPI schema versioning and backward-compatible API gateways cleanly",
        ar: "اعتماد ترقيم صارم لعقود OpenAPI وتوافقية عكسية واضحة"
      },
      {
        en: "Using local unit tests and CI automation inside containerized service pipelines",
        ar: "تشغيل اختبارات الوحدات وأتمتة CI داخل مسارات الحاويات"
      }
    ],
    explanation: {
      en: "If Service A breaks whenever Service B tweaks a column, you didn't decouple - you merely turned fast in-memory method calls into flaky network RPCs!",
      ar: "تحويل استدعاء دالة في الذاكرة إلى مكالمة شبكة هشة دون فصل ملكية البيانات والاستقلالية يجمع تعقيد التوزيع وتصلب المونوليث."
    }
  },
  {
    id: "V2-SE-087",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Fallacies of Distributed Computing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In the classic '8 Fallacies of Distributed Computing', what false assumption do developers make when splitting local function calls into remote microservice HTTP calls?",
      ar: "في قائمة 'مغالطات الحوسبة الموزعة الثماني'، ما الافتراض الخاطئ الذي يقع فيه المطورون عند تحويل نداءات الدوال المحلية إلى نداءات HTTP بعيدة؟"
    },
    correct: {
      en: "Assuming networks are reliable/fast/unlimited - skipping timeouts and retries",
      ar: "افتراض موثوقية وسرعة الشبكة المطلقة وإهمال تعيين المهل وإعادة المحاولة"
    },
    distractors: [
      {
        en: "Assuming hardware fiber Ethernet switches run deep application TLS verification directly at wire clock",
        ar: "افتراض أن مبدلات الألياف الضوئية العتادية تنفذ فحص شهادات التطبيق TLS بسرعة السلك كاملة"
      },
      {
        en: "Assuming multiple services require structured JSON telemetry logs to debug requests",
        ar: "افتراض حاجة الخدمات المتعددة لسجلات تتبع مهيكلة لتشخيص الطلبات"
      },
      {
        en: "Assuming relational ACID transactions run reliably inside a single PostgreSQL node",
        ar: "افتراض موثوقية معاملات ACID داخل عقدة PostgreSQL واحدة"
      }
    ],
    explanation: {
      en: "Remote calls can fail, hang indefinitely, duplicate, or arrive out of order: bounded timeouts, retries with jitter, idempotency keys, and Circuit Breakers are mandatory.",
      ar: "نداء الشبكة يختلف جذريا عن نداء الذاكرة؛ قد يضيع الرد أو يتأخر لدقائق، لذا لا بد من Timeouts و Circuit Breakers وعدم تكرار الأثر."
    }
  },
  {
    id: "V2-SE-088",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Database per Service & Saga",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When true Microservices enforce Database-per-Service isolation, how do they maintain business consistency across an order requiring Payment + Inventory + Shipping without two-phase distributed DB locks?",
      ar: "عند التزام الخدمات المصغرة بقاعدة بيانات مستقلة لكل خدمة، كيف تحافظ على اتساق عملية تجمع الدفع والمخزون والشحن دون أقفال موزعة ثقيلة؟"
    },
    correct: {
      en: "Saga Pattern: chain local ACID txs with compensating steps to undo on failure",
      ar: "نمط Saga: ربط معاملات محلية مع خطوات تعويضية للتراجع عند فشل خطوة لاحقة"
    },
    distractors: [
      {
        en: "Merge all three microservices back inside one single shared database lock table during checkout calls",
        ar: "دمج قواعد البيانات الثلاث مجددا في جدول قفل واحد مشترك أثناء كل عملية دفع وشراء"
      },
      {
        en: "Use browser JavaScript `localStorage` commits as authoritative global server truth",
        ar: "اعتماد `localStorage` في المتصفح كمرجع موثوق عالمي للمخزون والدفع"
      },
      {
        en: "Disable rollback errors so negative stock and unpaid shipments persist unnoticed",
        ar: "تعطيل أخطاء التراجع ليبقى المخزون السالب والشحن غير المدفوع دون معالجة"
      }
    ],
    explanation: {
      en: "2PC doesn't scale across independent microservices/SaaS gateways; Sagas deliver eventual consistency via Choreography (events) or Orchestration (coordinator) + idempotent compensation.",
      ar: "تقدم Saga اتساقا نهائيا (Eventual Consistency) دون تعليق أقفال بين الخوادم؛ فلو فشل الشحن يُطلق أمر استرداد المبلغ وإرجاع المخزون."
    }
  },
  {
    id: "V2-SE-089",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Monolith vs Microservices",
    subtopic: "Event-Driven Loose Coupling",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Instead of Checkout Service synchronously blocking to wait for Analytics, Loyalty-Email, and Audit services, how does Event-Driven Architecture decouple them?",
      ar: "بدلا من توقف خدمة الدفع تزامنيا بانتظار خدمات التحليلات والبريد والتدقيق، كيف تفصلها المعمارية المبنية على الأحداث (Event-Driven)؟"
    },
    correct: {
      en: "Checkout posts `OrderPaid` to a durable broker and returns; listeners act async",
      ar: "ترسل خدمة الدفع `OrderPaid` لوسيط دائم وترد فورا، ويعالجه المشتركون باستقلالية"
    },
    distractors: [
      {
        en: "Checkout invokes OS `fork()` inside client web browsers spawning local background child processes directly",
        ar: "تطلق خدمة الدفع عملية `fork()` محلية داخل متصفح العميل لتوليد عمليات خلفية تزامنية"
      },
      {
        en: "Analytics services poll PostgreSQL `SELECT *` tables continuously every 1 millisecond via UDP",
        ar: "تفحص خدمة التحليلات جداول القاعدة باستمرار كل ميلي ثانية"
      },
      {
        en: "Message brokers forbid saving consumer offsets so crashes silently erase payment analytics",
        ar: "تمنع وسطاء الرسائل حفظ مؤشرات الاستهلاك فتضيع الأحداث عند الأعطال"
      }
    ],
    explanation: {
      en: "Publish-Subscribe decouples availability & latency: if Email SMTP goes down for 10 minutes, checkout still succeeds and queued emails flush cleanly once back!",
      ar: "يعزل نشر الأحداث توفر الخدمات وسرعتها: تعطل خدمة البريد مؤقتا لا يسقط الدفع، بل تنتظر الرسائل بأمان في الوسيط."
    }
  },

  // sess-se-arch-adrs-quality (5)
  {
    id: "V2-SE-090",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "ADR Anatomy",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What key sections should a lightweight Architecture Decision Record (ADR) stored in git alongside code capture?",
      ar: "ما الأقسام الأساسية التي يجب أن يوثقها سجل القرار المعماري (Architecture Decision Record - ADR) المحفوظ في Git مع الكود؟"
    },
    correct: {
      en: "Title/Status, Context, Alternatives Considered, Chosen Decision & Trade-offs",
      ar: "العنوان والحالة، السياق، البدائل المدروسة، القرار ومبرراته، والنتائج والتنازلات"
    },
    distractors: [
      {
        en: "Record solely the chosen library name with zero background rationale, rejected options, or consequences",
        ar: "توثيق اسم التقنية المختارة فقط دون شرح أي بدائل مدروسة أو عيوب أو سياق للمشكلة المطروحة"
      },
      {
        en: "Full copy-pasted raw source binaries and employee vacation schedules monthly",
        ar: "نسخ ملفات الشيفرة التنفيذية وجداول إجازات الموظفين"
      },
      {
        en: "Marketing landing-page slogans designed purely to hide architectural technical limitations",
        ar: "شعارات تسويقية تهدف لإخفاء القيود التقنية"
      }
    ],
    explanation: {
      en: "Keeping concise ADRs (`docs/adr/0004-...md`) stops future teams two years later from repeating bad debates or breaking undocumented constraints!",
      ar: "يوضح ADR بعد سنتين 'لماذا' اتخذ القرار وما الثمن المقبول حينها، مما يمنع إعادة فتح النقاشات العقيمة أو هدم مسلمات مهمة."
    }
  },
  {
    id: "V2-SE-091",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "Evolutionary Architecture & Fitness Functions",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Evolutionary Architecture, what role does an automated 'Architecture Fitness Function' (e.g., `validate-architecture.ts` or dependency-cruiser checks in CI) play?",
      ar: "في المعمارية التطورية، ما الدور الذي تؤديه 'دالة اللياقة المعمارية' المؤتمتة (Architecture Fitness Function مثل سكربتات التحقق في CI)؟"
    },
    correct: {
      en: "Automate structural & NFR invariants in CI (cycle bans, latency, no unit leaks)",
      ar: "أتمتة فحص القيود المعمارية وجودة التشغيل في كل التزام كمنع الاعتماد الدائري"
    },
    distractors: [
      {
        en: "Monitor team engineers' daily walking physical step metrics gathered from corporate health watches",
        ar: "مراقبة عدد خطوات المبرمجين اليومية عبر ساعات اللياقة الذكية في لوحة إدارة المشروع"
      },
      {
        en: "Replace all code design conversations with random genetic algorithm UI styling",
        ar: "استبدال كل نقاشات التصميم بخوارزميات جينية عشوائية لتنسيق الأزرار"
      },
      {
        en: "Disable unit testing strictly whenever repository file sizes exceed 5 megabytes",
        ar: "تعطيل اختبارات الوحدات كلما زاد حجم المستودع عن 5 ميغابايت"
      }
    ],
    explanation: {
      en: "Architecture drifts slowly unless checked automatically! Scripts validating dependency direction, question isolation, or bundle sizes keep architecture intact over years.",
      ar: "بدون فحوصات آلية في البناء تتآكل الحدود المعمارية تدريجيا عبر الزمن؛ لذا تحول الاختبارات المعمارية القواعد إلى حواجز حماية حية."
    }
  },
  {
    id: "V2-SE-092",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "Reversible vs Irreversible Decisions",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why should architects spend heavy upfront diligence on 'One-Way Door' decisions (DB model, public API contracts, network tenant isolation) while moving fast on 'Two-Way Door' choices?",
      ar: "لماذا ينبغي استثمار جهد عميق مبكرا في قرارات 'الباب ذي الاتجاه الواحد' (تصميم البيانات، عقود API العامة، عزل المستأجرين) مقابل المرونة السريعة في القرارات القابلة للعكس؟"
    },
    correct: {
      en: "Public APIs & core DB schemas ripple widely; UI styles or private helpers swap fast",
      ar: "تغيير عقود API والهياكل الأساسية يمس الملايين؛ بخلاف التنسيقات والوحدات الداخلية"
    },
    distractors: [
      {
        en: "Public REST API schemas never ship permanently unless deleted and rebuilt every week under Agile sprints",
        ar: "عقود API العامة لا تصل للإنتاج أبدا ما لم تُحذف وتُعد كتابتها بالكامل كل أسبوع"
      },
      {
        en: "Data models change faster and cheaper in production once 50 million live customer rows exist",
        ar: "تصبح تغييرات نموذج البيانات أسرع وأرخص بمجرد وجود 50 مليون سجل فعلي"
      },
      {
        en: "UI color choices cause permanent kernel security corruption across backend servers",
        ar: "اختيارات ألوان الواجهة تسبب تلفا أمنيا دائما في نواة الخادم"
      }
    ],
    explanation: {
      en: "Match deliberation cost strictly to reversal cost: analyze hard-to-reverse foundations deeply; experiment quickly on easily reversible choices.",
      ar: "قاعدة بيزوس/المعمارية الرصينة: ركز التحليل والمراجعة على القرارات باهظة التراجع، وتحرك بسرعة وتجريب في القرارات القابلة للاستبدال."
    }
  },
  {
    id: "V2-SE-093",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "C4 Model Levels",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In Simon Brown's C4 Model for visualizing software architecture ('Google Maps zoom levels for code'), what are the four hierarchical levels?",
      ar: "في نموذج C4 لتمثيل المعمارية البرمجية ('خرائط غوغل بتكبير متدرج')، ما المستويات الأربعة المتدرجة؟"
    },
    correct: {
      en: "Context (Users/Systems) -> Containers (Apps/DBs) -> Components (Modules) -> Code",
      ar: "السياق Context -> الحاويات Containers -> المكونات Components -> الكود البرمجي"
    },
    distractors: [
      {
        en: "Compress -> Cache -> Compile -> Host Cloud-only while skipping human stakeholder zoom abstraction",
        ar: "الضغط -> التخزين المؤقت -> الترجمة -> الاستضافة السحابية دون فصل مستويات التكبير المعماري"
      },
      {
        en: "CSS -> Console -> CPU -> Cable hardware layer diagrams",
        ar: "CSS -> الطرفية -> المعالج -> مخططات الأسلاك"
      },
      {
        en: "Docker Hub -> GitHub -> Jenkins -> Kubernetes production YAML exclusively",
        ar: "مستودع الصور -> مستودع الكود -> خط البناء -> ملفات Kubernetes فقط"
      }
    ],
    explanation: {
      en: "Context aligns executives/PMs; Containers align DevOps & devs on deployable runtime boundaries; Components explain internal code structure cleanly.",
      ar: "كل مستوى يخاطب حاجة مختلفة بوضوح (المدير ينظر للسياق، والمهندس يغوص للحاويات والمكونات) دون خلط الأسهم كلها في لوحة واحدة."
    }
  },
  {
    id: "V2-SE-094",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "Concurrency vs Correctness ATAM",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When running an Architecture Tradeoff Analysis (ATAM) review, what is a 'Sensitivity Point' vs a 'Tradeoff Point'?",
      ar: "في مراجعة تحليل موازنات المعمارية (ATAM)، ما الفارق بين 'نقطة الحساسية' (Sensitivity Point) و'نقطة الموازنة' (Tradeoff Point)؟"
    },
    correct: {
      en: "Sensitivity points strongly impact ONE quality attribute; Tradeoff points raise one quality while hurting another",
      ar: "نقطة الحساسية تؤثر بصفة واحدة بقوة؛ والموازنة تحسن صفة كالتوسع على حساب أخرى كالاتساق"
    },
    distractors: [
      {
        en: "Tradeoff points indicate invalid compiler syntax errors inside architecture markdown files",
        ar: "نقاط الموازنة تدل على أخطاء صياغة في ملفات المعمارية"
      },
      {
        en: "Sensitivity points only measure desktop display DPI scaling across browser windows",
        ar: "تقيس نقاط الحساسية فقط دقة عرض الشاشات المكتبية"
      },
      {
        en: "Every architectural change improves cost, latency, security, and maintainability simultaneously without compromise",
        ar: "كل تغيير معماري يحسن التكلفة والسرعة والأمان وسهولة الصيانة معا بلا أي تنازل"
      }
    ],
    explanation: {
      en: "Identifying real tradeoffs early (e.g., adding cache raises speed but introduces invalidation complexity) prevents naive architectural surprises.",
      ar: "لا توجد معمارية مثالية في كل المقاييس معا؛ إدراك نقاط الموازنة يتيح اختيار الثمن المناسب لمتطلبات العمل."
    }
  },
  {
    id: "V2-SE-095",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "Architecture Decisions",
    subtopic: "Architectural Spikes",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When an architectural option carries high technical uncertainty (e.g., whether WebAssembly sandbox runs 10k ops within 100ms), what engineering practice resolves risk quickly?",
      ar: "عند وجود شك تقني كبير حول خيار معماري (مثل قدرة بيئة معينة على إنجاز الحساب خلال 100ms)، ما الممارسة التي تحسم القرار سريعا؟"
    },
    correct: {
      en: "Run a brief timeboxed Architectural Spike measuring real prototype throughput before committing design",
      ar: "تنفيذ تجربة استكشافية محددة الزمن (Spike) لقياس الأداء الفعلي بالأرقام قبل اعتماد المعمارية"
    },
    distractors: [
      {
        en: "Spend six weeks debating speculative opinions in slide decks without benchmarking a line of code",
        ar: "قضاء ستة أسابيع في جدال نظري على الشرائح دون اختبار سطر عملي"
      },
      {
        en: "Write the entire production integration around the unverified assumption first and benchmark in production",
        ar: "بناء النظام الإنتاجي كله على الافتراض ثم القياس بعد الإطلاق"
      },
      {
        en: "Select technologies strictly based on social media hype rankings cleanly skipping measurements",
        ar: "اختيار التقنية حسب رواجها الإعلامي دون أي قياس فعلي"
      }
    ],
    explanation: {
      en: "A 1-2 day timeboxed Spike turns speculative guesswork into hard benchmark evidence cleanly.",
      ar: "التجربة العملية السريعة المحدودة بساعات/أيام معدودة تحسم المجهول بالأرقام وتمنع الانزلاق في مسارات مسدودة."
    }
  }
];

export const SE_PART1_V2_BUNDLE = buildScopedQuestions(SE_PART1_SPECS);
