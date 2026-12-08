import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const specs: ScopedQuestionSpec[] = [
  // =========================================================================
  // UNIT 1: OOP Classes & Encapsulation (unit-oop-classes-encapsulation)
  // =========================================================================

  // Session A: sess-oop-classes-constructors (V2-T5-001 .. V2-T5-005)
  {
    id: "V2-T5-001",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-constructors-lifecycle",
    domain: "oop",
    topic: "Classes and Objects",
    subtopic: "Blueprint vs Instance",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the fundamental relationship between a class and an object in object-oriented programming?",
      ar: "ما العلاقة الأساسية بين الصنف (Class) والكائن (Object) في البرمجة كائنية التوجه؟"
    },
    correct: {
      en: "A class defines the structure and behavior template, while an object is a concrete runtime instance allocated from it",
      ar: "الصنف يحدد القالب للبنية والسلوك، بينما الكائن نسخة فعلية تُنشأ منه في الذاكرة وقت التشغيل"
    },
    distractors: [
      {
        en: "An object is a compile-time source file template that generates multiple unrelated classes automatically during program linking",
        ar: "الكائن هو قالب ملف مصدري وقت الترجمة يولّد عدة أصناف غير مرتبطة تلقائيا أثناء مرحلة ربط البرنامج"
      },
      {
        en: "A class stores live mutable field values in heap memory, whereas objects only hold static method signatures",
        ar: "الصنف يخزن قيم الحقول المتغيرة الحية في الذاكرة الديناميكية، بينما الكائنات تحتفظ بتواقيع الدوال الثابتة فقط"
      },
      {
        en: "Classes and objects are identical terms in memory layout, differing only by whether fields use camelCase or PascalCase",
        ar: "الصنف والكائن مصطلحان متطابقان في تخطيط الذاكرة ويختلفان فقط في طريقة تسمية الحقول برمجيا"
      }
    ],
    explanation: {
      en: "A class is a type definition (fields + methods) with no per-instance state of its own; instantiating it creates objects, each owning its own instance fields in memory.",
      ar: "الصنف تعريف لنوع بيانات يجمع الحقول والدوال دون حالة خاصة به، وعند إنشاء كائن منه يحصل كل كائن على نسخته المستقلة من الحقول."
    }
  },
  {
    id: "V2-T5-002",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-constructors-lifecycle",
    domain: "oop",
    topic: "Constructors",
    subtopic: "Purpose of Constructors",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do classes define constructors instead of leaving callers to assign every field manually after creation?",
      ar: "لماذا تعرّف الأصناف دوال بناء (Constructors) بدلا من ترك المستدعي يضبط كل حقل يدويا بعد الإنشاء؟"
    },
    correct: {
      en: "Constructors guarantee every new object starts in a valid, initialized state",
      ar: "تضمن دوال البناء أن يبدأ كل كائن جديد في حالة صالحة ومهيأة بالكامل"
    },
    distractors: [
      {
        en: "Constructors compress all object fields into read-only CPU registers so garbage collectors skip scanning the heap",
        ar: "تقوم دوال البناء بضغط جميع حقول الكائن داخل مسجلات المعالج للقراءة فقط كي يتجاوز جامع القمامة فحص الكومة"
      },
      {
        en: "Constructors replace method dispatch tables at runtime, allowing static functions to override private instance fields",
        ar: "تستبدل دوال البناء جداول استدعاء الدوال وقت التشغيل مما يسمح للدوال الثابتة بتجاوز الحقول الخاصة"
      },
      {
        en: "Manual field assignment causes compilation failure in all OOP languages whenever a class contains more than two variables",
        ar: "يؤدي إسناد الحقول يدويا إلى فشل الترجمة في جميع اللغات الكائنية عندما يحتوي الصنف على أكثر من متغيرين"
      }
    ],
    explanation: {
      en: "A constructor runs automatically at instantiation to initialize fields, acquire needed resources, and enforce initial class invariants before any method is called.",
      ar: "تُنفّذ دالة البناء تلقائيا عند إنشاء الكائن لتهيئة الحقول وحجز الموارد وضمان تحقق شروط الصنف قبل استدعاء أي دالة."
    }
  },
  {
    id: "V2-T5-003",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-constructors-lifecycle",
    domain: "oop",
    topic: "Constructors",
    subtopic: "Constructor Overloading",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What happens in languages like Java or C# when you add a parameterized constructor to a class that previously had no explicit constructors?",
      ar: "ماذا يحدث في لغات مثل Java أو C# عند إضافة دالة بناء بمعاملات إلى صنف لم يكن يحتوي على أي دالة بناء صريحة؟"
    },
    correct: {
      en: "The compiler stops generating the implicit no-argument default constructor",
      ar: "يتوقف المترجم عن توليد دالة البناء الافتراضية الخالية من المعاملات تلقائيا"
    },
    distractors: [
      {
        en: "The runtime merges the parameterized constructor with the implicit no-argument constructor by filling missing inputs with random values",
        ar: "يدمج وقت التشغيل دالة البناء ذات المعاملات مع الافتراضية عبر ملء المدخلات الناقصة بقيم عشوائية"
      },
      {
        en: "The compiler automatically marks the class as abstract so subclasses must implement the missing zero-argument constructor",
        ar: "يحوّل المترجم الصنف تلقائيا إلى صنف مجرد ليُلزم الأصناف الفرعية بتنفيذ دالة البناء الصفرية"
      },
      {
        en: "Every existing subclass inherits a hidden copy of the zero-argument constructor unless marked final or sealed",
        ar: "يرث كل صنف فرعي نسخة مخفية من دالة البناء الصفرية ما لم يُعلن الصنف نهائيا أو مغلقا"
      }
    ],
    explanation: {
      en: "Compilers synthesize a default no-arg constructor only when zero constructors are declared. Defining any custom constructor suppresses it, so `new MyClass()` fails unless you also declare a no-arg constructor.",
      ar: "يولّد المترجم دالة بناء افتراضية بدون معاملات فقط عند غياب أي دالة بناء مصرح بها؛ وبمجرد تعريف دالة بناء مخصصة يجب كتابة الافتراضية صراحة إذا أردت استخدامها."
    }
  },
  {
    id: "V2-T5-004",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-constructors-lifecycle",
    domain: "oop",
    topic: "State Initialization",
    subtopic: "Instance vs Static Fields",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Suppose `UserAccount` has an instance field `balance` and a static field `totalAccounts`. If you create three `UserAccount` objects, how are these fields stored?",
      ar: "لنفترض أن الصنف `UserAccount` يحتوي على حقل نسخة `balance` وحقل ساكن `totalAccounts`. عند إنشاء ثلاثة كائنات منه، كيف تُخزن هذه الحقول؟"
    },
    correct: {
      en: "Each object owns its own `balance`, while all three share a single `totalAccounts` belonging to the class",
      ar: "يمتلك كل كائن نسخته المستقلة من `balance`، بينما تشترك الكائنات الثلاثة في متغير `totalAccounts` واحد تابع للصنف"
    },
    distractors: [
      {
        en: "Each object receives separate copies of both `balance` and `totalAccounts`, synchronized manually whenever any constructor finishes",
        ar: "يحصل كل كائن على نسخة منفصلة من `balance` ومن `totalAccounts` وتتم مزامنتهما يدويا بعد انتهاء كل دالة بناء"
      },
      {
        en: "The static field `totalAccounts` is re-initialized to zero inside every new instance before `balance` is assigned",
        ar: "يُعاد تهيئة الحقل الساكن `totalAccounts` إلى الصفر داخل كل كائن جديد قبل إسناد قيمة `balance`"
      },
      {
        en: "Both `balance` and `totalAccounts` reside in one shared class table unless `balance` is marked `const`",
        ar: "يُخزن كل من `balance` و`totalAccounts` في جدول مشترك واحد للصنف ما لم يُعرّف `balance` كقيمة ثابتة"
      }
    ],
    explanation: {
      en: "Instance fields represent per-object state (3 separate `balance` values), whereas static (class-level) fields have one shared storage location across the entire class.",
      ar: "حقول النسخة تخص كل كائن على حدة، أما الحقول الساكنة (static) فترتبط بالصنف نفسه وتتقاسمها جميع الكائنات."
    }
  },
  {
    id: "V2-T5-005",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-constructors-lifecycle",
    domain: "oop",
    topic: "Constructors",
    subtopic: "Constructor Chaining & Validation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the main benefit of constructor chaining (calling `this(...)` from an overloaded constructor to a primary constructor)?",
      ar: "ما الفائدة الرئيسية من تسلسل دوال البناء (استدعاء `this(...)` من دالة بناء إلى دالة بناء أساسية)؟"
    },
    correct: {
      en: "It centralizes initialization and validation logic in one place, avoiding duplicated checks",
      ar: "يركز منطق التهيئة والتحقق في مكان واحد مما يمنع تكرار الشروط"
    },
    distractors: [
      {
        en: "It forces the runtime allocator to place all overloaded objects contiguously in stack memory rather than on the heap",
        ar: "يجبر مخصص الذاكرة على وضع جميع الكائنات متجاورة في المكدس بدلا من الكومة لتسريع استدعاء الدوال"
      },
      {
        en: "It automatically converts mutable instance fields into thread-local variables without needing synchronization locks",
        ar: "يحوّل الحقول القابلة للتعديل تلقائيا إلى متغيرات محلية للخيط دون الحاجة إلى أقفال تزامن"
      },
      {
        en: "It prevents derived classes from invoking `super(...)` when extending the base class hierarchy",
        ar: "يمنع الأصناف الفرعية من استدعاء `super(...)` عند توسيع التسلسل الهرمي للصنف الأساسي"
      }
    ],
    explanation: {
      en: "Delegating overloaded constructors to a single canonical constructor ensures default values and validation rules are maintained in one place instead of drifting across copies.",
      ar: "توجيه دوال البناء الإضافية إلى دالة بناء رئيسية واحدة يضمن توحيد القيم الافتراضية وقواعد التحقق دون تكرار عرضة للأخطاء."
    }
  },

  // Session B: sess-oop-encapsulation-access (V2-T5-006 .. V2-T5-010)
  {
    id: "V2-T5-006",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-encapsulation",
    domain: "oop",
    topic: "Encapsulation",
    subtopic: "Protecting Invariants",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why should a `BankAccount` class make its `balance` field `private` instead of `public`?",
      ar: "لماذا ينبغي أن يجعل الصنف `BankAccount` حقل `balance` خاصا (`private`) بدلا من عام (`public`)؟"
    },
    correct: {
      en: "To prevent external code from bypassing validation rules like rejecting negative withdrawals",
      ar: "لمنع الكود الخارجي من تجاوز قواعد التحقق مثل رفض السحب بقيمة سالبة"
    },
    distractors: [
      {
        en: "Because `public` fields cannot store floating-point or decimal numbers in strongly typed object-oriented runtimes",
        ar: "لأن الحقول العامة لا تستطيع تخزين الأعداد العشرية في بيئات التشغيل ذات الأنواع الصارمة"
      },
      {
        en: "Because marking a field `private` automatically encrypts its bytes in RAM against operating system inspection",
        ar: "لأن جعل الحقل خاصا يشفر بايتاته تلقائيا في الذاكرة العشوائية لحمايته من فحص نظام التشغيل"
      },
      {
        en: "Because only `private` fields are eligible to be initialized inside a parameterized constructor",
        ar: "لأن الحقول الخاصة فقط هي التي يمكن تهيئتها داخل دالة بناء ذات معاملات"
      }
    ],
    explanation: {
      en: "If `balance` is `public`, any caller can execute `account.balance = -5000`, breaking domain invariants. Hiding it behind controlled methods like `deposit()` and `withdraw()` enforces valid transitions.",
      ar: "إذا كان الحقل عاما فيمكن لأي مستدعٍ تعيين رصيد سالب مباشرة، أما إخفاؤه خلف دوال مثل الإيداع والسحب فيفرض قواعد الصحة دائما."
    }
  },
  {
    id: "V2-T5-007",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-encapsulation",
    domain: "oop",
    topic: "Access Modifiers",
    subtopic: "Public vs Private vs Protected",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In typical OOP languages (Java, C++, C#), which access modifier allows a member to be accessed by the declaring class and its subclasses, but not unrelated external classes?",
      ar: "في لغات البرمجة كائنية التوجه الشائعة (Java وC++ وC#)، أي محدد وصول يسمح للصنف نفسه وأصنافه الفرعية بالوصول إلى العضو دون بقية الأصناف الخارجية غير المرتبطة؟"
    },
    correct: {
      en: "`protected`",
      ar: "`protected` (محمي)"
    },
    distractors: [
      {
        en: "`private` - which also restricts derived subclasses from reading or overriding the member directly",
        ar: "`private` (خاص) - والذي يمنع الأصناف المشتقة أيضا من قراءة العضو أو الوصول إليه مباشرة"
      },
      {
        en: "`public` - which exposes the member across every module and external consumer without restriction",
        ar: "`public` (عام) - والذي يكشف العضو لجميع الوحدات والمستهلكين الخارجيين بلا قيود"
      },
      {
        en: "`static` - which controls whether a field belongs to a class rather than controlling inheritance visibility",
        ar: "`static` (ساكن) - والذي يحدد ارتباط العضو بالصنف بدلا من التحكم في صلاحية الوصول الوراثي"
      }
    ],
    explanation: {
      en: "`private` limits access to the declaring class, `public` opens access everywhere, and `protected` grants access to subclasses (plus same-package in Java) while hiding it from unrelated callers.",
      ar: "المحدد `private` يقصر الوصول على الصنف نفسه، و`public` يفتحه للجميع، بينما يمنح `protected` صلاحية الوصول للأصناف الفرعية دون المستدعين الخارجيين."
    }
  },
  {
    id: "V2-T5-008",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-encapsulation",
    domain: "oop",
    topic: "Getters and Setters",
    subtopic: "Defensive Copying",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A `Schedule` class stores a `private` mutable list `events` and returns a direct reference to it in `getEvents()`. Why does this break encapsulation?",
      ar: "يخزن الصنف `Schedule` قائمة قابلة للتعديل خاصة `events` ويعيد مرجعا مباشرا لها من الدالة `getEvents()`. لماذا يكسر هذا مبدأ التغليف؟"
    },
    correct: {
      en: "Callers can mutate the returned list directly, altering internal state without going through `Schedule` methods",
      ar: "يستطيع المستدعي تعديل القائمة العائدة مباشرة وتغيير الحالة الداخلية دون المرور بدوال `Schedule`"
    },
    distractors: [
      {
        en: "Returning a private field reference causes a compile-time type mismatch in all garbage-collected languages",
        ar: "إرجاع مرجع لحقل خاص يسبب خطأ في تطابق الأنواع وقت الترجمة في جميع اللغات ذات جامع القمامة"
      },
      {
        en: "The garbage collector deletes the private list as soon as the getter method returns to the caller",
        ar: "يحذف جامع القمامة القائمة الخاصة فور انتهاء دالة القراءة وعودتها إلى المستدعي"
      },
      {
        en: "Getters are only allowed to return primitive integers and booleans according to OOP access rules",
        ar: "تسمح قواعد التغليف لدوال القراءة بإرجاع الأعداد الأولية والقيم المنطقية فقط"
      }
    ],
    explanation: {
      en: "Returning a reference to a mutable internal object leaks representation exposure. Returning an unmodifiable view or defensive copy preserves encapsulation.",
      ar: "إرجاع مرجع لكائن داخلي قابل للتعديل يمكّن الخارج من العبث بحالة الصنف؛ والحل هو إرجاع نسخة دفاعية أو عرض للقراءة فقط."
    }
  },
  {
    id: "V2-T5-009",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-encapsulation",
    domain: "oop",
    topic: "Encapsulation Design",
    subtopic: "Behavior Over Anemic Setters",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is exposing a blind `public` getter and setter for every private field often considered an anti-pattern?",
      ar: "لماذا يُعد توفير دالة قراءة وتعديل (`getter/setter`) عامة لكل حقل خاص دون قيود ممارسة تصميمية ضعيفة غالبا؟"
    },
    correct: {
      en: "It turns the object into a passive data bag and scatters business rules across callers",
      ar: "يحول الكائن إلى مجرد وعاء بيانات سلبي ويشتت قواعد العمل عبر الكود المستدعي"
    },
    distractors: [
      {
        en: "Compilers forbid having more than three getter methods inside any single concrete class definition",
        ar: "تمنع المترجمات وجود أكثر من ثلاث دوال قراءة داخل أي تعريف لصنف واحد"
      },
      {
        en: "Every setter call forces the CPU to flush all L1 and L2 hardware caches across every core",
        ar: "يجبر كل استدعاء لدالة التعديل المعالج على مسح جميع مستويات الذاكرة المخبئية في كل الأنوية"
      },
      {
        en: "Private fields with setters consume twice as much heap RAM as public fields without setters",
        ar: "تستهلك الحقول الخاصة التي تملك دوال تعديل ضعف مساحة الذاكرة مقارنة بالحقول العامة"
      }
    ],
    explanation: {
      en: "True encapsulation hides representation and exposes meaningful domain operations (e.g., `order.cancel()` instead of `order.setStatus(\"CANCELLED\")`), keeping invariants and transitions inside the class.",
      ar: "التغليف الحقيقي يخفي تفاصيل التمثيل ويقدم عمليات ذات معنى (مثل `cancel()`) تحفظ ثوابت الصنف بدلا من كشف كل حقل للتعديل الحر."
    }
  },
  {
    id: "V2-T5-010",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-encapsulation",
    domain: "oop",
    topic: "Encapsulation",
    subtopic: "Representation Independence",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A `Temperature` class originally stored `celsius` as a private field, and you later refactor its internal storage to `kelvin` while keeping `getCelsius()` and `getFahrenheit()` unchanged. Why does caller code keep working?",
      ar: "كان الصنف `Temperature` يخزن `celsius` داخليا كحقل خاص، ثم عدّلته ليخزن `kelvin` داخليا مع بقاء `getCelsius()` و`getFahrenheit()` كما هما. لماذا يستمر كود المستدعي في العمل دون تعديل؟"
    },
    correct: {
      en: "Encapsulation decouples the public interface from internal representation, so implementation changes stay localized",
      ar: "يفصل التغليف الواجهة العامة عن التمثيل الداخلي، فتبقى تغييرات التنفيذ محصورة داخل الصنف"
    },
    distractors: [
      {
        en: "The linker automatically rewrites every external caller's binary instructions whenever a private field is renamed",
        ar: "يعيد الرابط تلقائيا كتابة تعليمات كل مستدعٍ خارجي عند تغيير اسم أي حقل خاص"
      },
      {
        en: "Static typing requires `celsius` and `kelvin` to share identical memory bit patterns at runtime",
        ar: "تفرض الأنواع الثابتة أن يتطابق التمثيل الثنائي في الذاكرة بين `celsius` و`kelvin` وقت التشغيل"
      },
      {
        en: "Calling a getter method triggers automatic database migration across all instantiated objects",
        ar: "يؤدي استدعاء دالة القراءة إلى ترحيل تلقائي لقواعد البيانات عبر جميع الكائنات المنشأة"
      }
    ],
    explanation: {
      en: "Information hiding lets maintainers change internal data structures or units without breaking clients that only depend on the public contract.",
      ar: "إخفاء المعلومات يسمح بتغيير البنية الداخلية أو وحدة القياس دون كسر أي كود خارجي يعتمد على الواجهة العامة فقط."
    }
  },

  // =========================================================================
  // UNIT 2: OOP Abstraction & Interfaces (unit-oop-abstraction-interfaces)
  // =========================================================================

  // Session A: sess-oop-abstract-classes (V2-T5-011 .. V2-T5-015)
  {
    id: "V2-T5-011",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Instantiation & Purpose",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What happens if client code tries to directly instantiate an `abstract` class (e.g., `new Shape()`), and why?",
      ar: "ماذا يحدث إذا حاول الكود إنشاء نسخة مباشرة من صنف مجرد (`new Shape()`)، ولماذا؟"
    },
    correct: {
      en: "Compile error: abstract classes can hold unimplemented abstract method contracts",
      ar: "تفشل الترجمة لأن الصنف المجرد ناقص التنفيذ وقد يحتوي على دوال مجردة بلا جسم برمجي"
    },
    distractors: [
      {
        en: "Compiles smoothly and creates a read-only singleton whose abstract stubs return null silently",
        ar: "تنجح الترجمة وتُنشأ نسخة وحيدة للقراءة فقط تعيد دوالها المجردة قيمة فارغة بصمت تام"
      },
      {
        en: "The runtime automatically selects the alphabetically first concrete subclass and constructs it instead",
        ar: "يختار وقت التشغيل تلقائيا أول صنف فرعي ملموس وفق الترتيب الأبجدي وينشئ نسخة منه بدلا من ذلك"
      },
      {
        en: "It compiles only if the abstract class declares zero constructors and marks all fields public",
        ar: "تنجح الترجمة فقط إذا لم يحتوِ الصنف المجرد على دوال بناء وكانت جميع حقوله عامة"
      }
    ],
    explanation: {
      en: "An abstract class cannot be instantiated directly; it exists to be subclassed by concrete classes that supply implementations for all inherited abstract methods.",
      ar: "لا يمكن إنشاء كائن مباشر من الصنف المجرد، إذ وُجد لترثه أصناف ملموسة تكمل تنفيذ دواله المجردة."
    }
  },
  {
    id: "V2-T5-012",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Pure Virtual Methods",
    subtopic: "C++ Vtable & Contract",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C++, how is a pure virtual function declared inside a class, and what effect does it have on a derived class that omits overriding it?",
      ar: "في لغة C++، كيف تُصرّح الدالة الافتراضية الخالصة (Pure Virtual Function) داخل الصنف، وما أثر عدم إعادة تعريفها في صنف مشتق؟"
    },
    correct: {
      en: "Declared with `= 0` (e.g., `virtual double area() const = 0;`), making the derived class abstract too",
      ar: "تُصرّح بإضافة `= 0` (مثل `virtual double area() const = 0;`)، ويبقى الصنف المشتق مجردا هو الآخر"
    },
    distractors: [
      {
        en: "Declared with `= delete`, which forces the linker to substitute an empty no-op body for every derived class",
        ar: "تُصرّح بإضافة `= delete`، مما يجبر الرابط على توليد جسم دالة فارغ لكل صنف مشتق"
      },
      {
        en: "Declared with `static virtual`, allowing the derived class to instantiate normally while throwing an exception only if called",
        ar: "تُصرّح بالكلمتين `static virtual`، مما يسمح بإنشاء الصنف المشتق مع رمي استثناء فقط عند استدعاء الدالة"
      },
      {
        en: "Declared without the `virtual` keyword, which automatically prevents any subclass from inheriting base fields",
        ar: "تُصرّح بدون الكلمة المفتاحية `virtual`، مما يمنع أي صنف فرعي تلقائيا من وراثة حقول الصنف الأساسي"
      }
    ],
    explanation: {
      en: "A pure virtual method (`= 0`) requires concrete subclasses to override it; any derived class that leaves at least one pure virtual method unimplemented remains abstract and cannot be instantiated.",
      ar: "الدالة الافتراضية الخالصة (`= 0`) تفرض على الأصناف المشتقة تنفيذها، وإذا أغفلها الصنف المشتق ظل مجردا بدوره."
    }
  },
  {
    id: "V2-T5-013",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "Template Method Pattern",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why are abstract classes especially well suited for implementing the Template Method pattern?",
      ar: "لماذا تُعد الأصناف المجردة مناسبة بشكل خاص لتطبيق نمط الدالة القالبية (Template Method)؟"
    },
    correct: {
      en: "They can combine a concrete shared workflow method with abstract hook steps that subclasses customize",
      ar: "لأنها تجمع بين دالة ملموسة تحدد تسلسل الخوارزمية المشترك وخطوات مجردة تخصصها الأصناف الفرعية"
    },
    distractors: [
      {
        en: "Because abstract classes allow a single concrete subclass to inherit runtime state from five unrelated base classes simultaneously",
        ar: "لأن الأصناف المجردة تتيح لصنف فرعي واحد أن يرث حالة التشغيل من خمسة أصناف أساسية غير مرتبطة في آن واحد"
      },
      {
        en: "Because abstract classes strip out dynamic polymorphism so every hook call is resolved statically before compilation",
        ar: "لأن الأصناف المجردة تزيل تعدد الأشكال الديناميكي بحيث تُحل كل استدعاءات الخطوات ساكنا قبل الترجمة"
      },
      {
        en: "Because interfaces cannot declare method names unless every caller already knows the concrete subclass type",
        ar: "لأن الواجهات لا تستطيع التصريح بأسماء الدوال ما لم يكن المستدعي يعرف نوع الصنف الملموس مسبقا"
      }
    ],
    explanation: {
      en: "An abstract class can hold shared fields, helper code, and a concrete `run()` skeleton method that calls abstract `step1()` and `step2()` implemented differently by each subclass.",
      ar: "يستطيع الصنف المجرد احتواء حقول ودوال مشتركة مع هيكل خوارزمية ثابت يستدعي خطوات مجردة ينفذها كل صنف فرعي بطريقته."
    }
  },
  {
    id: "V2-T5-014",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes vs Concrete Base",
    subtopic: "Constructors & State in Abstract Classes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Can an abstract class declare constructors and instance fields, and if so, when does its constructor execute?",
      ar: "هل يمكن للصنف المجرد أن يحتوي على دالة بناء وحقول نسخة، وإذا كان ممكنا، فمتى تُنفذ دالة بنائه؟"
    },
    correct: {
      en: "Yes; its constructor executes via `super(...)` or base initialization when a concrete subclass is instantiated",
      ar: "نعم؛ وتُنفذ دالة بنائه عبر `super(...)` أو تهيئة الأساس عند إنشاء كائن من صنف فرعي ملموس"
    },
    distractors: [
      {
        en: "No; abstract classes are strictly forbidden from holding fields or constructors in Java, C#, and C++",
        ar: "لا؛ يُمنع تماما وجود حقول أو دوال بناء في الأصناف المجردة في لغات Java وC# وC++"
      },
      {
        en: "Yes; its constructor runs once at program startup even if no concrete subclass is ever created",
        ar: "نعم؛ وتُنفذ دالة بنائه مرة واحدة عند بدء تشغيل البرنامج حتى لو لم يُنشأ أي كائن من صنف فرعي"
      },
      {
        en: "Constructors are allowed only when the abstract class contains zero abstract methods and zero private fields",
        ar: "تُسمح دوال البناء فقط عندما يخلو الصنف المجرد من أي دوال مجردة أو حقول خاصة"
      }
    ],
    explanation: {
      en: "Abstract classes commonly hold shared state (like `id` or `createdAt`) and a constructor (often `protected`) that subclasses invoke during construction to initialize that shared base state.",
      ar: "غالبا ما يملك الصنف المجرد حالة مشتركة ودالة بناء تُستدعى أثناء بناء الصنف الفرعي لتهيئة حقول الصنف الأساسي."
    }
  },
  {
    id: "V2-T5-015",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-abstract-classes",
    domain: "oop",
    topic: "Abstract Classes",
    subtopic: "When to Choose Abstract Class",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When modeling a hierarchy, which scenario most strongly favors an abstract class over a pure interface?",
      ar: "عند نمذجة بنية برمجية، أي سيناريو يرجح استخدام الصنف المجرد بوضوح على الواجهة البحتة؟"
    },
    correct: {
      en: "Closely related types share an is-a relationship along with common state, protected helpers, and base behavior",
      ar: "عندما تشترك أنواع متقاربة في علاقة (is-a) مع حالة مشتركة ودوال مساعدة محمية وسلوك أساسي موحد"
    },
    distractors: [
      {
        en: "Unrelated classes across separate modules only need to advertise a capability like `Serializable` or `Comparable`",
        ar: "عندما تحتاج أصناف غير مترابطة عبر وحدات مختلفة فقط إلى إعلان قدرة مشتركة مثل `Serializable` أو `Comparable`"
      },
      {
        en: "A class needs to inherit distinct implementations from four independent third-party parent types in Java or C#",
        ar: "عندما يحتاج صنف إلى وراثة تنفيذات مستقلة من أربعة أنواع أبوية خارجية مختلفة في Java أو C#"
      },
      {
        en: "You want to avoid any form of inheritance relationship so value structs can opt in without sharing identity",
        ar: "عندما تريد تجنب أي علاقة وراثة تماما حتى تتمكن بنيات القيم من الالتزام بالعقد دون مشاركة الهوية"
      }
    ],
    explanation: {
      en: "Use an abstract class when subclasses share identity (is-a), mutable/immutable base state, and reusable template logic; use interfaces for capabilities across unrelated types or multiple contracts.",
      ar: "يُفضل الصنف المجرد عندما تتشارك الأصناف الفرعية الهوية والحالة والمنطق الأساسي، بينما تبرز الواجهات لتعريف عقود وقدرات بين أنواع متباعدة."
    }
  },

  // Session B: sess-oop-interfaces-contracts (V2-T5-016 .. V2-T5-020)
  {
    id: "V2-T5-016",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces",
    subtopic: "Behavioral Contract",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What primary guarantee does an interface provide between a caller and an implementing class?",
      ar: "ما الضمان الأساسي الذي توفره الواجهة (Interface) بين الكود المستدعي والصنف المنفذ لها؟"
    },
    correct: {
      en: "It specifies what operations must be supported without dictating how they are implemented internally",
      ar: "تحدد العمليات الواجب دعمها دون فرض طريقة تنفيذها داخليا"
    },
    distractors: [
      {
        en: "It guarantees all implementing classes share identical private field layouts and memory sizes at runtime",
        ar: "تضمن تطابق تخطيط الحقول الخاصة وأحجام الذاكرة لجميع الأصناف المنفذة وقت التشغيل"
      },
      {
        en: "It automatically makes every method call asynchronous across background worker threads without explicit futures",
        ar: "تجعل كل استدعاء دالة غير متزامن تلقائيا عبر خيوط خلفية دون الحاجة لوعود أو مهام صريحة"
      },
      {
        en: "It disables runtime polymorphism so the compiler can inline every interface call as a static global function",
        ar: "تعطل تعدد الأشكال وقت التشغيل ليتمكن المترجم من تضمين كل استدعاء كدالة عامة ساكنة"
      }
    ],
    explanation: {
      en: "An interface defines a pure behavioral contract (method signatures). Callers code against the contract and stay decoupled from concrete data structures or external libraries.",
      ar: "الواجهة عقد سلوكي يحدد التواقيع المطلوبة فقط، مما يفصل المستدعي عن تفاصيل البنية الداخلية للأصناف المنفذة."
    }
  },
  {
    id: "V2-T5-017",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Multiple Inheritance via Interfaces",
    subtopic: "Diamond Problem Avoidance",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do languages like Java and C# forbid multiple class inheritance yet allow a class to implement multiple interfaces?",
      ar: "لماذا تمنع لغات مثل Java وC# الوراثة المتعددة للأصناف، لكنها تسمح للصنف بتطبيق عدة واجهات معا؟"
    },
    correct: {
      en: "Implementing multiple interfaces avoids inheriting conflicting mutable state and the classic diamond state ambiguity",
      ar: "تطبيق عدة واجهات يتجنب وراثة حالات متعارضة ومشكلة التباس الماسة (Diamond Problem) في الحقول"
    },
    distractors: [
      {
        en: "Because interfaces are completely erased before compilation and never exist as types in bytecode or metadata",
        ar: "لأن الواجهات تُمحى كليا قبل الترجمة ولا توجد كأنواع في البايت كود أو البيانات الوصفية"
      },
      {
        en: "Because virtual method tables can store at most one parent class pointer per CPU cache line",
        ar: "لأن جداول الدوال الافتراضية لا تستطيع تخزين أكثر من مؤشر صنف أب واحد لكل سطر كاش"
      },
      {
        en: "Because implementing multiple interfaces automatically copies every interface method into a separate OS process",
        ar: "لأن تطبيق عدة واجهات ينسخ تلقائيا كل دالة واجهة إلى عملية نظام تشغيل مستقلة"
      }
    ],
    explanation: {
      en: "Multiple class inheritance introduces ambiguity over duplicated ancestor state and conflicting method implementations (the diamond problem). Pure interfaces carry contracts without instance fields, keeping multiple subtyping safe.",
      ar: "تورث الأصناف المتعددة حالة مكررة وتعارضات تنفيذية (مشكلة الماسة)، أما الواجهات فتمثل عقودا بلا حالة نسخة مما يجعل تعددها آمنا."
    }
  },
  {
    id: "V2-T5-018",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Dependency Inversion Principle",
    subtopic: "Depending on Abstractions",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "According to the Dependency Inversion Principle (DIP), how should a high-level `CheckoutService` depend on payment processing?",
      ar: "وفقا لمبدأ عكس التبعية (DIP)، كيف ينبغي أن يعتمد المكون عالي المستوى `CheckoutService` على معالجة الدفع؟"
    },
    correct: {
      en: "Both `CheckoutService` and concrete gateways (`StripeGateway`, `PayPalGateway`) should depend on a `PaymentGateway` interface",
      ar: "ينبغي أن يعتمد كل من `CheckoutService` وبوابات الدفع الملموسة على واجهة مجردة مثل `PaymentGateway`"
    },
    distractors: [
      {
        en: "`CheckoutService` should directly instantiate `new StripeGateway()` inside its constructor so no extra interface files exist",
        ar: "ينبغي أن ينشئ `CheckoutService` كائن `new StripeGateway()` مباشرة داخل دالة بنائه لتجنب ملفات الواجهات الإضافية"
      },
      {
        en: "`PaymentGateway` interface should import and extend every concrete SDK class so callers can inspect provider fields directly",
        ar: "ينبغي أن تستورد الواجهة `PaymentGateway` جميع أصناف المزودين الملموسة وترثها ليفحص المستدعي حقولها مباشرة"
      },
      {
        en: "Low-level HTTP clients should dictate the domain model method names used inside `CheckoutService` business workflows",
        ar: "ينبغي أن تفرض مكتبات HTTP منخفضة المستوى أسماء دوال مجال العمل داخل تدفق `CheckoutService`"
      }
    ],
    explanation: {
      en: "DIP states that high-level policy modules should not depend on low-level implementation details; both should depend on abstractions (interfaces owned by the high-level domain), making swaps and unit mocking easy.",
      ar: "ينص مبدأ DIP على ألا تعتمد الوحدات عالية المستوى على التفاصيل منخفضة المستوى، بل يعتمد الطرفان على تجريدات كالواجهات."
    }
  },
  {
    id: "V2-T5-019",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interface Segregation",
    subtopic: "Focused Contracts",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A `Worker` interface has `work()`, `eat()`, and `sleep()`, forcing a `RobotWorker` class to throw `UnsupportedOperationException` inside `eat()` and `sleep()`. What design fix resolves this?",
      ar: "تحتوي الواجهة `Worker` على `work()` و`eat()` و`sleep()`، مما يجبر `RobotWorker` على رمي استثناء في `eat()` و`sleep()`. ما الحل التصميمي الصحيح؟"
    },
    correct: {
      en: "Split the fat interface into smaller cohesive interfaces (`Workable`, `Feedable`, `Restable`) per client need",
      ar: "تقسيم الواجهة الضخمة إلى واجهات أصغر متماسكة (`Workable` و`Feedable` و`Restable`) حسب حاجة كل عميل"
    },
    distractors: [
      {
        en: "Convert `Worker` into a concrete parent class with empty default bodies so throwing exceptions is unnecessary",
        ar: "تحويل `Worker` إلى صنف أب ملموس بأجسام دوال فارغة لتجنب الحاجة إلى رمي الاستثناءات"
      },
      {
        en: "Make `RobotWorker` an abstract class so callers can still invoke `eat()` without compiler warnings",
        ar: "جعل `RobotWorker` صنفا مجردا حتى يتمكن المستدعون من استدعاء `eat()` دون تحذيرات المترجم"
      },
      {
        en: "Move `eat()` and `sleep()` into static global methods inside `RobotWorker` instead of instance methods",
        ar: "نقل `eat()` و`sleep()` إلى دوال عامة ساكنة داخل `RobotWorker` بدلا من دوال النسخة"
      }
    ],
    explanation: {
      en: "The Interface Segregation Principle (ISP) states that clients should not be forced to depend on methods they do not use. Focused role interfaces eliminate dummy/throwing implementations.",
      ar: "مبدأ فصل الواجهات (ISP) يمنع إجبار الأصناف على تنفيذ دوال لا تحتاجها، بتقسيم الواجهات الكبيرة إلى أدوار دقيقة."
    }
  },
  {
    id: "V2-T5-020",
    unitId: "unit-oop-abstraction-interfaces",
    sessionId: "sess-oop-interfaces-contracts",
    domain: "oop",
    topic: "Interfaces & Testing",
    subtopic: "Test Doubles & Polymorphism",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does accepting an interface parameter (e.g., `Clock` or `EmailSender`) via constructor injection improve automated unit testing?",
      ar: "كيف يحسن تمرير معامل من نوع واجهة (مثل `Clock` أو `EmailSender`) عبر حقن دالة البناء من اختبار الوحدات الآلي؟"
    },
    correct: {
      en: "Tests can pass a fast in-memory fake or mock implementation without hitting real clocks or SMTP servers",
      ar: "تستطيع الاختبارات تمرير بديل وهمي سريع في الذاكرة دون الاعتماد على الساعة الحقيقية أو خادم بريد فعلي"
    },
    distractors: [
      {
        en: "Interface parameters bypass unit test assertions completely so failing edge cases still report green builds",
        ar: "تتجاوز معاملات الواجهات تأكيدات الاختبار تماما لتظهر الحالات الحدية الفاشلة كأنها ناجحة"
      },
      {
        en: "Constructor injection compiles test doubles directly into production binaries to eliminate integration testing",
        ar: "يدمج حقن دالة البناء البدائل الاختبارية مباشرة في ملفات الإنتاج لإلغاء الحاجة لاختبارات التكامل"
      },
      {
        en: "Interfaces force every unit test to run sequentially on a single thread while locking external network sockets",
        ar: "تجبر الواجهات كل اختبار وحدة على العمل بالتسلسل في خيط واحد مع قفل مقابس الشبكة الخارجية"
      }
    ],
    explanation: {
      en: "Coding against an interface lets tests substitute deterministic fakes (e.g., `FixedClock` or `InMemoryMailer`), making unit tests fast, isolated, and repeatable.",
      ar: "الاعتماد على واجهة يسمح للاختبارات بتبديل التنفيذ الفعلي بكائن بديل حتمي وسريع، مما يجعل الاختبارات معزولة وموثوقة."
    }
  },

  // =========================================================================
  // UNIT 3: Propositional Logic (unit-dm-propositional-logic)
  // =========================================================================

  // Session A: sess-dm-truth-tables-connectives (V2-T5-021 .. V2-T5-025)
  {
    id: "V2-T5-021",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-propositions-tables",
    domain: "discrete-math",
    topic: "Logical Connectives",
    subtopic: "Implication Truth Table",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "For propositions `p` and `q`, when is the implication `p -> q` (if `p`, then `q`) evaluated as FALSE?",
      ar: "بالنسبة للقضيتين `p` و`q`، متى تكون قيمة الاستلزام المنطقي `p -> q` (إذا كان `p` فإن `q`) خاطئة (FALSE)؟"
    },
    correct: {
      en: "Only when `p` is true and `q` is false",
      ar: "فقط عندما تكون `p` صحيحة و`q` خاطئة"
    },
    distractors: [
      {
        en: "Whenever `p` is false and `q` is true, or when both `p` and `q` evaluate to false simultaneously",
        ar: "كلما كانت `p` خاطئة و`q` صحيحة، أو عندما تكون كلتا القضيتين خاطئتين معا"
      },
      {
        en: "Whenever `p` and `q` share different truth values regardless of which proposition appears on the left",
        ar: "كلما اختلفت قيمتا الصدق بين `p` و`q` بغض النظر عن أيهما تقع على اليسار"
      },
      {
        en: "Only when both `p` and `q` are false, because false premises cannot lead to valid deductions",
        ar: "فقط عندما تكون كل من `p` و`q` خاطئتين، لأن المقدمات الخاطئة لا تؤدي إلى استنتاج صحيح"
      }
    ],
    explanation: {
      en: "An implication `p -> q` is broken only when the hypothesis `p` holds yet the conclusion `q` fails (`T -> F` is `F`). Whenever `p` is false, `p -> q` is vacuously true.",
      ar: "يُنقض الوعد `p -> q` في حالة واحدة فقط هي تحقق الشرط `p` وعدم تحقق النتيجة `q`؛ أما إذا كان `p` خاطئا فالعبارة صحيحة بالتفريغ."
    }
  },
  {
    id: "V2-T5-022",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-propositions-tables",
    domain: "discrete-math",
    topic: "Logical Connectives",
    subtopic: "Exclusive OR (XOR)",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does Exclusive OR (`p XOR q`) differ from Inclusive OR (`p OR q`) in a truth table?",
      ar: "كيف يختلف رابط الفصل الحصري (`p XOR q`) عن رابط الفصل الشامل (`p OR q`) في جدول الصدق؟"
    },
    correct: {
      en: "`p XOR q` is false when both `p` and `q` are true, whereas `p OR q` is true",
      ar: "يكون `p XOR q` خاطئا عندما تكون `p` و`q` صحيحتين معا، بينما يكون `p OR q` صحيحا"
    },
    distractors: [
      {
        en: "`p XOR q` is true when both `p` and `q` are false, whereas `p OR q` is false when both are true",
        ar: "يكون `p XOR q` صحيحا عندما تكون `p` و`q` خاطئتين معا، بينما `p OR q` خاطئ عند صدقهما معا"
      },
      {
        en: "`p XOR q` evaluates identically to logical implication `p -> q` across all four truth-table rows",
        ar: "يتطابق `p XOR q` تماما في جميع صفوف جدول الصدق الأربعة مع الاستلزام المنطقي `p -> q`"
      },
      {
        en: "`p XOR q` returns true whenever `p` is true regardless of whether `q` is true or false",
        ar: "يعيد `p XOR q` قيمة صحيحة دائما متى كانت `p` صحيحة بصرف النظر عن قيمة `q`"
      }
    ],
    explanation: {
      en: "XOR outputs true if and only if `p` and `q` have opposite truth values (`T, F` or `F, T`), so `T XOR T` is `F` while `T OR T` is `T`.",
      ar: "يعطي رابط XOR نتيجة صحيحة فقط عند اختلاف قيمتي المدخلين، لذا فحالة (صحيح، صحيح) تعطي خطأ فيه بخلاف OR الشامل."
    }
  },
  {
    id: "V2-T5-023",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-propositions-tables",
    domain: "discrete-math",
    topic: "Truth Tables",
    subtopic: "Row Count & Completeness",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How many rows are in the complete truth table for a compound proposition containing 4 distinct propositional variables (`p, q, r, s`)?",
      ar: "كم عدد الصفوف في جدول الصدق الكامل لعبارة مركبة تحتوي على 4 متغيرات منطقية مستقلة (`p, q, r, s`)؟"
    },
    correct: {
      en: "16 rows (`2^4`)",
      ar: "16 صفا (`2^4`)"
    },
    distractors: [
      {
        en: "8 rows (`2 * 4`), covering each variable once in true state and once in false state",
        ar: "8 صفوف (`2 * 4`)، تغطي كل متغير مرة في حالة الصواب ومرة في حالة الخطأ"
      },
      {
        en: "12 rows (`4 * 3`), formed by pairing every variable with the other three variables",
        ar: "12 صفا (`4 * 3`)، تتكون من إقران كل متغير مع المتغيرات الثلاثة الأخرى"
      },
      {
        en: "32 rows (`2^5`), because the final output column doubles the number of input combinations",
        ar: "32 صفا (`2^5`)، لأن عمود النتيجة النهائية يضاعف عدد تركيبات المدخلات"
      }
    ],
    explanation: {
      en: "Each boolean variable has 2 possible values (`T` or `F`), so `n` independent variables produce `2^n` combinations; for `n = 4`, `2^4 = 16` rows.",
      ar: "لكل متغير منطقي قيمتان ممكنتان (صواب أو خطأ)، لذا فإن `n` من المتغيرات تعطي `2^n` احتمالا، وعند `n = 4` يكون الناتج `16` صفا."
    }
  },
  {
    id: "V2-T5-024",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-propositions-tables",
    domain: "discrete-math",
    topic: "Logical Equivalence",
    subtopic: "Implication Disjunction Form",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which compound expression is logically equivalent to `p -> q` for all truth assignments of `p` and `q`?",
      ar: "أي تعبير منطقي يكافئ العبارة `p -> q` منطقيا في جميع حالات الصدق الممكنة لـ `p` و`q`؟"
    },
    correct: {
      en: "`(!p) OR q`",
      ar: "`(!p) OR q` (نفي `p` أو `q`)"
    },
    distractors: [
      {
        en: "`p AND (!q)`, because implication asserts `p` must hold while `q` remains false",
        ar: "`p AND (!q)`، لأن الاستلزام يؤكد وجوب تحقق `p` مع بقاء `q` خاطئة"
      },
      {
        en: "`(!p) AND q`, which guarantees that `p` is always false whenever `q` happens to hold",
        ar: "`(!p) AND q`، الذي يضمن أن تكون `p` خاطئة دائما كلما تحققت `q`"
      },
      {
        en: "`p OR (!q)`, which evaluates to false whenever `p` is false and `q` is true",
        ar: "`p OR (!q)`، الذي يعطي خطأ كلما كانت `p` خاطئة و`q` صحيحة"
      }
    ],
    explanation: {
      en: "`(!p) OR q` is false only when `!p` is false (`p` is true) and `q` is false - matching the exact truth table of `p -> q`.",
      ar: "التعبير `(!p) OR q` يكون خاطئا فقط عندما تكون `p` صحيحة و`q` خاطئة، وهو ما يطابق تماما جدول صدق `p -> q`."
    }
  },
  {
    id: "V2-T5-025",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-propositions-tables",
    domain: "discrete-math",
    topic: "Logical Classification",
    subtopic: "Tautology, Contradiction, Contingency",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Consider the expression `(p -> q) OR (q -> p)`. How is it classified across all truth assignments?",
      ar: "تأمل العبارة المنطقية `(p -> q) OR (q -> p)`. كيف تُصنف عبر جميع تعيينات الصدق الممكنة؟"
    },
    correct: {
      en: "A tautology, because at least one of the two implications is true in every row",
      ar: "تحصيل حاصل (Tautology)، لأن أحد الاستلزامين على الأقل صحيح في كل صف"
    },
    distractors: [
      {
        en: "A contradiction, because `p -> q` and `q -> p` directly negate each other when `p` differs from `q`",
        ar: "تناقض (Contradiction)، لأن `p -> q` و`q -> p` ينفي أحدهما الآخر مباشرة عندما تختلف `p` عن `q`"
      },
      {
        en: "A contingency, because the expression evaluates to false whenever both `p` and `q` are assigned false",
        ar: "عبارة ممكنة (Contingency)، لأنها تعطي خطأ عندما تكون قيمتا `p` و`q` خاطئتين معا"
      },
      {
        en: "Logically equivalent to `p XOR q`, since only opposite truth values satisfy both halves simultaneously",
        ar: "مكافئة منطقيا لـ `p XOR q`، لأن القيم المتعاكسة فقط تحقق كلا الطرفين في آن واحد"
      }
    ],
    explanation: {
      en: "Using `(!p OR q) OR (!q OR p)`, notice `p OR !p` is always true, so the whole disjunction is always true regardless of `p` and `q` (a tautology).",
      ar: "بتحويل العبارة إلى `(!p OR q) OR (!q OR p)` نجد فيها `p OR !p` وهي صحيحة دائما، لذا فالعبارة كلها تحصيل حاصل."
    }
  },

  // Session B: sess-dm-demorgan-quantifiers (V2-T5-026 .. V2-T5-030)
  {
    id: "V2-T5-026",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-boolean-inference",
    domain: "discrete-math",
    topic: "De Morgan's Laws",
    subtopic: "Negating Conjunctions & Disjunctions",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In an `if` condition, you want to negate `(isAdmin && isVerified)`. By De Morgan's Law, which expression is logically equivalent to `!(isAdmin && isVerified)`?",
      ar: "في شرط برمجي، تريد نفي العبارة `(isAdmin && isVerified)`. وفق قوانين دي مورغان، أي تعبير يكافئ `!(isAdmin && isVerified)` منطقيا؟"
    },
    correct: {
      en: "`!isAdmin || !isVerified`",
      ar: "`!isAdmin || !isVerified`"
    },
    distractors: [
      {
        en: "`!isAdmin && !isVerified`, because negating a compound expression preserves the `&&` operator inside parentheses",
        ar: "`!isAdmin && !isVerified`، لأن نفي العبارة المركبة يحافظ على عامل `&&` داخل الأقواس"
      },
      {
        en: "`isAdmin || !isVerified`, which requires only the second boolean operand to flip its truth sign",
        ar: "`isAdmin || !isVerified`، وهو ما يتطلب عكس إشارة المعامل المنطقي الثاني فقط"
      },
      {
        en: "`!(isAdmin) -> isVerified`, because removing `&&` always converts negation into conditional implication",
        ar: "`!(isAdmin) -> isVerified`، لأن إزالة `&&` تحول النفي دائما إلى استلزام شرطي"
      }
    ],
    explanation: {
      en: "De Morgan's first law states `!(A && B) === (!A || !B)` and the second states `!(A || B) === (!A && !B)`: negation distributes over the terms and flips AND to OR (and vice versa).",
      ar: "ينص قانون دي مورغان على أن نفي الوصل (`&&`) يتحول إلى فصل (`||`) مع نفي كل طرف: `!(A && B) = !A || !B`."
    }
  },
  {
    id: "V2-T5-027",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-boolean-inference",
    domain: "discrete-math",
    topic: "Conditional Variants",
    subtopic: "Contrapositive vs Converse vs Inverse",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which variant of an implication `p -> q` is ALWAYS logically equivalent to `p -> q` itself?",
      ar: "أي صيغة مشتقة من الاستلزام `p -> q` تكون دائما مكافئة منطقيا للعبارة الأصلية `p -> q`؟"
    },
    correct: {
      en: "The contrapositive: `(!q) -> (!p)`",
      ar: "المعاكس الإيجابي (Contrapositive): `(!q) -> (!p)`"
    },
    distractors: [
      {
        en: "The converse: `q -> p`, obtained by swapping hypothesis and conclusion without negating either side",
        ar: "العكس (Converse): `q -> p`، الناتج عن تبديل المقدم والتالي دون نفي أي طرف"
      },
      {
        en: "The inverse: `(!p) -> (!q)`, obtained by negating both sides while keeping the original implication direction",
        ar: "المعكوس (Inverse): `(!p) -> (!q)`، الناتج عن نفي الطرفين مع إبقاء اتجاه السهم كما هو"
      },
      {
        en: "The negation: `p AND (!q)`, which holds true in the exact same rows as the original implication",
        ar: "النفي: `p AND (!q)`، الذي يتحقق في نفس صفوف الصدق الخاصة بالاستلزام الأصلي"
      }
    ],
    explanation: {
      en: "Since `(!q) -> (!p)` is equivalent to `!(!q) OR (!p)`, which simplifies to `q OR (!p)` (same as `p -> q`), the contrapositive always has the exact same truth table as `p -> q`. Converse and inverse are equivalent to each other, not to `p -> q`.",
      ar: "المعاكس الإيجابي `(!q) -> (!p)` يكافئ `q OR !p` وهي نفس قيمة `p -> q` في كل الحالات، بينما العكس والمعكوس لا يكافئان الأصل."
    }
  },
  {
    id: "V2-T5-028",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-boolean-inference",
    domain: "discrete-math",
    topic: "Predicate Logic",
    subtopic: "Quantifier Negation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What is the correct logical negation of the universally quantified statement: `For all x in S, P(x)` (`forall x, P(x)`)?",
      ar: "ما النفي المنطقي الصحيح للعبارة المسورة كليا: (لكل عنصر `x` في المجموعة `S`، يتحقق `P(x)`)؟"
    },
    correct: {
      en: "`There exists x in S such that !P(x)` (`exists x, !P(x)`)",
      ar: "`يوجد عنصر x في S بحيث لا يتحقق P(x)` (`exists x, !P(x)`)"
    },
    distractors: [
      {
        en: "`For all x in S, !P(x)` (`forall x, !P(x)`), meaning every single element must fail the predicate",
        ar: "`لكل x في S، لا يتحقق P(x)`، أي أن كل العناصر دون استثناء يجب أن تفشل في الشرط"
      },
      {
        en: "`There exists x in S such that P(x)` (`exists x, P(x)`), because universal claims fail once one example holds",
        ar: "`يوجد x في S بحيث يتحقق P(x)`، لأن التعميم الكلي ينتفي بمجرد وجود مثال واحد صحيح"
      },
      {
        en: "`For all x not in S, P(x)`, which shifts the domain of discourse outside the original set `S`",
        ar: "`لكل x لا ينتمي إلى S، يتحقق P(x)`، مما ينقل مجال البحث إلى خارج المجموعة الأصلية"
      }
    ],
    explanation: {
      en: "Disproving 'every element satisfies P' only requires one counterexample: `!(forall x, P(x)) === exists x, !P(x)`. Similarly, `!(exists x, P(x)) === forall x, !P(x)`.",
      ar: "لنقض عبارة 'كل العناصر تحقق P' يكفي إثبات وجود عنصر واحد على الأقل لا يحققها: نفي السور الكلي يصبح سورا جزئيا مع نفي المحمول."
    }
  },
  {
    id: "V2-T5-029",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-boolean-inference",
    domain: "discrete-math",
    topic: "Predicate Logic",
    subtopic: "Quantifier Order Matters",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Over the integers, compare `A: forall x exists y (x + y = 0)` and `B: exists y forall x (x + y = 0)`. Which statement is true?",
      ar: "على مجموعة الأعداد الصحيحة، قارن بين العبارتين `A: forall x exists y (x + y = 0)` و`B: exists y forall x (x + y = 0)`. أي منهما صحيحة؟"
    },
    correct: {
      en: "`A` is true because `y = -x` can depend on `x`, whereas `B` is false because no single `y` works for all `x`",
      ar: "`A` صحيحة لأن `y = -x` يمكن أن يعتمد على `x`، بينما `B` خاطئة لعدم وجود `y` واحد يصلح لجميع قيم `x`"
    },
    distractors: [
      {
        en: "Both `A` and `B` are true because swapping `forall` and `exists` never alters the meaning of an arithmetic predicate",
        ar: "كلتا العبارتين `A` و`B` صحيحة لأن تبديل ترتيب السور الكلي والسور الجزئي لا يغير معنى العبارة الحسابية أبدا"
      },
      {
        en: "`B` is true by choosing `y = 0` as the universal additive identity, while `A` is false for negative integers",
        ar: "`B` صحيحة باختيار `y = 0` عنصرا محايدا جمعيا عاما، بينما `A` خاطئة للأعداد السالبة"
      },
      {
        en: "Both `A` and `B` are false because the equation `x + y = 0` has no integer solutions when `x` is odd",
        ar: "كلتا العبارتين `A` و`B` خاطئة لأن المعادلة `x + y = 0` ليس لها حلول صحيحة عندما يكون `x` فرديا"
      }
    ],
    explanation: {
      en: "In `forall x exists y`, `y` is chosen after `x` and may depend on `x` (`y = -x` works). In `exists y forall x`, one fixed `y` must satisfy the equation for every `x` simultaneously, which is impossible.",
      ar: "ترتيب الأسوار حاسم: في `forall x exists y` نختار `y` تبعا لـ `x`، أما في `exists y forall x` فيجب أن ينجح `y` واحد ثابت مع كل `x` وهو مستحيل."
    }
  },
  {
    id: "V2-T5-030",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-boolean-inference",
    domain: "discrete-math",
    topic: "Nested Negation",
    subtopic: "Negating Existential Implications",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the simplified negation of 'Every logged-in user has a verified email' (`forall u, LoggedIn(u) -> Verified(u)`)?",
      ar: "ما النفي المبسط لعبارة (كل مستخدم مسجل دخول يملك بريدا موثقا: `forall u, LoggedIn(u) -> Verified(u)`)؟"
    },
    correct: {
      en: "There exists a user who is logged in AND does not have a verified email (`exists u, LoggedIn(u) && !Verified(u)`)",
      ar: "يوجد مستخدم مسجل دخول ولا يملك بريدا موثقا (`exists u, LoggedIn(u) && !Verified(u)`)"
    },
    distractors: [
      {
        en: "Every user who is not logged in must still hold a verified email (`forall u, !LoggedIn(u) -> Verified(u)`)",
        ar: "كل مستخدم غير مسجل دخول يجب أن يملك بريدا موثقا (`forall u, !LoggedIn(u) -> Verified(u)`)"
      },
      {
        en: "There exists a user who is neither logged in nor verified (`exists u, !LoggedIn(u) && !Verified(u)`)",
        ar: "يوجد مستخدم ليس مسجل دخول وليس موثق البريد (`exists u, !LoggedIn(u) && !Verified(u)`)"
      },
      {
        en: "No logged-in user has a verified email (`forall u, LoggedIn(u) -> !Verified(u)`)",
        ar: "لا يوجد أي مستخدم مسجل دخول يملك بريدا موثقا (`forall u, LoggedIn(u) -> !Verified(u)`)"
      }
    ],
    explanation: {
      en: "Negating `forall u, A -> B` yields `exists u, !(A -> B)`. Since `!(A -> B)` is `A && !B`, the negation is `exists u, LoggedIn(u) && !Verified(u)`.",
      ar: "نفي `forall u, A -> B` يعطي `exists u, !(A -> B)`، وبما أن نفي الاستلزام `A -> B` هو `A && !B` فالمطلوب وجود مستخدم مسجل دخول وغير موثق."
    }
  },

  // =========================================================================
  // UNIT 4: SE System Analysis (unit-se-system-analysis)
  // =========================================================================

  // Session A: sess-sa-requirements-elicitation (V2-T5-031 .. V2-T5-035)
  {
    id: "V2-T5-031",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Classification",
    subtopic: "Functional vs Non-Functional",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which specification is a non-functional requirement (quality attribute) rather than a functional requirement?",
      ar: "أي من المواصفات التالية يُصنف كمتطلب غير وظيفي (سمة جودة) وليس متطلبا وظيفيا؟"
    },
    correct: {
      en: "99% of search API responses must complete within 150 ms under 5,000 concurrent users",
      ar: "يجب أن تكتمل 99% من استجابات واجهة البحث خلال 150 مللي ثانية تحت حمل 5,000 مستخدم متزامن"
    },
    distractors: [
      {
        en: "The system shall allow verified pharmacists to cancel a pending prescription order and trigger an email receipt",
        ar: "يجب أن يتيح النظام للصيادلة الموثقين إلغاء طلب وصفة معلق وإرسال إيصال عبر البريد الإلكتروني تلقائيا"
      },
      {
        en: "When an invoice exceeds $10,000, the workflow routes approval to the regional finance director before payment",
        ar: "عندما تتجاوز الفاتورة 10,000 دولار، يوجّه سير العمل الموافقة إلى مدير المالية الإقليمي قبل إتمام الدفع"
      },
      {
        en: "Customers can filter product catalogs by price range, availability, and manufacturer warranty duration",
        ar: "يستطيع العملاء تصفية قائمة المنتجات حسب النطاق السعري والتوفر ومدة ضمان الشركة المصنعة"
      }
    ],
    explanation: {
      en: "Functional requirements describe what the system does (features, workflows, calculations). Non-functional requirements constrain how well it performs (latency, availability, security, scalability).",
      ar: "المتطلبات الوظيفية تحدد ما يفعله النظام من مهام وعمليات، بينما المتطلبات غير الوظيفية تحدد معايير الجودة والأداء مثل زمن الاستجابة والتوافر."
    }
  },
  {
    id: "V2-T5-032",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Elicitation",
    subtopic: "Tacit Knowledge & Observation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why are passive questionnaires alone often insufficient during requirements elicitation for a complex legacy workflow, compared to contextual observation (ethnography)?",
      ar: "لماذا لا تكفي الاستبيانات وحدها غالبا في استخلاص متطلبات سير عمل معقد مقارنة بالملاحظة الميدانية (Ethnography)؟"
    },
    correct: {
      en: "Domain experts rely on tacit workarounds they forget to mention unless observed on the job",
      ar: "يعتمد الخبراء على خطوات ضمنية وحلول التفافية ينسون ذكرها ما لم يُلاحَظوا أثناء العمل الفعلي"
    },
    distractors: [
      {
        en: "Questionnaires are legally prohibited by software engineering standards for gathering non-functional latency constraints",
        ar: "الاستبيانات محظورة قانونيا وفق معايير هندسة البرمجيات لجمع قيود الكمون غير الوظيفية"
      },
      {
        en: "Contextual observation automatically generates database schemas and REST endpoints without needing analyst synthesis",
        ar: "الملاحظة الميدانية تولّد مخططات قواعد البيانات ونقاط النهاية تلقائيا دون حاجة لتحليل المحلل"
      },
      {
        en: "Questionnaires always produce binary yes/no outputs that cannot capture numeric transaction volumes",
        ar: "تنتج الاستبيانات دائما إجابات ثنائية بنعم أو لا ولا تستطيع قياس أحجام المعاملات الرقمية"
      }
    ],
    explanation: {
      en: "Users internalize informal shortcuts, sticky-note checklists, and exception habits (tacit knowledge). Shadowing reveals real workflow bottlenecks that interviews and surveys routinely miss.",
      ar: "يمارس الموظفون خطوات غير مكتوبة وحلولا يومية اعتادوا عليها، وتكشف الملاحظة المباشرة هذه التفاصيل الخفية التي تغيب عن المقابلات والاستبيانات."
    }
  },
  {
    id: "V2-T5-033",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Use Case Modeling",
    subtopic: "Include vs Extend Relationships",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a UML Use Case diagram, when should you model a relationship with `<<include>>` rather than `<<extend>>`?",
      ar: "في مخطط حالات الاستخدام (UML Use Case)، متى تستخدم العلاقة `<<include>>` بدلا من `<<extend>>`؟"
    },
    correct: {
      en: "When the base use case unconditionally requires the sub-behavior every time it runs",
      ar: "عندما تتطلب حالة الاستخدام الأساسية السلوك الفرعي إلزاميا في كل مرة تُنفذ فيها"
    },
    distractors: [
      {
        en: "When an optional error-recovery flow triggers only if an external payment gateway times out",
        ar: "عندما يُفعّل مسار استرداد خطأ اختياري فقط إذا انتهت مهلة بوابة الدفع الخارجية"
      },
      {
        en: "When an external actor replaces the primary actor during rare administrative audit scenarios",
        ar: "عندما يحل فاعل خارجي محل الفاعل الرئيسي أثناء سيناريوهات التدقيق الإداري النادرة"
      },
      {
        en: "When two use cases are completely independent and only share a common database table",
        ar: "عندما تكون حالتا الاستخدام مستقلتين تماما وتشتركان فقط في جدول قاعدة بيانات واحد"
      }
    ],
    explanation: {
      en: "`<<include>>` extracts mandatory, reusable sub-steps (e.g., `PlaceOrder` includes `AuthenticateUser`), while `<<extend>>` models optional or conditional variations inserted at extension points.",
      ar: "تُستخدم `<<include>>` للخطوات المشتركة الإلزامية دائما، بينما تُستخدم `<<extend>>` للإضافات الاختيارية أو المشروطة بظروف معينة."
    }
  },
  {
    id: "V2-T5-034",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Use Case Specification",
    subtopic: "Actors & Alternate Flows",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a textual Use Case specification, what is the role of 'Preconditions' and 'Alternate/Exception Flows'?",
      ar: "في التوصيف النصي لحالة الاستخدام (Use Case)، ما دور 'الشروط المسبقة' (Preconditions) و'التدفقات البديلة/الاستثنائية'؟"
    },
    correct: {
      en: "Preconditions state what must be true before the use case starts, while alternate flows capture branches and error paths",
      ar: "الشروط المسبقة تحدد ما يجب تحققه قبل بدء الحالة، والتدفقات البديلة توثق التفرعات ومسارات الأخطاء"
    },
    distractors: [
      {
        en: "Preconditions list hardware CPU requirements, while alternate flows define the SQL foreign-key constraints",
        ar: "الشروط المسبقة تسرد متطلبات المعالج، والتدفقات البديلة تحدد قيود المفاتيح الأجنبية في قاعدة البيانات"
      },
      {
        en: "Preconditions automatically execute as unit test assertions, and alternate flows represent deprecated legacy features",
        ar: "الشروط المسبقة تُنفذ تلقائيا كتأكيدات اختبار، والتدفقات البديلة تمثل ميزات قديمة مهملة"
      },
      {
        en: "Preconditions describe UI color palettes, whereas alternate flows specify deployment server IP addresses",
        ar: "الشروط المسبقة تصف ألوان الواجهة، بينما تحدد التدفقات البديلة عناوين IP لخوادم النشر"
      }
    ],
    explanation: {
      en: "Preconditions establish the starting state assumed by the scenario (e.g., user is authenticated), and alternate/exception flows document valid deviations (e.g., declined card, out-of-stock item) outside the happy path.",
      ar: "تضمن الشروط المسبقة صحة حالة البداية قبل تنفيذ السيناريو، بينما توثق المسارات البديلة والاستثنائية كيفية تعامل النظام مع الحالات غير القياسية."
    }
  },
  {
    id: "V2-T5-035",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Quality",
    subtopic: "Testability & Ambiguity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A draft requirement states: 'The dashboard shall load quickly and be intuitive for new analysts.' What is the main defect in this requirement?",
      ar: "ينص متطلب أولي على: (يجب أن تتحمل لوحة التحكم بسرعة وأن تكون بديهية للمحللين الجدد). ما العيب الرئيسي في هذا المتطلب؟"
    },
    correct: {
      en: "It is ambiguous and unverifiable because 'quickly' and 'intuitive' lack measurable acceptance criteria",
      ar: "إنه غامض وغير قابل للتحقق لأن كلمتي 'بسرعة' و'بديهية' تفتقران إلى معايير قبول قابلة للقياس"
    },
    distractors: [
      {
        en: "It violates UML syntax because dashboard behavior can only be expressed inside sequence diagrams",
        ar: "يخالف قواعد UML لأن سلوك لوحة التحكم لا يمكن التعبير عنه إلا داخل مخططات التسلسل"
      },
      {
        en: "It specifies an architectural database engine too early instead of deferring storage choices to QA",
        ar: "يحدد محرك قاعدة البيانات مبكرا جدا بدلا من ترك قرارات التخزين لفريق ضمان الجودة"
      },
      {
        en: "It blends two unrelated user roles together because analysts never access operational dashboards",
        ar: "يدمج دورين غير مترابطين معا لأن المحللين لا يستخدمون لوحات التحكم التشغيلية أبدا"
      }
    ],
    explanation: {
      en: "Good requirements are unambiguous and testable. Replace 'quickly' with a concrete metric (e.g., 'p95 <= 1.2s') and 'intuitive' with measurable usability criteria (e.g., task completion without training).",
      ar: "المتطلب الجيد محدد وقابل للاختبار؛ يجب استبدال الأوصاف الهلامية مثل 'بسرعة' بأرقام ومعايير تحقق موضوعية."
    }
  },

  // Session B: sess-sa-srs-feasibility (V2-T5-036 .. V2-T5-040)
  {
    id: "V2-T5-036",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "SRS Document",
    subtopic: "Purpose & IEEE 830 / ISO 29148",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the primary purpose of a Software Requirements Specification (SRS) document?",
      ar: "ما الغرض الأساسي من وثيقة مواصفات متطلبات البرمجيات (SRS)؟"
    },
    correct: {
      en: "Agreed baseline specifying WHAT the system must do & constraints without design bias",
      ar: "مرجعية متفق عليها تحدد ما يؤديه النظام وقيوده دون فرض تفاصيل التصميم البرمجي"
    },
    distractors: [
      {
        en: "Documents exhaustive line-by-line class source code, B-Tree index statements, and production CI pipelines",
        ar: "توثيق تنفيذ الأصناف سطرا بسطر وفهارس الجداول وملفات النشر بعد انتهاء الفريق من كتابة الكود"
      },
      {
        en: "To replace automated regression test suites by proving correctness mathematically at runtime",
        ar: "استبدال اختبارات الانحدار الآلية عبر إثبات صحة البرنامج رياضيا أثناء التشغيل"
      },
      {
        en: "To record daily sprint standup attendance and individual developer story-point velocities",
        ar: "تسجيل حضور الاجتماعات اليومية وسرعة إنجاز النقاط لكل مبرمج على حدة"
      }
    ],
    explanation: {
      en: "An SRS establishes a shared baseline between stakeholders and engineers specifying external behavior, interfaces, and non-functional constraints ('what'), leaving internal module architecture ('how') to design.",
      ar: "تمثل وثيقة SRS مرجعا مشتركا يحدد السلوك الخارجي والقيود ('ماذا' سيفعل النظام) قبل الانتقال إلى مرحلة التصميم ('كيف' يُبنى)."
    }
  },
  {
    id: "V2-T5-037",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Requirements Traceability",
    subtopic: "Traceability Matrix (RTM)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a Requirements Traceability Matrix (RTM) help during system evolution and testing?",
      ar: "كيف تساعد مصفوفة تتبع المتطلبات (RTM) أثناء تطور النظام واختباره؟"
    },
    correct: {
      en: "It links each requirement to its business goal, design components, and test cases for coverage and impact analysis",
      ar: "تربط كل متطلب بهدف العمل ومكونات التصميم وحالات الاختبار لضمان التغطية وتحليل أثر التغيير"
    },
    distractors: [
      {
        en: "It automatically translates SRS paragraphs into executable unit tests in Python or TypeScript",
        ar: "تحوّل فقرات وثيقة SRS تلقائيا إلى اختبارات وحدات قابلة للتنفيذ بلغة Python أو TypeScript"
      },
      {
        en: "It ranks team members by commit volume so managers can allocate annual performance bonuses",
        ar: "ترتب أعضاء الفريق حسب عدد الإيداعات البرمجية لتحديد المكافآت السنوية"
      },
      {
        en: "It estimates network bandwidth latency between microservices inside production Kubernetes clusters",
        ar: "تقدّر زمن كمون الشبكة بين الخدمات المصغرة داخل عناقيد Kubernetes الإنتاجية"
      }
    ],
    explanation: {
      en: "Bi-directional traceability ensures every requirement has verifying tests (no missed scope) and every change to a requirement immediately reveals which design modules and tests are impacted.",
      ar: "تضمن مصفوفة التتبع وجود اختبارات لكل متطلب كما تكشف فورا الأجزاء التصميمية والاختبارية المتأثرة عند تعديل أي متطلب."
    }
  },
  {
    id: "V2-T5-038",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Feasibility Study",
    subtopic: "Dimensions of Feasibility",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A hospital analytics platform passes technical and budget checks, yet clinicians refuse to enter structured codes during consultations because it doubles appointment duration. Which feasibility dimension failed?",
      ar: "اجتاز نظام تحليلات طبية الفحص التقني والمالي، لكن الأطباء رفضوا استخدامه لأنه يضاعف زمن المعاينة. أي بُعد من أبعاد دراسة الجدوى فشل هنا؟"
    },
    correct: {
      en: "Operational feasibility",
      ar: "الجدوى التشغيلية (Operational Feasibility)"
    },
    distractors: [
      {
        en: "Technical feasibility, because the server CPUs lack instruction sets for structured text fields",
        ar: "الجدوى التقنية، لأن معالجات الخادم تفتقر إلى تعليمات لمعالجة الحقول النصية المنظمة"
      },
      {
        en: "Economic feasibility, because licensing fees exceed the hospital's total capital budget",
        ar: "الجدوى الاقتصادية، لأن رسوم الترخيص تتجاوز الميزانية الرأسمالية الكلية للمستشفى"
      },
      {
        en: "Schedule feasibility, because the development team cannot compile the mobile client on time",
        ar: "الجدوى الزمنية، لأن فريق التطوير لا يستطيع بناء تطبيق الهاتف في الموعد المحدد"
      }
    ],
    explanation: {
      en: "Operational feasibility assesses whether people will actually adopt and operate the system effectively within real-world organizational workflows.",
      ar: "الجدوى التشغيلية تقيس مدى قابلية المستخدمين والمؤسسة لتبني النظام وتشغيله فعليا بسلاسة ضمن بيئة العمل الواقعية."
    }
  },
  {
    id: "V2-T5-039",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Feasibility Study",
    subtopic: "Economic & Legal Feasibility",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "During a feasibility study for a fintech app storing EU citizen payment records, which check belongs specifically to Legal/Regulatory feasibility?",
      ar: "أثناء دراسة الجدوى لتطبيق تقنية مالية يخزن سجلات دفع لمواطني الاتحاد الأوروبي، أي فحص يندرج تحديدا ضمن الجدوى القانونية والتنظيمية؟"
    },
    correct: {
      en: "Verifying GDPR data residency, consent, and PCI-DSS compliance obligations",
      ar: "التحقق من الالتزام بمتطلبات حماية البيانات GDPR ومكان تخزينها ومعايير PCI-DSS"
    },
    distractors: [
      {
        en: "Benchmarking whether PostgreSQL read replicas sustain 4,000 queries per second under peak load",
        ar: "قياس قدرة نسخ القراءة في PostgreSQL على تحمل 4,000 استعلام في الثانية عند الذروة"
      },
      {
        en: "Calculating the five-year net present value (NPV) and payback period of engineering salaries",
        ar: "حساب صافي القيمة الحالية (NPV) وفترة استرداد تكاليف رواتب المهندسين على مدى خمس سنوات"
      },
      {
        en: "Estimating whether front-end developers can learn React Server Components within two sprints",
        ar: "تقدير ما إذا كان مطورو الواجهة يستطيعون تعلم تقنية جديدة خلال سبرينتين"
      }
    ],
    explanation: {
      en: "Legal feasibility evaluates regulatory compliance, data privacy laws (GDPR/HIPAA), licensing restrictions, and statutory mandates; NPV is economic, benchmarking is technical, and ramp-up time is schedule/operational.",
      ar: "الجدوى القانونية تفحص الامتثال للقوانين واللوائح والتراخيص وحماية البيانات، بينما تخص الحسابات المالية الجدوى الاقتصادية والأداء الجدوى التقنية."
    }
  },
  {
    id: "V2-T5-040",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Stakeholder Analysis",
    subtopic: "Prioritization & Conflicting Goals",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "During system analysis, Sales demands one-click guest checkout while Security demands multi-factor verification on every purchase. How should the analyst handle this conflict?",
      ar: "أثناء تحليل النظام، يطلب فريق المبيعات إتمام الشراء بنقرة واحدة للزوار، بينما يشترط فريق الأمن تحققاً متعدد العوامل لكل عملية. كيف يتعامل المحلل مع هذا التعارض؟"
    },
    correct: {
      en: "Facilitate tradeoff negotiation with decision-makers using risk and conversion impact, and record the agreed policy",
      ar: "تيسير التفاوض بين أصحاب القرار استنادا إلى تحليل المخاطر وأثر التحويل التجاري وتوثيق السياسة المعتمدة"
    },
    distractors: [
      {
        en: "Include both contradictory rules verbatim in the SRS and let front-end developers pick whichever is easier to code",
        ar: "إدراج القاعدتين المتناقضتين حرفيا في وثيقة SRS وترك مطوري الواجهة يختارون الأسهل برمجيا"
      },
      {
        en: "Silently discard Security's requirement because external revenue stakeholders always outrank internal teams",
        ar: "حذف متطلب الأمن بصمت لأن فرق الإيرادات الخارجية تتقدم دائما على الفرق الداخلية"
      },
      {
        en: "Delay requirements analysis until production deployment so live user complaints decide which rule stays",
        ar: "تأجيل حسم المتطلبات إلى ما بعد الإطلاق الإنتاجي لتحدد شكاوى المستخدمين أي قاعدة تبقى"
      }
    ],
    explanation: {
      en: "Conflicting stakeholder goals (e.g., risk-based MFA above a threshold vs frictionless low-value checkout) must be surfaced, quantified, negotiated, and resolved explicitly before implementation.",
      ar: "تعارض أهداف أصحاب المصلحة لا يُترك للتخمين في الكود، بل يُعرض للنقاش الموثق للوصول إلى حل وسط مدروس مثل التحقق القائم على مستوى المخاطرة."
    }
  },

  // =========================================================================
  // UNIT 5: System Design Distributed (unit-system-design-distributed)
  // =========================================================================

  // Session A: sess-sd-scalability-load-balancing (V2-T5-041 .. V2-T5-045)
  {
    id: "V2-T5-041",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Scalability",
    subtopic: "Horizontal vs Vertical Scaling",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What architectural constraint most often blocks a monolithic application from scaling horizontally behind a load balancer?",
      ar: "ما القيد المعماري الذي يمنع غالبا تطبيقا متراصا (Monolith) من التوسع الأفقي خلف موزع أحمال؟"
    },
    correct: {
      en: "Storing mutable user session state in local server RAM instead of externalizing it",
      ar: "تخزين حالة جلسات المستخدمين المتغيرة داخل ذاكرة الخادم المحلي بدلا من فصلها خارجيا"
    },
    distractors: [
      {
        en: "Using HTTPS TLS termination at the edge load balancer instead of compiling certificates inside each node",
        ar: "إنهاء تشفير TLS عند موزع الأحمال الطرفي بدلا من دمج الشهادات داخل كل عقدة برمجية"
      },
      {
        en: "Deploying application instances across multiple availability zones with identical read-only container images",
        ar: "نشر نسخ التطبيق عبر عدة مناطق توافر باستخدام صور حاويات متطابقة للقراءة فقط"
      },
      {
        en: "Connecting stateless API servers to a shared DNS record with health-check polling enabled",
        ar: "ربط خوادم واجهة برمجة تطبيقات عديمة الحالة بسجل DNS مشترك مع تفعيل فحوصات السلامة"
      }
    ],
    explanation: {
      en: "Horizontal scaling expects stateless workers so any instance can serve any request. In-memory sessions bind users to one host (requiring fragile sticky sessions) until state is moved to Redis or signed tokens.",
      ar: "يتطلب التوسع الأفقي خوادم عديمة الحالة (Stateless)؛ فحفظ الجلسة في ذاكرة خادم واحد يربط المستخدم به ويعيق التوزيع ما لم تُنقل الحالة إلى مخزن مشترك كـ Redis."
    }
  },
  {
    id: "V2-T5-042",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Load Balancing",
    subtopic: "L4 vs L7 Load Balancing",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why would an architecture choose a Layer 7 (HTTP) load balancer over a Layer 4 (TCP) load balancer despite slightly higher CPU overhead?",
      ar: "لماذا قد تختار معمارية نظام موزع أحمال على الطبقة السابعة (L7 HTTP) بدلا من الطبقة الرابعة (L4 TCP) رغم زيادة بسيطة في استهلاك المعالج؟"
    },
    correct: {
      en: "To route requests by URL path, headers, or cookies and perform TLS termination and rate limiting",
      ar: "لتوجيه الطلبات بناء على المسار أو الترويسات أو الكوكيز مع إنهاء TLS وتحديد معدل الطلبات"
    },
    distractors: [
      {
        en: "Because Layer 4 load balancers cannot distribute traffic across more than two backend IP addresses",
        ar: "لأن موزعات الطبقة الرابعة لا تستطيع توزيع الحركة على أكثر من عنواني IP خلفيين"
      },
      {
        en: "Because Layer 7 load balancers eliminate the TCP three-way handshake between browsers and edge networks",
        ar: "لأن موزعات الطبقة السابعة تلغي مصافحة TCP الثلاثية بين المتصفح وشبكات الطرف"
      },
      {
        en: "Because Layer 4 switches drop encrypted packets unless every packet payload is unencrypted plaintext",
        ar: "لأن مبدلات الطبقة الرابعة تسقط الحزم المشفرة ما لم يكن محتوى كل حزمة نصا صريحا غير مشفر"
      }
    ],
    explanation: {
      en: "L4 balances at TCP/UDP packet/connection level without inspecting HTTP content (very fast). L7 terminates TLS and parses HTTP headers/paths/methods, enabling smart routing (`/api` vs `/static`) and WAF rules.",
      ar: "يعمل L4 على مستوى حزم TCP دون قراءة محتوى HTTP، بينما يفك L7 تشفير HTTP ليوجّه الطلبات بذكاء حسب المسار أو الترويسات ويطبق سياسات الحماية."
    }
  },
  {
    id: "V2-T5-043",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Caching Strategies",
    subtopic: "Thundering Herd & Cache Stampede",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A hot Redis key with 10,000 reads/sec expires simultaneously for thousands of concurrent requests, causing all of them to query the primary database at once (cache stampede). Which mitigation addresses this cleanly?",
      ar: "انتهت صلاحية مفتاح Redis ساخن يتلقى 10,000 قراءة في الثانية، فاندفعت آلاف الطلبات المتزامنة إلى قاعدة البيانات معا (Cache Stampede). أي حل يعالج هذه المشكلة بفعالية؟"
    },
    correct: {
      en: "Use single-flight request coalescing (or mutex lock on miss) plus TTL jitter and background refresh",
      ar: "استخدام تجميع الطلبات المتزامنة (Singleflight/قفل عند الإخفاق) مع إضافة عشوائية لمدة الصلاحية والتحديث الخلفي"
    },
    distractors: [
      {
        en: "Remove TTL expiration from all dynamic keys and disable cache eviction policies across the cluster",
        ar: "إزالة انتهاء الصلاحية عن جميع المفاتيح الديناميكية وتعطيل سياسات الإخلاء عبر العنقود"
      },
      {
        en: "Route every cache miss directly to write-ahead database logs so SQL locks serialize user browsers",
        ar: "توجيه كل إخفاق كاش مباشرة إلى سجلات الكتابة المسبقة لتقوم أقفال SQL بترتيب طلبات المتصفحات"
      },
      {
        en: "Switch Redis from in-memory RAM storage to spinning HDD persistence for slower, safer key lookups",
        ar: "تحويل تخزين Redis من الذاكرة العشوائية إلى الأقراص الصلبة الميكانيكية لإبطاء الاستعلامات وحمايتها"
      }
    ],
    explanation: {
      en: "Request coalescing (singleflight) lets only one worker recompute/fetch the key while others wait on its result; jittered TTLs avoid synchronized expirations, and probabilistic early refresh warms hot keys before expiry.",
      ar: "تقنية Singleflight تسمح لطلب واحد فقط بجلب القيمة من القاعدة وتنتظر البقية نتيجته، مع تنويع مدد الانتهاء لمنع انتهاء المفاتيح لحظيا في نفس الثانية."
    }
  },
  {
    id: "V2-T5-044",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "CDN & Caching",
    subtopic: "Cache Invalidation & Busting",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "You configure a CDN to cache `app.js` with `Cache-Control: public, max-age=31536000, immutable` for one year. When you deploy a bug fix to `app.js`, how do you ensure users immediately receive the new bundle?",
      ar: "ضبطت شبكة CDN لتخزين الملف `app.js` لمدة عام بترويسة `Cache-Control: public, max-age=31536000, immutable`. عند نشر تحديث للملف، كيف تضمن وصول النسخة الجديدة للمستخدمين فورا؟"
    },
    correct: {
      en: "Use content-hashed filenames (e.g., `app.8f3c2a.js`) referenced by short-TTL or uncached HTML",
      ar: "استخدام أسماء ملفات مبنية على بصمة المحتوى (مثل `app.8f3c2a.js`) تشير إليها صفحة HTML قصيرة الصلاحية"
    },
    distractors: [
      {
        en: "Rely on the CDN's `immutable` directive to automatically detect new server deployments every 60 seconds",
        ar: "الاعتماد على توجيه `immutable` في شبكة CDN لاكتشاف التحديثات على الخادم تلقائيا كل 60 ثانية"
      },
      {
        en: "Keep the exact filename `app.js` and ask browsers via DNS TXT records to purge their local disk caches",
        ar: "الإبقاء على الاسم `app.js` نفسه والطلب من المتصفحات مسح ذاكرتها المحلية عبر سجلات DNS TXT"
      },
      {
        en: "Add `Pragma: no-store` alongside `immutable` so edge nodes ignore the one-year expiration header",
        ar: "إضافة `Pragma: no-store` مع `immutable` حتى تتجاهل عقد الطرف ترويسة الصلاحية السنوية"
      }
    ],
    explanation: {
      en: "Immutable long-lived caching works safely only with cache-busting (content-hashed URLs). Because HTML is fetched fresh (or with short max-age/ETag), a new deployment points browsers to a brand-new URL.",
      ar: "التخزين طويل الأمد مع `immutable` يتطلب تغيير اسم الملف ببصمة المحتوى (Cache Busting) مع إبقاء ملف HTML قابلا لإعادة التحقق ليشير فورا إلى الرابط الجديد."
    }
  },
  {
    id: "V2-T5-045",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Consistent Hashing",
    subtopic: "Cache Cluster Resizing",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do distributed cache clusters use consistent hashing with virtual nodes instead of `hash(key) % N` when scaling from `N` to `N+1` nodes?",
      ar: "لماذا تستخدم عناقيد الكاش الموزعة التجزئة المتسقة (Consistent Hashing) مع العقد الافتراضية بدلا من `hash(key) % N` عند التوسع من `N` إلى `N+1` عقدة؟"
    },
    correct: {
      en: "Consistent hashing moves only ~`1/(N+1)` keys instead of all cache; vnodes prevent shard hotspots",
      ar: "تعيد التجزئة المتسقة توزيع نحو `1/(N+1)` من المفاتيح فقط وتمنع العقد الافتراضية التركز"
    },
    distractors: [
      {
        en: "Modulo hashing `hash(key) % N` fails mathematically whenever `N` becomes a prime number above seven",
        ar: "تفشل عملية باقي القسمة `hash(key) % N` رياضيا كلما أصبح `N` عددا أوليا أكبر من سبعة"
      },
      {
        en: "Consistent hashing eliminates all network round trips by storing every cache key identically on every node",
        ar: "تلغي التجزئة المتسقة جميع رحلات الشبكة عبر تخزين كل مفتاح كاش بشكل متطابق على جميع العقد"
      },
      {
        en: "Virtual nodes allow TCP connections to skip load balancers by assigning identical IP addresses to all shards",
        ar: "تسمح العقد الافتراضية لاتصالات TCP بتجاوز موزعات الأحمال عبر منح جميع الأجزاء عنوان IP واحدا"
      }
    ],
    explanation: {
      en: "Changing `N` in `hash(key) % N` reshuffles almost every key (`~N/(N+1)` misses). Consistent hashing places nodes and keys on a hash ring so adding/removing a node moves only its neighbors' slice, while virtual nodes smooth key distribution.",
      ar: "تغيير `N` في باقي القسمة يبعثر أغلب المفاتيح دفعة واحدة مسببا موجة إخفاقات، أما الحلقة في Consistent Hashing فتنقل حصة الجار فقط، والعقد الافتراضية تضمن توازن التوزيع."
    }
  },

  // Session B: sess-sd-cap-consistency-partition (V2-T5-046 .. V2-T5-050)
  {
    id: "V2-T5-046",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "CAP Theorem",
    subtopic: "CP vs AP Under Network Partition",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "According to the CAP theorem, what real architectural choice must a distributed data store make when a network partition splits nodes into isolated groups?",
      ar: "وفقا لنظرية CAP، ما الخيار المعماري الحقيقي الذي يجب أن يتخذه نظام البيانات الموزع عند حدوث انقسام في الشبكة (Network Partition) يفصل العقد إلى مجموعتين معزولتين؟"
    },
    correct: {
      en: "Trade linearizable Consistency (reject minority writes) against Availability (allow stale/divergent responses)",
      ar: "الموازنة بين الاتساق الصارم (رفض عمليات المعزول) أو التوافر (الاستجابة مع احتمال قراءة قديمة)"
    },
    distractors: [
      {
        en: "Drop Partition Tolerance completely by adding redundant fiber cables so distributed networks never experience packet loss",
        ar: "إسقاط تحمل الانقسام تماما عبر إضافة كابلات ألياف احتياطية حتى لا تتعرض الشبكات الموزعة لفقدان الحزم أبدا"
      },
      {
        en: "Maintain all three properties - linearizable consistency, 100% availability, and partition tolerance - using faster SSD disks",
        ar: "الحفاظ على الخصائص الثلاث معا - الاتساق الصارم والتوافر الكامل وتحمل الانقسام - باستخدام أقراص SSD أسرع"
      },
      {
        en: "Suspend all database queries worldwide until an administrator manually restarts every node in strict alphabetical order",
        ar: "تعليق جميع استعلامات قاعدة البيانات عالميا حتى يعيد المسؤول تشغيل كل عقدة يدويا بالترتيب الأبجدي"
      }
    ],
    explanation: {
      en: "Network partitions are inevitable in distributed systems, so 'P' is mandatory. During a partition, a system either sacrifices Availability to preserve Consistency (CP) or serves requests while sacrificing linearizability (AP). When there is no partition, PACELC notes you still trade latency vs consistency.",
      ar: "انقسام الشبكة أمر حتمي لا يمكن إلغاؤه، لذا يدور القرار الفعلي وقت الانقسام بين رفض بعض الطلبات لصون الاتساق (CP) أو الاستمرار في الاستجابة مع قبول التفاوت المؤقت (AP)."
    }
  },
  {
    id: "V2-T5-047",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Consistency Models",
    subtopic: "Eventual Consistency & Read-Your-Writes",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A social app uses asynchronous primary-replica replication. A user edits their profile bio, reloads immediately, and sees the old bio from a lagging read replica. Which consistency guarantee is violated, and how is it commonly fixed?",
      ar: "يستخدم تطبيق تواصل نسخا متماثلا غير متزامن. عدّل مستخدم نبذته ثم حدّث الصفحة فورا فرأى النص القديم من نسخة قراءة متأخرة. ما الضمان المنتهك هنا، وكيف يُعالج عادة؟"
    },
    correct: {
      en: "Read-your-writes lag; fix by routing user's fresh reads to primary or checking replica LSN",
      ar: "اتساق قراءة ما كتبته؛ ويُحل بتوجيه قراءة المستخدم الحديثة للأساسي أو تتبع موضع LSN"
    },
    distractors: [
      {
        en: "Strict two-phase commit; fixed by locking every user profile globally across all replicas for 60 seconds",
        ar: "الالتزام ثنائي الطور الصارم؛ ويُعالج بقفل ملفات جميع المستخدمين عالميا عبر كل النسخ لمدة 60 ثانية"
      },
      {
        en: "Causal hardware caching; fixed by disabling browser HTTP compression on profile avatar endpoints",
        ar: "تخزين العتاد السببي؛ ويُعالج بتعطيل ضغط HTTP في المتصفح لنقاط نهاية الصور الشخصية"
      },
      {
        en: "Byzantine fault tolerance; fixed by requiring client browsers to run Raft consensus elections on reload",
        ar: "تحمل الأخطاء البيزنطية؛ ويُعالج بإلزام متصفحات العملاء بإجراء انتخابات إجماع Raft عند التحديث"
      }
    ],
    explanation: {
      en: "Eventual consistency alone doesn't guarantee a user immediately sees their own latest write. Read-your-own-writes can be preserved by pinning the user's own reads to the leader for a window or ensuring the chosen replica has caught up to the write's replication log position.",
      ar: "الاتساق النهائي لا يكفل رؤية المستخدم لتعديله فورا؛ ولتحقيق Read-Your-Writes نوجّه قراءاته الخاصة مؤقتا إلى العقدة الرئيسية أو إلى نسخة بلغت رقم السجل المحدّث."
    }
  },
  {
    id: "V2-T5-048",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Database Sharding",
    subtopic: "Shard Key Selection & Hotspots",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "You shard an orders table across 16 database shards using `created_date` (day) as the shard key. What severe operational flaw occurs in production?",
      ar: "قسّمت جدول الطلبات عبر 16 شظية قاعدة بيانات (Shards) باستخدام `created_date` (تاريخ اليوم) كمفتاح تقسيم. ما العيب التشغيلي الحاد الذي سيحدث في الإنتاج؟"
    },
    correct: {
      en: "All today's inserts and hot queries hit a single shard while the other 15 shards sit mostly idle",
      ar: "ستضرب كل عمليات الإدخال الحالية والاستعلامات الساخنة شظية واحدة بينما تبقى 15 شظية شبه خاملة"
    },
    distractors: [
      {
        en: "Cross-shard foreign keys automatically replicate every row 16 times, multiplying storage costs by sixteen",
        ar: "ستنسخ المفاتيح الأجنبية عبر الشظايا كل صف 16 مرة تلقائيا مما يضاعف تكلفة التخزين ست عشرة مرة"
      },
      {
        en: "SQL queries filtering by date will scan zero shards because date keys cannot be hashed deterministically",
        ar: "لن تفحص استعلامات التصفية بالتاريخ أي شظية لأن مفاتيح التاريخ لا تقبل التجزئة الحتمية"
      },
      {
        en: "Write-ahead logs stop rotating on replicas whenever shard keys contain chronological timestamps",
        ar: "يتوقف تدوير سجلات الكتابة المسبقة على النسخ المتماثلة كلما احتوى مفتاح الشظية على طوابع زمنية"
      }
    ],
    explanation: {
      en: "A monotonically increasing or time-based shard key causes severe write hotspots because every new order goes to today's shard. Choosing a high-cardinality key aligned with access patterns (like `hash(customer_id)` or composite keys) spreads load evenly.",
      ar: "مفتاح التقسيم الزمني يركز كل كتابات اليوم في شظية واحدة (Hotspot) ويهدر طاقة بقية العقد؛ لذا يُفضّل مفتاح عالي التنوع مثل تجزئة معرف العميل."
    }
  },
  {
    id: "V2-T5-049",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Replication & Quorum",
    subtopic: "Leaderless Dynamo Quorum (N, W, R)",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a leaderless replicated store (like Dynamo/Cassandra) with replication factor `N = 5`, write quorum `W = 3`, and read quorum `R = 3`, why does `W + R > N` prevent stale-only reads?",
      ar: "في مخزن موزع بدون قائد (مثل Cassandra/Dynamo) بمعامل نسخ `N = 5` ونصاب كتابة `W = 3` ونصاب قراءة `R = 3`، لماذا يمنع الشرط `W + R > N` الاكتفاء بقراءة بيانات قديمة؟"
    },
    correct: {
      en: "The read quorum and write quorum are guaranteed to overlap on at least one up-to-date node",
      ar: "يضمن التداخل بين مجموعتي القراءة والكتابة وجود عقدة واحدة على الأقل تحمل أحدث نسخة"
    },
    distractors: [
      {
        en: "Because setting `W + R > N` forces all five nodes to execute distributed two-phase locking before returning",
        ar: "لأن جعل `W + R > N` يجبر العقد الخمس جميعها على تنفيذ قفل موزع ثنائي الطور قبل الرد"
      },
      {
        en: "Because `W + R > N` automatically disables asynchronous anti-entropy gossip across network partitions",
        ar: "لأن `W + R > N` يعطل تلقائيا تبادل البيانات غير المتزامن عبر انقسامات الشبكة"
      },
      {
        en: "Because it limits total storage overhead to a single replica regardless of how high `N` is set",
        ar: "لأنه يحصر استهلاك التخزين في نسخة واحدة فقط مهما ارتفع معامل النسخ `N`"
      }
    ],
    explanation: {
      en: "By the pigeonhole principle, if `W = 3` nodes receive the latest write and a read checks `R = 3` out of `N = 5` nodes, at least `W + R - N = 1` node in the read set holds the newest version (resolvable by timestamp/version vector).",
      ar: "بمبدأ برج الحمام، إذا كُتبت النسخة الأحدث في 3 عقد وقرأنا من 3 عقد من أصل 5، فلا بد من تقاطع عقدة واحدة على الأقل تحوي أحدث قيمة."
    }
  },
  {
    id: "V2-T5-050",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "Replication Failure Modes",
    subtopic: "Split-Brain in Leader Election",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a primary-replica database cluster, what is 'split-brain' and how do consensus protocols (like Raft/Paxos) prevent two nodes from both acting as writable primary?",
      ar: "في عنقود قاعدة بيانات بنمط القائد والنسخ، ما ظاهرة 'انقسام الدماغ' (Split-Brain)، وكيف تمنع بروتوكولات الإجماع (مثل Raft) عقدتين من العمل كقائد قابل للكتابة معا؟"
    },
    correct: {
      en: "Dual leaders post-partition; Raft demands majority quorum (`> N/2`) & terms",
      ar: "انقسام الشبكة يوهِم عقدتين بالقيادة؛ يمنعها Raft بنصاب أغلبية `> N/2` وأرقام حقب"
    },
    distractors: [
      {
        en: "A replica lags 10 ms behind primary logs; Raft repairs this by disabling disk WAL flushes globally",
        ar: "تتأخر نسخة 10 مللي ثانية خلف الرئيسي؛ ويعالج الإجماع ذلك بتعطيل سجل الكتابة المسبقة كليا"
      },
      {
        en: "Two clients write different primary keys simultaneously; Raft solves it by hashing timestamps into read replicas",
        ar: "يكتب عميلان مفتاحين أساسيين مختلفين معا؛ ويحل Raft ذلك بتجزئة الطوابع الزمنية في نسخ القراءة"
      },
      {
        en: "Split-brain occurs only with even-numbered clusters and is prevented by storing leader state in browser cookies",
        ar: "يحدث انقسام الدماغ فقط في العناقيد الزوجية ويُمنع بتخزين حالة القائد داخل ملفات تعريف المتصفح"
      }
    ],
    explanation: {
      en: "If a partitioned old leader keeps accepting writes while a new leader is elected, data diverges silently. Requiring majority quorum (`floor(N/2) + 1`) ensures at most one side can elect/commit, and fencing tokens/terms reject stale leaders.",
      ar: "عند انعزال القائد القديم قد يستمر بالكتابة بالتوازي مع قائد جديد فتتلف البيانات؛ لذا يشترط الإجماع أغلبية مطلقة (`> N/2`) لا يمكن تحققها في جهتين معا مع رموز عزل ترفض القائد القديم."
    }
  },

  // =========================================================================
  // UNIT 6: PM Initiation & Scope (unit-pm-initiation-scope)
  // =========================================================================

  // Session A: sess-pm-project-charter (V2-T5-051 .. V2-T5-055)
  {
    id: "V2-T5-051",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Charter",
    subtopic: "Formal Authorization",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the decisive formal function of signing a Project Charter during the Initiation phase?",
      ar: "ما الوظيفة الرسمية الحاسمة لتوقيع ميثاق المشروع (Project Charter) خلال مرحلة التأسيس؟"
    },
    correct: {
      en: "It formally authorizes the project's existence and grants the project manager authority to allocate resources",
      ar: "يجيز رسميا قيام المشروع ويمنح مدير المشروع الصلاحية لتخصيص الموارد التنظيمية"
    },
    distractors: [
      {
        en: "It locks down every low-level WBS work package, daily task assignment, and final fixed vendor invoice",
        ar: "يثبّت كل حزم العمل التفصيلية في WBS وتوزيع المهام اليومية وفواتير الموردين النهائية الثابتة"
      },
      {
        en: "It replaces the detailed Scope Management Plan and eliminates the need for any change-control board",
        ar: "يحل محل خطة إدارة النطاق التفصيلية ويلغي الحاجة إلى أي لجنة للتحكم في التغيير"
      },
      {
        en: "It certifies that user acceptance testing and production deployment milestones have already succeeded",
        ar: "يشهد بأن اختبارات قبول المستخدم ومعالم النشر الإنتاجي قد اكتملت بنجاح مسبقا"
      }
    ],
    explanation: {
      en: "Issued by the sponsor, the Project Charter links the project to business objectives, summarizes high-level scope/milestones/budget, and formally empowers the PM to commit organizational resources.",
      ar: "يصدر الميثاق عن الراعي الرسمي ليؤذن ببدء المشروع ويربطه بالأهداف الاستراتيجية ويمنح مدير المشروع الصلاحية الإدارية لاستخدام الموارد."
    }
  },
  {
    id: "V2-T5-052",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Business Case",
    subtopic: "ROI & Strategic Justification",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a Business Case relate to the Project Charter before a project is approved?",
      ar: "كيف ترتبط دراسة الجدوى/الحالة التجارية (Business Case) بميثاق المشروع قبل اعتماد المشروع؟"
    },
    correct: {
      en: "Business Case proves financial & strategic value, feeding straight into the Charter",
      ar: "الحالة التجارية تبرر جدوى الاستثمار ماليا واستراتيجيا وتُعد مدخلا أساسيا لصياغة الميثاق"
    },
    distractors: [
      {
        en: "The Business Case is drafted exclusively after closure recording final overtime hours and lessons",
        ar: "تُكتب الحالة التجارية حصرا بعد إغلاق المشروع لتسجيل ساعات العمل الإضافي والدروس المستفادة"
      },
      {
        en: "The Project Charter must be executed and funded first so the team can discover whether any business value exists",
        ar: "يجب تمويل وتنفيذ ميثاق المشروع أولا لكي يكتشف الفريق لاحقا ما إذا كانت هناك قيمة تجارية"
      },
      {
        en: "The Business Case lists individual source-code modules while the Charter stores unit-test coverage targets",
        ar: "تسرد الحالة التجارية وحدات الكود البرمجي بينما يخزن الميثاق نسب تغطية اختبارات الوحدات"
      }
    ],
    explanation: {
      en: "A Business Case analyzes costs, benefits, alternatives, and strategic alignment (e.g., ROI, NPV, payback) to prove why the project should exist; once approved, those objectives feed into the Project Charter.",
      ar: "تقارن الحالة التجارية التكاليف والعوائد والبدائل لإثبات مبرر الاستثمار؛ وعند إقرارها تستند إليها أهداف ميثاق المشروع."
    }
  },
  {
    id: "V2-T5-053",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Stakeholder Identification",
    subtopic: "Early Identification Risk",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why must key stakeholders be identified as early as the Initiation phase rather than waiting until Testing or Rollout?",
      ar: "لماذا يجب تحديد أصحاب المصلحة الرئيسيين مبكرا في مرحلة التأسيس بدلا من تأجيل ذلك إلى مرحلة الاختبار أو الإطلاق؟"
    },
    correct: {
      en: "Late stakeholders bring surprise compliance rules when changes cost the most",
      ar: "ظهور أصحاب مصلحة متأخرا يكشف قيودا تنظيمية وتشغيلية بأعلى كلفة تعديل ممكنة"
    },
    distractors: [
      {
        en: "Project management frameworks strictly prohibit adding new communication recipients beyond week two",
        ar: "تمنع أطر إدارة المشاريع رسميا إضافة أي مستلمين جدد لقنوات التواصل بعد الأسبوع الثاني من العمل"
      },
      {
        en: "Because early stakeholder identification automatically eliminates all technical bugs in backend APIs",
        ar: "لأن تحديد أصحاب المصلحة مبكرا يزيل تلقائيا جميع الأخطاء البرمجية في الواجهات الخلفية"
      },
      {
        en: "Because stakeholders identified during Initiation are legally responsible for writing the project's test cases",
        ar: "لأن أصحاب المصلحة المحددين في التأسيس مسؤولون قانونيا عن كتابة حالات اختبار المشروع"
      }
    ],
    explanation: {
      en: "Finding Compliance, InfoSec, or Operations stakeholders right before go-live routinely forces expensive rework or launch freezes. Early identification surfaces constraints while design is still cheap to adjust.",
      ar: "اكتشاف أطراف مؤثرة كالأمن السيبراني أو الامتثال قبيل الإطلاق يسبب إعادة عمل مكلفة أو تأخيرا حادا، بينما إشراكهم مبكرا يكشف القيود بأقل تكلفة."
    }
  },
  {
    id: "V2-T5-054",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Sponsor vs PM",
    subtopic: "Role Boundaries",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In project governance, how do the responsibilities of the Project Sponsor differ from those of the Project Manager?",
      ar: "في حوكمة المشاريع، كيف تختلف مسؤوليات راعي المشروع (Project Sponsor) عن مسؤوليات مدير المشروع (Project Manager)؟"
    },
    correct: {
      en: "Sponsor owns funding, business alignment, and escalations; PM drives daily planning and delivery",
      ar: "الراعي يقود التمويل والمواءمة والتصعيدات، ومدير المشروع يقود التخطيط والتنفيذ والتسليم اليومي"
    },
    distractors: [
      {
        en: "The Sponsor manages daily task tracking and sprint burndown charts while the PM approves corporate capital budgets",
        ar: "يتابع الراعي المهام اليومية ومخططات الاحتراق بينما يعتمد مدير المشروع الميزانيات الرأسمالية للشركة"
      },
      {
        en: "The Project Manager signs the Project Charter independently without executive review or funding sign-off",
        ar: "يوقع مدير المشروع الميثاق منفردا دون أي مراجعة تنفيذية أو اعتماد للتمويل"
      },
      {
        en: "Both roles are strictly identical titles used interchangeably between Agile and Waterfall methodologies",
        ar: "الدوران متطابقان تماما ومجرد مسميين مترادفين بين منهجيتي أجايل والشلال"
      }
    ],
    explanation: {
      en: "The Sponsor owns the business case, secures funding, authorizes the charter, and removes organizational roadblocks; the PM is accountable for managing scope, schedule, budget, risks, and team coordination.",
      ar: "الراعي مسؤول عن التمويل والجدوى وإصدار الميثاق ودعم المشروع إداريا، أما مدير المشروع فيتولى قيادة التنفيذ وضبط النطاق والجدول والمخاطر."
    }
  },
  {
    id: "V2-T5-055",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Charter Contents",
    subtopic: "Exit Criteria & High-Level Boundaries",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why should a Project Charter explicitly state high-level exclusions (out-of-scope items) and measurable success criteria?",
      ar: "لماذا ينبغي أن ينص ميثاق المشروع صراحة على الاستثناءات عالية المستوى (ما هو خارج النطاق) ومعايير النجاح القابلة للقياس؟"
    },
    correct: {
      en: "To align expectations early and establish objective exit criteria for project acceptance",
      ar: "لتوحيد التوقعات مبكرا ووضع معايير موضوعية واضحة لقبول المشروع وإغلاقه"
    },
    distractors: [
      {
        en: "To prevent the engineering team from writing automated unit tests for optional future releases",
        ar: "لمنع فريق الهندسة من كتابة اختبارات وحدات آلية للإصدارات المستقبلية الاختيارية"
      },
      {
        en: "To guarantee that zero change requests can ever be submitted during the project lifecycle",
        ar: "لضمان عدم إمكانية تقديم أي طلب تغيير على الإطلاق طوال دورة حياة المشروع"
      },
      {
        en: "To replace all technical architecture diagrams and API documentation across the organization",
        ar: "لاستبدال جميع مخططات البنية التقنية وتوثيق واجهات البرمجة على مستوى المؤسسة"
      }
    ],
    explanation: {
      en: "Clarifying what is NOT included prevents unspoken assumptions from turning into disputes, and measurable success criteria define unambiguously when the project has succeeded.",
      ar: "تحديد ما هو خارج النطاق يقطع الطريق على الافتراضات الخاطئة، ومعايير النجاح القابلة للقياس تحسم متى يُعد المشروع منجزا."
    }
  },

  // Session B: sess-pm-scope-wbs (V2-T5-056 .. V2-T5-060)
  {
    id: "V2-T5-056",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Work Breakdown Structure (WBS)",
    subtopic: "Deliverable-Oriented & 100% Rule",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What does the '100% Rule' mean when constructing a Work Breakdown Structure (WBS)?",
      ar: "ماذا تعني 'قاعدة 100%' (100% Rule) عند بناء هيكل تجزئة العمل (WBS)؟"
    },
    correct: {
      en: "WBS must capture 100% of in-scope deliverables and work, with child items summing cleanly to parent",
      ar: "يجب أن يضم الهيكل 100% من مخرجات وأعمال النطاق، بحيث يساوي مجموع الأبناء أصلهم تماما"
    },
    distractors: [
      {
        en: "Every single work package must be assigned 100% to one full-time senior software architect with zero shared support",
        ar: "يجب إسناد كل حزمة عمل بنسبة 100% لمهندس معماري واحد متفرغ دون أي مشاركة أو دعم"
      },
      {
        en: "The project schedule must allocate 100% contingency buffer above the critical path duration before approval",
        ar: "يجب أن يخصص الجدول الزمني احتياطي طوارئ بنسبة 100% فوق مدة المسار الحرج قبل الاعتماد"
      },
      {
        en: "All team members must work at 100% capacity across every week without holidays or sprint retrospectives",
        ar: "يجب أن يعمل جميع أعضاء الفريق بطاقة 100% في كل أسبوع دون إجازات أو جلسات استرجاع"
      }
    ],
    explanation: {
      en: "The 100% Rule ensures nothing in scope is omitted and nothing out of scope is smuggled in; at every level, the sum of child deliverables equals 100% of the parent deliverable.",
      ar: "قاعدة 100% تضمن تغطية النطاق كاملا دون نقصان أو زيادة غير معتمدة، بحيث يمثل مجموع الفروع في كل مستوى كامل المخرج الأب."
    }
  },
  {
    id: "V2-T5-057",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Work Breakdown Structure (WBS)",
    subtopic: "Deliverables vs Activities",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why should WBS nodes represent deliverables/outcomes (nouns like 'Authentication Service') rather than chronological actions (verbs like 'Write Code')?",
      ar: "لماذا ينبغي أن تعبر عقد هيكل تجزئة العمل (WBS) عن مخرجات ونتائج (أسماء مثل 'خدمة المصادقة') لا عن أفعال زمنية (مثل 'كتابة الكود')؟"
    },
    correct: {
      en: "Deliverable-oriented nodes verify tangible completion and keep schedule sequencing separate in the activity list",
      ar: "تتيح العقد الموجهة بالمخرجات التحقق من اكتمال ناتج ملموس وتفصل تسلسل الأنشطة في قائمة الجدولة"
    },
    distractors: [
      {
        en: "Because project management tools prohibit verb phrases from appearing in Gantt charts or task boards",
        ar: "لأن أدوات إدارة المشاريع تمنع ظهور الأفعال داخل مخططات جانت أو لوحات المهام"
      },
      {
        en: "Because deliverable nouns automatically convert estimated effort into exact dollar invoices without estimation",
        ar: "لأن أسماء المخرجات تحول الجهد المقدر تلقائيا إلى فواتير مالية دقيقة دون الحاجة إلى تقدير"
      },
      {
        en: "Because verb-based WBS hierarchies force Waterfall teams to eliminate all code reviews and QA phases",
        ar: "لأن الهياكل المبنية على الأفعال تجبر الفرق على إلغاء مراجعات الكود ومراحل ضمان الجودة"
      }
    ],
    explanation: {
      en: "The WBS decomposes WHAT must be produced (deliverables down to work packages); decomposing work packages into sequenced activities ('Design schema', 'Implement OAuth') happens during schedule planning.",
      ar: "يحدد WBS 'ماذا' سنسلم من مخرجات ملموسة يمكن قياس قبولها، ثم تُفصّل حزم العمل لاحقا إلى أنشطة ومهام زمنية أثناء الجدولة."
    }
  },
  {
    id: "V2-T5-058",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope Control",
    subtopic: "Scope Creep vs Gold Plating",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What distinguishes 'scope creep' from 'gold plating' in software project delivery?",
      ar: "ما الفرق بين 'زحف النطاق' (Scope Creep) و'طلاء الذهب' (Gold Plating) أثناء تنفيذ المشاريع البرمجية؟"
    },
    correct: {
      en: "Scope creep comes from unmanaged external client requests; gold plating is unrequested team extras",
      ar: "زحف النطاق من طلبات أصحاب المصلحة بلا ضبط، وطلاء الذهب إضافات من الفريق لم يطلبها أحد"
    },
    distractors: [
      {
        en: "Scope creep reduces total project cost by simplifying architecture, whereas gold plating always increases client revenue",
        ar: "يخفض زحف النطاق التكلفة الكلية بتبسيط البنية، بينما يزيد طلاء الذهب إيرادات العميل دائما"
      },
      {
        en: "Scope creep occurs strictly in Agile Scrum teams, while gold plating is unique to civil construction contracts",
        ar: "يحدث زحف النطاق في فرق أجايل فقط، بينما يقتصر طلاء الذهب على عقود البناء والإنشاءات"
      },
      {
        en: "Gold plating is required by formal change control boards, whereas scope creep is enforced by the Project Charter",
        ar: "طلاء الذهب إجراء إلزامي من لجنة التغيير، بينما يفرض ميثاق المشروع زحف النطاق"
      }
    ],
    explanation: {
      en: "Both harm predictability, schedule, and test surface: scope creep enters via informal stakeholder requests bypassing change control, while gold plating comes from developers/PMs adding unasked-for polish or features.",
      ar: "كلاهما يهدد الوقت والجودة: فزحف النطاق ينشأ عن تمرير طلبات خارجية بلا تقييم تغيير، بينما طلاء الذهب إضافات تطوعية من الفريق لم تُطلب أصلا."
    }
  },
  {
    id: "V2-T5-059",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Integrated Change Control",
    subtopic: "Handling New Scope Requests",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Midway through execution, a VP asks a developer directly via chat to add an unscheduled CSV export feature 'since it looks small.' What is the proper process response?",
      ar: "في منتصف التنفيذ، طلب نائب رئيس عبر المحادثة من مطور إضافة ميزة تصدير CSV غير مجدولة 'لأنها تبدو بسيطة'. ما الاستجابة الإجرائية الصحيحة؟"
    },
    correct: {
      en: "Log a formal Change Request, evaluate cost/schedule/risk impact, and gain approval before changing",
      ar: "تسجيل طلب تغيير رسمي وتقييم أثره على الوقت والكلفة والمخاطر واعتماده قبل تعديل خط الأساس"
    },
    distractors: [
      {
        en: "Implement the feature silently over the weekend so the VP stays happy without updating project plans",
        ar: "تنفيذ الميزة بصمت في عطلة نهاية الأسبوع لإرضاء المسؤول دون تحديث خطط المشروع"
      },
      {
        en: "Reject the VP's request permanently without discussion because baselines can never be modified after kickoff",
        ar: "رفض الطلب نهائيا دون نقاش لأن خطوط الأساس لا تقبل أي تعديل بعد انطلاق المشروع"
      },
      {
        en: "Delete an existing tested security requirement of equal size to keep total story points unchanged",
        ar: "حذف متطلب أمني مختبَر بنفس الحجم تلقائيا للحفاظ على ثبات إجمالي النقاط"
      }
    ],
    explanation: {
      en: "Changes are normal, not forbidden - they must go through Integrated Change Control so impact on triple constraints (scope, schedule, cost, quality) is evaluated and explicitly approved or deferred.",
      ar: "التغييرات ليست ممنوعة لكنها يجب أن تمر عبر مسار التحكم في التغيير لتقييم تكلفتها وأثرها الزمني وأخذ الموافقة الرسمية قبل التنفيذ."
    }
  },
  {
    id: "V2-T5-060",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope Baseline",
    subtopic: "Components & WBS Dictionary",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which set of documents together forms the formal Scope Baseline in predictive project management?",
      ar: "أي مجموعة من الوثائق تشكل معا خط الأساس الرسمي للنطاق (Scope Baseline) في إدارة المشاريع التنبؤية؟"
    },
    correct: {
      en: "Approved Project Scope Statement, WBS, and WBS Dictionary",
      ar: "بيان نطاق المشروع المعتمد، وهيكل تجزئة العمل (WBS)، وقاموس WBS"
    },
    distractors: [
      {
        en: "Daily standup notes, individual developer salary bands, and production server error logs",
        ar: "ملاحظات الاجتماع اليومي، وسلم رواتب المطورين، وسجلات أخطاء خادم الإنتاج"
      },
      {
        en: "Only the initial Business Case spreadsheet and the unapproved marketing slide deck",
        ar: "جدول الحالة التجارية الأولي وعرض التسويق غير المعتمد فقط"
      },
      {
        en: "The Risk Register, RACI responsibility chart, and vendor procurement payment receipts",
        ar: "سجل المخاطر، ومصفوفة المسؤوليات RACI، وإيصالات دفع الموردين"
      }
    ],
    explanation: {
      en: "The Scope Baseline comprises the Scope Statement (detailed deliverables & boundaries), the WBS hierarchy, and the WBS Dictionary (defining acceptance criteria, owner, and effort for each work package).",
      ar: "يتألف خط أساس النطاق من بيان النطاق المعتمد وهيكل WBS وقاموس WBS الذي يشرح تفاصيل ومعايير قبول كل حزمة عمل."
    }
  },

  // =========================================================================
  // UNIT 7: PM Estimation & Scheduling (unit-pm-estimation-scheduling)
  // =========================================================================

  // Session A: sess-pm-estimation-techniques (V2-T5-061 .. V2-T5-065)
  {
    id: "V2-T5-061",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation Techniques",
    subtopic: "Analogous vs Bottom-Up",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "During early initiation when detailed requirements are sparse, you estimate a new mobile app at ~5 months because your team delivered a similar app in 4.5 months last year. Which estimation technique is this?",
      ar: "في مرحلة مبكرة قبل توفر التفاصيل الكاملة، قدّرت مدة تطبيق جديد بنحو 5 أشهر استنادا إلى أن فريقك أنجز تطبيقا مشابها العام الماضي في 4.5 أشهر. ما أسلوب التقدير المستخدم هنا؟"
    },
    correct: {
      en: "Analogous estimation",
      ar: "التقدير بالقياس / التناظري (Analogous Estimation)"
    },
    distractors: [
      {
        en: "Bottom-up estimation, which aggregates verified effort across every detailed WBS work package",
        ar: "التقدير من القاعدة إلى القمة، الذي يجمع الجهد المقدر لكل حزمة عمل تفصيلية في WBS"
      },
      {
        en: "Monte Carlo schedule simulation across ten thousand stochastic critical-path dependency trials",
        ar: "محاكاة مونت كارلو للجدول عبر عشرة آلاف تجربة عشوائية لتبعيات المسار الحرج"
      },
      {
        en: "Earned value forecasting using the current project's real Cost Performance Index (CPI)",
        ar: "التنبؤ بالقيمة المكتسبة باستخدام مؤشر أداء التكلفة الفعلي للمشروع الجاري"
      }
    ],
    explanation: {
      en: "Analogous (top-down) estimation uses historical data from a similar past project as the basis for quick, low-cost rough estimates when detailed project information is still limited.",
      ar: "يعتمد التقدير التناظري على مقارنة المشروع بمشاريع سابقة مماثلة لإنتاج تقدير سريع بتكلفة منخفضة عند غياب التفاصيل الدقيقة."
    }
  },
  {
    id: "V2-T5-062",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation Techniques",
    subtopic: "Parametric Estimation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A data-migration team knows from historical benchmarks that migrating each database table takes an average of 3.5 engineering hours, so for 40 tables they calculate `40 * 3.5 = 140` hours. Which technique is this?",
      ar: "يعلم فريق ترحيل البيانات من السجلات التاريخية أن ترحيل كل جدول يستغرق بالمتوسط 3.5 ساعات هندسية، فحسب لـ 40 جدولا `40 * 3.5 = 140` ساعة. ما هذا الأسلوب؟"
    },
    correct: {
      en: "Parametric estimation, scaling effort from historical metrics via math ratios",
      ar: "التقدير المعلمي (Parametric) بضرب معاملات إحصائية تاريخية لحساب الجهد والتكلفة المطلوبة"
    },
    distractors: [
      {
        en: "Wideband Delphi anonymous expert convergence over four estimation rounds lacking math formulas",
        ar: "توافق دلفي المجهول الذي يجري عبر أربع جولات تشاورية دون استخدام أي معاملات ضرب كمية"
      },
      {
        en: "Resource smoothing, which shifts slack activities without altering total project completion duration",
        ar: "تسوية الموارد التي تنقل الأنشطة ذات الفائض الزمني دون تغيير المدة الكلية للمشروع"
      },
      {
        en: "Rolling wave planning, which intentionally leaves near-term deliverables unestimated until sprint review",
        ar: "التخطيط بالموجة المتدحرجة الذي يترك المخرجات القريبة بلا تقدير حتى مراجعة السبرينت"
      }
    ],
    explanation: {
      en: "Parametric estimation multiplies measurable project parameters (tables, endpoints, square meters, lines/screens) by empirically derived unit rates; its accuracy scales with the quality of the underlying statistical model.",
      ar: "يربط التقدير المعلمي وحدات قياس قابلة للعد بمعدلات تاريخية مجربة، وتعتمد دقته على جودة البيانات الإحصائية وقابلية التوسع."
    }
  },
  {
    id: "V2-T5-063",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Three-Point Estimation",
    subtopic: "Beta (PERT) vs Triangular Distribution",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "For an API integration task, the estimates are Optimistic `O = 4` days, Most Likely `M = 7` days, and Pessimistic `P = 16` days. What is the PERT (Beta distribution) expected duration `E = (O + 4M + P) / 6`?",
      ar: "لمهمة ربط برمجي، كانت التقديرات: المتفائل `O = 4` أيام، والأرجح `M = 7` أيام، والمتشائم `P = 16` يوما. ما المدة المتوقعة وفق معادلة PERT: `E = (O + 4M + P) / 6`؟"
    },
    correct: {
      en: "8 days",
      ar: "8 أيام"
    },
    distractors: [
      {
        en: "9 days (computed from the unweighted simple arithmetic mean of the three values)",
        ar: "9 أيام (الناتجة عن المتوسط الحسابي البسيط غير الموزون للقيم الثلاث)"
      },
      {
        en: "7 days (because PERT always adopts the Most Likely estimate whenever `P` exceeds double `O`)",
        ar: "7 أيام (لأن PERT يعتمد القيمة الأرجح دائما عندما يتجاوز `P` ضعف `O`)"
      },
      {
        en: "10 days (rounded up from weighting Optimistic and Pessimistic estimates equally at three each)",
        ar: "10 أيام (مقربة من ترجيح القيمتين المتفائلة والمتشائمة بثلاثة أمثال لكل منهما)"
      }
    ],
    explanation: {
      en: "`E = (4 + 4*7 + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8` days. Note that the simple triangular mean `(4 + 7 + 16) / 3` would give `9` days, whereas PERT weights `M` by 4.",
      ar: "بتطبيق معادلة بيتا (PERT): `(4 + 28 + 16) / 6 = 48 / 6 = 8` أيام، بينما يعطي المتوسط المثلثي البسيط 9 أيام."
    }
  },
  {
    id: "V2-T5-064",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation Techniques",
    subtopic: "Bottom-Up Estimation Tradeoffs",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What is the primary tradeoff of Bottom-Up estimation compared with Analogous estimation?",
      ar: "ما المقايضة الرئيسية في التقدير من القاعدة إلى القمة (Bottom-Up) مقارنة بالتقدير التناظري؟"
    },
    correct: {
      en: "Delivers tighter accuracy rolling up granular WBS packages, at higher estimation time & WBS detail",
      ar: "يعطي دقة أعلى بتجميع تقديرات حزم العمل التفصيلية، لكنه أبطأ ويتطلب هيكلا تفصيليا مكتملا"
    },
    distractors: [
      {
        en: "It runs faster during early concept pitch meetings because zero technical breakdown is needed beforehand",
        ar: "يعمل بشكل أسرع في اجتماعات الفكرة الأولية لأنه لا يحتاج إلى أي تفكيك تقني مسبق"
      },
      {
        en: "It prevents developers from seeing individual task complexities so upper management sets fixed deadlines alone",
        ar: "يحجب تعقيد المهام الفردية عن المطورين كي تحدد الإدارة العليا المواعيد النهائية منفردة"
      },
      {
        en: "It guarantees zero schedule variance even if new requirements are added midway through testing",
        ar: "يضمن انعدام أي انحراف زمني حتى لو أُضيفت متطلبات جديدة في منتصف مرحلة الاختبار"
      }
    ],
    explanation: {
      en: "Bottom-up estimation estimates each low-level activity/work package and sums them upward. It is typically the most accurate technique once the WBS is stable, at the cost of substantial estimation effort.",
      ar: "يقدّر أسلوب Bottom-Up كل حزمة عمل صغيرة ثم يجمعها صعودا؛ وهو الأدق عند نضج النطاق لكنه الأعلى كلفة وزمن إعداد."
    }
  },
  {
    id: "V2-T5-065",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation Uncertainty",
    subtopic: "Cone of Uncertainty",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What does the 'Cone of Uncertainty' explain about software project estimates over time?",
      ar: "ماذا يفسر مفهوم 'مخروط عدم اليقين' (Cone of Uncertainty) حول تقديرات المشاريع البرمجية عبر الزمن؟"
    },
    correct: {
      en: "Initial estimates have wide error bounds that narrow steadily as scope, design, and technical risks are resolved",
      ar: "تكون التقديرات الأولى ذات هامش خطأ واسع يضيق تدريجيا كلما اتضح النطاق والتصميم والمخاطر التقنية"
    },
    distractors: [
      {
        en: "Estimates become progressively less accurate near project completion because codebases always grow exponentially",
        ar: "تصبح التقديرات أقل دقة كلما اقترب المشروع من نهايته لأن قواعد الكود تنمو أسيا دائما"
      },
      {
        en: "Multiplying every developer's initial guess by pi guarantees an exact delivery date on day one",
        ar: "ضرب التقدير الأولي لكل مطور في الثابت الرياضي باي يضمن موعد تسليم دقيقا من اليوم الأول"
      },
      {
        en: "Uncertainty disappears completely once a single-page Project Charter is drafted before discovery",
        ar: "يتلاشى عدم اليقين تماما بمجرد كتابة ميثاق مشروع من صفحة واحدة قبل مرحلة الاستكشاف"
      }
    ],
    explanation: {
      en: "Early in a project, rough-order-of-magnitude estimates can vary widely (e.g., 0.25x to 4x) until requirements and architecture stabilize, which is why single-point commitments too early are risky.",
      ar: "في بدايات المشروع يكون التباين كبيرا جدا بسبب غموض المتطلبات والتقنية، ثم يضيق نطاق الخطأ مع تقدم التوضيح والنمذجة."
    }
  },

  // Session B: sess-pm-scheduling-critical-path (V2-T5-066 .. V2-T5-070)
  {
    id: "V2-T5-066",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Critical Path Method (CPM)",
    subtopic: "Float / Slack & Project Duration",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a Critical Path Method (CPM) network diagram, what characterizes every activity lying on the Critical Path?",
      ar: "في مخطط شبكة المسار الحرج (CPM)، ما الذي يميز كل نشاط يقع على المسار الحرج؟"
    },
    correct: {
      en: "Zero total float: delaying it directly shifts the earliest project completion date",
      ar: "فائضه الزمني صفر، وأي تأخير فيه يؤخر مباشرة أقرب موعد لانتهاء المشروع بأكمله"
    },
    distractors: [
      {
        en: "It carries the highest monetary dollar budget alongside the largest team of junior engineers",
        ar: "يستحوذ على أعلى ميزانية مالية وأكبر عدد من المطورين المبتدئين المعينين للمشروع كله"
      },
      {
        en: "It can be postponed freely by up to two weeks without affecting any downstream milestone",
        ar: "يمكن تأجيله بحرية حتى أسبوعين دون التأثير على أي معلم لاحق في الجدول"
      },
      {
        en: "It represents the shortest possible path from project start to finish with maximum parallel slack",
        ar: "يمثل أقصر مسار ممكن من بداية المشروع إلى نهايته بأكبر قدر من الفائض الزمني"
      }
    ],
    explanation: {
      en: "The critical path is the longest-duration path through the dependency network; it determines minimum total project duration, and its activities have zero total float (`LF - EF = 0`).",
      ar: "المسار الحرج هو أطول مسار زمني في الشبكة يحدد أقل مدة لإنجاز المشروع، ولذلك فإن الفائض الزمني لأنشطته صفر."
    }
  },
  {
    id: "V2-T5-067",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "CPM Calculation",
    subtopic: "Network Duration & Parallel Paths",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A project starts at Task A (3 days). After A finishes, Task B (6 days) and Task C (4 days) run in parallel. Task D (5 days) starts only after BOTH B and C finish. What is the minimum project duration and critical path?",
      ar: "يبدأ مشروع بالمهمة A (3 أيام). بعد انتهائها تعمل المهمتان B (6 أيام) وC (4 أيام) بالتوازي، وتبدأ المهمة D (5 أيام) فقط بعد انتهاء B وC معا. ما أقل مدة للمشروع وما المسار الحرج؟"
    },
    correct: {
      en: "14 days along A -> B -> D (Task C has 2 days of float)",
      ar: "14 يوما عبر المسار A -> B -> D (والمهمة C تملك فائضا قدره يومان)"
    },
    distractors: [
      {
        en: "18 days, calculated by adding all four task durations sequentially regardless of parallelism",
        ar: "18 يوما، بحساب مجموع مدد المهام الأربع متتالية بغض النظر عن التنفيذ المتوازي"
      },
      {
        en: "12 days along A -> C -> D, because shorter paths complete earlier and dictate project finish",
        ar: "12 يوما عبر المسار A -> C -> D، لأن المسارات الأقصر تنتهي مبكرا وتحدد نهاية المشروع"
      },
      {
        en: "9 days, because B and D can automatically overlap before Task A finishes its third day",
        ar: "9 أيام، لأن المهمتين B وD تتداخلان تلقائيا قبل انتهاء اليوم الثالث من المهمة A"
      }
    ],
    explanation: {
      en: "Path A-B-D takes `3 + 6 + 5 = 14` days; path A-C-D takes `3 + 4 + 5 = 12` days. Since D must wait for both predecessors, the longest path (14 days, A-B-D) is critical and C has `14 - 12 = 2` days of float.",
      ar: "طول المسار A-B-D هو 14 يوما وA-C-D هو 12 يوما؛ وبما أن D تنتظر اكتمال كليهما، فالمسار الأطول (14 يوما) هو الحرج ولدى C يومان فائض."
    }
  },
  {
    id: "V2-T5-068",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Schedule Compression",
    subtopic: "Crashing vs Fast Tracking",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When compressing a delayed schedule without cutting scope, how does 'crashing' differ from 'fast tracking'?",
      ar: "عند ضغط جدول زمني متأخر دون تقليص النطاق، كيف يختلف 'التسريع بإضافة موارد' (Crashing) عن 'المسار السريع' (Fast Tracking)؟"
    },
    correct: {
      en: "Crashing adds people/overtime (raising cost); Fast Tracking overlaps sequential phases (raising risk)",
      ar: "Crashing يضيف موارد وساعات (يزيد التكلفة)؛ Fast Tracking يوازي مراحل متتابعة (يزيد خطر الإعادة)"
    },
    distractors: [
      {
        en: "Crashing silently removes low-priority features from the backlog, while fast tracking halts all QA testing",
        ar: "يحذف Crashing الميزات منخفضة الأولوية بصمت من القائمة، بينما يوقف Fast Tracking جميع اختبارات الجودة"
      },
      {
        en: "Fast tracking always lowers project risk by waiting longer between phases, whereas crashing doubles team headcount for free",
        ar: "يخفض Fast Tracking مخاطر المشروع دائما عبر إطالة الانتظار بين المراحل، بينما يضاعف Crashing الفريق مجانا"
      },
      {
        en: "Crashing only applies to non-critical tasks with positive slack, while fast tracking slows down the critical path",
        ar: "ينطبق Crashing على المهام غير الحرجة ذات الفائض فقط، بينما يبطئ Fast Tracking المسار الحرج"
      }
    ],
    explanation: {
      en: "Both target critical-path duration: crashing trades money for time (adding staff/overtime on critical tasks with lowest cost-per-day-saved), while fast tracking runs normally sequential phases in parallel (increasing rework/defect risk).",
      ar: "كلاهما يستهدف تقليص المسار الحرج: الأول يستبدل المال بالوقت عبر زيادة الموارد، والثاني يوازي مراحل متسلسلة مع تحمل مخاطرة إعادة العمل."
    }
  },
  {
    id: "V2-T5-069",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Resource Optimization",
    subtopic: "Resource Leveling vs Resource Smoothing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A single database specialist is double-booked across two concurrent tasks for 3 days, and delaying one non-critical task isn't enough without pushing past the original finish date. Which technique resolves the over-allocation?",
      ar: "مختص قواعد البيانات الوحيد مخصص لمهمتين متزامنتين لمدة 3 أيام، وتأخير المهمة غير الحرجة لا يكفي دون تجاوز تاريخ الانتهاء الأصلي. أي تقنية تحل هذا التخصيص الزائد؟"
    },
    correct: {
      en: "Resource leveling, which adjusts start/finish dates to respect resource limits even if it extends the critical path",
      ar: "موازنة الموارد (Resource Leveling) التي تعدل تواريخ البدء والانتهاء لمراعاة قيود الموارد حتى لو امتد المسار الحرج"
    },
    distractors: [
      {
        en: "Resource smoothing, which strictly forbids changing the project's critical path or end date under any circumstance",
        ar: "تنعيم الموارد (Resource Smoothing) الذي يمنع تماما تغيير المسار الحرج أو موعد انتهاء المشروع تحت أي ظرف"
      },
      {
        en: "PERT optimistic clamping, which cuts both task durations in half mathematically so no overlap remains",
        ar: "تقليص PERT المتفائل الذي يقسم مدة كلتا المهمتين إلى النصف رياضيا لإزالة التداخل"
      },
      {
        en: "Analogous splitting, which assigns the specialist's tasks directly to external stakeholders without training",
        ar: "التقسيم التناظري الذي يسند مهام المختص مباشرة إلى أصحاب المصلحة الخارجيين دون تدريب"
      }
    ],
    explanation: {
      en: "Resource leveling treats resource availability as a hard constraint and MAY extend the critical path/end date. Resource smoothing only shifts activities within their available float and never delays the project end date.",
      ar: "موازنة الموارد تلتزم بسقف الموارد المتاحة ولو أدى ذلك لإطالة المشروع، بخلاف تنعيم الموارد الذي يتحرك فقط ضمن حدود الفائض الزمني المتاح."
    }
  },
  {
    id: "V2-T5-070",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Gantt Charts",
    subtopic: "Strengths & Limitations",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What does a Gantt chart communicate clearly to stakeholders, and what important detail can a basic bar Gantt chart obscure compared with a precedence network diagram?",
      ar: "ما الذي يوضحه مخطط جانت (Gantt Chart) بوضوح لأصحاب المصلحة، وما التفصيل المهم الذي قد يغفله المخطط الشريطي البسيط مقارنة بمخطط شبكة التبعيات؟"
    },
    correct: {
      en: "Shows calendar dates, durations, and milestones cleanly, while basic bars hide complex float/chains",
      ar: "يوضح التواريخ والمدد والمعالم بوضوح، لكن الأشرطة البسيطة تخفي سلاسل التبعيات والفائض"
    },
    distractors: [
      {
        en: "It tracks per-ticket cumulative flow efficiency automatically, but cannot display task start or end dates",
        ar: "يتتبع كفاءة التدفق التراكمي لكل تذكرة تلقائيا، لكنه لا يستطيع عرض تواريخ بدء المهام أو انتهائها"
      },
      {
        en: "It proves individual code quality metrics, while hiding all calendar dates and resource assignments",
        ar: "يثبت مقاييس جودة الكود الفردية، بينما يخفي جميع التواريخ الزمنية وتوزيعات الموارد"
      },
      {
        en: "It enforces WIP limits strictly on Kanban columns, making milestone reporting impossible",
        ar: "يفرض حدود العمل قيد التنفيذ بصرامة على أعمدة كانبان مما يجعل متابعة المعالم مستحيلة"
      }
    ],
    explanation: {
      en: "Gantt charts excel at visualizing when tasks start/end, progress bars, and milestones over calendar time, while network diagrams (CPM/PDM) highlight logical precedence, float, and critical paths more explicitly.",
      ar: "يتفوق مخطط جانت في عرض التوقيتات الزمنية والمعالم على التقويم، بينما تبرز مخططات الشبكة العلاقات المنطقية والفائض والمسار الحرج بوضوح أكبر."
    }
  },

  // =========================================================================
  // UNIT 8: PM Kanban & Metrics (unit-pm-kanban-metrics)
  // =========================================================================

  // Session A: sess-pm-kanban-flow (V2-T5-071 .. V2-T5-075)
  {
    id: "V2-T5-071",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Principles",
    subtopic: "WIP Limits & Little's Law",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does a Kanban board enforce explicit Work-In-Progress (WIP) limits on columns such as 'In Review' or 'In Progress'?",
      ar: "لماذا تفرض لوحة كانبان (Kanban) حدودا صريحة للعمل قيد التنفيذ (WIP Limits) على أعمدة مثل 'قيد المراجعة' أو 'قيد التنفيذ'؟"
    },
    correct: {
      en: "To expose bottlenecks, reduce context switching, and shorten average cycle time",
      ar: "لكشف الاختناقات وتقليل تبديل السياق وتقصير متوسط زمن الدورة"
    },
    distractors: [
      {
        en: "To guarantee that every team member works simultaneously on at least five separate tickets",
        ar: "لضمان عمل كل عضو في الفريق على خمس تذاكر منفصلة في الوقت نفسه على الأقل"
      },
      {
        en: "To prevent finished tasks from ever entering the 'Done' column before a quarterly executive sign-off",
        ar: "لمنع دخول المهام المكتملة إلى عمود 'منجز' قبل توقيع تنفيذي ربع سنوي"
      },
      {
        en: "To lock sprint scope permanently for two weeks so urgent production defects cannot be prioritized",
        ar: "لقفل نطاق السبرينت لمدة أسبوعين بشكل دائم بحيث لا يمكن رفع أولوية الأعطال الطارئة"
      }
    ],
    explanation: {
      en: "By Little's Law (`Cycle Time = WIP / Throughput`), capping WIP prevents half-finished work from piling up, surfaces blocked columns immediately, and encourages swarming to finish items instead of starting new ones.",
      ar: "وفقا لقانون ليتل (`زمن الدورة = العمل قيد التنفيذ / معدل الإنجاز`)، يؤدي تحديد WIP إلى تسريع إنهاء المهام ومنع التراكم وكشف عنق الزجاجة فورا."
    }
  },
  {
    id: "V2-T5-072",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Pull vs Push Systems",
    subtopic: "Kanban Pull Mechanics",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Suppose the 'QA Testing' column has a WIP limit of 3 and currently holds 3 items. A developer finishes coding a 4th item. In a true Kanban pull system, what should happen next?",
      ar: "افترض أن عمود 'اختبار الجودة' يملك حد WIP يساوي 3 ويحتوي حاليا على 3 مهام، وأنهى مطور برمجة مهمة رابعة. في نظام سحب (Pull System) حقيقي، ما التصرف الصحيح؟"
    },
    correct: {
      en: "Wait in 'Ready for QA'; help unblock QA work instead of exceeding WIP limit",
      ar: "ينتظر بخانة جاهز للاختبار؛ ويتعاون المطور لحل اختناق QA دون تجاوز الحد"
    },
    distractors: [
      {
        en: "Push the fourth item directly into In-QA anyway and raise the board's WIP limit dynamically to compensate",
        ar: "دفع المهمة الرابعة فورا إلى عمود QA رغم القيد ثم رفع حد WIP تلقائيا ليتماشى مع التدفق"
      },
      {
        en: "The oldest untested item in QA is moved directly to 'Done' without testing so space opens up",
        ar: "تُنقل أقدم مهمة غير مختبرة من QA إلى عمود 'منجز' مباشرة لتفريغ مكان جديد"
      },
      {
        en: "The team pauses all code reviews and restarts the Kanban board from an empty backlog state",
        ar: "يوقف الفريق جميع مراجعات الكود ويعيد تصفير لوحة كانبان من جديد"
      }
    ],
    explanation: {
      en: "In a pull system, downstream capacity pulls work only when a slot opens below the WIP limit. Pushing past limits hides bottlenecks and balloons queues.",
      ar: "في نظام السحب لا تنتقل المهمة إلا عندما يتوفر شاغر دون حد WIP؛ وإجبار المرحلة التالية على الاستيعاب يراكم الطوابير ويخفي الخلل."
    }
  },
  {
    id: "V2-T5-073",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Flow Efficiency",
    subtopic: "Active Time vs Wait Time",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A feature spends 2 days in active development/testing and 8 days waiting in handoff queues ('Waiting for Review', 'Waiting for QA'). What is its Flow Efficiency?",
      ar: "استغرقت ميزة يومين في العمل الفعلي (تطوير واختبار) و8 أيام في طوابير الانتظار ('بانتظار المراجعة' و'بانتظار الاختبار'). ما كفاءة التدفق (Flow Efficiency)؟"
    },
    correct: {
      en: "20% (`2 / (2 + 8)`)",
      ar: "20% (`2 / (2 + 8)`)"
    },
    distractors: [
      {
        en: "25% (`2 / 8`), dividing active work days solely by total idle queue wait days",
        ar: "25% (`2 / 8`)، بقسمة أيام العمل الفعلي على أيام الانتظار وحدها"
      },
      {
        en: "80% (`8 / 10`), measuring the share of elapsed calendar time spent buffered safely in queues",
        ar: "80% (`8 / 10`)، بقياس نسبة الزمن المنقضي في الطوابير دون استهلاك جهد هندسي"
      },
      {
        en: "50%, because Kanban assigns equal fixed weights to active work columns and waiting columns",
        ar: "50%، لأن كانبان يمنح أوزانا ثابتة متساوية لأعمدة العمل وأعمدة الانتظار"
      }
    ],
    explanation: {
      en: "Flow Efficiency = `Active Touch Time / Total Lead (or Cycle) Time = 2 / 10 = 20%`. Improving flow usually comes faster from shrinking wait queues than making developers type faster.",
      ar: "كفاءة التدفق = `زمن العمل الفعلي / الزمن الكلي = 2 / 10 = 20%`، وتُظهر لماذا يؤدي تقليل طوابير الانتظار إلى تسريع التسليم أكثر من تسريع البرمجة نفسها."
    }
  },
  {
    id: "V2-T5-074",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Diagnostics",
    subtopic: "Cumulative Flow Diagram (CFD)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "On a Cumulative Flow Diagram (CFD), the vertical band for 'In Review' grows wider every week while the 'Done' band flattens. What does this visual pattern indicate?",
      ar: "في مخطط التدفق التراكمي (CFD)، يتسع الشريط العمودي لمرحلة 'قيد المراجعة' أسبوعا بعد أسبوع بينما يتسطح شريط 'منجز'. علام يدل هذا النمط البصري؟"
    },
    correct: {
      en: "Code-review bottleneck: work enters faster than exits, inflating WIP & cycle time",
      ar: "اختناق في مراجعة الكود: يدخل العمل أسرع من إنجازه مما يرفع WIP وزمن الدورة بوضوح"
    },
    distractors: [
      {
        en: "Healthy ideal throughput balance proving sprint coding velocity accelerates steadily across stages",
        ar: "توازن تدفق مثالي يثبت أن سرعة البرمجة لدى الفريق تتصاعد بسلاسة عبر مراحل اللوحة"
      },
      {
        en: "An empty product backlog, because fewer new tasks are arriving into the 'To Do' column",
        ar: "فراغ قائمة المهام، بسبب تراجع وصول مهام جديدة إلى عمود 'المطلوب تنفيذه'"
      },
      {
        en: "Zero defects in production, because items remain in review purely for optional refactoring polish",
        ar: "انعدام العيوب في الإنتاج، لأن المهام تبقى في المراجعة فقط للتحسين الاختياري"
      }
    ],
    explanation: {
      en: "On a CFD, vertical distance between two lines shows WIP in that stage, and horizontal distance shows approximate cycle time. A widening band signals arrival rate exceeds departure rate (bottleneck).",
      ar: "المسافة العمودية في مخطط CFD تمثل حجم WIP والأفقية تمثل زمن الدورة؛ واتساع أي شريط يكشف تكدسا واختناقا في تلك المرحلة."
    }
  },
  {
    id: "V2-T5-075",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Policies",
    subtopic: "Classes of Service & Explicit Policies",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why should a Kanban team publish explicit 'Definition of Ready / Exit Criteria' policies directly on each column?",
      ar: "لماذا ينبغي لفريق كانبان نشر سياسات صريحة ('معايير الانتقال/الاكتمال') على كل عمود في اللوحة؟"
    },
    correct: {
      en: "Shared exit rules prevent premature ticket handoffs, hidden rework, and broken QA stages",
      ar: "القواعد المشتركة تمنع تمرير التذاكر مبكرا وإعادة العمل الخفية وتعثر مراحل الاختبار"
    },
    distractors: [
      {
        en: "Allows project sponsors to penalize developers financially whenever tickets linger past 60 minutes",
        ar: "يمكّن رعاة المشروع من معاقبة المطورين ماليا وتلقائيا كلما بقيت أي تذكرة أكثر من ساعة واحدة"
      },
      {
        en: "Because Kanban forbids holding retrospectives unless column policies exceed twenty checklist items",
        ar: "لأن كانبان يمنع عقد جلسات الاسترجاع ما لم تتجاوز سياسات الأعمدة عشرين بندا"
      },
      {
        en: "To convert continuous Kanban flow into rigid six-month Waterfall phase gates with fixed sign-offs",
        ar: "لتحويل التدفق المستمر في كانبان إلى بوابات شلال جامدة تمتد لستة أشهر"
      }
    ],
    explanation: {
      en: "Making policies explicit aligns the whole team on what 'done' means at each stage (e.g., unit tests passing and preview link attached before pulling into Review), reducing back-and-forth churn.",
      ar: "توضيح قواعد الانتقال بين الأعمدة يوحّد معيار الجاهزية لدى الجميع ويقلل ارتداد المهام للخلف بسبب نقص الاختبارات أو التوثيق."
    }
  },

  // Session B: sess-pm-metrics-reporting (V2-T5-076 .. V2-T5-080)
  {
    id: "V2-T5-076",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Flow Metrics",
    subtopic: "Lead Time vs Cycle Time",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How do Lead Time and Cycle Time differ for a customer feature request?",
      ar: "كيف يختلف زمن التسليم الكلي (Lead Time) عن زمن الدورة (Cycle Time) لطلب ميزة من العميل؟"
    },
    correct: {
      en: "Lead Time runs from backlog creation to delivery; Cycle Time starts once active work begins to done",
      ar: "Lead Time من دخول القائمة للتسليم، و Cycle Time من بدء التنفيذ الفعلي حتى الإنهاء"
    },
    distractors: [
      {
        en: "Lead Time measures only coding hours in an IDE, whereas Cycle Time includes total backlog waiting months",
        ar: "يقيس Lead Time ساعات البرمجة داخل المحرر فقط، بينما يشمل Cycle Time أشهر الانتظار في القائمة"
      },
      {
        en: "Cycle Time is always longer than Lead Time because it adds post-release customer support duration",
        ar: "يكون Cycle Time دائما أطول من Lead Time لأنه يضيف مدة الدعم الفني بعد الإطلاق"
      },
      {
        en: "Lead Time applies strictly to Waterfall milestones, while Cycle Time is another name for Scrum velocity",
        ar: "ينطبق Lead Time على معالم الشلال فقط، بينما Cycle Time هو مجرد اسم آخر لسرعة سكرام"
      }
    ],
    explanation: {
      en: "Customers experience Lead Time (request logged -> live in production), which equals Backlog Wait Time + Cycle Time. Teams track Cycle Time (work started -> done) to tune engineering delivery speed.",
      ar: "يعيش العميل زمن Lead Time من لحظة الطلب حتى الوصول للإنتاج، أما الفريق فيراقب Cycle Time لقياس سرعة التنفيذ الفعلي بعد سحب المهمة."
    }
  },
  {
    id: "V2-T5-077",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Agile Velocity",
    subtopic: "Proper Use & Anti-Patterns",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why is using story-point Velocity to compare two different teams or evaluate individual developer performance an anti-pattern?",
      ar: "لماذا يُعد استخدام السرعة (Velocity بنقاط القصة) للمقارنة بين فريقين مختلفين أو لتقييم أداء المطورين فرديا ممارسة خاطئة؟"
    },
    correct: {
      en: "Story points are team-specific relative units, so cross-team comparisons trigger fake inflation",
      ar: "نقاط القصة وحدات نسبية خاصة بكل فريق؛ المقارنة بين الفرق تدفع لتضخيم الأرقام لا رفع الإنتاج"
    },
    distractors: [
      {
        en: "Because Scrum teams must reset all story points to zero every quarter so historical velocity trends disappear",
        ar: "لأن فرق سكرام ملزمة بتصفير جميع نقاط القصة كل ربع سنة فتختفي بيانات السرعة التاريخية"
      },
      {
        en: "Because velocity only counts completed bugs and deliberately excludes all new user-facing product features",
        ar: "لأن السرعة تحسب الأخطاء المصلحة فقط وتستبعد عمدا جميع الميزات الجديدة للمستخدم"
      },
      {
        en: "Because velocity measures exact wall-clock CPU execution seconds rather than team delivery capacity",
        ar: "لأن السرعة تقيس ثواني تنفيذ المعالج الدقيقة بدلا من قدرة الفريق على التسليم"
      }
    ],
    explanation: {
      en: "Velocity is a planning/forecasting tool for ONE team's own backlog capacity (e.g., averaging ~30 pts/sprint). Turning it into a management KPI invites gaming (calling 3-point tasks 8-pointers).",
      ar: "السرعة أداة تخطيط داخلية لتقدير طاقة الفريق الواحد على التنبؤ، وتحويلها إلى مقياس مقارنة أو مكافآت يفسد التقدير بتضخيم النقاط."
    }
  },
  {
    id: "V2-T5-078",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Burndown vs Burnup Charts",
    subtopic: "Tracking Scope Changes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do release managers often prefer a Release Burnup chart over a simple Release Burndown chart when backlog scope changes mid-project?",
      ar: "لماذا يفضل مديرو الإصدارات غالبا مخطط الاحتراق الصاعد (Burnup Chart) على المخطط الهابط (Burndown Chart) عندما يتغير نطاق العمل أثناء المشروع؟"
    },
    correct: {
      en: "Burnup plots completed work vs total scope lines, making scope creep unmistakable",
      ar: "يعرض Burnup خطين للإنجاز وإجمالي النطاق معا، فيكشف أي زيادة أو زحف في النطاق فورا للعيان"
    },
    distractors: [
      {
        en: "Burnup charts hide added backlog items cleanly so teams present steady smooth upward optimism",
        ar: "يخفي مخطط Burnup أي زيادات مضافة في النطاق تلقائيا ليظهر للفريق خط تقدم صاعد دائما للمديرين"
      },
      {
        en: "A Burndown chart cannot display remaining effort in story points, hours, or task counts simultaneously across days",
        ar: "لا يستطيع Burndown عرض الجهد المتبقي بنقاط القصة أو الساعات أو عدد المهام عبر الأيام"
      },
      {
        en: "A Burnup chart calculates Cost Performance Index (CPI) directly without requiring any budget baseline data",
        ar: "يحسب Burnup مؤشر أداء التكلفة (CPI) مباشرة دون الحاجة إلى أي بيانات لخط أساس الميزانية"
      }
    ],
    explanation: {
      en: "In a burndown chart, adding 20 points while completing 20 points yields a flat line that looks like zero progress. A burnup chart separates 'completed' (rising) from 'total scope' (stepping up), clarifying both progress and scope growth.",
      ar: "في مخطط Burndown قد يبدو إنجاز 20 نقطة مع إضافة 20 نقطة جديدة وكأن الفريق لم يتحرك، بينما يفصل Burnup خط الإنجاز عن خط إجمالي النطاق."
    }
  },
  {
    id: "V2-T5-079",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Earned Value Management (EVM)",
    subtopic: "CPI & SPI Calculation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "At month 3, a project has Planned Value `PV = $100,000`, Earned Value `EV = $80,000`, and Actual Cost `AC = $100,000`. What are `CPI` and `SPI`, and what do they tell you?",
      ar: "في الشهر الثالث لمشروع، كانت القيمة المخططة `PV = 100,000$` والقيمة المكتسبة `EV = 80,000$` والتكلفة الفعلية `AC = 100,000$`. ما قيمتا `CPI` و`SPI` وما دلالتهما؟"
    },
    correct: {
      en: "`CPI = 0.8` and `SPI = 0.8`: the project is both over budget and behind schedule",
      ar: "`CPI = 0.8` و`SPI = 0.8`: المشروع متجاوز للميزانية ومتأخر عن الجدول الزمني معا"
    },
    distractors: [
      {
        en: "`CPI = 1.25` and `SPI = 1.25`: the project is under budget and ahead of schedule because AC equals PV",
        ar: "`CPI = 1.25` و`SPI = 1.25`: المشروع دون الميزانية ومتقدم على الجدول لأن AC تساوي PV"
      },
      {
        en: "`CPI = 1.0` and `SPI = 0.8`: spending is exactly on budget while only schedule progress is lagging",
        ar: "`CPI = 1.0` و`SPI = 0.8`: الإنفاق مطابق تماما للميزانية والتأخر في الجدول الزمني فقط"
      },
      {
        en: "`CPI = 0.8` and `SPI = 1.0`: the project is over budget on vendor hardware, yet schedule delivery is on time",
        ar: "`CPI = 0.8` و`SPI = 1.0`: المشروع متجاوز للميزانية لكنه منضبط زمنيا في التسليم"
      }
    ],
    explanation: {
      en: "`CPI = EV / AC = 80k / 100k = 0.80` (< 1 means over budget: only $0.80 of work per $1 spent). `SPI = EV / PV = 80k / 100k = 0.80` (< 1 means behind schedule). Comparing AC vs PV alone misses that less work was delivered!",
      ar: "`CPI = EV / AC = 0.8` (أقل من 1 يعني تجاوز الميزانية) و`SPI = EV / PV = 0.8` (أقل من 1 يعني تأخرا زمنيا). تساوي AC مع PV يخدع من ينظر للإنفاق دون قياس الإنجاز الفعلي EV."
    }
  },
  {
    id: "V2-T5-080",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Earned Value Management (EVM)",
    subtopic: "Estimate at Completion (EAC)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A project has Budget at Completion `BAC = $200,000` and a persistent Cost Performance Index `CPI = 0.8`. Assuming future spending continues at the same CPI efficiency, what is the forecasted Estimate at Completion (`EAC = BAC / CPI`)?",
      ar: "تبلغ الميزانية الكلية المعتمدة لمشروع `BAC = 200,000$` ومؤشر أداء التكلفة المستمر `CPI = 0.8`. بافتراض استمرار الكفاءة الحالية نفسها، ما التقدير المتوقع عند الإتمام (`EAC = BAC / CPI`)؟"
    },
    correct: {
      en: "$250,000",
      ar: "250,000 دولار"
    },
    distractors: [
      {
        en: "$160,000 (computed by multiplying BAC by 0.8 assuming remaining tasks become cheaper)",
        ar: "160,000 دولار (بضرب BAC في 0.8 بافتراض انخفاض تكلفة المهام المتبقية)"
      },
      {
        en: "$220,000 (adding a flat 10% contingency reserve regardless of the measured CPI)",
        ar: "220,000 دولار (بإضافة احتياطي ثابت 10% بغض النظر عن قيمة CPI المقاسة)"
      },
      {
        en: "$240,000 (adding 20% directly to BAC instead of dividing by the 0.8 efficiency ratio)",
        ar: "240,000 دولار (بإضافة 20% مباشرة إلى BAC بدلا من القسمة على معامل الكفاءة 0.8)"
      }
    ],
    explanation: {
      en: "Dividing `BAC / CPI = 200,000 / 0.8 = $250,000`. Note the common trap: a CPI of `0.8` means each dollar produces only `0.80` of planned work, so total cost rises by `1 / 0.8 = 1.25x` (+25%), not +20%.",
      ar: "بحساب `EAC = 200,000 / 0.8 = 250,000` دولار؛ فالكفاءة `0.8` تعني زيادة التكلفة بنسبة `25%` (`1 / 0.8`) وليس `20%`."
    }
  },

  // =========================================================================
  // UNIT 9: PM Risk & Stakeholders (unit-pm-risk-stakeholders)
  // =========================================================================

  // Session A: sess-pm-risk-management (V2-T5-081 .. V2-T5-085)
  {
    id: "V2-T5-081",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Identification",
    subtopic: "Risk vs Issue",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In project risk management, what is the key difference between a 'risk' and an 'issue'?",
      ar: "في إدارة مخاطر المشاريع، ما الفرق الجوهري بين 'الخطر' (Risk) و'المشكلة القائمة' (Issue)؟"
    },
    correct: {
      en: "A risk is an uncertain future event that may happen; an issue is an already-realized problem occurring right now",
      ar: "الخطر حدث مستقبلي غير مؤكد قد يقع، أما المشكلة القائمة فهي عقبة تحققت بالفعل وتحدث الآن"
    },
    distractors: [
      {
        en: "Risks affect only financial budgets while issues affect only software engineering architecture",
        ar: "تؤثر المخاطر على الميزانية المالية فقط بينما تؤثر المشكلات على البنية البرمجية فقط"
      },
      {
        en: "Issues are handled prophylactically during Initiation, whereas risks are logged only after launch",
        ar: "تُعالج المشكلات وقائيا أثناء التأسيس، بينما تُسجل المخاطر فقط بعد الإطلاق"
      },
      {
        en: "A risk always carries negative impact by definition, whereas an issue is always a positive opportunity",
        ar: "يحمل الخطر أثرا سلبيا دائما بالتعريف، بينما تمثل المشكلة فرصة إيجابية دائما"
      }
    ],
    explanation: {
      en: "Risks have probability < 100% and lie in the future (and can be threats or positive opportunities). Once a threat materializes, it transitions from the Risk Register to the Issue Log for immediate resolution.",
      ar: "الخطر احتمال مستقبلي (تهديد أو فرصة) قد يقع وقد لا يقع؛ وعندما يتحقق فعليا يصبح مشكلة قائمة تُعالج فورا وتُنقل إلى سجل المشكلات."
    }
  },
  {
    id: "V2-T5-082",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Analysis",
    subtopic: "Qualitative vs Quantitative Analysis",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does Quantitative Risk Analysis differ from Qualitative Risk Analysis?",
      ar: "كيف يختلف التحليل الكمي للمخاطر عن التحليل النوعي للمخاطر؟"
    },
    correct: {
      en: "Qualitative ranks relative risk scores; quantitative models numeric cost/delay exposure (EMV, Monte Carlo)",
      ar: "التحليل النوعي يرتب الأولوية نسبيا؛ والكمي يقيس الأثر المالي أو الزمني رقميا (EMV ومونت كارلو)"
    },
    distractors: [
      {
        en: "Qualitative analysis requires running 10,000 statistical simulations, whereas quantitative uses quick High/Medium/Low tags",
        ar: "يتطلب التحليل النوعي تشغيل 10,000 محاكاة إحصائية، بينما يكتفي الكمي بتصنيفات عالٍ/متوسط/منخفض السريعة"
      },
      {
        en: "Qualitative analysis is performed exclusively by legal counsel, while quantitative analysis replaces the Risk Register",
        ar: "ينفذ المستشار القانوني التحليل النوعي حصرا، بينما يلغي التحليل الكمي الحاجة إلى سجل المخاطر"
      },
      {
        en: "Quantitative analysis evaluates only positive market opportunities and ignores negative security or outage threats",
        ar: "يقيم التحليل الكمي الفرص التسويقية الإيجابية فقط ويتجاهل تهديدات الأمن أو الأعطال"
      }
    ],
    explanation: {
      en: "Qualitative analysis quickly ranks all identified risks via a Probability-Impact matrix so you know which top threats deserve deeper Quantitative analysis (EMV, decision trees, Monte Carlo) for contingency reserves.",
      ar: "يرتب التحليل النوعي المخاطر بسرعة بمصفوفة الاحتمال والأثر، ثم يُطبّق التحليل الكمي على أهم المخاطر لحساب القيمة المالية المتوقعة واحتياطيات الطوارئ."
    }
  },
  {
    id: "V2-T5-083",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Quantitative Risk Analysis",
    subtopic: "Expected Monetary Value (EMV)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A team identifies two independent risks: Risk A has a 30% chance of a $50,000 penalty, and Risk B has a 10% chance of saving $20,000 via early cloud discounting. What is the combined Expected Monetary Value (EMV)?",
      ar: "حدد فريق خطرين مستقلين: الخطر A باحتمال 30% لغرامة قدرها 50,000 دولار، والفرصة B باحتمال 10% لتوفير 20,000 دولار عبر خصم سحابي مبكر. ما صافي القيمة النقدية المتوقعة (EMV) لهما؟"
    },
    correct: {
      en: "-$13,000 (net expected loss of $13,000)",
      ar: "-13,000 دولار (صافي خسارة متوقعة قدرها 13,000 دولار)"
    },
    distractors: [
      {
        en: "-$30,000, subtracting the unadjusted full opportunity amount directly from the full penalty amount",
        ar: "-30,000 دولار، بطرح كامل مبلغ الفرصة مباشرة من كامل مبلغ الغرامة دون ترجيح الاحتمالات"
      },
      {
        en: "-$17,000, adding the weighted values of both Risk A and Risk B together as absolute losses",
        ar: "-17,000 دولار، بجمع القيمتين المرجحتين للخطر A والفرصة B معا كخسائر مطلقة"
      },
      {
        en: "$0, because independent risks with probabilities below 50% cancel out in contingency budgeting",
        ar: "0 دولار، لأن المخاطر المستقلة ذات الاحتمالات الأقل من 50% يلغي بعضها بعضا في الميزانية"
      }
    ],
    explanation: {
      en: "EMV = `Probability * Impact`. Risk A is `0.30 * (-50,000) = -$15,000`. Opportunity B is `0.10 * (+20,000) = +$2,000`. Combined EMV = `-15,000 + 2,000 = -$13,000`.",
      ar: "القيمة المتوقعة = `الاحتمال × الأثر`: التهديد A يعطي `-15,000` دولار والفرصة B تعطي `+2,000` دولار، فيكون الصافي `-13,000` دولار."
    }
  },
  {
    id: "V2-T5-084",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Response Strategies",
    subtopic: "Avoid, Mitigate, Transfer, Accept",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "To handle the risk of credit-card data breach liability, an e-commerce company stops storing raw card numbers locally and delegates checkout entirely to a PCI-certified payment processor. Which response strategy is this primarily?",
      ar: "للتعامل مع خطر المسؤولية عن تسرب بيانات البطاقات الائتمانية، توقف متجر إلكتروني عن تخزين أرقام البطاقات محليا وأوكل عملية الدفع كاملة إلى مزود دفع معتمد وفق PCI. ما استراتيجية الاستجابة الأساسية هنا؟"
    },
    correct: {
      en: "Risk Avoidance / Transfer: avoid storing PANs locally while shifting processing liability to Stripe",
      ar: "التجنب والنقل: إزالة حفظ الأرقام محليا يتجنب خطر تسربها وينقل معالجتها لطرف ثالث مختص"
    },
    distractors: [
      {
        en: "Passive Risk Acceptance, because the team keeps storing raw card numbers while hoping no breach occurs",
        ar: "القبول السلبي للخطر، لأن الفريق يستمر في حفظ أرقام البطاقات متمنيا ألا يحدث اختراق"
      },
      {
        en: "Risk Enhancement, which intentionally increases the likelihood and impact of a negative security event",
        ar: "تعزيز الخطر، الذي يزيد عمدا من احتمالية وقوع الحدث الأمني السلبي وحجم أثره"
      },
      {
        en: "Fallback Workaround, which writes ad-hoc patches only after customer card numbers are stolen",
        ar: "الحل الالتفافي اللاحق، الذي يكتب ترقيعات سريعة فقط بعد سرقة بيانات بطاقات العملاء"
      }
    ],
    explanation: {
      en: "Negative risk (threat) strategies are Avoid (remove the cause/scope), Transfer (shift financial/operational risk to an insurer or specialized vendor), Mitigate (reduce probability or impact), and Accept (active contingency reserve or passive watch).",
      ar: "استراتيجيات التهديدات السلبية أربع: التجنب (إزالة السبب)، النقل (تحويل المسؤولية لطرف ثالث أو تأمين)، التخفيف (تقليل الاحتمال أو الأثر)، والقبول."
    }
  },
  {
    id: "V2-T5-085",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Reserves & Risk Monitoring",
    subtopic: "Contingency vs Management Reserve",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a 'Contingency Reserve' differ from a 'Management Reserve' in project budgeting?",
      ar: "كيف يختلف 'احتياطي الطوارئ' (Contingency Reserve) عن 'احتياطي الإدارة' (Management Reserve) في ميزانية المشروع؟"
    },
    correct: {
      en: "Contingency covers identified baseline risks (PM-controlled); management covers unknown risks outside baseline",
      ar: "الطوارئ للمخاطر المحددة بخط الأساس (تحت PM)، والإدارة للمجهول غير المتوقع خارجه"
    },
    distractors: [
      {
        en: "Contingency reserve funds executive bonuses, whereas management reserve pays day-to-day developer sprint salaries",
        ar: "يمول احتياطي الطوارئ مكافآت التنفيذيين، بينما يدفع احتياطي الإدارة رواتب المطورين اليومية"
      },
      {
        en: "Management reserve is spent freely by any engineer without approval, while contingency reserve requires board voting",
        ar: "يُنفق احتياطي الإدارة بحرية من أي مهندس دون موافقة، بينما يتطلب احتياطي الطوارئ تصويت مجلس الإدارة"
      },
      {
        en: "Both reserves are excluded entirely from the total project budget and tracked only after project closure",
        ar: "يُستبعد كلا الاحتياطيين تماما من إجمالي ميزانية المشروع ويُحسبان فقط بعد إغلاق المشروع"
      }
    ],
    explanation: {
      en: "Cost Baseline = Estimated Cost + Contingency Reserve (for identified risks in the Risk Register). Total Project Budget = Cost Baseline + Management Reserve (for unforeseen events, requiring sponsor/change approval to draw).",
      ar: "احتياطي الطوارئ جزء من خط أساس التكلفة للمخاطر المرصودة، أما احتياطي الإدارة فيُضاف فوق خط الأساس للأحداث المفاجئة غير المتوقعة ويتطلب اعتمادا إداريا لصرفه."
    }
  },

  // Session B: sess-pm-stakeholder-communication (V2-T5-086 .. V2-T5-090)
  {
    id: "V2-T5-086",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Stakeholder Analysis",
    subtopic: "Power / Interest Grid",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "On a Stakeholder Power/Interest Grid, how should you engage a stakeholder group with HIGH Power and HIGH Interest (e.g., the VP sponsoring your core platform)?",
      ar: "في مصفوفة القوة والاهتمام لأصحاب المصلحة (Power/Interest Grid)، كيف ينبغي التعامل مع فئة ذات قوة عالية واهتمام عالٍ (مثل نائب الرئيس الراعي للمنصة)؟"
    },
    correct: {
      en: "Manage Closely: involve actively in key decisions, alignment reviews & risks",
      ar: "إدارتهم عن كثب: إشراكهم بفاعلية في القرارات الرئيسية ومراجعات المواءمة وتصعيد المخاطر"
    },
    distractors: [
      {
        en: "Monitor Only cleanly: send zero proactive status updates unless they submit an emergency outage ticket",
        ar: "المراقبة فقط عن بعد: عدم إرسال أي تحديثات استباقية ما لم يفتحوا تذكرة طوارئ رسمية صراحة"
      },
      {
        en: "Keep Satisfied with brief annual summaries while excluding them from milestone steering meetings",
        ar: "إرضاؤهم بملخصات سنوية مقتضبة مع استبعادهم من اجتماعات التوجيه الخاصة بالمعالم"
      },
      {
        en: "Keep Informed through automated release-note newsletters without seeking their feedback or sign-off",
        ar: "إبقاؤهم على اطلاع عبر نشرات بريدية آلية دون طلب رأيهم أو اعتمادهم"
      }
    ],
    explanation: {
      en: "The four quadrants map engagement intensity: High Power / High Interest -> Manage Closely; High Power / Low Interest -> Keep Satisfied; Low Power / High Interest -> Keep Informed; Low Power / Low Interest -> Monitor.",
      ar: "توزع المصفوفة الجهد التواصلي: قوة عالية واهتمام عالٍ = إدارة عن كثب؛ قوة عالية واهتمام منخفض = إرضاء؛ قوة منخفضة واهتمام عالٍ = إبقاء على اطلاع؛ وكلاهما منخفض = مراقبة."
    }
  },
  {
    id: "V2-T5-087",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Stakeholder Analysis",
    subtopic: "High Power / Low Interest Strategy",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Your Legal Compliance Director has HIGH authority to block product launch, yet LOW day-to-day interest in sprint UI details. What is the best engagement strategy on the Power/Interest grid?",
      ar: "يملك مدير الامتثال القانوني سلطة عالية لإيقاف إطلاق المنتج، لكن اهتمامه اليومي بتفاصيل واجهة السبرينت منخفض. ما أفضل استراتيجية للتعامل معه في المصفوفة؟"
    },
    correct: {
      en: "Keep Satisfied: send concise compliance summaries without overwhelming daily tech noise",
      ar: "إبقاؤه راضيا: تزويده بتقارير التزام موجزة دون إغراقه بتفاصيل العمل التقنية اليومية"
    },
    distractors: [
      {
        en: "Ignore compliance teams altogether until production release week to eliminate costly review checkpoints",
        ar: "تجاهل الجهة تماما حتى أسبوع الإطلاق الإنتاجي لتجنيب المطورين اجتماعات الامتثال الطويلة"
      },
      {
        en: "Invite them to every 15-minute daily engineering standup and every CSS code review",
        ar: "دعوته إلى كل اجتماع يومي للمهندسين لمدة 15 دقيقة وإلى كل مراجعة كود CSS"
      },
      {
        en: "Reassign them to the Low Power / Low Interest quadrant because they rarely attend demos",
        ar: "نقله إلى ربع القوة المنخفضة والاهتمام المنخفض لأنه نادرا ما يحضر العروض التوضيحية"
      }
    ],
    explanation: {
      en: "High-power/low-interest stakeholders must be Kept Satisfied: respect their time with targeted executive/compliance summaries and timely sign-offs so they don't exercise veto power late.",
      ar: "أصحاب السلطة العالية والاهتمام المنخفض يحتاجون لملخصات مركزة في المحطات الحساسة لإبقائهم راضين دون إزعاجهم بتفاصيل لا تعنيهم."
    }
  },
  {
    id: "V2-T5-088",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "RACI Matrix",
    subtopic: "Responsible vs Accountable",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a RACI responsibility assignment matrix, what critical rule governs the 'Accountable' (`A`) role for any deliverable or task?",
      ar: "في مصفوفة توزيع المسؤوليات (RACI)، ما القاعدة الجوهرية التي تحكم دور 'المساءَل/المعتمد النهائي' (`A` - Accountable) لأي مخرج أو مهمة؟"
    },
    correct: {
      en: "Exactly one person should be Accountable (`A`) per task to own final sign-off and prevent diffused ownership",
      ar: "يجب تعيين شخص واحد فقط كـ `A` لكل مهمة ليتحمل الاعتماد والمساءلة النهائية دون تشتت للملكية"
    },
    distractors: [
      {
        en: "At least three executives must share `A` on every row so no single person bears decision responsibility",
        ar: "يجب أن يتشارك ثلاثة تنفيذيين على الأقل دور `A` في كل صف حتى لا يتحمل شخص واحد مسؤولية القرار"
      },
      {
        en: "The `A` role means 'Assistant' who performs routine coding under the `I` (Informed) person's orders",
        ar: "يرمز الحرف `A` إلى المساعد الذي ينفذ البرمجة الروتينية تحت إشراف الشخص المصنف `I`"
      },
      {
        en: "Tasks are allowed to have zero `A` owners as long as multiple team members are marked `C` (Consulted)",
        ar: "يُسمح ببقاء المهام بلا أي مالك `A` ما دام عدة أعضاء يحملون علامة `C` للاستشارة"
      }
    ],
    explanation: {
      en: "In RACI: `R` (Responsible) does the work (can be several people), `A` (Accountable) is the single ultimate owner/approver (strictly 1 per row), `C` (Consulted) provides two-way input, and `I` (Informed) receives one-way updates.",
      ar: "في مصفوفة RACI قد ينفذ العمل (`R`) عدة أشخاص، لكن صاحب المساءلة والاعتماد النهائي (`A`) يجب أن يكون شخصا واحدا فقط لكل بند لمنع ضياع المسؤولية."
    }
  },
  {
    id: "V2-T5-089",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Communications Management",
    subtopic: "Communication Channels Formula",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When a project team grows from 5 stakeholders to 10 stakeholders, how many potential two-way communication channels (`n * (n - 1) / 2`) exist in each case?",
      ar: "عندما ينمو عدد المشاركين في مشروع من 5 أطراف إلى 10 أطراف، كم يصبح عدد قنوات الاتصال الثنائية المحتملة (`n * (n - 1) / 2`) في الحالتين؟"
    },
    correct: {
      en: "From 10 channels (for 5 people) to 45 channels (for 10 people) - more than quadrupling",
      ar: "من 10 قنوات (لـ 5 أشخاص) إلى 45 قناة (لـ 10 أشخاص) - أي أكثر من أربعة أضعاف"
    },
    distractors: [
      {
        en: "From 5 channels to 10 channels, scaling linearly in direct proportion to team headcount",
        ar: "من 5 قنوات إلى 10 قنوات، حيث يتناسب عدد القنوات خطيا بشكل مباشر مع عدد الأفراد"
      },
      {
        en: "From 25 channels to 100 channels, squaring the number of stakeholders directly without dividing",
        ar: "من 25 قناة إلى 100 قناة، بتربيع عدد أصحاب المصلحة مباشرة دون قسمة"
      },
      {
        en: "From 10 channels to 20 channels, because doubling participants simply doubles pairwise links",
        ar: "من 10 قنوات إلى 20 قناة، لأن مضاعفة عدد المشاركين تضاعف الروابط الثنائية فحسب"
      }
    ],
    explanation: {
      en: "`5 * 4 / 2 = 10` channels, while `10 * 9 / 2 = 45` channels. Quadratic growth (`O(n^2)`) explains why adding people late to a project creates massive coordination overhead unless structured communication plans are used.",
      ar: "تزداد قنوات التواصل تربيعيا: من `10` إلى `45` قناة، مما يفسر تضخم عبء التنسيق عند توسيع الفرق دون خطة تواصل منظمة."
    }
  },
  {
    id: "V2-T5-090",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Communications Planning",
    subtopic: "Push, Pull, and Interactive Communication",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which element is essential in a Project Communications Management Plan to avoid missed escalations or information overload?",
      ar: "ما العنصر الأساسي في خطة إدارة اتصالات المشروع لتجنب فوات التصعيدات أو إغراق الأطراف بالمعلومات؟"
    },
    correct: {
      en: "Defining for each audience what information is shared, its cadence, format/channel, owner, and escalation path",
      ar: "تحديد نوع المعلومات لكل فئة مستهدفة وتكرارها وقناتها ومسؤول إرسالها ومسار التصعيد"
    },
    distractors: [
      {
        en: "Copying every stakeholder on every raw Slack thread, pull request comment, and server log alert automatically",
        ar: "إرسال نسخة لكل صاحب مصلحة من كل محادثة فورية وتعليق برمجي وتنبيه خادم تلقائيا"
      },
      {
        en: "Restricting all project status updates to informal verbal hallway chats without written decision records",
        ar: "حصر جميع تحديثات حالة المشروع في أحاديث شفهية غير رسمية دون توثيق مكتوب للقرارات"
      },
      {
        en: "Waiting until the end-of-project retrospective to inform customers about major scope or launch delays",
        ar: "الانتظار حتى جلسة الاسترجاع في نهاية المشروع لإبلاغ العملاء بالتأخيرات الكبرى في الإطلاق"
      }
    ],
    explanation: {
      en: "A communication plan matches each stakeholder group's needs with the right method (interactive meetings for complex conflict/alignment, push emails for status reports, pull wikis/dashboards for large documentation) and clear escalation paths.",
      ar: "تضبط خطة التواصل من يحتاج ماذا ومتى وبأي وسيلة (تفاعلية للنقاشات المعقدة، دفعية للتقارير، سحب من المستودعات للمراجع) مع مسار تصعيد واضح."
    }
  }
];

export const NEW_UNITS_V2_BUNDLE = buildScopedQuestions(specs);
