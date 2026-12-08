import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const specs: ScopedQuestionSpec[] = [
  // 1. unit-oop-abstraction-interfaces (+5 -> 15 total: abstract-classes +3, interfaces-contracts +2)
  {
    id: "V2-T5-091",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Template Method Pattern",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why are abstract classes ideal for implementing the Template Method design pattern?",
      ar: "لماذا تعد الفئات المجردة (Abstract Classes) مثالية لتنفيذ نمط التصميم Template Method؟"
    },
    correct: {
      en: "They fix the shared algorithm skeleton while delegating variable steps to abstract hooks",
      ar: "لأنها تثبت هيكل الخوارزمية المشترك وتفوض الخطوات المتغيرة لدوال مجردة"
    },
    distractors: [
      {
        en: "Because abstract classes automatically compile subclasses into parallel multithreaded processes at runtime without extra locking",
        ar: "لأن الفئات المجردة تحول الفئات الفرعية تلقائيا إلى عمليات متعددة الخيوط وقت التشغيل دون أي أقفال أو تزامن إضافي"
      },
      {
        en: "Because interfaces always allocate mutable state constructors on the heap for shared lifecycle hooks cleanly",
        ar: "لأن الواجهات تحجز دائما بناة للحالة المتغيرة في الذاكرة الديناميكية لدوال دورة الحياة المشتركة بشكل تلقائي"
      },
      {
        en: "Because abstract methods force callers to cast objects down to raw void pointers before dispatching steps",
        ar: "لأن الدوال المجردة تجبر المستدعي على تحويل الكائنات إلى مؤشرات عامة غير محددة النوع قبل استدعاء الخطوات"
      }
    ],
    explanation: {
      en: "An abstract base class can keep shared invariant workflow steps `final`/`sealed` while letting subclasses override only specific abstract or protected hook steps.",
      ar: "تتيح الفئة المجردة تثبيت الخطوات المشتركة للخوارزمية مع إلزام الفئات المشتقة بتخصيص الأجزاء المتغيرة فقط عبر الدوال المجردة."
    }
  },
  {
    id: "V2-T5-092",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Constructors in Abstract Classes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "If an abstract class cannot be instantiated directly with `new`, why can it still define a constructor?",
      ar: "إذا تعذر إنشاء كائن مباشر من الفئة المجردة باستخدام `new`، فلماذا يمكنها تعريف دالة بناء (Constructor)؟"
    },
    correct: {
      en: "Subclasses invoke it via `super()` or `base()` to initialize inherited protected fields",
      ar: "تستدعيها الفئات الفرعية عبر `super()` أو `base()` لتهيئة الحقول الموروثة"
    },
    distractors: [
      {
        en: "The garbage collector runs abstract constructors automatically once per millisecond to recycle detached memory pages",
        ar: "يقوم جامع القمامة بتشغيل بناة الفئات المجردة تلقائيا كل ملي ثانية لإعادة تدوير صفحات الذاكرة المفصولة"
      },
      {
        en: "Static utility helpers can instantiate an abstract class temporarily whenever a global configuration file loads",
        ar: "يمكن للدوال الساكنة المساعدة إنشاء نسخة مؤقتة من الفئة المجردة كلما تم تحميل ملف إعدادات عام في البرنامج"
      },
      {
        en: "Runtime dependency containers require abstract constructors strictly for serializing private methods into JSON text",
        ar: "تشترط حاويات حقن الاعتماديات وجود دالة البناء في الفئة المجردة حصرا لتحويل الدوال الخاصة إلى صيغة JSON"
      }
    ],
    explanation: {
      en: "Abstract classes often hold shared state (like `id`, `createdAt`, or logger dependencies) whose invariants must be initialized whenever a concrete subclass object is constructed.",
      ar: "غالبا ما تحتوي الفئة المجردة على حقول مشتركة يجب تهيئتها وضمان صلاحيتها عبر دالة البناء الخاصة بها عند بناء أي كائن مشتق منها."
    }
  },
  {
    id: "V2-T5-093",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Partial Implementation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What happens at compile time if a non-abstract concrete subclass fails to implement an inherited abstract method?",
      ar: "ماذا يحدث وقت الترجمة إذا لم تنفذ فئة فرعية غير مجردة إحدى الدوال المجردة الموروثة؟"
    },
    correct: {
      en: "Compilation fails until the subclass overrides the method or is marked abstract",
      ar: "يفشل التجميع ما لم تعرّف الفئة الفرعية الدالة أو تُعلن هي نفسها مجردة"
    },
    distractors: [
      {
        en: "The runtime executes an empty no-op stub silently while converting all integer return values to false",
        ar: "ينفذ وقت التشغيل دالة فارغة صامتة مع تحويل جميع قيم الإرجاع الرقمية إلى القيمة المنطقية الخطأ تلقائيا"
      },
      {
        en: "The linker automatically copies a random concrete implementation from any sibling class in the namespace",
        ar: "ينسخ الرابط تلقائيا أي تطبيق عملي عشوائي من فئة شقيقة موجودة في نفس مساحة الأسماء لتغطية النقص"
      },
      {
        en: "The JIT compiler strips the missing method signature from the interface contract and skips type verification",
        ar: "يزيل مترجم JIT توقيع الدالة المفقودة من العقد الكلي ويتجاوز فحص الأنواع عند التشغيل الفعلي"
      }
    ],
    explanation: {
      en: "Enforcing abstract contract completion at compile time guarantees that callers holding a base reference can always invoke every abstract method safely.",
      ar: "إلزام التنفيذ وقت الترجمة يضمن أن أي مستدع يحمل مرجعا من فئة الأساس سيجد حتما تنفيذا حقيقيا للدالة المجردة."
    }
  },
  {
    id: "V2-T5-094",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces",
    subtopic: "Interface Segregation Principle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does the Interface Segregation Principle (ISP) prevent brittle implementations?",
      ar: "كيف يمنع مبدأ فصل الواجهات (ISP) بناء تطبيقات هشة داخل الفئات؟"
    },
    correct: {
      en: "By splitting fat interfaces into small role-focused contracts classes implement cleanly",
      ar: "بتقسيم الواجهات الضخمة إلى عقود صغيرة محددة الدور تطبقها الفئات بمرونة"
    },
    distractors: [
      {
        en: "By merging every service method across the entire application into one central God interface for consistency",
        ar: "بدمج كل دوال الخدمات في التطبيق بالكامل داخل واجهة شاملة واحدة لضمان التوحيد الكامل في المشروع"
      },
      {
        en: "By forbidding concrete classes from implementing more than one interface inside statically typed OOP languages",
        ar: "بمنع الفئات الملموسة من تطبيق أكثر من واجهة واحدة داخل لغات البرمجة كائنية التوجه ذات الأنواع الساكنة"
      },
      {
        en: "By placing all database SQL queries directly inside public interface constant fields alongside private tokens",
        ar: "بوضع جميع استعلامات SQL مباشرة داخل حقول الواجهات العامة بجانب المفاتيح السرية الخاصة"
      }
    ],
    explanation: {
      en: "No client should be forced to depend on methods it does not use; focused interfaces like `IReadable` and `IWritable` prevent empty throwing stubs.",
      ar: "لا ينبغي إجبار أي فئة على تنفيذ دوال لا تحتاجها؛ الواجهات الصغيرة المتخصصة مثل القراءة والكتابة تمنع الدوال الفارغة."
    }
  },
  {
    id: "V2-T5-095",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces",
    subtopic: "Program to an Interface",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What concrete testability benefit comes from accepting `IPaymentGateway` in a checkout service instead of `new StripeClient()`?",
      ar: "ما الفائدة العملية لاختبار الكود عند تمرير واجهة `IPaymentGateway` لخدمة الدفع بدلا من إنشاء `StripeClient` مباشرة؟"
    },
    correct: {
      en: "Tests can inject a fast deterministic fake without live network calls or card charges",
      ar: "يمكن حقن نسخة محاكاة سريعة في الاختبارات دون اتصالات شبكة حقيقية أو خصم مالي"
    },
    distractors: [
      {
        en: "Using an interface removes all unit test setup overhead by automatically generating production mock traffic",
        ar: "استخدام الواجهة يلغي الحاجة لإعداد الاختبارات عبر توليد حركة بيانات إنتاجية مزيفة بشكل تلقائي"
      },
      {
        en: "Dependency interfaces force HTTP requests to serialize over shared memory segments instead of HTTPS TLS",
        ar: "الواجهات تجبر طلبات HTTP على التحول إلى الذاكرة المشتركة بدلا من استخدام بروتوكول TLS الآمن"
      },
      {
        en: "Interfaces allow production compilers to skip verifying method signatures until after client deployment",
        ar: "تسمح الواجهات للمترجم بتأجيل فحص تواقيع الدوال حتى بعد نشر النظام في بيئة الإنتاج"
      }
    ],
    explanation: {
      en: "Coding to abstractions (Dependency Inversion) decouples business logic from slow I/O, making isolated sub-millisecond unit tests trivial.",
      ar: "الاعتماد على الواجهات (عكس الاعتمادية DIP) يفصل منطق الأعمال عن الشبكة الخارجية ويسهل كتابة اختبارات سريعة ومعزولة."
    }
  },

  // 2. unit-se-system-analysis (+5 -> 15 total: new 3rd session sess-sa-dfd-process-modeling!)
  {
    id: "V2-T5-096",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Data Flow Diagrams",
    subtopic: "DFD Conservation & Black Holes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Data Flow Diagram (DFD) validation, what defines an invalid 'Black Hole' process?",
      ar: "في فحص مخططات تدفق البيانات (DFD)، ما المقصود بخلل العملية ذات الثقب الأسود (Black Hole)؟"
    },
    correct: {
      en: "A process that receives input data flows but produces zero output flows",
      ar: "عملية تستقبل تدفقات بيانات داخلة لكنها لا تخرج أي تدفق بيانات إطلاقا"
    },
    distractors: [
      {
        en: "A process connected cleanly to two external entities through an intermediate normalized relational data store",
        ar: "عملية متصلة بشكل سليم بكيانين خارجيين عبر مخزن بيانات علائقي مطبع وفق النموذج الثالث"
      },
      {
        en: "A level-0 context bubble whose incoming request labels remain identical when decomposed into level-1 children",
        ar: "عملية في المستوى السياقي تحافظ على تطابق أسماء تدفقات المدخلات تماما عند تفكيكها للمستوى الأول"
      },
      {
        en: "A process generating output flows solely by reading verified records stored inside a persistent archive table",
        ar: "عملية تنتج مخرجات معتمدة فقط على قراءة سجلات محققة مخزنة داخل جدول أرشيف دائم في القاعدة"
      }
    ],
    explanation: {
      en: "Conservation of Data requires every DFD process to transform inputs into at least one output (never consuming data silently like a Black Hole, nor creating output with zero input like a Miracle).",
      ar: "مبدأ حفظ البيانات في DFD يشترط أن تحوّل كل عملية مدخلاتها إلى مخرج واحد على الأقل؛ فغياب المخرجات ثقب أسود وغياب المدخلات معجزة غير منطقية."
    }
  },
  {
    id: "V2-T5-097",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Data Flow Diagrams",
    subtopic: "Context Diagram vs Level-0",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which constraint applies strictly to a Context Diagram in structured system analysis?",
      ar: "ما القيد الصارم الذي ينطبق على مخطط السياق (Context Diagram) في تحليل النظم المهيكل؟"
    },
    correct: {
      en: "It shows one system process bubble and omits all internal data stores",
      ar: "يعرض فقاعة نظام واحدة شاملة ويخفي مخازن البيانات الداخلية كلها"
    },
    distractors: [
      {
        en: "It exposes every internal database primary key, foreign key index, and intermediate caching buffer node explicitly",
        ar: "يعرض كل مفاتيح قاعدة البيانات الأساسية والأجنبية ومخازن الكاش الوسيطة بالتفصيل داخل النظام"
      },
      {
        en: "It draws direct arrows linking external customer entities straight to internal disk tables bypassing processes",
        ar: "يرسم أسهما مباشرة تربط الكيانات الخارجية بملفات وجداول القرص متجاوزة العمليات كليا"
      },
      {
        en: "It decomposes business logic into fifty granular microservice sub-processes without showing external actors",
        ar: "يفكك منطق العمل إلى خمسين عملية فرعية دقيقة مع إخفاء جميع الجهات الفاعلة الخارجية"
      }
    ],
    explanation: {
      en: "A Context Diagram defines system scope boundaries cleanly by showing external entities and data flows into/out of Process 0 (the system as a whole).",
      ar: "يحدد مخطط السياق حدود النظام الخارجية فقط: الجهات الخارجية والتدفقات الداخلة والخارجة من عملية وحيدة تمثل النظام ككل."
    }
  },
  {
    id: "V2-T5-098",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Feasibility Analysis",
    subtopic: "TELOS Dimensions",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What do the five letters of the TELOS feasibility framework evaluate during system analysis?",
      ar: "ما الأبعاد الخمسة التي يقيّمها إطار دراسة الجدوى TELOS أثناء تحليل النظم؟"
    },
    correct: {
      en: "Technical, Economic, Legal, Operational, and Schedule feasibility",
      ar: "الجدوى التقنية والاقتصادية والقانونية والتشغيلية والجدول الزمني"
    },
    distractors: [
      {
        en: "Testing, Encryption, Logging, Optimization, and Serverless container orchestration readiness metrics across clouds",
        ar: "مؤشرات جاهزية الاختبار والتشفير والتسجيل والتحسين وتوزيع الحاويات السحابية الخادومية عبر المناطق"
      },
      {
        en: "Throughput, Elasticity, Latency, Observability, and Sharding benchmarks in distributed microservices clusters",
        ar: "قياسات الإنتاجية والمرونة وزمن الوصول والمراقبة والتقسيم الشظي في عناقيد الخدمات المصغرة الموزعة"
      },
      {
        en: "Telemetry, Exception handling, Localization, Object modeling, and Schema normalization maturity scores",
        ar: "درجات نضج القياس ومعالجة الاستثناءات والتعريب ونمذجة الكائنات وتطبيع مخططات قواعد البيانات"
      }
    ],
    explanation: {
      en: "Even a technically brilliant and profitable design fails TELOS and triggers a NO-GO if it violates Legal compliance (e.g. GDPR) or misses an immovable Schedule deadline.",
      ar: "حتى النظام المربح تقنياً يُرفض في TELOS إذا خالف القيود القانونية أو استحال تسليمه ضمن الجدول الزمني المحدد أو رفضه المشغلون."
    }
  },
  {
    id: "V2-T5-099",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "DFD Balancing",
    subtopic: "Parent-Child Flow Conservation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What does 'Balancing a DFD' guarantee when expanding Process 1 into a detailed Level-1 child diagram?",
      ar: "ماذا يضمن مبدأ توازن المخطط (Balancing) عند تفصيل العملية 1 إلى مخطط فرعي من المستوى التالي؟"
    },
    correct: {
      en: "The net external inputs and outputs of the child diagram match its parent process exactly",
      ar: "تطابق المدخلات والمخرجات الصافية للمخطط الفرعي تماما مع مدخلات ومخرجات عمليته الأب"
    },
    distractors: [
      {
        en: "Every process bubble must contain an equal count of outgoing network arrows and stored disk tables inside SQL",
        ar: "يجب أن تحوي كل فقاعة عملية عددا متساويا من أسهم الشبكة الخارجة وجداول القرص المحفوظة في SQL"
      },
      {
        en: "Child diagrams introduce brand-new undocumented external actors that never interacted with the parent scope",
        ar: "تضيف المخططات الفرعية أطرافا خارجية جديدة غير موثقة لم تظهر نهائيا في نطاق العملية الأب"
      },
      {
        en: "Each child process eliminates all data store reads by passing raw hardware interrupts directly between actors",
        ar: "تلغي كل عملية فرعية القراءة من مخازن البيانات بتمرير مقاطعات العتاد مباشرة بين الجهات الخارجية"
      }
    ],
    explanation: {
      en: "DFD balancing preserves traceability across abstraction levels so no mysterious inputs or unconsumed outputs appear as you drill down.",
      ar: "يحفظ التوازن إمكانية التتبع بين مستويات التفصيل بحيث لا تظهر مدخلات مجهولة المصدر أو تختفي مخرجات دون تفسير."
    }
  },
  {
    id: "V2-T5-100",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Process & Data Rules",
    subtopic: "Direct Entity-to-Entity Ban",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do formal DFD modeling rules forbid drawing a direct data flow arrow from one Data Store straight to another Data Store?",
      ar: "لماذا تمنع قواعد رسم DFD وصل مخزن بيانات (Data Store) مباشرة بمخزن بيانات آخر بسهم تدفق؟"
    },
    correct: {
      en: "Passive stores cannot move data by themselves without an active transforming process",
      ar: "مخازن البيانات ساكنة ولا تنقل البيانات ذاتيا دون وجود عملية فعّالة تتوسطها"
    },
    distractors: [
      {
        en: "Because data stores automatically synchronize over TCP multicast packets outside diagram modeling notation",
        ar: "لأن مخازن البيانات تتزامن تلقائيا عبر حزم البث المتعدد TCP خارج نطاق رموز المخططات الهيكلية"
      },
      {
        en: "Because external entities already overwrite database primary keys directly without invoking server logic",
        ar: "لأن الكيانات الخارجية تعيد كتابة المفاتيح الأساسية في قاعدة البيانات مباشرة دون المرور بمنطق الخادم"
      },
      {
        en: "Because relational schemas merge all stores into a single flat text file prior to drawing any diagrams",
        ar: "لأن المخططات العلائقية تدمج جميع المخازن في ملف نصي موحد قبل البدء برسم أي مخطط"
      }
    ],
    explanation: {
      en: "Only Processes represent executable work or transformation; Data Stores and External Entities must always interact through a numbered Process.",
      ar: "العمليات هي العنصر الوحيد القادر على قراءة وتحويل ونقل البيانات؛ أما المخازن والجهات الخارجية فعناصر سلبية لا تتصل مباشرة ببعضها."
    }
  },

  // 3. unit-system-design-distributed (+5 -> 15 total: new 3rd session sess-sd-queues-observability!)
  {
    id: "V2-T5-101",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Asynchronous Messaging",
    subtopic: "Load Leveling & Queues",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does placing a durable message queue between API servers and heavy background workers prevent write database crashes during traffic spikes?",
      ar: "لماذا يحمي وضع طابور رسائل (Message Queue) بين خوادم API والعمال الخلفيين قاعدة البيانات من الانهيار أثناء ذروة الطلبات؟"
    },
    correct: {
      en: "It buffers sudden bursts and lets workers drain writes at a steady sustainable pace",
      ar: "يمتص ذروات الطلبات المفاجئة ويتيح للعمال تفريغ الكتابة بمعدل ثابت مستدام"
    },
    distractors: [
      {
        en: "It turns asynchronous disk writes into blocking synchronous HTTP redirects across external user browsers",
        ar: "يحول عمليات الكتابة غير المتزامنة إلى تحويلات HTTP متزامنة محجوبة عبر متصفحات المستخدمين الخارجية"
      },
      {
        en: "It silently drops ninety percent of incoming user write mutations whenever CPU utilization exceeds fifty percent",
        ar: "يحذف تسعين بالمئة من تعديلات الكتابة الواردة بصمت كلما تجاوز استهلاك المعالج نسبة خمسين بالمئة"
      },
      {
        en: "It removes all need for idempotency keys by forcing network links never to drop or duplicate packets",
        ar: "يلغي الحاجة لمفاتيح التكرار الآمن عبر إجبار الشبكة على عدم فقدان أو تكرار أي حزمة إطلاقا"
      }
    ],
    explanation: {
      en: "Queue-based load leveling decouples fast ingestion from slower database persistence, smoothing 10x spikes without saturating primary DB connections.",
      ar: "يسوي الطابور الأحمال المفاجئة عبر فصل سرعة استقبال الطلبات عن سرعة معالجتها في قاعدة البيانات دون إشباع الاتصالات."
    }
  },
  {
    id: "V2-T5-102",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Reliability Patterns",
    subtopic: "Circuit Breaker",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does a Circuit Breaker protect an entire microservices mesh when one downstream payment provider stalls for 30 seconds per request?",
      ar: "كيف يحمي قاطع الدائرة (Circuit Breaker) منظومة الخدمات المصغرة عندما يتجمد مزود دفع خارجي لثلاثين ثانية لكل طلب؟"
    },
    correct: {
      en: "It trips open after threshold failures to fail fast instead of exhausting caller threads",
      ar: "يفصل الاتصال مؤقتا بعد حد فشل معين ليفشل سريعا بدلا من استنزاف خيوط المتصل"
    },
    distractors: [
      {
        en: "It automatically spawns infinite retry loops with zero delay until every downstream thread pool locks permanently",
        ar: "يشغل حلقات إعادة محاولة لا نهائية دون تأخير حتى تتجمد جميع تجمعات الخيوط في الخوادم الأمامية نهائيا"
      },
      {
        en: "It dynamically compiles downstream REST JSON endpoints into binary kernel drivers inside the host router",
        ar: "يترجم نقاط نهاية REST الخارجية تلقائيا إلى تعريفات نواة ثنائية داخل جهاز التوجيه الشبكي"
      },
      {
        en: "It disables TLS timeouts permanently so incoming client sockets stay suspended open for hours safely",
        ar: "يعطل مهلات انتظار TLS نهائيا كي تبقى مقابس العملاء معلقة ومفتوحة لساعات طويلة بأمان"
      }
    ],
    explanation: {
      en: "Without a Circuit Breaker, slow timeouts cascade upstream until every service thread blocks waiting; failing fast preserves healthy features and probes recovery in Half-Open state.",
      ar: "بدون قاطع الدائرة تنتشر الأعطال صعودا حتى تنفد خيوط النظام كله؛ الفشل السريع يحمي بقية الخدمات ويختبر التعافي دوريا في حالة Half-Open."
    }
  },
  {
    id: "V2-T5-103",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Traffic Shaping",
    subtopic: "Token Bucket Rate Limiting",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is the Token Bucket algorithm widely favored for API rate limiting in distributed gateways like Redis+Lua?",
      ar: "لماذا تفضل البوابات الموزعة خوارزمية دلو الرموز (Token Bucket) لتحديد معدل طلبات API؟"
    },
    correct: {
      en: "It enforces an average sustained rate while permitting controlled short traffic bursts",
      ar: "تضبط متوسط المعدل المستدام مع السماح بدفعات قصيرة مضبوطة من الطلبات"
    },
    distractors: [
      {
        en: "It buffers every rejected HTTP client connection inside unlimited kernel RAM queues rather than returning 429",
        ar: "تخزن كل طلبات HTTP المرفوضة داخل ذاكرة النواة بلا حدود بدلا من إرجاع الرمز 429 للعميل"
      },
      {
        en: "It allows users to double their allowed request count around fixed minute boundaries via the double-burst flaw",
        ar: "تسمح للمستخدمين بمضاعفة الحصة عند حدود الدقيقة الثابتة عبر ثغرة التدفق المزدوج عند الحواف"
      },
      {
        en: "It eliminates authentication checks so anonymous bots share one global unlimited bucket per data center",
        ar: "تلغي فحوصات المصادقة كي تتشارك جميع البرامج الآلية دلوا عالميا واحدا غير محدود لكل مركز بيانات"
      }
    ],
    explanation: {
      en: "Tokens refill steadily up to bucket capacity; legitimate quick user bursts consume accumulated tokens cleanly without suffering Fixed-Window edge spikes.",
      ar: "تُضاف الرموز بمعدل ثابت حتى سعة الدلو، فتستوعب الزيادات السريعة المشروعة وتمنع الارتفاع المضاعف عند حواف النوافذ الزمنية الثابتة."
    }
  },
  {
    id: "V2-T5-104",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Delivery Semantics",
    subtopic: "Idempotency Keys",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In an 'At-Least-Once' distributed queue, why must payment consumers record an Idempotency Key alongside their database state update?",
      ar: "في طوابير الرسائل الموزعة من نوع التسليم مرة واحدة على الأقل (At-Least-Once)، لماذا يجب حفظ مفتاح عدم التكرار مع تحديث القاعدة؟"
    },
    correct: {
      en: "So duplicate redeliveries after network timeouts never double-charge the same order",
      ar: "كي لا تؤدي إعادة تسليم الرسالة المكررة بعد انقطاع الشبكة إلى خصم المبلغ مرتين"
    },
    distractors: [
      {
        en: "Because Idempotency Keys compress serialized binary queue payloads down to zero bytes over Kafka TCP streams",
        ar: "لأن مفاتيح عدم التكرار تضغط حمولات الطابور الثنائية إلى صفر بايت عبر تدفقات Kafka في الشبكة"
      },
      {
        en: "Because distributed message brokers prohibit database primary keys unless randomized UUIDs overwrite rows hourly",
        ar: "لأن وسطاء الرسائل الموزعين يمنعون المفاتيح الأساسية في القاعدة ما لم يتم استبدال الصفوف عشوائيا كل ساعة"
      },
      {
        en: "So consumers can discard half of all incoming webhook notifications intentionally to lower cloud egress billing",
        ar: "ليتمكن المستهلكون من إهمال نصف الإشعارات الواردة عمدا لخفض تكاليف نقل البيانات السحابية"
      }
    ],
    explanation: {
      en: "At-Least-Once guarantees no message loss but may redeliver on lost ACKs; storing `idempotency_key` uniquely in the same DB transaction turns retries safe.",
      ar: "التسليم مرة على الأقل يحمي من الضياع لكنه قد يكرر الرسالة عند ضياع التأكيد؛ قيد المفتاح الفريد داخل نفس المعاملة يمنع التنفيذ المزدوج."
    }
  },
  {
    id: "V2-T5-105",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Observability",
    subtopic: "Tail Latency P95/P99 vs Mean",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do SRE teams monitor P95 and P99 tail latency alongside SLAs rather than relying solely on average (mean) response time?",
      ar: "لماذا تراقب فرق الاعتمادية مؤشرات P95 و P99 بدلا من الاكتفاء بمتوسط زمن الاستجابة (Mean)؟"
    },
    correct: {
      en: "Mean hides severe slow spikes experienced by the worst-off 1% to 5% of requests",
      ar: "المتوسط الحسابي يخفي الارتفاعات الشديدة في التأخير التي يعاني منها أسوأ 1% إلى 5% من الطلبات"
    },
    distractors: [
      {
        en: "Mean latency crashes Prometheus metrics scrapers whenever HTTP JSON responses finish below ten milliseconds",
        ar: "يعطّل متوسط الكمون أدوات جمع المقاييس كلما انتهت استجابات JSON السريعة تحت عشرة ملي ثانية"
      },
      {
        en: "P99 strictly ignores garbage collection pauses and cold cache misses so dashboards stay permanently green",
        ar: "يتجاهل مقياس P99 توقفات جامع القمامة وإخفاقات الكاش تماما لتبقى لوحات المراقبة خضراء دائما"
      },
      {
        en: "Percentiles reduce microservice trace correlation spans down into single plaintext ASCII console screenshots",
        ar: "تقلص المئينات مقاطع التتبع الموزع إلى لقطات شاشة نصية واحدة داخل الطرفية فقط"
      }
    ],
    explanation: {
      en: "If 99 requests take 10ms and 1 hits a 2000ms lock stall, the mean looks fine (~30ms) even though real users (especially fan-out pages) suffer 2-second freezes.",
      ar: "قد يبدو المتوسط 30 ملي ثانية ممتازا بينما يعاني أصحاب أعلى 1% من تجمد كامل لثانيتين، وتتفرد المئينات P95/P99 بكشف هذا الاختناق."
    }
  },

  // 4. unit-pm-initiation-scope (+5 -> 15 total: +3 project-charter, +2 scope-wbs)
  {
    id: "V2-T5-106",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Initiation",
    subtopic: "Project Charter Authority",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What organizational capability does a formally signed Project Charter immediately grant to the Project Manager?",
      ar: "ما الصلاحية التنظيمية التي يمنحها توقيع ميثاق المشروع (Project Charter) رسميا لمدير المشروع؟"
    },
    correct: {
      en: "Formal authority to assign organizational resources and authorize project work",
      ar: "السلطة الرسمية لتخصيص موارد المؤسسة والبدء الفعلي بأنشطة المشروع"
    },
    distractors: [
      {
        en: "Detailed hour-by-hour individual developer Git commit schedules and automated CI pipeline deployment passwords",
        ar: "جداول التزامات Git بالساعة لكل مبرمج وكلمات مرور النشر الآلي المباشر لبيئة الإنتاج"
      },
      {
        en: "Permission to modify agreed client scope silently without consulting sponsors or updating budget baselines",
        ar: "صلاحية تعديل نطاق العمل المتفق عليه مع العميل صامتا دون الرجوع للرعاة أو تحديث الميزانية"
      },
      {
        en: "Automatic legal ownership of third-party vendor source code repositories outside company governance contracts",
        ar: "ملكية قانونية تلقائية لمستودعات الشيفرة المصدرية للموردين الخارجيين خارج عقود الحوكمة"
      }
    ],
    explanation: {
      en: "The Project Charter formally authorizes the project's existence and empowers the PM to apply company budget, people, and cross-team resources.",
      ar: "يعلن ميثاق المشروع قيام المشروع رسميا ويمنح مديره التفويض اللازم لتوظيف الميزانية والفرق لخدمة أهداف العمل."
    }
  },
  {
    id: "V2-T5-107",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Initiation",
    subtopic: "Triple Constraint / Iron Triangle",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "According to the Iron Triangle (Scope, Schedule, Cost) with fixed quality, what happens if stakeholders double feature scope mid-project?",
      ar: "وفقا لمثلث القيود (النطاق، الزمن، التكلفة) مع ثبات الجودة، ماذا يحدث عند مضاعفة النطاق في منتصف المشروع؟"
    },
    correct: {
      en: "Schedule must extend, cost/resources must rise, or non-core features must drop",
      ar: "يجب تمديد الجدول الزمني أو زيادة التكلفة والموارد أو تقليص ميزات غير أساسية"
    },
    distractors: [
      {
        en: "Removing automated tests lets teams ship double scope on schedule with identical high production reliability",
        ar: "إزالة الاختبارات الآلية تتيح تسليم ضعف الميزات في الموعد نفسه وبنفس مستوى موثوقية الإنتاج العالية"
      },
      {
        en: "Schedule and budget naturally shrink proportionally whenever developers switch to larger sprint Jira tickets",
        ar: "ينكمش الزمن والميزانية تلقائيا بشكل تناسبي كلما تحوّل المطورون إلى بطاقات مهام أكبر في لوحة Jira"
      },
      {
        en: "Scope changes never influence schedule or cost once a waterfall Gantt chart has been exported to PDF",
        ar: "لا تؤثر تغييرات النطاق أبدا على الزمن أو التكلفة بعد تصدير مخطط Gantt الأولي إلى ملف PDF"
      }
    ],
    explanation: {
      en: "Quality suffers silently whenever PMs try to double scope without adjusting time or budget; explicit tradeoff negotiation keeps delivery sustainable.",
      ar: "زيادة النطاق مع تجميد الوقت والميزانية تضحّي حتما بالجودة (الديون التقنية والأعطال)، لذا لا بد من موازنة المثلث بوضوح."
    }
  },
  {
    id: "V2-T5-108",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Initiation",
    subtopic: "Business Case & ROI",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why must a Business Case and Benefits Management Plan be evaluated BEFORE initiating full engineering execution?",
      ar: "لماذا يجب تقييم دراسة الجدوى التجارية (Business Case) وخطة المنافع قبل بدء التنفيذ الهندسي الكامل؟"
    },
    correct: {
      en: "To verify the expected value justifies the investment cost and strategic need",
      ar: "للتأكد من أن العائد المتوقع يبرر تكلفة الاستثمار ويتوافق مع الأهداف الاستراتيجية"
    },
    distractors: [
      {
        en: "Because engineers refuse writing unit tests until marketing publishes promotional landing page banners first",
        ar: "لأن المهندسين يرفضون كتابة اختبارات الوحدات ما لم ينشر التسويق شعارات صفحة الهبوط الترويجية أولا"
      },
      {
        en: "To lock down exact database table column indexes and TCP port numbers before discovering customer needs",
        ar: "لتثبيت فهارس أعمدة قاعدة البيانات وأرقام منافذ TCP بدقة قبل استكشاف احتياجات العملاء"
      },
      {
        en: "Because accounting software disables cloud servers if code coverage drops below ninety percent on day one",
        ar: "لأن برامج المحاسبة توقف الخوادم السحابية إذا انخفضت تغطية الاختبارات تحت تسعين بالمئة في اليوم الأول"
      }
    ],
    explanation: {
      en: "Even a cleanly engineered product is a business failure if its build and maintenance cost exceeds the strategic or financial benefit delivered.",
      ar: "المشروع الناجح تقنيا يظل خسارة مؤسسية إذا لم يحقق قيمة اقتصادية أو استراتيجية تفوق تكلفته."
    }
  },
  {
    id: "V2-T5-109",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope Management",
    subtopic: "100% Rule of WBS",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What does the '100% Rule' require when constructing a Work Breakdown Structure (WBS)?",
      ar: "ماذا تشترط قاعدة الـ 100% عند بناء هيكل تفكيك العمل (WBS)؟"
    },
    correct: {
      en: "The WBS must capture 100% of in-scope project deliverables and exclude outside work",
      ar: "أن يغطي الهيكل 100% من مخرجات نطاق المشروع دون نقص ودون إدخال عمل خارج النطاق"
    },
    distractors: [
      {
        en: "Every team member must work at one hundred percent overtime utilization throughout every sprint of delivery",
        ar: "يجب أن يعمل كل فرد في الفريق بنسبة إشغال إضافي مئة بالمئة طوال كل سبرنت من مراحل التسليم"
      },
      {
        en: "Every leaf work package must share identical estimated hours regardless of actual technical engineering complexity",
        ar: "يجب أن تتساوى جميع حزم العمل الفرعية في الساعات المقدرة بغض النظر عن التباين الفعلي في التعقيد الهندسي"
      },
      {
        en: "Every requirement listed in a client wishlist counts as mandatory even if rejected by the change board",
        ar: "يعد كل طلب ورد في قائمة أمنيات العميل إلزاميا حتى لو تم رفضه رسميا من لجنة التغيير"
      }
    ],
    explanation: {
      en: "If work isn't inside the WBS, it isn't part of the project baseline; similarly, child packages under any parent node must sum to 100% of that node's scope.",
      ar: "قاعدة 100% تضمن شمول كل متطلبات النطاق المعتمد داخل الهيكل واستبعاد ما خارجه حتى لا يضيع عمل أو يتسلل عمل غير متفق عليه."
    }
  },
  {
    id: "V2-T5-110",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope Control",
    subtopic: "Gold Plating vs Change Control",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why is 'Gold Plating' (adding unrequested extra features to delight a client) treated as an anti-pattern in project management?",
      ar: "لماذا تُعد الإضافات التجميلية غير المطلوبة (Gold Plating) خطأ في إدارة المشاريع رغم حسن النية؟"
    },
    correct: {
      en: "It consumes time, adds untested risk, and increases maintenance cost without approval",
      ar: "تستهلك وقتا وتضيف مخاطر واختبارات وتكلفة صيانة دون موافقة أو طلب من العميل"
    },
    distractors: [
      {
        en: "Because adding extra UI animations guarantees faster database indexing speeds on legacy client servers cleanly",
        ar: "لأن إضافة حركات واجهة مستخدم إضافية تضمن تسريع فهارس قواعد البيانات على خوادم العملاء القديمة"
      },
      {
        en: "Because project sponsors automatically cancel software licenses whenever a team finishes features ahead of budget",
        ar: "لأن رعاة المشاريع يلغون تراخيص البرمجيات تلقائيا كلما أنهى الفريق الميزات قبل استهلاك الميزانية"
      },
      {
        en: "Because formal Change Control Boards prohibit documenting requested enhancements inside official release notes",
        ar: "لأن لجان التحكم في التغيير تمنع توثيق التحسينات المطلوبة داخل ملاحظات الإصدار الرسمية للمنتج"
      }
    ],
    explanation: {
      en: "Unrequested extras bypass impact analysis, cost schedule slack, and may break assumptions; any good new idea belongs in formal change/backlog prioritization first.",
      ar: "كل ميزة إضافية تعني كودا واختبارا وصيانة ومخاطر إضافية؛ الفكرة الجيدة تُعرض أولاً عبر بوابة الأولويات أو طلب التغيير الرسمي."
    }
  },

  // 5. unit-pm-estimation-scheduling (+5 -> 15 total: +3 estimation-techniques, +2 scheduling-critical-path)
  {
    id: "V2-T5-111",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation Accuracy",
    subtopic: "Cone of Uncertainty",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What key engineering insight does the 'Cone of Uncertainty' illustrate across a software project lifecycle?",
      ar: "ما الحقيقة الجوهرية التي يوضحها مخروط عدم اليقين (Cone of Uncertainty) عبر دورة حياة المشروع؟"
    },
    correct: {
      en: "Early estimates carry wide variance and narrow only as requirements and design stabilize",
      ar: "تقديرات البداية تحمل تباينا واسعا ولا يضيق هامش الخطأ إلا مع اتضاح المتطلبات والتصميم"
    },
    distractors: [
      {
        en: "Initial rough estimates made before discovery remain mathematically exact to the minute throughout deployment",
        ar: "تبقى التقديرات التقريبية الأولى الموضوعة قبل الاكتشاف دقيقة رياضيا للدقيقة الواحدة حتى الإطلاق النهائي"
      },
      {
        en: "Uncertainty grows wider strictly during final production deployment as bugs become impossible to estimate cleanly",
        ar: "يتسع عدم اليقين أكثر حصرا في مرحلة النشر النهائية إذ يستحيل تقدير إصلاح الأعطال المتبقية"
      },
      {
        en: "Replacing Fibonacci story points with rigid calendar minutes eliminates discovery risk on greenfield research",
        ar: "استبدال نقاط القصة بدقائق تقويمية جامدة يزيل تماما مخاطر الاستكشاف في الأبحاث والتطوير الجديد"
      }
    ],
    explanation: {
      en: "Before detailed scope clarity, estimates can easily vary by 4x; progressive elaboration narrows variance as prototypes and WBS work clarify unknowns.",
      ar: "في المراحل المبكرة يتراوح الخطأ غالبا بين ربع وأربعة أضعاف التقدير، ويتقلص تدريجيا كلما نضجت المواصفات والتجارب."
    }
  },
  {
    id: "V2-T5-112",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Three-Point Estimation",
    subtopic: "PERT Expected Duration & SD",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A backend migration task has Optimistic = 4 days, Most Likely = 7 days, and Pessimistic = 16 days. What is its PERT expected estimate?",
      ar: "مهمة ترحيل خادم تقديرها المتفائل = 4 أيام، والأرجح = 7 أيام، والمتشائم = 16 يوما. ما التقدير المتوقع وفق PERT؟"
    },
    correct: {
      en: "8 days",
      ar: "8 أيام"
    },
    distractors: [
      {
        en: "9 days computed by taking an unweighted arithmetic average across the three boundary points",
        ar: "9 أيام ناتجة عن أخذ المتوسط الحسابي غير الموزون للقيم الثلاث دون إعطاء وزن أكبر للأرجح"
      },
      {
        en: "7 days because PERT ignores pessimistic risk spikes completely when calculating milestone baselines",
        ar: "7 أيام لأن معادلة PERT تهمل القفزات المتشائمة للمخاطر تماما عند حساب الخط المرجعي"
      },
      {
        en: "12 days derived by doubling the standard deviation spread and adding it to the optimistic floor",
        ar: "12 يوما ناتجة عن مضاعفة الانحراف المعياري وإضافته إلى الحد المتفائل الأدنى"
      }
    ],
    explanation: {
      en: "`E = (O + 4M + P) / 6 = (4 + 4*7 + 16) / 6 = 48 / 6 = 8` days. Giving 4x weight to `M` preserves realism while accounting for skewed downside risks.",
      ar: "معادلة PERT: `(4 + 4*7 + 16) / 6 = 48 / 6 = 8` أيام، حيث تمنح القيمة الأكثر ترجيحا وزنا مضاعفا مع احترام احتمال التأخر المتشائم."
    }
  },
  {
    id: "V2-T5-113",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Agile Estimation",
    subtopic: "Story Points vs Hours",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What three factors do Story Points intentionally combine rather than measuring raw wall-clock hours?",
      ar: "ما العوامل الثلاثة التي تدمجها نقاط القصة (Story Points) عمدا بدلا من قياس الساعات الزمنية الخام؟"
    },
    correct: {
      en: "Relative effort, complexity, and uncertainty/risk",
      ar: "الجهد النسبي والتعقيد ومستوى عدم اليقين أو المخاطر"
    },
    distractors: [
      {
        en: "Exact senior engineer hourly salary rate, cloud server CPU core count, and monthly software seat fees",
        ar: "الأجر الساعي الدقيق للمهندس الأول وعدد أنوية خوادم السحابة ورسوم التراخيص الشهرية"
      },
      {
        en: "Strict calendar dates, number of Jira comment threads, and total Git diff line deletions across sprints",
        ar: "التواريخ التقويمية الصارمة وعدد تعليقات بطاقات Jira وإجمالي الأسطر المحذوفة في التزامات Git"
      },
      {
        en: "Client marketing priority tiers, office vacation calendar gaps, and quarterly tax depreciation estimates",
        ar: "أولويات التسويق لدى العميل وفجوات جدول الإجازات وتقديرات الإهلاك الضريبي الفصلية"
      }
    ],
    explanation: {
      en: "Two developers spend different clock hours on the same task, yet relative Story Points stay stable across the team and capture risk cleanly via Fibonacci spacing.",
      ar: "تختلف ساعات العمل من مطور لآخر بينما يبقى حجم التعقيد والمجهود النسبي والمخاطر ثابتا تقريبا عبر مقياس فيبوناتشي."
    }
  },
  {
    id: "V2-T5-114",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Schedule Compression",
    subtopic: "Crashing vs Fast Tracking",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does 'Fast Tracking' a critical path differ in risk from 'Crashing'?",
      ar: "كيف تختلف تقنية التتبع السريع (Fast Tracking) عن تقنية الضغط (Crashing) في ضغط المسار الحرج؟"
    },
    correct: {
      en: "Fast Tracking overlaps sequential tasks (rework risk); Crashing adds cost/resources",
      ar: "التتبع السريع يداخل المهام المتتابعة (مخاطرة إعادة العمل)؛ الضغط يضيف موارد وتكلفة"
    },
    distractors: [
      {
        en: "Crashing always removes mandatory integration security tests safely while Fast Tracking reduces hardware server bills",
        ar: "تقنية الضغط تزيل اختبارات التكامل والأمان بأمان دائما بينما يخفض التتبع السريع فواتير الخوادم"
      },
      {
        en: "Fast Tracking targets exclusively tasks with massive positive float while leaving the longest zero-float chain untouched",
        ar: "يستهدف التتبع السريع المهام ذات الهامش الزمني الكبير فقط مع ترك أطول سلسلة حرجة دون أي تغيير"
      },
      {
        en: "Crashing adds negative lag buffers to non-critical design milestones so client contracts extend by six additional weeks",
        ar: "يضيف الضغط مهلات تأخير سالبة إلى المعالم غير الحرجة كي تمتد عقود العملاء لستة أسابيع إضافية"
      }
    ],
    explanation: {
      en: "Both only shorten the schedule when applied to the Critical Path! Crashing trades money/people for speed, whereas Fast Tracking runs phases in parallel risking rework.",
      ar: "تتطلب كلتا التقنيتين استهداف المسار الحرج؛ الضغط يضحي بالميزانية لإضافة موارد، والتتبع السريع يوازي مراحل متتابعة فيعرضها لخطر إعادة العمل."
    }
  },
  {
    id: "V2-T5-115",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Critical Path Method",
    subtopic: "Total Float Calculation",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "If Activity B has Early Start = Day 4, Early Finish = Day 9, and Late Finish = Day 13, what is B's Total Float and is it critical?",
      ar: "إذا كان للنشاط B بداية مبكرة = اليوم 4 ونهاية مبكرة = اليوم 9 ونهاية متأخرة = اليوم 13، فما الفائض الكلي وهل هو حرج؟"
    },
    correct: {
      en: "4 days of float; not on the critical path",
      ar: "4 أيام فائض؛ وليس على المسار الحرج"
    },
    distractors: [
      {
        en: "Zero days of float; B sits on the critical path so even a half-day slip delays project completion",
        ar: "صفر يوم فائض؛ النشاط على المسار الحرج وأي تأخير لنصف يوم يؤخر تسليم المشروع بالكامل"
      },
      {
        en: "9 days of float derived by adding Early Start and Early Finish before subtracting Late Finish constraints",
        ar: "9 أيام فائض ناتجة عن جمع البداية المبكرة والنهاية المبكرة قبل طرح قيود النهاية المتأخرة"
      },
      {
        en: "13 days of float assuming all upstream predecessor milestones finish instantaneously on Day zero",
        ar: "13 يوما من الفائض بافتراض انتهاء جميع المهام السابقة الممهدة فوريا في اليوم صفر"
      }
    ],
    explanation: {
      en: "`Total Float = LF - EF = 13 - 9 = 4` days (likewise `LS - ES = 8 - 4 = 4`). Non-critical tasks with positive float can slip up to 4 days without delaying project delivery.",
      ar: "`الفائض الكلي = النهاية المتأخرة - النهاية المبكرة = 13 - 9 = 4` أيام، وبما أن الفائض موجب فالنشاط ليس حرجا."
    }
  },

  // 6. unit-pm-kanban-metrics (+5 -> 15 total: +3 kanban-flow, +2 metrics-reporting)
  {
    id: "V2-T5-116",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Flow",
    subtopic: "Little's Law Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "According to Little's Law (`Lead Time = WIP / Throughput`), if a Kanban team cuts WIP from 12 items to 6 while Throughput stays 3 items/week, what happens to Lead Time?",
      ar: "وفقا لقانون ليتل (`زمن التنفيذ = العمل الجاري / الإنتاجية`)، إذا خفض الفريق العمل الجاري من 12 إلى 6 وبقيت الإنتاجية 3 أسبوعيا، ماذا يحدث لزمن التنفيذ؟"
    },
    correct: {
      en: "Average lead time drops in half from 4 weeks to 2 weeks",
      ar: "ينخفض متوسط زمن التنفيذ إلى النصف من 4 أسابيع إلى أسبوعين"
    },
    distractors: [
      {
        en: "Average lead time doubles from 4 weeks to 8 weeks because fewer concurrent tasks starve downstream QA columns",
        ar: "يتضاعف متوسط زمن التنفيذ من 4 إلى 8 أسابيع لأن قلة المهام المتزامنة تجوّع أعمدة اختبار الجودة"
      },
      {
        en: "Lead time remains strictly fixed at 4 weeks unless developers double their daily pull request commit speeds",
        ar: "يبقى زمن التنفيذ ثابتا عند 4 أسابيع ما لم يضاعف المطورون سرعة رفع طلبات الدمج اليومية"
      },
      {
        en: "Throughput rises automatically to twelve items per week simply by removing two board columns permanently",
        ar: "ترتفع الإنتاجية تلقائيا إلى اثنتي عشرة مهمة أسبوعيا بمجرد حذف عمودين من اللوحة نهائيا"
      }
    ],
    explanation: {
      en: "`12 / 3 = 4` weeks vs `6 / 3 = 2` weeks! Limiting WIP is the single fastest empirical lever to reduce cycle time and stop thrashing across context switches.",
      ar: "`12 / 3 = 4` أسابيع مقابل `6 / 3 = 2`! تحديد سقف العمل الجاري WIP يقلص زمن الانتظار ويحد من تشتت الفريق بين عدة مهام."
    }
  },
  {
    id: "V2-T5-117",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Mechanics",
    subtopic: "Flow Efficiency vs Wait Time",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A ticket spends 18 hours waiting in Code Review/QA queues and 6 hours in active hands-on work. What is its Flow Efficiency?",
      ar: "تذكرة بقيت 18 ساعة في طوابير الانتظار للمراجعة والاختبار و6 ساعات عمل فعلي. ما كفاءة التدفق (Flow Efficiency)؟"
    },
    correct: {
      en: "25% (6 active hours out of 24 total lead-time hours)",
      ar: "25% (6 ساعات عمل نشط من أصل 24 ساعة إجمالية)"
    },
    distractors: [
      {
        en: "75% calculated by dividing idle wait queue hours by the total combined calendar cycle duration cleanly",
        ar: "75% محسوبة بقسمة ساعات الانتظار الخاملة في الطوابير على إجمالي زمن الدورة الكلي بدقة"
      },
      {
        en: "33.3% determined by dividing active coding minutes strictly by the blocked review waiting duration alone",
        ar: "33.3% ناتجة عن قسمة وقت البرمجة النشط حصرا على مدة انتظار المراجعة المحجوبة وحدها"
      },
      {
        en: "100% because every software story remaining on an active sprint board counts as active engineering delivery",
        ar: "100% لأن كل قصة برمجية باقية على لوحة السبرنت النشطة تعد عملا هندسيا فعالا بالكامل"
      }
    ],
    explanation: {
      en: "`Flow Efficiency = Active Work Time / Total Lead Time = 6 / (6 + 18) = 25%`. Improving speed comes mainly from eliminating wait queues (handoffs/reviews), not typing code faster.",
      ar: "`كفاءة التدفق = زمن العمل الفعلي / الزمن الكلي = 6 / 24 = 25%`، ما يكشف أن تسريع التسليم يركز على تقليل الانتظار والاختناقات لا الكتابة."
    }
  },
  {
    id: "V2-T5-118",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Policies",
    subtopic: "Cumulative Flow Diagram",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "On a Cumulative Flow Diagram (CFD), what operational bottleneck is signaled when the 'In Testing' band keeps widening vertically over several weeks?",
      ar: "في مخطط التدفق التراكمي (CFD)، علامَ يدل استمرار اتساع شريط 'قيد الاختبار' عموديا لعدة أسابيع؟"
    },
    correct: {
      en: "Work enters Testing faster than QA completes it, growing WIP and delaying delivery",
      ar: "تدخل المهام للاختبار أسرع مما يُنهيه الفريق، فيتكدس العمل ويتأخر التسليم"
    },
    distractors: [
      {
        en: "Engineers stopped pushing new code upstream completely while finished Done deployments accelerated twofold",
        ar: "توقف المهندسون كليا عن دفع شيفرات جديدة مع تسارع عمليات النشر المنجزة إلى الضعف"
      },
      {
        en: "WIP limits across all upstream columns stayed too low, keeping test environments completely idle all sprint",
        ar: "انخفضت حدود العمل الجاري في الأعمدة السابقة كثيرا فبقيت بيئات الاختبار خاملة طوال السبرنت"
      },
      {
        en: "Customer production defect rates dropped to zero so validation tickets skipped quality verification altogether",
        ar: "انخفضت أخطاء الإنتاج عند العملاء إلى الصفر فتجاوزت البطاقات مرحلة فحص الجودة بالكامل"
      }
    ],
    explanation: {
      en: "Vertical height between lines in a CFD shows WIP in that stage, while horizontal distance shows Lead Time; a widening band visually exposes a growing queue bottleneck.",
      ar: "يمثل الارتفاع العمودي للشريط حجم العمل المتراكم في تلك المرحلة، واتساعه يعني دخول عمل أكثر من قدرة المخرجات فيتكون عنق زجاجة."
    }
  },
  {
    id: "V2-T5-119",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Earned Value Management",
    subtopic: "CPI and SPI Interpretation",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A project reports Cost Performance Index CPI = 0.80 and Schedule Performance Index SPI = 1.15. What does this tell leadership?",
      ar: "أظهر تقرير القيمة المكتسبة CPI = 0.80 و SPI = 1.15. ما الدلالة الدقيقة لهذه الأرقام للإدارة؟"
    },
    correct: {
      en: "The project is ahead of schedule but running significantly over budget",
      ar: "المشروع متقدم على الجدول الزمني لكنه يتجاوز الميزانية المخططة بوضوح"
    },
    distractors: [
      {
        en: "The project is falling far behind schedule while spending twenty percent less cash than planned originally",
        ar: "المشروع متأخر جدا عن الجدول الزمني مع توفير عشرين بالمئة من النفقات المالية مقارنة بالخطة الأصلية"
      },
      {
        en: "Both cost efficiency and schedule delivery speed are twenty percent healthier than the approved baseline",
        ar: "كل من كفاءة التكلفة وسرعة التسليم الزمني أفضل بنسبة عشرين بالمئة من الخط المرجعي المعتمد"
      },
      {
        en: "All project scope deliverables finished early with zero financial variance left inside contingency reserves",
        ar: "انتهت جميع مخرجات نطاق المشروع مبكرا دون أي انحراف مالي متبق داخل احتياطيات الطوارئ"
      }
    ],
    explanation: {
      en: "In Earned Value (`EV`): `< 1.0` means bad performance (`CPI = EV/AC = 0.80` -> over budget), while `> 1.0` means favorable (`SPI = EV/PV = 1.15` -> ahead of schedule).",
      ar: "في إدارة القيمة المكتسبة: القيمة أقل من 1.0 تعني تراجعا (`CPI=0.80` تجاوز ميزانية)، وأكبر من 1.0 تعني تفوقا (`SPI=1.15` سبق زمني)."
    }
  },
  {
    id: "V2-T5-120",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Agile Reporting",
    subtopic: "Velocity Misuse",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why should engineering leadership NEVER compare Sprint Velocity numbers across two different Scrum teams as a productivity KPI?",
      ar: "لماذا يمنع قياس ومقارنة سرعة السبرنت (Velocity) بين فريقين مختلفين كمؤشر أداء إنتاجي؟"
    },
    correct: {
      en: "Each team calibrates story points differently, so comparisons incentivize inflation",
      ar: "لكل فريق معايرة نسبية خاصة لنقاط القصة، والمقارنة تدفع لتضخيم التقديرات"
    },
    distractors: [
      {
        en: "Because Velocity strictly counts raw lines of production TypeScript written per developer every Friday afternoon",
        ar: "لأن السرعة تحسب حصرا عدد أسطر الشيفرة المكتوبة لكل مطور كل يوم جمعة بعد الظهر بشكل مطلق"
      },
      {
        en: "Because Scrum teams intentionally forbid estimating backlog items once they ship their first software release",
        ar: "لأن فرق Scrum تمنع تقدير عناصر قائمة المنتج عمدا بمجرد إطلاق أول نسخة من البرمجيات"
      },
      {
        en: "Because Velocity resets randomly each month whenever sprint lengths exceed exactly five consecutive business days",
        ar: "لأن السرعة تُصفّر عشوائيا كل شهر كلما تجاوزت مدة السبرنت خمسة أيام عمل متتالية بالضبط"
      }
    ],
    explanation: {
      en: "Goodhart's Law: when Team A's '5-point' baseline equals Team B's '2 points', cross-team comparison turns velocity into a vanity metric instead of a forecasting tool.",
      ar: "نقاط القصة مقياس نسبي داخلي لتخطيط الفريق الواحد فقط؛ تحويلها لمقارنة إدارية بين الفرق يدمر مصداقيتها ويشجع النفخ المصطنع."
    }
  },

  // 7. unit-pm-risk-stakeholders (+5 -> 15 total: +3 risk-management, +2 stakeholder-communication)
  {
    id: "V2-T5-121",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Analysis",
    subtopic: "Expected Monetary Value (EMV)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A cloud migration risk has a 30% probability of occurring and a $40,000 outage impact. What is its Expected Monetary Value (EMV) reserve?",
      ar: "خطر في الترحيل السحابي احتمال حدوثه 30% وتكلفة أثره 40,000 دولار. ما القيمة النقدية المتوقعة (EMV) اللازمة كاحتياطي؟"
    },
    correct: {
      en: "$12,000",
      ar: "12,000 دولار"
    },
    distractors: [
      {
        en: "$40,000 assuming every single low-probability risk triggers simultaneously at full financial loss",
        ar: "40,000 دولار بافتراض تحقق جميع المخاطر منخفضة الاحتمال معا بأقصى خسارة مالية كاملة"
      },
      {
        en: "$1,333 obtained by dividing the total outage cost evenly across the thirty-percent risk likelihood",
        ar: "1,333 دولار ناتجة عن قسمة إجمالي تكلفة التعطل بالتساوي على نسبة احتمال الخطر البالغة ثلاثين"
      },
      {
        en: "$28,000 representing the remaining seventy-percent probability buffer outside active sprint tasks",
        ar: "28,000 دولار تمثل هامش الاحتمال المتبقي البالغ سبعين بالمئة خارج مهام السبرنت النشطة"
      }
    ],
    explanation: {
      en: "`EMV = Probability * Impact = 0.30 * $40,000 = $12,000`. Summing EMV across identified risks gives a data-backed Contingency Reserve estimate.",
      ar: "القيمة النقدية المتوقعة = الاحتمال * الأثر = `0.30 * 40,000 = 12,000` دولار، وتفيد في تسعير احتياطي الطوارئ."
    }
  },
  {
    id: "V2-T5-122",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Strategies",
    subtopic: "Risk Mitigation vs Avoidance vs Transfer",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When an engineering team replaces custom cryptography code with a managed cloud KMS provider, which risk response strategy is applied?",
      ar: "عندما يستبدل الفريق كتابة تشفير مخصص بخدمة إدارة مفاتيح سحابية مدارة (KMS)، فأي استراتيجية استجابة للمخاطر يطبقها؟"
    },
    correct: {
      en: "Risk Transfer (plus Mitigation of key-handling errors)",
      ar: "نقل المخاطرة (Risk Transfer) مع تقليل أخطاء إدارة المفاتيح"
    },
    distractors: [
      {
        en: "Passive Risk Acceptance by leaving known security vulnerabilities unpatched inside production user services",
        ar: "القبول السلبي للمخاطرة عبر ترك الثغرات الأمنية المعروفة دون معالجة داخل خدمات المستخدمين الإنتاجية"
      },
      {
        en: "Risk Exploitation aimed at maximizing the probability of a deliberate third-party encryption outage occurring",
        ar: "استغلال المخاطرة الهادف إلى تعظيم احتمالية حدوث انقطاع متعمد لخدمات التشفير الخارجية"
      },
      {
        en: "Scope Gold Plating by forcing backend teams to invent proprietary cryptographic hash protocols cleanly",
        ar: "الزخرفة الزائدة للنطاق بإجبار فرق الخادم على ابتكار خوارزميات تجزئة وتشفير مملوكة خاصة بها"
      }
    ],
    explanation: {
      en: "Using managed specialist platforms, SLAs, or insurance shifts operational risk liability to an external specialized vendor (Transfer).",
      ar: "إسناد الوظائف الحساسة لجهات متخصصة بعقود خدمة أو تأمين ينقل عبء المخاطرة التشغيلية إلى طرف خارجي مؤهل."
    }
  },
  {
    id: "V2-T5-123",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Reserves & Governance",
    subtopic: "Contingency vs Management Reserve",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Who controls spending from the 'Management Reserve' allocated for unforeseeable 'unknown-unknowns'?",
      ar: "من يملك صلاحية الصرف من احتياطي الإدارة (Management Reserve) المخصص للمجاهيل غير المتوقعة؟"
    },
    correct: {
      en: "Senior management / sponsor approval is required outside the PM's baseline budget",
      ar: "يتطلب موافقة الإدارة العليا أو راعي المشروع لكونه خارج خط الأساس"
    },
    distractors: [
      {
        en: "Junior developers spend directly from it daily without logging change requests or notifying project leads",
        ar: "ينفق منه المطورون المبتدئون مباشرة يوميا دون تسجيل طلبات تغيير أو إخطار قادة المشروع"
      },
      {
        en: "The Project Manager allocates it unilaterally for every known risk already logged inside the risk register",
        ar: "يخصصه مدير المشروع منفردا لكل مخاطرة معروفة مسجلة مسبقا داخل سجل المخاطر الرئيسي"
      },
      {
        en: "Automated cloud billing monitors convert unused contingency reserves into marketing ad credits every Friday",
        ar: "تحوّل مراقبات الفوترة السحابية الاحتياطيات غير المستغلة تلقائيا إلى أرصدة إعلانات تسويقية كل جمعة"
      }
    ],
    explanation: {
      en: "Contingency Reserve sits INSIDE the Cost Baseline for known-unknowns (PM authority); Management Reserve sits OUTSIDE the baseline for unknown-unknowns.",
      ar: "احتياطي الطوارئ (Contingency) للمخاطر المعروفة ويديره مدير المشروع؛ أما احتياطي الإدارة فخارج الخط المرجعي ويتطلب موافقة عليا."
    }
  },
  {
    id: "V2-T5-124",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Stakeholder Engagement",
    subtopic: "Power/Interest Grid",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "On a Stakeholder Power/Interest Matrix, how should you engage an executive with HIGH Power and LOW daily Interest?",
      ar: "في مصفوفة القوة والاهتمام، كيف تتعامل مع مسؤول تنفيذي يملك قوة عالية واهتماما يوميا منخفضا؟"
    },
    correct: {
      en: "Keep Satisfied with concise milestone summaries without overwhelming detail",
      ar: "حافظ على رضاه (Keep Satisfied) بملخصات المعالم دون إغراقه بالتفاصيل اليومية"
    },
    distractors: [
      {
        en: "Monitor minimally with zero visibility into milestone risks or compliance launches until contract expiration",
        ar: "راقبه بالحد الأدنى فقط دون أي اطلاع على مخاطر المعالم أو إطلاقات الامتثال حتى نهاية العقد"
      },
      {
        en: "Invite them into every daily fifteen-minute engineering standup and Slack bug-triage debug channel",
        ar: "ادعه يوميا إلى جميع اجتماعات الوقوف الهندسية ذات الخمس عشرة دقيقة وقنوات تتبع الأعطال المباشرة"
      },
      {
        en: "Delegate final project charter sign-off strictly to external support staff with low authority and interest",
        ar: "فوّض اعتماد ميثاق المشروع النهائي حصرا لموظفي الدعم الخارجي ذوي النفوذ والاهتمام المحدودين"
      }
    ],
    explanation: {
      en: "Quadrants: High Power/High Interest = Manage Closely; High Power/Low Interest = Keep Satisfied; Low Power/High Interest = Keep Informed; Low/Low = Monitor.",
      ar: "أصحاب القوة العالية والاهتمام المنخفض يُرضون عبر تقارير تنفيذية موجزة؛ فإهمالهم خطير وإغراقهم بالتفاصيل يزعجهم."
    }
  },
  {
    id: "V2-T5-125",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Responsibility Assignment",
    subtopic: "RACI Accountability Rule",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What strict rule governs the 'A' (Accountable) column for every deliverable row in a RACI matrix?",
      ar: "ما القاعدة الصارمة التي تحكم حرف 'A' (المساءَل/المعتمد) في كل صف مخرج داخل مصفوفة RACI؟"
    },
    correct: {
      en: "Exactly ONE person must hold Accountable sign-off for each row",
      ar: "يجب تعيين شخص واحد فقط كمساءَل نهائي (Accountable) لكل صف مخرج"
    },
    distractors: [
      {
        en: "Every single team member and executive sponsor shares the Accountable role equally to split blame collectively",
        ar: "يتشارك كل عضو في الفريق وراعي المشروع دور المساءَل النهائي بالتساوي لتوزيع المسؤولية جماعيا بالكامل"
      },
      {
        en: "Only the Informed stakeholders are legally allowed to execute hands-on code commits inside that row",
        ar: "يُسمح فقط لأصحاب المصلحة المبلَّغين (Informed) بتنفيذ التزامات الشيفرة الفعلية داخل ذلك الصف"
      },
      {
        en: "Rows with zero Accountable owners automatically pass QA gates whenever sprint deadlines expire cleanly",
        ar: "الصفوف الخالية من أي مالك مساءَل تجتاز بوابات ضمان الجودة تلقائيا بمجرد انتهاء مهلة السبرنت"
      }
    ],
    explanation: {
      en: "Multiple 'A's create diffused ownership where everyone assumes someone else approved it; zero 'A's means nobody owns the outcome. Multiple 'R's (Responsible workers) are fine, one 'A' per deliverable.",
      ar: "إذا تعدد الـ A ضاعت المسؤولية النهائية، وإذا غاب فلن يتابع أحد الاعتماد؛ يمكن تعدد المنفذين R لكن المعتمد A واحد فقط."
    }
  }
];

export const NEW_UNITS_TOPUP35_V2_BUNDLE = buildScopedQuestions(specs);
