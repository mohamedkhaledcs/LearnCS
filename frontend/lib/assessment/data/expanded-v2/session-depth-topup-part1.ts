import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 01. sess-drep-encoding-ieee754 (need 3)
  {
    id: "V2-DT1-001",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-encoding-ieee754",
    domain: "Programming Fundamentals",
    topic: "Encoding",
    subtopic: "UTF-8 Byte Headers",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In UTF-8, how does a decoder identify continuation bytes without mistaking them for the start of a character?",
      ar: "في ترميز UTF-8، كيف يتعرف المفكك على بايتات الاستمرار دون التباسها ببداية حرف جديد؟"
    },
    correct: {
      en: "Continuation bytes always begin with bit prefix 10xxxxxx",
      ar: "تبدأ بايتات الاستمرار دائما بمقدمة البتات 10xxxxxx"
    },
    distractors: [
      {
        en: "Every multi-byte sequence ends with an explicit null 0x00 delimiter byte",
        ar: "تنتهي كل سلسلة متعددة البايتات ببايت فاصل صفري صريح 0x00"
      },
      {
        en: "Continuation bytes mirror regular 7-bit ASCII values prefixed with 0xxxxxxx",
        ar: "تحاكي بايتات الاستمرار قيم ASCII ذات السبعة بتات والمبدوءة بـ 0xxxxxxx"
      },
      {
        en: "A global length header at file start lists byte counts per glyph",
        ar: "تسرد ترويسة طولية عامة في بداية الملف عدد البايتات لكل رمز"
      }
    ],
    explanation: {
      en: "UTF-8 is self-synchronizing because 0xxxxxxx marks 1-byte ASCII, 11xxxxxx marks leading bytes, and 10xxxxxx strictly identifies continuation bytes.",
      ar: "يتميز UTF-8 بالمزامنة الذاتية لأن البادئة 10xxxxxx محجوزة حصرا لبايتات الاستمرار."
    }
  },
  {
    id: "V2-DT1-002",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-encoding-ieee754",
    domain: "Programming Fundamentals",
    topic: "Encoding",
    subtopic: "String Length vs Bytes",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why can UTF-8 text truncation using byteIndex = 10 corrupt an Arabic or emoji message cleanly rendered earlier?",
      ar: "لماذا قد يفسد قص نص UTF-8 عند البايت رقم 10 رسالة عربية أو تحوي رمزا تعبيريا؟"
    },
    correct: {
      en: "Slicing at raw byte offset splits a 2-to-4-byte sequence mid-character",
      ar: "القص عند إزاحة بايت خام يشطر سلسلة متعددة البايتات في منتصف الحرف"
    },
    distractors: [
      {
        en: "UTF-8 files store Arabic characters backwards from end-of-file markers",
        ar: "تخزن ملفات UTF-8 الحروف العربية معكوسة بدءا من علامات نهاية الملف"
      },
      {
        en: "Substrings longer than 8 bytes automatically upgrade encoding from ASCII to UTF-32",
        ar: "ترقّي السلاسل الأطول من 8 بايتات الترميز تلقائيا من ASCII إلى UTF-32"
      },
      {
        en: "Every non-Latin glyph allocates separate heap pointers outside string memory",
        ar: "يخصص كل رمز غير لاتيني مؤشرات منفصلة في الذاكرة خارج نطاق النص"
      }
    ],
    explanation: {
      en: "Since Arabic glyphs span 2 bytes and emojis span 4 bytes in UTF-8, cutting by byte offset instead of code points produces invalid byte fragments.",
      ar: "بما أن الحرف العربي يشغل بايتين والرموز التعبيرية أربعة بايتات، فإن القص حسب البايت يشطر الرمز الواحد."
    }
  },
  {
    id: "V2-DT1-003",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-encoding-ieee754",
    domain: "Programming Fundamentals",
    topic: "Data Representation",
    subtopic: "IEEE-754 Special Values",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In IEEE-754 double precision, what happens when evaluating (0.0 / 0.0) === (0.0 / 0.0)?",
      ar: "في معيار IEEE-754 مزدوج الدقة، ما نتيجة تقييم المقارنة (0.0 / 0.0) === (0.0 / 0.0)؟"
    },
    correct: {
      en: "False, because both sides evaluate to NaN which violates reflexivity",
      ar: "خطأ False لأن كلا الطرفين ينتج NaN وهي قيمة لا تساوي نفسها"
    },
    distractors: [
      {
        en: "True, because IEEE-754 folds identical division-by-zero traps into +Infinity",
        ar: "صحيح True لأن IEEE-754 يدمج حالات القسمة الصفرية المتطابقة في +Infinity"
      },
      {
        en: "True, because bit-identical exponents and mantissas compare equal everywhere",
        ar: "صحيح True لأن الأسس والكسور المتطابقة في البتات تتساوى في كل المقارنات"
      },
      {
        en: "Runtime division traps unconditionally abort execution before evaluating equality",
        ar: "توقف استثناءات القسمة الصفرية التنفيذ قسرا قبل حساب تعبير المساواة"
      }
    ],
    explanation: {
      en: "0.0 / 0.0 yields IEEE-754 NaN (Not-a-Number), and by standard definition NaN != NaN requires Number.isNaN() / isnan() checks.",
      ar: "ناتج 0.0/0.0 هو NaN، وبحسب المعيار فإن NaN لا تساوي نفسها أبدا."
    }
  },

  // 02. sess-fn-passing-scope (need 2)
  {
    id: "V2-DT1-004",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-passing-scope",
    domain: "Programming Fundamentals",
    topic: "Functions",
    subtopic: "Object Reference Rebinding",
    difficulty: "medium",
    type: "code-output",
    codeLanguage: "javascript",
    codeSnippet: "function reset(list) {\n  list.push(9);\n  list = [1, 2];\n}\nconst a = [5];\nreset(a);\nconsole.log(a);",
    slotIndex: 2,
    question: {
      en: "What array does console.log(a) print after calling reset(a)?",
      ar: "ما المصفوفة التي تطبعها console.log(a) بعد استدعاء الدالة reset(a)؟"
    },
    correct: {
      en: "[5, 9] because parameter rebinding does not alter caller's binding",
      ar: "[5, 9] لأن إعادة ربط المعامل لا تغير متغير المستدعي"
    },
    distractors: [
      {
        en: "[1, 2] because JavaScript passes caller array variables by true reference",
        ar: "[1, 2] لأن JavaScript تمرر متغيرات المصفوفات بالمرجع الحقيقي الكامل"
      },
      {
        en: "[5] because inner parameter copies isolate both array methods and assignments",
        ar: "[5] لأن نسخ المعاملات الداخلية تعزل استدعاءات التعديل والتعيين معا"
      },
      {
        en: "[5, 9, 1, 2] because reassigning list appends into caller storage automatically",
        ar: "[5, 9, 1, 2] لأن إعادة تعيين list تلحق العناصر تلقائيا بالمصفوفة الأصلية"
      }
    ],
    explanation: {
      en: "JavaScript passes object references by value (call-by-sharing): list.push(9) mutates the shared array, whereas list = [1, 2] rebinds only the local parameter.",
      ar: "تمرير مرجع الكائن بالقيمة يسمح بتعديل المصفوفة المشتركة عبر push لكن إعادة تعيين list تبقى محلية."
    }
  },
  {
    id: "V2-DT1-005",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-passing-scope",
    domain: "Programming Fundamentals",
    topic: "Functions",
    subtopic: "Var Hoisting vs Let TDZ",
    difficulty: "hard",
    type: "code-trace",
    codeLanguage: "javascript",
    codeSnippet: "function f(flag) {\n  if (flag) {\n    let x = 10;\n  }\n  return typeof x;\n}\nconsole.log(f(true));",
    slotIndex: 3,
    question: {
      en: "Assuming no outer x exists, what happens when console.log(f(true)) runs?",
      ar: "بافتراض عدم وجود متغير خارجي باسم x، ماذا يحدث عند تنفيذ console.log(f(true))؟"
    },
    correct: {
      en: "Prints undefined because let x stays scoped inside the if block",
      ar: "يطبع undefined لأن المتغير let x يظل محصورا داخل نطاق if"
    },
    distractors: [
      {
        en: "Prints number because assigning inside an executed branch hoists let x function-wide",
        ar: "يطبع number لأن التنفيذ الفعلي للفرع يرفع المتغير let x لنطاق الدالة"
      },
      {
        en: "Throws ReferenceError at return because typeof fails on out-of-scope names",
        ar: "يرمي خطأ ReferenceError عند الإرجاع لأن typeof يفشل مع الأسماء غير الموجودة"
      },
      {
        en: "Throws SyntaxError during parsing because let cannot appear inside conditionals",
        ar: "يرمي خطأ SyntaxError وقت التحليل لأن let لا تجوز داخل الجمل الشرطية"
      }
    ],
    explanation: {
      en: "let creates block-scoped variables limited to the if { ... } block, so outside that block typeof undeclaredIdentifier evaluates cleanly to 'undefined'.",
      ar: "المتغير المعرف بـ let محصور بنطاق الكتلة فقط، وخارجها تُرجع typeof القيمة 'undefined'."
    }
  },

  // 03. sess-mem-stack-vs-heap (need 3)
  {
    id: "V2-DT1-006",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Heap Fragmentation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "What problem arises in unmanaged Heap allocators after millions of mismatched allocations and frees?",
      ar: "ما المشكلة التي تظهر في مخصص الذاكرة الديناميكية Heap بعد ملايين عمليات الحجز والتحرير غير المتساوية؟"
    },
    correct: {
      en: "External fragmentation splits free RAM into small non-contiguous holes",
      ar: "التجزؤ الخارجي يقسم الذاكرة الحرة إلى فجوات صغيرة متفرقة"
    },
    distractors: [
      {
        en: "Call Stack frames begin overwriting compiled read-only machine code text",
        ar: "تبدأ إطارات مكدس الاستدعاء في الكتابة فوق مقاطع تعليمات البرنامج"
      },
      {
        en: "Every heap object automatically duplicates itself across static data globals",
        ar: "تنسخ كل كائنات Heap نفسها تلقائيا داخل مساحة المتغيرات الساكنة"
      },
      {
        en: "Virtual memory disables hardware paging once more than 100 allocations run",
        ar: "تعطل الذاكرة الافتراضية تقسيم الصفحات متى تجاوز عدد الحجوزات مئة مرة"
      }
    ],
    explanation: {
      en: "Total free bytes may be plentiful, yet scattered gaps prevent satisfying a single large contiguous allocation without free-list coalescing or compaction.",
      ar: "قد تتوفر مساحة إجمالية كافية، لكن تبعثرها يمنع حجز كتلة متصلة كبيرة دون دمج أو رص."
    }
  },
  {
    id: "V2-DT1-007",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Garbage Collection Basics",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "How does a Mark-and-Sweep Garbage Collector reclaim cyclic islands like A <-> B correctly?",
      ar: "كيف يتخلص جامع القمامة من نوع Mark-and-Sweep من الحلقات المعزولة مثل A <-> B؟"
    },
    correct: {
      en: "Tracing from stack and global roots never reaches the unreferenced cycle",
      ar: "التتبع من جذور المكدس والعموميات لا يصل إطلاقا إلى الحلقة المعزولة"
    },
    distractors: [
      {
        en: "It subtracts one reference from every pair whenever two objects reference each other",
        ar: "ينقص مرجعا واحدا من كل زوج كلما رصد ارتباطا متبادلا بين كائنين"
      },
      {
        en: "It bans mutually referencing pointers at compile time across all classes",
        ar: "يمنع المؤشرات المتبادلة تماما وقت الترجمة عبر جميع الفئات البرمجية"
      },
      {
        en: "It stores every heap object inside fixed LIFO call frames to flush on return",
        ar: "يخزن كل كائن في إطار المكدس ليتحرر تلقائيا لحظة انتهاء الدالة"
      }
    ],
    explanation: {
      en: "Unlike naive reference counting, reachability tracing starts from live roots (stack locals, globals, registers), so isolated cycles remain unmarked and get swept.",
      ar: "يعتمد التتبع على إمكانية الوصول من الجذور الحية، فلا تصل القنوات إلى الحلقات المعزولة فتُزال."
    }
  },
  {
    id: "V2-DT1-008",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Segment Permissions",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does the OS mark the Text (Code) process memory segment Read-Only and Executable?",
      ar: "لماذا يضع نظام التشغيل مقطع الشيفرة Text كـ قابل للقراءة والتنفيذ فقط؟"
    },
    correct: {
      en: "To allow shared code pages safely and block self-modifying exploits",
      ar: "لمشاركة صفحات الشيفرة بأمان ومنع هجمات تعديل التعليمات ذاتيا"
    },
    distractors: [
      {
        en: "So recursive stack variables grow smoothly upward directly inside compiled instructions",
        ar: "لكي تنمو المتغيرات المحلية العودية بسلاسة داخل منطقة تعليمات المعالج"
      },
      {
        en: "Because CPU registers cannot fetch machine opcodes unless RAM disables reads",
        ar: "لأن سجلات المعالج تعجز عن جلب التعليمات إذا بقيت القراءة ممكنة للبيانات"
      },
      {
        en: "To ensure dynamic malloc buffers share addresses with global function pointers",
        ar: "لضمان اشتراك حجوزات malloc الديناميكية في عناوين الدوال العامة"
      }
    ],
    explanation: {
      en: "W^X (Write XOR Execute) lets multiple processes of the same binary share immutable Text pages while triggering an OS fault if buggy writes hit code.",
      ar: "حماية القراءة/التنفيذ دون كتابة تتيح مشاركة صفحات البرنامج وتمنع الكتابة الخاطئة أو الخبيثة فوق التعليمات."
    }
  },

  // 04. sess-mem-pointers-ownership (need 3)
  {
    id: "V2-DT1-009",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-pointers-ownership",
    domain: "Programming Fundamentals",
    topic: "Memory Fundamentals",
    subtopic: "Double Free Vulnerability",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "What security bug occurs in C/C++ if free(ptr) runs twice on the same non-null heap pointer without clearing it?",
      ar: "ما العطل الأمني الذي يحدث في C/C++ إذا نُفذت free(ptr) مرتين على نفس المؤشر دون تصفيره؟"
    },
    correct: {
      en: "Double-free corrupts allocator metadata and invites arbitrary exploitation",
      ar: "التحرير المزدوج يفسد بيانات المخصص وقد يفتح ثغرة استغلال حرجة"
    },
    distractors: [
      {
        en: "The allocator silently tracks freed pointers and doubles capacity cleanly",
        ar: "يتتبع المخصص المؤشرات المحررة بصمت ويضاعف السعة المتاحة بنظافة"
      },
      {
        en: "The second free converts the heap address into a safe stack variable",
        ar: "يحوّل الاستدعاء الثاني عنوان الـ Heap إلى متغير مكدس آمن تماما"
      },
      {
        en: "Compilers reject duplicate free calls statically inside every source file",
        ar: "يرفض المترجم استدعاءات free المتكررة ثابتا داخل كل ملف مصدري"
      }
    ],
    explanation: {
      en: "Freeing an already-freed chunk corrupts freelist structures or frees memory later handed to another object, causing Undefined Behavior and security flaws.",
      ar: "إعادة تحرير كتلة محررة مسبقا يفسد قوائم الذاكرة الحرة ويؤدي إلى سلوك غير معرف وثغرات أمنية."
    }
  },
  {
    id: "V2-DT1-010",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-pointers-ownership",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Smart Pointer Semantics",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does std::unique_ptr forbid plain copy construction (p2 = p1) while permitting std::move(p1)?",
      ar: "لماذا يمنع std::unique_ptr النسخ العادي (p2 = p1) بينما يسمح بنقل الملكية عبر std::move(p1)؟"
    },
    correct: {
      en: "Enforcing single ownership guarantees one exact owner deletes the object",
      ar: "فرض الملكية الفردية يضمن تحرير الكائن مرة واحدة فقط عبر مالك وحيد"
    },
    distractors: [
      {
        en: "Because copying smart pointers triggers expensive OS kernel fork traps",
        ar: "لأن نسخ المؤشرات الذكية يطلق استدعاءات نواة باهظة التكلفة في النظام"
      },
      {
        en: "Because move semantics duplicate the underlying heap object onto CPU registers",
        ar: "لأن دلالة النقل تنسخ الكائن الموجود في Heap مباشرة إلى سجلات المعالج"
      },
      {
        en: "So both p1 and p2 keep freeing the same address concurrently across threads",
        ar: "ليتمكن كلا المؤشرين p1 وp2 من تحرير العنوان نفسه بالتوازي عبر الخيوط"
      }
    ],
    explanation: {
      en: "If two unique_ptrs could hold identical raw pointers via copy, both destructors would run delete twice; std::move transfers ownership and nulls the source.",
      ar: "النقل يسلّم المؤشر للمالك الجديد ويصفّر المصدر ليظل التدمير وحيدا وآمنا."
    }
  },
  {
    id: "V2-DT1-011",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-pointers-ownership",
    domain: "Programming Fundamentals",
    topic: "Memory Fundamentals",
    subtopic: "Shared Ptr Weak Ref",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Which smart pointer type breaks cyclic parent <-> child reference loops in C++ std::shared_ptr graphs?",
      ar: "أي نوع من المؤشرات الذكية يكسر حلقات المرجعية المتبادلة بين الأب والابن في std::shared_ptr؟"
    },
    correct: {
      en: "std::weak_ptr, which observes without bumping the strong reference count",
      ar: "std::weak_ptr لأنه يراقب الكائن دون رفع عداد المراجع القوية"
    },
    distractors: [
      {
        en: "std::unique_ptr, because it clones every parent instance into separate arenas",
        ar: "std::unique_ptr لأنه ينسخ كل كائن أب داخل مساحات ذاكرة مستقلة"
      },
      {
        en: "static volatile pointers, which tell garbage collectors to skip destructor runs",
        ar: "المؤشرات الساكنة المتطايرة التي تأمر جامع القمامة بتجاهل المدمرات"
      },
      {
        en: "Double-indirection void** pointers inside stack structs with manual sizeof checks",
        ar: "مؤشرات void** المزدوجة داخل هياكل المكدس مع فحوص الحجم اليدوية"
      }
    ],
    explanation: {
      en: "When Parent -> Child uses shared_ptr and Child -> Parent uses weak_ptr, strong count drops cleanly to 0 when Parent goes out of scope.",
      ar: "استخدام weak_ptr للعودة نحو الأب لا يزيد العداد القوي فينكسر القفل الدائري."
    }
  },

  // 05. sess-acp-kadane-histograms (need 3)
  {
    id: "V2-DT1-012",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Kadane Trace",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Tracing standard non-empty Kadane's algorithm on [-4, -1, -7, -2], what final answer is returned?",
      ar: "بتتبع خوارزمية كادان للمصفوفة غير الفارغة [-4, -1, -7, -2]، ما الناتج النهائي المرجع؟"
    },
    correct: {
      en: "-1, picking the single least-negative element when all entries are negative",
      ar: "-1 باختيار أكبر عنصر سالب وحيد حين تكون جميع القيم سالبة"
    },
    distractors: [
      {
        en: "0, because initializing best = 0 ignores all strictly negative elements",
        ar: "0 لأن تهيئة القيمة الفضلى بالصفر تتجاهل جميع العناصر السالبة تماما"
      },
      {
        en: "-14, because Kadane accumulates prefix sums greedily from left to right",
        ar: "-14 لأن خوارزمية كادان تجمع المجاميع التراكمية من اليسار لليمين"
      },
      {
        en: "-3, taking the average middle slice [-1, -2] after skipping -7 cleanly",
        ar: "-3 بأخذ الشريحة الوسطى [-1, -2] بعد القفز فوق القيمة -7"
      }
    ],
    explanation: {
      en: "With cur = max(x, cur + x) initialized at a[0] = -4, at a[1] = -1 we get cur = max(-1, -5) = -1, updating best = -1.",
      ar: "عند التهيئة بأول عنصر ثم اختيار max(x, cur+x) نحصل على أكبر عنصر غير فارغ وهو -1."
    }
  },
  {
    id: "V2-DT1-013",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Circular Array All-Negative Case",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "In Maximum Circular Subarray Sum, when does totalSum - minSubarraySum fail and return 0 wrongly?",
      ar: "في أقصى مجموع جزئي دائري، متى تفشل الصيغة totalSum - minSubarraySum وتُرجع صفرا خطأ؟"
    },
    correct: {
      en: "When all array elements are negative so minSubarray equals totalSum",
      ar: "عندما تكون كل العناصر سالبة فيتساوى أقل مجموع جزئي مع المجموع الكلي"
    },
    distractors: [
      {
        en: "When all array elements are strictly positive and sorted in descending order",
        ar: "عندما تكون جميع العناصر موجبة تماما ومرتبة ترتيبا تنازليا"
      },
      {
        en: "Whenever array length N is odd so middle boundaries split modulo offsets",
        ar: "كلما كان طول المصفوفة فرديا مما يقسم الفهارس الدائرية بالتساوي"
      },
      {
        en: "Whenever a single element zero appears near index zero of the circular buffer",
        ar: "كلما ظهر عنصر صفري وحيد قرب بداية المخزن الدائري"
      }
    ],
    explanation: {
      en: "If maxKadane < 0 (all elements negative), subtracting minSubarray leaves an empty subarray sum (0); returning maxKadane handles it safely.",
      ar: "إذا كانت كل الأعداد سالبة يطرح المجموع الكلي نفسه فيعطي صفرا، لذا نرجع maxKadane."
    }
  },
  {
    id: "V2-DT1-014",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Frequency Array Constraint",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When is a flat integer array freq[V] unsafe to use directly as a frequency counter?",
      ar: "متى يكون استخدام مصفوفة تكرار مباشرة freq[V] غير آمن للعد؟"
    },
    correct: {
      en: "When keys span negative or unbounded 64-bit ranges like 10^15",
      ar: "عندما تمتد القيم لأعداد سالبة أو لنطاق واسع حتى 10^15"
    },
    distractors: [
      {
        en: "Whenever the input string contains lowercase English letters a through z",
        ar: "كلما احتوى النص المدخل على أحرف إنجليزية صغيرة بين a وz"
      },
      {
        en: "Whenever values stay bounded inside [0..100000] across one million items",
        ar: "كلما بقيت القيم محصورة داخل [0..100000] عبر مليون عنصر"
      },
      {
        en: "When needing O(1) worst-case frequency lookups without hash collisions",
        ar: "عند الحاجة لاستعلامات تكرار بزمن ثابت O(1) بلا تصادمات تجزئة"
      }
    ],
    explanation: {
      en: "Allocating freq[10^15] explodes RAM (OOM) and negative indices cause out-of-bounds bugs unless offset-shifted or coordinate-compressed.",
      ar: "النطاقات الضخمة تفجر الذاكرة والقيم السالبة تتجاوز الحدود ما لم تُضغط الإحداثيات أو تُستخدم خريطة تجزئة."
    }
  },

  // 06. sess-rec-base-calltree (need 3)
  {
    id: "V2-DT1-015",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-base-calltree",
    domain: "Algorithms",
    topic: "Recursion",
    subtopic: "Backtracking Cleanup",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In Backtracking (subsets/permutations), what bug happens if path.pop() is omitted after returning from recursion?",
      ar: "في خوارزمية التتبع الخلفي Backtracking، أي خلل ينتج إذا نسيت تنفيذ path.pop() بعد العودة من الاستدعاء العودي؟"
    },
    correct: {
      en: "Sibling branches inherit stale choices from finished earlier paths",
      ar: "ترث الفروع المجاورة اختيارات قديمة ملوثة من المسارات السابقة"
    },
    distractors: [
      {
        en: "The Call Stack stops unwinding cleanly and jumps back to main directly",
        ar: "يتوقف المكدس عن التراجع المنظم ويقفز مباشرة إلى دالة main"
      },
      {
        en: "Recursion depth reduces to O(1) while time complexity drops exponentially",
        ar: "ينخفض عمق المكدس إلى O(1) بينما يتقلص الزمن الكلي بشكل أسي"
      },
      {
        en: "Every generated subset empties automatically before saving into results",
        ar: "تُفرغ كل المجموعات الجزئية المولدة تلقائيا قبل حفظها في الناتج"
      }
    ],
    explanation: {
      en: "When mutating a shared path buffer across recursive branches, the un-choose step (path.pop()) restores state before exploring the next sibling option.",
      ar: "بما أن المسار المشترك يُعدل بالمرجع، فإهمال التراجع بالـ pop يبقي عناصر من فروع سابقة."
    }
  },
  {
    id: "V2-DT1-016",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-base-calltree",
    domain: "Algorithms",
    topic: "Recursion",
    subtopic: "Exponential Call Trees",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 0,
    question: {
      en: "Why does naive recursive fib(n) returning fib(n - 1) + fib(n - 2) time out around n = 48?",
      ar: "لماذا يتجمد الحساب العودي البسيط لفيبوناتشي fib(n - 1) + fib(n - 2) قرابة n = 48؟"
    },
    correct: {
      en: "Overlapping subtrees recompute identical subproblems roughly O(2^n) times",
      ar: "الأشجار الفرعية المتداخلة تعيد حساب المسائل نفسها قرابة O(2^n) مرة"
    },
    distractors: [
      {
        en: "The recursion call stack reaches a depth of two-to-the-n frames simultaneously",
        ar: "يبلغ عمق المكدس الحي في اللحظة نفسها اثنين أس n إطارا متزامنا"
      },
      {
        en: "64-bit signed integer arithmetic stalls CPU pipeline gates past fib(40)",
        ar: "تبطئ حسابات الأعداد ذات 64 بت خطوط أنابيب المعالج بعد fib(40)"
      },
      {
        en: "Compiler tail-call optimizers convert addition loops into quadratic scans",
        ar: "تحوّل محسنات المترجم عمليات الجمع إلى حلقات تربيعية متداخلة"
      }
    ],
    explanation: {
      en: "Stack depth is only O(n), yet the binary call tree contains ~O(phi^n) ~ O(2^n) repeated evaluations without memoization.",
      ar: "عمق المكدس خطي O(n) فقط، لكن التكرار الهائل للحسابات المتطابقة يرفع الزمن إلى أسي."
    }
  },
  {
    id: "V2-DT1-017",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-base-calltree",
    domain: "Algorithms",
    topic: "Divide and Conquer",
    subtopic: "Iterative Conversion",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How can any deep linear recursion that would trigger StackOverflow cleanly run iteratively on huge inputs?",
      ar: "كيف يمكن تشغيل أي عودية خطية عميقة قد تسبب طفح المكدس تكراريا بأمان على مدخلات ضخمة؟"
    },
    correct: {
      en: "Rewrite as a loop or explicit Heap-backed Stack pushing state",
      ar: "إعادة كتابتها كحلقة تكرارية أو مكدس صريح في Heap"
    },
    distractors: [
      {
        en: "Mark all base-case checks inline volatile across every source compilation unit",
        ar: "وسم جميع شروط الأساس بأنها متطايرة داخل كل وحدة ترجمة برمجية"
      },
      {
        en: "Increase local variable array sizes inside each frame to shrink stack depth",
        ar: "زيادة أحجام المصفوفات المحلية داخل كل إطار لتقليص عمق المكدس"
      },
      {
        en: "Replace integer return parameters with double precision floats inside loops",
        ar: "استبدال معاملات الإرجاع الصحيحة بأرقام عشرية مزدوجة الدقة داخل الحلقات"
      }
    ],
    explanation: {
      en: "While thread stacks cap at ~1-8 MB, Heap-backed explicit stacks or direct tail loops scale to millions of steps without overflow.",
      ar: "استبدال المكدس الضمني المحدود بمكدس صريح في Heap أو بحلقة يمنع طفح المكدس."
    }
  },

  // 07. sess-oop-classes-objects (need 3)
  {
    id: "V2-DT1-018",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-classes-objects",
    domain: "Object-Oriented Programming",
    topic: "OOP Fundamentals",
    subtopic: "Equality vs Identity",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Two distinct User objects u1 and u2 both store name = 'Sara'. What distinguishes Object Identity from Value Equality?",
      ar: "كائنان مختلفان u1 وu2 يحملان الاسم 'Sara'. ما الفرق بين هوية الكائن والتساوي القيمي؟"
    },
    correct: {
      en: "Identity compares memory references while equality compares logical state",
      ar: "تقارن الهوية مراجع الذاكرة بينما يقارن التساوي الحالة والبيانات"
    },
    distractors: [
      {
        en: "Identity holds permanently across JSON serialization while equality breaks",
        ar: "تثبت الهوية دائما عبر تسلسل JSON بينما تتغير مقارنة القيم المنطقية"
      },
      {
        en: "Two objects with matching string fields automatically merge addresses at runtime",
        ar: "يدمج نظام التشغيل عنواني أي كائنين تتطابق حقولهما النصية تلقائيا"
      },
      {
        en: "Constructors guarantee every object with equal fields returns the same hash",
        ar: "تضمن البوانئ أن يعيد كل كائن متساوي الحقول نفس العنوان المادي"
      }
    ],
    explanation: {
      en: "u1 === u2 (or == reference equality) checks whether both variables point to the same heap instance; .equals() checks domain equivalence.",
      ar: "الهوية تفحص تطابق العنوان نفسه في الذاكرة، أما التساوي القيمي فيقارن القيم المخزنة."
    }
  },
  {
    id: "V2-DT1-019",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-classes-objects",
    domain: "Object-Oriented Programming",
    topic: "Encapsulation",
    subtopic: "Invariant Protection",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why might exposing a public mutable reference `getItems()` still violate Encapsulation even when `items` field is `private`?",
      ar: "لماذا قد يظل إرجاع المرجع المباشر في `getItems()` مخالفا للتغليف حتى لو كان الحقل `items` خاصا (`private`)؟"
    },
    correct: {
      en: "Callers can mutate the internal list directly bypassing validation rules",
      ar: "يستطيع المستدعي تعديل القائمة الداخلية متجاوزا قواعد التحقق"
    },
    distractors: [
      {
        en: "Returning a private field pointer doubles heap memory usage on every call",
        ar: "إرجاع مؤشر لحقل خاص يضاعف استهلاك الذاكرة الديناميكية مع كل استدعاء"
      },
      {
        en: "Public getters forbid constructors from initializing empty backing arrays cleanly",
        ar: "تمنع دوال القراءة العامة البوانئ من تهيئة المصفوفات الفارغة بأمان"
      },
      {
        en: "Static methods stop recognizing private properties declared inside subclasses",
        ar: "تتوقف الدوال الساكنة عن رؤية الخصائص الخاصة داخل الفئات الفرعية"
      }
    ],
    explanation: {
      en: "Returning the raw mutable collection lets external code call .clear() or push invalid items; returning a defensive copy or readonly view preserves invariants.",
      ar: "إتاحة المرجع القابل للتعديل تمكن الغير من تغييره دون المرور بدوال الفحص، لذا تُرجع نسخة أو واجهة للقراءة فقط."
    }
  },
  {
    id: "V2-DT1-020",
    unitId: "unit-oop-classes-encapsulation",
    sessionId: "sess-oop-classes-objects",
    domain: "Object-Oriented Programming",
    topic: "Constructors",
    subtopic: "Constructor Validation",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "What key design rule justifies validating constructor parameters immediately when constructing an object?",
      ar: "ما القاعدة التصميمية التي تبرر فحص معاملات الباني فورا لحظة إنشاء الكائن؟"
    },
    correct: {
      en: "Preventing half-valid zombie objects from ever existing in memory",
      ar: "منع وجود كائنات معطوبة أو ناقصة الصلاحية داخل الذاكرة"
    },
    distractors: [
      {
        en: "Garbage collectors refuse to sweep objects built without setter methods",
        ar: "يرفض جامع القمامة إزالة أي كائن بُني دون توفير دوال تعديل لاحقة"
      },
      {
        en: "Constructors cannot assign default literal values unless fields stay public",
        ar: "تعجز البوانئ عن إسناد قيم افتراضية ما لم تبق جميع الحقول عامة"
      },
      {
        en: "CPU instruction caches drop unvalidated structs during virtual dispatch lookups",
        ar: "تسقط ذاكرة المخبأ التراكيب غير المفحوصة وقت استدعاء الدوال الافتراضية"
      }
    ],
    explanation: {
      en: "Fail-fast constructor validation guarantees an invariant (like positive capacity or valid email) holds from instantiation onward.",
      ar: "التحقق المبكر في الباني يضمن أن الكائن لا يُنشأ إلا وهو بحالة منطقية سليمة."
    }
  },

  // 08. sess-oop-interfaces-abstract (need 3)
  {
    id: "V2-DT1-021",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-interfaces-abstract",
    domain: "Object-Oriented Programming",
    topic: "Abstraction",
    subtopic: "Abstract Class State",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When is an Abstract Class better suited than a pure Interface in object-oriented design?",
      ar: "متى تكون الفئة المجردة Abstract Class أنسب من الواجهة Interface المحضة؟"
    },
    correct: {
      en: "When related subclasses share protected state, constructors, and helper logic",
      ar: "حين تتشارك الفئات الفرعية حالة محمية وبانيا ومنطقا مشتركا"
    },
    distractors: [
      {
        en: "When completely unrelated classes must opt into one small orthogonal role",
        ar: "حين تحتاج فئات غير مترابطة نهائيا إلى تبني دور سلوكي مشترك"
      },
      {
        en: "When callers need one concrete child inheriting state from four independent parents",
        ar: "حين يرث ابن واحد حقولا وحالة تنفيذية من أربع فئات أب معا"
      },
      {
        en: "Whenever zero methods exist and you only define marker type constraints",
        ar: "عند انعدام أي دوال وتقتصر الحاجة على تحديد نوع علامة رمزية"
      }
    ],
    explanation: {
      en: "Abstract classes model an 'is-a' hierarchy sharing constructors, fields, and template-method skeletons; interfaces express 'can-do' capabilities.",
      ar: "تناسب الفئة المجردة توحيد الحالة المشتركة والباني في عائلة واحدة، بينما تناسب الواجهة الأدوار المرنة."
    }
  },
  {
    id: "V2-DT1-022",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-interfaces-abstract",
    domain: "Object-Oriented Programming",
    topic: "Design Contracts",
    subtopic: "Diamond Problem Avoidance",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "How does forbidding multiple class state inheritance eliminate the classic Diamond Problem?",
      ar: "كيف يقضي منع تعدد وراثة الفئات على معضلة الماسة (Diamond Problem)؟"
    },
    correct: {
      en: "Avoids ambiguous duplicated ancestor fields and conflicting inherited overrides",
      ar: "يزيل الغموض في ازدواجية حقول الجذر وتعارض الدوال الموروثة"
    },
    distractors: [
      {
        en: "Ensures subclasses compile only one private method inside each derived unit",
        ar: "يفرض وجود دالة خاصة واحدة فقط داخل كل فئة مشتقة عند الترجمة"
      },
      {
        en: "Forces every interface contract to run identically on distinct concrete instances",
        ar: "يجبر كل واجهة برمجية على تشغيل التنفيذ نفسه لجميع الكائنات"
      },
      {
        en: "Converts polymorphic calls statically at link time without virtual lookup tables",
        ar: "يحوّل الاستدعاءات متعددة الأشكال وقت الربط دون جداول بحث افتراضية"
      }
    ],
    explanation: {
      en: "If B and C inherit from A and D inherits both B and C, D faces ambiguity over which inherited copy of A's state and overrides to run.",
      ar: "تظهر المعضلة حين يرث ابن طريقين من جد واحد فيلتبس أي نسخة حالة وتنفيذ يعتمد."
    }
  },
  {
    id: "V2-DT1-023",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-interfaces-abstract",
    domain: "Object-Oriented Programming",
    topic: "Contracts",
    subtopic: "Dependency Injection Seam",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why should an InvoiceService depend on an IPaymentGateway interface instead of instantiating StripeClient directly?",
      ar: "لماذا يُفضل اعتماد خدمة الفواتير على واجهة IPaymentGateway بدل إنشاء StripeClient مباشرة؟"
    },
    correct: {
      en: "Enables swapping payment providers and unit testing with lightweight fakes",
      ar: "يتيح تبديل مزود الدفع والاختبار ببدائل وهمية بسهولة"
    },
    distractors: [
      {
        en: "Removes the need for async HTTP serialization when calling external APIs",
        ar: "يلغي الحاجة إلى تحويل البيانات غير المتزامن عند مخاطبة واجهات خارجية"
      },
      {
        en: "Allows compilers to allocate payment objects inside stack globals automatically",
        ar: "يسمح للمترجم بتخصيص كائنات الدفع تلقائيا في المتغيرات العامة الساكنة"
      },
      {
        en: "Forces all database transactions to commit synchronously without network timeouts",
        ar: "يجبر كل معاملات قاعدة البيانات على التثبيت فورا بلا مهل شبكية"
      }
    ],
    explanation: {
      en: "Depending on abstractions decouples high-level billing policy from vendor SDK details and enables fast deterministic unit tests.",
      ar: "الاعتماد على التجريد يفصل منطق الأعمال عن مزود معين ويسهّل استبداله في الاختبار والإنتاج."
    }
  },

  // 09. sess-oop-polymorphism-vtable (need 3)
  {
    id: "V2-DT1-024",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-polymorphism-vtable",
    domain: "Object-Oriented Programming",
    topic: "Polymorphism",
    subtopic: "Overloading vs Overriding",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What distinguishes Compile-Time Method Overloading from Runtime Method Overriding?",
      ar: "ما الفارق الجوهري بين التحميل الزائد وقت الترجمة وإعادة التعريف وقت التشغيل؟"
    },
    correct: {
      en: "Overloading varies parameter signatures while overriding redefines a parent method",
      ar: "التحميل الزائد يبدّل توقيع المعاملات وإعادة التعريف تخصص دالة الأب"
    },
    distractors: [
      {
        en: "Overloading always uses vtable pointer indirection while overriding resolves statically",
        ar: "التحميل الزائد يستخدم جدول Vtable بينما تحل إعادة التعريف وقت الترجمة"
      },
      {
        en: "Overloading requires an inheritance tree whereas overriding happens in one class",
        ar: "يشترط التحميل الزائد شجرة وراثة بينما تجري إعادة التعريف في فئة واحدة"
      },
      {
        en: "Overriding forbids changing implementation logic beyond calling super parent methods",
        ar: "تمنع إعادة التعريف تغيير السلوك البرمجي خارج نطاق استدعاء الأب"
      }
    ],
    explanation: {
      en: "Method overloading picks matching parameter types statically at compile time; method overriding dispatches to the runtime subclass implementation.",
      ar: "يُحسم التحميل الزائد من أنواع المعاملات وقت الترجمة بينما تُحسم إعادة التعريف بنوع الكائن الفعلي وقت التشغيل."
    }
  },
  {
    id: "V2-DT1-025",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-polymorphism-vtable",
    domain: "Object-Oriented Programming",
    topic: "Polymorphism",
    subtopic: "Vtable Lookup Mechanics",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In C++, how does storing a vptr inside each polymorphic object enable runtime dynamic dispatch?",
      ar: "في C++، كيف يمكّن مؤشر vptr داخل كل كائن متعدد الأشكال من الإرسال الديناميكي وقت التشغيل؟"
    },
    correct: {
      en: "Each object points to its concrete class vtable of function addresses",
      ar: "يشير كل كائن إلى جدول دوال فئته الفعلية في الذاكرة"
    },
    distractors: [
      {
        en: "The compiler scans every child file dynamically using string name reflection",
        ar: "يمسح المترجم ملفات الأبناء ديناميكيا باستخدام البحث النصي بالأسماء"
      },
      {
        en: "Virtual keywords duplicate every class bytecode table inside every instance variable",
        ar: "تنسخ الكلمة virtual جدول الدوال الكامل داخل كل متغير كائن على حدة"
      },
      {
        en: "Stack frames store full method bodies directly beside local integer parameters",
        ar: "تخزن إطارات المكدس جسم الدالة كاملا بجوار المعاملات المحلية الصحيحة"
      }
    ],
    explanation: {
      en: "One vptr per instance references a shared per-class vtable array, making virtual dispatch a fast O(1) indirect pointer jump.",
      ar: "يرشد مؤشر vptr مباشرة إلى مصفوفة عناوين الدوال الخاصة بنوع الكائن الفعلي في O(1)."
    }
  },
  {
    id: "V2-DT1-026",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-polymorphism-vtable",
    domain: "Object-Oriented Programming",
    topic: "Core Principles",
    subtopic: "Slicing Bug in C++",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Why does passing a Derived object BY VALUE into `void draw(Base b)` lose Derived's overridden behavior in C++?",
      ar: "لماذا يفقد تمرير كائن مشتق بالقيمة إلى `void draw(Base b)` في C++ سلوك الفئة المشتقة المعاد تعريفه؟"
    },
    correct: {
      en: "Object slicing copies only Base data and resets the vptr to Base",
      ar: "بتر الكائن ينسخ بيانات الأب فقط ويعيد مؤشر vptr للأب"
    },
    distractors: [
      {
        en: "Value parameters automatically mark every child override private during copying",
        ar: "تحول المعاملات بالقيمة جميع الدوال الفرعية إلى خاصة تلقائيا أثناء النسخ"
      },
      {
        en: "Stack memory blocks dynamic binding unless pointers allocate on CPU registers",
        ar: "يمنع المكدس الربط الديناميكي إلا إذا حُجزت المؤشرات داخل السجلات"
      },
      {
        en: "Compilers inline child destructors early before Base copy constructors start running",
        ar: "يدمج المترجم مدمر الابن مبكرا قبل تشغيل باني النسخ للأب"
      }
    ],
    explanation: {
      en: "Copying Derived into a Base value copies just the Base subobject; accept Base& or Base* to preserve polymorphism.",
      ar: "التمرير بالقيمة يبتر الحقول المشتقة؛ استخدم Base& أو مؤشرا للحفاظ على تعدد الأشكال."
    }
  },

  // 10. sess-dm-quantifiers-predicates (need 3)
  {
    id: "V2-DT1-027",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-quantifiers-predicates",
    domain: "Discrete Mathematics",
    topic: "Logic",
    subtopic: "Vacuous Truth",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does JavaScript [].every(x => x > 100) return true on an empty array?",
      ar: "لماذا ترجع الدالة [].every(x => x > 100) في JavaScript القيمة true عند المصفوفة الفارغة؟"
    },
    correct: {
      en: "Vacuous truth holds since no counterexample exists in an empty domain",
      ar: "الصدق الفارغ يتحقق لغياب أي عنصر مضاد في نطاق خالٍ"
    },
    distractors: [
      {
        en: "JavaScript implicitly inserts a sentinel identity value inside empty array loops",
        ar: "تدرج JavaScript قيمة افتراضية صامتة داخل حلقات المصفوفة الفارغة"
      },
      {
        en: "Universal statements default to true only when index length overflows zero",
        ar: "تعود الجمل الكلية إلى true فقط عند تجاوز طول الفهرس للصفر"
      },
      {
        en: "Boolean evaluation short-circuits comparisons when types mismatch undefined elements",
        ar: "تختصر المقارنات المنطقية التقييم حين تختلف الأنواع مع العناصر المفقودة"
      }
    ],
    explanation: {
      en: "Formally, forall x in EmptySet: P(x) is true because falsifying a universal statement requires finding at least one counterexample element.",
      ar: "تكذيب عبارة كلية يتطلب وجود مثال مضاد واحد على الأقل، وهذا مستحيل في المجموعة الخالية."
    }
  },
  {
    id: "V2-DT1-028",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-quantifiers-predicates",
    domain: "Discrete Mathematics",
    topic: "Logic",
    subtopic: "Negating Existential Statements",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "What is the exact logical negation of '∃x (Server(x) ∧ Crashed(x))' ('Some server crashed')?",
      ar: "ما النفي المنطقي الدقيق للعبارة '∃x (Server(x) ∧ Crashed(x))' ('خادم ما قد تعطل')؟"
    },
    correct: {
      en: "Every server did not crash: ∀x (Server(x) -> ¬Crashed(x))",
      ar: "لم يتعطل أي خادم: ∀x (Server(x) -> ¬Crashed(x))"
    },
    distractors: [
      {
        en: "Some server did not crash: ∃x (Server(x) ∧ ¬Crashed(x))",
        ar: "خادم ما لم يتعطل: ∃x (Server(x) ∧ ¬Crashed(x))"
      },
      {
        en: "Every crashed component is not a valid running production server node",
        ar: "كل مكون متعطل ليس خادم إنتاج صالحا قيد التشغيل الفعلي"
      },
      {
        en: "All servers crashed at the same timestamp during system deployment",
        ar: "كل الخوادم تعطلت في اللحظة نفسها أثناء عملية النشر"
      }
    ],
    explanation: {
      en: "De Morgan's Law for quantifiers flips exists to forall and negates the inner predicate: !(exists x P(x)) <=> forall x !P(x).",
      ar: "نفي الوجود يقلبه إلى التعميم الكلي مع نفي المحمول الداخلي لجميع العناصر."
    }
  },
  {
    id: "V2-DT1-029",
    unitId: "unit-dm-propositional-logic",
    sessionId: "sess-dm-quantifiers-predicates",
    domain: "Discrete Mathematics",
    topic: "Logic",
    subtopic: "Nested Quantifier Order",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Over integers, compare A: '∀x ∃y (x + y = 0)' vs B: '∃y ∀x (x + y = 0)'. Which statement is true?",
      ar: "على الأعداد الصحيحة، قارن بين A: '∀x ∃y (x + y = 0)' وB: '∃y ∀x (x + y = 0)'. أي عبارة صحيحة؟"
    },
    correct: {
      en: "Only A is true, because each x chooses its own additive inverse y = -x",
      ar: "A فقط صحيحة لأن لكل x نظيرا جمعيا خاصا y = -x"
    },
    distractors: [
      {
        en: "Both A and B are true because addition over integers obeys commutative symmetry",
        ar: "كلتاهما صحيحتان لأن عملية الجمع على الأعداد الصحيحة إبدالية دائما"
      },
      {
        en: "Only B is true, because zero acts as the single global inverse for all x",
        ar: "B فقط صحيحة لأن الصفر يعمل كنظير عام وحيد لكل الأعداد"
      },
      {
        en: "Neither A nor B is true unless positive natural numbers exclude negative integers",
        ar: "لا شيء صحيح منهما إلا إذا استُبعدت الأعداد السالبة من النطاق"
      }
    ],
    explanation: {
      en: "In A, y may depend on x (pick y = -x); in B, one fixed y must satisfy x + y = 0 for every integer x simultaneously, which is impossible.",
      ar: "في A يتغير y بتغير x، أما B فيشترط وجود عدد ثابت y يلغي كل الأعداد معا."
    }
  },

  // 11. sess-dm-sets-operations (need 2)
  {
    id: "V2-DT1-030",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-sets-operations",
    domain: "Discrete Mathematics",
    topic: "Set Theory",
    subtopic: "Cartesian Product Size",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "If table Users has 4 rows and Roles has 3 rows, how many tuples are in the Cartesian product Users x Roles?",
      ar: "إذا حوى جدول المستخدمين 4 صفوف والأدوار 3 صفوف، فكم صفا في الجداء الديكارتي Users x Roles؟"
    },
    correct: {
      en: "12 ordered pairs (|A| * |B| = 4 * 3)",
      ar: "12 زوجا مرتبا (4 * 3 = 12)"
    },
    distractors: [
      {
        en: "7 unique pairs formed by adding the distinct table row cardinalities",
        ar: "7 أزواج متفردة ناتجة عن جمع أحجام الجدولين المختلفين معا"
      },
      {
        en: "64 subset combinations calculated as the base cardinality raised to rows",
        ar: "64 تركيبة جزئية محسوبة برفع حجم الأساس إلى أس عدد الصفوف"
      },
      {
        en: "1 intersection row representing common identifiers present in both tables",
        ar: "صف تقاطع واحد يمثل المعرفات المشتركة الموجودة في الجدولين"
      }
    ],
    explanation: {
      en: "Every element in Users pairs with every element in Roles, yielding |A| * |B| ordered pairs (just like an unfiltered SQL CROSS JOIN).",
      ar: "الجداء الديكارتي يربط كل عنصر من الأولى بكل عنصر من الثانية، وعدده حاصل الضرب."
    }
  },
  {
    id: "V2-DT1-031",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-sets-operations",
    domain: "Discrete Mathematics",
    topic: "Set Theory",
    subtopic: "Symmetric Difference",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "For A = {1, 2, 3} and B = {3, 4, 5}, what is the symmetric difference A Δ B = (A - B) ∪ (B - A)?",
      ar: "للمجموعتين A = {1, 2, 3} وB = {3, 4, 5}، ما الفرق المتماثل A Δ B = (A - B) ∪ (B - A)؟"
    },
    correct: {
      en: "{1, 2, 4, 5} excluding shared element 3",
      ar: "{1, 2, 4, 5} باستبعاد العنصر المشترك 3"
    },
    distractors: [
      {
        en: "{3} keeping strictly elements occurring inside both input sets together",
        ar: "{3} بالإبقاء حصرا على العناصر الموجودة في المجموعتين معا"
      },
      {
        en: "{1, 2, 3, 4, 5} combining every member without removing overlaps",
        ar: "{1, 2, 3, 4, 5} بجمع كل الأعضاء دون إزالة أي تقاطع مشترك"
      },
      {
        en: "{1, 2} retaining solely the left-hand difference relative to set B",
        ar: "{1, 2} بالاحتفاظ فقط بعناصر المجموعة الأولى غير الموجودة في B"
      }
    ],
    explanation: {
      en: "Symmetric difference keeps items belonging to strictly ONE of A or B (analogous to bitwise XOR on sets).",
      ar: "الفرق المتماثل يضم العناصر المنتمية لإحدى المجموعتين دون الأخرى (مثل XOR)."
    }
  },

  // 12. sess-dm-proof-techniques (need 2)
  {
    id: "V2-DT1-032",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-proof-techniques",
    domain: "Discrete Mathematics",
    topic: "Proof Techniques",
    subtopic: "Loop Invariants",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Which three proof obligations establish algorithm correctness via a Loop Invariant?",
      ar: "ما الالتزامات الثلاثة اللازمة لإثبات صحة الخوارزمية عبر ثابت الحلقة Loop Invariant؟"
    },
    correct: {
      en: "Initialization before loop, Maintenance per step, Termination implies output",
      ar: "التهيئة قبل الحلقة، الصيانة بكل خطوة، والإنهاء يستلزم صحة النتيجة"
    },
    distractors: [
      {
        en: "Benchmarking small inputs, measuring RAM heap peaks, and logging worst-case timings",
        ar: "قياس المدخلات الصغيرة ورصد ذروات الذاكرة وتوثيق أسوأ أزمنة التنفيذ"
      },
      {
        en: "Using global flags, catching exceptions inside loops, and omitting break conditions",
        ar: "استخدام رايات عامة والتقاط الأخطاء داخل الحلقات وإلغاء شروط التوقف"
      },
      {
        en: "Replacing while iterations with recursion without checking termination counters",
        ar: "استبدال حلقات while بالاستدعاء العودي دون فحص عدادات التوقف"
      }
    ],
    explanation: {
      en: "A Loop Invariant acts like induction over iterations: true initially, preserved by each iteration, and yields the postcondition on loop exit.",
      ar: "يعمل ثابت الحلقة كاستقراء: يصح قبل البدء، ويستمر عبر كل دورة، وعند التوقف يعطي النتيجة المطلوبة."
    }
  },
  {
    id: "V2-DT1-033",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-proof-techniques",
    domain: "Discrete Mathematics",
    topic: "Proof Techniques",
    subtopic: "False Induction Trap",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does proving only P(k) -> P(k+1) without checking P(base) still fail completely (e.g., proving 'n = n + 1')?",
      ar: "لماذا يفشل إثبات الخطوة الاستقرائية P(k) -> P(k+1) وحدها دون حالة الأساس P(base)؟"
    },
    correct: {
      en: "An implication P -> Q can be true when P itself is always false",
      ar: "تصح عبارة الاستلزام P -> Q حتى لو كانت P نفسها خاطئة دائما"
    },
    distractors: [
      {
        en: "Mathematical induction applies strictly when domain sizes remain finite and prime",
        ar: "ينطبق الاستقراء الرياضي حصرا حين تكون أحجام النطاق محدودة وأولية"
      },
      {
        en: "Base cases prevent recursive equations from introducing irrational values",
        ar: "تمنع حالات الأساس المعادلات العودية من إنتاج أعداد غير نسبية"
      },
      {
        en: "Strong induction cannot hold unless every integer factor is pre-computed upfront",
        ar: "لا يصح الاستقراء القوي إلا إذا حُسبت عوامل كل عدد مسبقا"
      }
    ],
    explanation: {
      en: "If k = k + 1, adding 1 to both sides proves k + 1 = k + 2 reliably, yet the chain never starts without a true base like 1 = 2.",
      ar: "بدون تثبيت أول حجر دومينو (حالة الأساس) يمكن بناء سلسلة استلزامات لا ترتكز على حقيقة."
    }
  },

  // 13. sess-ll-singly (need 3)
  {
    id: "V2-DT1-034",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-singly",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "Pointer Rewiring Order",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "To insert `newNode` right after `prev` in a Singly Linked List, what breaks if you run `prev.next = newNode` BEFORE `newNode.next = prev.next`?",
      ar: "لإدراج `newNode` بعد `prev` في قائمة أحادية الترابط، ما الذي يتلف إذا كتبت `prev.next = newNode` قبل `newNode.next = prev.next`؟"
    },
    correct: {
      en: "Loses the reference to the rest of the list and forms a self-loop",
      ar: "يفقد المرجع لبقية القائمة وينشئ حلقة ذاتية مفرغة"
    },
    distractors: [
      {
        en: "The newNode automatically appends onto the tail after looping once cleanly",
        ar: "يلتحق newNode تلقائيا بنهاية القائمة بعد دورة بحث واحدة نظيفة"
      },
      {
        en: "Both links synchronize via hardware pointers preserving all subsequent list nodes",
        ar: "تتزامن كلا الرابطتين عبر المؤشرات وتحافظان على كل العقد اللاحقة"
      },
      {
        en: "The head pointer moves backwards deleting the previously inserted node immediately",
        ar: "يتراجع مؤشر الرأس للخلف حاذفا العقدة المدرجة سابقا على الفور"
      }
    ],
    explanation: {
      en: "Overwriting prev.next before saving it drops the tail sub-list and makes newNode.next = newNode; always wire newNode.next = prev.next first.",
      ar: "الكتابة فوق prev.next قبل حفظه تقطع بقية القائمة وتجعل العقدة تشير لنفسها."
    }
  },
  {
    id: "V2-DT1-035",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-singly",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "Fast Slow Two Pointers",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "What time and extra space does Floyd's Tortoise-and-Hare (slow +1, fast +2) cycle check use on an N-node Singly Linked List?",
      ar: "ما التعقيد الزمني والمكاني الإضافي لفحص الحلقة عبر مؤشري البطيء والسريع في قائمة من N عقدة؟"
    },
    correct: {
      en: "O(N) time and strictly O(1) extra space",
      ar: "زمن O(N) ومساحة إضافية O(1) فقط"
    },
    distractors: [
      {
        en: "O(N log N) time and O(log N) recursion stack frames across loops",
        ar: "زمن O(N log N) ومساحة O(log N) لإطارات مكدس الاستدعاءات"
      },
      {
        en: "O(N) time and O(N) hash set space to record every visited pointer address",
        ar: "زمن O(N) ومساحة O(N) لجدول تجزئة يحفظ كل العناوين المزارة"
      },
      {
        en: "O(N^2) time because fast leaps over slow without meeting inside even cycles",
        ar: "زمن O(N^2) لأن السريع يقفز فوق البطيء دون لقاء في الحلقات الزوجية"
      }
    ],
    explanation: {
      en: "Only two pointer variables are allocated (O(1) space); inside a cycle the relative speed of 1 step per turn guarantees collision within O(N) steps.",
      ar: "تحتاج الخوارزمية لمؤشرين فقط (مساحة O(1)) وتضمن الالتقاء في دورة خطية O(N)."
    }
  },
  {
    id: "V2-DT1-036",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-singly",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "In-Place List Reversal",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "During standard iterative 3-pointer reversal (`prev, curr, next`), what value does `prev` hold once `curr` becomes `null`?",
      ar: "أثناء عكس القائمة المترابطة تكراريا بالمؤشرات الثلاثة (`prev, curr, next`)، ماذا يمثل `prev` لحظة وصول `curr` إلى `null`؟"
    },
    correct: {
      en: "The new head of the reversed list",
      ar: "الرأس الجديد للقائمة المعكوسة"
    },
    distractors: [
      {
        en: "The original head node still linked forward to the unchanged list middle",
        ar: "عقدة الرأس القديمة التي لا تزال تشير أماما نحو منتصف القائمة"
      },
      {
        en: "A null sentinel sitting immediately after the previous last node element",
        ar: "مؤشر فارغ null يقع مباشرة بعد العنصر الأخير في القائمة السابقة"
      },
      {
        en: "The midpoint node created when splitting even-length lists into halves",
        ar: "عقدة المنتصف الناتجة عند شطر القوائم زوجية الطول إلى نصفين"
      }
    ],
    explanation: {
      en: "Each iteration flips curr.next = prev then advances prev = curr, curr = next; when curr hits null, prev points to the original tail (now new head).",
      ar: "في كل خطوة يتقدم prev للعقدة المقلوبة للتو، لذا عند بلوغ curr النهاية يكون prev هو الرأس الجديد."
    }
  },

  // 14. sess-ll-doubly-circular (need 3)
  {
    id: "V2-DT1-037",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-doubly-circular",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "LRU Cache Backing",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why does an O(1) LRU Cache pair a HashMap with a Doubly Linked List instead of a Singly Linked List?",
      ar: "لماذا يجمع ذاكرة LRU Cache بين خريطة تجزئة وقائمة مزدوجة الترابط بدل القائمة الأحادية لتحقيق زمن O(1)؟"
    },
    correct: {
      en: "Promoting a cached node needs O(1) unlink via its prev pointer",
      ar: "يتطلب ترقية العقدة فكها بزمن O(1) باستخدام مؤشر prev"
    },
    distractors: [
      {
        en: "Doubly Linked Lists store key hashes directly inside hardware register offsets",
        ar: "تخزن القوائم المزدوجة قيم التجزئة مباشرة داخل إزاحات السجلات"
      },
      {
        en: "Singly Linked Lists fail completely whenever cache key ordering swaps values",
        ar: "تفشل القوائم الأحادية تماما متى تبدل ترتيب مفاتيح الكاش المحفوظة"
      },
      {
        en: "HashMaps cannot store pointer references unless each struct exposes two pointers",
        ar: "تعجز خرائط التجزئة عن حفظ المؤشرات ما لم يحمل الكائن مؤشرين"
      }
    ],
    explanation: {
      en: "A Singly Linked List cannot locate node.prev in O(1) to detach an arbitrary cached entry cleanly; DLL unlink uses node.prev and node.next directly.",
      ar: "القائمة الأحادية تحتاج O(N) لإيجاد العقدة السابقة قبل الحذف أو النقل للأمام، بخلاف المزدوجة."
    }
  },
  {
    id: "V2-DT1-038",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-doubly-circular",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "Circular Sentinel Wiring",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "In a Doubly Linked List with dummy `head` and `tail` sentinels, what pointers are wired when the list is empty?",
      ar: "في قائمة مزدوجة الترابط تستخدم عقدتي حارس وهميتين `head` و`tail`، كيف تُربط المؤشرات عندما تكون القائمة فارغة؟"
    },
    correct: {
      en: "head.next === tail and tail.prev === head",
      ar: "head.next === tail وtail.prev === head"
    },
    distractors: [
      {
        en: "Both head.next and tail.prev remain null requiring null-checks every insert",
        ar: "يبقى كلا المؤشرين فارغين null مما يتطلب فحوصات صفرية بكل إدراج"
      },
      {
        en: "head.next points to itself while tail remains unallocated until element two",
        ar: "يشير head.next لنفسه بينما يظل الحارس tail غير محجوز حتى العنصر الثاني"
      },
      {
        en: "tail.next points forward toward an empty dummy sentinel node on heap",
        ar: "يشير tail.next أماما نحو عقدة حارس ثالثة فارغة في الذاكرة"
      }
    ],
    explanation: {
      en: "Wiring head <-> tail directly eliminates null checks on both boundary insert and arbitrary unlink operations.",
      ar: "الربط المتبادل المباشر بين حارسي البداية والنهاية يلغي حالات الحافة الفارغة في الحذف والإدراج."
    }
  },
  {
    id: "V2-DT1-039",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-doubly-circular",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "Memory Overhead Tradeoff",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "What memory and CPU-cache cost does a Doubly Linked List pay compared to a contiguous array of 32-bit integers?",
      ar: "ما كلفة الذاكرة وذاكرة المخبأ في القائمة المزدوجة مقارنة بمصفوفة متصلة من أعداد 32-بت؟"
    },
    correct: {
      en: "Two extra pointers per node plus cache misses from scattered heap nodes",
      ar: "مؤشران إضافيان لكل عقدة وضعف التوطين المخبئي لتبعثر العقد"
    },
    distractors: [
      {
        en: "Doubly Linked Lists forbid runtime memory reclamation after node unlinking runs",
        ar: "تمنع القوائم المزدوجة استعادة الذاكرة وقت التشغيل بعد فك ارتباط العقد"
      },
      {
        en: "Contiguous arrays waste two extra bytes per number aligning integer boundaries",
        ar: "تهدر المصفوفات المتصلة بايتين إضافيين لكل رقم لمحاذاة حدود الأعداد"
      },
      {
        en: "Linked nodes must always reallocate contiguous doubling blocks upon insertion",
        ar: "تضطر العقد المترابطة دائما لإعادة حجز كتل مضاعفة متصلة عند الإدراج"
      }
    ],
    explanation: {
      en: "On 64-bit CPUs a 4-byte integer inside a DLL node needs 16 bytes for prev+next pointers alone (plus alignment) and causes pointer-chasing cache misses.",
      ar: "في معمارية 64-بت، يكلف المؤشران 16 بايت إضافية لكل عقدة مع فقدان التوطين المتجاور في الكاش."
    }
  },

  // 15. sess-sq-stack-lifo (need 3)
  {
    id: "V2-DT1-040",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-stack-lifo",
    domain: "Data Structures",
    topic: "Stacks",
    subtopic: "Monotonic Stack Pattern",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "In Next Greater Element using a Monotonic Stack (inner `while` loop popping smaller items), why is total time O(N) rather than O(N^2)?",
      ar: "في مسألة 'العنصر الأكبر التالي' باستخدام مكدس رتيب يحوي حلقة `while` داخلية، لماذا يكون الزمن الكلي O(N) لا O(N^2)؟"
    },
    correct: {
      en: "Each element is pushed onto and popped from the stack at most once",
      ar: "كل عنصر يدخل المكدس ويخرج منه مرة واحدة على الأكثر"
    },
    distractors: [
      {
        en: "Because monotonic arrays sort every input sequence beforehand in constant time",
        ar: "لأن المصفوفات الرتيبة تفرز كل مدخلات التتابع مسبقا بزمن ثابت"
      },
      {
        en: "The stack skips scanning negative numbers by bisecting midpoints logarithmically",
        ar: "يتخطى المكدس الأعداد السالبة بتنصيف النطاق لوغاريتميا في كل خطوة"
      },
      {
        en: "The inner while loop executes strictly bounded constant three checks per step",
        ar: "تنفذ حلقة while الداخلية ثلاث مقارنات ثابتة بحد أقصى لكل عنصر"
      }
    ],
    explanation: {
      en: "Even though one iteration may pop multiple items, across the entire N-element pass total pops <= total pushes = N (O(1) amortized per item).",
      ar: "عدد مرات الإخراج الإجمالي عبر كامل المصفوفة لا يتجاوز عدد مرات الإدخال (N)، فالزمن خطي."
    }
  },
  {
    id: "V2-DT1-041",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-stack-lifo",
    domain: "Data Structures",
    topic: "Stacks",
    subtopic: "Postfix Evaluation",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "Evaluating Reverse Polish (Postfix) expression `5 1 2 + 4 * + 3 -` with a Stack produces what result?",
      ar: "ما ناتج تقييم التعبير اللاحق Postfix التالي `5 1 2 + 4 * + 3 -` عبر المكدس؟"
    },
    correct: {
      en: "14, following LIFO operand order ((1 + 2) * 4 + 5 - 3)",
      ar: "14 وفق ترتيب LIFO: ((1 + 2) * 4 + 5 - 3)"
    },
    distractors: [
      {
        en: "22, applying operator precedence rules before flushing pending numbers from left",
        ar: "22 بتطبيق أولوية العمليات قبل تفريغ الأرقام المتبقية من اليسار"
      },
      {
        en: "17, multiplying five and four before subtracting nested parenthesized constants",
        ar: "17 بضرب الخمسة والأربعة قبل طرح الثوابت المجمعة معا"
      },
      {
        en: "8, evaluating right-to-left starting from subtraction three minus four",
        ar: "8 بالتقييم من اليمين إلى اليسار بدءا من طرح الثلاثة والأربعة"
      }
    ],
    explanation: {
      en: "Push 5,1,2 -> '+' computes 3 -> push 4 -> '*' computes 12 -> '+' computes 17 -> push 3 -> '-' computes 17 - 3 = 14.",
      ar: "يُجمع 1+2=3 ثم يُضرب في 4=12 ثم يُضاف إلى 5=17 وأخيرا يُطرح 3 ليصبح 14."
    }
  },
  {
    id: "V2-DT1-042",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-stack-lifo",
    domain: "Data Structures",
    topic: "Stacks & Queues",
    subtopic: "Queue via Two Stacks",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Implementing a FIFO Queue with `inStack` and lazy transfer to `outStack` delivers what amortized dequeue cost?",
      ar: "ما التعقيد المستهلك لإزالة عنصر من طابور مبني بمكدسين (`inStack` و`outStack` بنقل كسول)؟"
    },
    correct: {
      en: "O(1) amortized since each item moves from inStack to outStack once",
      ar: "O(1) مستهلك لأن كل عنصر ينتقل بين المكدسين مرة واحدة فقط"
    },
    distractors: [
      {
        en: "O(N) amortized because both stacks reverse completely after every single dequeue",
        ar: "O(N) مستهلك لأن كلا المكدسين ينعكسان بالكامل بعد كل عملية إزالة"
      },
      {
        en: "O(log N) amortized using alternating stack midpoints during pop flips",
        ar: "O(log N) مستهلك عبر موازنة منتصف المكدسين عند تبديل اتجاه السحب"
      },
      {
        en: "Strict O(1) worst-case on every individual pop without occasional spike latencies",
        ar: "O(1) صارم في أسوأ حالة لكل عملية إزالة فردية بلا أي تذبذب لحظي"
      }
    ],
    explanation: {
      en: "Only when outStack becomes empty do we transfer inStack items; each element undergoes at most 1 in-push, 1 transfer, and 1 out-pop -> O(1) amortized.",
      ar: "النقل يحدث فقط عند فراغ outStack، فيتحرك كل عنصر 3 خطوات ثابتة في عمره، ما يجعل المتوسط O(1)."
    }
  },

  // 16. sess-sq-queue-circular (need 3)
  {
    id: "V2-DT1-043",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-queue-circular",
    domain: "Data Structures",
    topic: "Queues",
    subtopic: "Full vs Empty Disambiguation",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In a Circular Array Queue without an explicit `size` counter, why can `head === tail` be ambiguous?",
      ar: "في الطابور الدائري بمصفوفة دون عداد `size` صريح، لماذا تصبح الحالة `head === tail` غامضة؟"
    },
    correct: {
      en: "Both a completely empty and completely full buffer satisfy head === tail",
      ar: "كل من الطابور الفارغ تماما والممتلئ تماما يحقق تساوي head وtail"
    },
    distractors: [
      {
        en: "Modulo remainder indexing flips negative values when head equals capacity",
        ar: "حساب باقي القسمة يقلب المؤشرات سالبة حين يبلغ الرأس سعة المصفوفة"
      },
      {
        en: "Array elements shift forward implicitly whenever head lands on index zero",
        ar: "تُزاح عناصر المصفوفة للأمام تلقائيا كلما توقف الرأس عند الصفر"
      },
      {
        en: "Circular buffers cannot wrap around index zero more than once per runtime",
        ar: "تعجز المخازن الدائرية عن الالتفاف حول الفهرس صفر أكثر من مرة واحدة"
      }
    ],
    explanation: {
      en: "Without tracking explicit `size` (or leaving 1 unused sentinel slot where full is `(tail + 1) % CAP === head`), 0 items and CAP items collide.",
      ar: "تتطابق نقطتا البداية والنهاية عند الفراغ والامتلاء التام؛ لذا إما نخزن `size` أو نترك خانة فارغة."
    }
  },
  {
    id: "V2-DT1-044",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-queue-circular",
    domain: "Data Structures",
    topic: "Stacks & Queues",
    subtopic: "Array shift BFS Trap",
    difficulty: "easy",
    type: "complexity",
    slotIndex: 2,
    question: {
      en: "Using Python `list.pop(0)` or JS `array.shift()` inside BFS on 100,000 nodes degrades worst-case BFS time to what?",
      ar: "استخدام `pop(0)` في Python أو `shift()` في JS داخل بحث BFS على 100,000 عقدة يحوّل زمن الخوارزمية إلى أي تعقيد؟"
    },
    correct: {
      en: "O(N^2) because every front removal slides all remaining queued entries",
      ar: "O(N^2) لأن كل إزالة من المقدمة تزيح جميع العناصر المنتظرة"
    },
    distractors: [
      {
        en: "O(N log N) because dynamic list shrinking halves backing storage repeatedly",
        ar: "O(N log N) لأن تقليص القائمة الديناميكية ينصف الذاكرة بشكل متكرر"
      },
      {
        en: "O(V + E) unchanged because modern JS engines optimize array.shift to O(1)",
        ar: "O(V + E) دون تغيير لأن محركات JS تجعل shift تعمل في زمن ثابت"
      },
      {
        en: "O(1) per dequeue because FIFO traversal always visits graph levels once",
        ar: "O(1) لكل إزالة لأن البحث بالعُرض يزور مستويات الرسم البياني مرة واحدة"
      }
    ],
    explanation: {
      en: "Removing index 0 in a dynamic contiguous array shifts every remaining queued item left; use collections.deque or a circular ring / head pointer.",
      ar: "الحذف من أول المصفوفة يدفع كل البقية خطوة لليسار مما يرفع الإجمالي للتربيعي؛ استخدم deque أو فهرس رأس."
    }
  },
  {
    id: "V2-DT1-045",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-queue-circular",
    domain: "Data Structures",
    topic: "Queues",
    subtopic: "Deque Sliding Window",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does Sliding Window Maximum require a double-ended Deque rather than a strict single-ended Queue?",
      ar: "لماذا تتطلب مسألة 'أكبر عنصر في نافذة منزلقة' طابورا مزدوج النهايتين Deque بدل الطابور العادي؟"
    },
    correct: {
      en: "Old indices pop from front while weaker candidates pop from back",
      ar: "تُطرد الفهارس المنتهية من الأمام وتُحذف القيم الأضعف من الخلف"
    },
    distractors: [
      {
        en: "Deques maintain elements continuously sorted inside balanced red-black tree nodes",
        ar: "تحافظ طوابير Deque على العناصر مرتبة باستمرار داخل عقد أشجار متوازنة"
      },
      {
        en: "Standard queues forbid pushing new element indices whenever window K stays odd",
        ar: "تمنع الطوابير العادية إدخال فهارس جديدة حين يكون طول النافذة فرديا"
      },
      {
        en: "Front insertions keep running binary searches faster across large negative arrays",
        ar: "الإدراج الأمامي يسرّع عمليات البحث الثنائي المتكررة عبر المصفوفات السالبة"
      }
    ],
    explanation: {
      en: "A monotonic Deque expires stale indices outside the window at the front and prunes smaller shadowed elements at the back in amortized O(1).",
      ar: "الـ Deque الرتيب يحذف الخارج عن النافذة من الأمام والأصغر غير المفيد من الخلف بزمن خطي كلي."
    }
  },

  // 17. sess-ht-functions-load (need 2)
  {
    id: "V2-DT1-046",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-functions-load",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Mutable Hash Keys",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why does Python forbid mutable lists as dictionary keys (raising TypeError: unhashable type)?",
      ar: "لماذا تمنع لغة Python استخدام القوائم القابلة للتعديل كمفاتيح في القاموس `dict`؟"
    },
    correct: {
      en: "Mutating a stored key changes its hash making it unfindable",
      ar: "تعديل المفتاح بعد إدراجه يغير تجزئته فيضيع مكانه في الجدول"
    },
    distractors: [
      {
        en: "Lists store integer indexes which clash with pointer values across RAM buckets",
        ar: "تحتوي القوائم فهارس عددية تتصادم دوما مع عناوين الذاكرة في الجدول"
      },
      {
        en: "Hashing dynamic arrays consumes exponential O(2^N) cycles during every lookup",
        ar: "تجزئة المصفوفات الديناميكية تستهلك زمنا أسيا أثناء كل عملية استعلام"
      },
      {
        en: "Mutable objects cannot compare equal by reference inside heap memory caches",
        ar: "تعجز الكائنات القابلة للتعديل عن المقارنة المرجعية داخل ذاكرة المخبأ"
      }
    ],
    explanation: {
      en: "A key inserted in bucket A cannot be found if mutated later so its new hash points to bucket B; Python requires immutable hashable keys like tuple/str.",
      ar: "تغير قيمة المفتاح يغير دلوه، فتعجز عن استرجاعه بالبحث؛ لذا تُشترط مفاتيح ثابتة كالـ tuple."
    }
  },
  {
    id: "V2-DT1-047",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-functions-load",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "HashDoS Adversarial Input",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "How do modern runtimes prevent HashDoS attackers from forcing all N HTTP query keys into one bucket (O(N^2))?",
      ar: "كيف تمنع بيئات التشغيل الحديثة هجمات HashDoS التي تصمم N مفتاحا متصادما في دلو واحد (O(N^2))؟"
    },
    correct: {
      en: "Mixing a random per-process seed (SipHash) into hash calculations",
      ar: "دمج بذرة عشوائية سرية لكل عملية داخل حساب التجزئة (مثل SipHash)"
    },
    distractors: [
      {
        en: "Switching every hash bucket into static fixed-size sorted integer heaps upfront",
        ar: "تحويل كل دلاء التجزئة إلى أكوام عددية ثابتة الحجم عند الإقلاع"
      },
      {
        en: "Sorting incoming HTTP keys alphabetically before computing bucket array modulo",
        ar: "فرز مفاتيح HTTP أبجديا مسبقا قبل حساب باقي القسمة على السعة"
      },
      {
        en: "Rejecting strings containing underscores whenever load factor stays below 0.5",
        ar: "رفض أي نص يحوي شرطة سفلية عندما يكون معامل الامتلاء دون النصف"
      }
    ],
    explanation: {
      en: "Without per-process hash randomization, attackers precompute keys colliding modulo M; randomizing SipHash seeds foils offline collision crafting.",
      ar: "البذرة العشوائية (Hash Seed) تمنع المهاجم من التنبؤ بالمفاتيح التي تتصادم داخل نفس الدلو."
    }
  },

  // 18. sess-ht-chaining (need 3)
  {
    id: "V2-DT1-048",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Java HashMap Treeification",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why does Java 8+ `HashMap` convert a long bucket Linked List (>8 entries) into a Red-Black Tree?",
      ar: "لماذا تحوّل `HashMap` في Java 8+ سلسلة الدلو الطويلة (>8 عناصر) إلى شجرة أحمر-أسود؟"
    },
    correct: {
      en: "Caps worst-case colliding bucket lookups cleanly at O(log K)",
      ar: "لضبط أسوأ زمن بحث داخل الدلو المتصادم عند O(log K)"
    },
    distractors: [
      {
        en: "To let HashMap iterate keys strictly sorted in lexicographical global order",
        ar: "لتمكين HashMap من استعراض جميع المفاتيح مرتبة أبجديا بشكل شامل"
      },
      {
        en: "Because Red-Black Trees consume strictly zero heap pointer overhead per entry",
        ar: "لأن أشجار أحمر-أسود تستهلك صفرا من المساحة الإضافية لمؤشرات الذاكرة"
      },
      {
        en: "So delete operations bypass checking equals() across matching bucket hash codes",
        ar: "كي تتخطى عمليات الحذف فحص المساواة equals() عند تطابق قيم التجزئة"
      }
    ],
    explanation: {
      en: "Even under poor hash dispersion or targeted collisions, scanning a balanced tree takes O(log K) instead of linear O(K).",
      ar: "يحمي هذا التحويل الجدول من تدهور البحث داخل الدلو المتخم من خطي O(K) إلى لوغاريتمي O(log K)."
    }
  },
  {
    id: "V2-DT1-049",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Prime vs Power-of-2 Modulo",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When bucket capacity M = 2^k, what risk occurs if raw weak hashes use simple `hash & (M - 1)` without bit-mixing?",
      ar: "عندما تكون السعة M = 2^k، ما الخطر إذا استُخدمت دالة تجزئة ضعيفة مع القناع `hash & (M - 1)` دون خلط البتات؟"
    },
    correct: {
      en: "Only the lowest k bits determine placement so high-bit differences collapse",
      ar: "تُحدد البتات الدنيا فقط المكان فتُهمل اختلافات البتات العليا تماما"
    },
    distractors: [
      {
        en: "Bitwise AND shifts negative hash integers out of array memory bounds instantly",
        ar: "يدفع المعامل المنطقي & القيم السالبة فورا خارج حدود مصفوفة الجدول"
      },
      {
        en: "Power-of-two tables prohibit shrinking array buckets during dynamic rehash cycles",
        ar: "تمنع جداول قوى الاثنين تقليص سعة الدلاء أثناء دورات إعادة التجزئة"
      },
      {
        en: "Separate chaining fails unless every prime table bucket reserves one tomb slot",
        ar: "يفشل التسلسل المنفصل ما لم يحجز كل دلو أولي خانة شبح واحدة"
      }
    ],
    explanation: {
      en: "`x & (2^k - 1)` discards all bits above position k, so aligned pointers (`...000`) or patterned keys cluster severely unless high bits are folded down via XOR.",
      ar: "القناع الثنائي يأخذ فقط البتات السفلى ويسقط العليا، ما يسبب تكدسا ما لم تُخلط البتات العليا."
    }
  },
  {
    id: "V2-DT1-050",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Simple Uniform Hashing",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Under Separate Chaining with alpha = N/M ~ 1, why is unsuccessful lookup slightly slower on average than successful lookup?",
      ar: "في التسلسل المنفصل عند معامل امتلاء alpha = N/M ~ 1، لماذا يكون البحث الفاشل أبطأ قليلا في المتوسط من الناجح؟"
    },
    correct: {
      en: "Unsuccessful search scans the entire bucket chain while hits stop mid-chain",
      ar: "يفحص البحث الفاشل السلسلة كلها بينما يتوقف الناجح فور العثور على المفتاح"
    },
    distractors: [
      {
        en: "Missing lookups trigger an immediate array rehash across every hash table bucket",
        ar: "يطلق البحث الفاشل إعادة تجزئة فورية شاملة لجميع دلاء جدول التجزئة"
      },
      {
        en: "Failed queries recompute cryptographic SHA digests three times before returning",
        ar: "تعيد الاستعلامات الفاشلة حساب تجزئة SHA التشفيرية ثلاث مرات قبل الإرجاع"
      },
      {
        en: "Unsuccessful searches always walk adjacent tombstones inside neighboring chained lists",
        ar: "يسير البحث الفاشل دوما فوق الشواهد المجاورة داخل سلاسل الدلاء المترابطة"
      }
    ],
    explanation: {
      en: "A miss traverses all alpha elements in the chain before confirming absence, whereas a hit stops roughly halfway (1 + alpha/2 vs 1 + alpha).",
      ar: "البحث غير الموجود يقطع السلسلة للنهاية، لكنه يظل O(1) متوقعا ما دام معامل الامتلاء ثابتا."
    }
  },

  // 19. sess-ht-open-addressing (need 3)
  {
    id: "V2-DT1-051",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Linear Probing Tombstone Bug",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "In Linear Probing, keys A and B collided at slot 3 so B landed at slot 4. What breaks if deleting A simply marks slot 3 as EMPTY?",
      ar: "في الاستكشاف الخطي، تصادم A وB في الخانة 3 فاستقر B في 4. ما العطل عند حذف A وترك 3 فارغة EMPTY؟"
    },
    correct: {
      en: "Looking up B stops at empty slot 3 and falsely reports missing",
      ar: "يتوقف البحث عن B عند 3 الفارغة ويخبرك خطأ بعدم وجوده"
    },
    distractors: [
      {
        en: "Inserting any third key later overwrites slot 4 corrupting key B silently",
        ar: "إدراج أي مفتاح ثالث لاحقا يكتب فوق الخانة 4 مفسدا B بصمت"
      },
      {
        en: "The linear probe automatically wraps backwards deleting B as an orphan entry",
        ar: "يعود الاستكشاف للخلف تلقائيا حاذفا B باعتباره عنصرا يتيما في الجدول"
      },
      {
        en: "Array boundaries trigger an overflow trap even when half the slots remain unused",
        ar: "تطلق حدود المصفوفة استثناء طفح رغم بقاء نصف الخانات غير مستعمل"
      }
    ],
    explanation: {
      en: "Probing terminates on an EMPTY slot; deleting A must leave a TOMBSTONE (or backward-shift following entries) so search continues to slot 4.",
      ar: "يتوقف الاستكشاف عند أول خانة EMPTY؛ لذا يجب وضع شاهد Tombstone أو إزاحة العناصر اللاحقة."
    }
  },
  {
    id: "V2-DT1-052",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Tombstone Reclaim",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "In Open Addressing, what happens after heavy insert/delete churn fills the array with TOMBSTONE markers even with low live count?",
      ar: "في العنونة المفتوحة، ماذا يحدث إذا ملأت علامات Tombstone المصفوفة بعد حذف وإدراج متكرر رغم قلة العناصر الحية؟"
    },
    correct: {
      en: "Probe chains stretch near O(N) forcing rehash to clear tombstones",
      ar: "تطول سلاسل البحث قرابة O(N) مما يستدعي إعادة تجزئة لتنظيف الشواهد"
    },
    distractors: [
      {
        en: "Tombstones convert automatically into doubly linked lists saving array rehashes",
        ar: "تتحول الشواهد تلقائيا لقوائم مزدوجة الترابط مما يغني عن إعادة التجزئة"
      },
      {
        en: "Lookups skip tombstone regions in O(1) directly using hardware branch prediction",
        ar: "تقفز عمليات البحث فوق الشواهد بزمن O(1) مباشرة عبر متنبئ التفرع بالمعالج"
      },
      {
        en: "Old tombstones overwrite valid entries whenever two keys collide at index zero",
        ar: "تمحو الشواهد القديمة عناصر صالحة كلما تصادم مفتاحان عند الفهرس صفر"
      }
    ],
    explanation: {
      en: "Searches cannot stop on tombstones, only EMPTY; counting tombstones toward effective load triggers rehash cleanup (or backward-shift deletion eliminates them).",
      ar: "الشواهد لا توقف البحث كالخانات الفارغة، فإذا كثرت وجبت إعادة البناء (أو استخدام الإزاحة الخلفية عند الحذف)."
    }
  },
  {
    id: "V2-DT1-053",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Primary vs Secondary Clustering",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does Double Hashing beat Quadratic Probing when mitigating collision clustering?",
      ar: "كيف يتفوق التجزئة المزدوجة Double Hashing على الاستكشاف التربيعي في تقليل التكتل؟"
    },
    correct: {
      en: "Keys hashing to the same slot use distinct key-dependent stride steps",
      ar: "المفاتيح المتصادمة تسلك خطوات قفز مختلفة تعتمد على المفتاح نفسه"
    },
    distractors: [
      {
        en: "Double Hashing splits colliding keys into external linked buckets outside RAM",
        ar: "يفصل التجزئة المزدوجة المفاتيح المتصادمة في دلاء مرتبطة خارج المصفوفة"
      },
      {
        en: "Double Hashing stays completely immune to table resize even past 99% fill",
        ar: "يبقى التجزئة المزدوجة منيعا تماما ضد إعادة التحجيم حتى عند امتلاء 99%"
      },
      {
        en: "Quadratic Probing never checks slot zero whereas Double Hashing starts at zero",
        ar: "لا يفحص الاستكشاف التربيعي الخانة صفر أبدا بينما يبدأ المزدوج من الصفر"
      }
    ],
    explanation: {
      en: "Quadratic probing eliminates primary clustering yet identical initial slots still follow the exact same +i^2 offsets (secondary clustering), which Double Hashing breaks.",
      ar: "في التربيعي يتبع المتصادمان المسار نفسه (+i^2)، أما المزدوج فيخصص خطوة مختلفة لكل مفتاح via h2(k)."
    }
  },

  // 20. sess-gr-representations (need 3)
  {
    id: "V2-DT1-054",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Operation Complexity Table",
    difficulty: "medium",
    type: "complexity",
    slotIndex: 2,
    question: {
      en: "Compare listing all neighbors of vertex u (degree d) in an Adjacency Matrix vs an Adjacency List:",
      ar: "قارن زمن استعراض جميع جيران العقدة u (درجتها d) بين مصفوفة التجاور وقائمة التجاور:"
    },
    correct: {
      en: "Matrix takes O(V) checking every node; List takes O(d)",
      ar: "المصفوفة تستغرق O(V) لفحص الكل، والقائمة O(d) لعدد الجيران فقط"
    },
    distractors: [
      {
        en: "Matrix scans neighbors in O(d) while List walks all edges in O(E)",
        ar: "تمسح المصفوفة الجيران في O(d) بينما تمشي القائمة على كل الحواف في O(E)"
      },
      {
        en: "Both representations require O(1) time to iterate every edge leaving vertex u",
        ar: "يستغرق كلا التمثيلين زمنا ثابتا O(1) للمرور على كل جيران العقدة"
      },
      {
        en: "List checks single-edge existence (u, v) in O(1) faster than Matrix O(V)",
        ar: "تفحص القائمة وجود حافة مفردة (u, v) في O(1) أسرع من المصفوفة O(V)"
      }
    ],
    explanation: {
      en: "An Adjacency Matrix scans the entire row of V entries regardless of degree, whereas an Adjacency List stores only u's d neighbors.",
      ar: "في المصفوفة تفحص الصف كاملا بطول V حتى لو لم يكن للعقدة سوى جار واحد."
    }
  },
  {
    id: "V2-DT1-055",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Undirected Edge Storage",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In an undirected Adjacency List of V vertices and E edges, how many total neighbor entries are stored across all lists?",
      ar: "في قائمة تجاور لرسم غير موجه يحوي V عقدة وE حافة، ما مجموع العناصر المخزنة في كل القوائم؟"
    },
    correct: {
      en: "2E entries (each edge adds endpoints symmetrically in both lists)",
      ar: "2E عنصرا لأن كل حافة تسجل في قائمتي طرفيها"
    },
    distractors: [
      {
        en: "V * E entries duplicating edges inside every intermediate graph node",
        ar: "V * E عنصرا بتكرار الحواف داخل كل عقدة وسيطة في الرسم"
      },
      {
        en: "Strictly E entries because undirected graphs suppress reverse neighbor links",
        ar: "E عنصرا فقط لأن الرسوم غير الموجهة تكتم روابط الجوار العكسية"
      },
      {
        en: "V^2 - E entries padding disconnected vertices with sentinel zeroes",
        ar: "V^2 - E عنصرا لحشو العقد غير المتصلة بأصفار حارسة"
      }
    ],
    explanation: {
      en: "By the Handshaking Lemma, the sum of all degrees equals 2|E|, giving total O(V + E) memory footprint.",
      ar: "مجموع درجات جميع الرؤوس يساوي ضعف عدد الحواف 2|E|، ما يحقق تعقيد مساحة O(V + E)."
    }
  },
  {
    id: "V2-DT1-056",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Sparse CSR Layout",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why do huge billion-edge graph engines often store Adjacency Lists in Compressed Sparse Row (CSR) flat arrays instead of linked vectors?",
      ar: "لماذا تخزن محركات الرسوم المليارية قوائم التجاور في مصفوفات CSR المسطحة بدل متجهات متفرقة؟"
    },
    correct: {
      en: "Contiguous slices eliminate pointer overhead and exploit CPU cache streaming",
      ar: "تزيل الشرائح المتلاصقة هدر المؤشرات وتستفيد من القراءة المتتابعة للكاش"
    },
    distractors: [
      {
        en: "CSR compresses arbitrary directed graphs down to O(1) total storage space",
        ar: "يضغط CSR الرسوم الموجهة الكبيرة إلى مساحة تخزين إجمالية ثابتة O(1)"
      },
      {
        en: "Vector arrays forbid more than two edges per vertex on 64-bit hardware",
        ar: "تمنع مصفوفات المتجهات وجود أكثر من حافتين للعقدة في معالجات 64-بت"
      },
      {
        en: "CSR simplifies random live edge deletions to strict O(1) without rebuilding",
        ar: "يسهّل CSR حذف الحواف الحية العشوائية في O(1) دون إعادة بناء"
      }
    ],
    explanation: {
      en: "CSR flattens all neighbor IDs into one contiguous `edges` array indexed by `offset[u]..offset[u+1]`, great for static read speed (bad for dynamic edge inserts).",
      ar: "يدمج CSR جميع الجيران في مصفوفة متصلة واحدة لرفع سرعة القراءة وإزالة تشتت الـ heap."
    }
  },

  // 21. sess-gr-trees-bipartite (need 3)
  {
    id: "V2-DT1-057",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "BFS 2-Coloring Bipartite",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "During BFS 2-coloring starting from color 0, when do you conclude the undirected graph is NOT Bipartite?",
      ar: "أثناء تلوين الرسم البياني ثنائيا (0 و1) باستخدام BFS، متى تحسم أن الرسم ليس ثنائي التجزئة؟"
    },
    correct: {
      en: "When an edge connects two already-visited vertices holding identical color",
      ar: "عند وجود حافة تصل عقدتين مزارتين تحملان اللون نفسه"
    },
    distractors: [
      {
        en: "When BFS discovers any back-edge connecting two nodes across even-length cycles",
        ar: "عند اكتشاف أي حافة تصل عقدتين ضمن دورة زوجية الطول في الرسم"
      },
      {
        en: "Whenever the undirected graph splits into two disconnected component clusters",
        ar: "كلما انقسم الرسم غير الموجه إلى مكونين منفصلين غير متصلين"
      },
      {
        en: "Whenever total graph edge count exceeds vertex count V by one edge",
        ar: "كلما زاد إجمالي عدد الحواف عن عدد العقد V بحافة واحدة"
      }
    ],
    explanation: {
      en: "A same-color neighbor proves an odd-length cycle exists, making valid 2-coloring impossible; remember to run BFS across all unvisited components.",
      ar: "تطابق لون الجار يكشف عن دورة فردية الطول تمنع التلوين الثنائي."
    }
  },
  {
    id: "V2-DT1-058",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Tree Property Pitfall",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "An undirected graph has V = 10 vertices and E = 9 edges, yet IS NOT a Tree. How is this possible?",
      ar: "رسم غير موجه له V = 10 عقد وE = 9 حواف ولكنه ليس شجرة. كيف يحدث ذلك؟"
    },
    correct: {
      en: "It contains a cycle in one component leaving another vertex isolated",
      ar: "يحوي دورة في أحد المكونات بينما تبقى عقدة أخرى معزولة غير متصلة"
    },
    distractors: [
      {
        en: "Any graph satisfying E = V - 1 automatically forms a connected spanning tree",
        ar: "أي رسم يحقق E = V - 1 يشكل تلقائيا شجرة متصلة بالضرورة"
      },
      {
        en: "Self-loop free graphs with nine edges never allow cycles on ten nodes",
        ar: "الرسوم الخالية من الحلقات الذاتية بتسع حواف تستحيل فيها الدورات بعشر عقد"
      },
      {
        en: "It only fails if vertex degree one leaves appear on odd-numbered components",
        ar: "يفشل فقط إذا ظهرت أوراق بدرجة واحد داخل المكونات الفردية"
      }
    ],
    explanation: {
      en: "Treehood requires TWO of the three properties (Connected, Acyclic, E = V - 1). E = V - 1 alone fails if a disconnected triangle steals an edge from an isolated node.",
      ar: "الشرط العددي E = V - 1 وحده لا يكفي؛ يلزم معها الاتصال أو خلو الرسم من الدورات."
    }
  },
  {
    id: "V2-DT1-059",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Every Tree is Bipartite",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Is every non-empty Tree guaranteed to be Bipartite (2-colorable), and why?",
      ar: "هل كل شجرة غير فارغة مضمونة أن تكون ثنائية التجزئة (تقبل التلوين بلونين)، ولماذا؟"
    },
    correct: {
      en: "Yes, trees are acyclic so coloring by depth % 2 works always",
      ar: "نعم، لأن الأشجار خالية من الدورات ويمكن تلوينها حسب زوجية العمق"
    },
    distractors: [
      {
        en: "No, balanced binary trees with odd leaf depth require three distinct colors",
        ar: "لا، فالأشجار الثنائية ذات العمق الفردي تحتاج ثلاثة ألوان متميزة"
      },
      {
        en: "Only trees whose total vertices V divide evenly by two stay bipartite",
        ar: "فقط الأشجار التي يقبل عدد عقدها V القسمة على اثنين تبقى ثنائية"
      },
      {
        en: "No, star graphs with one center node connected to five leaves fail 2-coloring",
        ar: "لا، الرسوم النجمية بمركز واحد متصل بخمس أوراق تفشل في التلوين الثنائي"
      }
    ],
    explanation: {
      en: "Trees have zero cycles (therefore zero odd cycles!), so BFS/DFS coloring depth % 2 assigns opposite colors across every parent-child edge.",
      ar: "غياب الدورات (وخاصة الفردية) يجعل تلوين كل مستوى بعكس مستوى أبيه ممكنا دائما."
    }
  },

  // 22. sess-cmp-asymptotic (need 2)
  {
    id: "V2-DT1-060",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-asymptotic",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Harmonic Series Loop",
    difficulty: "hard",
    type: "code-trace",
    codeLanguage: "cpp",
    codeSnippet: "for (int i = 1; i <= n; i++)\n  for (int j = i; j <= n; j += i)\n    sum++;",
    slotIndex: 3,
    question: {
      en: "What is the exact tight Big-O time complexity of this classic sieve-like divisor nested loop?",
      ar: "ما التعقيد الزمني الدقيق لهذه الحلقة المتداخلة الشبيهة بالغربال الحسابي؟"
    },
    correct: {
      en: "O(N log N) via the harmonic sum N*(1 + 1/2 + 1/3 + ...)",
      ar: "O(N log N) وفق المتسلسلة التوافقية N*(1 + 1/2 + 1/3 + ...)"
    },
    distractors: [
      {
        en: "O(N^2) because two nested for loops multiply bounds identically every time",
        ar: "O(N^2) لأن أي حلقتين متداخلتين تضربان الحدود معا في كل الحالات"
      },
      {
        en: "O(N * sqrt(N)) matching naive single-integer trial factorization bounds",
        ar: "O(N * sqrt(N)) مثل كلفة تحليل كل عدد على حدة بالقسمة التجريبية"
      },
      {
        en: "O(N log log N) achieved only when i steps exclusively across odd integers",
        ar: "O(N log log N) المتحقق فقط عندما تقفز i حصرا عبر الأعداد الفردية"
      }
    ],
    explanation: {
      en: "Inner loop runs floor(N/i) times for each i; summing N/1 + N/2 + ... + N/N = N * H_N ~ O(N log N), NOT O(N^2).",
      ar: "مجموع التكرارات هو N/1 + N/2 + ... + N/N وهو المتسلسلة التوافقية المقاربة لـ O(N log N)."
    }
  },
  {
    id: "V2-DT1-061",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-asymptotic",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Big-O vs Big-Omega vs Big-Theta",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Is `f(n) = 3n` correctly described as `O(n^2)`, and how does `Theta(n)` differ cleanly?",
      ar: "هل يصح وصف `f(n) = 3n` بأنها `O(n^2)`، وكيف يختلف ذلك عن `Theta(n)`؟"
    },
    correct: {
      en: "Yes, O is an upper bound while Theta is tight both above and below",
      ar: "نعم، فـ O حد علوي فقط بينما Theta حد محكم من الأعلى والأسفل"
    },
    distractors: [
      {
        en: "No, Big-O forbids stating any loose bound higher than tight growth",
        ar: "لا، يمنع Big-O كتابة أي حد أعلى أوسع من النمو الفعلي المحكم"
      },
      {
        en: "Big-Omega measures worst-case runtime exclusively while Big-O checks best-case",
        ar: "تقيس Big-Omega أسوأ حالة حصرا بينما تفحص Big-O أفضل حالة فقط"
      },
      {
        en: "Theta applies solely to recursive exponential functions ignoring polynomial terms",
        ar: "ينطبق Theta حصرا على الدوال الأسية متجاهلا الحدود كثيرة الحدود"
      }
    ],
    explanation: {
      en: "Big-O gives an upper ceiling (<= c*g(n)); 3n <= n^2 so O(n^2) is mathematically true though loose, whereas Theta(n) pins both upper and lower growth.",
      ar: "O حد علوي (كأن تقول أقل من مليار دولار)، بينما Theta يثبت السقف والأرضية معا."
    }
  },

  // 23. sess-cmp-amortized-master (need 3)
  {
    id: "V2-DT1-062",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Additive Array Growth Cost",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "If a dynamic array resizes by adding a constant `+100` slots instead of doubling (`x2`), what does appending N items take total?",
      ar: "إذا زادت المصفوفة الديناميكية سعتها بمقدار ثابت `+100` خانة عند الامتلاء بدل المضاعفة، فما إجمالي زمن إضافة N عنصرا؟"
    },
    correct: {
      en: "O(N^2) total (O(N) amortized per push)",
      ar: "O(N^2) إجمالا (أي O(N) مستهلك لكل إضافة)"
    },
    distractors: [
      {
        en: "O(N) total because fixed increments eliminate unused geometric RAM waste cleanly",
        ar: "O(N) إجمالا لأن الزيادات الثابتة تلغي إهدار الذاكرة الهندسي بنظافة"
      },
      {
        en: "O(N log N) total because resize pauses grow logarithmically per linear pass",
        ar: "O(N log N) إجمالا لأن فترات التوقف تنمو لوغاريتميا مع التمرير الخطي"
      },
      {
        en: "O(1) worst-case because realloc extends current OS pages strictly in place",
        ar: "O(1) أسوأ حالة لأن realloc يمدد الصفحات الحالية في مكانها دائما"
      }
    ],
    explanation: {
      en: "Resizing copies 100 + 200 + 300 + ... + N = ~N^2 / 200 elements -> Theta(N^2) total, proving why geometric scaling (1.5x or 2x) is essential for O(1) amortized append.",
      ar: "نسخ متتالية بحجم 100+200+...+N يساوي مجموعا حسابيا تربيعيا، على عكس المتوالية الهندسية 2x."
    }
  },
  {
    id: "V2-DT1-063",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Master Theorem Case 1",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "According to Master Theorem, what is the asymptotic bound of `T(N) = 4 * T(N/2) + O(N)`?",
      ar: "بحسب نظرية الماستر، ما الحد المقارب للعلاقة العودية `T(N) = 4 * T(N/2) + O(N)`؟"
    },
    correct: {
      en: "Theta(N^2), dominated by leaf count N^(log_2 4)",
      ar: "Theta(N^2) لأن أوراق الشجرة تهيمن بـ N^(log_2 4)"
    },
    distractors: [
      {
        en: "Theta(N log N), matching Merge Sort where recursion branches match sub-work",
        ar: "Theta(N log N) مماثل لفرز الدمج لتساوي تكلفة التفرع مع العمل الفرعي"
      },
      {
        en: "Theta(N), because linear O(N) root combining work suppresses subproblem tree leaves",
        ar: "Theta(N) لأن الدمج الخطي في الجذر يهيمن على أوراق شجرة العودية"
      },
      {
        en: "Theta(N^2 log N), since four branches multiply linear scanning depth evenly",
        ar: "Theta(N^2 log N) لأن أربعة فروع تضرب العمق اللوغاريتمي بالتكلفة التربيعية"
      }
    ],
    explanation: {
      en: "Here a = 4, b = 2, so N^(log_b a) = N^2 dominates f(n) = O(N) polynomially -> Case 1 yields Theta(N^2).",
      ar: "الحالة الأولى في Master Theorem لأن كلفة الأوراق N^2 أكبر كثيرًا من كلفة المستوى الواحد N."
    }
  },
  {
    id: "V2-DT1-064",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Shrinking Hysteresis",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "When shrinking a dynamic array after pops, why wait until size drops to CAP / 4 (halving CAP to CAP / 2) rather than shrinking right at CAP / 2?",
      ar: "عند تقليص المصفوفة الديناميكية، لماذا ننتظر هبوط الحجم إلى CAP / 4 بدل التقليص فورا عند CAP / 2؟"
    },
    correct: {
      en: "Prevents push/pop ping-pong thrashing on the exact boundary",
      ar: "لمنع اهتزاز التوسيع والتقليص المتكرر عند التذبذب حول الحد"
    },
    distractors: [
      {
        en: "Integer division prevents computing half arrays reliably on odd memory sizes",
        ar: "القسمة الصحيحة تمنع حساب أنصاف المصفوفات على أحجام الذاكرة الفردية"
      },
      {
        en: "Doubling and quartering ensures zero heap fragmentation inside stack allocators",
        ar: "يضمن التضاعف والتربيع انعدام التجزؤ تماما داخل مخصص المكدس"
      },
      {
        en: "Halving at half-capacity loses copied data whenever pointers align at 4 bytes",
        ar: "التنصيف عند النصف يفقد بيانات منسوخة إذا تحاذت المؤشرات على 4 بايتات"
      }
    ],
    explanation: {
      en: "Shrinking at 50% capacity puts the array right next to the 100% double boundary; alternating push-pop triggers O(N) resize thrashing every step.",
      ar: "التقليص عند 50% يجعل سعة المصفوفة ممتلئة فورا بعد التقليص؛ الانتظار للربع يعطي هامش أمان."
    }
  },

  // 24. sess-bs-lower-upper (need 2)
  {
    id: "V2-DT1-065",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search",
    subtopic: "Counting Occurrences Formula",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Given a sorted array A, how do you count exact occurrences of value x in O(log N)?",
      ar: "في مصفوفة مرتبة A، كيف تحسب عدد مرات تكرار القيمة x بالضبط في زمن O(log N)؟"
    },
    correct: {
      en: "upper_bound(A, x) - lower_bound(A, x)",
      ar: "upper_bound(A, x) - lower_bound(A, x)"
    },
    distractors: [
      {
        en: "Find one matching mid index via standard binary search then loop outward",
        ar: "إيجاد فهرس mid واحد بالبحث الثنائي ثم المسح الخطي يمينا ويسارا"
      },
      {
        en: "upper_bound(A, x) + lower_bound(A, x) divided cleanly by two",
        ar: "مجموع upper_bound(A, x) وlower_bound(A, x) مقسوما على اثنين"
      },
      {
        en: "upper_bound(A, x) - lower_bound(A, x) + 1 regardless of absence",
        ar: "upper_bound(A, x) - lower_bound(A, x) + 1 حتى عند غياب العنصر"
      }
    ],
    explanation: {
      en: "Half-open [lower_bound, upper_bound) spans exact indices equal to x; its length is simply hi - lo (even 0 when x is absent). Scanning outward degrades to O(N) on all-duplicates.",
      ar: "الفارق بين أول فهرس أكبر من x وأول فهرس يساويه أو يكبره يعطي العدد بالضبط (وصفر إذا غاب)."
    }
  },
  {
    id: "V2-DT1-066",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Inclusive vs Half-Open Infinite Loop",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "cpp",
    codeSnippet: "int lo = 0, hi = n - 1;\nwhile (lo < hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (check(mid)) lo = mid;\n  else hi = mid - 1;\n}",
    slotIndex: 2,
    question: {
      en: "Why can this 'find LAST true check(mid)' binary search loop forever when `lo = 4` and `hi = 5` with `check(4) == true`?",
      ar: "لماذا قد يدخل كود 'البحث عن آخر true' هذا في حلقة لا نهائية عندما `lo = 4` و`hi = 5` و`check(4) == true`؟"
    },
    correct: {
      en: "Floor division gives mid = 4 so lo = mid leaves [4, 5] unchanged",
      ar: "القسمة الصغرى تعطي mid = 4 فيبقى النطاق [4, 5] ثابتا للأبد"
    },
    distractors: [
      {
        en: "Subtraction inside lo + (hi - lo) / 2 causes signed integer wraparound at five",
        ar: "الطرح داخل lo + (hi - lo) / 2 يسبب التفافا صحيحا عند الرقم خمسة"
      },
      {
        en: "Strict inequality lo < hi terminates prematurely right before checking hi",
        ar: "الشرط الصارم lo < hi ينهي الحلقة مبكرا قبل فحص قيمة hi"
      },
      {
        en: "Else branch updating hi = mid - 1 drops valid true elements near lo = 0",
        ar: "تحديث else بـ hi = mid - 1 يحذف عناصر صحيحة صالحة قرب الصفر"
      }
    ],
    explanation: {
      en: "When keeping lo = mid on a 2-element interval [lo, lo+1], floor mid = lo repeats endlessly unless using ceiling midpoint `lo + (hi - lo + 1) / 2`.",
      ar: "عند إبقاء lo = mid نحتاج سقف المنتصف (hi - lo + 1)/2 وإلا سيثبت mid على lo للأبد."
    }
  },

  // 25. sess-bs-variants (need 2)
  {
    id: "V2-DT1-067",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-variants",
    domain: "Algorithms",
    topic: "Searching",
    subtopic: "Rotated Array Duplicates Trap",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "In searching a Rotated Sorted Array WITH duplicates like `[2, 2, 2, 3, 2, 2]`, why can standard rotated binary search break down to O(N)?",
      ar: "في البحث داخل مصفوفة مدورة تحوي تكرارات مثل `[2, 2, 2, 3, 2, 2]`، لماذا قد يتدهور الزمن إلى O(N)؟"
    },
    correct: {
      en: "When nums[lo] == nums[mid] == nums[hi], neither half is provably sorted",
      ar: "عند تساوي nums[lo] وmid وhi يتعذر معرفة النصف المرتب فنتقدم خطوة خطوة"
    },
    distractors: [
      {
        en: "Duplicate entries prevent computing midpoint offsets inside contiguous RAM arrays",
        ar: "تمنع العناصر المكررة حساب فهرس المنتصف في المصفوفات المتصلة"
      },
      {
        en: "Rotated arrays containing repeats require hashing every value into sorted buckets",
        ar: "تتطلب المصفوفات المدورة المكررة تجزئة كل قيمة داخل دلاء مرتبة"
      },
      {
        en: "Strict target inequalities flip sign whenever rotation wraps across zero index",
        ar: "تنعكس علامات المتباينات كلما التفت المصفوفة المدورة حول الفهرس صفر"
      }
    ],
    explanation: {
      en: "Comparing `[1, 0, 1, 1, 1]` vs `[1, 1, 1, 0, 1]` shows identical lo/mid/hi = 1, forcing `lo++; hi--;` shrinkage which hits O(N) worst-case.",
      ar: "تطابق الأطراف مع المنتصف يمنع الجزم بأي نصف يضم الانكسار، فيضطر لتقليص الأطراف تدريجيا."
    }
  },
  {
    id: "V2-DT1-068",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-variants",
    domain: "Algorithms",
    topic: "Searching",
    subtopic: "Peak Element Binary Search",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How can Binary Search locate a local Peak element (`nums[i] > neighbors`) in O(log N) on an UNSORTED array?",
      ar: "كيف يجد البحث الثنائي 'قمة محلية' (`nums[i] > الجيران`) في O(log N) رغم أن المصفوفة غير مرتبة؟"
    },
    correct: {
      en: "Compare mid with mid + 1 and step uphill toward the rising slope",
      ar: "قارن mid مع mid + 1 واتجه نحو الميل الصاعد المضمون"
    },
    distractors: [
      {
        en: "Partition elements around random pivots before applying local two-pointer checks",
        ar: "تقسيم العناصر حول محور عشوائي قبل فحص المؤشرين محليا"
      },
      {
        en: "Sort index pairs upfront so maximum slopes sit strictly inside the middle",
        ar: "فرز أزواج الفهارس أولا لتستقر القمم العظمى دوما في المنتصف"
      },
      {
        en: "Check even indices globally first before checking odd indices in O(N)",
        ar: "فحص الفهارس الزوجية أولا ثم الفردية بزمن خطي منتظم"
      }
    ],
    explanation: {
      en: "If nums[mid] < nums[mid + 1], a peak MUST exist in [mid + 1..hi] (since edges fall to -Inf); otherwise [lo..mid] must contain one.",
      ar: "إذا صعد المنحنى يمينا فثمة قمة حتما في النصف الأيمن لأن الأطراف الخارجية تعتبر ناقص لانهاية."
    }
  },

  // 26. sess-srt-quadratic (need 2)
  {
    id: "V2-DT1-069",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-quadratic",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Nearly Sorted Insertion Sort",
    difficulty: "easy",
    type: "complexity",
    slotIndex: 2,
    question: {
      en: "Given an array of N items where every element is at most K <= 3 positions from its sorted spot, which simple sort runs in O(N)?",
      ar: "في مصفوفة كل عنصر فيها يبعد K <= 3 خطوات فقط عن موقعه الصحيح، أي خوارزمية بسيطة تفرزها في O(N)؟"
    },
    correct: {
      en: "Insertion Sort, because inner shifts terminate immediately after <= 3 steps",
      ar: "Insertion Sort لأن الإزاحة الداخلية تتوقف بعد 3 خطوات على الأكثر"
    },
    distractors: [
      {
        en: "Selection Sort, because finding minimums jumps directly across unsorted suffixes",
        ar: "Selection Sort لأن البحث عن الأصغر يقفز مباشرة عبر الباقي غير المرتب"
      },
      {
        en: "Standard Quicksort with leftmost pivot, avoiding recursive depth completely",
        ar: "Quicksort بالمحور الأول لتلافي أي عمق استدعاء عودي تماما"
      },
      {
        en: "Bubble Sort without early break flags, scanning strictly all N passes uniformly",
        ar: "Bubble Sort بدون علم توقف مبكر ومسح جميع المرات N بانتظام"
      }
    ],
    explanation: {
      en: "Insertion Sort pays work proportional to total inversions; K-nearly sorted inputs have <= K*N = O(N) inversions, whereas Selection Sort still scans O(N^2).",
      ar: "تكلفة Insertion Sort تتناسب طردا مع عدد الانعكاسات القليل هنا، بخلاف Selection Sort التربيعية دائما."
    }
  },
  {
    id: "V2-DT1-070",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-quadratic",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Selection Sort Unstable",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why is standard array-based Selection Sort NOT Stable (`[4a, 4b, 1]` fails relative order)?",
      ar: "لماذا لا تُعد خوارزمية Selection Sort القياسية مستقرة (`[4a, 4b, 1]` تفقد الترتيب النسبي)؟"
    },
    correct: {
      en: "Long-distance swaps jump 4a over 4b right past equal duplicates",
      ar: "التبديل بعيد المدى يقفز بـ 4a متجاوزا شبيهه 4b فيغير الترتيب"
    },
    distractors: [
      {
        en: "Comparing adjacent equal keys forces duplicates to swap unconditionally",
        ar: "مقارنة المفاتيح المتجاورة المتساوية تجبر العناصر المتطابقة على التبديل قسرا"
      },
      {
        en: "Selection Sort counts element frequencies backwards before copying to extra buffers",
        ar: "تعد Selection Sort التكرارات عكسيا قبل النسخ إلى مصفوفة مساعدة"
      },
      {
        en: "Its memory footprint hits O(N) overwriting identical keys inside output slices",
        ar: "يصل استهلاكها للذاكرة O(N) فتمحو المفاتيح المتماثلة داخل الشرائح الناتجة"
      }
    ],
    explanation: {
      en: "Finding minimum 1 and swapping directly with index 0 pushes 4a past 4b -> `[1, 4b, 4a]`, inverting original order of equal 4s.",
      ar: "تبديل العنصر الأول 4a مع الأصغر 1 يقفز به خلف 4b فيعكس ترتيب المتساويين."
    }
  },

  // 27. sess-srt-linear-stability (need 3)
  {
    id: "V2-DT1-071",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-linear-stability",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Backward Loop Counting Sort",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In Stable Counting Sort, why do we loop input `i` BACKWARDS (`N - 1` down to `0`) when placing into `output[count[key] - 1]`?",
      ar: "في الفرز بالعد المستقر، لماذا نمشي على المصفوفة عكسيا من `N - 1` إلى `0` عند وضع العناصر في `output`؟"
    },
    correct: {
      en: "Preserves stability so later duplicates get placed into higher end slots",
      ar: "للحفاظ على الاستقرار بوضع النسخ المتأخرة في المواقع الأعلى"
    },
    distractors: [
      {
        en: "Eliminates the need to allocate a prefix-sum count array before building output",
        ar: "يلغي الحاجة إلى حجز مصفوفة المجاميع التراكمية قبل بناء الناتج"
      },
      {
        en: "Reduces algorithm runtime from quadratic O(N^2) down to strict O(N log N)",
        ar: "يخفض زمن الخوارزمية من تربيعي O(N^2) إلى O(N log N) بالضبط"
      },
      {
        en: "Prevents negative array keys from shifting counts past upper heap capacity",
        ar: "يمنع المفاتيح السالبة من دفع العدادات خارج حدود سعة الذاكرة"
      }
    ],
    explanation: {
      en: "Since count[key] stores the ending offset (decreasing as items are placed), iterating backward puts the rightmost occurrence into the highest reserved slot.",
      ar: "العداد يشير لنهاية المجال؛ لذا البدء من آخر عنصر متساوٍ يضعه في الخانة الأخيرة من حصته ليظل الترتيب محفوظا."
    }
  },
  {
    id: "V2-DT1-072",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-linear-stability",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Radix Sort Base Choice",
    difficulty: "hard",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "Using Base B = N (`2^16` buckets per 16-bit chunk on 32-bit integers), what is Radix Sort's runtime for N = 100,000 integers?",
      ar: "باستخدام الأساس B ~ 2^16 (خانتين من 16 بت لأعداد 32-بت)، ما كلفة Radix Sort على N = 100,000 عدد؟"
    },
    correct: {
      en: "O(d * (N + B)) with d = 2 fast linear passes",
      ar: "O(d * (N + B)) بتمريرتين خطيتين فقط (d = 2)"
    },
    distractors: [
      {
        en: "O(N^2) because splitting 32-bit numbers doubles bucket comparisons repeatedly",
        ar: "O(N^2) لأن تقسيم الأعداد يضاعف مقارنات الدلاء بشكل متكرر"
      },
      {
        en: "O(32^N) exponential growth matching the full bitset space of integers",
        ar: "O(32^N) نمو أسي يطابق فضاء البتات الكامل للأعداد الصحيحة"
      },
      {
        en: "O(N log N) because base switching still relies on decision-tree comparisons",
        ar: "O(N log N) لأن تغيير الأساس يظل خاضعا لشجرة المقارنات الثنائية"
      }
    ],
    explanation: {
      en: "Processing 16 bits at once yields d = 2 passes over N items plus B = 65536 count buckets, sorting millions of 32-bit ints cleanly in ~2 passes.",
      ar: "قسمة 32 بت على مقطعين من 16 بت تعني تمريرتين سريعتين فقط بعدد دلاء معقول."
    }
  },
  {
    id: "V2-DT1-073",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-linear-stability",
    domain: "Algorithms",
    topic: "Sorting",
    subtopic: "Comparison Lower Bound",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does the information-theoretic Decision Tree lower bound require Omega(N log N) comparisons for comparison-only sorts?",
      ar: "لماذا يفرض الحد الأدنى لشجرة القرارات Omega(N log N) مقارنة كحد أدنى لأي فرز يعتمد على المقارنة فقط؟"
    },
    correct: {
      en: "Distinguishing N! permutations via binary < branches needs depth >= log2(N!)",
      ar: "تمييز N! ترتيبا عبر تفرعات ثنائية يتطلب عمقا لا يقل عن log2(N!)"
    },
    distractors: [
      {
        en: "CPU arithmetic units stall reading unsorted values directly across L1 cache lines",
        ar: "تتعطل وحدات الحساب أثناء قراءة القيم غير المرتبة من مخبأ L1"
      },
      {
        en: "Recursive partition frames forbid processing more than half of N items concurrently",
        ar: "تمنع إطارات التقسيم العودي معالجة أكثر من نصف العناصر بالتوازي"
      },
      {
        en: "Every array comparison must swap elements at least N times to verify order",
        ar: "تضطر كل عملية مقارنة لتبديل العناصر N مرة على الأقل للتحقق من الترتيب"
      }
    ],
    explanation: {
      en: "A binary decision tree distinguishing all N! orderings needs at least N! leaves, giving height h >= log2(N!) = Omega(N log N) by Stirling's approximation.",
      ar: "شجرة المقارنات الثنائية تحتاج على الأقل N! ورقة لتمييز كل التبديلات، ما يفرض ارتفاعا لوغاريتميا O(N log N)."
    }
  },

  // 28. sess-grd-choice-exchange (need 3)
  {
    id: "V2-DT1-074",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-choice-exchange",
    domain: "Algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Coin Change Fails vs Canonical",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "With denominations {1, 3, 4} targeting sum 6, why does greedy lose to optimal? What must replace greedy?",
      ar: "مع فئات العملات {1, 3, 4} للهدف 6، لماذا تفشل الخوارزمية الجشعة، وما البديل الصحيح؟"
    },
    correct: {
      en: "4 + 1 + 1 needs 3 coins while DP finds 3 + 3 in 2 coins",
      ar: "تختار الجشعة 4+1+1 (3 قطع) والبديل البرمجة الديناميكية لإيجاد 3+3 (قطعتين)"
    },
    distractors: [
      {
        en: "Sorting denominations ascending fixes greedy so smallest coins find optimum everywhere",
        ar: "ترتيب العملات تصاعديا يصلح الجشعة فتجد الحل الأمثل دائما"
      },
      {
        en: "Using a priority queue makes greedy explore multiple branches in constant O(1) time",
        ar: "استخدام طابور أولوية يجعل الجشعة تستكشف الفروع في زمن ثابت O(1)"
      },
      {
        en: "Greedy returns 3 + 3 cleanly whenever coin counts fit inside signed 32-bit integers",
        ar: "تنتج الجشعة 3+3 بنظافة كلما اتسعت الأعداد داخل 32 بت"
      }
    ],
    explanation: {
      en: "Arbitrary coin sets lack the Greedy Choice Property; Dynamic Programming `dp[x] = 1 + min(dp[x - c])` explores all subproblems to stay exact.",
      ar: "العملات غير القياسية تفتقر لخاصية الاختيار الجشع، فنلجأ للبرمجة الديناميكية لتجربة كل الفئات."
    }
  },
  {
    id: "V2-DT1-075",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-choice-exchange",
    domain: "Algorithms",
    topic: "Greedy",
    subtopic: "Optimal Substructure vs Choice",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Both Dynamic Programming and Greedy rely on Optimal Substructure. What extra property separates Greedy from DP?",
      ar: "تعتمد البرمجة الديناميكية والجشعة معا على البنية الفرعية المثلى؛ ما الخاصية الإضافية التي تميز الجشعة؟"
    },
    correct: {
      en: "Greedy Choice Property picks one choice without inspecting subproblem solutions",
      ar: "خاصية الاختيار الجشع تحسم اختيارا واحدا دون انتظار حل المسائل الفرعية"
    },
    distractors: [
      {
        en: "Greedy ignores subproblem overlaps by caching answers inside quadratic lookup tables",
        ar: "تتجاهل الجشعة التداخل عبر تخزين كل الإجابات في جداول ثنائية الأبعاد"
      },
      {
        en: "Greedy always takes more RAM than bottom-up dynamic programming iteration tables",
        ar: "تستهلك الخوارزمية الجشعة دائما ذاكرة أكبر من جداول البرمجة الديناميكية"
      },
      {
        en: "Optimal Substructure only appears inside unweighted shortest path algorithms",
        ar: "تظهر البنية الفرعية المثلى حصرا في خوارزميات أقصر مسار غير الموزون"
      }
    ],
    explanation: {
      en: "DP solves multiple subproblems then chooses best (`bottom-up/memo`), whereas Greedy safely commits to one locally best decision right away.",
      ar: "البرمجة الديناميكية تفحص نتائج الفروع ثم تختار، أما الجشعة فتختار مسبقا قبل التفرع."
    }
  },
  {
    id: "V2-DT1-076",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-choice-exchange",
    domain: "Algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Counterexample Test Discipline",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "You suspect sorting jobs by `deadline - duration` minimizes late jobs, yet fail to prove an exchange argument. What should you do next?",
      ar: "افترضت أن ترتيب المهام حسب `deadline - duration` هو الأمثل لكن عجزت عن إثباته؛ ما الخطوة المهنية الصحيحة؟"
    },
    correct: {
      en: "Construct tiny 2-to-4-item adversarial counterexamples to test your guess",
      ar: "بناء أمثلة مضادة صغيرة من 2 إلى 4 عناصر لاختبار الفرضية"
    },
    distractors: [
      {
        en: "Run randomized heuristics with million-node arrays hoping edge cases smooth out",
        ar: "تشغيل اختبارات بمليون عنصر على أمل أن تتلاشى الحالات الشاذة إحصائيا"
      },
      {
        en: "Submit directly because any decreasing heuristic ratio outperforms dynamic tables",
        ar: "اعتماد الفكرة فورا لأن أي ترتيب تنازلي يتفوق على الجداول الديناميكية"
      },
      {
        en: "Assume optimal substructure holds implicitly once time complexity hits O(N log N)",
        ar: "افتراض صحة الخوارزمية تلقائيا بمجرد وصول تعقيدها إلى O(N log N)"
      }
    ],
    explanation: {
      en: "Testing small 2-3 item corner cases exposes most flawed greedy orders in seconds before writing production or contest code.",
      ar: "صنع أمثلة مصغرة يكشف قصور الحدس الجشع بسرعة قبل إهدار الوقت في كتابة الكود."
    }
  },

  // 29. sess-grd-scheduling-knapsack (need 3)
  {
    id: "V2-DT1-077",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-scheduling-knapsack",
    domain: "Algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Activity Selection Counterexample",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "For Maximum Non-Overlapping Intervals on `[0,10], [1,3], [4,6]`, which heuristic picks `[0,10]` and misses the optimal count 2?",
      ar: "في جدولة الفترات القصوى لـ `[0,10], [1,3], [4,6]`، أي اختيار خاطئ يأخذ `[0,10]` ويفوته الحل الأمثل (فترتين)؟"
    },
    correct: {
      en: "Sorting by earliest start time instead of earliest end time",
      ar: "الترتيب حسب وقت البداية الأبكر بدل النهاية الأبكر"
    },
    distractors: [
      {
        en: "Sorting intervals strictly by earliest finish time ascending",
        ar: "فرز الفترات تصاعديا حسب وقت الانتهاء الأبكر تماما"
      },
      {
        en: "Picking `[1,3]` first then excluding all jobs overlapping time three",
        ar: "اختيار `[1,3]` أولا ثم استبعاد كل ما يتقاطع مع اللحظة ثلاثة"
      },
      {
        en: "Tracking simultaneous active starts with a min-heap of deadlines",
        ar: "تتبع البدايات المتزامنة عبر كومة صغرى لأوقات الانتهاء"
      }
    ],
    explanation: {
      en: "Starting earliest (`0`) picks `[0,10]` blocking `[1,3]` and `[4,6]`; sorting by earliest finish (`3`, then `6`) frees room immediately and wins.",
      ar: "البدء بالأبكر يأخذ فترة طويلة تبدأ عند 0 فتبتلع كل الفترات؛ أما الفرز بالنهاية الأبكر فيربح فترتين."
    }
  },
  {
    id: "V2-DT1-078",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-scheduling-knapsack",
    domain: "Algorithms",
    topic: "Greedy",
    subtopic: "Meeting Rooms Sweep-Line",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "How does a Min-Heap find the minimum conference rooms needed for N meetings after sorting by `start` time?",
      ar: "كيف تحسب الكومة الصغرى Min-Heap أقل عدد غرف لـ N اجتماعا بعد ترتيبها حسب وقت البداية؟"
    },
    correct: {
      en: "Reuse room if heap.minEnd <= nextStart, else push new end time",
      ar: "أعد استخدام غرفة إذا كان أقدم انتهاء <= بداية التالي، وإلا أضف نهاية جديدة"
    },
    distractors: [
      {
        en: "Drop every overlapping job whose duration matches any earlier scheduled meeting",
        ar: "إهمال أي اجتماع متداخل تتساوى مدته مع اجتماع مجدول مسبقا"
      },
      {
        en: "Store start times inside a max-heap and always subtract global latest finish",
        ar: "تخزين أوقات البداية في كومة كبرى وطرح آخر وقت انتهاء عام"
      },
      {
        en: "Sort exclusively by shortest meeting duration and ignore start boundaries",
        ar: "الفرز حسب أقصر مدة اجتماع مع إهمال حدود أوقات البدء"
      }
    ],
    explanation: {
      en: "The heap top holds the earliest finishing active room; freeing it when `minEnd <= start` reuses the room, so heap size equals max overlap = min rooms.",
      ar: "قمة الكومة تمثل الغرفة الأسرع فراغا؛ إن انتهت قبل بدء التالي نعيد استخدامها وإلا نحجز غرفة إضافية."
    }
  },
  {
    id: "V2-DT1-079",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-scheduling-knapsack",
    domain: "Algorithms",
    topic: "Greedy Algorithms",
    subtopic: "Huffman Coding",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How does Huffman Coding greedily build a prefix-free compression tree minimizing average bit length?",
      ar: "كيف تبني خوارزمية هوفمان شجرة ضغط خالية من البادئات بأقل متوسط بتات؟"
    },
    correct: {
      en: "Repeatedly merge the two lowest-frequency nodes via a min-heap",
      ar: "دمج أقل عقدتين تكرارا بشكل متكرر باستخدام كومة صغرى"
    },
    distractors: [
      {
        en: "Assign shortest variable codes directly to largest ASCII numerical byte values",
        ar: "إسناد أقصر الأكواد مباشرة لقيم بايتات ASCII العددية الكبرى"
      },
      {
        en: "Always merge the two highest-frequency symbols at the leaf depth bottom",
        ar: "دمج الرمزين الأعلى تكرارا دائما في أعمق مستوى لأوراق الشجرة"
      },
      {
        en: "Split distinct characters evenly down static fixed 8-bit binary arrays",
        ar: "تقسيم الحروف بالتساوي عبر مصفوفات ثنائية ثابتة من 8 بتات"
      }
    ],
    explanation: {
      en: "Combining the two rarest symbols ensures infrequent characters sink deepest (longest codes) while frequent ones stay near the root (shortest codes).",
      ar: "دمج الأندر أولا يدفعه لأعماق الشجرة بأطول كود، وتبقى الرموز الشائعة قريبة من الجذر."
    }
  },

  // 30. sess-dp-knapsack-lcs (need 3) -> WAIT: check exact total = 80? Let's verify 01..30: 79 + 3 = 82 questions! Let's add all 3 cleanly (`080`, `081`, `082`).
  {
    id: "V2-DT1-080",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-knapsack-lcs",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "LCS Recurrence",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "In Longest Common Subsequence (LCS) of strings A and B, what transition applies when `A[i] !== B[j]`?",
      ar: "في أطول سلسلة مشتركة جزئية LCS لنصين A وB، ما معادلة الانتقال عندما `A[i] !== B[j]`؟"
    },
    correct: {
      en: "max(dp[i - 1][j], dp[i][j - 1])",
      ar: "max(dp[i - 1][j], dp[i][j - 1])"
    },
    distractors: [
      {
        en: "Reset `dp[i][j] = 0` immediately since common contiguous run breaks",
        ar: "تصفير `dp[i][j] = 0` فورا لانقطاع التطابق المتصل بين النصين"
      },
      {
        en: "`1 + min(dp[i - 1][j], dp[i][j - 1])` inserting one mismatch penalty",
        ar: "`1 + min(dp[i - 1][j], dp[i][j - 1])` بإضافة غرامة عدم التطابق"
      },
      {
        en: "`dp[i - 1][j - 1] - 1` deleting matched counts across diagonals",
        ar: "`dp[i - 1][j - 1] - 1` بطرح التطابقات المحسوبة قطريا"
      }
    ],
    explanation: {
      en: "Subsequences need NOT be contiguous (unlike Longest Common Substring which resets to 0); on mismatch we keep the better skip-A or skip-B state.",
      ar: "لا يُشترط في السلسلة الجزئية الاتصال، لذا عند الاختلاف نأخذ الأفضل من حذف الحرف في A أو B."
    }
  },
  {
    id: "V2-DT1-081",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-knapsack-lcs",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Unbounded vs 0/1 Loop Direction",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In 1D Coin Change (Unbounded reuse of coins), which loop order ensures coin `c` CAN be reused multiple times for amount `a`?",
      ar: "في مسألة العملات أحادية البعد (مع جواز تكرار العملة)، أي اتجاه حلقة يسمح بتكرار العملة `c` لبلوغ المبلغ `a`؟"
    },
    correct: {
      en: "Iterating capacity `a` forward from `c` up to `amount`",
      ar: "تكرار السعة `a` تصاعديا من `c` إلى `amount`"
    },
    distractors: [
      {
        en: "Iterating capacity `a` strictly backwards from `amount` down to `c`",
        ar: "تكرار السعة `a` تنازليا بصرامة من `amount` إلى `c`"
      },
      {
        en: "Resetting array dp cleanly inside every inner capacity transition step",
        ar: "تصفير مصفوفة dp بالكامل داخل كل خطوة انتقال داخلية للسعة"
      },
      {
        en: "Shuffling coin denominations randomly prior to filling table state zero",
        ar: "خلط فئات العملات عشوائيا قبل تعبئة حالة الجدول الأولى"
      }
    ],
    explanation: {
      en: "Forward loops read dp[a - c] possibly already updated using the SAME coin `c` earlier in this round, naturally enabling infinite reuse (unlike backward 0/1).",
      ar: "التكرار للأمام يقرأ dp[a - c] المحدّث توا بنفس العملة مما يتيح استخدامها مرات غير محدودة."
    }
  },
  {
    id: "V2-DT1-082",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-knapsack-lcs",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "DP Table vs Greedy",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "In Edit Distance (Levenshtein) turning string A into B via insert, delete, replace, what does `dp[i - 1][j - 1] + 1` represent when `A[i] !== B[j]`?",
      ar: "في مسافة التعديل لتحويل النص A إلى B، ماذا تمثل الخطوة `dp[i - 1][j - 1] + 1` عند اختلاف `A[i] !== B[j]`؟"
    },
    correct: {
      en: "Replacing character A[i] with B[j] costing 1 operation",
      ar: "استبدال الحرف A[i] بـ B[j] بكلفة عملية واحدة"
    },
    distractors: [
      {
        en: "Deleting both mismatched characters simultaneously without penalty adjustments",
        ar: "حذف الحرفين المختلفين معا دون إضافة أي كلفة عملية جديدة"
      },
      {
        en: "Inserting a brand-new prefix character directly ahead of string index zero",
        ar: "إدراج حرف بادئة جديد كليا مباشرة قبل الفهرس الأول للنص"
      },
      {
        en: "Skipping backward past matching boundaries to restore previous matrix rows",
        ar: "القفز للخلف فوق الحدود المتطابقة لاستعادة صفوف المصفوفة السابقة"
      }
    ],
    explanation: {
      en: "Diagonal `dp[i-1][j-1] + 1` is Replace; up `dp[i-1][j] + 1` is Delete from A; left `dp[i][j-1] + 1` is Insert into A.",
      ar: "القطري يمثل الاستبدال، والأعلى يمثل الحذف من A، واليسار يمثل الإدراج."
    }
  }
];

export const SESSION_DEPTH_TOPUP_PART1_BUNDLE = buildScopedQuestions(SPECS);
