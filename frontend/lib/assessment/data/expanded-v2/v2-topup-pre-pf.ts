import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const V2_PRE_PF_SPECS: ScopedQuestionSpec[] = [
  // unit-computer-basics-foundations: sess-cb-hardware-model (+1 -> 7, unit=15)
  {
    id: "V2-T1-001",
    unitId: "unit-computer-basics-foundations",
    sessionId: "sess-cb-hardware-model",
    domain: "Programming Fundamentals",
    topic: "Computer Architecture",
    subtopic: "Clock Cycle & Registers",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why are CPU registers vastly faster to access than main DRAM memory?",
      ar: "لماذا يكون الوصول إلى مسجلات المعالج (CPU Registers) أسرع بكثير من ذاكرة RAM الرئيسية؟"
    },
    correct: {
      en: "Registers sit directly inside the CPU core silicon clocked every processor cycle",
      ar: "تقع المسجلات مباشرة داخل شريحة المعالج وتُقرأ خلال دورة ساعة واحدة"
    },
    distractors: [
      {
        en: "Registers bypass transistor circuits by saving temporary integers on magnetic optical tracks",
        ar: "تتجاوز المسجلات الدوائر الإلكترونية عبر حفظ الأعداد المؤقتة على مسارات قرص مغناطيسي ضوئي"
      },
      {
        en: "Main DRAM compresses every byte through JSON parsers before sending electrical voltage back",
        ar: "تضغط ذاكرة RAM الرئيسية كل بايت عبر محلل JSON قبل إرسال الإشارة الكهربائية نحو المعالج"
      },
      {
        en: "Registers avoid clock synchronization completely by precomputing every user loop during boot",
        ar: "تستغني المسجلات عن مزامنة الساعة كليا عبر حساب جميع حلقات المستخدم مسبقا أثناء الإقلاع"
      }
    ],
    explanation: {
      en: "Registers are flip-flop circuits built directly inside the CPU datapath (sub-nanosecond access), whereas DRAM sits off-chip across the memory bus (~50-100 ns).",
      ar: "المسجلات مبنية داخل نواة المعالج نفسها وتعمل بسرعة دورة الساعة، بينما تقع DRAM خارج المعالج وتحتاج عشرات الدورات عبر الناقل."
    }
  },

  // unit-cpu-architecture-cache: sess-arch-memory-cache (+1 -> 5, unit=15)
  {
    id: "V2-T1-002",
    unitId: "unit-cpu-architecture-cache",
    sessionId: "sess-arch-memory-cache",
    domain: "Programming Fundamentals",
    topic: "Cache Hierarchy",
    subtopic: "Spatial Locality",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does a 64-byte CPU cache line exploit spatial locality when reading array index `0`?",
      ar: "كيف يستثمر سطر الكاش (Cache Line بحجم 64 بايت) التجاور المكاني عند قراءة العنصر `arr[0]`؟"
    },
    correct: {
      en: "Fetching adjacent bytes together turns subsequent array reads into fast cache hits",
      ar: "جلب البايتات المتجاورة معا يحول قراءات العناصر التالية إلى إصابات كاش سريعة"
    },
    distractors: [
      {
        en: "It locks the entire array permanently inside disk swap space so CPU cores avoid pointer arithmetic",
        ar: "يقفل المصفوفة كاملة داخل مساحة التبديل على القرص ليتجنب المعالج حساب المؤشرات نهائيا"
      },
      {
        en: "It splits every 32-bit element randomly across L1, L3, and SATA channels for security isolation",
        ar: "يوزع كل عنصر بحجم 32 بت عشوائيا بين L1 و L3 وقنوات SATA لضمان العزل الأمني التام"
      },
      {
        en: "It translates linked-list node pointers automatically into zero-latency virtual register arrays",
        ar: "يحول مؤشرات القوائم المترابطة تلقائيا إلى مصفوفات مسجلات افتراضية بدون أي كمون زمني"
      }
    ],
    explanation: {
      en: "DRAM transfers a whole 64-byte block (cache line) on any miss, so walking contiguous elements `arr[1], arr[2], ...` hits L1 without extra RAM trips.",
      ar: "تجلب الذاكرة المخبئية كتلة كاملة بحجم 64 بايت دفعة واحدة، لذا تكون قراءة العناصر المجاورة التالية فورية من الكاش."
    }
  },

  // unit-data-representation-foundations: sess-drep-number-systems (+3 -> 5)
  {
    id: "V2-T1-003",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "Programming Fundamentals",
    topic: "Number Systems",
    subtopic: "Hexadecimal Grouping",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do systems programmers frequently inspect memory dumps in Hexadecimal (Base-16) rather than Decimal?",
      ar: "لماذا يفضّل مبرمجو الأنظمة قراءة عناوين الذاكرة بالنظام الست عشري (Hex) بدلا من النظام العشري؟"
    },
    correct: {
      en: "Each hex digit aligns cleanly with 4 binary bits, representing 1 byte in 2 digits",
      ar: "كل خانة ست عشرية تقابل 4 بتات بدقة، فيُمثَّل البايت الواحد في خانتين"
    },
    distractors: [
      {
        en: "Hexadecimal digits physically require fewer DRAM capacitors inside desktop motherboard slots",
        ar: "تستهلك الأرقام الست عشرية عددا أقل من المكثفات الفيزيائية داخل شرائح الذاكرة العشوائية"
      },
      {
        en: "Decimal integers cannot exceed 255 without wrapping around compiler type tables silently",
        ar: "الأعداد العشرية لا يمكنها تجاوز 255 دون أن تلتف حول جداول المترجم بشكل صامت"
      },
      {
        en: "Hexadecimal eliminates ASCII null terminators across C strings and network frame headers",
        ar: "يلغي النظام الست عشري الحاجة لرمز النهاية الصفرية في نصوص لغة C ورؤوس الحزم الشبكية"
      }
    ],
    explanation: {
      en: "Since 16 = 2^4, converting between binary and hex requires simple 4-bit grouping without base-10 division.",
      ar: "بما أن 16 تساوي 2 أس 4، تقابل كل 4 بتات خانة واحدة بالست عشري، وكل بايت (8 بت) يساوي خانتين بالضبط."
    }
  },
  {
    id: "V2-T1-004",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "Programming Fundamentals",
    topic: "Number Systems",
    subtopic: "Binary to Hex Conversion",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What is the exact hexadecimal representation of the 8-bit binary byte `10110100`?",
      ar: "ما التمثيل الست عشري الصحيح للبايت الثنائي `10110100`؟"
    },
    correct: {
      en: "`0xB4`",
      ar: "`0xB4`"
    },
    distractors: [
      {
        en: "`0xA4` (assuming high nibble `1011` equals 10 in hexadecimal)",
        ar: "`0xA4` (بافتراض أن النصف الأعلى `1011` يساوي 10 في النظام الست عشري)"
      },
      {
        en: "`0xD2` (reversing bit weights from right to left across the byte)",
        ar: "`0xD2` (عكس أوزان البتات من اليمين إلى اليسار عبر البايت)"
      },
      {
        en: "`0x180` (converting directly into base-10 decimal notation with prefix)",
        ar: "`0x180` (التحويل مباشرة إلى القيمة العشرية 180 مع إضافة البادئة)"
      }
    ],
    explanation: {
      en: "Split `1011 0100`: `1011` = 8+2+1 = 11 (`B`), `0100` = 4 (`4`), giving `0xB4` (decimal 180).",
      ar: "بقسمة البايت إلى نصفين: `1011` تساوي 11 (`B`) و`0100` تساوي `4`، فيكون الناتج `0xB4`."
    }
  },
  {
    id: "V2-T1-005",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-number-systems",
    domain: "Programming Fundamentals",
    topic: "Character Encoding",
    subtopic: "UTF-8 Backward Compatibility",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does UTF-8 preserve 100% backward compatibility with classic 7-bit ASCII text files?",
      ar: "كيف يحافظ ترميز UTF-8 على التوافق الكامل بنسبة 100% مع ملفات ASCII التقليدية ذات 7 بتات؟"
    },
    correct: {
      en: "Code points 0-127 encode identically as single 1-byte values starting with `0` bit",
      ar: "ترمز النقاط 0-127 ببايت واحد مطابق تماما لـ ASCII يبدأ بالبت `0`"
    },
    distractors: [
      {
        en: "UTF-8 forces every English letter to occupy 4 fixed bytes regardless of document alphabet size",
        ar: "يجبر UTF-8 كل حرف إنجليزي على استهلاك 4 بايتات ثابتة بغض النظر عن لغة المستند"
      },
      {
        en: "UTF-8 converts Arabic and emoji glyphs into Base64 HTML entities before storing RAM pages",
        ar: "يحوّل UTF-8 الحروف العربية والرموز إلى نصوص Base64 قبل حفظها في صفحات الذاكرة"
      },
      {
        en: "UTF-8 strips high-bit markers so multi-byte sequences collide intentionally with control codes",
        ar: "يزيل UTF-8 علامات البت العلوي فتتطابق البايتات المتعددة عمدا مع رموز التحكم"
      }
    ],
    explanation: {
      en: "In UTF-8, single-byte characters match `0xxxxxxx` (values 0..127), while multi-byte Unicode characters always start with leading `1` bits (`11xxxxxx` + `10xxxxxx`).",
      ar: "البايت الذي يبدأ بـ `0` في UTF-8 يمثل رمز ASCII نفسه، أما الحروف العالمية فتستخدم عدة بايتات تبدأ بالبت `1`."
    }
  },

  // unit-data-representation-foundations: sess-drep-signed-overflow (+4 -> 5)
  {
    id: "V2-T1-006",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "Programming Fundamentals",
    topic: "Signed Integers",
    subtopic: "Two's Complement Negation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What is the 8-bit Two's Complement representation of `-5`?",
      ar: "ما تمثيل العدد السالب `-5` بنظام المتمم الثنائي (Two's Complement) على 8 بتات؟"
    },
    correct: {
      en: "`11111011` (invert `00000101` to `11111010`, then add 1)",
      ar: "`11111011` (عكس بتات `00000101` إلى `11111010` ثم إضافة 1)"
    },
    distractors: [
      {
        en: "`10000101` using simple sign-magnitude notation without inverting trailing value bits",
        ar: "`10000101` باستخدام تمثيل الإشارة والمقدار المباشر دون عكس البتات الخلفية"
      },
      {
        en: "`11111010` stopping after One's Complement inversion without incrementing by one",
        ar: "`11111010` بالتوقف عند المتمم الأحادي دون جمع واحد"
      },
      {
        en: "`01111011` clearing the sign bit to prevent arithmetic wrap-around inside ALU registers",
        ar: "`01111011` بتصفير بت الإشارة لمنع الالتفاف الحسابي داخل مسجلات وحدة الحساب"
      }
    ],
    explanation: {
      en: "+5 = `00000101`. Invert bits -> `11111010` (-6), add 1 -> `11111011` (-128 + 123 = -5).",
      ar: "نبدأ بتمثيل +5 وهو `00000101`، نعكس جميع البتات إلى `11111010` ثم نجمع 1 فنحصل على `11111011`."
    }
  },
  {
    id: "V2-T1-007",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "Programming Fundamentals",
    topic: "Signed Integers",
    subtopic: "Signed Int Range",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What is the exact value range representable in a signed 8-bit integer (`int8_t`) using Two's Complement?",
      ar: "ما المدى الدقيق للقيم التي يمثلها عدد صحيح موقع بحجم 8 بتات (`int8_t`) بالمتمم الثنائي؟"
    },
    correct: {
      en: "`-128` to `+127` inclusive",
      ar: "من `-128` إلى `+127` شاملة للطرفين"
    },
    distractors: [
      {
        en: "`-127` to `+127` because hardware retains distinct encodings for `+0` and `-0`",
        ar: "من `-127` إلى `+127` لأن العتاد يحتفظ بتمثيلين منفصلين للصفر الموجب والسالب"
      },
      {
        en: "`0` to `255` since negative weights require dedicated floating-point exponent bits",
        ar: "من `0` إلى `255` لأن الأوزان السالبة تتطلب بتات أس خاصة بالأعداد العشرية"
      },
      {
        en: "`-256` to `+255` across standard byte-aligned processor arithmetic registers",
        ar: "من `-256` إلى `+255` في مسجلات الحساب القياسية المتوافقة مع البايت"
      }
    ],
    explanation: {
      en: "Two's complement has only one zero (`00000000`), leaving 128 negative numbers (`-128..-1`) and 127 positive (`1..127`).",
      ar: "لأن الصفر له تمثيل وحيد في المتمم الثنائي، تتسع الخانات السالبة لـ 128 قيمة (حتى `-128`) مقابل 127 موجبة."
    }
  },
  {
    id: "V2-T1-008",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "Programming Fundamentals",
    topic: "Floating Point",
    subtopic: "IEEE 754 Precision",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does `0.1 + 0.2 === 0.3` evaluate to `false` in IEEE 754 binary floating-point arithmetic?",
      ar: "لماذا تكون نتيجة `0.1 + 0.2 === 0.3` خطأ (`false`) في تمثيل IEEE 754 للأعداد العشرية؟"
    },
    correct: {
      en: "Base-10 fractions like 0.1 repeat infinitely in base-2, leaving tiny rounding error",
      ar: "الكسور العشرية مثل 0.1 دورية غير منتهية في الأساس الثنائي فتُقرّب بفارق طفيف"
    },
    distractors: [
      {
        en: "Modern processors drop decimal fractions completely unless explicit database casts run first",
        ar: "تحذف المعالجات الحديثة الكسور العشرية ما لم تُجرَ تحويلات قواعد البيانات أولا"
      },
      {
        en: "Addition operators evaluate right-to-left only inside dynamic scripting runtimes like JS",
        ar: "تُنفذ عملية الجمع من اليمين إلى اليسار فقط داخل بيئات اللغات الديناميكية"
      },
      {
        en: "IEEE 754 stores floating values exclusively as 16-bit ASCII strings inside CPU pipelines",
        ar: "يخزن معيار IEEE 754 الأرقام العشرية كنصوص ASCII بحجم 16 بت داخل خط المعالج"
      }
    ],
    explanation: {
      en: "`1/10` cannot be written cleanly with negative powers of `2`. Never compare financial or scientific floats with exact `==`; use integer cents or tolerance `abs(a - b) < 1e-9`.",
      ar: "الكسر العُشري لا يساوي مجموع قوى ثنائية منتهية، لذا تُستخدم المقارنة بالتقريب أو تخزين العملات بالسنتات الصحيحة."
    }
  },
  {
    id: "V2-T1-009",
    unitId: "unit-data-representation-foundations",
    sessionId: "sess-drep-signed-overflow",
    domain: "Programming Fundamentals",
    topic: "Signed Integers",
    subtopic: "Integer Wraparound",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "If an unsigned 8-bit counter holds `255` (`11111111`) and increments by `1`, what byte remains?",
      ar: "إذا حمل عداد غير موقّع بحجم 8 بتات القيمة `255` (`11111111`) وأضفنا `1`، ما القيمة المتبقية في البايت؟"
    },
    correct: {
      en: "`0` (`00000000`) because the 9th carry bit overflows past the 8-bit register width",
      ar: "`0` (`00000000`) لأن البت التاسع المحمول يخرج عن عرض المسجل ذي الثماني بتات"
    },
    distractors: [
      {
        en: "`256` automatically widening the CPU variable dynamically into a heap string buffer",
        ar: "`256` مع توسيع عرض المتغير تلقائيا داخل الذاكرة العشوائية إلى نص ديناميكي"
      },
      {
        en: "`-1` because incrementing past max unsigned byte flips the two's complement flag directly",
        ar: "`-1` لأن تجاوز الحد الأعلى غير الموقع يقلب علامة المتمم الثنائي فورا"
      },
      {
        en: "`255` saturating at maximum limit unless hardware explicit exceptions reset the variable",
        ar: "`255` بالتشبع عند الحد الأقصى ما لم تطلق استثناءات العتاد تصفير المتغير"
      }
    ],
    explanation: {
      en: "Modulo 2^8 arithmetic discards the carry out bit (`1_00000000` -> `00000000`), causing classic integer overflow wrap-around.",
      ar: "في الحساب المعياري بـ 8 بتات يسقط بت الحمل التاسع ويلتف العداد عائدا إلى الصفر."
    }
  },

  // unit-binary-arithmetic-encoding: sess-bin-adders-bitwise (+4 -> 5)
  {
    id: "V2-T1-010",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "Programming Fundamentals",
    topic: "Digital Hardware",
    subtopic: "Half Adder Circuit",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which two Boolean logic gates build a hardware Half Adder taking inputs `A` and `B`?",
      ar: "ما البوابتان المنطقيتان اللتان تبنيان دائرة الجامع النصفي (Half Adder) للمدخلين `A` و `B`؟"
    },
    correct: {
      en: "`XOR` produces the `Sum` bit, and `AND` produces the `Carry` bit",
      ar: "بوابة `XOR` تحسب بت الجمع `Sum`، وبوابة `AND` تحسب بت الحمل `Carry`"
    },
    distractors: [
      {
        en: "`OR` produces the `Sum` bit regardless of input equality, and `NOT` creates the `Carry` flag",
        ar: "بوابة `OR` تحسب الجمع دائما بغض النظر عن تساوي المدخلين، و`NOT` تنتج الحمل"
      },
      {
        en: "`NAND` produces the low `Sum` bit, while `NOR` generates arithmetic carry for the ALU",
        ar: "بوابة `NAND` تحسب خانة الجمع الدنيا، بينما تولد `NOR` إشارة الحمل الحسابية لوحدة الحساب"
      },
      {
        en: "`AND` computes `Sum` whenever both wires stay high, and `XOR` propagates carry downstream",
        ar: "تحسب `AND` المجموع عند ارتفاع السلكين، بينما تنقل `XOR` بت الحمل نحو الخانة الأعلى"
      }
    ],
    explanation: {
      en: "`1 + 1` in binary is `10`: `1 XOR 1 = 0` (Sum) and `1 AND 1 = 1` (Carry out).",
      ar: "في الجمع الثنائي `1 + 1 = 10`؛ تعطي `XOR` صفرا في خانة الآحاد، وتعطي `AND` واحدا للحمل."
    }
  },
  {
    id: "V2-T1-011",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "Programming Fundamentals",
    topic: "Bitwise Operations",
    subtopic: "Clearing Flags",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How do you clear (force to `0`) bit position `k` inside integer `flags` without altering other bits?",
      ar: "كيف تصفر البت رقم `k` داخل المتغير `flags` دون المساس ببقية البتات؟"
    },
    correct: {
      en: "`flags = flags & ~(1 << k)`",
      ar: "`flags = flags & ~(1 << k)`"
    },
    distractors: [
      {
        en: "`flags = flags | (1 << k)` which preserves zero bits except when bit `k` already equals one",
        ar: "`flags = flags | (1 << k)` التي تُبقي الأصفار كما هي باستثناء تفعيل البت `k`"
      },
      {
        en: "`flags = flags ^ (1 << k)` because XOR consistently forces any target bit unconditionally to zero",
        ar: "`flags = flags ^ (1 << k)` لأن XOR تجبر أي بت مستهدف على التحول إلى صفر دائما"
      },
      {
        en: "`flags = flags << k` shifting the entire permission register left past its bit width",
        ar: "`flags = flags << k` بإزاحة جميع بتات الصلاحيات يسارا نحو الخانات العليا"
      }
    ],
    explanation: {
      en: "`~(1 << k)` produces `111..0..111` (all ones except bit `k`). Bitwise AND preserves every other bit and zeroes bit `k` reliably.",
      ar: "القناع `~(1 << k)` يجعل كل البتات تساوي 1 باستثناء البت `k` يساوي 0، وعند تطبيق `&` يصفَر البت `k` وحده."
    }
  },
  {
    id: "V2-T1-012",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "Programming Fundamentals",
    topic: "Bitwise Operations",
    subtopic: "Left Shift Scaling",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "For a positive unsigned integer `x`, what arithmetic effect does `x << 3` have?",
      ar: "لعدد صحيح موجب غير موقّع `x`، ما الأثر الحسابي للعملية `x << 3`؟"
    },
    correct: {
      en: "Multiplies `x` by `8` (`2^3`) assuming no overflow",
      ar: "تضرب `x` في `8` (`2^3`) بافتراض عدم حدوث فيضان"
    },
    distractors: [
      {
        en: "Divides `x` cleanly by `3` while rounding fractional bits away from zero",
        ar: "تقسم `x` على `3` مع تقريب الكسور العشرية بعيدا عن الصفر"
      },
      {
        en: "Adds constant binary `3` directly into the least significant nibble",
        ar: "تضيف القيمة الثابتة `3` مباشرة إلى الخانات الدنيا من العدد"
      },
      {
        en: "Computes `x` raised to the third exponent modulo machine register width",
        ar: "تحسب `x` مرفوعة للأس الثالث مع باقي قسمة عرض المسجل"
      }
    ],
    explanation: {
      en: "Shifting left by `k` binary places shifts every bit up by power `2^k`: `x << 3 == x * 8`.",
      ar: "كل إزاحة يسارا بمقدار خانة واحدة تضرب القيمة في 2، لذا الإزاحة بمقدار 3 تضرب في `2^3 = 8`."
    }
  },
  {
    id: "V2-T1-013",
    unitId: "unit-binary-arithmetic-encoding",
    sessionId: "sess-bin-adders-bitwise",
    domain: "Programming Fundamentals",
    topic: "Bitwise Operations",
    subtopic: "Power of Two Trick",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does `n > 0 && (n & (n - 1)) === 0` detect exact powers of two in O(1) time?",
      ar: "لماذا يكشف الشرط `n > 0 && (n & (n - 1)) === 0` إذا كان العدد من قوى الاثنين بزمن O(1)؟"
    },
    correct: {
      en: "A power of two has one `1` bit, and subtracting 1 flips it plus all trailing zeros",
      ar: "قوة الاثنين تملك بت واحد فقط قيمته `1`، وطرح 1 يقلبه وكل الأصفار يمينه فتتعاكس تماما"
    },
    distractors: [
      {
        en: "Odd integers always end in two trailing zero bits, causing bitwise AND to cancel powers of 3",
        ar: "الأعداد الفردية تنتهي دائما بصفرين متتاليين مما يجعل عملية AND تلغي مضاعفات 3"
      },
      {
        en: "Subtracting one clears the sign bit in Two's Complement hardware registers universally",
        ar: "طرح واحد يصفر بت الإشارة في مسجلات المتمم الثنائي لجميع الأعداد الزوجية"
      },
      {
        en: "The compiler converts the `&` operator internally into a logarithmic recursive prime factorization",
        ar: "يحوّل المترجم معامل `&` داخليا إلى تحليل أولي تكراري بتعقيد لوغاريتمي"
      }
    ],
    explanation: {
      en: "E.g., `8 = 1000`, `7 = 0111`. `1000 & 0111 = 0000`. Non-powers keep at least their highest set `1` bit intact.",
      ar: "مثال: `8 = 1000` و`7 = 0111` وناتج `&` يساوي صفر تماما لأن البت الوحيد انطفأ ولم يشتركا في أي بت."
    }
  },

  // unit-programming-concepts-foundations: sess-prg-compilers-runtime (+5 new session!)
  {
    id: "V2-T1-014",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-compilers-interpreters",
    domain: "Programming Fundamentals",
    topic: "Execution Models",
    subtopic: "Compiler vs Interpreter",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does Ahead-of-Time (AOT) compilation differ fundamentally from pure interpretation?",
      ar: "كيف تختلف الترجمة المسبقة (AOT Compilation) جذريا عن التفسير المباشر (Interpretation)؟"
    },
    correct: {
      en: "A compiler emits standalone machine code before launch; an interpreter executes source line by line",
      ar: "ينتج المترجم ملف آلة مستقلا قبل التشغيل، بينما ينفذ المفسر الشيفرة تدريجيا أثناء العمل"
    },
    distractors: [
      {
        en: "Compilers reject loop statements while pure interpreters prohibit declaring integer functions",
        ar: "ترفض المترجمات استخدام الحلقات بينما تمنع المفسرات تعريف الدوال العددية"
      },
      {
        en: "Interpreters automatically encrypt source files into hardware CPU firmware without needing runtime RAM",
        ar: "تشفر المفسرات الملفات تلقائيا داخل عتاد المعالج دون استخدام ذاكرة RAM وقت التشغيل"
      },
      {
        en: "Compiled machine binaries require full internet access at startup to re-parse grammar rules",
        ar: "تتطلب الملفات المترجمة اتصالا بالإنترنت عند الإقلاع لإعادة تحليل قواعد اللغة"
      }
    ],
    explanation: {
      en: "AOT compilers (C++, Rust, Go) pay translation cost once upfront for fast native speed; interpreters pay parse/dispatch overhead at runtime.",
      ar: "المترجم يدفع كلفة التحويل مرة واحدة قبل التوزيع لتسريع التنفيذ، بينما يترجم المفسر وقت التشغيل."
    }
  },
  {
    id: "V2-T1-015",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-compilers-interpreters",
    domain: "Programming Fundamentals",
    topic: "Execution Models",
    subtopic: "Syntax vs Runtime Errors",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What distinguishes a Syntax Error from a Runtime Error during development?",
      ar: "ما الفرق بين الخطأ النحوي (Syntax Error) وخطأ وقت التشغيل (Runtime Error) أثناء التطوير؟"
    },
    correct: {
      en: "Syntax errors violate grammar before execution starts; runtime errors fail mid-execution on bad state",
      ar: "الخطأ النحوي يخالف قواعد اللغة قبل البدء، وخطأ التشغيل يظهر أثناء التنفيذ بسبب حالة غير صالحة"
    },
    distractors: [
      {
        en: "Runtime errors happen inside HTML styles whereas syntax errors occur strictly inside network sockets",
        ar: "تحدث أخطاء التشغيل داخل تنسيقات HTML بينما تقع الأخطاء النحوية في مقابس الشبكة فقط"
      },
      {
        en: "Syntax errors cause silent wrong formulas whereas runtime errors quietly skip missing brackets",
        ar: "الأخطاء النحوية تنتج حسابات خاطئة بصمت بينما تتجاوز أخطاء التشغيل الأقواس المفقودة"
      },
      {
        en: "Both categories are detected strictly after shipping binaries to client desktop operating systems",
        ar: "يُكتشف النوعان حصرا بعد شحن البرنامج إلى أجهزة المستخدمين النهائيين"
      }
    ],
    explanation: {
      en: "Examples: missing semicolon = syntax error (rejected at parse time); division by zero or null dereference = runtime error; wrong formula (`+` instead of `-`) = logic error.",
      ar: "نسيان فاصلة منقوطة خطأ نحوي يوقفه المترجم؛ القسمة على صفر خطأ تشغيل؛ جمع رقمين بدل طرحهما خطأ منطقي."
    }
  },
  {
    id: "V2-T1-016",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-compilers-interpreters",
    domain: "Programming Fundamentals",
    topic: "Execution Models",
    subtopic: "Bytecode & JIT",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do platforms like the JVM (.NET CLR too) compile source code first to Bytecode/IL instead of directly to x86?",
      ar: "لماذا تترجم بيئات مثل JVM و .NET الشيفرة إلى Bytecode/IL أولا بدلا من شيفرة المعالج مباشرة؟"
    },
    correct: {
      en: "Portable bytecode runs on any OS/CPU VM while a JIT compiler optimizes hot loops natively",
      ar: "تعمل الشيفرة الوسيطة على أي نظام عبر الآلة الافتراضية ثم يسرعها JIT للأجزاء الأكثر تكرارا"
    },
    distractors: [
      {
        en: "Portable intermediate files execute inside browser CSS layouts without using any host memory heap",
        ar: "تُنفذ الملفات الوسيطة مباشرة داخل متصفحات CSS دون حجز أي ذاكرة كومة في النظام"
      },
      {
        en: "Bytecode restricts programs to single-threaded recursion removing all hardware network sockets",
        ar: "تقيد الشيفرة الوسيطة البرامج بخيط تنفيذ واحد وتمنع تماما الوصول لمقابس الشبكة"
      },
      {
        en: "Machine ISAs refuse executing object-oriented methods unless translated first via browser JavaScript",
        ar: "ترفض معماريات المعالجات تنفيذ الدوال الكائنية ما لم تمر أولا عبر JavaScript"
      }
    ],
    explanation: {
      en: "Hybrid bytecode + Just-In-Time (JIT) compilation achieves write-once portability alongside near-native throughput on warm execution paths.",
      ar: "تجمع الآلية الهجينة بين قابلية النقل عبر أنظمة مختلفة والأداء القريب من الأصيل بفضل مترجم JIT."
    }
  },
  {
    id: "V2-T1-017",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-compilers-interpreters",
    domain: "Programming Fundamentals",
    topic: "Execution Models",
    subtopic: "Static vs Dynamic Typing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What key engineering advantage does Static Type Checking (TypeScript, C#, Rust) offer over purely Dynamic Typing?",
      ar: "ما الميزة الهندسية الأساسية للفحص الساكن للأنواع (Static Typing) مقارنة بالأنواع الديناميكية الصرفة؟"
    },
    correct: {
      en: "Mismatched type bugs are caught at compile time before code ever executes in production",
      ar: "تُكتشف أخطاء تضارب الأنواع مبكرا وقت الترجمة قبل تشغيل الشيفرة في الإنتاج"
    },
    distractors: [
      {
        en: "Static languages execute network HTTP database queries with zero server TCP round-trips",
        ar: "تنفذ اللغات الساكنة استعلامات الشبكة وقواعد البيانات دون أي رحلة ذهاب وعودة عبر TCP"
      },
      {
        en: "Static checking removes all algorithmic time complexity overhead from sorting loops automatically",
        ar: "يزيل الفحص الساكن كل التعقيد الزمني لخوارزميات الفرز والحلقات تلقائيا"
      },
      {
        en: "Statically typed variables resize infinitely across 8-bit registers preventing every overflow",
        ar: "تتوسع المتغيرات الساكنة بلا حدود داخل مسجلات 8 بت مانعة كل حالات الفيضان العددي"
      }
    ],
    explanation: {
      en: "Static types catch whole classes of typos, missing properties, and invalid argument types before deployment and supercharge IDE refactoring.",
      ar: "الفحص الساكن يوقف أخطاء المعاملات والخصائص المفقودة قبل التشغيل الفعلي ويسهل إعادة هيكلة المشاريع الكبيرة."
    }
  },
  {
    id: "V2-T1-018",
    unitId: "unit-programming-concepts-foundations",
    sessionId: "sess-prg-compilers-interpreters",
    domain: "Programming Fundamentals",
    topic: "Execution Models",
    subtopic: "Linker Role",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "After translating each `.cpp` file into separate `.o` object files, what does the Linker actually do?",
      ar: "بعد ترجمة كل ملف `.cpp` إلى ملف كائن `.o` مستقل، ما الدور الذي يؤديه الرابط (Linker)؟"
    },
    correct: {
      en: "Resolves cross-file symbols and combines object files plus libraries into one executable",
      ar: "يربط الرموز والدوال عبر الملفات والمكتبات معا لإنتاج ملف تنفيذي متكامل"
    },
    distractors: [
      {
        en: "Formats code indentation whitespace and generates GitHub Pull Request markdown diff previews",
        ar: "ينسق المسافات البادئة للشيفرة ويولد معاينات طلبات الدمج في منصة GitHub"
      },
      {
        en: "Runs unit tests repeatedly inside production containers discarding failing mathematical modules",
        ar: "يشغل اختبارات الوحدات متكررة داخل حاويات الإنتاج مستبعدا الوحدات التي تفشل"
      },
      {
        en: "Allocates dynamic SQL connection pools on remote Postgres ports prior to main function entry",
        ar: "يحجز تجمعات اتصالات SQL على خوادم قواعد البيانات قبل دخول الدالة الرئيسية"
      }
    ],
    explanation: {
      en: "A 'Undefined reference' error comes from the Linker when a declared function signature has no compiled body linked in.",
      ar: "رسالة `Undefined reference` تأتي من الرابط عندما يستدعي ملف دالة لم يتم إرفاق جسمها المترجم في أي ملف كائن أو مكتبة."
    }
  },

  // unit-variables-foundations: sess-var-types-literals (5) + sess-var-casting-expressions (5)
  {
    id: "V2-T1-019",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-types-memory",
    domain: "Programming Fundamentals",
    topic: "Variables & Data Types",
    subtopic: "Primitive Storage",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What three core attributes define a declared variable in a strongly typed programming language?",
      ar: "ما العناصر الثلاثة الأساسية التي تحدد المتغير المعرّف في لغة برمجة ذات أنواع محددة؟"
    },
    correct: {
      en: "Identifier name, data type (bit width & interpretation), and current stored value",
      ar: "الاسم المعرّف، ونوع البيانات (حجم البتات وتفسيرها)، والقيمة المخزنة حاليا"
    },
    distractors: [
      {
        en: "External CSS theme, cloud Git commit SHA hash, and browser cookie expiration date",
        ar: "مظهر CSS الخارجي، وبصمة التزام Git السحابية، وتاريخ انتهاء ملف الارتباط"
      },
      {
        en: "DNS domain record, TCP sequence counter, and hardware serial print speed",
        ar: "سجل نطاق DNS، وعداد تسلسل TCP، وسرعة منفذ الطابعة العتادي"
      },
      {
        en: "Only visual variable text length because compilers treat everything as unformatted words",
        ar: "طول نص اسم المتغير فقط لأن المترجم يعامل جميع المتغيرات ككلمات غير منسقة"
      }
    ],
    explanation: {
      en: "The variable's type tells the compiler how many bytes to reserve and which CPU instructions (`ADD` vs floating-point `ADDSD`) apply to those bits.",
      ar: "النوع يحدد للمترجم عدد البايتات المحجوزة وطريقة تفسير تلك البتات (عدد صحيح، عشري، حرف، منطقي)."
    }
  },
  {
    id: "V2-T1-020",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-types-memory",
    domain: "Programming Fundamentals",
    topic: "Variables & Data Types",
    subtopic: "String vs Numeric",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In JavaScript or Python (if coerced), why is storing numeric values like `'42'` as strings problematic for calculations?",
      ar: "لماذا يسبب حفظ الأرقام كنصوص مثل `'42'` بدلا من أعداد مشاكل عند إجراء العمليات الحسابية؟"
    },
    correct: {
      en: "`'42' + '8'` yields `'428'`, and string sorting uses character code order (`'9' > '10'`)",
      ar: "`'42' + '8'` تدمج إلى `'428'` والمقارنة النصية تتبع الترتيب الأبجدي (`'9' > '10'`)"
    },
    distractors: [
      {
        en: "Concatenating plain text digits locks all motherboard DRAM channels inside OS kernel rings permanently",
        ar: "تخزن السلاسل النصية أرقامها بطريقة تجعل نواة نظام التشغيل تغلق ناقل الذاكرة العشوائية نهائيا"
      },
      {
        en: "Single-digit strings consume 16 gigabytes each unless compressed through JPEG algorithms",
        ar: "تستهلك النصوص أحادية الخانة 16 غيغابايت للواحد ما لم تُضغط بخوارزميات الصور"
      },
      {
        en: "Text strings reject negative digits during JSON network serialization exclusively",
        ar: "ترفض السلاسل النصية الأرقام السالبة أثناء تسلسل JSON الشبكي فقط"
      }
    ],
    explanation: {
      en: "In string comparisons, `'9' > '10'` is TRUE because character `'9'` > `'1'`. Always parse numeric input into proper `number`/`int`/`decimal` types.",
      ar: "المقارنة النصية تقارن رموز الأحرف من اليسار (`'9' > '1'` تصبح صائبة!)، لذا يجب تحويل المدخلات لنوع رقمي صريح."
    }
  },
  {
    id: "V2-T1-021",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-types-memory",
    domain: "Programming Fundamentals",
    topic: "Variables & Data Types",
    subtopic: "Immutability & Const",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why should developers default to immutable bindings (`const`, `final`, `readonly`) unless a variable genuinely must change?",
      ar: "لماذا ينصح المهندسون بالاعتماد على الثوابت (`const` / `final`) افتراضيا إلا إذا احتاج المتغير للتغيير فعلا؟"
    },
    correct: {
      en: "Prevents accidental reassignments and clarifies which state remains invariant",
      ar: "يمنع إعادة التعيين العرضية ويوضح للقارئ القيم الثابتة التي لا تتغير"
    },
    distractors: [
      {
        en: "Declaring `const` prevents garbage collection engines from allocating external SQL buffers forever",
        ar: "يمنع تعريف `const` جامعي القمامة من حجز مخازن SQL الخارجية في الذاكرة للأبد"
      },
      {
        en: "`const` variables magically double CPU gigahertz speed by bypassing ALU registers",
        ar: "تضاعف المتغيرات الثابتة تردد المعالج تلقائيا عبر تجاوز مسجلات وحدة الحساب"
      },
      {
        en: "`const` deletes variable memory right after syntax parsing even inside active functions",
        ar: "يمسح `const` ذاكرة المتغير فورا بعد التحليل النحوي حتى داخل الدوال النشطة"
      }
    ],
    explanation: {
      en: "Immutability reduces cognitive load when debugging concurrency and prevents silent accidental overwrites.",
      ar: "تقليل الحالة المتغيرة يجعل التتبع أسهل ويحمي من الأخطاء الناتجة عن تعديل قيمة غير متوقع."
    }
  },
  {
    id: "V2-T1-022",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-types-memory",
    domain: "Programming Fundamentals",
    topic: "Variables & Data Types",
    subtopic: "Uninitialized Variables",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C++, what risk occurs when reading an uninitialized local `int count;` inside a function?",
      ar: "في لغة C++، ما الخطر عند قراءة متغير محلي غير مهيأ مثل `int count;` داخل دالة؟"
    },
    correct: {
      en: "Undefined behavior: it contains leftover garbage bytes from prior stack usage",
      ar: "سلوك غير معرّف: سيحتوي المتغير على بايتات عشوائية متبقية من استخدام سابق للمكدس"
    },
    distractors: [
      {
        en: "C++ zero-fills every stack frame atomically whenever any new variable name is parsed",
        ar: "تصفّر لغة C++ كل إطار مكدس تلقائيا بمجرد تحليل أي اسم متغير جديد"
      },
      {
        en: "An uninitialized integer throws a clean managed JSON validation warning at screen output",
        ar: "يطلق المتغير غير المهيأ تحذير تحقق JSON منسقا بوضوح على شاشة المستخدم"
      },
      {
        en: "The OS allocates an extra 4 KB page filled exclusively with spaces before assigning a value",
        ar: "يخصص نظام التشغيل صفحة ذاكرة إضافية مملوءة بالمسافات قبل تعيين أي قيمة للمتغير"
      }
    ],
    explanation: {
      en: "Stack frames reuse physical RAM without zeroing previous data for performance; always initialize locals like `int count = 0;`.",
      ar: "ذاكرة المكدس تعيد استخدام العناوين دون تصفيرها تلقائيا حفاظا على السرعة، لذا يجب تهيئة المتغيرات فورا عند تعريفها."
    }
  },
  {
    id: "V2-T1-023",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-types-memory",
    domain: "Programming Fundamentals",
    topic: "Variables & Data Types",
    subtopic: "ASCII Char Type",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Under C/C++ ASCII encoding where `'A'` is `65`, what character does `(char)('A' + 3)` evaluate to?",
      ar: "في ترميز ASCII حيث `'A'` تساوي `65`، ما الحرف الناتج عن `(char)('A' + 3)`؟"
    },
    correct: {
      en: "`'D'` (`68`)",
      ar: "`'D'` (`68`)"
    },
    distractors: [
      {
        en: "`\"A3\"` concatenating the literal character and decimal digit into a multi-character token",
        ar: "`\"A3\"` بدمج الحرف والرقم العشري معا داخل سلسلة نصية متصلة"
      },
      {
        en: "`'C'` because alphabetical indexing starts at one rather than integer code zero",
        ar: "`'C'` لأن الفهرسة الأبجدية تبدأ بالرقم واحد بدلا من القيمة الرقمية القياسية"
      },
      {
        en: "Compilation failure because `char` values forbid addition operators across all systems languages",
        ar: "فشل الترجمة لأن نوع `char` يمنع عمليات الجمع الرياضي في كل لغات البرمجة النظامية"
      }
    ],
    explanation: {
      en: "`char` is stored numerically as a small byte integer: `65 ('A') + 3 = 68 ('D')`.",
      ar: "يُخزن `char` كعدد صحيح صغير في البايت، لذا `65 + 3 = 68` وهو رمز الحرف `'D'`."
    }
  },
  {
    id: "V2-T1-024",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-casting-expressions",
    domain: "Programming Fundamentals",
    topic: "Operators & Expressions",
    subtopic: "Integer Division Truncation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In C++, Java, and C#, what does the expression `7 / 2 + 1.0` evaluate to?",
      ar: "في C++ و Java و #C، ما قيمة التعبير `7 / 2 + 1.0`؟"
    },
    correct: {
      en: "`4.0` (integer division `7 / 2` yields `3`, then `+ 1.0` adds to `4.0`)",
      ar: "`4.0` (القسمة الصحيحة `7 / 2` تعطي `3` أولا، ثم يُضاف `1.0` ليصبح `4.0`)"
    },
    distractors: [
      {
        en: "`4.5` because the trailing float `.0` upgrades `7 / 2` retroactively into `3.5` before dividing",
        ar: "`4.5` لأن وجود العدد العشري `.0` في النهاية يحوّل القسمة الأولى `7 / 2` بأثر رجعي إلى `3.5`"
      },
      {
        en: "`3` discarding `.0` via implicit narrowing conversion across the whole expression",
        ar: "`3` مع تجاهل الكسر `.0` عبر تحويل تضييقي ضمني يشمل التعبير كله"
      },
      {
        en: "`5.0` rounding `3.5` upward to `4.0` prior to floating promotion rules",
        ar: "`5.0` عبر تقريب ناتج القسمة الأولي للأعلى قبل قواعد الترقية العشرية"
      }
    ],
    explanation: {
      en: "`/` has higher precedence than `+`, and both `7` and `2` are `int`, so `7 / 2` truncates to `3`; only then `3 + 1.0` yields `4.0`.",
      ar: "الأولوية للقسمة أولا على طرفين صحيحين فتُقطع إلى `3`، وبعدها فقط يترقى المجموع عند جمع `1.0`."
    }
  },
  {
    id: "V2-T1-025",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-casting-expressions",
    domain: "Programming Fundamentals",
    topic: "Operators & Expressions",
    subtopic: "Modulo Wrap & Parity",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Given `arr.length = 5`, why is `idx = (idx + 1) % 5` ideal for stepping around a circular ring buffer?",
      ar: "مع طول مصفوفة `5`، لماذا تعد المعادلة `idx = (idx + 1) % 5` مثالية للانتقال داخل مخزن حلقي (Ring Buffer)؟"
    },
    correct: {
      en: "It increments `0..3` normally and wraps `4 + 1` cleanly back to index `0`",
      ar: "تزيد الفهرس `0..3` بشكل طبيعي وتعيد `4 + 1` تلقائيا إلى البداية `0`"
    },
    distractors: [
      {
        en: "Modulo reallocates double buffer capacity automatically every time `idx` passes four",
        ar: "يعيد باقي القسمة مضاعفة سعة المصفوفة تلقائيا في الذاكرة عند تجاوز الفهرس أربعة"
      },
      {
        en: "Remainder arithmetic moves elements backward down the stack frame preventing cache eviction",
        ar: "ينقل باقي القسمة العناصر للخلف في المكدس مانعا خروجها من الكاش"
      },
      {
        en: "The `%` operator filters floating-point fractions so indexes remain aligned to network packets",
        ar: "يرشح معامل `%` الكسور العشرية كي تبقى الفهارس متطابقة مع حزم الشبكة"
      }
    ],
    explanation: {
      en: "`(4 + 1) % 5 === 0`, avoiding out-of-bounds indexing and conditional branches cleanly.",
      ar: "باقي قسمة 5 على 5 هو صفر، مما يحقق الالتفاف الدوري السلس في فهارس `0..4` دون جمل شرطية."
    }
  },
  {
    id: "V2-T1-026",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-casting-expressions",
    domain: "Programming Fundamentals",
    topic: "Operators & Expressions",
    subtopic: "Pre vs Post Increment",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C++/Java/JS, if `let a = 5; let b = a++; let c = ++a;`, what are the final values of `b` and `c`?",
      ar: "في C++/Java/JS، إذا كان `let a = 5; let b = a++; let c = ++a;`، فما القيمتان النهائيتان لـ `b` و `c`؟"
    },
    correct: {
      en: "`b = 5`, `c = 7`",
      ar: "`b = 5` و `c = 7`"
    },
    distractors: [
      {
        en: "`b = 6`, `c = 7` assuming post-increment mutates before returning the expression value",
        ar: "`b = 6` و `c = 7` بافتراض أن الزيادة البعدية تعدّل وتعيد القيمة الجديدة فورا"
      },
      {
        en: "`b = 5`, `c = 6` ignoring the second increment applied to shared variable `a`",
        ar: "`b = 5` و `c = 6` بتجاهل الزيادة الأولى التي رفعت قيمة المتغير `a` إلى 6"
      },
      {
        en: "`b = 6`, `c = 6` treating pre-increment as delayed until end of loop iteration",
        ar: "`b = 6` و `c = 6` باعتبار الزيادة القبلية مؤجلة حتى نهاية دورة التنفيذ"
      }
    ],
    explanation: {
      en: "`a++` returns old `a` (`5`) then makes `a = 6`. Next `++a` increments `a` first (`7`) and returns `7`.",
      ar: "`a++` تعطي القيمة السابقة `5` لـ `b` ثم تصبح `a=6`، وبعدها `++a` تزيدها إلى `7` وتُسندها لـ `c`."
    }
  },
  {
    id: "V2-T1-027",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-casting-expressions",
    domain: "Programming Fundamentals",
    topic: "Operators & Expressions",
    subtopic: "Implicit Widening vs Narrowing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do compilers warn on Narrowing Conversions (e.g. `int price = 19.99;`) but allow Widening (`double x = 5;`) silently?",
      ar: "لماذا تحذر المترجمات عند التحويل التضييقي (`int x = 19.99;`) وتسمح بالتوسيعي (`double x = 5;`) بصمت؟"
    },
    correct: {
      en: "Narrowing truncates data or overflows precision; widening preserves value safely",
      ar: "التضييق يفقد الدقة أو يسبب فيضانا، بينما يحافظ التوسيع على القيمة كاملة بأمان"
    },
    distractors: [
      {
        en: "Narrowing converts integers into encrypted Unicode characters that trigger disk faults",
        ar: "التضييق يحول الأعداد الصحيحة إلى حروف Unicode مشفرة تسبب أخطاء في القرص الصلب"
      },
      {
        en: "Widening compresses heap objects in half so stack frames bypass virtual paging locks",
        ar: "التوسيع يقلص كائنات الكومة إلى النصف كي تتجاوز إطارات المكدس أقفال الذاكرة الافتراضية"
      },
      {
        en: "Widening always fails unless accompanied by explicit hexadecimal cast brackets at runtime",
        ar: "يفشل التوسيع دائما ما لم يرافقه تحويل ست عشري صريح وقت التشغيل في المتصفح"
      }
    ],
    explanation: {
      en: "`(int)19.99` loses `.99` permanently (`19`), whereas promoting `int` 5 into a 64-bit `double` keeps `5.0` lossless.",
      ar: "التضييق يبتر الكسر أو يقص الخانات العالية، أما توسيع عدد صغير لنوع أكبر سعة فيحفظه كما هو دون خسارة."
    }
  },
  {
    id: "V2-T1-028",
    unitId: "unit-variables-foundations",
    sessionId: "sess-var-casting-expressions",
    domain: "Programming Fundamentals",
    topic: "Operators & Expressions",
    subtopic: "32-bit Multiplication Overflow",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does `long long prod = 100000 * 100000;` still overflow in C++/Java unless one operand is cast upfront?",
      ar: "لماذا يحدث فيضان (Overflow) في `long long prod = 100000 * 100000;` ما لم نحوّل أحد الطرفين إلى 64 بت أولا؟"
    },
    correct: {
      en: "`100000 * 100000` multiplies in 32-bit `int` BEFORE assignment to `long long`",
      ar: "الضرب يُنفّذ بنوع 32 بت أولا وتحدث خسارة البتات قبل الإسناد إلى `long long`"
    },
    distractors: [
      {
        en: "64-bit `long` types store exclusively floating-point logarithms up to twenty thousand max",
        ar: "تخزن أنواع 64 بت قيما لوغاريتمية عشرية بحد أقصى عشرين ألفا فقط"
      },
      {
        en: "Multiplication operators refuse operands exceeding 65,535 inside hardware registers globally",
        ar: "ترفض دوائر الضرب في المعالج أي معاملات تتجاوز 65,535 على كل الأنظمة"
      },
      {
        en: "The assignment operator reads right-hand constants in base-8 octal unless suffixed with `x`",
        ar: "يقرأ معامل الإسناد الثوابت الرقمية بالنظام الثماني ما لم تُلحق بالحرف `x`"
      }
    ],
    explanation: {
      en: "Write `1LL * 100000 * 100000` (or `100000L * 100000L` in Java) so arithmetic promotes to 64-bit before the `10^10` product exceeds `2.14e9`.",
      ar: "الضرب يتم على نوع المعاملين (`int * int -> int`)، لذا يجب وضع `1LL *` أو لاحقة `LL`/`L` لترقية العملية قبل الضرب."
    }
  },

  // unit-conditions-foundations: sess-cond-branching-switch (+5 new session!)
  {
    id: "V2-T1-029",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-branching-switch",
    domain: "Programming Fundamentals",
    topic: "Control Structures",
    subtopic: "Else-If Mutually Exclusive Order",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In an `if / else if / else` ladder checking `score >= 60` BEFORE `score >= 90`, what happens for `score = 95`?",
      ar: "في سلسلة `if / else if` إذا وُضع الشرط `score >= 60` قبل `score >= 90`، ماذا يحدث للقيمة `score = 95`؟"
    },
    correct: {
      en: "The first true branch (`>= 60`) executes and skips all later `else if` checks",
      ar: "ينفذ الفرع الأول الصحيح (`>= 60`) ويتجاهل فورا بقية الشروط اللاحقة"
    },
    distractors: [
      {
        en: "Both branches run sequentially and print both Grade A and Grade D to standard console output",
        ar: "يُنفّذ الفرعان معا بالتتابع ويُطبع التقدير الأعلى والأدنى على الشاشة في آن واحد"
      },
      {
        en: "The runtime sorts numerical comparisons highest-to-lowest automatically during execution",
        ar: "ترتب بيئة التشغيل المقارنات العددية تنازليا من الأعلى للأدنى تلقائيا قبل الفحص"
      },
      {
        en: "An `else if` ladder enters the deepest numeric match only if parentheses wrap the literal",
        ar: "تختار السلسلة التطابق الرقمي الأدق تلقائيا فقط عند إحاطة الرقم بأقواس إضافية"
      }
    ],
    explanation: {
      en: "`if / else if` chains short-circuit on the first satisfied condition. Always order descending thresholds (`>= 90`, then `>= 80`, then `>= 60`).",
      ar: "في سلسلة `if / else if` يفوز أول شرط يتحقق؛ لذا يجب ترتيب النطاقات من الأشد تقييدا (90) للأوسع (60)."
    }
  },
  {
    id: "V2-T1-030",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-branching-switch",
    domain: "Programming Fundamentals",
    topic: "Control Structures",
    subtopic: "Switch Fall-Through Bug",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C++, Java, and JavaScript `switch` statements, what occurs if you forget `break;` at the end of a matched `case`?",
      ar: "في جملة `switch` بلغات مثل C++ و Java و JS، ماذا يحدث عند نسيان `break;` في نهاية إحدى الحالات؟"
    },
    correct: {
      en: "Execution falls through directly into subsequent `case` blocks until hitting a `break`",
      ar: "يسقط التنفيذ مباشرة إلى الحالات التالية متجاهلا شروطها حتى يصادف `break`"
    },
    distractors: [
      {
        en: "The compiler silently skips every matching case and executes `default:` immediately instead",
        ar: "يتجاهل المترجم جميع الحالات المطابقة وينفذ كتلة `default:` مباشرة بدلا منها"
      },
      {
        en: "An immediate exception halts the function unless `continue;` replaces missing `break;` labels",
        ar: "يتوقف تنفيذ الدالة باستثناء فوري ما لم توضع `continue;` بدلا من علامة `break;`"
      },
      {
        en: "Modern CPUs execute all switch branches in parallel threads merging local outputs randomly",
        ar: "تشغّل المعالجات الحديثة كل حالات التبديل بخيوط متوازية دامجة المخرجات عشوائيا"
      }
    ],
    explanation: {
      en: "Accidental `switch` fall-through executes code meant for other enum states; add `break;`, `return`, or prefer modern match expressions.",
      ar: "بدون `break` يستمر المعالج في تنفيذ أوامر الحالات اللاحقة خطأ، وهو ما يُعرف بالسقوط التلقائي (Fall-through)."
    }
  },
  {
    id: "V2-T1-031",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-branching-switch",
    domain: "Programming Fundamentals",
    topic: "Control Structures",
    subtopic: "Guard Clauses",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How do Guard Clauses (early returns for invalid inputs at top of function) improve conditional code?",
      ar: "كيف تحسّن جمل الحراسة (Guard Clauses مع الإرجاع المبكر في أعلى الدالة) من جودة الشيفرة الشرطية؟"
    },
    correct: {
      en: "They flatten deep nested `if` pyramids, keeping the main happy path clear and readable",
      ar: "تسطّح تداخلات `if` العميقة وتجعل المسار الرئيسي السليم واضحا ومقروءا"
    },
    distractors: [
      {
        en: "Guard clauses force recursive stack frames to skip heap memory deallocation automatically",
        ar: "تجبر جمل الحراسة إطارات المكدس العودية على تجاوز تحرير الذاكرة تلقائيا"
      },
      {
        en: "They disable boolean short-circuiting so hardware inspects every parameter in parallel",
        ar: "تعطل التقييم المختصر للمعاملات المنطقية كي يفحص العتاد كل المدخلات بالتوازي"
      },
      {
        en: "They transform runtime database exceptions into compile-time constant integer macros",
        ar: "تحوّل أخطاء قاعدة البيانات وقت التشغيل إلى ثوابت رقمية وقت الترجمة"
      }
    ],
    explanation: {
      en: "Handling `!user`, `!isValid`, etc. with early `return` prevents 4-5 levels of indentation ('arrowhead anti-pattern').",
      ar: "التحقق من شروط الرفض أو الخطأ في البداية والرجوع فورا يمنع تداخل الكتل العميق ويسهل الصيانة."
    }
  },
  {
    id: "V2-T1-032",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-branching-switch",
    domain: "Programming Fundamentals",
    topic: "Control Structures",
    subtopic: "Ternary vs Side Effects",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When is the ternary conditional operator `cond ? exprA : exprB` appropriate vs plain `if/else`?",
      ar: "متى يُفضّل استخدام المعامل الثلاثي `cond ? A : B` مقارنة بجملة `if/else` التقليدية؟"
    },
    correct: {
      en: "For choosing cleanly between two simple pure values, NOT nested chains with side effects",
      ar: "لاختيار بسيط بين قيمتين نقيتين، لا لبناء شروط متداخلة أو تنفيذ تأثيرات جانبية"
    },
    distractors: [
      {
        en: "Ternary expressions bypass CPU branch prediction penalties completely across multi-nested checks",
        ar: "تتجنب التعبيرات الثلاثية أخطاء التنبؤ بالتفرع في المعالج تماما حتى مع التداخل العميق"
      },
      {
        en: "Plain `if/else` blocks forbid returning string values from functions in dynamically typed code",
        ar: "تمنع كتل `if/else` العادية إرجاع القيم النصية من الدوال في اللغات الديناميكية"
      },
      {
        en: "Ternary operators allocate values inside permanent SQL registries instead of CPU stack slots",
        ar: "تحجز المعاملات الثلاثية القيم داخل سجلات SQL الدائمة بدلا من إطارات المكدس"
      }
    ],
    explanation: {
      en: "Nested ternaries (`a ? b : c ? d : e`) hurt readability quickly; stick to `if/else` or lookup maps for multi-branch logic.",
      ar: "المعامل الثلاثي ممتاز للتعيين البسيط في سطر واضح، أما الشروط المتداخلة فتُضعف المقروئية جدا."
    }
  },
  {
    id: "V2-T1-033",
    unitId: "unit-conditions-foundations",
    sessionId: "sess-cond-branching-switch",
    domain: "Programming Fundamentals",
    topic: "Control Structures",
    subtopic: "Floating Comparison Pitfall",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In C/C++/JS, what common bug does `if (x = 5)` introduce instead of `if (x === 5)`?",
      ar: "في لغات مثل C/C++/JS، ما الخطأ الشائع الذي يحدث عند كتابة `if (x = 5)` بدلا من `if (x === 5)`؟"
    },
    correct: {
      en: "It assigns `5` to `x`, evaluates to truthy `5`, and ALWAYS enters the `if` branch",
      ar: "يسند القيمة `5` للمتغير `x` ويقيّم الشرط كقيمة موجبة صائبة، فيدخل الفرع دائما"
    },
    distractors: [
      {
        en: "It compares memory pointer addresses in hexadecimal while skipping integer values quietly",
        ar: "يقارن عناوين المؤشرات بالست عشري مع تجاهل القيم الرقمية بشكل صامت"
      },
      {
        en: "Single `=` runs reverse equality checking whether variable `x` divides evenly by five",
        ar: "يفحص المعامل الفردي `=` قابلية قسمة المتغير `x` على خمسة بدون باقٍ"
      },
      {
        en: "The runtime clears variable `x` back to null and throws an immediate division overflow alert",
        ar: "تصفر بيئة التشغيل المتغير `x` وتطلق تنبيه فيضان قسمة فوريا"
      }
    ],
    explanation: {
      en: "Assignment returns the assigned value (`5`, which is non-zero/truthy), mutating `x` and making the branch unconditional!",
      ar: "علامة `=` وحدها تسند القيمة الجديدة إلى `x` وتُرجع 5 (قيمة غير صفرية تُعامل كـ true دائما) فتدخل الجملة كل مرة."
    }
  },

  // unit-functions-foundations: sess-fn-pure-closures (+1 -> 5) & sess-fn-params-stack-frames (+5)
  {
    id: "V2-T1-034",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-pure-closures",
    domain: "Programming Fundamentals",
    topic: "Functions & Scope",
    subtopic: "Pure Function Benefit",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What two properties define a strictly Pure Function in software engineering?",
      ar: "ما الخاصيتان اللتان تحددان الدالة النقية (Pure Function) في هندسة البرمجيات؟"
    },
    correct: {
      en: "Same inputs always yield same output, and it produces zero external side effects",
      ar: "نفس المدخلات تعطي دائما نفس المخرج، ولا تُحدث أي تأثيرات جانبية خارجية"
    },
    distractors: [
      {
        en: "It runs strictly inside static HTML stylesheets without taking function parameters or arrays",
        ar: "تعمل حصرا داخل ملفات تنسيق HTML الثابتة دون استقبال أي معاملات أو مصفوفات"
      },
      {
        en: "It mutates global singleton database counters directly to bypass call-stack allocation frames",
        ar: "تعدّل عدادات قاعدة البيانات العامة مباشرة لتتجاوز حجز إطارات مكدس الاستدعاء"
      },
      {
        en: "It forbids local variables inside the body so the compiler skips unit test verification",
        ar: "تمنع استخدام أي متغيرات محلية داخل جسمها ليتمكن المترجم من تخطي اختبارات الوحدة"
      }
    ],
    explanation: {
      en: "Deterministic + side-effect-free pure functions can be cached (memoized), parallelized, and unit-tested effortlessly.",
      ar: "ثبات المخرجات وغياب التعديلات الخارجية يجعلان اختبار الدالة النقية وموازاتها وتخزين نتائجها مؤقتا غاية في السهولة."
    }
  },
  {
    id: "V2-T1-035",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-signatures-frames",
    domain: "Programming Fundamentals",
    topic: "Functions & Scope",
    subtopic: "Call Stack Frame Lifecycle",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What happens on the Call Stack when function `main()` invokes helper `computeTotal(price)`?",
      ar: "ماذا يحدث على مكدس الاستدعاء (Call Stack) عندما تستدعي `main()` الدالة `computeTotal(price)`؟"
    },
    correct: {
      en: "A new stack frame storing return address, args, and locals pushes on top and pops on return",
      ar: "يُدفع إطار جديد يحمل عنوان العودة والمعاملات والمتغيرات المحلية ثم يُزال عند الانتهاء"
    },
    distractors: [
      {
        en: "The OS clones the full main process into a separate network container waiting on disk I/O",
        ar: "ينسخ نظام التشغيل العملية كاملة داخل حاوية شبكية مستقلة بانتظار الإدخال من القرص"
      },
      {
        en: "Caller local variables are permanently overwritten in RAM until manual garbage cleanup",
        ar: "تُستبدل متغيرات الدالة المستدعية في الذاكرة نهائيا حتى يدخل جامع القمامة يدويا"
      },
      {
        en: "Arguments route across persistent TCP loopback sockets rather than CPU frame registers",
        ar: "تمر المعاملات عبر مقابس شبكة محلية دائمة بدلا من مسجلات وإطار المعالج"
      }
    ],
    explanation: {
      en: "Each active invocation owns an isolated LIFO stack frame holding its local variables and saved instruction pointer (`RA`) back to `main()`.",
      ar: "كل استدعاء نشط يملك إطاره المستقل فوق المكدس لحفظ متغيراته وعنوان الرجوع، وبتنفيذ `return` يُطوى الإطار ويعود التحكم."
    }
  },
  {
    id: "V2-T1-036",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-signatures-frames",
    domain: "Programming Fundamentals",
    topic: "Functions & Scope",
    subtopic: "Pass by Value vs Reference",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Passing a huge 10 MB struct/array BY VALUE repeatedly inside a hot loop causes what runtime cost?",
      ar: "ما الكلفة الأدائية عند تمرير بنية كبيرة بحجم 10 MB بالقيمة (Pass-by-Value) متكررا داخل حلقة نشطة؟"
    },
    correct: {
      en: "Copies all 10 MB every call (O(N)), whereas passing by `const` reference copies only a pointer",
      ar: "ينسخ الـ 10 MB كاملة في كل استدعاء، بينما تمرير المرجع ينسخ عنوان المؤشر فقط بزمن O(1)"
    },
    distractors: [
      {
        en: "Pass-by-value forbids reading fields inside functions unless copied to disk swap tables",
        ar: "التمرير بالقيمة يمنع قراءة الحقول داخل الدالة ما لم تُنسخ نحو جداول القرص الصلب"
      },
      {
        en: "Pass-by-value automatically unlocks multi-core mutexes skipping memory coherency checks",
        ar: "التمرير بالقيمة يفك أقفال التزامن عبر الأنوية تلقائيا متجاوزا فحوصات اتساق الذاكرة"
      },
      {
        en: "Passing a reference creates infinite compiler recursion across read-only symbol segments",
        ar: "تمرير المرجع يولد عودية مترجم لا نهائية عبر قطاعات الرموز للقراءة فقط"
      }
    ],
    explanation: {
      en: "Always pass large read-only containers by `const &` in C++ (or reference in Java/C#/JS) to avoid O(N) byte copies per iteration!",
      ar: "لتفادي نسخ ملايين البايتات في كل دورة، تُمرر البنى الكبيرة بالمرجع الثابت `const &` بنقل عنوان بحجم 8 بايت فقط."
    }
  },
  {
    id: "V2-T1-037",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-signatures-frames",
    domain: "Programming Fundamentals",
    topic: "Functions & Scope",
    subtopic: "Variable Shadowing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When an inner block declares `int x = 20;` while an outer scope already has `int x = 10;`, what happens?",
      ar: "عندما يعرف نطاق داخلي متغيرا `int x = 20;` رغم وجود `int x = 10;` في النطاق الخارجي، ماذا يحدث؟"
    },
    correct: {
      en: "Inner `x` shadows outer `x` locally without overwriting outer `x` when the block exits",
      ar: "يحجب `x` الداخلي المتغير الخارجي محليا فقط ولا يغيّر قيمة الخارجي عند الخروج من النطاق"
    },
    distractors: [
      {
        en: "The outer variable `x` permanently updates to `20` across all caller stack frames afterward",
        ar: "يتحدث المتغير الخارجي نهائيا إلى `20` عبر جميع إطارات المكدس المستدعية لاحقا"
      },
      {
        en: "All programming languages reject identically named variables even across distinct functions",
        ar: "ترفض جميع لغات البرمجة وجود أسماء متشابهة حتى داخل الدوال المستقلة تماما"
      },
      {
        en: "The OS throws a segmentation violation fault because symbol addresses share hexadecimal digits",
        ar: "تطلق النواة خطأ ذاكرة لأن العناوين الرمزية تشترك في نفس الخانات الست عشرية"
      }
    ],
    explanation: {
      en: "Block-scoped variable shadowing hides the outer binding within inner braces `{ ... }`, though avoiding shadowing improves code clarity.",
      ar: "حجب المتغير (Shadowing) ينشئ متغيرا منفصلا تماما داخل الأقواس، وبمجرد انتهائها يعود `x` الخارجي بقيمته الأصلية."
    }
  },
  {
    id: "V2-T1-038",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-signatures-frames",
    domain: "Programming Fundamentals",
    topic: "Functions & Scope",
    subtopic: "Signature vs Overloading",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C++, Java, and C#, what does Function Overloading rely on to distinguish same-named functions?",
      ar: "في C++ و Java و #C، على ماذا يعتمد التحميل الزائد للدوال (Function Overloading) للتمييز بين دوال بنفس الاسم؟"
    },
    correct: {
      en: "Parameter list differences (count, types, or order) rather than return type alone",
      ar: "اختلاف قائمة المعاملات (العدد أو الأنواع أو الترتيب) لا اختلاف نوع الإرجاع وحده"
    },
    distractors: [
      {
        en: "Differing parameter variable names (`int a` vs `int b`) inside identical parameter signatures",
        ar: "اختلاف أسماء المعاملات (`int a` مقابل `int b`) مع تطابق الأنواع والعدد تماما"
      },
      {
        en: "Code comment strings placed immediately above each function declaration header line",
        ar: "نصوص التعليقات التوضيحية الموضوعة مباشرة فوق ترويسة كل تعريف دالة"
      },
      {
        en: "Alphabetical file path sorting inside linked project directories at runtime",
        ar: "الترتيب الأبجدي لمسارات الملفات داخل مجلدات المشروع المرتبطة وقت التشغيل"
      }
    ],
    explanation: {
      en: "The compiler picks the matching overload from argument types passed at call site (`print(int)` vs `print(string)`).",
      ar: "يميز المترجم الدوال المتشابهة في الاسم بناء على أنواع وعدد الوسائط الممررة في موقع الاستدعاء."
    }
  },
  {
    id: "V2-T1-039",
    unitId: "unit-functions-foundations",
    sessionId: "sess-fn-signatures-frames",
    domain: "Programming Fundamentals",
    topic: "Functions & Scope",
    subtopic: "Missing Return Trap",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In JavaScript or Python, if a function prints the result with `console.log(x)` / `print(x)` without `return`, what does a caller receive?",
      ar: "في JavaScript أو Python، إذا طبعت الدالة الناتج بـ `print(x)` دون كتابة `return`، ماذا يستلم المستدعي؟"
    },
    correct: {
      en: "`undefined` (JS) or `None` (Python) since printing displays text cleanly without returns",
      ar: "`undefined` (JS) أو `None` (Python) لأن دالة الطباعة تعرض نصا فقط ولا تعيد قيمة"
    },
    distractors: [
      {
        en: "The printed integer text captured transparently inside an implicit hidden global screen buffer",
        ar: "الرقم المطبوع محفوظا تلقائيا داخل متغير مخفي عام مخصص لاستلام نواتج العرض على الشاشة"
      },
      {
        en: "A boolean `true` confirmation signal verifying stdout hardware completed correctly",
        ar: "القيمة المنطقية `true` لتأكيد إتمام جهاز الإخراج طباعة النص بنجاح"
      },
      {
        en: "The last local line string coerced dynamically by runtime frame unwinders",
        ar: "آخر سلسلة نصية محلية يتم تحويلها تلقائيا بواسطة مفكك إطار المكدس"
      }
    ],
    explanation: {
      en: "Printing is a console I/O side effect; only an explicit `return` passes computed data back to the caller expression.",
      ar: "الطباعة مجرد عرض على الشاشة للمستخدم، أما إرجاع القيمة لبقية البرنامج فلا يتم إلا بتعليمة `return`."
    }
  },

  // unit-memory-foundations: sess-mem-leaks-sanitizers (+4 -> 5)
  {
    id: "V2-T1-040",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "Programming Fundamentals",
    topic: "Memory Safety",
    subtopic: "Memory Leak Mechanism",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does a classic Heap Memory Leak happen in manual languages like C/C++?",
      ar: "كيف يحدث تسرب الذاكرة (Memory Leak) في اللغات ذات الإدارة اليدوية مثل C و ++C؟"
    },
    correct: {
      en: "Code loses every pointer to a heap allocation without calling `free`/`delete` first",
      ar: "تفقد الشيفرة آخر مؤشر يشير إلى كتلة Heap محجوزة دون تحريرها عبر `free`/`delete`"
    },
    distractors: [
      {
        en: "CPU stack pointer registers overflow onto disk SSD tracks whenever local integers hit zero",
        ar: "تفيض مسجلات مؤشر المكدس على قرص SSD كلما بلغت المتغيرات المحلية قيمة الصفر"
      },
      {
        en: "A function returns a copy of an integer primitive after stack cleanup pops its local slot",
        ar: "تعيد دالة نسخة من عدد صحيح بسيط بعد إزالة إطارها المحلي من المكدس"
      },
      {
        en: "Virtual memory hardware allocates zero pages whenever user programs open HTTP JSON sockets",
        ar: "يخصص عتاد الذاكرة الافتراضية صفحات صفرية عند فتح مقابس شبكة JSON"
      }
    ],
    explanation: {
      en: "Once the pointer goes out of scope or is overwritten without freeing, the heap block stays reserved yet unreachable until process exit.",
      ar: "بمجرد ضياع عنوان الكتلة المحجوزة تبقى الذاكرة مشغولة غير قابلة للوصول أو إعادة التخصيص طوال عمر البرنامج."
    }
  },
  {
    id: "V2-T1-041",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "Programming Fundamentals",
    topic: "Memory Safety",
    subtopic: "Dangling Pointer",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What causes a Use-After-Free (Dangling Pointer) security vulnerability?",
      ar: "ما السبب وراء ثغرة الاستخدام بعد التحرير أو المؤشر المعلق (Dangling Pointer / Use-After-Free)؟"
    },
    correct: {
      en: "Dereferencing a pointer holding an address whose heap block was already freed",
      ar: "قراءة أو تعديل الذاكرة عبر مؤشر ما زال يحتفظ بعنوان كتلة تم تحريرها مسبقا"
    },
    distractors: [
      {
        en: "Declaring a constant variable outside a class scope before compiling template signatures",
        ar: "تعريف متغير ثابت خارج نطاق الفئة قبل ترجمة القوالب البرمجية"
      },
      {
        en: "Allocating an array using contiguous `std::vector` contiguous elements without explicit loops",
        ar: "حجز مصفوفة مترابطة عبر `std::vector` دون استخدام حلقات تكرار صريحة"
      },
      {
        en: "Passing immutable integers by value across recursive base-case checks in user mode",
        ar: "تمرير الأعداد الصحيحة الثابتة بالقيمة عبر فحوصات حالة الأساس في وضع المستخدم"
      }
    ],
    explanation: {
      en: "That freed address may soon be handed to another object, causing silent data corruption or code execution exploits; set freed pointers to `nullptr` or use RAII/smart pointers.",
      ar: "قد يعيد النظام تخصيص العنوان المحرر لبيانات أخرى، فاستخدام المؤشر القديم يخرب الذاكرة؛ لذا نستخدم `unique_ptr` أو نضبط المؤشر إلى `nullptr`."
    }
  },
  {
    id: "V2-T1-042",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "Programming Fundamentals",
    topic: "Memory Safety",
    subtopic: "RAII & Smart Pointers",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How does RAII (`std::unique_ptr`, file guards) in modern C++ eliminate manual `delete` leaks even when exceptions throw?",
      ar: "كيف تقضي تقنية RAII (`std::unique_ptr`) في C++ الحديثة على تسرب الذاكرة حتى عند وقوع استثناءات مفاجئة؟"
    },
    correct: {
      en: "Ownership ties to a stack wrapper whose destructor releases heap resources on scope exit",
      ar: "تُربط الملكية بكائن على المكدس يطلق الموارد تلقائيا في دالة الهدم عند مغادرة النطاق"
    },
    distractors: [
      {
        en: "Smart pointers launch background garbage collection threads scanning network sockets continuously",
        ar: "تشغل المؤشرات الذكية خيوط جمع قمامة بالخلفية تمسح مقابس الشبكة باستمرار"
      },
      {
        en: "RAII freezes OS thread scheduling while exceptions pause RAM controllers indefinitely",
        ar: "تجمد RAII جدولة خيوط المعالج بينما توقف الاستثناءات متحكم الذاكرة للأبد"
      },
      {
        en: "Stack wrappers store heap buffers inside static disk files instead of dynamic segments",
        ar: "تحفظ الأغلفة المخازن الديناميكية داخل ملفات قرص ثابتة بدلا من شريحة Heap"
      }
    ],
    explanation: {
      en: "C++ guarantees destructors run for every stack object when exiting a scope normally OR unwinding due to an exception.",
      ar: "تضمن اللغة استدعاء دالة الهدم (Destructor) تلقائيا لأي كائن محلي سواء خرجت الدالة طبيعيا أو عبر `throw`."
    }
  },
  {
    id: "V2-T1-043",
    unitId: "unit-memory-foundations",
    sessionId: "sess-mem-leaks-sanitizers",
    domain: "Programming Fundamentals",
    topic: "Memory Safety",
    subtopic: "AddressSanitizer & Valgrind",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why compile C/C++ tests with `-fsanitize=address` (AddressSanitizer) during development?",
      ar: "لماذا يُنصح بترجمة اختبارات C/C++ مع العلم `-fsanitize=address` (ASan) أثناء التطوير؟"
    },
    correct: {
      en: "ASan halts immediately with exact stack traces on buffer overflows or use-after-free",
      ar: "يوقف البرنامج فورا مع تتبع مكدس دقيق عند تجاوز المصفوفة أو الاستخدام بعد التحرير"
    },
    distractors: [
      {
        en: "ASan compresses release machine binaries down 90% removing standard library symbols",
        ar: "يضغط الأداة الملفات التنفيذية بنسبة 90% محررا رموز المكتبات القياسية"
      },
      {
        en: "AddressSanitizer translates C++ loops automatically into SQL relational table queries",
        ar: "يحوّل فاحص العناوين حلقات ++C تلقائيا إلى استعلامات جداول قواعد بيانات SQL"
      },
      {
        en: "ASan skips runtime execution checks so out-of-bounds reads succeed silently faster",
        ar: "يتخطى فحوصات وقت التشغيل كي تنجح القراءات خارج الحدود بسرعة أكبر وبصمت"
      }
    ],
    explanation: {
      en: "Undefined memory bugs might happen to not crash locally; ASan instruments reads/writes using shadow memory to fail loudly and pin-point bugs.",
      ar: "قد تمر أخطاء الذاكرة بصمت دون انهيار فوري، لكن ASan يكشف التجاوز والاستخدام بعد التحرير أو التسرب مع السطر الدقيق."
    }
  },

  // unit-arrays-foundations: sess-arr-strings-immutability (+2 -> 5) & sess-arr-matrices-traversal (+4 -> 5)
  {
    id: "V2-T1-044",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "Data Structures",
    topic: "Strings & Arrays",
    subtopic: "Concatenation in Loops",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does `s += ch` inside a 100,000-step loop on immutable strings (Java/Python/JS) degrade toward O(N^2)?",
      ar: "لماذا تبطؤ إضافة `s += ch` داخل حلقة بـ 100 ألف خطوة على النصوص غير القابلة للتعديل نحو O(N^2)؟"
    },
    correct: {
      en: "Each step allocates and copies the growing string anew; use a buffer/builder for O(N)",
      ar: "كل خطوة تنسخ النص المتنامي من الصفر؛ لذا استخدم `StringBuilder` أو مصفوفة للانضمام بزمن O(N)"
    },
    distractors: [
      {
        en: "Immutable strings reserve 1 megabyte minimum inside L1 cache per single appended ASCII byte",
        ar: "تحجز النصوص الثابتة ميغابايت كامل في كاش L1 مقابل كل حرف يُضاف إليها"
      },
      {
        en: "Immutable text concatenation writes synchronous flushes directly to persistent NVMe SSD sectors",
        ar: "تكتب عمليات دمج النصوص الثابتة تفريغا متزامنا مباشرا نحو قطاعات القرص الصلب"
      },
      {
        en: "Runtime interpreters perform O(N log N) quicksort after appending any non-alphanumeric symbol",
        ar: "تشغل المفسرات فرزا سريعا بعد إضافة أي رمز غير أبجدي داخل النصوص"
      }
    ],
    explanation: {
      en: "Total bytes copied across `1 + 2 + ... + N` = `N(N+1)/2 = O(N^2)`. Push characters into a list/`StringBuilder` and `.join()` once at the end.",
      ar: "نسخ السلسلة بالكامل في كل تكرار يكلف `1 + 2 + ... + N`، بينما الجمع بمخزن مؤقت والدمج مرة واحدة يتم بزمن خطي O(N)."
    }
  },
  {
    id: "V2-T1-045",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "Data Structures",
    topic: "Dynamic Arrays",
    subtopic: "Amortized Doubling Growth",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does `std::vector` / Python `list` keep `push_back`/`append` at O(1) amortized despite occasional O(N) resizing?",
      ar: "كيف تحافظ المصفوفات الديناميكية (`vector` / `list`) على متوسط زمن `append` عند O(1) رغم الحاجة لإعادة الحجز؟"
    },
    correct: {
      en: "Doubling capacity makes expensive O(N) copies rare enough that total cost across N appends is O(N)",
      ar: "مضاعفة السعة تجعل النسخ المكلف نادرا جدا بحيث يظل المجموع الكلي لـ N إضافة O(N)"
    },
    distractors: [
      {
        en: "Dynamic vectors convert silently into doubly linked lists once capacity exceeds sixteen items",
        ar: "تتحول المصفوفات الديناميكية صمتا إلى قوائم مترابطة مزدوجة فور تجاوز ستة عشر عنصرا"
      },
      {
        en: "Allocators append trailing elements outside process bounds using spare SSD file swap sectors",
        ar: "تُلحق المصفوفة العناصر الزائدة خارج نطاق الذاكرة عبر قطاعات تبديل القرص الصلب"
      },
      {
        en: "Growing capacity linearly by `+1` byte each call avoids wasted space and runs asymptotically faster",
        ar: "توسيع السعة خطيا بمقدار خانة واحدة في كل إضافة يمنع الهدر ويجعل الزمن أسرع"
      }
    ],
    explanation: {
      en: "Geometric growth (2x capacity) copies `1 + 2 + 4 + ... + N < 2N` elements total over `N` pushes -> `~2` ops amortized per push! Linear `+10` growth degrades to `O(N^2)`.",
      ar: "المضاعفة الهندسية تعني توزيع كلفة النسخ الكبير على عدد مضاعف من الإضافات الرخيصة، بمتوسط ثابت O(1)."
    }
  },
  {
    id: "V2-T1-046",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "Data Structures",
    topic: "2D Arrays & Matrices",
    subtopic: "Row-Major Cache Locality",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In C/C++/Java/Python, why is iterating a large `N x N` matrix row-by-row (`matrix[r][c]`) drastically faster than column-by-column?",
      ar: "في C++/Java/Python، لماذا يكون المرور على مصفوفة `N x N` صفا فصف (`matrix[r][c]`) أسرع بكثير من عمود فعمود؟"
    },
    correct: {
      en: "Row-major storage places row elements contiguously in RAM so cache lines prefetch sequentially",
      ar: "التخزين الصفي يضع عناصر الصف متجاورة في الذاكرة فتستفيد من الجلب المسبق للكاش"
    },
    distractors: [
      {
        en: "Processors block inner loops from decrementing column counters above 1,024 iterations",
        ar: "تمنع المعالجات الحلقات الداخلية من إنقاص عدادات الأعمدة بعد تجاوز ألف تكرار"
      },
      {
        en: "Column indexing executes redundant TCP serialization checks between neighboring cache slices",
        ar: "فهرسة الأعمدة تُجري فحوصات تسلسل شبكة إضافية بين شرائح الكاش المجاورة"
      },
      {
        en: "Matrix rows automatically compile into constant compile-time tuples skipping RAM entirely",
        ar: "تترجم الصفوف تلقائيا إلى قيم ثابتة وقت الترجمة متجاوزة الذاكرة العشوائية تماما"
      }
    ],
    explanation: {
      en: "Traversing column-wise jumps by `N * sizeof(T)` bytes every iteration, causing continuous cache misses.",
      ar: "المرور عموديا يقفز بمسافة `N` عنصر في كل خطوة مما يسبب إخفاقات كاش متكررة مقارنة بالمرور الأفقي."
    }
  },
  {
    id: "V2-T1-047",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "Data Structures",
    topic: "2D Arrays & Matrices",
    subtopic: "4-Directional Grid Offsets",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When stepping to 4-directional grid neighbors in a matrix `(r, c)`, why check `nr >= 0 && nr < R && nc >= 0 && nc < C` first?",
      ar: "عند زيارة الجيران الأربعة للخلية `(r, c)` في شبكة، لماذا يجب فحص حدود الصف والعمود أولا قبل قراءة `grid[nr][nc]`؟"
    },
    correct: {
      en: "Boundary cells lack neighbors on edges; unchecked indices crash or read out of bounds",
      ar: "خلايا الحواف لا تملك بعض الجيران، والفحص المسبق يمنع الوصول خارج حدود المصفوفة"
    },
    distractors: [
      {
        en: "Direction offset arrays (`dr`, `dc`) wrap coordinates cyclically across opposing diagonal corners",
        ar: "مصفوفات الإزاحة الاتجاهية تلف الإحداثيات تلقائيا نحو الزاوية المقابلة عند تجاوز الحافة"
      },
      {
        en: "Negative column numbers automatically flip row iteration order inside C++ compilers",
        ar: "الأعمدة السالبة تعكس اتجاه حلقات الصفوف تلقائيا داخل مترجم ++C"
      },
      {
        en: "Grid loops always skip corners unless explicitly multiplied by diagonal dimension length",
        ar: "تتجاهل حلقات الشبكة الزوايا دائما ما لم تُضرب في طول القطر الفعلي للمصفوفة"
      }
    ],
    explanation: {
      en: "Short-circuit bounds validation BEFORE indexing `grid[nr][nc]` prevents segmentation faults / `IndexOutOfBoundsException` and negative-index bugs in Python.",
      ar: "التحقق المبكر يمنع الانهيار في C++/Java، ويمنع في Python القراءة الصامتة من نهاية الصف عند `-1`."
    }
  },
  {
    id: "V2-T1-048",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "Data Structures",
    topic: "2D Arrays & Matrices",
    subtopic: "In-Place Matrix Transpose",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When transposing a square `N x N` matrix in place by swapping `mat[i][j]` with `mat[j][i]`, why must inner `j` start at `i + 1`?",
      ar: "عند تدوير مصفوفة مربعة (Transpose) في مكانها عبر تبديل `mat[i][j]` و `mat[j][i]`، لماذا يبدأ `j` من `i + 1`؟"
    },
    correct: {
      en: "Visiting full `0..N` swaps every pair twice, undoing the transpose back to original",
      ar: "المرور الكامل `0..N` يبدل كل زوج مرتين فيعيد المصفوفة كما كانت قبل التعديل"
    },
    distractors: [
      {
        en: "Diagonal entries `mat[i][i]` lie outside heap alignment bounds causing pointer misalignment",
        ar: "عناصر القطر الرئيسي تقع خارج محاذاة الذاكرة مسببة خطأ محاذاة للمؤشرات"
      },
      {
        en: "Nested loops starting at `0` cause infinite swap recursion unless stopped at main diagonal",
        ar: "الحلقات البادئة من الصفر تدخل في عودية تبديل لا نهائية ما لم تتوقف عند القطر"
      },
      {
        en: "Skipping rows below `i` compresses the rectangular height dynamically into half storage",
        ar: "تخطي الصفوف الأصغر يقلص ارتفاع المصفوفة تلقائيا إلى نصف المساحة التخزينية"
      }
    ],
    explanation: {
      en: "Swapping strictly upper triangle (`j > i`) with lower triangle touches each off-diagonal pair exactly once.",
      ar: "نحتاج زيارة المثلث العلوي فقط (`j > i`) لتتم عملية تبديل واحدة لكل زوج، وإلا سينعكس التبديل في النصف الثاني."
    }
  },
  {
    id: "V2-T1-049",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "Data Structures",
    topic: "Arrays Complexity",
    subtopic: "Front vs Back Cost",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does deleting `arr[0]` from the front of a dynamic array cost O(N) while popping `arr[n-1]` costs O(1)?",
      ar: "لماذا يكلف حذف العنصر الأول `arr[0]` في مصفوفة ديناميكية O(N) بينما حذف الأخير يكلف O(1)؟"
    },
    correct: {
      en: "Removing index 0 forces all `N-1` trailing items to shift left one contiguous slot",
      ar: "حذف الخانة الأولى يجبر كل العناصر اللاحقة على الانزياح يسارا للحفاظ على التجاور"
    },
    distractors: [
      {
        en: "Front deletions require hashing every trailing array address inside a balanced AVL map",
        ar: "يتطلب الحذف الأمامي تجزئة كل عنوان لاحق داخل شجرة AVL متوازنة في المترجم"
      },
      {
        en: "Index zero stores permanent read-only virtual page tables owned by kernel BIOS interrupts",
        ar: "يخزن الفهرس صفر جداول صفحات قراءة فقط دائمة تابعة لمقاطعات نواة النظام"
      },
      {
        en: "Popping from the back doubles contiguous capacity synchronously copying only the middle element",
        ar: "الحذف من النهاية يضاعف السعة المتجاورة متزامنا مع نسخ العنصر الأوسط فقط"
      }
    ],
    explanation: {
      en: "Arrays require contiguous storage (`base + i * elemSize`); deleting at index 0 leaves a hole that all `N-1` trailing elements must shift left to close.",
      ar: "تحتم بنية المصفوفة بقاء العناصر متلاصقة بلا فجوات، لذا فالإدراج أو الحذف في البداية يزيح كامل البقية."
    }
  },

  // unit-recursion-foundations: sess-rec-trees-divide-conquer (+4 -> 5) & sess-rec-backtracking (+3 -> 5)
  {
    id: "V2-T1-050",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "Algorithms",
    topic: "Recursion",
    subtopic: "Missing Base Case",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What occurs if a recursive function calls itself without ever reaching a valid Base Case?",
      ar: "ماذا يحدث إذا استدعت دالة عودية نفسها دون أن تصل مطلقا إلى حالة أساس (Base Case)؟"
    },
    correct: {
      en: "Endless stack frame pushes exhaust thread stack memory, triggering Stack Overflow",
      ar: "تستمر إطارات المكدس بالتراكم بلا توقف حتى تنفد ذاكرة المكدس وينهار البرنامج بـ Stack Overflow"
    },
    distractors: [
      {
        en: "The runtime pauses gently after ten iterations and converts the call automatically into a `while` loop",
        ar: "تتوقف بيئة التشغيل بلطف بعد عشر دورات وتحوّل الاستدعاء تلقائيا إلى حلقة تكرار"
      },
      {
        en: "All missing parameters convert cleanly into zero so the function returns successfully on its own",
        ar: "تتحول جميع المعاملات المفقودة إلى الصفر فتنتهي الدالة وتُرجع نتيجة صحيحة من تلقاء نفسها"
      },
      {
        en: "Dynamic RAM expands seamlessly across SSD hard drives preventing any process failure",
        ar: "تتمدد ذاكرة RAM تلقائيا نحو قرص SSD لتفادي أي تعطل محتمل في تنفيذ العملية"
      }
    ],
    explanation: {
      en: "Every recursive path must strictly make progress toward at least one terminating Base Case; otherwise the finite call stack overflows.",
      ar: "بدون حالة أساس موقِفة تقترب منها كل خطوة، سيمتلئ المكدس بالإطارات وينهار التطبيق فورا."
    }
  },
  {
    id: "V2-T1-051",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "Algorithms",
    topic: "Recursion & Complexity",
    subtopic: "Naive Fibonacci Explosion",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why does naive recursive `fib(n) = fib(n-1) + fib(n-2)` take exponential O(2^n) time instead of O(N)?",
      ar: "لماذا يستغرق الحساب العودي الساذج لفيبوناتشي `fib(n) = fib(n-1) + fib(n-2)` زمنا أسيا O(2^n)؟"
    },
    correct: {
      en: "It repeatedly recomputes identical overlapping subproblems instead of caching results",
      ar: "لأنه يعيد حساب نفس المسائل الجزئية المتداخلة مرارا دون تخزين نتائجها مسبقا"
    },
    distractors: [
      {
        en: "Adding two recursive return values forces the ALU hardware to multiply matrices per stack push",
        ar: "جمع قيمتين عوديتين يجبر وحدة الحساب على ضرب المصفوفات في كل إطار مكدس"
      },
      {
        en: "Thread stack frames serialize across network DNS caches whenever branching factor exceeds one",
        ar: "تُرسل إطارات المكدس عبر كاش شبكة DNS كلما تجاوز عامل التفرع واحدا"
      },
      {
        en: "Recursive integer base cases execute linearly along disk block pointers in quadratic passes",
        ar: "تنفذ حالات الأساس خطيا عبر مؤشرات كتل القرص في تمريرات تربيعية"
      }
    ],
    explanation: {
      en: "Two branches per call create a binary tree of ~1.618^n calls (`O(2^n)` bound). Memoization collapses overlapping subproblems down to O(N).",
      ar: "يتفرع كل استدعاء لاثنين مكررا حساب `fib(3)` و`fib(2)` ملايين المرات، وتحل البرمجة الديناميكية ذلك في O(N)."
    }
  },
  {
    id: "V2-T1-052",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "Algorithms",
    topic: "Divide & Conquer",
    subtopic: "Fast Exponentiation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does recursive Binary Exponentiation (`pow(a, b)`) compute `a^b` in O(log b) multiplications?",
      ar: "كيف يحسب الأس الثنائي العودي (`pow(a, b)`) القيمة `a^b` في O(log b) عملية ضرب فقط؟"
    },
    correct: {
      en: "Computes `half = pow(a, b/2)` once and squares `half * half`, halving `b` per step",
      ar: "يحسب `half = pow(a, b/2)` مرة واحدة ثم يربّعه `half * half` مقلصا الأس للنصف كل خطوة"
    },
    distractors: [
      {
        en: "Calls `pow(a, b/2) * pow(a, b/2)` twice without caching, cutting runtime by constant two",
        ar: "يستدعي `pow(a, b/2) * pow(a, b/2)` مرتين دون حفظ مما يقلل الزمن بنصف ثابت فقط"
      },
      {
        en: "Divides base `a` repeatedly by `b` using IEEE floats until hardware triggers base zero",
        ar: "يقسم الأساس `a` متكررا على `b` بالأعداد العشرية حتى يبلغ الصفر البرمجي"
      },
      {
        en: "Pre-allocates a `b`-sized array on the heap storing linear prefixes before summing powers",
        ar: "يحجز مصفوفة بحجم `b` في الكومة لحفظ السوابق الخطية قبل جمع القوى"
      }
    ],
    explanation: {
      en: "Notice computing `half` ONCE makes `T(b) = T(b/2) + O(1) = O(log b)`! Calling `pow(a, b/2) * pow(a, b/2)` twice ruins it back to O(b).",
      ar: "شرط السرعة اللوغاريتمية حفظ نتيجة النصف في متغير واحد ثم تربيعها؛ فاستدعاؤها مرتين يعيد التعقيد خطيا O(b)."
    }
  },
  {
    id: "V2-T1-053",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "Algorithms",
    topic: "Recursion",
    subtopic: "Tail vs Head Stack Space",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "If a singly recursive tree/list traversal has depth `H` and branches total `N` nodes, what is its Call Stack space complexity?",
      ar: "إذا بلغ عمق الاستدعاء العودي في شجرة من `N` عقدة ارتفاعا قدره `H`، فما تعقيد الذاكرة المساعدة في المكدس؟"
    },
    correct: {
      en: "O(H) because only the active root-to-current path frames live simultaneously on stack",
      ar: "O(H) لأن المسار النشط فقط من الجذر إلى العقدة الحالية هو ما يشغل المكدس متزامنا"
    },
    distractors: [
      {
        en: "Always O(N^2) because completed sibling branches keep their call frames permanently pinned",
        ar: "دائما O(N^2) لأن الفروع المكتملة تحتفظ بإطارات استدعائها مقيدة للأبد على المكدس"
      },
      {
        en: "Strictly O(1) inside unoptimized Python and JavaScript DFS traversals on deep trees",
        ar: "ثابت O(1) دائما داخل مسح العمق العودي في Python و JavaScript مهما بلغ عمق الشجرة"
      },
      {
        en: "O(log log N) independent of whether the binary tree is completely skewed into a chain",
        ar: "O(log log N) بغض النظر عما إذا كانت الشجرة متوازنة أم منحرفة تماما كسلسلة خطية"
      }
    ],
    explanation: {
      en: "Completed child frames pop before moving to siblings! Worst-case skewed tree has `H = N` (`O(N)` stack); balanced binary tree has `H = O(log N)`.",
      ar: "الإطارات المنتهية تُزال فور عودتها للأب؛ لذا أقصى عمق يشغله المكدس متزامنا يساوي ارتفاع الشجرة `H`."
    }
  },
  {
    id: "V2-T1-054",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "Algorithms",
    topic: "Backtracking",
    subtopic: "Choose Explore Unchoose",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Backtracking (generating subsets or solving N-Queens), why must we 'unchoose' (`pop()`) after returning from recursion?",
      ar: "في خوارزمية التراجع (Backtracking)، لماذا يجب 'إلغاء الاختيار' (`pop()`) فور العودة من الاستدعاء العودي؟"
    },
    correct: {
      en: "Restores shared state cleanly before exploring the next sibling candidate branch",
      ar: "يعيد الحالة المشتركة لوضعها قبل الخطوة حتى نستكشف الفرع البديل التالي بنظافة"
    },
    distractors: [
      {
        en: "Freeing the single shared element shrinks runtime complexity down from exponential to O(1)",
        ar: "حذف العنصر يقلص التعقيد الزمني لجميع مساحات البحث من أسي إلى O(1) مباشرة"
      },
      {
        en: "Without `.pop()`, stack frames skip base-case `return` conditions completely in C++",
        ar: "بدون الحذف تتجاهل إطارات المكدس شروط حالة الأساس تماما في مترجمات ++C"
      },
      {
        en: "Popping converts permutation recursion into breadth-first shortest queue order automatically",
        ar: "الإلغاء يحول عودية التباديل تلقائيا إلى بحث عرضي في طابور لأقصر المسارات"
      }
    ],
    explanation: {
      en: "Since one mutable `currentPath` / `board` is shared across branches for efficiency, we revert the last move before trying sibling options.",
      ar: "بدلا من نسخ الحالة كاملة في كل فرع، نعدّل المسار المشترك ثم نرجعه كما كان فور انتهاء الفرع لتجربة الخيار التالي."
    }
  },
  {
    id: "V2-T1-055",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "Algorithms",
    topic: "Backtracking",
    subtopic: "Permutations vs Subsets Copy",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When recording a valid base-case combination `path` into `results`, why write `results.push([...path])` instead of `results.push(path)`?",
      ar: "عند حفظ مسار ناجح `path` داخل `results` في التراجع، لماذا نكتب `results.push([...path])` (نسخة) بدل `results.push(path)`؟"
    },
    correct: {
      en: "Storing a reference directly causes later `pop()` steps to leave empty arrays inside `results`",
      ar: "حفظ المرجع مباشرة يجعل خطوات `pop()` اللاحقة تفرغ جميع النتائج المحفوظة إلى مصفوفات فارغة"
    },
    distractors: [
      {
        en: "Pushing array references directly triggers compile-time syntax crashes in modern JavaScript",
        ar: "دفع مراجع المصفوفات مباشرة يسبب أخطاء نحوية قاتلة وقت التحليل في JavaScript"
      },
      {
        en: "Spread copying deduplicates permutations automatically without tracking `used[]` flags",
        ar: "نسخ المصفوفة يحذف التباديل المكررة تلقائيا دون الحاجة لمصفوفة التتبع `used[]`"
      },
      {
        en: "Reference appends sort solution branches lexicographically backward across parent stack frames",
        ar: "دفع المرجع يرتب الحلول أبجديا بشكل عكسي عبر إطارات المكدس"
      }
    ],
    explanation: {
      en: "Classic bug! Every reference points to the same mutated `path` object, which ends empty when recursion finishes. Always snapshot a copy at leaves.",
      ar: "خطأ شهير جدا: المرجع يشير لنفس الكائن المتغير الذي يُفرغ في نهاية التراجع، لذا يجب أخذ نسخة مستقلة عند النجاح."
    }
  },
  {
    id: "V2-T1-056",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "Algorithms",
    topic: "Backtracking",
    subtopic: "Branch Pruning Impact",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What is the role of Pruning (`if (remainingSum < 0) return;` or column conflict check in N-Queens) in Backtracking?",
      ar: "ما دور التقليم (Pruning) مثل التوقف المبكر عند `remainingSum < 0` في خوارزمية التراجع؟"
    },
    correct: {
      en: "Abandons dead subtrees early without generating invalid leaves, slashing real runtime",
      ar: "يقطع استكشاف الفروع المستحيلة مبكرا قبل بلوغ الأوراق، مما يقلص الزمن الفعلي بشدة"
    },
    distractors: [
      {
        en: "Guarantees worst-case combinatorial N-Queens problems run asymptotically in O(N log N) bounds",
        ar: "يضمن أن مسائل التراجع المركبة كـ N-Queens تعمل دائما بتعقيد أسوأ حالة O(N log N)"
      },
      {
        en: "Replaces the required base-case termination check so invalid states keep pushing frames",
        ar: "يلغي الحاجة لفحص حالة الأساس لتواصل الحالات غير الصالحة دفع إطارات المكدس"
      },
      {
        en: "Converts exponential depth-first backtracking trees into polynomial Dijkstra shortest-path DAGs",
        ar: "يحول أشجار التراجع الأسية إلى رسوم DAG لأقصر مسار متعددة الحدود"
      }
    ],
    explanation: {
      en: "Pruning skips whole exponential subtrees the moment a constraint is violated, often reducing billions of candidates to thousands.",
      ar: "بدل فحص كل الاحتمالات ثم رفضها عند النهاية، نرفض الفرع لحظة كسره للشرط فنوفر ملايين الاستدعاءات."
    }
  }
];

export const V2_TOPUP_PRE_PF_BUNDLE = buildScopedQuestions(V2_PRE_PF_SPECS);
