import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const CORE_PF_DB_CP_SPECS: ScopedQuestionSpec[] = [
  // PROGRAMMING FUNDAMENTALS (36 needed)
  // unit-programming-concepts-foundations: sess-prg-problem-decomposition (7)
  {
    id: "V2-PF-001",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Algorithmic Step Specificity",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What makes a sequence of steps a valid Computer Algorithm rather than vague human advice?",
      ar: "ما الذي يجعل سلسلة الخطوات خوارزمية حاسوبية صحيحة (Algorithm) وليس مجرد نصيحة بشرية غامضة؟"
    },
    correct: {
      en: "Finite unambiguous deterministic steps with explicit I/O and guaranteed termination",
      ar: "خطوات محدودة واضحة ومحددة تماما ذات مدخلات ومخرجات صريحة وتضمن التوقف والانتهاء"
    },
    distractors: [
      {
        en: "Leaving boundary edge cases undocumented assuming hardware ALU flags correct ambiguities fast",
        ar: "ترك الحالات الحدية بلا تحديد بافتراض أن وحدة الحساب في المعالج ستصلح الغموض تلقائيا"
      },
      {
        en: "Writing infinite open loops that run continuously without exit conditions anywhere",
        ar: "كتابة حلقات مفتوحة لا نهائية لا تملك أي شروط توقف"
      },
      {
        en: "Using poetic prose instructions open to three conflicting interpretations",
        ar: "استخدام عبارات أدبية مرنة تحتمل ثلاثة تفسيرات متعارضة"
      }
    ],
    explanation: {
      en: "Computers follow instructions literally; every algorithmic step must be unambiguous, finite, and terminate cleanly.",
      ar: "الحاسوب ينفذ حرفيا دون اجتهاد بشري؛ لذا تلزم الدقة والتحديد والنهاية المؤكدة."
    }
  },
  {
    id: "V2-PF-002",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Divide Task into Helper Subtasks",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When tackling a non-trivial program (e.g., Gradebook Report Generator), how does Top-Down Decomposition prevent bugs?",
      ar: "عند بناء برنامج مركب (مثل مولد تقارير الدرجات)، كيف يمنع التفكيك من أعلى لأسفل (Decomposition) الأخطاء؟"
    },
    correct: {
      en: "Breaks big tasks into small named steps easy to write and unit-test cleanly",
      ar: "تفكيك المسألة لخطوات صغيرة مسماة يسهل كتابتها واختبارها باستقلالية"
    },
    distractors: [
      {
        en: "Packs all 500 lines straight inside one `main()` block avoiding separate helper functions completely",
        ar: "وضع جميع الأسطر البرمجية الخمسمئة دفعة واحدة داخل دالة `main()` دون فصل أي دوال فرعية"
      },
      {
        en: "Copies duplicate arithmetic formulas ten times across UI and backend screens manually",
        ar: "ينسخ المعادلات الحسابية يدويا عشر مرات في الواجهة والخلفية"
      },
      {
        en: "Writes CSS display colors first before confirming input parsing formats exist",
        ar: "يرسم الألوان أوّلا قبل التحقق من صيغة البيانات الداخلة"
      }
    ],
    explanation: {
      en: "Small single-purpose subproblems keep cognitive load tiny and let you isolate failures within seconds.",
      ar: "تقسيم المشكلة لعناصر صغيرة ذات مسؤولية واحدة يبسط الذهن ويسرع اصطياد أي خلل."
    }
  },
  {
    id: "V2-PF-003",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Dry Run Trace Table",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: "total = 1\nfor x in [2, 3, 4]:\n    total = total + x\nprint(total)",
    question: {
      en: "Trace the Dry-Run state table above line by line. What value prints at the end?",
      ar: "تتبع جدول القيم (Trace Table) أعلاه خطوة بخطوة. ما القيمة التي ستُطبع في النهاية؟"
    },
    correct: {
      en: "`10` (`1 -> 3 -> 6 -> 10`)",
      ar: "`10` (`1 -> 3 -> 6 -> 10`)"
    },
    distractors: [
      {
        en: "`9` (`2 + 3 + 4` ignoring initial value)",
        ar: "`9` (`2 + 3 + 4` بإهمال الابتدائية)"
      },
      {
        en: "`24` (`1 * 2 * 3 * 4` multiplying steps)",
        ar: "`24` (ضرب القيم)"
      },
      {
        en: "`4` (final item value assigned directly)",
        ar: "`4` (آخر عنصر فقط)"
      }
    ],
    explanation: {
      en: "Watch initialization closely! `total` began at `1` (not `0`), accumulating `1+2=3`, `3+3=6`, `6+4=10`.",
      ar: "الانتباه لقيمة التهيئة `total = 1` هو ما يمنع التخمين السريع؛ فالمجموع النهائي 10 لا 9."
    }
  },
  {
    id: "V2-PF-004",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Pseudocode Benefit",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do experienced programmers sketch Pseudocode or flow diagrams BEFORE typing syntax into an editor for tricky logic?",
      ar: "لماذا يكتب المبرمجون الخبرء شبْه الكود (Pseudocode) أو خطة الخطوات قبل كتابة الصياغة في المحرر للمشاكل المعقدة؟"
    },
    correct: {
      en: "Isolates logic, loops & edge cases cleanly away from syntax rules, reducing rework",
      ar: "للتركيز على المنطق والحدود بعيدا عن قيود الصياغة، مما يقلص الأخطاء وإعادة العمل"
    },
    distractors: [
      {
        en: "Pseudocode compiles straight down into native binary machine code faster inside Linux kernel loops",
        ar: "يُترجم شبه الكود مباشرة إلى شيفرة آلة أصلية تعمل داخل نواة Linux أسرع من برامج C"
      },
      {
        en: "Compilers verify English/Arabic pseudocode automatically preventing all security vulnerabilities",
        ar: "تتحقق المترجمات من شبه الكود تلقائيا مانعة كل الثغرات"
      },
      {
        en: "Pseudocode skips checking loop termination completely because syntax brackets aren't typed",
        ar: "يتجاوز شبه الكود فحص توقف الحلقات كليا لعدم وجود أقواس"
      }
    ],
    explanation: {
      en: "Thinking before typing catches missing edge cases in 60 seconds rather than spending 40 minutes fighting tangled debugger bugs.",
      ar: "التفكير المنطقي على الورق أولا يوفر ساعات من التخبط العشوائي في محرر الكود."
    }
  },
  {
    id: "V2-PF-005",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Three Control Constructs Theorem",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "According to the Structured Program Theorem (Bohm-Jacopini), which THREE fundamental control-flow blocks suffice to express ANY computable program cleanly without `goto` spaghetti?",
      ar: "وفقا لمبرهنة البرمجة المهيكلة، ما اللبنات الثلاث الأساسية للتحكم في التدفق التي تكفي لبناء أي برنامج حسابي نظيفا دون فوضى `goto`؟"
    },
    correct: {
      en: "Sequence, Selection (`if/else`), and Iteration (`while/for`)",
      ar: "التسلسل، الاختيار (`if/else`)، والتكرار (`while/for`)"
    },
    distractors: [
      {
        en: "Compilation, Compression, and DNS Encryption exclusively",
        ar: "الترجمة، والضغط، وتشفير DNS فقط"
      },
      {
        en: "Multiple Inheritance, Operator Overloading, and Reflection",
        ar: "الوراثة المتعددة، وتحميل المعاملات، والانعكاس"
      },
      {
        en: "Spaghetti `goto` jumps, Global Variables, and Magic Constants",
        ar: "قفزات `goto` العشوائية، والمتغيرات العامة، والثوابت السحرية"
      }
    ],
    explanation: {
      en: "Every algorithm boils down structurally to Sequence, Branching (Selection), and Looping (Iteration) cleanly composed together.",
      ar: "تُبنى كل الأنظمة مهما تعقدت من تركيب هذه الركائز الثلاث بوضوح وانضباط."
    }
  },
  {
    id: "V2-PF-006",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Edge Cases Before Implementation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A student writes `avg = sum(grades) / len(grades)`. Which crucial edge case causes a sudden runtime ZeroDivision crash in real usage?",
      ar: "كتب طالب `avg = sum(grades) / len(grades)`. أي حالة حدية حاسمة تتسبب في انهيار فوري بالقسمة على صفر في الواقع؟"
    },
    correct: {
      en: "Empty `grades = []` (`len == 0`) - protect the function with an explicit guard!",
      ar: "قائمة فارغة `grades = []` (طولها صفر) تستلزم فحصا وحماية صريحة بالبداية"
    },
    distractors: [
      {
        en: "Passing single element `[100]` causes `100 / 1` division overflow hardware traps on x86 processors",
        ar: "تمرير درجة واحدة `[100]` في القائمة يطلق استثناء قسمة عتادي في معالجات الحواسيب الحديثة"
      },
      {
        en: "Passing sorted scores `[70, 80, 90]` breaks floating-point division precision forever",
        ar: "تمرير درجات مرتبة يفسد حساب القسمة العشرية"
      },
      {
        en: "Adding two zero scores `[0, 0]` leaves length zero mathematically",
        ar: "وجود درجتي صفر يجعل طول القائمة صفرا رياضيا"
      }
    ],
    explanation: {
      en: "Always test boundary inputs up front: empty collection, 0, negative count, single item, and maximum values!",
      ar: "تخ تخيّل الحالات الفارغة أو الصفرية قبل التشغيل هي العادة الفاصلة بين الكود الهش والاحترافي."
    }
  },
  {
    id: "V2-PF-007",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-problem-decomposition",
    domain: "Programming Fundamentals",
    topic: "Problem Decomposition",
    subtopic: "Syntax Error vs Logic Error vs Runtime Exception",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Your Celsius-to-Fahrenheit program runs smoothly to completion without errors, yet prints `32` when converting `100 C` because you wrote `C * 9/5` omitting `+ 32`. What category of defect is this?",
      ar: "برنامج تحويل الحرارة يعمل وينتهي دون أي خطأ تقني، لكنه يطبع قيمة خاطئة لأن المبرمج نسي إضافة `+ 32` في المعادلة. ما تصنيف هذا الخطأ؟"
    },
    correct: {
      en: "Logic Error: valid syntax & zero crashes, yet wrong mathematical logic",
      ar: "خطأ منطقي: صياغة سليمة وتنفيذ بلا أعطال لكن الحساب أو النتيجة خاطئة"
    },
    distractors: [
      {
        en: "A Compile-Time Syntax Error detected immediately by parsers before program execution begins cleanly",
        ar: "خطأ نحوي في الصياغة يوقفه المترجم فورا في مرحلة الترجمة قبل أن يبدأ تشغيل البرنامج أصلا"
      },
      {
        en: "A Hardware CPU Bus Fault forcing operating system memory paging resets",
        ar: "عطل في ناقل المعالج الفيزيائي يجبر إعادة ضبط الذاكرة"
      },
      {
        en: "A Network DNS Timeout inside user-mode terminal output sockets",
        ar: "انتهاء مهلة شبكة DNS داخل الطرفية"
      }
    ],
    explanation: {
      en: "Syntax errors stop compilation; Runtime errors crash mid-run (`/ 0`, null); Logic errors pass silently unless caught by automated tests & assertions!",
      ar: "الأخطاء المنطقية هي الأخطر لأن المترجم لا يكتشفها ولا يوقف البرنامج، ولا تصطادها إلا الاختبارات الدقيقة."
    }
  },

  // unit-conditions-foundations: sess-cond-boolean-logic (8)
  {
    id: "V2-PF-008",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Short-Circuit Null Guard",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "javascript",
    codeSnippet: "if (user !== null && user.isActive) {\n  grantAccess();\n}",
    question: {
      en: "When `user` is `null`, why does `if (user !== null && user.isActive)` NOT throw a NullPointer/TypeError crash when reading `user.isActive`?",
      ar: "عندما تكون قيمة `user` هي `null`، لماذا لا ينهار الشرط `if (user !== null && user.isActive)` بخطأ قراءة خاصية من قيمة فارغة؟"
    },
    correct: {
      en: "Short-Circuit `&&`: `user !== null` fails so JS skips evaluating `user.isActive`",
      ar: "بالتقييم المختصر `&&` عند فشل الطرف الأيسر يتخطى المحرك قراءة `user.isActive`"
    },
    distractors: [
      {
        en: "JavaScript runtimes inject default dummy `isActive: false` keys onto all global `null` primitives",
        ar: "تضيف بيئة تشغيل JavaScript تلقائيا خاصية `isActive` لكل قيمة `null` في كل البرامج"
      },
      {
        en: "Both operands evaluate strictly simultaneously before AND merges results cleanly",
        ar: "تُقيَّم الكفتان معا أولا قبل جمع النتيجتين المنطقيتين"
      },
      {
        en: "Swapping operands cleanly to `user.isActive && user !== null` protects equally well",
        ar: "قلب الترتيب إلى `user.isActive && user !== null` يحمي بنفس الكفاءة"
      }
    ],
    explanation: {
      en: "`false && anything` is guaranteed false; `true || anything` is guaranteed true -> always place bounds/null guards on the LEFT!",
      ar: "وضع فحص `null` أو حدود المصفوفة (`i < arr.length && arr[i] == x`) على اليسار يحمي اليمين بالاختصار المنطقي."
    }
  },
  {
    id: "V2-PF-009",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Operator Precedence Trap",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In C/Java/JS/Python, without extra parentheses, how does `isAdmin || hasInvite && !isBanned` group given standard boolean precedence (`!` before `&&` before `||`)?",
      ar: "في معظم اللغات (`!` أولا ثم `&&` ثم `||`)، كيف تُجمع أسبقية التعبير `isAdmin || hasInvite && !isBanned` بدون أقواس؟"
    },
    correct: {
      en: "`isAdmin || (hasInvite && (!isBanned))` (`&&` binds tighter than `||`)",
      ar: "`isAdmin || (hasInvite && (!isBanned))` لأن `&&` تسبق `||`"
    },
    distractors: [
      {
        en: "`(isAdmin || hasInvite) && (!isBanned)` evaluated strictly left-to-right",
        ar: "`(isAdmin || hasInvite) && (!isBanned)` من اليسار لليمين"
      },
      {
        en: "`isAdmin || !(hasInvite && isBanned)` distributing negation globally",
        ar: "`isAdmin || !(hasInvite && isBanned)`"
      },
      {
        en: "Banned administrators become blocked unconditionally everywhere cleanly",
        ar: "يتم حظر `isAdmin` أيضا بمجرد وجود `isBanned` تلقائيا"
      }
    ],
    explanation: {
      en: "Precedence (`! > && > ||`) can surprise readers when mixing AND & OR: ALWAYS add explicit parentheses when combining `&&` and `||`!",
      ar: "مفاجآت الأسبقية عند خلط `&&` و `||` شائعة؛ وضع أقواس صريحة يحسم المعنى ويحمي القارئ (هنا لو أردت منع الممنوعين حتى لو مشرفين تلزمك أقواس صريحة!)."
    }
  },
  {
    id: "V2-PF-010",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Assignment = vs Equality ===",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C/JavaScript, what catastrophic bug happens if someone accidentally types `if (isAdmin = true)` (single `=`) instead of `===` or `==`?",
      ar: "في لغات مثل C و JavaScript، ما الخطأ الكارثي إذا كتب المبرمج `if (isAdmin = true)` (علامة يساوي واحدة `=`) سهوا بدلا من `===`؟"
    },
    correct: {
      en: "AssIGNS `true` to `isAdmin` AND stays truthy, granting unauthorized admin access every run!",
      ar: "يسند `true` إلى `isAdmin` فتتقييم دائما بصح وتمنح صلاحية المسؤول للجميع!"
    },
    distractors: [
      {
        en: "Runtime automatically swaps single `=` cleanly into strict value comparison inside `if` headers",
        ar: "تحول البيئة علامة `=` تلقائيا إلى مقارنة مساواة داخل `if`"
      },
      {
        en: "The expression evaluates strictly FALSE denying access even to real admins",
        ar: "يُقيَّم التعبير دائما بـ false ويرفض حتى المشرف الحقيقي"
      },
      {
        en: "CPUs reject boolean assignments entirely inside conditional statements cleanly",
        ar: "ترفض المعالجات إسناد القيم المنطقية مطلقا"
      }
    ],
    explanation: {
      en: "Use ESLint (`no-cond-assign`), TypeScript/Python `if is_admin:`, or explicit `true === ...` checks cleanly - actually `if (isAdmin)` avoids comparing booleans to `true` altogether!",
      ar: "كتابة `if (isAdmin)` مباشرة أبلغ وأنقى، وأدوات الفحص الساكن تصطاد `=` داخل الشروط فورا."
    }
  },
  {
    id: "V2-PF-011",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Chained Inequality C/JS Trap",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    codeLanguage: "cpp",
    codeSnippet: "int x = 100;\nif (1 <= x <= 10) cout << \"IN\";\nelse cout << \"OUT\";",
    question: {
      en: "In C++ / Java / JavaScript (unlike Python!), what does `if (1 <= x <= 10)` output when `x = 100` and why?",
      ar: "في C++ (بخلاف Python!)، ماذا يطبع الكود `if (1 <= x <= 10)` عندما تكون `x = 100` ولماذا؟"
    },
    correct: {
      en: "Prints `IN` (bug!): `1<=100` evaluates `1`, then `1<=10` is true (`1<=x && x<=10`!)",
      ar: "يطبع `IN` خطأ! لأن `1<=100` تعطي `1` وتنجح `1<=10`؛ اكتب `1<=x && x<=10`"
    },
    distractors: [
      {
        en: "Prints `OUT` accurately because C++ natively unpacks chained relational boundaries just like Python",
        ar: "يطبع `OUT` بدقة لأن مترجم C++ يفك سلاسل المقارنة المتتالية تلقائيا بنفس طريقة Python"
      },
      {
        en: "Triggers a fatal ZeroDivision integer trap at compile time immediately",
        ar: "يطلق خطأ قسمة على صفر وقت الترجمة فورا"
      },
      {
        en: "C++ converts `x` into `false` skipping `else` blocks completely",
        ar: "تحول C++ المتغير إلى false وتتجاوز كلا الفرعين"
      }
    ],
    explanation: {
      en: "C/C++/JS parse `<` left-to-right producing a boolean (`1` or `0`) compared against `10`. Always join ranges explicitly with `&&` outside Python!",
      ar: "المقارنات المتسلسلة `a < x < b` مدعومة رياضيا في Python، أما في C/JS فتتحول الأولى إلى 0 أو 1 ثم تقارن بالثانية!"
    }
  },
  {
    id: "V2-PF-012",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Exclusive vs Independent If Branches",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In grading logic (`>=90 A, >=80 B, >=70 C`), what happens if a student scores `95` when a developer writes separate `if` statements instead of `if / else if`?",
      ar: "في حساب التقدير (`>=90 A, >=80 B, >=70 C`)، ماذا يحدث لدرجة `95` إذا كتب المطور ثلاث جمل `if` منفصلة متتالية بدلا من `if / else if`؟"
    },
    correct: {
      en: "All three `if` statements match `95`, overwriting `grade` down to `'C'` (`else if` fixes it!)",
      ar: "الشروط الثلاثة تنطبق على `95` بالتتابع فتطغى النتيجة الأخيرة `'C'`؛ الحل `else if`!"
    },
    distractors: [
      {
        en: "Separate `if` checks automatically jump straight out of remaining checks once `>= 90` triggers",
        ar: "تتخطى جمل `if` المنفصلة البقية تلقائيا بمجرد تحقق الأولى"
      },
      {
        en: "Writing `else if` checks from ascending lowest first (`>=60` before `>=90`) returns A cleanly",
        ar: "كتابة `else if` تصاعديا (`>=60` ثم `>=90`) تعيد التقدير الصحيح للـ 95"
      },
      {
        en: "Compilers merge separate `if` statements automatically into disjoint switch blocks",
        ar: "يدمج المترجم جمل `if` المنفصلة تلقائيا في حالات متنافية"
      }
    ],
    explanation: {
      en: "Mutually exclusive brackets need `if / else if` ordered cleanly (e.g., highest threshold downward) so the first matching tier wins alone.",
      ar: "استخدم `if / else if` من الأكبر للأصغر للفئات المتنافية كي تتوقف السلسلة عند أول شريحة مطابقة."
    }
  },
  {
    id: "V2-PF-013",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Falsy Zero vs Nullish ??",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "javascript",
    codeSnippet: "const timeout = userConfig.timeout || 5000; // userConfig.timeout = 0",
    question: {
      en: "A user explicitly sets `timeout = 0`. Why is `userConfig.timeout || 5000` a classic JavaScript/Python truthiness bug, and how does JS's `??` fix it?",
      ar: "ضبط المستخدم `timeout = 0` صراحة. لماذا يمثل التعبير `userConfig.timeout || 5000` خطأ شائعا في القيم الزائفة (Truthy/Falsy)، وكيف يعالجه معامل `??`؟"
    },
    correct: {
      en: "`0` is falsy so `||` swaps it for `5000`; `??` falls back ONLY on nullish values",
      ar: "`0` قيمة falsy فيبدله `||` بـ `5000`؛ بينما `??` لا يتحرك إلا مع `null` و `undefined`"
    },
    distractors: [
      {
        en: "Operator `??` classifies empty string `\"\"` and numeric `0` as missing values identically to OR `||`",
        ar: "يعامل معامل `??` القيمة الصفرية `0` والنص الفارغ كقيم مفقودة تماما مثل معامل المنطق `||`"
      },
      {
        en: "Numeric `0` evaluates truthy inside JavaScript boolean operators globally",
        ar: "العدد `0` يُعتبر true دائما في معاملات JavaScript المنطقية"
      },
      {
        en: "Using `&&` instead of `??` returns valid integer `0` safely whenever null appears",
        ar: "استخدام `&&` بدلا من `??` يحفظ الصفر عند غياب القيمة"
      }
    ],
    explanation: {
      en: "Always check `value ?? default` (or Python `if value is None:`) rather than truthiness (`||` / `or`) whenever `0`, `false`, or `\"\"` are valid inputs!",
      ar: "في كل مرة يكون `0` أو `false` أو `\"\"` مدخلا مشروعا، تجنب `||` واستخدم فحص `null`/`undefined` الصريح (`??`)."
    }
  },
  {
    id: "V2-PF-014",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Floating-Point Equality Epsilon",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does `if (0.1 + 0.2 == 0.3)` evaluate FALSE in IEEE-754 floating-point math (JS, Python, C++), and how do engineers compare continuous floats safely?",
      ar: "لماذا يعطي الشرط `if (0.1 + 0.2 == 0.3)` النتيجة FALSE في معيار الأعداد العائمة IEEE-754 (في C++ و Python و JS)، وكيف نقارنها بأمان؟"
    },
    correct: {
      en: "`0.1` & `0.2` loop in binary; compare `abs(a-b) < 1e-9` or use cents/Decimal",
      ar: "`0.1` و `0.2` دورية بالثنائي؛ قارن بهامش `1e-9` أو استعمل القروش/Decimal"
    },
    distractors: [
      {
        en: "Standard IEEE 64-bit floats physically encode digits natively in decimal pins inside DRAM chips",
        ar: "تخزن الأعداد العشرية القياسية الأرقام بالنظام العشري الطبيعي مباشرة داخل شرائح الذاكرة العشوائية"
      },
      {
        en: "Using 64-bit `double` instead of 32-bit `float` makes `0.1 + 0.2 === 0.3` exact bit-for-bit",
        ar: "استخدام `double` ذات 64 بت يجعل `0.1 + 0.2 === 0.3` متطابقتين بالضبط"
      },
      {
        en: "Floating comparisons fail ONLY in web browsers never inside C++ servers",
        ar: "مقارنة الكسور تفشل في المتصفح فقط لا في خوادم C++"
      }
    ],
    explanation: {
      en: "Binary base-2 approximates base-10 fifths like base-10 approximates `1/3 = 0.3333...`. Never use `==` on doubles or float currency!",
      ar: "مثلما لا نكتب `1/3` منتهيا عشريا، لا يكتب `1/10` منتهيا ثنائيا؛ قاعدة أساسية للنقود هي عدم استعمال `float/double` إطلاقا."
    }
  },
  {
    id: "V2-PF-015",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-boolean-logic",
    domain: "Programming Fundamentals",
    topic: "Conditionals & Boolean Logic",
    subtopic: "Early Return Guard Clauses",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How do 'Guard Clauses (Early Returns)' clean up deeply nested 5-level 'Arrowhead' `if { if { if { ... }}}` code?",
      ar: "كيف تعالج 'شروط الحراسة / الإرجاع المبكر' (Guard Clauses / Early Returns) مشكلة الشيفرة المتداخلة العميقة (`if { if { if ... }}`)؟"
    },
    correct: {
      en: "Exit early on bad states at top (`if (!user) return;`), keeping logic flat",
      ar: "الخروج مبكرا عند الحالات المانعة بالأعلى لتبقى الشيفرة الرئيسية مسطحة"
    },
    distractors: [
      {
        en: "Nest every error-handling check deep inside five trailing trailing `else` indentation pyramids deliberately",
        ar: "دفع جميع فحوصات الخطأ والتأكد إلى أعماق أهرامات متداخلة من جمل `else` في نهاية الدالة عمدا"
      },
      {
        en: "Delete preconditions altogether assuming callers pass valid non-null inputs always",
        ar: "حذف فحوصات الصلاحية تماما بافتراض سلامة كل المدخلات"
      },
      {
        en: "Replace function calls directly using raw assembly `goto` labels across modules",
        ar: "استبدال الدوال بقفزات `goto` بين الملفات"
      }
    ],
    explanation: {
      en: "Shallow flat functions with clear early returns read top-to-bottom effortlessly with zero mental stack juggling of 5 open `else` scopes.",
      ar: "الإرجاع المبكر يزيل الحاجة لتتبع أقواس `else` المتراكمة بعد عشرات الأسطر ويجعل قراءة السلوك الصحيح مباشرة."
    }
  },

  // unit-loops-foundations: 11 Qs across 2 sessions (6 + 5)
  {
    id: "V2-PF-016",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "While Loops & Invariants",
    subtopic: "while vs do-while Execution",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When the entry condition starts FALSE on the first check, how many times do the loop bodies of `while (cond)` vs `do { ... } while (cond);` execute?",
      ar: "عندما يكون الشرط `false` منذ اللحظة الأولى، كم مرة يتنفذ جسم حلقة `while (cond)` مقابل حلقة `do { ... } while (cond);`؟"
    },
    correct: {
      en: "`while`: `0` runs; `do-while`: `1` run before post-test check",
      ar: "`while`: `0` مرة؛ `do-while`: `1` مرة حتما قبل الفحص البعدي"
    },
    distractors: [
      {
        en: "Both `while` and `do-while` run exactly 1 time before testing conditions",
        ar: "تتنفذ كلا الحلقتين مرة واحدة قبل الفحص"
      },
      {
        en: "`do-while` runs `0` times whereas `while` throws runtime boundary faults",
        ar: "`do-while` تتنفذ 0 مرة و `while` تطلق خطأ وقت التشغيل"
      },
      {
        en: "`do-while` runs infinitely when condition initializes cleanly to `false`",
        ar: "تستمر `do-while` إلى ما لا نهاية عند بداية false"
      }
    ],
    explanation: {
      en: "Pre-test (`while`) checks BEFORE first step (safe for 0 items); Post-test (`do-while`) checks AFTER each iteration (>= 1 execution).",
      ar: "الفحص القبلي يحمي الحلقات عند وجود 0 عنصر، والفحص البعدي يناسب الأفعال التي لا بد أن تجري مرة على الأقل كطلب الإدخال."
    }
  },
  {
    id: "V2-PF-017",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "While Loops & Invariants",
    subtopic: "Infinite Loop State-Update Bug",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "python",
    codeSnippet: "i = 10\nwhile i > 0:\n    print(i)\n    if i % 2 == 0:\n        continue\n    i -= 1",
    question: {
      en: "What happens immediately on the VERY FIRST iteration (`i = 10`) in the Python `while` loop above?",
      ar: "ماذا يحدث فورا عند أول دورة (`i = 10`) في حلقة `while` أعلاه؟"
    },
    correct: {
      en: "Infinite loop printing `10` forever (`continue` skips `i -= 1` every pass!)",
      ar: "حلقة لا نهائية تطبع `10` للأبد لأن `continue` تتخطى سطر `i -= 1`!"
    },
    distractors: [
      {
        en: "Outputs decreasing countdown sequence `10, 9, 8, ..., 1` and terminates gracefully at zero loop exit",
        ar: "تطبع السلسلة التنازلية من `10` حتى `1` كاملة ثم تخرج من الحلقة الشرطية بأمان تام"
      },
      {
        en: "Prints strictly odd values `9, 7, 5, 3, 1` skipping evens cleanly",
        ar: "تطبع الأعداد الفردية `9, 7, 5, 3, 1` فقط"
      },
      {
        en: "Breaks out of the `while` loop immediately on `i = 10`",
        ar: "تخرج من الحلقة تماما عند `10`"
      }
    ],
    explanation: {
      en: "Classic `while` + `continue` bug! Unlike `for` loops whose increment runs in the header, `continue` inside `while` jumps straight to condition re-check BEFORE updates below it.",
      ar: "خطأ شائع جدا: في `while` يقفز `continue` نحو فحص الشرط مباشرة متجاوزا التحديثات الموجودة بعده، فينحبس المتغير عند `10`."
    }
  },
  {
    id: "V2-PF-018",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "While Loops & Invariants",
    subtopic: "Loop Invariant Proof Concept",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What are the three stages of proving an algorithm's Loop Invariant (`P` holds true before, during, and after a `while` loop)?",
      ar: "ما المراحل الثلاث لإثبات صحة خوارزمية عبر 'ثابت الحلقة' (Loop Invariant)؟"
    },
    correct: {
      en: "Init (before step 1), Maintenance (each pass), Termination (valid at exit)",
      ar: "التهيئة بالبداية، الحفاظ في كل خطوة، والانتهاء بثبوت النتيجة عند الخروج"
    },
    distractors: [
      {
        en: "Compilation optimization stages, heap memory allocation leaks, and periodic mark-sweep GC cycles",
        ar: "مراحل تحسين المترجم البرمجي، وتسرب ذاكرة الـ Heap، ودورات جمع القمامة الدورية"
      },
      {
        en: "Proving that loop variables stay strictly unchanged across all iterations forever",
        ar: "إثبات عدم تغير قيمة متغيرات الحلقة مطلقا"
      },
      {
        en: "Checking strictly the final iteration without verifying initial boundary states",
        ar: "فحص الدورة الأخيرة فقط دون الحالات الابتدائية"
      }
    ],
    explanation: {
      en: "Loop Invariants work like mathematical induction for loops - keeping `maxSoFar` = max over seen prefix `[0..i-1]` guarantees `maxSoFar` equals global max when `i == n`!",
      ar: "ثابت الحلقة يشبه الاستقراء الرياضي وهو أقوى أداة ذهنية لتأكيد حدود المصفوفات (`<` أم `<=`) في البحث الثنائي والفرز."
    }
  },
  {
    id: "V2-PF-019",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "While Loops & Invariants",
    subtopic: "Digit Extraction with While",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: "n = 482\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)",
    question: {
      en: "Why is `while n > 0` preferred over a fixed `for i in range(...)` for processing digits of an arbitrary positive integer `n`?",
      ar: "لماذا يفضَّل استخدام `while n > 0` على `for` ذات عدد تكرارات ثابت لمعالجة خانات أي عدد صحيح موجب `n`، وما الناتج المطبوع أعلاه؟"
    },
    correct: {
      en: "Stops once `n` reaches `0`; outputs `14`",
      ar: "يتوقف عندما يصبح `n` صفرا؛ الناتج `14`"
    },
    distractors: [
      {
        en: "Loops infinitely over `482` unchanged because `%` leaves original `n` untouched",
        ar: "يطبع `482` في حلقة لا نهائية لأن باقي القسمة لا يغير `n` أبدا"
      },
      {
        en: "Runs infinitely unless integer strings cast back into floats",
        ar: "يدور للأبد ما لم تحول الأعداد لعشرية"
      },
      {
        en: "Prints `3` counting the digit count rather than digit values",
        ar: "يطبع `3` عددا للخانات بدلا من مجموعها"
      }
    ],
    explanation: {
      en: "Event/condition-driven stopping (`n > 0`, sentinel input `-1`, convergence tolerance) maps naturally to `while`; known counts map to `for`.",
      ar: "تقسيم `n //= 10` يقلص الخانات تدريجيا بمقدار `O(log10 n)` دورة حتى ينتهي عند 0."
    }
  },
  {
    id: "V2-PF-020",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "While Loops & Invariants",
    subtopic: "Sentinel Loop Termination",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a Sentinel-Controlled Loop reading user test scores until `-1` is entered (`sum += score`), why MUST you read and check `score != -1` BEFORE adding `score` to `sum`?",
      ar: "في حلقة القراءة المحروسة بعلامة توقف (Sentinel Loop) التي تجمع درجات حتى يدخل المستخدم `-1`، لماذا يجب فحص `score != -1` قبل إضافة الدرجة إلى `sum`؟"
    },
    correct: {
      en: "Stops Fencepost bug where sentinel `-1` gets mistakenly added into sum & count",
      ar: "تجنب تلويث المجموع والعداد بعلامة التوقف `-1` إذا جُمعت قبل فحص التوقف"
    },
    distractors: [
      {
        en: "Inputting negative `-1` triggers unrecoverable division-by-zero runtime traps inside integer accumulators",
        ar: "إدخال القيمة السالبة `-1` يطلق خطأ قسمة على صفر فورا داخل عمليات جمع الأعداد الصحيحة"
      },
      {
        en: "Standard keyboard buffers discard negative integers automatically on `-1` entries",
        ar: "لوحة المفاتيح تحذف `-1` تلقائيا قبل وصولها للبرنامج"
      },
      {
        en: "Reading twice per iteration speeds up RAM memory allocation symmetrically",
        ar: "القراءة المرتين تسرع حجز الذاكرة العشوائية"
      }
    ],
    explanation: {
      en: "Using a Priming Read (`val = read()` before `while val != -1: process(val); val = read()`) or `while True: val = read(); if val == -1: break; process(val)` never contaminates totals!",
      ar: "القراءة الأولية قبل الحلقة (Priming Read) أو الفحص الفوري مع `break` يمنعان احتساب قيمة الخروج ضمن البيانات."
    }
  },
  {
    id: "V2-PF-021",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-while-invariants",
    domain: "Programming Fundamentals",
    topic: "While Loops & Invariants",
    subtopic: "Variant Function Termination Proof",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In Euclid's GCD `while (b != 0) { a, b = b, a % b }`, what Variant (measure) mathematically guarantees the loop ALWAYS terminates rather than running forever?",
      ar: "في خوارزمية إقليدس للقاسم المشترك الأعظم `while (b != 0) { a, b = b, a % b }`، ما المتغير المتناقص (Variant) الذي يثبت رياضيا توقف الحلقة حتما؟"
    },
    correct: {
      en: "Non-negative `b` decreases strictly each pass (`0 <= a % b < b`), halting at `0`",
      ar: "`b` غير السالب يتناقص قطعا بكل خطوة (`0 <= a % b < b`) فيبلغ الصفر حتما"
    },
    distractors: [
      {
        en: "Variable `a` strictly doubles upward on every loop iteration until hardware integer overflow terminates it",
        ar: "يتضاعف المتغير `a` إلى الضعف في كل دورة تكرار حتى يجبره فيضان الأعداد الصحيحة على التوقف"
      },
      {
        en: "Python/C++ compilers cap all `while` blocks internally at 1,000 modulo checks",
        ar: "توقف المترجمات أي حلقة `while` بعد 1000 عملية باقي قسمة"
      },
      {
        en: "`a % b` remains permanently equal to `b` unless both start as prime integers",
        ar: "يظل `a % b` مساويا لـ `b` ما لم يكن العددان أوليين"
      }
    ],
    explanation: {
      en: "Finding a non-negative integer 'variant' strictly shrinking every pass is the rigorous way to guarantee termination on ANY `while` loop!",
      ar: "إثبات وجود مقدار صحيح غير سالب يتناقص باستمرار هو البرهان القياسي على انتهاء الحلقات (بل ويسرع إثبات التعقيد الزمني)."
    }
  },

  // sess-loop-for-nested (5)
  {
    id: "V2-PF-022",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "For & Nested Loops",
    subtopic: "Off-by-One Count Bounds",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How many iterations execute across `for (int i = 0; i < N; i++)` vs `for (int i = 0; i <= N; i++)` when `N = 5`?",
      ar: "كم عدد التكرارات المنفذة في `for (int i = 0; i < N; i++)` مقابل `for (int i = 0; i <= N; i++)` عندما تكون `N = 5`؟"
    },
    correct: {
      en: "`i < 5`: `5` runs (`0..4`); `i <= 5`: `6` runs (`0..5`, off-by-one risk!)",
      ar: "`i < 5`: `5` دورات؛ `i <= 5`: `6` دورات (خطأ زيادة واحد!)"
    },
    distractors: [
      {
        en: "`i < 5` runs `4` times while `i <= 5` runs `5` times cleanly matching array length",
        ar: "`i < 5` تدور `4` مرات و `i <= 5` تدور `5` مرات"
      },
      {
        en: "Both execute `5` iterations identically across 0-indexed arrays",
        ar: "كلاهما يدور `5` مرات تماما"
      },
      {
        en: "`i <= 5` skips `0` automatically starting strictly from index `1`",
        ar: "الحلقة `i <= 5` تتجاهل `0` وتبدأ من `1`"
      }
    ],
    explanation: {
      en: "Half-open `[0, N)` contains exact count `N - 0 = N` items (`[0 .. N-1]`), matching 0-based array indices cleanly!",
      ar: "الفترة نصف المفتوحة `[0, N)` تحوي `N` عنصرا بالتمام من `0` إلى `N-1` وهي العرف الذهبي لمنع أخطاء Off-by-One."
    }
  },
  {
    id: "V2-PF-023",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "For & Nested Loops",
    subtopic: "break vs continue in Nested Loops",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: "count = 0\nfor i in range(3):\n    for j in range(4):\n        if j == 2:\n            break\n        count += 1\nprint(count)",
    question: {
      en: "Remembering that `break` exits ONLY its immediate innermost enclosing loop, what value prints?",
      ar: "بتذكر أن `break` يخرج فقط من أقرب حلقة داخلية تحويه، ما الناتج المطبوع في الكود أعلاه؟"
    },
    correct: {
      en: "`6` (`j` runs `0, 1` before `break` -> 2 times across 3 outer steps)",
      ar: "`6` (الداخلية تدور عند `j=0, 1` وتخرج، فتتكرر 2×3 = 6)"
    },
    distractors: [
      {
        en: "`2` (because `break` exits BOTH nested loops cleanly at `i=0, j=2`)",
        ar: "`2` (لأن `break` يكسر الحلقتين معا عند أول توقف)"
      },
      {
        en: "`12` (because `break` only skips `j == 2` like `continue`)",
        ar: "`12` (لأن `break` يواصل بقية القيم)"
      },
      {
        en: "`9` (`j` stops at `3` for each row `i`)",
        ar: "`9` (تعمل `j` ثلاث مرات لكل صف)"
      }
    ],
    explanation: {
      en: "`break` exits ONE loop level only; to exit both nested loops cleanly, extract a helper function and `return` early!",
      ar: "كلمة `break` تكسر حلقة واحدة فقط؛ وإذا احتجت كسر حلقتين متداخلتين فالأسلوب الأنظف وضعهما في دالة واستخدام `return`."
    }
  },
  {
    id: "V2-PF-024",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "For & Nested Loops",
    subtopic: "Triangular Nested Loop Complexity",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "cpp",
    codeSnippet: "for (int i = 0; i < n; i++) {\n  for (int j = i + 1; j < n; j++) {\n    checkPair(i, j);\n  }\n}",
    question: {
      en: "How many times does `checkPair(i, j)` execute in the triangular pair-checking nested loop (`j` starts at `i + 1`), and what is its Big-O complexity?",
      ar: "كم مرة تُستدعى `checkPair(i, j)` في الحلقة المثلثية أعلاه (تبدأ `j` من `i + 1`)، وما تعقيدها الزمني؟"
    },
    correct: {
      en: "`n * (n - 1) / 2` calls -> still `O(n^2)` (quadratic, NOT `O(n log n)`!)",
      ar: "`n * (n - 1) / 2` مرة -> ولا يزال تعقيدها تربيعيا `O(n^2)` (وليس `O(n log n)`!)"
    },
    distractors: [
      {
        en: "`n * log2(n)` calls -> `O(n log n)` because inner range shrinks each pass",
        ar: "`n * log2(n)` مرة -> `O(n log n)` لأن الحلقة الداخلية تقصر تدريجيا"
      },
      {
        en: "`n` calls -> `O(n)` linear because `j` tracks `i + 1` upward",
        ar: "`n` مرة -> تعقيد خطي `O(n)`"
      },
      {
        en: "`n^2` exact calls because `j` starts at `0` unconditionally",
        ar: "`n^2` بالتمام مثل البدء من الصفر"
      }
    ],
    explanation: {
      en: "`(n-1) + (n-2) + ... + 1 = n(n-1)/2 = (1/2)n^2 - n/2`. Dropping constant `1/2`, it remains `Theta(n^2)` - roughly 5x10^9 ops if `n=100,000`!",
      ar: "توفير النصف بالبدء من `i+1` يقلص الثابت إلى `1/2` فقط لكن الرتبة التربيعية `O(n^2)` تبقى كما هي!"
    }
  },
  {
    id: "V2-PF-025",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "For & Nested Loops",
    subtopic: "Loop Counter Mutation Trap",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why should you NEVER delete items directly from the same list/array WHILE iterating forward by index `for (int i = 0; i < arr.size(); i++)` without adjusting `i`?",
      ar: "لماذا ينبغي ألا تحذف عناصر مباشرة من قائمة أو مصفوفة أثناء الدوران للأمام بفهرس `i++` دون تعديل الفهرس أو المسح عكسيا؟"
    },
    correct: {
      en: "Removing `i` shifts `i+1` into `i`, then `i++` steps past that shifted element!",
      ar: "الحذف يزحف `i+1` لخانة `i`، ثم `i++` تقفز فوق العنصر المزاح وتتركه دون فحص!"
    },
    distractors: [
      {
        en: "Deleting any element inserts temporary `null` placeholder holes automatically into dynamic arrays",
        ar: "حذف عنصر يترك خانات `null` مؤقتة تلقائيا في مكانه داخل القوائم الديناميكية كلها"
      },
      {
        en: "Loop headers freeze `arr.size()` statically at loop entry ignoring array shrinking",
        ar: "تجمد الحلقة طول المصفوفة وتمنع تغيره أصلا"
      },
      {
        en: "Deleting elements inside loops accelerates deletion speed to O(1) everywhere",
        ar: "الحذف أثناء الدوران يجعل الحذف دائما O(1)"
      }
    ],
    explanation: {
      en: "And repeated middle `.erase()` / `.splice()` during iteration also turns linear work into `O(N^2)` shifting! Prefer `filter` into a fresh list or two-pointer in-place compaction (`O(N)`).",
      ar: "الحذف المتكرر يقفز فوق العناصر ويسبب تعقيدا تربيعيا؛ والبديل الأنظف بناء قائمة جديدة بالترشيح (`filter`) أو الضغط بمؤشرين في `O(N)`."
    }
  },
  {
    id: "V2-PF-026",
    unitId: "unit-loops-foundations",
    sessionId: "sess-loop-for-nested",
    domain: "Programming Fundamentals",
    topic: "For & Nested Loops",
    subtopic: "Halving/Doubling O(log N) Loop",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    codeLanguage: "cpp",
    codeSnippet: "for (long long p = 1; p <= n; p *= 2) {\n  work(p);\n}",
    question: {
      en: "If `n = 1,024`, how many times does `work(p)` execute in the multiplicative `for` loop above, and what is its Big-O time?",
      ar: "إذا كانت `n = 1,024`، كم مرة تُنفذ `work(p)` في الحلقة الضربية أعلاه، وما تعقيدها الزمني؟"
    },
    correct: {
      en: "`11` runs -> `O(log n)`!",
      ar: "`11` مرة -> `O(log n)`!"
    },
    distractors: [
      {
        en: "`512` runs scaling linearly as `O(n / 2)` per step",
        ar: "`512` مرة بالتناقص الخطي `O(n / 2)` لكل دورة"
      },
      {
        en: "`512` times -> `O(n / 2)` linear",
        ar: "`512` مرة -> خطي `O(n / 2)`"
      },
      {
        en: "`32` times -> `O(sqrt(n))`",
        ar: "`32` مرة -> `O(sqrt(n))`"
      }
    ],
    explanation: {
      en: "Careful of `p = 0`: always verify step variables multiplying (`p *= 2`) start nonzero (`p = 1`) and won't overflow signed 32-bit `int` cleanly (use `long long`!).",
      ar: "أي حلقة تضاعف أو تقسم على ثابت (`p *= 2` أو `p /= 2`) تدور `O(log n)` مرة فقط؛ مع الحذر من البدء بـ `0` أو فيضان الضرب قرب الحد الأعلى."
    }
  },

  // unit-functions-foundations: sess-fn-pure-closures (4)
  {
    id: "V2-PF-027",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Functions & Closures",
    subtopic: "Pure Functions & Referential Transparency",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What TWO strict rules qualify a function as a 'Pure Function'?",
      ar: "ما الشرطان الصارمان اللذان يجعلانا نسمي الدالة 'دالة نقية' (Pure Function)؟"
    },
    correct: {
      en: "Deterministic (same args -> same return) AND zero external mutations or I/O",
      ar: "حتمية (نفس المدخلات تعطي نفس النتيجة) وبلا آثار جانبية أو تعديل خارجي"
    },
    distractors: [
      {
        en: "Always returns `void` mutating global state counters safely without accepting explicit input args",
        ar: "ترجع `void` دائما وتحدث العدادات العامة مباشرة دون استقبال أي معاملات صريحة"
      },
      {
        en: "Always sorts its input arrays in place destroying original array order cleanly",
        ar: "فرز المصفوفة الداخلة في مكانها مغيرةً ترتيب بيانات المستدعي"
      },
      {
        en: "Executes exclusively inside Python without using local variables or `return` statements",
        ar: "العمل داخل Python دون استخدام متغيرات محلية أو جملة `return`"
      }
    ],
    explanation: {
      en: "Pure functions are trivially testable (no mocks!), safely cacheable/memoizable, and inherently race-free across parallel CPU threads!",
      ar: "الدالة النقية يسهل اختبارها وتخزين نتائجها مؤقتا وتشغيلها بأمان عبر خيوط متوازية لأنها معزولة تماما."
    }
  },
  {
    id: "V2-PF-028",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Functions & Closures",
    subtopic: "Mutable Default Argument Trap",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "python",
    codeSnippet: "def add_item(x, items=[]):\n    items.append(x)\n    return items\n\nprint(add_item(1))\nprint(add_item(2))",
    question: {
      en: "What notorious Python surprise prints from calling `add_item(1)` then `add_item(2)` above?",
      ar: "ما المفاجأة الشهيرة في لغة Python التي تُطبع عند استدعاء `add_item(1)` ثم `add_item(2)` في الكود أعلاه؟"
    },
    correct: {
      en: "`[1]` then `[1, 2]`: mutable default `items=[]` persists across calls",
      ar: "`[1]` ثم `[1, 2]`: لأن القائمة الافتراضية `[]` تُنشأ مرة واحدة فقط"
    },
    distractors: [
      {
        en: "Prints `[1]` then `[2]` consistently using fresh empty lists allocated automatically per call",
        ar: "يطبع `[1]` ثم `[2]` بقائمة جديدة تماما ومستقلة في الذاكرة عند كل استدعاء جديد للدالة"
      },
      {
        en: "Throws SyntaxError immediately because Python forbids default arguments completely",
        ar: "يرمي خطأ نحوي فورا لمنع القيم الافتراضية"
      },
      {
        en: "Returns `None` on second call skipping append mutations",
        ar: "يعيد `None` في النداء الثاني"
      }
    ],
    explanation: {
      en: "Always use `def add_item(x, items=None): if items is None: items = []` cleanly for mutable defaults in Python!",
      ar: "الحل القياسي: تعيين الافتراضي إلى `None` ثم إنشاء قائمة جديدة `[]` داخل جسم الدالة عند الحاجة."
    }
  },
  {
    id: "V2-PF-029",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Functions & Closures",
    subtopic: "Lexical Closure State",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "javascript",
    codeSnippet: "function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}\nconst a = makeCounter();\nconst b = makeCounter();\nconsole.log(a(), a(), b());",
    question: {
      en: "Even after `makeCounter()` returns and pops off the Call Stack, why do `a()` and `b()` remember private counts printing `1, 2, 1`?",
      ar: "حتى بعد انتهاء `makeCounter()` وخروجها من مكدس الاستدعاءات، لماذا يحتفظ العدادان `a()` و `b()` بحالتيهما مستقلتين ويطبعان `1, 2, 1`؟"
    },
    correct: {
      en: "Closures: each returned function retains its own private heap `n` scope ref",
      ar: "الإغلاق المعجمي: تحتفظ كل دالة مرجعة بمرجع خاص ومستقل لمتغيرها `n` بالذاكرة"
    },
    distractors: [
      {
        en: "Prints sequential `1, 2, 3` cleanly because returned closures share one hidden global counter always",
        ar: "يطبع تسلسل `1, 2, 3` لأن كل الدوال المستنسخة تتشارك متغيرا عاما مخفيا واحدا في البرنامج"
      },
      {
        en: "Throws ReferenceError immediately because local variable `n` always vanishes upon function return",
        ar: "يطلق خطأ لأن المتغير المحلي يموت دائما فور عودة الدالة"
      },
      {
        en: "Prints `0, 0, 0` cleanly due to post-increment returning unchanged state",
        ar: "يطبع `0, 0, 0` دائما"
      }
    ],
    explanation: {
      en: "Closures bundle Function + captured Lexical Scope enabling private encapsulation, memoization wrappers, and React hooks.",
      ar: "الإغلاق يجمع الدالة مع بيئتها المعجمية، مما يتيح حفظ حالة خاصة نظيفة لكل نسخة (`a` منفصل عن `b`)."
    }
  },
  {
    id: "V2-PF-030",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Functions & Closures",
    subtopic: "Pass-by-Value vs Reference Mutation",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    codeLanguage: "javascript",
    codeSnippet: "function f(obj) {\n  obj.x = 99;\n  obj = { x: 1 };\n}\nconst o = { x: 5 };\nf(o);\nconsole.log(o.x);",
    question: {
      en: "Passing object `o` (`{x: 5}`) by object-reference sharing (Python/JS/Java), what does `console.log(o.x)` print after `f(o)` completes?",
      ar: "عند تمرير الكائن `o` (`{x: 5}`) ومحاولة تعديله وإعادة إسناده داخل `f(obj)`، ماذا يطبع `console.log(o.x)` بعد انتهاء الدالة؟"
    },
    correct: {
      en: "`99`: editing `obj.x` mutates shared object; `obj = {x: 1}` rebinds locally",
      ar: "`99`! لأن `obj.x` يعدل المشترك؛ بينما `obj = {x: 1}` يغير المحلي فقط"
    },
    distractors: [
      {
        en: "Prints `1` cleanly because assigning `obj = {x: 1}` automatically overwrites caller variable `o` globally too",
        ar: "يطبع `1` لأن إعادة إسناد المعامل المحلي داخل الدالة تستبدل الكائن الخارجي في الذاكرة العامة"
      },
      {
        en: "`5` because object parameters pass full deep-cloned copies everywhere automatically",
        ar: "`5` لأن الكائنات تُنسخ بعمق تلقائيا عند التمرير"
      },
      {
        en: "`undefined` because `obj = {x: 1}` clears garbage references synchronously",
        ar: "`undefined` لأن إعادة التوجيه تحذف الكائن"
      }
    ],
    explanation: {
      en: "Pass-by-sharing ('pass reference BY value'): mutating fields mutates the heap object; reassigning the parameter variable itself never alters caller's binding.",
      ar: "المرجع نفسه يمرر بالقيمة: لذا تستطيع تغيير محتويات الصندوق المشترك، لكن استبدال مؤشر الصندوق محليا لا يحرك مؤشر المستدعي."
    }
  },

  // unit-memory-foundations: 6 Qs across 2 sessions (5 + 1)
  {
    id: "V2-PF-031",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Stack vs Heap Mechanics",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why is allocating a local primitive variable on the Call Stack orders of magnitude faster than calling `malloc`/`new` on the Heap?",
      ar: "لماذا يعد تخصيص متغير محلي على مكدس الاستدعاءات (Stack) أسرع بمراحل كثيرة من طلب ذاكرة على الـ Heap عبر `malloc`/`new`؟"
    },
    correct: {
      en: "Stack shifts `SP` in 1 instruction; Heap hunts free lists & coordinates threads",
      ar: "المكدس يحرك مؤشره بخطوة؛ أما Heap فيبحث بقوائم الفراغ وينسق أقفال الخيوط"
    },
    distractors: [
      {
        en: "Stack variables physically reside directly inside NVMe flash blocks bypassing motherboard RAM slots",
        ar: "تقيم متغيرات المكدس فيزيائيا داخل أقراص NVMe مباشرة متجاوزة شرائح الذاكرة الرئيسية"
      },
      {
        en: "Heap memory supports only 16-bit integers whereas Stack stores unbounded multi-GB images",
        ar: "لا تتسع ذاكرة Heap إلا لأعداد 16 بت بينما يخزن المكدس صورا بالغيغابايت"
      },
      {
        en: "Stack frames stay alive forever across the entire application lifetime until machine reboot",
        ar: "تظل إطارات المكدس حية للأبد حتى إطفاء الحاسوب"
      }
    ],
    explanation: {
      en: "Stack = fast fixed LIFO per-thread local frames (~few MB max!). Heap = huge flexible long-lived dynamic pool managed explicitly or by GC.",
      ar: "المكدس فائق السرعة ومرتبط بعمر الدالة ومحدود الحجم، أما الـ Heap فواسع ويدعم الكائنات ديناميكية الحجم والمستمرة بعد رجوع الدالة."
    }
  },
  {
    id: "V2-PF-032",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Stack Overflow Cause",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which two coding mistakes most commonly trigger a fatal `StackOverflow` crash?",
      ar: "ما السببان البرمجيان الأكثر شيوعا لحدوث خطأ فيضان المكدس القاتل (`StackOverflow`)؟"
    },
    correct: {
      en: "Unbounded deep recursion (`N~10^6`) or massive local stack arrays (`huge[5e6]`)",
      ar: "عودية عميقة/لانهائية أو حجز مصفوفة محلية عملاقة مباشرة على ذاكرة المكدس"
    },
    distractors: [
      {
        en: "Forgetting to invoke explicit `free()` over heap chunks allocated dynamically via `malloc()` in C files",
        ar: "نسيان استدعاء `free()` على الكتل المحجوزة ديناميكيا عبر `malloc` داخل ملفات برنامج C"
      },
      {
        en: "Allocating dynamically resized `std::vector` objects on Heap with empty sizes",
        ar: "حجز متجهات ديناميكية فارغة على الـ Heap"
      },
      {
        en: "Closing open network sockets cleanly after reading HTTP status bytes",
        ar: "إغلاق مقابس الشبكة بعد قراءة حالة HTTP"
      }
    ],
    explanation: {
      en: "Stack size per thread defaults to only ~1-8 MB! Put large arrays on the Heap (`vector` / `new`) and switch deep `O(N)` recursion to iterative loops when `N` can exceed `~10^4`.",
      ar: "سعة المكدس ضئيلة (1 إلى 8 ميغابايت غالبا)؛ لذا توضع المصفوفات الكبيرة في الـ Heap، وتستبدل العودية العميقة بحلقة تكرارية."
    }
  },
  {
    id: "V2-PF-033",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Return Pointer to Local Stack Variable Bug",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "c",
    codeSnippet: "int* makeNum() {\n  int x = 42;\n  return &x;  // BUG!\n}",
    question: {
      en: "Why is returning `&x` (the address of local stack variable `x`) Undefined Behavior in C/C++?",
      ar: "لماذا يعد إرجاع عنوان المتغير المحلي `&x` من دالة C/C++ خطأ جسيما وسلوكا غير معرف (Undefined Behavior)؟"
    },
    correct: {
      en: "`makeNum`'s stack frame vanishes on return, leaving a Dangling Pointer overwritten next",
      ar: "يزول إطار المكدس عند العودة ويبقى المؤشر معلقا (Dangling) يتلف بأول نداء تالٍ"
    },
    distractors: [
      {
        en: "C compilers transparently promote any `&x` local stack pointer onto permanent global heap RAM",
        ar: "يرقي مترجم لغة C عناوين المتغيرات المحلية تلقائيا نحو الذاكرة الديناميكية الدائمة عند إرجاعها"
      },
      {
        en: "`int` literals stay protected in read-only BIOS registers forever",
        ar: "تظل الأعداد الصحيحة محمية في مسجلات BIOS دائما"
      },
      {
        en: "Address-of operator `&` allocates zero-initialized dynamic RAM cleanly",
        ar: "المعامل `&` يخصص ذاكرة ديناميكية مهيأة تلقائيا"
      }
    ],
    explanation: {
      en: "If data must outlive the calling function, return by value (`int` / smart handle) or allocate dynamically on the Heap (`unique_ptr` / Rust borrow checker blocks returning `&x` at compile time!).",
      ar: "إذا احتجت بقاء الكائن بعد خروج الدالة أرجعه بالقيمة أو خصصه على الـ Heap بمؤشر ذكي؛ ومترجم Rust يمنع هذا الخطأ أساسا وقت الترجمة."
    }
  },
  {
    id: "V2-PF-034",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Static/Text vs Stack vs Heap",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Match C/C++ variables into their correct OS memory segments: compiled functions, `static int globalCnt = 0`, `new User()`, and function local `int temp`.",
      ar: "وزع متغيرات برنامج C/C++ التالية على مقاطع الذاكرة الصحيحة: الدوال المترجمة، و `static int cnt=0`، و `new User()`، والمتغير المحلي `int temp`."
    },
    correct: {
      en: "Code -> Text; `static` -> Data/BSS; `new User()` -> Heap; local `temp` -> Stack",
      ar: "الدوال -> Text؛ الساكن -> Data؛ `new User()` -> Heap؛ والمحلي `temp` -> المكدس Stack"
    },
    distractors: [
      {
        en: "Local variable `temp` lives in Code Text; compiled functions sit in Heap; objects reside on Call Stack",
        ar: "المتغير المحلي يقيم في مقطع الشيفرة Text؛ الدوال في الـ Heap؛ والكائنات في إطارات المكدس"
      },
      {
        en: "Every variable and compiled function resides strictly inside Call Stack frames together",
        ar: "كل المتغيرات والدوال تقيم جميعها في إطار Stack واحد"
      },
      {
        en: "`new User()` allocates inside Read-Only BSS preventing modification",
        ar: "يحجز `new User()` في مقطع للقراءة فقط لا يقبل التعديل"
      }
    ],
    explanation: {
      en: "Text holds read-only executable machine code, Data/BSS holds static/global lifetimes for program duration, Heap holds dynamic allocations, and Stack handles call-frame locals.",
      ar: "وضوح خريطة الذاكرة يفسر لك لماذا تموت المتغيرات المحلية، وتدوم الساكنة، وتتسع الـ Heap."
    }
  },
  {
    id: "V2-PF-035",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-stack-vs-heap",
    domain: "Programming Fundamentals",
    topic: "Memory Management",
    subtopic: "Garbage Collection Reference Cycles",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do naive Reference-Counting memory managers leak circular islands (`Node A -> B` and `B -> A` with zero external references), whereas Tracing Mark-and-Sweep GCs (JVM/.NET/V8) reclaim them cleanly?",
      ar: "لماذا يتسرب مجمّع القمامة المعتمد على عدّ المراجع البسيط (Reference Counting) مع الحلقات الدائرية (`A <-> B`)، بينما ينجح Mark-and-Sweep في تنظيفها؟"
    },
    correct: {
      en: "Cyclic refcounts stay `>= 1` forever; Mark-Sweep traces GC roots to free isolated islands",
      ar: "العداد بالدورة لا يبلغ صفرا؛ أما Mark-Sweep فيبدأ من الجذور الحية ويمسح الجزر المعزولة"
    },
    distractors: [
      {
        en: "Reference counting runtime collectors automatically destroy objects once counts exceed numeric limit 2",
        ar: "عداد المراجع يحذف الكائنات من الذاكرة تلقائيا بمجرد أن يتجاوز عدد المراجع القيمة اثنين دائما"
      },
      {
        en: "Mark-and-Sweep ignores Stack root variables clearing all allocated application memory uniformly",
        ar: "يتجاهل Mark-and-Sweep جذور المكدس ويمسح كل الذاكرة"
      },
      {
        en: "Circular object references cannot legally form inside object-oriented heap allocations",
        ar: "لا يمكن تكوين مراجع دائرية بين الكائنات في لغات البرمجة الكائنية"
      }
    ],
    explanation: {
      en: "That's why Swift/C++ `shared_ptr` need `weak_ptr` to break cycles, and why CPython pairs refcounting with a periodic cyclic GC collector!",
      ar: "لهذا يستخدم مطورو C++ و Swift مؤشرات ضعيفة (`weak_ptr`/`weak`) لكسر الحلقات، وتدمج Python كاشفا دوريا مع عداد المراجع."
    }
  },
  {
    id: "V2-PF-036",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "Programming Fundamentals",
    topic: "Memory Safety",
    subtopic: "RAII & AddressSanitizer",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What two modern defenses catch or prevent Use-After-Free, Double-Free, and Heap Buffer Overflows in C/C++ development?",
      ar: "ما الآليتان الحديثتان اللتان تمنعان أو تكتشفان أخطاء الاستخدام بعد التحرير (Use-After-Free) والتحرير المزدوج وفيضان الـ Heap في C/C++؟"
    },
    correct: {
      en: "Use RAII/smart pointers (`unique_ptr`, `vector`) plus ASan/UBSan test builds",
      ar: "المؤشرات الذكية و RAII (`unique_ptr`) للتحرير التلقائي مع أدوات ASan بالاختبار"
    },
    distractors: [
      {
        en: "Invoke explicit manual `free(ptr)` three consecutive times across every returning error path manually",
        ar: "استدعاء دالة التحرير `free(ptr)` ثلاث مرات متتالية يدويا عند كل مسار خروج أو خطأ بالدالة"
      },
      {
        en: "Casting all raw buffers blindly to `void*` ignoring array lengths inside loops",
        ar: "تحويل كل المؤشرات إلى `void*` وتجاهل أطوال المصفوفات"
      },
      {
        en: "Disabling compiler warning flags (`-w`) so sanitizer traps never abort tests",
        ar: "تعطيل تحذيرات المترجم كي لا تتوقف الاختبارات عند الفحص"
      }
    ],
    explanation: {
      en: "ASan poisons freed/redzone memory in shadow bytes so out-of-bounds and use-after-free abort immediately with exact stacktraces during tests instead of silently corrupting prod.",
      ar: "أداة ASan تضيف مناطق حراسة حمراء وكشف استخدام بعد التحرير فتوقف الخلل بصمته المعتاد مع تتبع دقيق للسطر المسبب."
    }
  },

  // COMPETITIVE PROGRAMMING (34 needed)
  {
    id: "V2-CP-001",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-constraints-verdicts",
    domain: "Competitive Programming",
    topic: "Contest Fundamentals",
    subtopic: "endl vs newline Flush TLE",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Your C++ solution runs an optimal `O(N)` algorithm on `N = 200,000` queries, yet gets `Time Limit Exceeded (TLE)` simply because it prints answers via `cout << ans << endl;` inside the loop! Why?",
      ar: "حلّك في C++ يملك تعقيدا مثاليا `O(N)` لكنه يحصل على `Time Limit Exceeded` لمجرد كتابتك `cout << ans << endl;` داخل حلقة من `200,000` سطر! ما السبب؟"
    },
    correct: {
      en: "`endl` runs slow OS flush syscalls per line; `'\\n'` + unsynced I/O is 10x+ faster",
      ar: "`endl` يفرغ المخزن بكل سطر؛ `'\\n'` مع فك التزامن أسرع عشرات المرات"
    },
    distractors: [
      {
        en: "`std::endl` dynamically allocates `O(N)` temporary heap arrays per output number causing RAM exhaustion",
        ar: "تحجز `endl` متجهات ذاكرة مؤقتة لكل رقم مطبوع مما يؤدي بسرعة إلى استنفاد ذاكرة الصفحات الافتراضية"
      },
      {
        en: "`'\\n'` omits newline characters completely formatting output onto one single line",
        ar: "المحرف `'\\n'` لا ينزل سطرا جديدا بل يطبع على سطر واحد"
      },
      {
        en: "Disabling `sync_with_stdio` switches C++ arithmetic cleanly into floating-point registers",
        ar: "إيقاف التزامن يحول الحسابات إلى أعداد عشرية"
      }
    ],
    explanation: {
      en: "Never use `endl` inside bulk loops in C++; use `'\\n'` unless building interactive problems where explicit flush is mandatory!",
      ar: "الاستدعاء التلقائي للـ flush مفيد فقط في المسائل التفاعلية؛ أما في الإخراج الكثيف فاستخدم `'\\n'` دائما."
    }
  },
  {
    id: "V2-CP-002",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "64-Bit Pre-Multiplication Overflow",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    codeLanguage: "cpp",
    codeSnippet: "int a = 100000, b = 100000;\nlong long prod = a * b;",
    question: {
      en: "Even though `prod` is declared `long long`, why does `long long prod = a * b;` print garbage/negative overflow `-1486618624` in C++/Java?",
      ar: "رغم تعريف الناتج `long long prod`، لماذا يطبع السطر `long long prod = a * b;` قيمة سالبة فاسدة في C++ أو Java؟"
    },
    correct: {
      en: "`a * b` overflows in 32-bit `int` BEFORE widening; write `1LL * a * b` instead!",
      ar: "`a * b` يفيض بـ 32-بت قبل الترقية لـ `long long`؛ استخدم `1LL * a * b`"
    },
    distractors: [
      {
        en: "`long long` arithmetic caps strictly at `10^9` matching standard 32-bit integers on 64-bit compilers",
        ar: "النوع `long long` يتوقف حده الأقصى عند `10^9` تماما مثل المتغيرات الصحيحة ذات 32 بتا"
      },
      {
        en: "Multiplication evaluates after assignment in C++ storing `b` straight into `prod`",
        ar: "عملية الإسناد تنفذ قبل الضرب في C++"
      },
      {
        en: "`100000 * 100000 = 10^10` fits comfortably inside signed 32-bit integers cleanly",
        ar: "حاصل `10^10` يسع بسهولة داخل `int` ذي 32 بت"
      }
    ],
    explanation: {
      en: "Always widen at least one operand BEFORE multiplying (`1LL * a * b` or `(long long)a * b`), because 32-bit `int` maxes around `2.14e9`!",
      ar: "لا تعتمد على نوع المتغير المستقبل في اليسار؛ حوّل أحد طرفي الضرب في اليمين إلى 64-بت قبل إجراء الحساب."
    }
  },
  {
    id: "V2-CP-003",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "Negative Modulo Trap",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In C++ / Java / JS, `-3 % 1000000007` evaluates to `-3`, NOT `1000000004`! How do you safely compute positive `(a - b) mod M` in modular arithmetic?",
      ar: "في C++ و Java و JS يعطي `-3 % M` ناتجا سالبا `-3` لا موجبا! ما الصيغة الآمنة دائما لحساب `(a - b) mod M` موجبا في النطاق `[0, M-1]`؟"
    },
    correct: {
      en: "`((a - b) % M + M) % M` (or `((a % M) - (b % M) + M) % M` if `a, b` may initially sit negative or huge)",
      ar: "`((a % M - b % M) + M) % M` أو `((a - b) % M + M) % M`"
    },
    distractors: [
      {
        en: "`abs(a - b) % M` works equivalently for negative modular subtraction (`|-3| % 7 = 3` instead of `4`!)",
        ar: "`abs(a - b) % M` تعطي نفس النتيجة الصحيحة تماما للأعداد السالبة"
      },
      {
        en: "`(a - b) % M` returns positive values cleanly in standard C++ compilers",
        ar: "`(a - b) % M` تعيد قيما موجبة دوما في C++"
      },
      {
        en: "Dividing `(a / b) % M` evaluates cleanly without modular inverse math",
        ar: "القسمة `(a / b) % M` تعطي باقي القسمة الصحيح مباشرة"
      }
    ],
    explanation: {
      en: "Notice the trap in `abs`: `-3 mod 7` is `+4` (`-3 + 7`), NOT `3`! Adding `+ M` before the outer `% M` keeps residues strictly in `[0 .. M-1]`.",
      ar: "احذر `abs()` لأنه يغير الباقي تماما (`|-3| % 7 = 3` والصحيح رياضيا `+4`!). الجمع مع `+ M` ثم `% M` يضمن النطاق الموجب الدقيق."
    }
  },
  {
    id: "V2-CP-004",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "Coordinate Compression",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "You have `N = 100,000` array coordinates whose values span up to `10^9` (`-10^9 .. 10^9`), and need a Fenwick/Frequency array indexed by relative rank (`0 .. N-1`). Which technique maps values cleanly in `O(N log N)`?",
      ar: "لديك `100,000` رقم تصل قيمها حتى `10^9` وتحتاج وضعها في شجرة Fenwick أو مصفوفة عد حسب ترتيبها النسبي فقط (`0..N-1`). أي تقنية تحل ذلك في `O(N log N)`؟"
    },
    correct: {
      en: "Coordinate Compression: copy, `sort`, deduplicate, map values via `lower_bound` indices",
      ar: "ضغط الإحداثيات: نسخ القيم وفرزها وحذف المكرر واستبدالها برتب `lower_bound`"
    },
    distractors: [
      {
        en: "Allocate a global `int freq[2000000005]` static buffer directly inside RAM (~8 GB!) ignoring 256 MB MLE",
        ar: "حجز مصفوفة عدادات ساكنة ضخمة بحجم مليارين (~8 غيغابايت RAM) متجاهلا حد الذاكرة MLE الصارم كليا"
      },
      {
        en: "Replace values with `x % 100000` preserving strict relative inequality ordering `<` cleanly",
        ar: "أخذ باقي القسمة `% 100000` مع بقاء علاقات الأصغر والأكبر محفوظة"
      },
      {
        en: "Store only sorted strings losing duplicate occurrence positions globally",
        ar: "تحويلها لنصوص مع فقدان التكرارات الأصلية"
      }
    ],
    explanation: {
      en: "Coordinate Compression collapses massive sparse ranges `[10^9]` down into `[0 .. 10^5]` while keeping every relative inequality `x < y` 100% intact!",
      ar: "إذا لم تهمك إلا مقارنات الترتيب والتكرارات لا القيم المطلقة الضخمة، فضغط الإحداثيات يختصر المليار إلى مئة ألف بخطوات معدودة."
    }
  },
  {
    id: "V2-CP-005",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "Subarray Count & Multi-Test Reset",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In multi-testcase competitive problems (`T <= 10^4, sum N <= 2*10^5`), what subtle bug causes `Runtime Error / Time Limit` even though total `N` is `2*10^5`?",
      ar: "في مسائل الحالات المتعددة (`T <= 10^4` مع شرط `sum N <= 2*10^5`)، ما الخطأ الشائع الذي يسبب `TLE` رغم أن مجموع `N` صغير؟"
    },
    correct: {
      en: "Zeroing huge global `MAXN` (`2e5`) per testcase blows time to `O(T * MAXN)`!",
      ar: "تصفير مصفوفة عامة `2e5` في كل حالة يرفع التعقيد إلى `O(T * MAXN)`!"
    },
    distractors: [
      {
        en: "Allocating fresh `vector<int>(n)` buffers sized dynamically per testcase's exact input `n` instead of `2e5`",
        ar: "تخصيص متجه `vector<int>(n)` بحجم `n` الفعلي الدقيق لكل حالة اختبار بدلا من استخدام مصفوفة `2e5`"
      },
      {
        en: "Clearing strictly `[0 .. n]` entries touched during the current test case cleanly",
        ar: "تنظيف الخانات من `0` إلى `n` التي استُعملت في الحالة الحالية فقط"
      },
      {
        en: "Reusing `'\\n'` line breaks across test case output lines without flushing",
        ar: "استخدام `'\\n'` دون تفريغ المخزن بين الحالات"
      }
    ],
    explanation: {
      en: "When constraints bound `sum of N` across many small `T` testcases, ALWAYS size/clear proportionally to `n` (`O(sum N)`), NEVER `O(T * MAXN)`!",
      ar: "دائما نظّف بقدر `n` الحالية فقط أو استخدم `vector(n)` محليا، وإلا فـ 10 آلاف حالة صغيرة × مسح مصفوفة عامة كاملة يسقط بالمهلة."
    }
  },
  {
    id: "V2-CP-006",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-overflow-compression",
    domain: "Competitive Programming",
    topic: "Contest Hygiene",
    subtopic: "Bitwise Parity & Power-of-2 Speedups",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "For positive integer `n > 0`, why does `(n & (n - 1)) == 0` reliably test in `O(1)` whether `n` is an exact Power of 2 (`1, 2, 4, 8, ...`)?",
      ar: "لأي عدد صحيح موجب `n > 0`، لماذا يفحص التعبير `(n & (n - 1)) == 0` في O(1) بدقة ما إذا كان `n` قوة للعدد 2 (`1, 2, 4, 8, ...`)؟"
    },
    correct: {
      en: "Power of 2 holds one `1` bit (`1000`); `n - 1` yields `0111` so bitwise AND is `0`",
      ar: "قوة 2 تحوي بتا واحدا `1` (`1000`)؛ وطرح 1 يعطي `0111` فيصفره معامل AND"
    },
    distractors: [
      {
        en: "Zero itself (`n = 0`) validly counts as an integer power of 2 because `(0 & -1)` yields exact `0` too",
        ar: "يُعد الصفر نفسه قوة صحيحة للعدد 2 لأن نتيجة العملية البتية `(0 & -1)` تساوي صفرا أيضا"
      },
      {
        en: "`(n | (n - 1)) == 0` performs the identical single-bit test cleanly",
        ar: "التعبير `(n | (n - 1)) == 0` يعطي الاختبار الصحيح نفسه"
      },
      {
        en: "Subtraction modifies only the highest sign bit leaving trailing zero bits untouched",
        ar: "الطرح يعدل البت الأعلى فقط تاركا بقية البتات ثابتة"
      }
    ],
    explanation: {
      en: "Watch the `n > 0` guard! `n & (n - 1)` strips the Lowest Set Bit (`n = 0` gives `0` too, so write `n > 0 && (n & (n - 1)) == 0`).",
      ar: "التعبير `n & (n - 1)` يحذف أقل بت مضيء؛ انتبه لاستثناء الصفر بإضافة `n > 0 &&`."
    }
  },

  // unit-two-pointers-foundations: sess-twp-subarray-merge (5)
  {
    id: "V2-CP-007",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Variable Window Positive Constraint",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Variable-Size Sliding Window finds the longest subarray with `sum <= K` in `O(N)` ONLY IF all array numbers are non-negative (`a[i] >= 0`). Why does the standard Two-Pointer shrink break if NEGATIVE numbers are allowed?",
      ar: "تحسب النافذة المنزلقة متغيرة الحجم أطول مصفوفة فرعية بمجموع `<= K` في `O(N)` فقط إذا كانت العناصر غير سالبة (`>= 0`). لماذا تنهار الخوارزمية لو تضمنت المصفوفة أعدادا سالبة؟"
    },
    correct: {
      en: "Negatives break monotonicity: expanding `R` can shrink sums back `<= K` later",
      ar: "السوالب تكسر الرتابة؛ توسيع اليمين قد يخفض المجموع لاحقا فتضيع حلول صحيحة"
    },
    distractors: [
      {
        en: "Standard 32-bit C++ `int` arrays trigger immediate arithmetic traps whenever subtracting values inside loops",
        ar: "تطلق مصفوفات C++ القياسية أخطاء فيضان فورية كلما جرى طرح قيم داخل شرط حلقة `while`"
      },
      {
        en: "Right pointer `R` skips negative positions moving backward to zero automatically",
        ar: "المؤشر الأيمن يتراجع للخلف عند ملاقاة القيم السالبة"
      },
      {
        en: "Prefix Sums cannot store negative values cleanly inside 64-bit cumulative vectors",
        ar: "المجاميع التراكمية لا تقبل تخزين قيم سالبة"
      }
    ],
    explanation: {
      en: "Monotonicity is Two Pointers' engine! Without negatives, expanding strictly increases (or holds) sum & shrinking strictly decreases it; WITH negatives, use Prefix Sum + HashMap (for `sum == K`) or Prefix Sum + Monotonic Deque (for shortest `>= K`)!",
      ar: "رتابة النمو هي روح المؤشرين؛ ومع الأعداد السالبة نلجأ لمجاميع التراكم مع خريطة تجزئة أو طابور رتيب."
    }
  },
  {
    id: "V2-CP-008",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "Subarray Counting Formula R-L+1",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "cpp",
    codeSnippet: "long long ans = 0, sum = 0; int L = 0;\nfor (int R = 0; R < n; R++) {\n  sum += a[R];\n  while (sum > K) sum -= a[L++];\n  ans += (R - L + 1);\n}",
    question: {
      en: "When `[L..R]` holds the leftmost valid starting `L` such that `sum(L..R) <= K` (`a[i] >= 0`), why does `ans += (R - L + 1)` count EVERY valid subarray ending at index `R` without double counting?",
      ar: "عندما يكون `L` أصغر بداية صالحة بحيث `sum(L..R) <= K` (`a[i]>=0`)، لماذا يضيف السطر `ans += (R - L + 1)` عدد المصفوفات الفرعية الصالحة المنتهية عند `R` بدقة دون تكرار؟"
    },
    correct: {
      en: "Every start in `[L..R]` ending at `R` stays `<= K`, giving `R - L + 1` disjoint items",
      ar: "كل بداية في `[L..R]` تنتهي عند `R` مجموعها `<= K`، فعددها الفريد عند `R` هو `R - L + 1`"
    },
    distractors: [
      {
        en: "Term `(R - L + 1)` silently drops length-1 slices `[R..R]` unless accumulated inside secondary loops",
        ar: "تغفل الصيغة `(R - L + 1)` حساب المصفوفات المفردة `[R..R]` ما لم تضف حلقة منفصلة لها"
      },
      {
        en: "The nested `while (sum > K)` loop runs `O(N)` times inside every `R`, forcing `O(N^2)` runtime",
        ar: "الحلقة الداخلية تجعل التعقيد الكلي تربيعيا `O(N^2)`"
      },
      {
        en: "`ans` should stay `int` safely because `N = 200,000` subarrays never exceed 2 billion",
        ar: "لا تتجاوز الإجابة أبدا ملياريْن لـ `N = 200,000` فلا داعي لـ `long long`"
      }
    ],
    explanation: {
      en: "1) `L` advances monotonically at most `N` times TOTAL across all `R` -> strictly `O(N)`! 2) `N=200,000` can have `~2e10` subarrays -> MUST use `long long` for `ans`!",
      ar: "لاحظ أن المؤشر `L` لا يتراجع أبدا، فيتحرك `N` خطوة إجمالا فقط -> التعقيد خطي `O(N)`، والعد الكلي يتجاوز `2e10` لذا `long long` إجبارية."
    }
  },
  {
    id: "V2-CP-009",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "AtMost(K) - AtMost(K-1) Exact Count",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Count subarrays with EXACTLY `K` distinct integers (`exactDistinct(K)`). Direct two-pointers fails because neither increasing nor decreasing length stays strictly valid! What classic two-pointer identity solves it cleanly in `O(N)`?",
      ar: "احسب عدد المصفوفات الفرعية التي تحوي `K` أعدادا مميزة بالضبط (`Exactly K distinct`). تفشل النافذة المباشرة لأن الكبر والصغر كلاهما يخرج عن `K`! ما المتطابقة الذكية التي تحلها بالمؤشرين في `O(N)`؟"
    },
    correct: {
      en: "`atMost(K) - atMost(K - 1)` (since `<= K` stays monotonic!)",
      ar: "`atMost(K) - atMost(K - 1)` (لأن `<= K` رتيب وسهل العد!)"
    },
    distractors: [
      {
        en: "Summing `(atMostDistinct(K) + atLeastDistinct(K))` directly inside static sliding frequency tables",
        ar: "جمع `(atMostDistinct(K) + atLeastDistinct(K))` مباشرة داخل جداول التردد المنزلقة دائما"
      },
      {
        en: "Nested brute-force `O(N^2)` scanning starting points because `O(N)` is impossible",
        ar: "البحث التربيعي المباشر `O(N^2)` لاستحالة الحل الخطي"
      },
      {
        en: "Sorting the entire array ascending first destroying original subarray positions cleanly",
        ar: "فرز المصفوفة تصاعديا أولا قبل العد"
      }
    ],
    explanation: {
      en: "Whenever `== K` isn't directly monotonic for sliding window shrinkage, compute `count(<= K) - count(<= K - 1)` in two fast `O(N)` passes!",
      ar: "تحويل المساواة الدقيقة إلى فرق نافذتين رتيبتين (`<= K` ناقص `<= K-1`) من أقوى أدوات البرمجة التنافسية."
    }
  },
  {
    id: "V2-CP-010",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "In-Place Merge / Partitioning",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Given two sorted arrays `A` (length `n`) and `B` (length `m`), why does Two-Pointer Merging produce the combined sorted array in `O(n + m)` rather than `O((n + m) log(n + m))`?",
      ar: "لدمج مصفوفتين مرتبتين `A` (طول `n`) و `B` (طول `m`) في مصفوفة واحدة مرتبة، لماذا ينجح الدمج بمؤشرين في `O(n + m)` بدلا من `O((n+m) log(n+m))`؟"
    },
    correct: {
      en: "Next smallest sits at `A[i]` or `B[j]`; 1 comparison picks and advances it",
      ar: "أصغر متبقٍ يقع عند `A[i]` أو `B[j]`؛ مقارنة واحدة تحسمه وتقدم مؤشره"
    },
    distractors: [
      {
        en: "Re-sorting the combined concatenated buffer from scratch preserves better CPU L1 cache hit predictability",
        ar: "إعادة فرز المصفوفة المدمجة من الصفر بالكامل يحسن أداء الكاش ويتفوق على المسح الخطي المزدوج"
      },
      {
        en: "Pointer `i` resets back to index `0` cleanly whenever `B[j]` is smaller than `A[i]`",
        ar: "يرجع المؤشر `i` للصفر كلما كان عنصر `B[j]` أصغر"
      },
      {
        en: "Binary searching every element of `A` inside `B` beats merging in `O(1)` time",
        ar: "البحث الثنائي لكل عنصر يتفوق على الدمج الخطي بزمن O(1)"
      }
    ],
    explanation: {
      en: "Each iteration writes one output slot; `i` advances at most `n` steps and `j` advances at most `m` steps (`n + m` total comparisons)! And filling from the BACK merges into `A` in `O(1)` extra space cleanly when `A` has trailing buffer room.",
      ar: "المقارنة المتزامنة في `O(n + m)` هي أساس فرز الدمج؛ كما يمكن الدمج في نفس المكان بالبدء من النهاية إلى البداية إذا توفرت خانات فارغة في آخر `A`."
    }
  },
  {
    id: "V2-CP-011",
    unitId: "unit-two-pointers-foundations",
    sessionId: "sess-twp-subarray-merge",
    domain: "Competitive Programming",
    topic: "Two Pointers",
    subtopic: "3Sum Pair Deduction to Two-Sum",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does sorting first transform the `3Sum` problem (`a + b + c == 0` in an array of `N = 3,000`) from `O(N^3)` brute force cleanly down to `O(N^2)` with `O(1)` auxiliary space?",
      ar: "كيف يحول الفرز المسبق مسألة `3Sum` (`a + b + c == 0` لمصفوفة حجمها `N = 3,000`) من `O(N^3)` إلى `O(N^2)` بذاكرة إضافية `O(1)`؟"
    },
    correct: {
      en: "Sort O(N log N), fix `i`, then run Two Pointers `L=i+1, R=N-1` finding `-A[i]`",
      ar: "الفرز أولا، تثبيت `i`، ثم تشغيل مؤشرين متقابلين `L, R` لحل `2Sum` لـ `-A[i]`"
    },
    distractors: [
      {
        en: "Sorting ascending automatically drops 3Sum total runtime directly to `O(N log N)` bypassing inner loops",
        ar: "يخفض الفرز التصاعدي زمن مسألة 3Sum كليا إلى `O(N log N)` بلا أي حلقة بحث داخلية"
      },
      {
        en: "Two pointers run inside UNSORTED raw arrays cleanly using random midpoints",
        ar: "يعمل المؤشران المتقابلان بدقة على مصفوفة غير مرتبة أصلا"
      },
      {
        en: "Hash sets require zero duplicate-skipping checks when generating unique sorted triplets",
        ar: "جداول التجزئة تعفي من فحص تكرار الثلاثيات كليا"
      }
    ],
    explanation: {
      en: "Sorting + skipping adjacent equal values (`if i > 0 && a[i] == a[i-1] continue`) makes duplicate triplet suppression clean without `O(N)` hash overhead!",
      ar: "الفرز يمنحنا ميزة التوجيه الحتمي (`L++` إن كان المجموع أصغر، و `R--` إن كان أكبر) وتجنب التكرارات بتخطي المتشابهات."
    }
  },

  // unit-array-cp-patterns: sess-acp-diff-arrays (1) + sess-acp-kadane-histograms (5)
  {
    id: "V2-CP-012",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-diff-arrays",
    domain: "Competitive Programming",
    topic: "Difference Arrays",
    subtopic: "1-Line Range Add & Bounds N+1",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Using a Difference Array `D` of size `N + 1` (0-indexed `[0..N-1]`) to apply `Q = 200,000` range additions `add +val on [L, R]`, how do you record the update in `O(1)` and reconstruct final values?",
      ar: "باستخدام مصفوفة الفروقات `D` بحجم `N + 1` لتنفيذ `200,000` تحديث `أضف +val على [L, R]`، كيف تسجل التحديث في `O(1)` وكيف تستعيد المصفوفة النهائية؟"
    },
    correct: {
      en: "`D[L] += val; D[R+1] -= val;` per update (O(1)), then ONE final Prefix Sum (O(N))",
      ar: "`D[L] += val; D[R+1] -= val;` بـ O(1)، ثم تمريرة مجموع بادئ واحدة بالنهاية بـ O(N)"
    },
    distractors: [
      {
        en: "Update `D[L] += val; D[R] -= val;` subtracting cleanly right at `R` instead of index `R + 1` bounds",
        ar: "تنفيذ `D[L] += val; D[R] -= val;` بطرح القيمة عند النهاية `R` مباشرة بدلا من `R + 1`"
      },
      {
        en: "Run an inner `for i = L..R` loop adding `val` straight per query totaling `O(N * Q)` ops",
        ar: "إجراء حلقة داخلية من `L` إلى `R` مع كل استعلام"
      },
      {
        en: "Allocate `D` sized strictly `N` causing `D[R + 1]` out-of-bounds corruption whenever `R == N - 1`",
        ar: "تخصيص `D` بحجم `N` فقط واستخدام `D[R + 1]` عندما `R = N - 1`"
      }
    ],
    explanation: {
      en: "Inverse of Prefix Sum! Adding `+val` at `L` adds `val` to everything `>= L` when prefixed; `-val` at `R+1` cancels it cleanly starting strictly AFTER `R` (so allocate `N + 1` or check `if (R + 1 < N)`!).",
      ar: "الطرح عند `R + 1` يلغي التأثير تماما بعد انتهاء الفترة؛ وتخصيص خانة إضافية (`N + 1`) يمنع خطأ التعدي عندما تمس الفترة آخر المصفوفة."
    }
  },
  {
    id: "V2-CP-013",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Kadane All-Negative Edge Case",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "cpp",
    codeSnippet: "// Non-empty subarray sum on A = [-5, -2, -8]:\nlong long cur = a[0], best = a[0];\nfor (int i = 1; i < n; i++) {\n  cur = max((long long)a[i], cur + a[i]);\n  best = max(best, cur);\n}",
    question: {
      en: "Why should standard Maximum Non-Empty Subarray Sum (Kadane's Algorithm) initialize `cur = a[0], best = a[0]` rather than initializing `cur = 0, best = 0`?",
      ar: "لماذا ينبغي تهيئة `cur = a[0], best = a[0]` في خوارزمية كادان (لأكبر مجموع مصفوفة فرعية غير فارغة) بدلا من التصفير `best = 0`؟"
    },
    correct: {
      en: "If all numbers are negative (`[-5,-2]`), `best = 0` wrongly outputs `0` not `-2`!",
      ar: "إذا كانت كلها سالبة كـ `[-5,-2]` فالجواب `-2` وتصفير `best = 0` يعيد `0` خطأ!"
    },
    distractors: [
      {
        en: "Setting initial `cur = a[0]` drops Kadane's runtime strictly from `O(N log N)` down to linear `O(N)`",
        ar: "تهيئة المتغير `cur = a[0]` تخفض تعقيد الخوارزمية زمنيا من لوغاريتمي خطي إلى خطي بحت `O(N)`"
      },
      {
        en: "C++ `max()` rejects comparing negative integers against literal `0`",
        ar: "دالة `max` لا تقبل مقارنة الأعداد السالبة بالصفر"
      },
      {
        en: "Kadane's algorithm fails on positive arrays unless `best` initializes to `-1`",
        ar: "تفشل الخوارزمية مع الأعداد الموجبة ما لم تبدأ من `-1`"
      }
    ],
    explanation: {
      en: "Either start `cur = a[0], best = a[0]` cleanly (`O(N)` time, `O(1)` space!), OR start `best = -INF` and do `cur = max(0LL, cur)` ONLY AFTER `best = max(best, cur + x)`.",
      ar: "البدء بقيمة العنصر الأول `a[0]` ثم الاختيار بين بدء مصفوفة جديدة `a[i]` أو التمديد `cur + a[i]` يعطي حلا صحيحا لكل الحالات بما فيها السالبة بالكامل."
    }
  },
  {
    id: "V2-CP-014",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Circular Maximum Subarray",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How do you extend Kadane's algorithm cleanly in `O(N)` to find the Maximum Sum Subarray in a CIRCULAR array (wrapping past `N-1` back to `0`)?",
      ar: "كيف تمدد خوارزمية كادان في زمن خطي `O(N)` لإيجاد أكبر مجموع مصفوفة فرعية في مصفوفة دائرية (Circular Array تسمح بالالتفاف من النهاية للبداية)؟"
    },
    correct: {
      en: "Take `max(maxSub, total - minSub)`, returning `maxSub` directly if all negative",
      ar: "احسب `maxSub` و `total - minSub`؛ وإن كانت كلها سالبة فأعد `maxSub` وإلا فالأكبر"
    },
    distractors: [
      {
        en: "Concatenate array `[A, A]` and run standard unbounded Kadane across length `2N` without checking",
        ar: "مضاعفة المصفوفة `[A, A]` وتشغيل كادان عاديا على طول `2N` دون قيد أقصى لطول القطعة"
      },
      {
        en: "Always return `totalSum - minSubarray` blindly even when every array value is negative (`all < 0 -> returns 0!`)",
        ar: "إرجاع `totalSum - minSubarray` دائما حتى لو كانت كل العناصر سالبة فتعود `0`"
      },
      {
        en: "Run `N` separate `O(N)` Kadane passes starting at every circular rotation `0..N-1` (`O(N^2)`)",
        ar: "تشغيل كادان `N` مرة متكررة بدءا من كل دوران (`O(N^2)`)"
      }
    ],
    explanation: {
      en: "Wait on two subtleties cleanly caught above: if `minSubarray` equals the ENTIRE array (`all negative`), subtracting leaves empty 0! Checking `maxSum < 0 ? maxSum : max(maxSum, total - minSum)` handles all cases cleanly in O(N).",
      ar: "للمتعة والجمال الرياضي: أي مقطع يلتف حول الطرفين هو تماما المجموع الكلي مطروحا منه مقطع غير ملتف في المنتصف؛ باستثناء حالة السالب المحض حيث يصبح المطروح المصفوفة كلها فنعيد `maxSubarray`."
    }
  },
  {
    id: "V2-CP-015",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Prefix Sum + HashMap (Subarray Sum = K)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In counting subarrays whose sum equals exact target `K` (integers MAY be negative/zero!) in `O(N)` using Prefix Sums + HashMap `freq`, why MUST you initialize `freq[0] = 1` BEFORE looping?",
      ar: "في عدّ المصفوفات الفرعية التي مجموعها يساوي `K` (تقبل السالب والصفر) بـ `O(N)` عبر Prefix Sum + HashMap `freq`، لماذا يجب تهيئة `freq[0] = 1` قبل بدء الحلقة؟"
    },
    correct: {
      en: "Lets index-0 prefixes hitting target sum `K` (`pref - K == 0`) find `freq[0] = 1`",
      ar: "لأن البادئة من الفهرس `0` التي مجموعها `K` تحتاج وجود `freq[0] = 1` لكي تُحتسب صح"
    },
    distractors: [
      {
        en: "Initializing `freq[0] = 1` caches the square of element `A[0]` inside static frequency hash maps",
        ar: "لأن تهيئة `freq[0] = 1` تخزن قيمة مربع العنصر الأول `A[0]` داخل جدول التكرارات التراكمي"
      },
      {
        en: "Omitting `freq[0] = 1` skips subarrays of length 2 in the strict center of positive arrays only",
        ar: "إهمالها يغفل المصفوفات الوسطية بطول 2 فقط"
      },
      {
        en: "Inserting `freq[pref]++` BEFORE querying `freq[pref - K]` ensures `K = 0` properly ignores empty matches",
        ar: "زيادة `freq[pref]` قبل فحص `pref - K` تعطي الجواب الصحيح عند `K = 0`"
      }
    ],
    explanation: {
      en: "Watch BOTH subtleties: (1) `freq[0] = 1` represents empty prefix sum 0 before index 0; (2) query `ans += freq[pref - K]` BEFORE `freq[pref]++` so `K = 0` never matches itself as an empty slice!",
      ar: "انتبه لأمرين: تهيئة `freq[0] = 1` للبادئة الفارغة، والاستعلام عن `pref - K` قبل إضافة `pref` للخريطة كي لا تقارن العنصر بنفسه عند `K=0`."
    }
  },
  {
    id: "V2-CP-016",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "Largest Rectangle in Histogram Stack",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does a Monotonic Increasing Stack solve 'Largest Rectangle in Histogram' (`N` bars) in strict `O(N)` time?",
      ar: "كيف يحل المكدس المتزايد رتيبا (Monotonic Increasing Stack) مسألة 'أكبر مستطيل في المدرج التكراري' في زمن خطي صارم `O(N)`؟"
    },
    correct: {
      en: "Incoming `i` is `top`'s right shorter boundary and the item below it is its left boundary",
      ar: "`i` هو أقرب حد أقصر يمينا، والذي تحت `top` بالمكدس هو أقرب حد يسارا"
    },
    distractors: [
      {
        en: "It pops strictly smaller bars first looking solely to the right without left boundaries",
        ar: "يخرج الأعمدة الأقصر مع تجاهل الحدود اليسرى تماما"
      },
      {
        en: "Push a final sentinel `height = +INF` after loop end guaranteeing every bar pops cleanly",
        ar: "إضافة عمود حارس أخير بطول `+INF` يضمن إفراغ جميع الأعمدة"
      },
      {
        en: "Sort bars descending by height ignoring horizontal contiguity between histogram columns",
        ar: "فرز الأعمدة تنازليا مع تجاهل تجاورها المكاني"
      }
    ],
    explanation: {
      en: "Push a trailing `0` sentinel bar at `i == N` (not `+INF`!) so EVERY remaining bar pops and computes `height * (i - prevSmallerIdx - 1)` cleanly!",
      ar: "بإضافة عمود حارس قيمته `0` بعد النهاية يُفرغ المكدس كاملا؛ فكل عمود يُدفع ويُخرج مرة واحدة فقط -> تعقيد إجمالي `O(N)`."
    }
  },
  {
    id: "V2-CP-017",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-kadane-histograms",
    domain: "Competitive Programming",
    topic: "Kadane & Histograms",
    subtopic: "2D Prefix Sum Inclusion-Exclusion",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "With a 1-indexed 2D Prefix Sum matrix `P[r][c]` storing sum of `[1..r, 1..c]`, what formula returns the exact sub-rectangle sum from `(r1, c1)` to `(r2, c2)` in `O(1)`?",
      ar: "في مصفوفة المجموع البادئ ثنائية الأبعاد (1-indexed) `P[r][c]` التي تخزن مجموع `[1..r, 1..c]`، ما الصيغة التي تعيد مجموع المستطيل `(r1, c1)..(r2, c2)` في `O(1)`؟"
    },
    correct: {
      en: "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`",
      ar: "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`"
    },
    distractors: [
      {
        en: "`P[r2][c2] - P[r1][c2] - P[r2][c1] + P[r1][c1]`",
        ar: "`P[r2][c2] - P[r1][c2] - P[r2][c1] + P[r1][c1]`"
      },
      {
        en: "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] - P[r1 - 1][c1 - 1]`",
        ar: "`P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] - P[r1 - 1][c1 - 1]`"
      },
      {
        en: "`P[r2][c2] - P[r1 - 1][c1 - 1]`",
        ar: "`P[r2][c2] - P[r1 - 1][c1 - 1]`"
      }
    ],
    explanation: {
      en: "Subtract top strip and left strip (`P[r1-1][c2]` and `P[r2][c1-1]`), then ADD BACK the doubly-subtracted top-left corner `P[r1-1][c1-1]` (Inclusion-Exclusion!).",
      ar: "بطرح المستطيل العلوي والأيسر نكون قد طرحنا الزاوية العلوية اليسرى مرتين، لذا نعيد جمع `P[r1-1][c1-1]` مرة واحدة لتصحيح العد."
    }
  },

  // unit-binary-search-on-answer: sess-boa-monotonic-predicate (4) + sess-boa-minimax (5)
  {
    id: "V2-CP-018",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-monotonic-predicate",
    domain: "Competitive Programming",
    topic: "Binary Search on Answer",
    subtopic: "Monotonic Boolean Predicate Shape",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What mathematical property of candidate value `X` MUST hold to solve an optimization problem using Binary Search on the Answer?",
      ar: "ما الشرط الرياضي الذي يجب أن يتحقق في دالة الاختبار `can(X)` كي نتمكن من حل مسألة تحسين عبر 'البحث الثنائي على الإجابة' (Binary Search on Answer)؟"
    },
    correct: {
      en: "Monotonicity: `can(X)` flips once (`F..T` or `T..F`) with zero oscillation",
      ar: "الرتابة (Monotonicity): انتقال وحيد في `can(X)` (`F..T` أو عكسه) بلا تذبذب"
    },
    distractors: [
      {
        en: "An explicitly pre-sorted numerical list of candidate answers must already appear inside stdin files",
        ar: "وجود مصفوفة مرتبة جاهزة لقيم الإجابات الممكنة داخل ملف المدخلات القياسي قبل التشغيل"
      },
      {
        en: "`can(X)` may oscillate `T, F, T, F` arbitrarily provided the interval endpoints match",
        ar: "يصح تذبذب الدالة `T, F, T, F` عشوائيا ما دامت الحواف صالحة"
      },
      {
        en: "The search range `[low, high]` must never exceed `N <= 1000` iterations cleanly",
        ar: "يجب ألا يتجاوز نطاق الإجابة 1000 قيمة إطلاقا"
      }
    ],
    explanation: {
      en: "For example, if truck capacity `W` ships all boxes within `D` days, any larger capacity `W+1` also succeeds (`F..F, T..T`), letting us pinpoint minimum valid `W` in `O(log(sumW) * N)`!",
      ar: "إذا نجحت سعة شحن `W` في التوصيل، فأي سعة أكبر منها تنجح حتما؛ تلك الرتابة هي المفتاح لحسم أصغر `W` ناجح بلوغاريتم المجال."
    }
  },
  {
    id: "V2-CP-019",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-monotonic-predicate",
    domain: "Competitive Programming",
    topic: "Binary Search on Answer",
    subtopic: "Tight Search Bound Selection",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Koko eats piles of bananas (`piles = [30, 11, 23, 4, 20]`, max `H` hours). When choosing `[low, high]` bounds for Minimum Eating Speed `K`, what careless bound causes subtle `Wrong Answer`?",
      ar: "في مشكلة تقسيم الأعمال أو سرعة الأكل `K` عبر كومات `[30, 11, 23, 4, 20]`، ما الخطأ الحدي الشائع عند تحديد `[low, high]` الذي قد يعطي `Wrong Answer` أو قسمة على صفر؟"
    },
    correct: {
      en: "`low = 0` triggers division by zero, or too-small `high` clips sums up to `10^14`",
      ar: "وضع `low = 0` يقسم على صفر، أو تصغير `high` يكسر مجاميع `10^14`"
    },
    distractors: [
      {
        en: "Setting `high` safely to `10^18` forces 1,000,000 extra loop steps causing runtime limit crashes",
        ar: "ضبط الحد الأعلى `high` عند `10^18` يضيف مليون خطوة إضافية ويؤدي مباشرة إلى انتهاء المهلة الزمنية TLE"
      },
      {
        en: "Using `long long` bounds slows down binary comparisons into `O(N)` scans",
        ar: "استخدام `long long` للحدود يحول البحث إلى خطي"
      },
      {
        en: "Integer division `(p + k - 1) / k` rounds downward instead of ceiling integer rounding",
        ar: "القسمة `(p + k - 1) / k` تقرب للأسفل بدلا من الأعلى"
      }
    ],
    explanation: {
      en: "Notice `log2(10^18)` is ONLY `60` iterations! Always pick safe generous `high` (like `sum` / `max * n`) with `long long` overflow protection, and verify `low >= 1` if dividing by `mid`!",
      ar: "التوسع بـ `high = 10^18` لا يكلف سوى 60 تكرارا فقط في البحث الثنائي! فلا تخاطر بتضييق `high` أكثر من اللازم."
    }
  },
  {
    id: "V2-CP-020",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-monotonic-predicate",
    domain: "Competitive Programming",
    topic: "Binary Search on Answer",
    subtopic: "Floating-Point Binary Search Precision",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When running Binary Search on continuous real numbers (floating-point double answer to `1e-9` tolerance), why do contestants prefer `for (int it = 0; it < 100; it++)` over `while (hi - lo > 1e-12)`?",
      ar: "عند تنفيذ البحث الثنائي على الأعداد الحقيقية العشرية بدقة `1e-9`، لماذا يفضل المتسابقون حلقة ثابتة `for (int it = 0; it < 100; it++)` على `while (hi - lo > 1e-12)`؟"
    },
    correct: {
      en: "Near `10^9`, double precision > `1e-12` stalls `while`; 100 iterations stop safely",
      ar: "قرب `10^9` تعجز دقة `double` عن `1e-12` فتعلق الحلقة؛ 100 خطوة تنتهي بأمان"
    },
    distractors: [
      {
        en: "Executing 100 fixed loop iterations always runs strictly faster than 10 loops ignoring numeric precision",
        ar: "تشغيل 100 دورة ثابتة ينتهي دائما أسرع في المعالج من 10 دورات بصرف النظر عن الدقة العشرية"
      },
      {
        en: "Looping 100 steps rounds numbers automatically to nearest integer multiples",
        ar: "100 تكرار تقرب النتيجة لأقرب عدد صحيح تلقائيا"
      },
      {
        en: "`while (hi - lo > 1e-12)` runs safely on arbitrarily large `10^15` double ranges",
        ar: "يعمل شرط `hi - lo > 1e-12` بأمان حتى مع حدود `10^15`"
      }
    ],
    explanation: {
      en: "53 bits of IEEE-754 mantissa means `100` fixed bisections hit full machine precision without any possibility of infinite loop TLE!",
      ar: "دقة `double` تحتوي 53 بت كسر عشري ثنائي؛ لذا 80-100 خطوة تبلغ الحد الأقصى لتمثيل العتاد نفسه بأمان تام من اللانهائية."
    }
  },
  {
    id: "V2-CP-021",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-monotonic-predicate",
    domain: "Competitive Programming",
    topic: "Binary Search on Answer",
    subtopic: "Last True vs First True Update",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "cpp",
    codeSnippet: "// Maximize X in [lo..hi] such that ok(X) == true (pattern: T, T, ..., T, F, F):\nlong long ans = lo;\nwhile (lo <= hi) {\n  long long mid = lo + (hi - lo) / 2;\n  if (ok(mid)) { ans = mid; lo = mid + 1; }\n  else hi = mid - 1;\n}",
    question: {
      en: "When maximizing `X` across a monotonic pattern `T, T, ..., T, F, F` (e.g., Aggressive Cows max minimum distance), which pointer moves upon `ok(mid) == true`?",
      ar: "عند تعظيم `X` على نمط `T, T, ..., F, F` (مثل تعظيم أصغر مسافة بين الأبقار)، كيف نحدّث الحدود عند `ok(mid) == true`؟"
    },
    correct: {
      en: "Record `ans = mid` and push `lo = mid + 1` hunting larger valid candidates",
      ar: "نسجل `ans = mid` ونرفع `lo = mid + 1` بحثا عن قيمة أكبر صالحة"
    },
    distractors: [
      {
        en: "Shrink RIGHT upper bound downward unconditionally (`hi = mid - 1`) searching smaller values first",
        ar: "تقليص الحد الأعلى للخلف (`hi = mid - 1`) في كل خطوة للبحث عن السرعات الأقل مبدئيا"
      },
      {
        en: "Return `mid` immediately on the very first `ok(mid) == true` match",
        ar: "إرجاع `mid` فورا عند أول نجاح دون إكمال البحث"
      },
      {
        en: "Compute `mid = lo + (hi - lo + 1) / 2` and set `hi = mid` unconditionally",
        ar: "ضبط `hi = mid` دائما دون فحص"
      }
    ],
    explanation: {
      en: "Keeping explicit `ans` alongside `lo <= hi` + `lo = mid + 1` / `hi = mid - 1` works uniformly without needing off-by-one ceiling vs floor `mid` tricks!",
      ar: "نمط متغير `ans` منفصل مع `lo = mid + 1` و `hi = mid - 1` يحمي تماما من حلقات `lo == hi` اللانهائية في التعظيم والتصغير."
    }
  },

  // sess-boa-minimax (5)
  {
    id: "V2-CP-022",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Competitive Programming",
    topic: "Minimax & Ternary Search",
    subtopic: "Painter's Partition / Allocate Books Check",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In 'Split Array Largest Sum / Allocate Books' (`N` tasks with pages `p_i`, `K` workers, minimize max pages per contiguous partition), how does the greedy `canSplit(limit)` check run in `O(N)`?",
      ar: "في مشكلة 'تقسيم المهام المتجاورة بأقل حد أقصى للمجموع' (Painter's Partition / Split Array) لـ `K` عمال، كيف نختبر صلاحية حد أقصى مقترح `limit` في `O(N)`؟"
    },
    correct: {
      en: "Greedily pack items `<= limit` on one worker; advance only when adding `p[i]` exceeds `limit`",
      ar: "جمع المتجاور حتى `limit` بعامل واحد، والانتقال لتالٍ فقط عند تجاوز `limit`"
    },
    distractors: [
      {
        en: "Sort `p` descending first ignoring contiguous order and spread round-robin across `K` workers",
        ar: "فرز المهام تنازليا وتوزيعها دائريا متجاهلا اشتراط التجاور"
      },
      {
        en: "Test `2^N` dynamic cuts inside `canSplit()` per binary search step",
        ar: "تجربة كل التقطيعات الأسية داخل دالة الاختبار"
      },
      {
        en: "Always open a brand-new worker once current load reaches `limit / 2` greedily",
        ar: "فتح عامل جديد دائما عند بلوغ نصف الحد المسموح"
      }
    ],
    explanation: {
      en: "Notice two details: 1) Lower bound `low` MUST be `max(p[i])` (no single item may exceed `limit`); 2) Packing greedily maximizes items finished per worker so worker count stays minimal!",
      ar: "الشرط الجشع بتحميل كل عامل لأقصى ما يسعه دون كسر `limit` يستهلك أقل عدد ممكن من العمال لكون التقسيم يجب أن يبقى متجاور العناصر."
    }
  },
  {
    id: "V2-CP-023",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Competitive Programming",
    topic: "Minimax & Ternary Search",
    subtopic: "Aggressive Cows Maximize-the-Minimum",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In 'Maximize the Minimum Distance' (place `K` routers along sorted coordinate houses `x[0..N-1]` maximizing gap `d`), why is sorting `x` first followed by `greedyPlace(d)` valid and optimal?",
      ar: "في مشكلة 'تعظيم أصغر مسافة بين `K` نقطة' على طريق (Aggressive Cows)، لماذا يكون فرز الإحداثيات أولا ثم الاختبار الجشع من اليسار هو الأمثل؟"
    },
    correct: {
      en: "Put router 1 at `x[0]` (leaving max room right), then each next at the first `x[i] - lastPos >= d`",
      ar: "الأول عند `x[0]`، ثم كل تالٍ عند أول موقع يحقق `x[i] - lastPos >= d`"
    },
    distractors: [
      {
        en: "Skip sorting `x` and pick alternating array indices maximizing index differences cleanly",
        ar: "ترك الإحداثيات غير مرتبة واختيار فهارس متباعدة فقط"
      },
      {
        en: "Binary search over unsorted input index ranges directly",
        ar: "البحث الثنائي مباشرة على فهارس المصفوفة قبل فرزها"
      },
      {
        en: "Always maximize sum of consecutive gaps dividing `(x[N-1] - x[0]) / K` rounding upward directly",
        ar: "قسمة المسافة الكلية على `K` والتقريب للأعلى كإجابة نهائية دائما"
      }
    ],
    explanation: {
      en: "Minimax ('minimize the max') and Maximin ('maximize the min') share identical Binary-Search-on-Answer structure + monotonic `O(N)` greedy validation!",
      ar: "كلا النوعين (أصغر أكبر-شيء / أكبر أصغر-شيء) يتحولان بسلاسة إلى بحث ثنائي عن الحد المثالي مع دالة فحص خطية."
    }
  },
  {
    id: "V2-CP-024",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Competitive Programming",
    topic: "Minimax & Ternary Search",
    subtopic: "Ternary Search Unimodal Condition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When minimizing a Unimodal U-shaped continuous cost function `f(x)` (`strictly decreasing then strictly increasing`), how does Ternary Search narrow `[lo, hi]` with mid-thirds `m1` and `m2` (`m1 < m2`)?",
      ar: "عند إيجاد القيمة الصغرى لدالة وحيدة القاع (Unimodal حرف U: تتناقص ثم تتزايد)، كيف يضيق البحث الثلاثي (Ternary Search) الفترة `[lo, hi]` باستخدام الثلثين `m1 < m2`؟"
    },
    correct: {
      en: "If `f(m1) < f(m2)`, min can't exceed `m2` (`hi = m2`); else advance `lo = m1`",
      ar: "إن كان `f(m1) < f(m2)` نضبط `hi = m2`؛ وإلا فالقاع يمين `m1` فنضبط `lo = m1`"
    },
    distractors: [
      {
        en: "Probe strictly only midpoint `(lo + hi) / 2` like plain binary search without comparing slopes",
        ar: "فحص نقطة المنتصف وحدها كما في البحث الثنائي العادي دون مقارنة نقطتي ميل متجاورتين أبدا"
      },
      {
        en: "If `f(m1) < f(m2)`, discard the LEFT side `[lo, m1]` looking exclusively past `m2`",
        ar: "عند `f(m1) < f(m2)` نحذف الجزء الأيسر ونبحث يمين `m2`"
      },
      {
        en: "Ternary search accurately locates the global minimum of functions with 5 separate wavy local valleys",
        ar: "ينجح البحث الثلاثي مع الدوال المتموجة ذات عدة قمم وقيعان محلية"
      }
    ],
    explanation: {
      en: "Caution: strictly requires ONE unimodal extremum (if a function has flat plateaus `[5, 5, 5]` inside `f(m1)==f(m2)`, ternary search can get misled!). Each step shrinks width to `2/3`, finishing in ~`100-150` steps cleanly.",
      ar: "يشترط البحث الثلاثي ألا تحتوي الدالة على هضاب مسطحة واسعة أو عدة قيعان، فيقلص النطاق إلى ثلثيه في كل خطوة."
    }
  },
  {
    id: "V2-CP-025",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Competitive Programming",
    topic: "Minimax & Ternary Search",
    subtopic: "Ternary Search on Integers Trap",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When running Ternary Search over INTEGERS `[lo, hi]`, what infinite-loop hazard occurs if `while (lo < hi)` computes `m1 = lo + (hi-lo)/3, m2 = hi - (hi-lo)/3` cleanly vs shrinking when `hi - lo <= 2`?",
      ar: "عند تطبيق البحث الثلاثي على الأعداد الصحيحة `[lo, hi]`، ما الخطر الذي يقع عندما يضيق النطاق إلى 2 أو 3 عناصر (`hi - lo <= 2`)؟"
    },
    correct: {
      en: "Integer division stalls `m1 == lo` / `m2 == hi`; stop at `hi - lo <= 4` and check linearly",
      ar: "القسمة الصحيحة تجمّد `m1 == lo`؛ توقف عند `hi - lo <= 4` وافحص القيم القليلة خطيا"
    },
    distractors: [
      {
        en: "Integer floor rounding guarantees strict range shrinking cleanly all the way down to length 1 loops",
        ar: "التقريب العددي الصحيح يضمن تقليص النطاق حتميا بانتظام دون أي توقف حتى طول عنصر واحد"
      },
      {
        en: "Binary search on `f(x) <= f(x+1)` derivative sign fails cleanly whenever `f` is unimodal",
        ar: "البحث الثنائي على إشارة الفرق `f(x) <= f(x+1)` يفشل دائما في الدوال وحيدة القاع"
      },
      {
        en: "Skipping the final boundary value `hi` guarantees finding the integer minimum",
        ar: "تجاهل القيمة الحدية `hi` يضمن العثور على الصغرى"
      }
    ],
    explanation: {
      en: "Even cleaner on discrete integers: if strictly unimodal (no flats), Binary Search on adjacent slope `f(mid) <= f(mid + 1)` cuts by `1/2` instead of `2/3` cleanly!",
      ar: "وقف البحث الثلاثي قبل النهاية وفحص آخر 4 أعداد خطيا (أو البحث الثنائي على المشتقة `f(m) < f(m+1)`) طريقة آمنة تماما."
    }
  },
  {
    id: "V2-CP-026",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-minimax",
    domain: "Competitive Programming",
    topic: "Minimax & Ternary Search",
    subtopic: "Median of Two / K-th Smallest Value Binary Search",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "You have an `N x N` multiplication table (row `r`, col `c` holds `r * c`) with `N = 100,000` (`N^2 = 10^10` cells - way too huge to materialize!). How does Binary Search on Value find the `K`-th smallest value in `O(N log(N^2))`?",
      ar: "لديك جدول ضرب `N x N` (القيمة `r * c`) بحجم `N = 100,000` (`10^10` خلية لا يمكن بناؤها في الذاكرة!). كيف يجد البحث الثنائي على القيمة العنصر رقم `K` الأصغر في `O(N log(N^2))`؟"
    },
    correct: {
      en: "Binary search `x` in `[1..N*N]`, summing `min(N, floor(x/r))` across rows in O(N)",
      ar: "بحث ثنائي عن `x`، مع عد القيم `<= x` بـ `sum min(N, floor(x/r))` في `O(N)`"
    },
    distractors: [
      {
        en: "Materialize all `10^10` matrix products inside `vector<long long>` before running `std::sort`",
        ar: "إنشاء وتخزين جميع الـ `10^10` ناتج ضرب في مصفوفة واحدة ثم فرزها بالكامل بـ `std::sort`"
      },
      {
        en: "Maintain a Priority Queue iterating `K <= N^2` (`10^10` pops!) from `(1, 1)`",
        ar: "استخدام كومة أولوية وسحب العناصر واحدا تلو الآخر حتى K (`10^10` سحبة!)"
      },
      {
        en: "Notice `count(<= x)` counts strictly decreasing values as `x` increases, breaking binary search",
        ar: "دالة العد تتناقص كلما زادت `x` مما يمنع البحث الثنائي"
      }
    ],
    explanation: {
      en: "Count-of-elements `<= X` is ALWAYS monotonic non-decreasing in `X`, turning `10^10` implicit cells cleanly into ~`34` passes of `O(N) = 3.4e6` ops!",
      ar: "المدهش أن القيمة المحددة `ans` الناتجة عن أصغر `x` يحقق `count >= K` تضمن وجود `x` فعليا داخل جدول الضرب نفسه!"
    }
  },

  // unit-cp-number-theory: sess-cnt-sieve-primes (1) + sess-cnt-binpow-combinatorics (3)
  {
    id: "V2-CP-027",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-sieve-primes",
    domain: "Competitive Programming",
    topic: "Number Theory",
    subtopic: "Smallest Prime Factor SPF Sieve Factorization",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Suppose `Q = 200,000` queries each ask for the prime factorization of numbers up to `10^6`. How does precomputing a Smallest-Prime-Factor (SPF) Sieve handle ALL queries way faster than trial `O(sqrt(X))`?",
      ar: "لديك `Q = 200,000` استعلام يطلب كل منها تحليل عدد حتى `10^6` إلى عوامله الأولية. كيف يعالج غربال 'أصغر عامل أولي' (SPF Sieve) جميع الاستعلامات أسرع بكثير من القسمة التجريبية `O(sqrt(X))`؟"
    },
    correct: {
      en: "Precompute smallest factor `spf[x]` via Sieve once, then factor queries in O(log x)",
      ar: "نحسب جدول `spf[x]` بالغربال مرة واحدة، ثم نحلل أي عدد بالقسمة عليه في O(log x) فقط"
    },
    distractors: [
      {
        en: "Trial division to `sqrt(10^6)` across 200,000 queries runs cleanly in at most 200k loop ticks",
        ar: "القسمة التجريبية حتى الجذر التربيعي لـ 200 ألف استعلام لا تتجاوز مئتي ألف عملية إجمالا"
      },
      {
        en: "SPF stores all distinct prime arrays inside `10^6` separate linked lists consuming terabytes",
        ar: "يخزن SPF كل العوامل في قوائم منفصلة تستهلك تيرابايتات"
      },
      {
        en: "Looping `x /= spf[x]` misses prime factor exponents when primes repeat (`12 = 2^2 * 3`)",
        ar: "تفشل القسمة `x /= spf[x]` إذا تكرر العامل الأولي كما في `12 = 2*2*3`"
      }
    ],
    explanation: {
      en: "Since every prime factor >= 2 shrinks `x` by at least half per division, `log2(10^6) <= 20` iterations factor ANY number instantly!",
      ar: "كل قسمة على أصغر عامل أولي تقلص العدد للنصف على الأقل، فالتحليل التام لأي عدد حتى المليون يأخذ 20 خطوة فقط بحد أقصى."
    }
  },
  {
    id: "V2-CP-028",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "Competitive Programming",
    topic: "Modular Combinatorics",
    subtopic: "Binary Exponentiation Squaring",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "cpp",
    codeSnippet: "long long modpow(long long a, long long b, long long mod) {\n  long long res = 1;\n  a %= mod;\n  while (b > 0) {\n    if (b & 1) res = res * a % mod;\n    a = a * a % mod;\n    b >>= 1;\n  }\n  return res;\n}",
    question: {
      en: "How many multiplications modulo `10^9 + 7` does `modpow(3, 10^18, 10^9 + 7)` perform approximately?",
      ar: "كم عملية ضرب باقي القسمة تقريبا ينفذها الترفع الثنائي `modpow(3, 10^18, 10^9 + 7)` في الكود أعلاه؟"
    },
    correct: {
      en: "`~60` iterations (`O(log2 b)` binary math)",
      ar: "`~60` تكرارا (`O(log2 b)` فقط!)"
    },
    distractors: [
      {
        en: "`3` fixed constant steps matching decimal base exponent",
        ar: "ثلاث مرات فقط اعتمادا على قيمة الأساس"
      },
      {
        en: "Around `10^18` iterations unless `b` is even",
        ar: "نحو `10^18` تكرار ما لم يكن الأس زوجيا"
      },
      {
        en: "Only `3` iterations determined solely by base `a`",
        ar: "ثلاث مرات فقط بناء على الأساس `a`"
      }
    ],
    explanation: {
      en: "Writing exponent `b` in binary squares `a -> a^2 -> a^4 -> ...`, multiplying into `res` on each `1` bit (`<= 64` steps even for `10^18`).",
      ar: "كل بت في الأس يقابل تربيعة للأساس، فيُحسب أس تريليونات الأضعاف في أجزاء من الميكروثانية."
    }
  },
  {
    id: "V2-CP-029",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "Competitive Programming",
    topic: "Modular Combinatorics",
    subtopic: "Fermat Little Theorem Division nCr mod P",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In modular arithmetic modulo prime `P = 1000000007`, you CANNOT divide `(a / b) % P` directly cleanly! How do we compute `nCr % P` fast for `N <= 10^6`?",
      ar: "في الحساب المعياري modulo عدد أولي `P = 10^9 + 7`، لا يمكننا إجراء القسمة `(a / b) % P` مباشرة! كيف نحسب التوافيق `nCr % P` بسرعة لحدود `N <= 10^6`؟"
    },
    correct: {
      en: "Precompute `fact[i] % P` and invert via Fermat `b^(P-2) % P` in `nCr` lookups",
      ar: "حساب المضاريب مسبقا ثم إيجاد المعكوس بمبرهنة فيرما `b^(P-2) % P` لكون `P` عددا أوليا"
    },
    distractors: [
      {
        en: "Divide `fact[n] / fact[r]` in 64-bit `double` floating point first before wrapping modulo `P`",
        ar: "حساب القسمة مباشرة بأنواع `double` العشرية ذات 64 بتا قبل تطبيق باقي القسمة على `P`"
      },
      {
        en: "Apply `(fact[n] % P) / (fact[r] % P)` using normal integer floor division `/` directly",
        ar: "استخدام القسمة الصحيحة المباشرة `/` بين البواقي `(a % P) / (b % P)`"
      },
      {
        en: "Apply Fermat's `b^(P-2) % P` safely even when `P = 10^9` is composite and divides `b`",
        ar: "استخدام `b^(P-2) % P` بنجاح حتى عندما يكون `P = 10^9` مركبا غير أولي"
      }
    ],
    explanation: {
      en: "Bonus trick: precompute `invFact[N] = modpow(fact[N], P - 2, P)` ONCE, then compute ALL downward `invFact[i] = invFact[i+1] * (i+1) % P` cleanly in `O(N)` total!",
      ar: "بحساب معكوس `fact[N]` مرة واحدة ثم النزول الضربي `invFact[i] = invFact[i+1]*(i+1)%P` يصبح الرد على أي `nCr` في زمن `O(1)`!"
    }
  },
  {
    id: "V2-CP-030",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "Competitive Programming",
    topic: "Modular Combinatorics",
    subtopic: "Stars and Bars Counting",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How many ways exist to distribute `10` identical candies among `4` distinct children if every child CAN receive `0` candies (`x1 + x2 + x3 + x4 = 10, x_i >= 0`)?",
      ar: "بكم طريقة يمكن توزيع `10` قطع حلوى متطابقة على `4` أطفال مختلفين بحيث يجوز أن يأخذ بعضهم `0` (`x1+x2+x3+x4 = 10`, `x_i >= 0`)؟"
    },
    correct: {
      en: "`C(13, 3) = 286` ways (Stars & Bars)",
      ar: "`C(13, 3) = 286` طريقة"
    },
    distractors: [
      {
        en: "`C(9, 3) = 84` ways requiring every child to take >= 1 piece",
        ar: "`C(9, 3) = 84` طريقة إذا اشترطنا أخذ كل طفل قطعة أولا"
      },
      {
        en: "`4^10 = 1,048,576` ways (treating candies as distinct!)",
        ar: "`4^10 = 1,048,576` طريقة"
      },
      {
        en: "`C(9, 3) = 84` ways (correct ONLY if every child needs `>= 1` candy!)",
        ar: "`C(9, 3) = 84` طريقة"
      }
    ],
    explanation: {
      en: "10 identical stars + `4 - 1 = 3` divider bars arranged in `13` positions: `C(n + k - 1, k - 1)`. (If each needs `>= 1`, give 1 first -> `C(n - 1, k - 1) = C(9, 3)`!).",
      ar: "نرتب 10 نجوم مع 3 فواصل (`4-1`) في 13 خانة فتعطي `C(13, 3) = 286`؛ أما لو اشترطنا لكل طفل حبة واحدة على الأقل فتصبح `C(9, 3)`."
    }
  },

  // unit-cp-range-queries-graphs: sess-crq-fenwick-bit (2) + sess-crq-segment-lazy (2)
  {
    id: "V2-CP-031",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "Competitive Programming",
    topic: "Range Queries",
    subtopic: "Fenwick LSB Jumping Trick",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a 1-indexed Fenwick Tree (Binary Indexed Tree), what does bit expression `i & -i` extract, and why MUST Fenwick arrays avoid index `0` inside update loops?",
      ar: "في شجرة فينويك (Fenwick Tree / BIT المرقمة من 1)، ماذا يستخرج التعبير البتي `i & -i`، ولماذا يجب تجنب الفهرس `0` داخل حلقة التحديث؟"
    },
    correct: {
      en: "`i & -i` takes lowest set bit; if `i == 0`, `0 & 0 = 0`, trapping `i += (i & -i)` in an infinite loop!",
      ar: "يستخرج `i & -i` أقل بت مضيء؛ وبدايتك بـ `0` تجعل `0 + (0 & 0) = 0` فتعلق الحلقة للأبد!"
    },
    distractors: [
      {
        en: "`i & -i` returns the highest significant power of 2 dividing `i` evenly",
        ar: "يعيد `i & -i` أكبر قوة للعدد 2 تقسم `i`"
      },
      {
        en: "Fenwick trees compute arbitrary range `min(L, R)` updates seamlessly without extra structures",
        ar: "تحسب شجرة فينويك حد أقصى/أدنى لأي فترة `[L..R]` بعد التعديلات مثل Segment Tree تماما"
      },
      {
        en: "Memory space for Fenwick Tree reaches `4 * N` identically to recursive Segment Trees",
        ar: "تستهلك شجرة فينويك ذاكرة `4 * N` تماما مثل Segment Tree"
      }
    ],
    explanation: {
      en: "BIT needs strictly `O(N)` memory (half/quarter of Segment Tree) and ~6 lines of code for `O(log N)` invertible point-updates + prefix sums (`sum(R) - sum(L-1)`) - unlike min/max which lack subtraction inverse!",
      ar: "تتفوق Fenwick ببساطة الشيفرة وصغر الذاكرة `O(N)` للعمليات العكسية (الجمع، XOR)، لكنها لا تدعم `min/max` بعد حذف/نقصان كـ Segment Tree."
    }
  },
  {
    id: "V2-CP-032",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "Competitive Programming",
    topic: "Range Queries",
    subtopic: "Inversion Count with BIT",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How can a Fenwick Tree count array Inversions (`i < j` with `A[i] > A[j]`) in `O(N log N)` cleanly alongside coordinate compression?",
      ar: "كيف تحسب شجرة Fenwick عدد الانقلابات في مصفوفة (`i < j` بحيث `A[i] > A[j]`) في زمن `O(N log N)` مع ضغط الإحداثيات؟"
    },
    correct: {
      en: "Rank-compress values, sweep L->R adding `seen - query(r)` earlier larger items, then +1",
      ar: "ضغط الرتب ثم المسح L->R بجمع `seen - query(v)` وتحديث الشجرة بـ +1"
    },
    distractors: [
      {
        en: "Pre-populate the entire Fenwick BIT array with every total value upfront before scanning inversions",
        ar: "تعبئة شجرة فينويك بكل القيم والرتب مسبقا من البداية ثم الاستعلام عنها بلا ترتيب تسلسلي"
      },
      {
        en: "Checking only adjacent pairs `A[i] > A[i+1]` accurately counts all non-adjacent inversions globally",
        ar: "فحص الأزواج المتجاورة فقط يحصي كل الانقلابات المتباعدة"
      },
      {
        en: "Sort `A` ascending first and query Fenwick on sorted positions sequentially",
        ar: "فرز `A` تصاعديا أولا ثم سؤال الشجرة على المصفوفة المرتبة"
      }
    ],
    explanation: {
      en: "Because `i < j` is enforced by scanning left-to-right (or backward right-to-left counting smaller seen so far via `query(v - 1)`!), BIT nails inversion counts cleanly.",
      ar: "المسح بالترتيب مع التحديث التدريجي يحقق شرط الترتيب الزمني `i < j`، والاستعلام التراكمي يحقق شرط القيمة `A[i] > A[j]`."
    }
  },
  {
    id: "V2-CP-033",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "Competitive Programming",
    topic: "Segment Trees & Lazy",
    subtopic: "4*N Heap Sizing & Tree Height",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When implementing a recursive 1-indexed binary Segment Tree (`left = 2*node, right = 2*node + 1`) for an array of length `N`, why do guides safely allocate `4 * N` nodes instead of strictly `2 * N`?",
      ar: "عند تنفيذ شجرة مقاطع عودية (1-indexed Segment Tree) لمصفوفة طولها `N`، لماذا نحجز `4 * N` عقدة بدلا من `2 * N`؟"
    },
    correct: {
      en: "Non-power-of-2 `N` pads leaves near `2N`, pushing `2*node+1` indices toward `4 * N`",
      ar: "عدم كون `N` قوة لـ 2 يوسع القاعدة فتصل فهارس الأبناء نحو `4 * N`"
    },
    distractors: [
      {
        en: "Every Segment Tree leaf requires four distinct parallel integer parent arrays stored across memory",
        ar: "كل ورقة في شجرة المقاطع تحتاج تخصيص أربع مصفوفات منفصلة للأب داخل الذاكرة العشوائية"
      },
      {
        en: "Segment trees create 4 branching children (`quad-tree`) instead of 2 halves per split",
        ar: "تقسم الشجرة الفترة إلى 4 أبناء في كل خطوة لا ابنين"
      },
      {
        en: "Allocating `4 * N` upgrades query complexity from `O(log N)` up to `O(1)` strictly",
        ar: "تخصيص `4 * N` يرفع سرعة الاستعلام إلى `O(1)`"
      }
    ],
    explanation: {
      en: "Iterative bottom-up Segment Trees fit cleanly in exact `2 * N`, while recursive 1-indexed array trees need up to `~4 * N` (`2 * nextPowerOf2(N)`) safely!",
      ar: "النسخة التكرارية من أسفل لأعلى تكفيها `2 * N`؛ أما العودية السهلة فتحتاج سقفا آمنا `4 * N` (ويصعب تجاوزه مهما كان `N`)."
    }
  },
  {
    id: "V2-CP-034",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "Competitive Programming",
    topic: "Segment Trees & Lazy",
    subtopic: "Lazy Propagation Push Timing",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When supporting range updates (`add +v on [L..R]`) + range queries on a Segment Tree using Lazy Propagation, WHEN MUST `push(node)` flush pending lazy tags down to its two children?",
      ar: "عند دعم تحديثات النطاق والاستعلامات في Segment Tree باستخدام التمرير الكسول (Lazy Propagation)، متى يجب استدعاء `push(node)` لتمرير العلامة المعلقة للأبناء؟"
    },
    correct: {
      en: "Push lazy deltas down right BEFORE descending to children on partial overlaps",
      ar: "مباشرة قبل النزول للأبناء (تحديثا واستعلاما) عند أي تداخل جزئي يوجب الهبوط"
    },
    distractors: [
      {
        en: "Defer lazy node propagation until the entire query batch finishes execution at program termination",
        ar: "تأجيل دفع العلامات الكسولة نحو الأبناء حتى انتهاء كافة الاستعلامات وقبيل إغلاق البرنامج"
      },
      {
        en: "Push tags ONLY inside `update()` never inside read `query()` steps",
        ar: "تطبيق `push` في دالة التحديث فقط دون دالة الاستعلام"
      },
      {
        en: "Descend all the way to every leaf inside `[L..R]` during `update()` keeping `O(N)` work",
        ar: "النزول دائما حتى جميع الأوراق في `[L..R]` عند كل تحديث"
      }
    ],
    explanation: {
      en: "Lazy keeps full `[l, r] <= [L, R]` segments `O(log N)` by updating `node` and deferring children via `lazy[node]`; pushing upon descent ensures stale children always reflect truth when read or split!",
      ar: "السر في أن العقدة تحمل القيمة الصحيحة لنفسها وتؤجل الأبناء؛ وبمجرد الحاجة لفتح أحد الابنين في أي قراءة أو تحديث جزئي، نمرر الأمانة إليه فورا بـ `push`."
    }
  },

  // DATABASES (23 needed)
  {
    id: "V2-DB-001",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "Databases",
    topic: "ER Modeling",
    subtopic: "Weak Entity Partial Key",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Chen/Crow's-Foot ER modeling, what defines a 'Weak Entity' (e.g., `OrderItem` or employee `Dependent`) compared to a regular Strong Entity?",
      ar: "في نمذجة الكيانات والعلاقات (ER Diagram)، ما الذي يعرف 'الكيان الضعيف' (Weak Entity مثل بنود الفاتورة أو المعالين) مقارنة بالكيان القوي؟"
    },
    correct: {
      en: "Lacks its own global PK, relying on Identifying Relationship + Parent PK for identity",
      ar: "بلا مفتاح أساسي مستقل، ويعتمد في هويته ووجوده على علاقة تعريف ومفتاح الأب"
    },
    distractors: [
      {
        en: "Any relational entity table carrying fewer than three columns allows orphan NULL foreign keys freely",
        ar: "أي جدول علائقي يحوي أقل من ثلاثة أعمدة يقبل مفاتيح أجنبية يتيمة وفارغة دائما"
      },
      {
        en: "Weak entities are stored exclusively inside Redis memory caches skipping Postgres constraints",
        ar: "تخزن الكيانات الضعيفة في الكاش فقط ولا تحفظ في قواعد البيانات"
      },
      {
        en: "Strong entities cannot participate inside Many-to-Many ER relationships",
        ar: "الكيانات القوية لا تشارك أبدا في علاقات متعدد-إلى-متعدد"
      }
    ],
    explanation: {
      en: "Line item `#1` means nothing globally unless paired with `Order #9042`: composite PK `(order_id, line_no)` with `ON DELETE CASCADE` models weak entities cleanly!",
      ar: "رقم السطر `1` لا معنى له وحده إلا مقترنا برقم الطلب؛ ولذا يشكل مع مفتاح الأب مفتاحا أساسيا مركبا ويُحذف تبعيا عند حذف الأب."
    }
  },
  {
    id: "V2-DB-002",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "Databases",
    topic: "ER Modeling",
    subtopic: "Total vs Partial Participation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "On an ER diagram connecting `Course` and `QuizAttempt`, 'Every QuizAttempt MUST belong to a Course, whereas a brand-new Course MAY currently have 0 attempts.' Which participation constraints hold?",
      ar: "في مخطط ER يربط `Course` و `QuizAttempt`: 'يجب أن تنتمي كل محاولة اختبار إلى مقرر، بينما يجوز لمقرر جديد ألا يملك محاولات بعد.' ما نوعا المشاركة لكل طرف؟"
    },
    correct: {
      en: "`QuizAttempt` is Total/Mandatory (`NOT NULL` FK); `Course` is Partial/Optional",
      ar: "مشاركة `QuizAttempt` كلية إلزامية (`NOT NULL` FK)؛ ومشاركة `Course` جزئية اختيارية"
    },
    distractors: [
      {
        en: "Both `Course` and `QuizAttempt` enforce strictly symmetrical 1:1 Total Mandatory constraint keys",
        ar: "كلا الكيانين يفرضان قيد مشاركة متناظر إلزامي واحد لواحد عبر كل السجلات في القاعدة"
      },
      {
        en: "`Course` enforces `NOT NULL attempt_id` whereas `QuizAttempt` forbids foreign keys",
        ar: "يفرض المقرر عدم خلو `attempt_id` بينما تُترك المحاولة بلا مفتاح"
      },
      {
        en: "Partial participation drops relational integrity allowing missing deleted parent Course IDs",
        ar: "المشاركة الجزئية تلغي السلامة المرجعية وتقبل معرفات غير موجودة"
      }
    ],
    explanation: {
      en: "Total participation on the N-side translates directly in DDL SQL to `course_id INT NOT NULL REFERENCES courses(id)`!",
      ar: "المشاركة الإلزامية من جهة الكيان التابع تترجم مباشرة في SQL إلى قيد `NOT NULL` مع `REFERENCES`."
    }
  },
  {
    id: "V2-DB-003",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "Databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "M:N Junction Table Mapping",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When mapping a Many-to-Many (`M:N`) ER relationship between `Students` and `Courses` (plus `enrolled_at`, `grade` relationship attributes) into SQL tables, what schema is standard?",
      ar: "عند تحويل علاقة متعدد-إلى-متعدد (`M:N`) بين `Students` و `Courses` (مع صفات للعلاقة مثل `تاريخ_التسجيل` و`الدرجة`) إلى جداول SQL، ما التصميم القياسي؟"
    },
    correct: {
      en: "Add a third Junction table `Enrollments(student_id FK, course_id FK, ...)` holding both parent keys",
      ar: "إنشاء جدول ربط ثالث `Enrollments` يحمل المفتاحين الأجنبيين `(student_id, course_id)`"
    },
    distractors: [
      {
        en: "Store comma-separated string `'CS101,CS102,CS205'` inside a single `courses` column of `Students`",
        ar: "تخزين قائمة نصية مفصولة بفواصل `'CS101,CS102'` في عمود داخل جدول الطلاب"
      },
      {
        en: "Add 10 hardcoded `course_id_1 .. course_id_10` columns directly inside `Students`",
        ar: "إضافة 10 أعمدة ثابتة `course_id_1..10` داخل جدول الطلاب"
      },
      {
        en: "Omit foreign key references cleanly so orphaned course grades save without checks",
        ar: "إزالة المفاتيح الأجنبية لتمرير الدرجات دون فحص وجود الطالب"
      }
    ],
    explanation: {
      en: "Comma strings break 1NF, indexes, and foreign keys! A dedicated Junction table models M:N cleanly and naturally houses relationship attributes like timestamps/roles.",
      ar: "الجدول الوسيط يحترم التطبيع الأول 1NF ويتيح الفهرسة والربط وتقييد التكرار وتخزين بيانات التسجيل الخاصة بكل زوج."
    }
  },
  {
    id: "V2-DB-004",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "Databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "1:N Foreign Key Placement",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a `1:N` relationship (`1 Department` has `N Employees`), which SQL table MUST hold the Foreign Key column?",
      ar: "في علاقة واحد-إلى-متعدد (`1:N`: القسم الواحد يضم عدة موظفين)، في أي جدول يجب وضع عمود المفتاح الأجنبي (Foreign Key)؟"
    },
    correct: {
      en: "Place `department_id` inside the `N` (many) side table `Employees`",
      ar: "وضع عمود `department_id` داخل جدول الطرف المتعدد `Employees`"
    },
    distractors: [
      {
        en: "Place a single `employee_id` scalar column inside `Departments` overwriting earlier staff",
        ar: "وضع عمود وحيد `employee_id` داخل جدول الأقسام"
      },
      {
        en: "Pack multiple `employee_ids` concatenated with semicolons inside `Departments` text fields",
        ar: "حشر معرفات الموظفين كنص مفصول بفواصل داخل جدول الأقسام"
      },
      {
        en: "Require three separate SQL junction tables for every ordinary `1:N` relationship",
        ar: "إنشاء ثلاثة جداول وسيطة لكل علاقة 1:N بسيطة"
      }
    ],
    explanation: {
      en: "Every relational FK points from the `N` (child) row toward the single `1` (parent) row (`Employees.department_id -> Departments.id`), keeping values atomic!",
      ar: "القاعدة الدائمة في 1:N: المفتاح الأجنبي يسكن عند الطرف الـ `N` ليشير للوحيد في الـ `1`."
    }
  },
  {
    id: "V2-DB-005",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "Databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "ON DELETE RESTRICT vs CASCADE",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When configuring SQL Foreign Keys: when is `ON DELETE CASCADE` right vs dangerous compared to `ON DELETE RESTRICT` (`NO ACTION`)?",
      ar: "عند ضبط سلوك حذف المفتاح الأجنبي في SQL، متى يكون `ON DELETE CASCADE` مناسبا ومتى يصبح خطيرا مقارنة بـ `RESTRICT`؟"
    },
    correct: {
      en: "Safe on owned child items; dangerous on financial/audit parents (use `RESTRICT`)",
      ar: "آمن للأبناء المملوكين كعناصر السلة؛ خطر على السجلات المالية حيث يلزم `RESTRICT`"
    },
    distractors: [
      {
        en: "`ON DELETE CASCADE` also deletes parent rows whenever any single child row gets deleted cleanly",
        ar: "تؤدي `ON DELETE CASCADE` لحذف صف الأب تلقائيا كلما قام المستخدم بحذف صف ابن واحد فقط"
      },
      {
        en: "`RESTRICT` turns orphan foreign keys into zeros silently without checking parent records",
        ar: "يحوّل `RESTRICT` المفاتيح المقطوعة لأصفار صمتا"
      },
      {
        en: "Cascading foreign keys prevents databases from using indexes on joined primary columns",
        ar: "تمنع قيود الحذف التتبعي استخدام الفهارس"
      }
    ],
    explanation: {
      en: "Blindly slapping `ON DELETE CASCADE` everywhere risks wiping years of invoices from one accidental `DELETE FROM users`! Protect audit/ledger tables with `RESTRICT`.",
      ar: "خطر كبير وضع `CASCADE` على سجلات الفواتير والاختبارات التاريخية؛ احتفظ بها مقيدة بـ `RESTRICT` أو استعمل `SET NULL`/الأرشفة."
    }
  },
  {
    id: "V2-DB-006",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-filter-null",
    domain: "Databases",
    topic: "SQL Filtering & NULL",
    subtopic: "Three-Valued NULL Logic Trap",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A `users` table has rows where `country` is `'EG'`, `'US'`, and `NULL`. What rows does `SELECT * FROM users WHERE country <> 'EG'` return, and why?",
      ar: "جدول `users` فيه صفوف بقيمة `country` هي `'EG'` و `'US'` و `NULL`. أي صفوف يعيدها `SELECT * FROM users WHERE country <> 'EG'` ولماذا؟"
    },
    correct: {
      en: "ONLY `'US'` rows! `NULL <> 'EG'` yields `UNKNOWN` unless `OR country IS NULL` is added",
      ar: "صفوف `'US'` فقط لأن `NULL <> 'EG'` تعطي `UNKNOWN` ما لم نضف `OR country IS NULL`"
    },
    distractors: [
      {
        en: "Returns BOTH `'US'` and `NULL` rows automatically since empty fields plainly differ from `'EG'` strings",
        ar: "يعيد صفوف `'US'` و `NULL` معا تلقائيا لأن القيمة الفارغة تختلف بوضوح عن النص `'EG'`"
      },
      {
        en: "Writing `WHERE country = NULL` cleanly matches missing country fields across PostgreSQL",
        ar: "كتابة `WHERE country = NULL` تعثر على القيم المفقودة بنجاح"
      },
      {
        en: "Throws a division-by-zero runtime syntax error on comparing NULL strings",
        ar: "يطلق خطأ قسمة على صفر عند مقارنة القيم الفارغة"
      }
    ],
    explanation: {
      en: "SQL 3-valued logic (`TRUE`, `FALSE`, `UNKNOWN`): `WHERE` keeps strictly `TRUE`. Also watch `NOT IN (1, 2, NULL)` - one single `NULL` inside `NOT IN` makes the entire predicate UNKNOWN returning 0 rows! Prefer `NOT EXISTS`.",
      ar: "احفظ هذا الفخ المزدوج: `<>` يتجاهل `NULL`، و `NOT IN (subquery)` إن كان فيه صف واحد `NULL` فلن يعيد أي صف على الإطلاق (لذا استبدله دائما بـ `NOT EXISTS`)."
    }
  },
  {
    id: "V2-DB-007",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-aggregations",
    domain: "Databases",
    topic: "SQL Aggregations",
    subtopic: "SQL Logical Execution & HAVING vs WHERE",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In what logical order does SQL evaluate query clauses (`FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`), explaining why `WHERE COUNT(*) > 5` fails and why `SELECT` aliases work in `ORDER BY` yet fail in `WHERE`?",
      ar: "ما الترتيب المنطقي لتنفيذ جملة SQL، ولماذا يرفض المحرك `WHERE COUNT(*) > 5` أو استخدام اسم مستعار (Alias) من `SELECT` داخل `WHERE` بينما يقبله في `ORDER BY`؟"
    },
    correct: {
      en: "`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT`: `WHERE` runs before groups exist",
      ar: "الترتيب يضع `WHERE` قبل `GROUP BY` لتصفية الصفوف ثم `HAVING` لتصفية المجموعات"
    },
    distractors: [
      {
        en: "Relational SQL planners compute `SELECT` column aliases top-down strictly in source file text order",
        ar: "ينفذ محرك SQL أسماء أعمدة `SELECT` المستعارة أولا بالترتيب التنازلي لنص الاستعلام المكتوب"
      },
      {
        en: "`HAVING` executes ahead of `WHERE` dropping raw disk blocks before `JOIN` predicates",
        ar: "يُنفذ `HAVING` قبل `WHERE` وقبل عمليات الربط"
      },
      {
        en: "`WHERE` and `HAVING` are identical interchangeable keywords with zero grouping difference",
        ar: "`WHERE` و `HAVING` كلمتان متطابقتان تماما دون فرق"
      }
    ],
    explanation: {
      en: "Putting non-aggregate row filters (`status = 'Paid'`) in `WHERE` shrinks rows BEFORE costly `GROUP BY`; save `HAVING` strictly for aggregate predicates (`HAVING COUNT(*) > 5`).",
      ar: "تصفية الصفوف الفردية بـ `WHERE` مبكرا تقلل العمل قبل التجميع، أما شروط الدوال التجميعية كالمجموع والعدد فتوضع في `HAVING`."
    }
  },
  {
    id: "V2-DB-008",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "Databases",
    topic: "Subqueries & CTEs",
    subtopic: "LEFT JOIN Filter Trap (WHERE vs ON)",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 1,
    codeLanguage: "sql",
    codeSnippet: "-- Users (u) LEFT JOIN Orders (o) ON o.user_id = u.id\n-- Goal: show ALL users, plus any 'PAID' orders they happen to have:\nSELECT u.id, o.id\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'PAID';",
    question: {
      en: "Why does the query above silently BREAK the `LEFT JOIN`, dropping users who have 0 orders?",
      ar: "لماذا يفسد الاستعلام أعلاه وظيفة `LEFT JOIN` بصمت ويحذف المستخدمين الذين ليس لديهم أي طلبات؟"
    },
    correct: {
      en: "`WHERE o.status = 'PAID'` rejects NULL right rows; move the filter into `ON` instead",
      ar: "`WHERE` ترفض قيم NULL الناتجة فتحولها لـ `INNER JOIN`؛ انقل الشرط إلى `ON`"
    },
    distractors: [
      {
        en: "`LEFT JOIN` always drops unmatched left rows automatically unless sorted descending",
        ar: "يسقط `LEFT JOIN` صفوف اليسار بلا مطابقات دائما تلقائيا"
      },
      {
        en: "Putting conditions inside `ON` breaks SQL primary key indexes permanently",
        ar: "وضع الشرط داخل `ON` يكسر الفهارس الأساسية"
      },
      {
        en: "`WHERE o.status = 'PAID'` preserves orderless users with empty order cells safely",
        ar: "يحفظ `WHERE o.status = 'PAID'` المستخدمين بلا طلبات كما هو"
      }
    ],
    explanation: {
      en: "Super-common real-world SQL bug! Conditions on the nullable RIGHT side of a `LEFT JOIN` belong in `ON` (filtering before left-preservation), NOT in outer `WHERE` (unless intentionally checking `WHERE o.id IS NULL` for 'no orders')!",
      ar: "شروط الجدول الأيمن في `LEFT JOIN` تُكتب داخل `ON` لتحفظ صفوف اليسار الفارغة، أما `WHERE` فتطبق بعد الربط فتشطب الصفوف التي كانت `NULL`."
    }
  },
  {
    id: "V2-DB-009",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "Databases",
    topic: "Subqueries & CTEs",
    subtopic: "EXISTS vs IN / Correlated Subqueries",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why is `WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id)` often cleaner and safer than `NOT IN / IN` over large nullable tables?",
      ar: "لماذا غالبا ما يكون `EXISTS / NOT EXISTS` أأمن وأوضح أداءً من `IN / NOT IN` على الجداول الكبيرة القابلة للخلو من القيم (`NULL`)؟"
    },
    correct: {
      en: "`EXISTS` stops on the first match (semi-join), and `NOT EXISTS` avoids `NOT IN`'s empty-result `NULL` bug",
      ar: "`EXISTS` يتوقف عند أول تطابق؛ و `NOT EXISTS` آمن من فخ `NULL` الذي يفسد `NOT IN`"
    },
    distractors: [
      {
        en: "`EXISTS` scans 100% of matching inner rows counting exact duplicates even when unused",
        ar: "يمسح `EXISTS` 100% من الصفوف المطابقة لعدها كلها رغم عدم الحاجة"
      },
      {
        en: "`NOT IN (SELECT col)` ignores `NULL` rows automatically without returning zero rows",
        ar: "يتجاهل `NOT IN` أي قيمة `NULL` عائدة ويعمل طبيعيا دوما"
      },
      {
        en: "CTEs (`WITH`) always materialize giant temporary unindexed copies across PostgreSQL versions",
        ar: "تُنسخ عبارات `WITH CTE` دائما في جداول مؤقتة بلا فهارس في PostgreSQL الحديثة"
      }
    ],
    explanation: {
      en: "And modern PostgreSQL 12+ inlines non-recursive CTEs cleanly for optimizer indexing while letting you organize readable step-by-step logic!",
      ar: "كما أن CTE (`WITH`) تجعل الاستعلامات المتشابكة مقروءة كخطوات واضحة، مع أمان `EXISTS / NOT EXISTS` في الأداء وتفادي فخ `NULL`."
    }
  },
  {
    id: "V2-DB-010",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "Databases",
    topic: "Window Functions & Set Ops",
    subtopic: "ROW_NUMBER vs RANK vs DENSE_RANK",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Scores sorted descending are `[100, 95, 95, 80]`. Compare what ranks `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` assign across those 4 rows.",
      ar: "لدرجات مرتبة تنازليا `[100, 95, 95, 80]`، قارن القيم التي تعيدها دوال النوافذ `ROW_NUMBER()` و `RANK()` و `DENSE_RANK()` لهذه الصفوف الأربعة؟"
    },
    correct: {
      en: "`ROW_NUMBER`: `[1,2,3,4]`; `RANK`: `[1,2,2,4]` (gaps); `DENSE_RANK`: `[1,2,2,3]` (no gaps!)",
      ar: "`ROW_NUMBER`: `[1,2,3,4]`؛ `RANK`: `[1,2,2,4]` (تقفز)؛ `DENSE_RANK`: `[1,2,2,3]` (متصلة)"
    },
    distractors: [
      {
        en: "`ROW_NUMBER`: `[1, 2, 2, 3]`; `RANK`: `[1, 2, 3, 4]`; `DENSE_RANK`: `[1, 2, 2, 4]`",
        ar: "`ROW_NUMBER`: `[1, 2, 2, 3]`; `RANK`: `[1, 2, 3, 4]`; `DENSE_RANK`: `[1, 2, 2, 4]`"
      },
      {
        en: "Window functions collapse all 4 student rows into 1 aggregate summary row like `GROUP BY`",
        ar: "تدمج دوال النوافذ الصفوف الأربعة في صف ملخص وحيد مثل `GROUP BY`"
      },
      {
        en: "Both `RANK` and `DENSE_RANK` omit duplicate `95` rows leaving only three output rows",
        ar: "تحذف الدالتان الصف المكرر `95` لتعيد 3 صفوف فقط"
      }
    ],
    explanation: {
      en: "Unlike `GROUP BY`, Window Functions `OVER (PARTITION BY ... ORDER BY ...)` preserve every individual row cleanly while adding ranking, running totals (`SUM OVER`), or `LAG`/`LEAD`!",
      ar: "ميزة دوال النوافذ الجوهرية هي الإبقاء على كل صف بتفاصيله مع إضافة ترتيبه أو المجموع التراكمي ضمن قسمته."
    }
  },
  {
    id: "V2-DB-011",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "Databases",
    topic: "Window Functions & Set Ops",
    subtopic: "UNION vs UNION ALL Performance",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When combining two SQL result sets guaranteed to be disjoint (or where duplicates shouldn't be collapsed), why should you write `UNION ALL` instead of `UNION`?",
      ar: "عند دمج نتيجتي استعلام SQL متباعدتين أو لا حاجة لحذف التكرارات فيهما، لماذا يجب استخدام `UNION ALL` بدلا من `UNION`؟"
    },
    correct: {
      en: "`UNION` sorts/hashes all rows to deduplicate; `UNION ALL` appends rows fast",
      ar: "`UNION` تفرز أو تجزئ لحذف التكرار؛ و `UNION ALL` تلحق الصفوف مباشرة بسرعة"
    },
    distractors: [
      {
        en: "`UNION ALL` prohibits combining two `SELECT` blocks sharing matching integer and string column types",
        ar: "تمنع جملة `UNION ALL` دمج استعلامي اختيار متطابقين في عدد الأعمدة وأنواعها الأساسية تماما"
      },
      {
        en: "`UNION` runs strictly faster than `UNION ALL` on billion-row historical event logs",
        ar: "`UNION` أسرع من `UNION ALL` على ملايين السجلات"
      },
      {
        en: "`UNION ALL` discards rows from the second SELECT automatically upon key equality",
        ar: "تحذف `UNION ALL` صفوف الاستعلام الثاني تلقائيا عند التساوي"
      }
    ],
    explanation: {
      en: "Default to `UNION ALL` unless exact duplicate suppression is explicitly needed!",
      ar: "القاعدة: اكتب `UNION ALL` دائما ما لم تطلب حذف التكرار عمدا."
    }
  },
  {
    id: "V2-DB-012",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "Databases",
    topic: "Window Functions & Set Ops",
    subtopic: "LAG / LEAD & Running Sums",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How do analytical queries compute 'Month-over-Month revenue change' cleanly across each account's timeline in ONE table pass without ugly self-joins?",
      ar: "كيف تحسب استعلامات التحليل 'نسبة النمو الشهري مقارنة بالشهر السابق' لكل حساب في تمريرة واحدة دون ربط الجدول بنفسه (Self-Join)؟"
    },
    correct: {
      en: "`LAG(revenue) OVER (PARTITION BY account_id ORDER BY month)` fetches prior row",
      ar: "دالة النافذة `LAG(revenue) OVER (PARTITION BY account_id ORDER BY month)`"
    },
    distractors: [
      {
        en: "Apply `GROUP BY account_id, month` without any window ordering frame or self-join row references",
        ar: "استخدام `GROUP BY account_id, month` فقط دون أي دوال نوافذ أو ربط ذاتي بالصفوف السابقة"
      },
      {
        en: "Use `INTERSECT` between current month sales and user profile primary keys",
        ar: "باستخدام `INTERSECT` بين المبيعات وجدول الحسابات"
      },
      {
        en: "Apply `WHERE month = month - 1` comparing a single row against itself simultaneously",
        ar: "تطبيق الشرط `WHERE month = month - 1` على الصف نفسه"
      }
    ],
    explanation: {
      en: "`LAG`/`LEAD` look cleanly backward/forward within partitions; `SUM(x) OVER (ORDER BY t)` produces running cumulative totals in one clean scan!",
      ar: "دوال `LAG` و `LEAD` تحول المقارنات الزمنية المعقدة إلى سطر واحد مقروء وعالي الأداء."
    }
  },

  // unit-db-normalization-foundations: 5 Qs across 2 sessions (4 + 1)
  {
    id: "V2-DB-013",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Database Normalization",
    subtopic: "Three Update Anomalies",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "A single unnormalized table stores `(student_id, student_name, dept_id, dept_building, course_id, grade)` repeatedly. If the LAST student enrolled in `'Physics'` drops out, deleting their enrollment erases `'Physics'`'s building location too! Which anomaly is that?",
      ar: "جدول غير مطبّع يكرر `(student_id, dept_id, dept_building, course_id)` في كل تسجيل. إذا انسحب آخر طالب مسجل في قسم الفيزياء وحُذف صفه، يختفي اسم مبنى الفيزياء من القاعدة! ما نوع هذا الشذوذ؟"
    },
    correct: {
      en: "Deletion Anomaly (alongside Insertion & Update Anomalies from repeated fields)",
      ar: "شذوذ الحذف بجانب شذوذي الإدراج والتعديل بسبب تكرار بيانات القسم"
    },
    distractors: [
      {
        en: "Phantom Read Concurrency Anomaly eliminated strictly by escalating isolation up to Serializable mode",
        ar: "شذوذ القراءة الشبحية المتزامن الذي لا يُحل إلا برفع مستوى العزل إلى Serializable كليا"
      },
      {
        en: "B-Tree Page Split Index Anomaly fixed by disabling primary keys globally",
        ar: "شذوذ انقسام صفحات الفهرس المحلول بحذف المفتاح الأساسي"
      },
      {
        en: "SQL Three-Valued NULL Filtering bug fixed strictly by `UNION ALL` queries",
        ar: "خطأ منطق NULL الثلاثي المحلول بـ `UNION ALL`"
      }
    ],
    explanation: {
      en: "Each independent entity/fact should live in ONE authoritative place (`Departments`, `Students`, `Enrollments`) - eliminating Insertion, Update, and Deletion anomalies!",
      ar: "التطبيع يجمع كل حقيقة في جدول واحد مسؤول عنها، فيزيل تكرار التعديل وعجز الإدراج ومصائب الحذف العرضي."
    }
  },
  {
    id: "V2-DB-014",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Database Normalization",
    subtopic: "Functional Dependency Definition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In relational theory, what does Functional Dependency `X -> Y` (`StudentID -> StudentEmail`) assert about ANY two rows sharing identical `X` values?",
      ar: "في نظرية قواعد البيانات العلائقية، ماذا يعني الاعتماد الوظيفي `X -> Y` (مثل `StudentID -> BirthDate`) لأي صفين لهما نفس قيمة `X`؟"
    },
    correct: {
      en: "They MUST carry identical `Y` values (`X` uniquely determines `Y` by business rules, not sample data)",
      ar: "يجب تطابق قيمة `Y` لديهما حتما (`X` تحدد `Y` وحيدة بقواعد العمل الدلالية دوما)"
    },
    distractors: [
      {
        en: "`Y` automatically determines `X` symmetrically (`StudentEmail` must determine primary ID backwards too)",
        ar: "يلزم أن تحدد `Y` قيمة `X` عكسيا بالتناظر دوما"
      },
      {
        en: "If sample table currently has zero duplicate names, `FirstName -> StudentID` holds permanently forever",
        ar: "إذا خلت عينة حالية من تشابه الأسماء الأولية، يثبت أن `الاسم الأول -> رقم الطالب` للأبد"
      },
      {
        en: "`X -> Y` means `X` can never appear across multiple rows inside foreign key tables",
        ar: "يعني ألا تتكرر قيمة `X` أبدا حتى في الجداول الفرعية"
      }
    ],
    explanation: {
      en: "Functional Dependencies express real domain truths (`ISBN -> Title`, NOT `'Alice happened to be unique in 5 rows today'`). Asymmetric (`ISBN -> BookPrice`, yet two books share identical `$20` price!).",
      ar: "الاعتماد الوظيفي قاعدة عمل دائمة، وهو أحادي الاتجاه غالبا (رقم الكتاب يحدد عنوانه وسعره، لكن السعر لا يحدد الكتاب)."
    }
  },
  {
    id: "V2-DB-015",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Database Normalization",
    subtopic: "2NF Partial Dependency Violation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Table `EnrollmentGrade(student_id, course_id, course_title, grade)` has Composite PK `(student_id, course_id)`. Why does `course_title` violate 2NF?",
      ar: "الجدول `EnrollmentGrade(student_id, course_id, course_title, grade)` مفتاحه الأساسي المركب هو `(student_id, course_id)`. لماذا يكسر وجود عمود `course_title` الشكل الطبيعي الثاني (2NF)؟"
    },
    correct: {
      en: "Partial Dependency: `course_title` relies only on `course_id` half of composite PK",
      ar: "اعتماد جزئي: يعتمد العنوان على نصف المفتاح المركب (`course_id`) لا كله"
    },
    distractors: [
      {
        en: "Storing multi-character string title columns breaks First Normal Form 1NF atomicity across schemas",
        ar: "تخزين أي عمود نصي يحوي اسم المقرر يخالف قواعد التطبيع الأول 1NF والذرية كليا"
      },
      {
        en: "Because `grade` depends partially on `student_id` independently of which `course_id` was taken",
        ar: "لأن الدرجة تعتمد على رقم الطالب فقط دون المادة"
      },
      {
        en: "Any table whose Primary Key consists of one single `id` column commonly suffers 2NF partial dependency violations",
        ar: "كل جدول بمفتاح أساسي أحادي العمود معرض لكسر 2NF"
      }
    ],
    explanation: {
      en: "Note: any 1NF table with a single-column PK is ALREADY automatically in 2NF! 2NF specifically targets Partial Dependencies on Composite Keys.",
      ar: "ملاحظة ذهبية: أي جدول مفتاحه الأساسي عمود واحد فقط يكون تلقائيا في 2NF؛ ولا يظهر خرق 2NF إلا مع المفاتيح المركبة حين يتبع عمود غير رئيسي جزءا من المفتاح فقط."
    }
  },
  {
    id: "V2-DB-016",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "Databases",
    topic: "Database Normalization",
    subtopic: "3NF Transitive Dependency Violation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In `Employees(emp_id PK, emp_name, dept_id, dept_location)`, `emp_id -> dept_id` and `dept_id -> dept_location`. Which Normal Form does this break, and how do you fix it?",
      ar: "في جدول `Employees(emp_id PK, emp_name, dept_id, dept_location)` لدينا `emp_id -> dept_id` و `dept_id -> dept_location`. أي مستوى تطبيع يُكسر هنا وكيف نصلحه؟"
    },
    correct: {
      en: "Breaks 3NF via Transitive Dependency `dept_id -> dept_location`; split table out",
      ar: "يكسر 3NF بالاعتماد المتعدي (`dept_id -> dept_location`)؛ افصل جدول الأقسام"
    },
    distractors: [
      {
        en: "Fix cleanly by removing `dept_id` altogether and repeating full location strings across every staff row",
        ar: "يُحل بحذف عمود `dept_id` كليا وتكرار نصوص موقع القسم كاملة داخل كل صف موظف"
      },
      {
        en: "Violates ONLY BCNF while cleanly satisfying 3NF and 4NF",
        ar: "يخالف BCNF فقط مع بقائه سليما في 3NF"
      },
      {
        en: "Fixed cleanly by dropping `dept_id` completely and duplicating employee addresses",
        ar: "يُحل بحذف `dept_id` نهائيا"
      }
    ],
    explanation: {
      en: "Classic mantra for 3NF: 'Every non-key attribute depends on The Key (1NF/2NF), The Whole Key (2NF), and NOTHING BUT The Key (3NF)!'",
      ar: "الشعار الجامع لتذكر الأشكال الثلاثة: كل حقل يعتمد على المفتاح (1NF)، وكل المفتاح (2NF)، ولا شيء سوى المفتاح مباشرة بلا وسيط (3NF)."
    }
  },
  {
    id: "V2-DB-017",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-bcnf-denorm",
    domain: "Databases",
    topic: "BCNF & Denormalization",
    subtopic: "Controlled Denormalization Tradeoffs",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "After normalizing cleanly to 3NF/BCNF, when is 'Controlled Denormalization' (e.g., caching `orders_count` or storing a historical `unit_price_at_purchase` snapshot inside `OrderItems`) actually GOOD engineering vs harmful laziness?",
      ar: "بعد التطبيع الكامل حتى 3NF/BCNF، متى يكون 'كسر التطبيع المنضبط' (Controlled Denormalization مثل حفظ `price_at_purchase` في بنود الفاتورة أو عدّاد جاهز) هندسة سليمة لا كسلا؟"
    },
    correct: {
      en: "Immutable historical snapshots (invoice prices) OR measured hot reads paired with atomic updates/triggers",
      ar: "تثبيت لقطة تاريخية كسعر الفاتورة وقت الشراء، أو تسريع قراءة مقاسة مع حفظ التناسق"
    },
    distractors: [
      {
        en: "Dumping raw comma-separated JSON arrays blindly into day-one tables before writing any queries or benchmarks",
        ar: "تكديس نصوص مفصولة بفواصل في التصميم الأولي قبل أي قياس أداء"
      },
      {
        en: "Skipping primary keys and foreign keys globally so PostgreSQL skips transactional consistency checks",
        ar: "إزالة كل المفاتيح الأجنبية والقيود من القاعدة"
      },
      {
        en: "Deleting historical price snapshots whenever product prices update so old receipts auto-mutate!",
        ar: "تحديث أسعار الفواتير التاريخية القديمة تلقائيا كلما ارتفع سعر المنتج"
      }
    ],
    explanation: {
      en: "Important semantic point: `OrderItem.price_paid` isn't even redundancy - it's a distinct historical fact! True caching denormalization (`likes_count`, materialized views) comes AFTER clean 3NF schema + profiling.",
      ar: "انتبه: حفظ سعر الشراء لحظة الطلب ليس تكرارا مذموما بل حقيقة زمنية مستقلة! أما التكرار التسريعي فيأتي بعد التطبيع النظيف والقياس وبحماية التناسق."
    }
  },

  // unit-db-indexing-foundations: 3 Qs across 2 sessions (1 + 2)
  {
    id: "V2-DB-018",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-composite-sargable",
    domain: "Databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Non-SARGable Function Wrap Bug",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Table `orders` has a B-Tree index on `created_at` (5 million rows). Why does `WHERE EXTRACT(YEAR FROM created_at) = 2026` trigger a slow Full Table Scan while a range rewrite uses the index in milliseconds?",
      ar: "يملك جدول `orders` فهرس B-Tree على العمود `created_at` (5 ملايين صف). لماذا يؤدي الشرط `WHERE EXTRACT(YEAR FROM created_at) = 2026` إلى مسح كامل الجدول البطئ بينما يستفيد الفهرس من صيغة النطاق في ميلي ثوان؟"
    },
    correct: {
      en: "Function-wrapped columns kill B-Tree lookup; rewrite as direct range `>= '2026-01-01' AND < '2027-01-01'`",
      ar: "تغليف العمود بدالة يعطل الفهرس؛ استبدله بنطاق مباشر `>= '2026-01-01' AND < '2027-01-01'`"
    },
    distractors: [
      {
        en: "B-Tree indexes cannot compare 4-digit calendar year values cleanly without Hash buckets",
        ar: "فهارس B-Tree لا تستطيع مقارنة التواريخ أبدا"
      },
      {
        en: "Adding leading wildcard `WHERE name LIKE '%ali%'` also searches cleanly in `O(log N)` using B-Trees",
        ar: "البحث بـ `LIKE '%ali%'` (بنجمة في البداية) يستخدم فهرس B-Tree العادي بـ O(log N)"
      },
      {
        en: "Rewriting predicates into `>=` and `<` disables PostgreSQL index-only scans forever",
        ar: "صيغة النطاق `>=` و `<` تعطل الفهرس تماما"
      }
    ],
    explanation: {
      en: "The B-Tree stores raw `created_at` sorted, NOT `EXTRACT(YEAR...)`! Also remember `LIKE 'ali%'` CAN use B-Tree (prefix bounded), whereas leading wildcard `LIKE '%ali'` breaks ordering unless using trigram GIN indexes!",
      ar: "الفهرس مرتب على قيمة العمود الخام لا على ناتج الدالة؛ وكذلك `LIKE 'prefix%'` يستفيد من الشجرة بينما `LIKE '%mid%'` يعجز عن الترتيب."
    }
  },
  {
    id: "V2-DB-019",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "Databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Covering Index (Index-Only Scan)",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In `EXPLAIN ANALYZE`, why is an 'Index-Only Scan' noticeably faster than a standard 'Index Scan' for a hot query like `SELECT email FROM users WHERE org_id = 42`?",
      ar: "في مخرجات `EXPLAIN ANALYZE`، لماذا يكون `Index-Only Scan` أسرع بوضوح من `Index Scan` التقليدي في استعلام كثيف مثل `SELECT email FROM users WHERE org_id = 42`؟"
    },
    correct: {
      en: "Covering Index stores needed columns right inside B-Tree leaves, skipping random heap page lookups!",
      ar: "يضم الفهرس المغطي الأعمدة داخل أوراقه نفسها، فيُلغي القفز العشوائي لصفحات الجدول"
    },
    distractors: [
      {
        en: "Index-Only Scans completely skip reading B-Tree branches executing in `O(1)` array steps",
        ar: "يتخطى Index-Only Scan قراءة شجرة الفهرس تماما"
      },
      {
        en: "Heap page lookups run strictly in RAM cache ignoring MVCC visibility checks completely",
        ar: "الرجوع لصفحات الجدول أسرع دائما ولا يستغرق أي إدخال/إخراج"
      },
      {
        en: "Adding every single table column into a covering index makes writes 10x faster simultaneously",
        ar: "تضمين جميع أعمدة الجدول في الفهرس يسرّع عمليات `INSERT/UPDATE` عشر مرات"
      }
    ],
    explanation: {
      en: "Keep Covering Indexes targeted carefully! Too many wide indexes bloat RAM caches and amplify write cost (every `INSERT`/`UPDATE`/`DELETE` maintains EVERY affected B-Tree!).",
      ar: "الفهارس المغطية تسرّع الاستعلامات الحساسة بحذف قفزات القرص، لكن يُحذر من تضخمها لأن كل تعديل يكلف تحديث كل الفهارس."
    }
  },
  {
    id: "V2-DB-020",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "Databases",
    topic: "Indexing & Query Tuning",
    subtopic: "EXPLAIN vs EXPLAIN ANALYZE",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What critical difference should engineers remember before running `EXPLAIN ANALYZE DELETE FROM ...` vs plain `EXPLAIN DELETE FROM ...` on a production database?",
      ar: "ما الفرق الحاسم الذي يجب الانتباه له قبل تشغيل `EXPLAIN ANALYZE DELETE FROM ...` مقابل `EXPLAIN DELETE ...` على قاعدة بيانات إنتاجية؟"
    },
    correct: {
      en: "`EXPLAIN` only estimates; `EXPLAIN ANALYZE` truly executes SQL (`DELETE` runs unless rolled back!)",
      ar: "`EXPLAIN` تقدّر فقط؛ `EXPLAIN ANALYZE` ينفذ فعليا (ويحذف ما لم يُغلف بـ `ROLLBACK`)"
    },
    distractors: [
      {
        en: "`EXPLAIN ANALYZE` runs safely inside an invisible sandbox automatically rolling back writes everywhere",
        ar: "`EXPLAIN ANALYZE` يتراجع تلقائيا عن أي تعديل أو حذف دون معاملة صريحة"
      },
      {
        en: "Plain `EXPLAIN` prints exact real millisecond timings measured from executing rows",
        ar: "`EXPLAIN` المجردة تعطي الأزمنة الفعلية المنفذة للخطوات"
      },
      {
        en: "Stale planner statistics (`ANALYZE`) never mislead `EXPLAIN` estimated cost vs actual row counts",
        ar: "تطابق تقديرات المخطط مع الصفوف الفعلية مضمون دائما دون تحديث الإحصاءات"
      }
    ],
    explanation: {
      en: "Inspecting big gaps between `estimated rows` vs `actual rows` in `EXPLAIN ANALYZE` immediately signals outdated table `ANALYZE` stats or correlated-column blindness!",
      ar: "تباين الصفوف المتوقعة عن الفعلية يكشف فورا حاجة الجدول لتحديث إحصاءاته (`ANALYZE`)؛ ومع أوامر التعديل غلف الاختبار دائما بـ `ROLLBACK`!"
    }
  },

  // unit-db-acid-transactions: 3 Qs across 2 sessions (2 + 1)
  {
    id: "V2-DB-021",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "Databases",
    topic: "Transactions & Isolation",
    subtopic: "Dirty Read vs Non-Repeatable vs Phantom",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Distinguish these three SQL Isolation Anomalies cleanly: Dirty Read, Non-Repeatable Read, and Phantom Read.",
      ar: "فرّق بدقة بين حالات شذوذ العزل الثلاث في معاملات SQL: القراءة المتسخة (Dirty Read)، والقراءة غير القابلة للتكرار (Non-Repeatable Read)، والقراءة الشبحية (Phantom Read)؟"
    },
    correct: {
      en: "Dirty sees uncommitted writes; Non-Repeatable updated rows; Phantom new rows",
      ar: "المتسخة تقرأ غير مؤكد؛ غير المتكررة تعديل نفس الصف؛ الشبحية صفوف جديدة"
    },
    distractors: [
      {
        en: "Dirty Read exclusively involves inspecting already committed rows cleanly inside strict Serializable mode",
        ar: "القراءة المتسخة تعني قراءة صفوف مؤكدة فعليا داخل أعلى مستويات العزل Serializable دون أقفال"
      },
      {
        en: "Phantom Read occurs only when rows inside one single transaction delete themselves silently",
        ar: "القراءة الشبحية تعني حذف المعاملة لصفوفها نفسها"
      },
      {
        en: "Read Committed permits Dirty Reads cleanly across standard PostgreSQL and Oracle deployments",
        ar: "مستوى Read Committed يسمح بالقراءة المتسخة في PostgreSQL"
      }
    ],
    explanation: {
      en: "Hierarchy: Read Uncommitted (allows Dirty Reads) -> Read Committed (blocks Dirty Reads) -> Repeatable Read -> Serializable (even prevents subtle Write Skew!).",
      ar: "معرفة الفارق الدقيق (قراءة غير مؤكد، مقابل تغير صف واحد، مقابل ظهور صفوف جديدة في نطاق) يفسر لماذا تمنع القفل أو اللقطات كل درجة."
    }
  },
  {
    id: "V2-DB-022",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "Databases",
    topic: "Transactions & Isolation",
    subtopic: "Lost Update & Atomic SQL Updates",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Under default PostgreSQL `READ COMMITTED`, two concurrent requests run: `1) SELECT bal` (both see `$100`); `2) UPDATE ... SET bal = app_computed_90`. Only ONE deduction sticks (`$90` instead of `$80` = Lost Update!). What clean SQL pattern defeats this?",
      ar: "تحت مستوى `READ COMMITTED` الافتراضي، ينفذ طلبان متزامنان: قراءة الرصيد (`100`) في التطبيق ثم كتابة `100 - 10 = 90`؛ فيضيع خصم أحدهما (Lost Update)! أي نهج في SQL يحمي التحديث بذرية؟"
    },
    correct: {
      en: "Atomic `UPDATE ... WHERE bal >= 10`, `SELECT ... FOR UPDATE`, or Optimistic `version`",
      ar: "تحديث ذري شرطي `bal >= 10`، أو قفل الصف `FOR UPDATE`، أو التفاؤلي بـ `version`"
    },
    distractors: [
      {
        en: "Run two consecutive `SELECT` reads before subtracting `bal - 10` safely inside application variables",
        ar: "تنفيذ قراءتي `SELECT` متتاليتين في الخادم قبل طرح القيمة بمتغيرات لغة البرمجة"
      },
      {
        en: "Read-Modify-Write cycles in JavaScript are naturally atomic under Read Committed DB transactions",
        ar: "دورة القراءة ثم التعديل في التطبيق ذرية تلقائيا تحت Read Committed"
      },
      {
        en: "Lowering isolation down to Read Uncommitted prevents concurrent updates from overwriting balances",
        ar: "خفض العزل إلى Read Uncommitted يمنع فقدان التحديثات"
      }
    ],
    explanation: {
      en: "Postgres `READ COMMITTED` gives NO protection against app-level Read-Modify-Write races! Relative atomic `UPDATE`, pessimistic `FOR UPDATE`, optimistic `version` CAS, or `REPEATABLE READ`/`SERIALIZABLE` retry fix it cleanly.",
      ar: "حساب الرصيد الجديد في كود التطبيق بعد `SELECT` عادية من أخطر ثغرات التسابق؛ احسب التعديل داخل قاعدة البيانات ذريا أو اقفل الصف."
    }
  },
  {
    id: "V2-DB-023",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-mvcc-locking",
    domain: "Databases",
    topic: "MVCC & Locking",
    subtopic: "MVCC Writers Don't Block Readers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does PostgreSQL / InnoDB Multi-Version Concurrency Control (MVCC) achieve the superpower where 'Readers NEVER block Writers and Writers NEVER block Readers'?",
      ar: "كيف يحقق التحكم بالتزامن متعدد النسخ (MVCC في PostgreSQL و InnoDB) قاعدة أن 'القراء لا يحجبون الكتاب ولا الكتاب يحجبون القراء'؟"
    },
    correct: {
      en: "Writers keep `xmin/xmax` row versions so `SELECT`s read snapshots without locking",
      ar: "يحتفظ بالنسخ بختم `xmin/xmax` فتقرأ الاستعلامات لقطتها المتسقة بلا انتظار أقفال"
    },
    distractors: [
      {
        en: "MVCC holds exclusive table locks during every `SELECT` queuing analytical reports into single lanes",
        ar: "يحجز MVCC أقفالا حصرية على كامل الجدول مع كل `SELECT` مما يصطف التقارير في طابور واحد"
      },
      {
        en: "MVCC drops uncommitted modifications onto client browser cookies rather than storing undo/tuple logs",
        ar: "يرسل MVCC التعديلات غير المؤكدة إلى المتصفح لحفظها مؤقتا"
      },
      {
        en: "MVCC eliminates all vacuum/garbage cleanup permanently regardless of millions of row updates",
        ar: "لا يحتاج MVCC أي تنظيف لاحق للنسخ القديمة (Vacuum) حتى بعد ملايين التعديلات"
      }
    ],
    explanation: {
      en: "Each transaction gets a consistent Snapshot ID (`xmin <= snap < xmax`), preventing blocking between analytics reads and OLTP writes (at the cost of needing `VACUUM` / undo cleanup of dead tuple versions!).",
      ar: "بفضل اللقطات والنسخ المتعددة تتدفق القراءات والكتابات المتوازية بسلاسة، وتتكفل عملية `VACUUM` بإزالة النسخ القديمة الميتة لاحقا."
    }
  }
];

export const CORE_PF_DB_CP_V2_BUNDLE = buildScopedQuestions(CORE_PF_DB_CP_SPECS);
