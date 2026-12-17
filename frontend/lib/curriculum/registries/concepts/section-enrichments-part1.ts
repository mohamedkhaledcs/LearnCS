export const SECTION_ENRICHMENTS_PART1: Record<string, { content: { en: string; ar: string } }> = {
  "sec-hw-code": {
    content: {
      en: `### Tracing Fetch-Decode-Execute Line by Line
When reviewing the simulation snippet above, follow how the Control Unit advances systematically through every clock cycle:
- **Fetch**: Reads the opcode addressed by \`PC\` (Program Counter) from instruction memory into \`IR\` (Instruction Register), then advances \`PC\` to the next slot.
- **Decode**: Extracts target registers and operation type (\`LOAD\`, \`ADD\`, \`STORE\`) cleanly without modifying data yet.
- **Execute & Writeback**: Drives the ALU or DRAM bus to produce the result and commits it back to destination registers or memory.

### Sandbox Experiment
Switch to **Live JS Sandbox** to adjust instruction sequences, inject an extra register increment, and verify how total clock beats scale linearly with instruction count.`,
      ar: `### تتبّع دورة الجلب وفك الشفرة والتنفيذ سطراً بسطر
راقب في المحاكاة البرمجية أعلاه كيف تنظم وحدة التحكم كل دورة ساعة عبر ثلاث مراحل متتابعة:
- **الجلب (Fetch)**: قراءة التعليمة من العنوان الذي يشير إليه عداد البرنامج \`PC\` ووضعها في سجل التعليمات \`IR\` مع تحديث العداد للموضع التالي.
- **فك التشفير (Decode)**: تحليل نوع العملية والمعاملات (\`LOAD\`, \`ADD\`, \`STORE\`) وتجهيز المسارات المناسبة.
- **التنفيذ والكتابة (Execute)**: تشغيل وحدة الحساب والمنطق أو ناقل الذاكرة وحفظ النتيجة النهائية في السجل أو الذاكرة.

### تجربة المختبر
استخدم **Live JS Sandbox** لإضافة تعليمة حسابية جديدة ومتابعة تغير قيم المسجلات وعدد النبضات المطلوبة.`
    }
  },
  "sec-hw-interactive": {
    content: {
      en: `### Guided Lab: Fetch, Decode, Execute & Register State
Use the interactive **CPU Cycle Visualizer** below to inspect how the Program Counter (\`PC\`), Instruction Register (\`IR\`), Control Unit, ALU, and DRAM data bus coordinate across clock ticks.

**Experiments to Run:**
1. Step forward through \`LOAD\`, \`ADD\`, and \`STORE\` opcodes while watching \`PC\` increment cleanly after each Fetch.
2. Contrast single-beat register-to-register ALU math against multi-cycle DRAM bus fetches so memory hierarchy delays become visually concrete.
3. Inspect the Registers pane before and after executing \`STORE\`: notice how ALU arithmetic stays isolated in CPU registers until explicitly committed back to main memory.`,
      ar: `### المختبر التفاعلي: دورة الجلب وفك التشفير والتنفيذ وحالة السجلات
استخدم محاكي **CPU Cycle Visualizer** بالأسفل لاستكشاف التفاعل الحي بين عداد البرنامج \`PC\` وسجل التعليمات \`IR\` ووحدة التحكم ووحدة الحساب \`ALU\` وناقل الذاكرة.

**تجارب مقترحة:**
1. تقدّم خطوة بخطوة عبر تعليمات \`LOAD\` و \`ADD\` و \`STORE\` وراقب ارتفاع قيمة \`PC\` بعد كل جلب.
2. قارن سرعة العمليات الحسابية بين المسجلات الداخلية مقارنة بزمن الانتظار الأطول عند قراءة الذاكرة الرئيسية \`DRAM\`.
3. راقب جدول السجلات قبل \`STORE\` وبعدها لتلاحظ أن الناتج يظل داخل مسجلات المعالج حتى يصدر أمر التخزين الصريح إلى الذاكرة.`
    }
  },
  "sec-bin-code": {
    content: {
      en: `### Understanding Positional Remainders & Decimal Representation Limits
Examine both parts of this code walkthrough closely:
1. **Repeated Modulo-2 Remainder Extraction**: Extracting \`n % 2\` isolates the least-significant bit first because odd/even parity depends strictly on the \`2^0\` units bit; dividing \`n // 2\` then shifts remaining bits right cleanly to reveal subsequent bit positions up to MSB.
2. **Binary Fraction Warning**: Just as \`1/3\` repeats endlessly in decimal, \`0.1\` repeats in base-2 (\`0.000110011...\`), causing \`(0.1 + 0.2) === 0.3\` to fail in IEEE-754 floats!

### Live JS Sandbox Task
Print binary strings for \`13\`, \`65\`, and \`255\`, then test integer cent arithmetic (\`1995 * 3 / 100\`) against binary float math.`,
      ar: `### فهم استخراج البتات بباقي القسمة وحدود التمثيل العائم
تأمل الفكرتين الأساسيتين في التطبيق البرمجي أعلاه:
1. **استخراج الخانات الثنائية بـ \`% 2\`**: تفحص العملية \`n % 2\` الخانة الأقل قيمة أولاً (زوجي أم فردي)، ثم تزيح القسمة الصحيحة \`n // 2\` الرقم يميناً لاستخراج بقية البتات بالتسلسل من اليمين إلى اليسار حتى البت الأعلى.
2. **خطر الأعداد العشرية في الماليات**: لأن الكسر العشري \`0.1\` دوري لا نهائي بالنظام الثنائي، فإن \`(0.1 + 0.2) === 0.3\` تعطي خطأً! لذلك تعتمد أنظمة الدفع حفظ المبالغ بأصغر وحدة صحيحة (قرش/سنت).

### مهمة المختبر
اختبر تحويل القيم \`13\` و \`65\` و \`255\` وجرّب جمع المبالغ الصحيحة داخل **Live JS Sandbox**.`
    }
  },
  "sec-bin-interactive": {
    content: {
      en: `### Guided Lab: 8-Bit Binary, Nibbles, Hex & ASCII Encoding
Toggle bits directly in the interactive **Binary Converter Visualizer** to master positional powers (\`128, 64, 32, 16, 8, 4, 2, 1\`), 4-bit nibble-to-hex grouping, and ASCII character byte codes.

**Experiments to Run:**
1. Turn ON strictly bit \`6\` (\`64\`) and bit \`0\` (\`1\`) -> \`65\`, verifying uppercase \`'A'\` equals \`0x41\` cleanly.
2. Now toggle bit \`5\` (\`+32 -> 97\`) to see why ASCII case conversion is literally a single bit flip (\`'a' = 0x61\`)!
3. Turn all 8 bits ON (\`11111111 = 255 = 0xFF\`) and calculate what an 8-bit unsigned overflow wraps back to on \`+1\`.`,
      ar: `### المختبر التفاعلي: تمثيل 8-بت والنظام الست عشري وASCII
تحكم بالبتات الثمانية مباشرة في **محاكي التحويل الثنائي** لإتقان أوزان الخانات (\`128, 64, 32, 16, 8, 4, 2, 1\`) وتجميع كل 4 بتات إلى خانة Hex وربط البايت بجدول الحروف ASCII.

**تجارب مقترحة:**
1. فعّل البت \`6\` (\`64\`) والبت \`0\` (\`1\`) لتحصل على \`65\` وتتحقق من مطابقته للحرف \`'A'\` (\`0x41\`).
2. أضف البت \`5\` (\`+32\`) لتصل إلى \`97\` وتكتشف أن تحويل الأحرف بين الكبيرة والصغيرة في ASCII مجرد تغيير بت واحد (\`0x61\`).
3. شغّل كل البتات الثمانية (\`255 = 0xFF\`) واستنتج قيمة الالتفاف إذا أضفنا واحداً خارج سعة البايت.`
    }
  },
  "sec-bin-summary": {
    content: {
      en: `### Data Representation Mastery Checklist
- **Base-2 & Base-16 Alignment**: Computers operate on base-2 voltage switches; Hexadecimal groups 4 bits cleanly per glyph so engineers inspect long 64-bit addresses or RGB bytes without reading 64 ones and zeroes.
- **Signed Two's Complement**: Invert bits and add \`1\` to negate safely - unifying hardware addition and subtraction with a single zero (\`00000000\`).
- **UTF-8 Text & IEEE-754 Reals**: Standardize databases and APIs on variable-width **UTF-8** for multilingual correctness, and remember base-2 IEEE-754 floats introduce small binary rounding tolerances requiring integer minor units for money.

### Applied Check
Convert \`0xF4\` cleanly into binary (\`1111 0100\`), unsigned decimal (\`244\`), and signed 8-bit Two's Complement (\`-12\`), then confirm inside the visualizer!`,
      ar: `### قائمة إتقان تمثيل البيانات والأنظمة العددية
- **الثنائي والست عشري**: يختصر النظام الست عشري كل 4 بتات في رمز واحد ليسهل على المهندس قراءة عناوين الذاكرة والألوان.
- **المتمم الثنائي (Two's Complement)**: عكس البتات وإضافة \`1\` يمنح تمثيلاً موحداً للأعداد السالبة مع صفر وحيد ويُبسّط دوائر الطرح في المعالج.
- **نصوص UTF-8 والكسور العشرية**: التزم بترميز **UTF-8** لدعم العربية وكل اللغات في الواجهات والقواعد، واستخدم الأعداد الصحيحة للمبالغ المالية بدلاً من IEEE-754 العائم.

### تمرين تطبيقي
حوّل \`0xF4\` إلى ثنائي (\`1111 0100\`) ثم اقرأه كقيمة غير موقعة (\`244\`) وموقعة (\`-12\`) وتحقق من المحاكي.`
    }
  },
  "sec-ba-code": {
    content: {
      en: `### How Bitmasks Pack Compact Permission Sets & Carry Math
Review how hardware efficiency translates cleanly into software systems:
- **Flag Packing**: Using bit positions \`1 << 0\` (\`READ\`), \`1 << 1\` (\`WRITE\`), and \`1 << 2\` (\`EXECUTE\`), Linux/POSIX file modes pack independent permissions inside one compact integer rather than allocating a boolean array!
- **Constant-Time Flag Checks**: Testing \`(perms & WRITE) !== 0\` isolates a target permission in 1 ALU instruction, setting flags uses \`|\`, and clearing uses \`perms & ~WRITE\`.

### Live JS Sandbox Drill
Test checking \`perm & EXEC\`, adding \`ADMIN = 1 << 3\`, toggling via \`XOR (^)\`, and masking unsigned carries in **Live JS Sandbox**.`,
      ar: `### ضغط الأذونات في قناع بتات واحد وحساب الحمل الثنائي
استكشف كيف تتحول العمليات المنطقية للبتات إلى أدوات برمجية عالية الكفاءة:
- **ضغط الصلاحيات (Bitmask Flags)**: بتخصيص بت مستقل لكل إذن (\`1 << 0\` للقراءة، \`1 << 1\` للكتابة، \`1 << 2\` للتنفيذ)، تتجمع عشرات الأعلام المنطقية داخل عدد صحيح واحد سريع المعالجة.
- **الفحص والتعديل في دورة واحدة**: الفحص عبر \`&\`، والتفعيل عبر \`|\`، والعكس عبر \`^\`، والإلغاء عبر \`& ~flag\`.

### تطبيق في Live JS Sandbox
جرّب بناء نظام صلاحيات رباعي وإضافة وتبديل إذن معين باستخدام العمليات البتية مباشرة.`
    }
  },
  "sec-ba-interactive": {
    content: {
      en: `### Guided Lab: Proving Boolean Laws & Adder Gates Interactively
Test combinations of boolean inputs \`P\` and \`Q\` directly across \`AND\`, \`OR\`, \`XOR\`, \`NAND\`, and \`Implication (P -> Q)\` inside the **Truth Table Visualizer** below.

**Experiments to Run:**
1. Inspect **\`P -> Q\`**: Confirm implication evaluates \`FALSE\` in ONE single case (\`P = true, Q = false\`); notice \`False -> Anything\` is vacuously \`TRUE\`.
2. Verify **De Morgan's Equivalence**: Toggle \`P\` and \`Q\` and match \`!(P && Q)\` row-by-row with \`!P || !Q\`.
3. Inspect **\`XOR\` Parity**: Observe how \`P XOR Q\` produces the exact \`Sum\` column of single-bit binary addition!`,
      ar: `### المختبر التفاعلي: البوابات المنطقية وجداول الصواب
اختبر مدخلات \`P\` و \`Q\` مباشرة عبر بوابات \`AND\` و \`OR\` و \`XOR\` و \`NAND\` و \`Implication\` في **محاكي جداول الصواب** بالأسفل.

**تجارب مقترحة:**
1. اختبر **الاقتضاء \`P -> Q\`**: تحقق من أنها تخطئ في حالة يتيمة فقط وهي \`P = true\` و \`Q = false\`.
2. أثبت **قانون دي مورغان**: طابق عمود \`!(P && Q)\` سطراً بسطر مع \`!P || !Q\` عبر كل الاحتمالات الأربع.
3. لاحظ بوابة **\`XOR\`**: تخرج \`1\` حصراً عند اختلاف البتّين، وهي نفس معادلة جمع البت المفرد في المعالج.`
    }
  },
  "sec-ba-summary": {
    content: {
      en: `### Binary Arithmetic & Logic Gates Summary
- **Digital Synthesis**: Complex processor math (\`+\`, \`-\`, shifts, overflow checks) composes reliably from elementary \`AND\`, \`OR\`, \`NOT\`, and \`XOR\` gates chained into Half Adders and Full Adders.
- **Unambiguous Overflow Awareness**: Distinguish unsigned Wrap Carry (\`CF\`) from signed Two's Complement sign flip (\`OF\`) so arithmetic boundary checks stay exact.
- **Expressive Bitwise Utilities**: Masks (\`&\`, \`|\`), shifts (\`<<\`, \`>>\`), and XOR swapping/toggling pack state compactly in systems code and competitive contests.

### Hands-On Challenge
Verify in **Live JS Sandbox** why \`(n > 0) && ((n & (n - 1)) === 0)\` cleanly isolates powers of 2 (\`1, 2, 4, 8, ...\`) in \`O(1)\` without loops!`,
      ar: `### خلاصة العمليات الثنائية وبوابات المنطق
- **التصنيع المنطقي**: تتكامل بوابات \`AND\` و \`OR\` و \`XOR\` لتشكيل الجامع النصفي والكامل ووحدة الحساب والمنطق داخل المعالج.
- **الوعي بالتجاوز (Overflow)**: فرّق دائماً بين علم الحمل غير الموقع وعلم تجاوز الإشارة في نظام المتمم الثنائي.
- **القوى البتية العملية**: الأقنعة والإزاحة تنجز مهام الصلاحيات والضغط والمضاعفة بقوى 2 في دورة معالج مفردة.

### التحدي البرمجي
اختبر في **Live JS Sandbox** التعبير \`(n > 0) && ((n & (n - 1)) === 0)\` وتحقق من قدرته الفورية على تمييز قوى العدد 2.`
    }
  },
  "sec-web-code": {
    content: {
      en: `### Inspecting HTTP Request/Response Payloads & Contract Hygiene
Study how clients and REST APIs communicate cleanly using explicit headers, verbs, and status meanings:
- **Safe Header Semantics**: \`Content-Type: application/json\` tells server parsers how to deserialize request bytes, while \`Authorization: Bearer <token>\` carries credentials without embedding sensitive secrets in query strings or URLs (which leak inside browser history & proxy access logs!).
- **Actionable Status Codes**: Map outcomes cleanly - \`200/201\` success, \`400/422\` malformed input validation, \`401\` missing/bad auth, \`403\` insufficient permissions, \`404\` absent resource.

### Sandbox Experiment
Parse mock API error and data JSON objects inside **Live JS Sandbox** checking optional fields safely before rendering.`,
      ar: `### تشريح عقود طلبات HTTP وترويسات الأمان
تأمل العناصر الأساسية في تبادل REST قياسي بين المتصفح والخادم:
- **دلالات الترويسات**: يحدّد \`Content-Type: application/json\` صيغة البيانات، بينما تنقل \`Authorization: Bearer <token>\` رمز المصادقة بعيداً عن رابط URL كي لا يتسرب في سجلات المتصفح أو الموجهات.
- **دقة رموز الاستجابة**: تعكس رموز الحالة نوع النتيجة بدقة: \`200/201\` للنجاح، \`400\` لخطأ المدخلات، \`401\` لنقص المصادقة، \`403\` لرفض الصلاحية، و\`404\` لعدم وجود المورد.

### تجربة المختبر
جرّب تحليل استجابة JSON ناجحة وأخرى حاملة لخطأ منظم بأمان داخل **Live JS Sandbox**.`
    }
  },
  "sec-web-interactive": {
    content: {
      en: `### Guided Lab: Full DNS -> TCP/TLS -> HTTP Request Trace
Walk step-by-step through every encapsulation layer wrapping a web request inside the **Network Packet Visualizer** below.

**Experiments to Run:**
1. Trigger a packet send and inspect how **DNS lookup** resolves the human hostname cleanly into a target IPv4 address *before* opening any socket.
2. Step through the **TCP 3-Way Handshake (\`SYN -> SYN-ACK -> ACK\`)** plus TLS key setup prior to sending your first \`GET /api\` bytes.
3. Observe envelope headers stacking cleanly down sender layers (HTTP -> TCP -> IP -> Ethernet) and unwinding upward at the server!`,
      ar: `### المختبر التفاعلي: رحلة الحزمة الكاملة من DNS إلى HTTP
تتبّع مراحل التغليف والشبكة عملياً خطوة بخطوة داخل **محاكي حزم الشبكة** بالأسفل.

**تجارب مقترحة:**
1. ابدأ إرسال حزمة وراقب مرحلة **استعلام DNS** لتحويل اسم النطاق إلى عنوان IP قبل تأسيس أي اتصال.
2. مرّ على خطوات **مصافحة TCP الثلاثية (\`SYN -> SYN-ACK -> ACK\`)** ثم تأسيس TLS قبل خروج بيانات HTTP الفعلية.
3. لاحظ إضافة رؤوس الطبقات من الأعلى للأسفل عند المرسل وإزالتها عكسياً عند الخادم المستقبل.`
    }
  },
  "sec-web-pitfalls": {
    content: {
      en: `### Web Architecture Pitfalls & Auth Security Traps
Guard every browser-to-API boundary against four widespread mistakes:
- **Confusing Internet vs Web**: The Internet is the physical/IP packet transport fabric (supporting SSH, DNS, SMTP, video streaming); the Web (HTTP + browsers) is strictly one application protocol layered above it.
- **401 vs 403 Mix-up**: Missing, expired, or invalid credentials MUST return \`401 Unauthorized\`; authenticated accounts lacking admin/owner role MUST return \`403 Forbidden\`.
- **Exposed Frontend Secrets & Client-Only Auth**: Anything shipped in client JavaScript bundles is 100% readable in browser DevTools - enforce every secret key, quota, and RBAC permission strictly on the backend!`,
      ar: `### أخطاء شائعة في أساسيات الويب وأمان الاتصالات
احذر أربعة أخطاء متكررة في مشاريع الويب المبتدئة والمتوسطة:
- **الخلط بين الإنترنت والويب**: الإنترنت هو البنية الشبكية التحتية لنقل الحزم (ويشغّل البريد والألعاب وSSH)، أما الويب فهو خدمة المواقع عبر HTTP فوق تلك البنية.
- **الخلط بين 401 و 403**: غياب الهوية أو انتهاء صلاحيتها يرجع \`401 Unauthorized\`، أما وجود مستخدم موثق لكنه يفتقر لصلاحية الدور فيرجع \`403 Forbidden\`.
- **إخفاء الأسرار في الواجهة الأمامية**: كل شيفرة تصل للمتصفح مكشوفة بالكامل في أدوات المطور؛ فلا تضع مفاتيح سرية ولا تعتمد على إخفاء الأزرار في الواجهة كحماية بديلة عن فحص الخادم.`
    }
  },
  "sec-web-summary": {
    content: {
      en: `### Web Architecture Foundations Mastery Checklist
- **Address Lookup**: DNS resolves human domains (\`learncs.app\`) down into routable IP addresses before TCP packets move.
- **Encrypted Client-Server Transport**: HTTPS layers TLS over TCP so headers, session tokens, and payloads remain private and tamper-proof across public routers.
- **Backend Authority**: Treat browser validation strictly as fast UX feedback while keeping real authorization, database constraints, and quota limits enforced on backend APIs.

### Applied DevTools Audit
Open your browser **DevTools -> Network** panel cleanly on any platform view, click an API call, and inspect DNS/TLS handshake duration, Request Method, Status Code, and response headers.`,
      ar: `### ملخص أساسيات الويب وبنية العميل والخادم
- **دليل العناوين DNS**: يترجم أسماء النطاقات إلى عناوين IP قبل بدء تدفق حزم البيانات.
- **النقل الآمن HTTPS**: يحمي الترويسات والكوكيز وبيانات النماذج عبر التشفير والتحقق من هوية الخادم بـ TLS.
- **سيادة الخادم الخلفي**: التحقق في المتصفح لتحسين التجربة فقط، أما الصلاحيات والبيانات فتُحسم حصراً في الخادم.

### تمرين عملي في المتصفح
افتح تبويب **Network** في أدوات المطور، واختر أي طلب API لفحص أزمنة الاتصال ونوع الطلب ورمز الاستجابة وترويسات الحماية.`
    }
  },
  "sec-prog-code": {
    content: {
      en: `### Dissecting the Compilation Anatomy of Your First Program
Walk sequentially through every required line of a minimal executable program:
- **Header Imports (\`#include\` / \`import\`)**: Inform the compiler which type signatures exist in standard libraries (linked subsequently during the Link stage).
- **Entry Point (\`main\`)**: The well-known symbol where the OS kernel's loader jumps right after allocating Stack, Heap, and environment arguments for your process.
- **Exit Code (\`return 0\`)**: Reports clean completion back to calling shells or CI scripts (any non-zero exit code signals a build/step error automatically!).

### Live Experiment
Open **Live JS Sandbox** to tweak inputs, assert conditions cleanly, and compare explicit error outputs vs silent fallback values.`,
      ar: `### تشريح البنية الأساسية لأول برنامج قابل للتنفيذ
مرّ على المكونات الرئيسية التي يعتمد عليها نظام التشغيل والمترجم في أي برنامج:
- **الاستيراد والتضمين**: يعرّف المترجم بتواقيع دوال الإدخال والإخراج والرياضيات المتوفرة في المكتبات القياسية.
- **نقطة الدخول (\`main\`)**: العنوان القياسي الذي تقفز إليه النواة بعد تهيئة المكدس وموارد العملية الجديدة.
- **رمز الخروج (\`0\`)**: يبلّغ الطرفية أو خط البناء بنجاح التنفيذ، بينما يدل أي رقم غير صفري على حدوث خلل.

### تجربة في المختبر
جرّب في **Live JS Sandbox** تعديل المدخلات ومراقبة مخرجات الاختبار وحالات الخطأ.`
    }
  },
  "sec-prog-summary": {
    content: {
      en: `### Source-to-Execution Pipeline Summary
- **End-to-End Execution Path**: Human-readable source -> Tokenizer/Parser AST checks -> Bytecode or native Object compilation -> Linker symbol binding -> OS Loader allocation -> CPU Fetch-Decode-Execute cycles!
- **Toolchain Distinctions**: Compilers build fast native machine binaries upfront; Interpreters/VMs trade slight startup/GC overhead for instant portability and runtime flexibility.
- **Clear Bug Classification**: Separate **Syntax errors** (caught pre-run) from **Runtime crashes** (caught mid-run) and **Logic errors** (valid output, wrong math).

### Hands-On Challenge
Test all three failure categories inside **Live JS Sandbox** intentionally - drop a closing parenthesis, index past bounds, then multiply instead of adding - so you recognize each diagnostic immediately!`,
      ar: `### خلاصة مسار الشيفرة من المحرر إلى المعالج
- **الرحلة المتكاملة**: شيفرة مصدرية -> فحص نحوي ومنطقي -> ترجمة لكائنات أو بايت كود -> ربط المكتبات -> تحميل في الذاكرة وتنفيذ دورات المعالج.
- **المقارنة العملية**: المترجم ينتج شيفرة آلة سريعة قبل التشغيل، والآلات المفسرة تمنح مرونة عبر الأنظمة مع ترجمة لحظية للأجزاء الساخنة.
- **تصنيف الأخطاء الثلاثة**: النحوية تُكتشف قبل البدء، والتشغيلية تُسقط التنفيذ عند الحدود الخطرة، والمنطقية تنتج مخرجات خاطئة دون توقف.

### التحدي التطبيقي
أحدث عمداً خطأً نحوياً ثم خطأً منطقياً في **Live JS Sandbox** وقارن رسالة كل منهما.`
    }
  },
  "sec-var-code": {
    content: {
      en: `### Arithmetic Types, Widening Promotions & Modulo Arithmetic
Notice two high-frequency details directly illustrated in the snippet above:
1. **Evaluation Type Matches Operands First**: Computing \`int * int\` stays 32-bit *before* being stored into a \`long long\` target unless one operand promotes first (\`1LL * a * b\` or explicit \`static_cast<double>\`)!
2. **Modulo Wraparound (\`%\`) & Immutability**: Modulo cleanly wraps cyclic counters (\`idx = (idx + 1) % n\`), clocks (\`seconds % 60\`), and even/odd flags, while marking fixed ratios \`const\` prevents silent drift.

### Sandbox Experiment
Run mixed \`int / int\` vs \`float / int\` tests, cyclic index wraparound, and \`BigInt\` precision limits inside **Live JS Sandbox**.`,
      ar: `### تفاصيل الأنواع الحسابية والترقية وباقي القسمة
انتبه إلى حقيقتين جوهريتين داخل المثال البرمجي أعلاه:
1. **نوع العملية يتحدد قبل الإسناد**: ضرب متغيرين \`int * int\` يُنفذ بحدود 32 بت أولاً وقد يفيض قبل نقله إلى \`long long\`، لذا احمِه بـ \`1LL * a * b\` أو التحويل المسبق.
2. **قوة باقي القسمة \`%\` والثوابت**: يحقق \`%\` التفاف الفهارس الدائرية وتقسيم الساعات والدقائق بأمان، بينما يصون \`const\` القيم الثابتة من التعديل السهو.

### تجربة المختبر
اختبر القسمة الصحيحة مقابل العشرية وحساب باقي القسمة للأرقام السالبة داخل **Live JS Sandbox**.`
    }
  },
  "sec-var-interactive": {
    content: {
      en: `### Guided Lab: Memory Slots, Types & Assignment Mutations
Watch variable declarations allocate typed RAM boxes, update stored state, and lock immutability in the **Variables Visualizer** below.

**Experiments to Run:**
1. Step sequentially through \`int\`, \`double\`, \`bool\`, and \`string\` initializations noticing distinct memory box tags and value formatting.
2. Mutate a \`let\` binding across successive operations and contrast against \`const\` locked invariants.
3. Observe integer division truncation vs exact \`%\` remainder updates across loop counters cleanly.`,
      ar: `### المختبر التفاعلي: خانات الذاكرة وأنواع المتغيرات
شاهد كيف تحجز المتغيرات خلايا ذاكرة بأنواع واضحة وتحدث قيمها في **محاكي المتغيرات** بالأسفل.

**تجارب مقترحة:**
1. مرّ على تعريف الأعداد الصحيحة والعشرية والقيم المنطقية والنصوص مع مراقبة تغير البطاقات.
2. قارن حرية تعديل متغير \`let\` بثبات القيمة المحمية بـ \`const\`.
3. لاحظ بتر الجزء العشري في القسمة الصحيحة مقارنة بناتج باقي القسمة \`%\`.`
    }
  },
  "sec-var-pitfalls": {
    content: {
      en: `### Critical Variable Traps: Overflow, Uninitialized Reads & Truncation
Avoid the three silent numeric bugs that break interviews and financial APIs alike:
- **Uninitialized Stack Variables**: In C/C++, declaring \`int sum;\` without \`= 0\` leaves leftover random stack bytes from previous function calls cleanly corrupting totals unpredictably! Always initialize upfront.
- **32-Bit Intermediate Overflow**: Even when targeting \`long long\`, writing \`int a = 1e5, b = 1e5; long long prod = a * b;\` overflows \`int\` (\`10^10 > 2.14e9\`)! Promote via \`1LL * a * b\`.
- **Float Money Rounding**: Storing dollars/EGP in IEEE-754 \`float\` accumulates fractional cent leaks - stick strictly to integer minor units or fixed Decimal types.`,
      ar: `### فخاخ المتغيرات القاتلة: الفيضان والتهيئة والتقريب
احذر هذه الأخطاء الثلاثة التي تسبب أعطالاً صامتة في الاختبارات والأنظمة المالية:
- **ترك المتغير بلا قيمة ابتدائية**: في C++ ترك \`int sum;\` دون \`= 0\` يجعله يقرأ بقايا عشوائية في الذاكرة فيفسد كل العمليات التالية.
- **الفيضان الوسيط قبل الحفظ**: ضرب \`10^5 * 10^5\` داخل نوع \`int\` يتعدى حد المليارين ويلتف لرقم سالب قبل حفظه؛ اكتب دوماً \`1LL * a * b\`.
- **تخزين الماليات في float**: الكسور العائمة ثنائية الأساس تقرب الأسعار فتضيع أجزاء السنتات عبر آلاف الفواتير؛ خزن المبالغ بالوحدات الصحيحة الصغرى.`
    }
  },
  "sec-var-summary": {
    content: {
      en: `### Variables & Data Types Takeaways
- **Default to Immutability**: Favor \`const\` / \`readonly\` bindings until reassignment is explicitly demanded by stateful loops or accumulators.
- **Respect Bit-Width Ceilings**: Reach immediately for 64-bit integers (\`long long\` / \`int64\`) whenever products or prefix sums can cross \`2 * 10^9\`.
- **Explicit Over Implicit**: Convert numbers explicitly before mixing integer division, strings, or floating tolerances (\`abs(a - b) < 1e-9\`).

### Practice Drill
Given \`totalSeconds = 3665\`, compute exact \`hours\`, \`minutes\`, and \`seconds\` using pure integer division and modulo \`%\` cleanly inside **Live JS Sandbox**.`,
      ar: `### ملخص المتغيرات وأنواع البيانات
- **ابدأ بالثبات دائماً**: اعتمد \`const\` واجعل التعديل استثناءً واضحاً عند اللزوم فقط.
- **راقب سعة 32 بت مقابل 64 بت**: استخدم الأعداد 64-بت متى احتمل تجاوز حاجز المليارين في المجاميع أو الضرب.
- **التحويل الصريح أوضح وأسلم**: لا تعتمد على التحويل الضمني في القسمة أو دمج النصوص مع الأرقام.

### تمرين تطبيقي
حوّل \`3665\` ثانية باستخدام القسمة الصحيحة و\`%\` داخل **Live JS Sandbox** لاستخراج الساعات والدقائق والثواني.`
    }
  },
  "sec-cond-code": {
    content: {
      en: `### Auditing Guard Clauses & Switch Fallthrough Safety
Review why flat guards and explicit \`switch\` termination save debugging hours:
- **Guard Flattening**: Checking failure/rejection boundaries early (\`if (!user) return "Guest";\`) keeps deep business branches shallow and readable at level 0.
- **Switch Fallthrough Hazard**: In C-family languages (C, C++, Java, JS/TS), omitting \`break\` or \`return\` causes execution to silently drop straight into the next \`case\` block! Add explicit \`break\` or return on every case plus an explicit \`default\` guard.

### Live JS Sandbox Task
Swap threshold branches intentionally (\`>= 50\` above \`>= 90\`) inside **Live JS Sandbox** and verify how ordering changes outcomes.`,
      ar: `### مراجعة حراس الخروج المبكر وأمان جمل Switch
تأمّل سببين يجعلان الشيفرة الشرطية نظيفة وآمنة:
- **تسطيح التفرعات (Early Guards)**: فحص شروط الرفض في مستهل الدالة وإخراجها فوراً يزيل الحاجة لتداخل أقواس متعدد الطبقات.
- **فخ السقوط في \`switch\`**: نسيان \`break\` أو \`return\` يجعل التنفيذ ينزلق صامتاً نحو الحالة التالية؛ التزم بإغلاق كل حالة مع معالجة واضحة لحالة \`default\`.

### تمرين في المختبر
جرّب تبديل ترتيب شروط الدرجات في **Live JS Sandbox** لتشهد تأثير القاعدة الترتيبية عملياً.`
    }
  },
  "sec-cond-interactive": {
    content: {
      en: `### Guided Lab: Boolean Gates, Predicates & Short-Circuit Truth Tables
Evaluate combinations of logical inputs \`P\` and \`Q\` directly inside the interactive **Boolean Logic Visualizer** below.

**Experiments to Run:**
1. Test all 4 input pairs across \`P AND Q\` vs \`P OR Q\` vs \`P XOR Q\` noticing exactly when short-circuit evaluation halts early (\`false && Q\` never runs \`Q\`!).
2. Verify **De Morgan's Simplification**: confirm \`!(P && Q)\` matches \`!P || !Q\` identically across every row.
3. Inspect \`P -> Q\` implication behavior to strengthen formal assertion writing.`,
      ar: `### المختبر التفاعلي: جداول المنطق البوليني والتقييم المختصر
اختبر حالات الصواب والخطأ للطرفين \`P\` و \`Q\` داخل **محاكي المنطق الشرطي** بالأسفل.

**تجارب مقترحة:**
1. افحص الحالات الأربع لعوامل \`AND\` و \`OR\` و \`XOR\` ولاحظ متى يوقف التقييم المختصر فحص الطرف الثاني مباشرة.
2. تحقق من تطابق قانوني دي مورغان عبر مقارنة \`!(P && Q)\` مع \`!P || !Q\` في كل صف.
3. جرّب بوابة \`P -> Q\` لربط المنطق الشرطي بكتابة التأكيدات البرمجية.`
    }
  },
  "sec-cond-summary": {
    content: {
      en: `### Branching & Boolean Logic Summary
- **Strict-to-Broad Threshold Order**: Put highest/tightest ranges (\`>= 90\`) ahead of broader buckets (\`>= 50\`) in ordered \`else if\` ladders.
- **Null-Safe Short-Circuiting**: Keep pointer/key validity on the left (\`user && user.isVerified\`) before dereferencing nested properties.
- **Flat Over Nested**: Invert conditions into Early Returns and favor O(1) lookup tables over 12-way branching switches.

### Hands-On Leap-Year Drill
Implement \`isLeapYear(year)\` using short-circuit logic (\`year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)\`) in **Live JS Sandbox** testing \`1900\`, \`2000\`, \`2024\`, and \`2026\`.`,
      ar: `### ملخص الشروط والتفرع المنطقي
- **ترتيب الحدود الصارم**: ابدأ بالشرط الأضيق ثم الأوسع في سلاسل التقييم المتدرجة.
- **أمان التقييم المختصر**: ضع فحص الوجود على اليسار قبل قراءة الخصائص الفرعية لتفادي أخطاء Null.
- **التسطيح وتجنب التداخل**: استبدل الأشجار المتشابكة بحراس الخروج المبكر أو جداول البحث عند تعدد القيم الثابتة.

### تمرين السنة الكبيسة
اكتب دالة فحص السنة الكبيسة في **Live JS Sandbox** واختبرها على السنوات \`1900\` و \`2000\` و \`2024\` و \`2026\`.`
    }
  },
  "sec-loop-code": {
    content: {
      en: `### Tracing Iteration Boundaries, Continue & Early Break
Observe closely how flow jumps differ inside every iteration step:
- **\`continue\`**: Aborts *solely the remaining statements of the current pass*, jumping straight to step update (\`i++\`) and re-checking the continuation predicate.
- **\`break\`**: Exits the *entire innermost loop* immediately once a target condition succeeds, skipping all remaining candidates cleanly.
- **Inclusive vs Exclusive Limits**: Verify \`i < n\` (stops cleanly at index \`n - 1\`) vs \`i <= n\` (visits \`n + 1\` entries, risking buffer overrun!).

### Live JS Sandbox Drill
Trace exact iteration step counts across \`1..20\` with early \`break\` vs \`continue\` filters.`,
      ar: `### تتبّع حدود التكرار والتحكم بـ \`continue\` و \`break\`
ميّز بدقة مسار الانتقال داخل أي حلقة تكرارية:
- **\`continue\`**: تتخطى *بقية الأسطر في اللفة الحالية فقط* ثم تنتقل لتحديث العداد وفحص الشرط للدورة القادمة.
- **\`break\`**: تنهي *الحلقة الداخلية بالكامل فوراً* عند تحقق الهدف وتوفر بقية الخطوات.
- **الحدود الآمنة**: راقب استخدام \`<\` مع \`0..n-1\` في المصفوفات لتجنب القراءة خارج الحدود بمقدار واحد.

### تجربة المختبر
عدّل شرط التصفية وراقب عدد الدورات الفعلي في **Live JS Sandbox**.`
    }
  },
  "sec-loop-interactive": {
    content: {
      en: `### Guided Lab: Stepping Counters, Accumulators & Branch Breaks
Inspect loop initialization, condition tests, body execution, and step increments beat by beat inside the interactive **Loops Visualizer** below.

**Experiments to Run:**
1. Advance step-by-step past the final valid index and confirm the exact boolean condition evaluation that terminates \`for (i = 0; i < n; i++)\`.
2. Switch between \`continue\` skipping an even number vs \`break\` halting early and inspect the accumulator total cleanly.
3. Track loop invariant values before and after every update step.`,
      ar: `### المختبر التفاعلي: تتبع العداد والتراكم وكسر الحلقات
تتبّع خطوات الحلقة الأربع (التهيئة، الفحص، الجسم، التحديث) بصرياً داخل **محاكي الحلقات** بالأسفل.

**تجارب مقترحة:**
1. تقدّم حتى اللحظة الأخيرة ولاحظ فحص الشرط الذي يوقف التكرار بدقة دون تجاوز \`n - 1\`.
2. بدّل بين \`continue\` عند رقم محدد و\`break\` وراقب الفرق في المتغير المجمع.
3. راقب قيمة المجمع التراكمية قبل وبعد كل خطوة لتثبيت مفهوم ثوابت الحلقات.`
    }
  },
  "sec-loop-summary": {
    content: {
      en: `### Iteration & Loops Mastery Checklist
- **Pick the Matching Loop**: Use \`for\` over predictable lengths/ranges; use \`while\` when convergence depends dynamically on state changes (e.g., \`lo <= hi\`).
- **Audit Termination Progress**: Every branch inside a \`while\` body MUST advance closer to termination cleanly so infinite hangs cannot occur.
- **Protect Inner Loop Complexity**: Keep inner \`O(N)\` work (string concatenation loops, \`arr.shift()\`) out of \`O(N)\` outer loops!

### Applied FizzBuzz Check
Implement \`1..20\` FizzBuzz cleanly inside **Live JS Sandbox**, testing divisibility by \`15\` (\`% 15 === 0\`) **before** testing \`3\` or \`5\`.`,
      ar: `### خلاصة الحلقات والتكرار
- **اختيار الصيغة المناسبة**: \`for\` للأطوال المعروفة أو المسح الفهرسي، و\`while\` عند انتظار شرط يتقارب ديناميكياً.
- **ضمان التوقف**: تأكد في كل مسار داخل \`while\` من تغير الحالة باتجاه شرط الخروج منعاً للتعليق اللانهائي.
- **الانتباه للتعقيد المخبأ**: تجنب استدعاء دوال \`O(N)\` مثل الحذف من أول مصفوفة داخل حلقة خارجية.

### تحدي FizzBuzz
طبّق \`1..20\` داخل **Live JS Sandbox** مع الانتباه لفحص القسمة على \`15\` قبل فحص \`3\` و\`5\`.`
    }
  },
  "sec-func-code": {
    content: {
      en: `### Pure Functions vs Reference Mutation Trade-offs
Inspect how calling discipline affects predictability across large modules:
- **Pure Functions**: Output depends *exclusively* on passed inputs and causes *zero mutations* outside the call frame - making unit testing, caching, and refactoring effortless.
- **Reference Mutation Risk**: Passing mutable arrays/objects allows helpers to edit caller state invisibly unless explicitly copied or marked \`const &\` / \`Readonly<>\`.
- **Naming Hygiene**: Never shadow outer variable identifiers with identical local names inside helper blocks!

### Sandbox Experiment
Refactor an impure global-mutating counter inside **Live JS Sandbox** into a deterministic pure function returning an immutable result.`,
      ar: `### مقارنة الدوال النقية بالتعديل عبر المرجع
تأمل كيف تنعكس طريقة كتابة الدوال على قابلية الاختبار وثبات البرامج:
- **الدوال النقية (Pure Functions)**: مخرجاتها تتوقف كلياً على مدخلاتها ولا تعدل متغيرات خارجية، مما يجعل اختبارها وتوقع نتائجها مضموناً دائماً.
- **خطر التعديل الخفي بالمرجع**: تمرير الكائنات والمصفوفات القابلة للتعديل قد يغيّر حالة المستدعي دون أن ينتبه ما لم يُعتمد النسخ أو التقييد للقراءة فقط.
- **تجنب حجب الأسماء**: لا تعرّف متغيراً محلياً بنفس اسم متغير خارجي كي لا يضيع الوضوح.

### تجربة المختبر
أعد كتابة دالة تعدّل متغيراً خارجياً إلى دالة نقية ترجع قيمة جديدة في **Live JS Sandbox**.`
    }
  },
  "sec-func-pitfalls": {
    content: {
      en: `### Common Function Bugs: Variable Shadowing & Hidden Global State
Eliminate two brittle engineering patterns before code reviews flag them:
- **Variable Shadowing Trap**: Re-declaring \`let total = 0;\` inside an inner \`if\` or helper masks the outer \`total\` silently - leaving the outer total unexpectedly untouched at function return! Enable strict linter \`no-shadow\` checks to block this completely.
- **Hidden Shared Mutations**: When a utility alters global arrays or shared DB flags quietly, running two tests in reversed order fails mysteriously! Favor explicit arguments and explicit return objects.
- **Bloated Multi-Duty Functions**: Split 80-line functions mixing validation, calculation, and formatting into cohesive single-purpose helpers.`,
      ar: `### أخطاء شائعة في الدوال: حجب المتغيرات والحالة العامة الخفية
تجنب هذين الخطأين المتكررين اللذين يخلقان أعطالاً صعبة التتبع:
- **فخ حجب المتغير (Variable Shadowing)**: إعادة التصريح باسم متغير خارجي داخل نطاق فرعي يُخفي المتغير الخارجي مؤقتاً، فيظل الخارجي دون تحديث! فعّل فاحص الأسماء لتنبيهك فوراً.
- **الآثار الجانبية غير المعلنة**: تعديل قوائم عامة أو إعدادات مشتركة داخل دالة حسابية يكسر قابلية إعادة الاستخدام ويسبب تذبذب ترتيب الاختبارات. اعتمد المدخلات الصريحة والإرجاع المباشر، وقسّم الدوال الطويلة لوحدات صغيرة واضحة الغرض.`
    }
  },
  "sec-func-summary": {
    content: {
      en: `### Clean Function Design Habits Checklist
- **Small Cohesive Scope**: Keep each function focused on one concrete task with shallow guard returns rather than nested arrow code.
- **Pure Core Preferences**: Separate deterministic math/business validation cleanly from I/O side effects (network calls, console writes, DB inserts).
- **Clear Parameter Direction**: Pass large read-only structures safely (\`const &\` in C++, \`Readonly<T>\` in TS) and return fresh immutable outputs cleanly.

### Hands-On Refactor Exercise
Take any 15-line multi-branch script inside **Live JS Sandbox** and decompose it into two pure, well-named single-purpose helper functions with explicit inputs and outputs.`,
      ar: `### ملخص عادات كتابة الدوال الاحترافية
- **تحديد وظيفة واحدة واضحة**: اجعل كل دالة قصيرة ومركزة مع استخدام الحراس المبكرة لتجنب التداخل.
- **عزل النقاء عن الآثار الجانبية**: افصل الحسابات وقواعد التحقق الصرفة عن عمليات الشبكة وقواعد البيانات.
- **توضيح نية المعاملات**: استعمل مراجع القراءة فقط للكائنات الكبيرة وأرجع النتائج صراحة عبر \`return\`.

### تمرين إعادة الهيكلة
قسّم دالة طويلة داخل **Live JS Sandbox** إلى دالتين نقيتين بأسماء دالة واختبرهما.`
    }
  },
  "sec-sess-fn-pure-closures-recap": {
    content: {
      en: `### Synthesis & Readiness Check: Pure Functions, Side Effects & Closures
Before starting the Session Knowledge Check below, confirm your command over these four mechanics:
1. **Call-Stack Mechanics**: Every call pushes an independent frame holding local parameters and return address; frames pop cleanly upon exit.
2. **Value vs Reference**: Value copies insulate primitives cleanly while shared references expose mutations to callers unless cloned or read-only.
3. **Lexical Closures**: Inner returned functions retain live access to variables from enclosing outer scopes cleanly - enabling factories, counters, and memoized wrappers without exposing global variables.
4. **Pure Reasoning**: Side-effect-free pure functions guarantee identical outputs for identical inputs every single time.`,
      ar: `### مراجعة وتثبيت: الدوال النقية والآثار الجانبية والإغلاق المعجمي
تأكد من إتقان المحاور الأربعة الآتية قبل بدء اختبار الجلسة بالأسفل:
1. **ميكانيكا المكدس**: كل استدعاء يدفع إطاراً مستقلاً بمتغيراته المحلية ثم يتحرر فور العودة.
2. **القيمة مقابل المرجع**: النسخ يحمي الأنواع البسيطة، بينما تمرير المرجع يتيح التعديل المباشر للمتغير الأصلي.
3. **الإغلاق المعجمي (Closures)**: احتفاظ الدالة الداخلية بوصول حي لنطاق الدالة الأم بعد انتهائها لبناء مصانع وعدّادات محمية دون متغيرات عامة.
4. **الدوال النقية**: التنبؤ الحتمي وسهولة الاختبار عند فصل الحساب الصرف عن الآثار الجانبية.`
    }
  },
  "sec-mem-code": {
    content: {
      en: `### Tracing Ownership Safety: RAII vs Manual New/Delete
Examine why manual raw allocations break in subtle execution paths:
- **Early-Return Leak Risk**: If code writes \`int* p = new int[100];\`, hits an unexpected validation \`return;\` or throws an exception before reaching \`delete[] p;\`, those bytes leak permanently until process exit!
- **Deterministic RAII (\`std::unique_ptr\`)**: Wrapping heap allocations inside smart-pointer objects ties cleanup unconditionally to **stack scope destruction** - running cleanup automatically across normal returns AND thrown exceptions!

### Visualizer Activity
Run the **Memory & Heap Visualizer** below to allocate Heap blocks, follow Stack addresses, and spot Dangling Pointers immediately after premature frees.`,
      ar: `### تتبع أمان الملكية: الحماية التلقائية RAII مقابل التخصيص اليدوي
تأمّل لماذا تفشل إدارة الذاكرة اليدوية الصرفة في المسارات المتشعبة:
- **خطر التسرب عند الخروج المبكر**: عند حجز كتلة بـ \`new\` ثم عودة الدالة مبكراً بسبب شرط خطأ قبل السطر \`delete\`، تبقى الذاكرة محجوزة بلا استخدام حتى يُغلق البرنامج!
- **الحماية الحتمية عبر RAII**: تغليف الموارد بمؤشرات ذكية مثل \`unique_ptr\` يربط التحرير بنهاية نطاق الكائن على الـ Stack فيتحرر تلقائياً في كل مسار.

### تجربة المحاكي
شغّل **محاكي الذاكرة والـ Heap** بالأسفل وراقب المؤشرات المعلقة عند التحرير المبكر.`
    }
  },
  "sec-mem-interactive": {
    content: {
      en: `### Guided Lab: Stack Frames, Heap Blocks & Dangling Pointers
Experiment interactively with Stack-to-Heap indirection inside the **Memory & Heap Visualizer** below:

**Experiments to Run:**
1. Click **Allocate Heap** to generate a dynamic memory block and notice the hexadecimal address stored inside the local Stack pointer variable.
2. Click **Mutate *ptr** to modify data in-place through dereferencing cleanly without duplicating bytes across frames.
3. Click **Free Heap** *while keeping the old Stack pointer intact* and observe the **Dangling Pointer warning** highlighting unsafe use-after-free risks!`,
      ar: `### المختبر التفاعلي: إطارات Stack وكتل Heap والمؤشرات المعلقة
تفاعل مباشرة مع عناوين الذاكرة الديناميكية داخل **محاكي الذاكرة وHeap** بالأسفل:

**تجارب مقترحة:**
1. اضغط **حجز في Heap** لملاحظة تخصيص كتلة ديناميكية وحفظ عنوانها الست عشري داخل مؤشر على \`Stack\`.
2. اختر **تعديل عبر \`*ptr\`** لتشهد تغير القيمة الأصلية في الـ Heap مباشرة بدون نسخ.
3. نفّذ **تحرير Heap** وشاهد تحذير **المؤشر المعلق (Dangling Pointer)** حين يبقى المؤشر يشير لعنوان تم إخلاؤه.`
    }
  },
  "sec-mem-summary": {
    content: {
      en: `### Memory Architecture & Debugging Checklist
- **Stack Discipline**: Fast LIFO frames pushed/popped strictly on function call boundaries; zero manual deallocation needed, size bounded (risk: unbounded deep recursion overflow).
- **Heap Flexibility**: Arbitrary lifetime across functions; enforce single clear ownership via RAII (\`unique_ptr\`), smart references, or managed GC.
- **Debugging Rigor**: Never ignore compiler warnings or dangling pointers; pair AddressSanitizer (ASan) cleanly with systematic Stack-Trace inspection.

### Lab Verification Task
Allocate two distinct Heap blocks in the visualizer below, mutate one via \`*ptr\`, free it cleanly, and confirm the Stack pointer highlights the Dangling state immediately.`,
      ar: `### خلاصة إدارة الذاكرة وتنقيح الأخطاء
- **انضباط المكدس (Stack)**: حجز وتفريغ فوري تلقائي مع نطاق الدالة وبحجم محدود.
- **مرونة الكومة (Heap)**: عمر ممتد عبر الدوال ويتطلب ملكية صارمة عبر RAII أو جامع القمامة لمنع التسريب.
- **أدوات الفحص**: اعتمد محللات الذاكرة (ASan / Valgrind) وقراءة تتبّع المكدس لاكتشاف قراءة العناوين المحررة فوراً.

### تمرين المحاكي
احجز كتلتين في محاكي الذاكرة، عدّل إحداهما عبر \`*ptr\` ثم حررها وتأكد من ظهور تنبيه المؤشر المعلق.`
    }
  },
  "sec-arr-code": {
    content: {
      en: `### Tracing 1D Contiguous Memory & Row-Major 2D Scans
Pay attention to hardware performance mechanics inside array loops:
- **Contiguous \`O(1)\` Indexing**: Computing element \`base + i * elemSize\` happens in direct integer offset math because array items pack tightly without pointer hops!
- **Row-Major Spatial Locality**: C/C++, JS, Python, and Java store 2D arrays row-after-row cleanly in linear DRAM. Scanning outer \`row\` -> inner \`col\` lets CPU hardware prefetchers serve sequential 64-byte cache lines smoothly instead of thrashing memory!

### Live JS Sandbox Drill
Benchmark \`push\` (\`O(1)\` amortized) vs \`unshift\` (\`O(N)\` middle shifts) plus \`.join()\` string assembly inside **Live JS Sandbox**.`,
      ar: `### تتبع الذاكرة المتجاورة في المصفوفات 1D والعبور السطري 2D
لاحظ العلاقة المباشرة بين ترتيب التخزين وسرعة التنفيذ الفعلية:
- **الوصول المباشر في \`O(1)\`**: تتحول فهرسة \`arr[i]\` لحساب عنوان بسيط \`base + i * size\` لأن العناصر متلاصقة بلا مؤشرات متفرقة.
- **محلية الكاش في المصفوفة الثنائية (Row-Major)**: تترتب الصفوف تلو بعضها في الذاكرة؛ لذا المرور \`row\` أولاً ثم \`col\` يوافق سطور الكاش ويمنح سرعة مضاعفة.

### تجربة المختبر
قارن كلفة الإضافة للنهاية \`push\` مقابل الإضافة للبداية \`unshift\` داخل **Live JS Sandbox**.`
    }
  },
  "sec-arr-interactive": {
    content: {
      en: `### Guided Lab: Contiguous Bytes, Random Lookup & Shift Overhead
Load custom integer sequences inside the **Array Visualizer** below to inspect address indexing vs shifting directly:

**Experiments to Run:**
1. Query random middle index \`i\` and inspect exact contiguous byte address arithmetic \`base + i * 4\` executing in constant \`O(1)\`!
2. Now insert a value at front index \`0\`: watch EVERY trailing element shift rightward one slot sequentially - demonstrating \`O(N)\` linear cost physically!
3. Run Linear Search for an absent number and contrast against bounded scanning.`,
      ar: `### المختبر التفاعلي: عنونة المصفوفة المتجاورة وتكلفة الإزاحة
أدخل قيماً من اختيارك في **محاكي المصفوفات** بالأسفل لتجربة القراءة والكتابة عملياً:

**تجارب مقترحة:**
1. اطلب قراءة فهرس في المنتصف وشاهد حساب العنوان الفعلي \`base + i * 4\` في خطوة واحدة \`O(1)\`.
2. أدرج عنصراً جديداً عند الفهرس \`0\` وراقب انزياح باقي العناصر يميناً بالكامل لتتضح تكلفة \`O(N)\`.
3. ابحث عن قيمة غير موجودة لمراقبة مسح المصفوفة كاملاً.`
    }
  },
  "sec-arr-summary": {
    content: {
      en: `### Arrays & Matrices Mastery Takeaways
- **Strengths**: Instant \`O(1)\` indexed access, ultra-low byte overhead (no extra next/prev pointers!), and unmatched CPU cache-line locality.
- **Trade-offs**: Inserting/removing at arbitrary index \`0\` or middle shifts up to \`N\` elements (\`O(N)\`). Use dynamic doubling (\`std::vector\`, JS arrays) for \`O(1)\` amortized tail appends.
- **2D Traversal Habit**: Always place \`row\` as outer loop and \`col\` as inner loop on row-major matrices.

### Interactive Lab Task
Load \`[10, 25, 40, 55, 70]\` inside the **Array Visualizer** below, verify direct lookup at index \`3\`, then count how many total element slides happen during insertion at index \`0\`.`,
      ar: `### خلاصة المصفوفات والمصفوفات الثنائية
- **نقاط القوة**: قراءة فورية \`O(1)\` لأي فهرس، وتوفير الذاكرة دون مؤشرات إضافية، وأعلى توافق مع كاش المعالج.
- **الموازنات**: الحذف أو الإدراج في المقدمة أو الوسط يزيح بقية العناصر بكلفة \`O(N)\`، بينما الإضافة في النهاية بمضاعفة السعة هي \`O(1)\` استهلاكياً.
- **العبور السطري**: احرص على كون \`row\` في الحلقة الخارجية و\`col\` في الداخلية.

### مهمة المحاكي
حمّل \`[10, 25, 40, 55, 70]\` في محاكي المصفوفات واحسب الإزاحات الفعلية عند الإدراج في البداية.`
    }
  },
  "sec-arr-pref-mechanics": {
    content: {
      en: `### Mastering Precomputation: 1D Prefix, Difference Arrays & 2D Matrices
Prefix Sums replace repetitive \`O(N)\` inner loops across range queries with instant **\`O(1)\` subtractions**:
1. **Static 1D Range Sums**: Build \`P[i+1] = P[i] + a[i]\` once in \`O(N)\`; any slice \`[L..R]\` answers instantly via \`P[R + 1] - P[L]\`.
2. **Difference Arrays (Batch Range Increments)**: Want to add \`+val\` onto 50,000 ranges \`[L..R]\`? Update ONLY two endpoints \`D[L] += val\` and \`D[R + 1] -= val\` in \`O(1)\` per query, then take ONE final prefix sweep at the end!
3. **2D Rectangle Prefix Sums**: Precompute \`S[r][c] = grid[r-1][c-1] + S[r-1][c] + S[r][c-1] - S[r-1][c-1]\`, retrieving any sub-matrix area cleanly in \`O(1)\` via Inclusion-Exclusion.`,
      ar: `### إتقان الحساب المسبق: المجاميع التراكمية والفرقيات ومصفوفات 2D
تحوّل هذه التقنيات الحلقات الداخلية المكلفة إلى استعلامات فورية في **\`O(1)\`**:
1. **استعلامات النطاق الثابتة**: نبني مصفوفة المجموع التراكمي \`P\` مرة واحدة بـ \`O(N)\` ثم يُجاب أي مجال \`[L..R]\` عبر \`P[R + 1] - P[L]\`.
2. **مصفوفة الفروقات (Difference Array)**: لإضافة قيمة على مجال \`[L..R]\` لآلاف الطلبات، نحدّث نقطتين فقط \`D[L] += val\` و\`D[R + 1] -= val\` في \`O(1)\` ثم نجمعها تراكمياً مرة أخيرة!
3. **مجموع المستطيلات في 2D**: تطبيق مبدأ التضمين والإقصاء يجيب مجموع أي مستطيل داخل شبكة في أربع عمليات جمع وطرح فحسب.`
    }
  },
  "sec-arr-pref-code": {
    content: {
      en: `### Guarding Boundaries Inside Prefix & Difference Templates
Pay close attention to three engineering nuances in the code template above:
- **Zero-Indexed Paddings (\`n + 1\` / \`n + 2\`)**: Allocate \`P\` with length \`n + 1\` starting with \`P[0] = 0\` so queries starting at \`L = 0\` never touch negative index \`-1\`! Allocate \`diff\` with \`n + 2\` slots so updating \`r + 1\` on \`r == n - 1\` never overruns!
- **64-Bit Accumulators**: Summing \`10^5\` values near \`10^9\` easily reaches \`10^{14}\`, overflowing 32-bit ints silently - always accumulate prefixes in \`long long\`!

### Sandbox Exercise
Code both a 1-based prefix table and multi-interval difference simulator cleanly inside **Live JS Sandbox**.`,
      ar: `### حماية الفهارس في قوالب المجاميع والفروقات
انتبه إلى ثلاث نقاط عملية تمنع أخطاء الحدود في المسابقات والمشاريع:
- **تخصيص هامش الحماية (\`n + 1\` / \`n + 2\`)**: اجعل \`P[0] = 0\` بطول \`n + 1\` حتى لا تقرأ \`P[-1]\` عند الاستعلام من البداية؛ واحجز لمصفوفة الفروق \`n + 2\` لمنع تجاوز الحد عند \`r + 1\`.
- **أعداد 64 بت**: تراكم المجاميع يتخطى ملياري 32 بت بسرعة في المسائل؛ استخدم \`long long\` للمجاميع التراكمية دوماً.

### تمرين المختبر
اكتب نموذج تحديث فترات بمصفوفة الفروقات ثم استعد المصفوفة النهائية داخل **Live JS Sandbox**.`
    }
  },
  "sec-arr-pref-interactive": {
    content: {
      en: `### Guided Lab: Verifying Contiguous Memory Layouts For Prefix Tables
Inspect contiguous array slots and shifts directly in the **Array Visualizer** below while connecting memory layout to precomputation:

**Experiments to Run:**
1. Access any contiguous index directly and observe \`O(1)\` offset addressing - the exact mechanism empowering \`P[R + 1] - P[L]\` instant arithmetic.
2. Contrast front insertions (\`O(N)\` shifts) against immutable static read workloads where prefix arrays excel without rebuilding.
3. Verify zero-indexed offset calculations cleanly across boundary items.`,
      ar: `### المختبر التفاعلي: ربط تجاور الذاكرة باستعلامات المجاميع السريعة
شغّل **محاكي المصفوفات** بالأسفل وتأمل الأساس الفيزيائي لسرعة الجداول المسبقة:

**تجارب مقترحة:**
1. اختبر الوصول المباشر لأي فهرس لتدرك سبب ثبات زمن \`P[R + 1] - P[L]\` في \`O(1)\`.
2. قارن ذلك بكلفة الإدراج الوسطي \`O(N)\` لتفهم لماذا تصلح المجاميع التراكمية للبيانات الثابتة، بينما تلزم أشجار القطع عند تداخل التعديلات الحية.
3. تحقق من ضبط حدود البداية والنهاية دون انزياح.`
    }
  },
  "sec-arr-pref-summary": {
    content: {
      en: `### Prefix Sums & Difference Patterns Summary
- **Static Read Optimization**: Build once in \`O(N)\` -> answer arbitrarily many range sums in exact \`O(1)\`.
- **Offline Batch Writes**: Accumulate interval updates via Difference Array endpoints \`+val / -val\` before sweeping once.
- **Upgrade Decision Rule**: If point updates interleave *live* between range queries, upgrade to a **Fenwick Tree (BIT)** or **Segment Tree** (\`O(log N)\` each)!

### Hand Simulation Drill
On an initially zero 6-slot array \`[0..5]\`, trace \`add(1..4, +5)\` then \`add(2..5, +3)\` strictly on \`diff\` indices first, then sweep left-to-right to verify \`[0, 5, 8, 8, 8, 3]\`!`,
      ar: `### ملخص أنماط المجاميع التراكمية ومصفوفات الفروقات
- **قراءات النطاق الثابتة**: بناء خطي \`O(N)\` يمنحك استعلامات فورية لا نهائية بـ \`O(1)\`.
- **تحديثات الفترات الدفعية**: عدّل الطرفين فقط في مصفوفة الفروق وأجرِ تجميعاً نهائياً واحداً.
- **متى ننتقل لشجرة القطع؟** إذا تداخلت تعديلات حية وسط الاستعلامات نستخدم شجرة فينويك أو Segment Tree بزمن \`O(log N)\`.

### تدريب يدوي سريع
نفّذ \`+5\` على \`[1..4]\` ثم \`+3\` على \`[2..5]\` فوق مصفوفة أصفار بطول 6 عبر الفروقات وتأكد من الناتج \`[0, 5, 8, 8, 8, 3]\`.`
    }
  },
  "sec-rec-code": {
    content: {
      en: `### Tracing Backtracking: Choose -> Explore -> Un-Choose
Inspect every recursive transition inside the subsets template above cleanly:
- **Binary Branching Tree**: At element \`i\`, recursing once *without* pushing \`a[i]\` and once *with* pushing \`a[i]\` covers all \`2^N\` combinations cleanly without duplicating vectors needlessly!
- **Critical Cleanup (\`.pop()\`)**: Notice how removing the appended item immediately after returning from the second call restores \`path\` identically for sibling branches - the essence of Backtracking!

### Visualizer Activity
Run recursive combinations inside **Live JS Sandbox**, then launch the **Call Stack Visualizer** below to trace stacked activation frames upward and downward.`,
      ar: `### تتبع التراجع المنهجي (Choose -> Explore -> Un-Choose)
تأمّل آلية شجرة الاختيارات داخل قالب توليد المجموعات أعلاه:
- **شجرة القرار الثنائية**: عند كل عنصر \`i\` نستكشف فرع التخطي وفرع الأخذ؛ فينتج لدينا كامل الـ \`2^N\` مجموعة فرعية بوضوح.
- **التنظيف عند العودة (\`.pop()\`)**: إزالة العنصر المضاف فور عودة الاستدعاء تعيد المصفوفة لحالتها الأصلية قبل الانتقال لفرع آخر دون نسخ مصفوفات مكلفة.

### نشاط تطبيقي
جرّب تنفيذ التوليد في **Live JS Sandbox** ثم تتبّع إطارات النداء في **محاكي المكدس** بالأسفل.`
    }
  },
  "sec-rec-interactive": {
    content: {
      en: `### Guided Lab: Call Stack Push Depth & Return Unwinding
Step forward and backward through live recursive frames using the **Recursion Visualizer** below:

**Experiments to Run:**
1. Enter \`n = 4\` or \`n = 5\` and count active waiting frames stacked dynamically atop one another before hitting \`Base Case (1)\`.
2. Notice each suspended parent frame freezes its exact local parameter \`n\` cleanly while waiting for child completion!
3. Watch popped return values propagate upward multiplying back to the caller, linking recursion height directly to **\`O(N)\` Auxiliary Call-Stack Space**.`,
      ar: `### المختبر التفاعلي: عمق مكدس الاستدعاءات والعودة صعوداً
تحكم بخطوات الاستدعاء العودي داخل **محاكي العودية** بالأسفل لتشاهد ما يحدث في الذاكرة فعلياً:

**تجارب مقترحة:**
1. جرّب القيمة \`n = 4\` أو \`5\` ولاحظ تكدس الإطارات المعلقة حتى الوصول لحالة الأساس \`Base Case\`.
2. انتبه لاحتفاظ كل إطار بقيمة متغيره \`n\` مستقلة أثناء انتظار عودة الاستدعاء الابن.
3. شاهد تصفية الإطارات صعوداً وتضارب القيم الراجعة؛ لتربط عمق الشجرة بتعقيد الذاكرة المساعدة \`O(N)\`.`
    }
  },
  "sec-rec-pitfalls": {
    content: {
      en: `### Common Recursion & Backtracking Failure Modes
Protect programs from three devastating recursive failures:
- **Missing or Unreachable Base Case**: If parameters fail to step cleanly toward stopping condition (\`f(n)\` calling \`f(n)\` instead of \`f(n - 1)\`, or negative inputs crossing \`== 0\`), the Call Stack overflows in milliseconds! Always guard with \`<= 0\` rather than \`== 0\` where safe.
- **High-Depth Chain Stack Overflow**: Even clean recursive DFS across a straight chain of \`100,000\` graph nodes exhausts typical 1-8 MB OS thread stacks cleanly -> switch deep graphs to explicit iterative stacks!
- **Redundant Repeated Calls**: Uncached \`fib(n-1) + fib(n-2)\` balloons to \`O(2^N)\`; add Memoization DP immediately when overlapping subproblems appear.`,
      ar: `### أخطاء العودية القاتلة: انفجار المكدس وتكرار الحساب
تجنب هذه الأخطاء الثلاثة الشائعة عند كتابة الدوال العودية:
- **غياب أو تعذر الوصول لحالة الأساس**: تأكد من اقتراب المعامل خطوة بخطوة نحو \`Base Case\` واستعمل \`<= 0\` بدل \`== 0\` متى أمكن.
- **انهيار المكدس في السلاسل العميقة**: استدعاء عودي بعمق 100 ألف عقدة في رسم بياني قد يتجاوز سعة مكدس الخيط في النظام؛ حوّله حينها لحل تكراري بمكدس يدوي صريح.
- **العمل المكرر الأسي**: حساب \`fib(n-1) + fib(n-2)\` دون حفظ النتائج يعيد حل نفس الحالات ملايين المرات؛ أضف Memoization فوراً.`
    }
  },
  "sec-rec-summary": {
    content: {
      en: `### Recursion & Backtracking Takeaways
- **Base + Progress**: Guarantee EVERY recursive code branch stops cleanly at base conditions and strictly reduces remaining problem size each step.
- **Hidden Stack Space**: Remember depth \`D\` consumes \`O(D)\` stack memory even when allocating zero arrays explicitly!
- **Backtracking Discipline**: Follow **Choose -> Recurse -> Undo (\`.pop()\`)** cleanly, pruning hopeless invalid branches early before exploding state counts.

### Visualizer Check
Run \`fact(5)\` inside the **Recursion Visualizer** below and trace how frames pause sequentially waiting on child results before multiplying upward.`,
      ar: `### خلاصة العودية والتراجع
- **حالة الأساس + التقدم الحتمي**: لا تترك مساراً عودياً إلا وهو يقترب حتماً من شرط التوقف.
- **مساحة المكدس غير المرئية**: عمق العودية يستهلك ذاكرة \`O(D)\` في مكدس النداءات حتى مع غياب أي مصفوفات إضافية.
- **قاعدة التراجع**: نفّذ الخطوات الثلاث بانتظام (**اختر -> استكشف -> تراجع**) مع تقليم المسارات العقيمة مبكراً.

### تمرين المحاكي
نفّذ \`fact(5)\` داخل **محاكي العودية** وتتبّع انتظار الإطارات حتى عودة النتيجة.`
    }
  },
  "sec-oop-enc-mechanics": {
    content: {
      en: `### How Encapsulation Protects Domain Invariants End-to-End
True Encapsulation bundles private fields alongside behavior methods enforcing domain laws cleanly at every transition:
1. **Class vs Independent Instances**: A \`class\` acts purely as a structural schema and method template; invoking \`new BankAccount(...)\` allocates isolated memory fields per object instance.
2. **Valid-At-Birth Constructors**: Validate initial balances, emails, or bounds *inside the constructor* so half-initialized illegal objects can never exist anywhere in RAM!
3. **Controlled State Transitions**: Marking \`private balance\` forces callers through validated methods (\`withdraw(amount)\`) rather than arbitrary external overwrites (\`account.balance = -500\`), protecting business integrity continuously across every caller.`,
      ar: `### كيف يحمي التغليف اتساق الكائن في كل الحالات؟
التغليف الصحيح ليس مجرد إخفاء حقول، بل فرض قواعد العمل من لحظة إنشاء الكائن:
1. **الفئة مقابل الكائن الحي**: الفئة \`Class\` مجرد مخطط وقالب، وكل \`Object\` يحجز بياناته الخاصة مستقلة في الذاكرة.
2. **سلامة البداية عبر المُنشئ (Constructor)**: التحقق من المدخلات عند البناء يمنع ولادة أي كائن في حالة مكسورة أو ناقصة.
3. **حماية القواعد بالدوَّال**: وضع \`private\` على الرصيد يُلزم المستدعي بالمرور عبر \`withdraw(amount)\` التي تفحص كون المبلغ موجباً وكافياً قبل التعديل، فتستحيل الحالات المستحيلة.`
    }
  },
  "sec-unit-oop-classes-encapsulation-viz": {
    content: {
      en: `### Guided Lab: Classes, Constructors & Encapsulated Dispatch
Use the interactive **OOP Dispatch Visualizer** below to inspect class contracts, instance object identities, and method invocation flow cleanly:

**Experiments to Run:**
1. Inspect how concrete instances encapsulate separate private state fields while sharing class method implementations.
2. Step through calling encapsulated behaviors across object references and confirm invalid direct mutations are shielded behind contracts.
3. Compare constructor initialization rules across distinct class instances.`,
      ar: `### المختبر التفاعلي: الفئات والمُنشئات والتغليف وحماية البيانات
استكشف آلية إنشاء الكائنات وعمل الدوال المحمية داخل **محاكي التوجيه المتعدد OOP** بالأسفل:

**تجارب مقترحة:**
1. راقب استقلال حقول البيانات الخاصة داخل كل كائن \`Object\` مع اشتراكها في هيكل الفئة.
2. تتبّع استدعاء الدوال العامة المحمية بدلاً من تعديل الحقول الداخلية من الخارج.
3. قارن تهيئة المُنشئات بين الكائنات المشتقة المختلفة.`
    }
  },
  "sec-oop-enc-code": {
    content: {
      en: `### Auditing Encapsulated Account Validation Methods
Examine why centralizing domain checks cleanly inside \`BankAccount\` beats validating balances scattered across 12 UI/API callers:
- **Single Source of Truth**: Throwing an explicit domain error when \`amount <= 0\` or \`amount > this.balance\` guarantees *not one single caller* can overdraw an account accidentally.
- **No Raw Setter Leaks**: Providing domain-named verbs (\`deposit()\`, \`withdraw()\`) preserves audit semantics instead of dumb \`setBalance(x)\` bypasses.

### Live Sandbox Exercise
Create an encapsulated \`Wallet\` class inside **Live JS Sandbox** supporting \`topUp\`, \`spend\`, and read-only \`getHistory()\` copies, verifying negative amounts throw cleanly.`,
      ar: `### تتبع حماية القواعد داخل فئة \`BankAccount\`
تأمل الفائدة الهندسية من حصر فحوصات الرصيد داخل دوال الفئة ذاتها بدلاً من بعثرتها في 12 موضعاً بالبرنامج:
- **مصدر حقيقة وحيد**: رفض المبالغ السالبة أو المتجاوزة للرصيد داخل \`withdraw\` يحمي الاتساق مهما تعددت الشاشات المستدعية.
- **أفعال دلالية واضحة**: استبدال دوال \`setBalance\` العمياء بدوال معبّرة مثل \`deposit\` و \`withdraw\` يحفظ قواعد التدقيق ومنطق العمل.

### تمرين المختبر
ابنِ فئة \`Wallet\` في **Live JS Sandbox** تمنع السحب الزائد وترجع نسخة آمنة من سجل العمليات.`
    }
  },
  "sec-oop-enc-pitfalls": {
    content: {
      en: `### Critical OOP Encapsulation Smells: Anemic Models & Leaked Lists
Spot and eliminate two sneaky design anti-patterns common in real codebases:
- **Anemic Getters/Setters Anti-Pattern**: Mechanically adding public \`getField()\` and \`setField()\` for every private variable yields *zero encapsulation* - external callers mutate object internals arbitrarily just like raw global structs! Expose meaningful domain behaviors instead.
- **Leaking Mutable Collections**: Returning \`return this.items;\` directly hands callers a live pointer to modify \`items.push()\` or \`.clear()\` secretly behind your invariants! Return readonly wrappers (\`ReadonlyArray\`, \`IReadOnlyList\`) or defensive shallow copies (\`[...this.items]\`).`,
      ar: `### أخطاء شائعة تكسر التغليف: النماذج المجوفة وتسريب القوائم
احذر هذين النمطين اللذين يفرغان التغليف من مضمونه:
- **فخ Getters/Setters لكل حقل (Anemic Model)**: إضافة \`get/set\` لكل متغير خاص تسمح لأي كود خارجي بكسر القواعد وتعيد خطورة المتغيرات العامة؛ صمّم دوالاً تمثّل أفعالاً حقيقية تفحص الشروط.
- **إرجاع المصفوفات القابلة للتعديل مباشرة**: كتابة \`return this.items\` تسلم المستدعي مرجع القائمة الأصلي فيمكنه مسحها بـ \`.clear()\` متجاوزاً قيود الكائن! أعد دائماً نسخة من المصفوفة أو واجهة للقراءة فقط.`
    }
  },
  "sec-oop-classes-encapsulation-summary": {
    content: {
      en: `### Classes, Constructors & Encapsulation Mastery Checklist
- **Blueprint vs Instance**: Keep class schema clean and give each created object private independent state invariants.
- **Fail Fast on Construction**: Validate required fields and ranges cleanly inside constructors before objects enter use.
- **Defend Boundaries**: Wrap internal mutable state collections in readonly copies and replace raw public setters with cohesive invariant-enforcing domain methods.

### Hands-On Design Exercise
Model a \`CourseProgress\` class cleanly inside **Live JS Sandbox** ensuring \`0 <= completedSections <= totalSections\` holds permanently across any method calls.`,
      ar: `### خلاصة الفئات والمُنشئات والتغليف
- **القالب والكائن**: افصل تصميم الفئة العام عن الحالة الخاصة بكل نسخة حية في الذاكرة.
- **الولادة السليمة**: افحص المدخلات في المُنشئ لرفض أي قيم مستحيلة منذ البداية.
- **الدفاع عن الحدود**: لا تُسلم قوائم داخلية قابلة للتعديل، وعوّض \`Setters\` المفتوحة بدوال عمل تحمي القواعد.

### تمرين التصميم
اكتب فئة \`CourseProgress\` في **Live JS Sandbox** تحفظ بقاء \`0 <= completed <= total\` في جميع الظروف.`
    }
  },
  "sec-oop-poly-code": {
    content: {
      en: `### Inspecting Runtime Polymorphism Without Brittle Type Switches
Look closely at how pure interface polymorphism keeps core algorithms open for extension while closed for modification:
- **Explicit Override Protection**: Using C++ \`override\` (or C# \`override\`) lets the compiler catch accidental parameter signature typos immediately rather than creating silent unrelated overloads!
- **Eliminating Switch Creep**: Looping over \`INotifier[]\` calling \`.send()\` handles Email, SMS, WhatsApp, and Push cleanly with zero \`if (kind === 'email')\` clutter.

### Live Lab Activity
Experiment directly in **Live JS Sandbox** adding a new channel strategy, then launch the **OOP Dispatch Visualizer** below to witness virtual table resolution visually.`,
      ar: `### تتبّع تعدد الأشكال وقت التشغيل وتجنب سلاسل \`if\`
تأمّل كيف تحقق الواجهات مبدأ الانفتاح للتوسع والانغلاق أمام التعديل (Open/Closed):
- **أمان كلمة \`override\`**: تتيح للمترجم كشف أي خطأ في اسم أو معاملات الدالة الموروثة بدلاً من إنشاء دالة جديدة بالخطأ.
- **القضاء على التفرع النمطي**: تمرير مصفوفة واجهات \`INotifier[]\` واستدعاء \`.send()\` يدعم إضافة قنوات جديدة بلا تعديل في دالة الإرسال.

### نشاط تطبيقي
جرّب إضافة قناة جديدة في **Live JS Sandbox** ثم عاين مسار التنفيذ داخل **محاكي VTable** بالأسفل.`
    }
  },
  "sec-oop-interactive": {
    content: {
      en: `### Guided Lab: Tracing Dynamic Vtable Method Dispatch Live
Inspect how object references typed strictly as an abstract base contract resolve method calls dynamically at runtime using the **OOP Dispatch Visualizer** below.

**Experiments to Run:**
1. Swap between distinct concrete subclass objects held behind the shared base interface variable.
2. Step through invoking \`.render()\` / \`.dispatch()\` and follow the \`vptr -> vtable\` jump straight to the matching concrete override cleanly!
3. Compare static non-virtual method binding against dynamic runtime virtual dispatch.`,
      ar: `### المختبر التفاعلي: تتبّع جدول الدوال الافتراضية \`VTable\`
شاهد كيف توجّه لغة البرمجة النداء وقت التشغيل نحو التنفيذ الفعلي للفئة الابنة داخل **محاكي VTable** بالأسفل.

**تجارب مقترحة:**
1. اختر أنواعاً مشتقة مختلفة مخزنة خلف نفس مرجع الواجهة أو الفئة الأساسية.
2. تتبّع استدعاء الدالة الافتراضية عبر مؤشر الكائن \`vptr\` وصولاً إلى جدول \`vtable\` للفئة الفعلية.
3. قارن بين الربط الساكن أثناء الترجمة والربط الديناميكي وقت التشغيل.`
    }
  },
  "sec-oop-poly-summary": {
    content: {
      en: `### Inheritance, Contracts & Polymorphism Takeaways
- **Program to Contracts**: Hold clean narrow interfaces (\`PaymentGateway\`, \`Logger\`) in core services so implementations swap cleanly without rewriting logic.
- **Guard Signatures**: Always annotate \`override\` where supported and favor shallow composition hierarchies over fragile multi-layer inheritance.
- **Avoid Leaky Subclasses**: Honor base behavioral contracts (LSP) cleanly across every subtype.

### Applied Refactoring Drill
Extend an existing array of polymorphic handlers inside **Live JS Sandbox** with a brand-new concrete strategy class while keeping the loop itself completely untouched.`,
      ar: `### ملخص الوراثة والعقود وتعدد الأشكال
- **الاعتماد على الواجهات**: خزّن العقود المجردة في منطق العمل لكي تتغير التفاصيل التنفيذية بسهولة دون مساس بالجوهر.
- **حماية التواقيع**: التزم بـ \`override\` وفضّل التركيب والشجرات الضحلة على الوراثة العميقة الهشة.
- **احترام عقد الأساس**: حافظ على سلوك الفئة الأب وفق مبدأ ليسكوف عند إنشاء أي صنف ابن.

### تمرين تطبيقي
أضف استراتيجية دفع أو إشعار جديدة داخل **Live JS Sandbox** وشغّل حلقة المعالجة دون تعديل سطر واحد فيها.`
    }
  },
  "sec-dm-log-mechanics": {
    content: {
      en: `### Mastering Propositional Identities, Contrapositives & Quantifier Negation
Discrete Boolean logic anchors \`WHERE\` SQL filters, compiler dead-code passes, and formal proofs:
1. **Implication vs Converse vs Contrapositive**: \`P -> Q\` equals \`!P || Q\`. Crucially, its **Contrapositive (\`!Q -> !P\`) ALWAYS matches \`P -> Q\` identically** ("Every square is a rectangle <=> non-rectangles are non-squares!"), whereas the Converse (\`Q -> P\`) does NOT!
2. **De Morgan Simplification**: Push negation inward by flipping operators: \`!(P && Q) <=> !P || !Q\` and \`!(P || Q) <=> !P && !Q\`.
3. **Quantifier Flip**: Negating universal assertions requires strictly **ONE counterexample** (\`!All(P(x)) <=> Exists(!P(x))\`), while negating existential claims forces universal negation (\`!Exists(P(x)) <=> All(!P(x))\`).`,
      ar: `### إتقان المنطق الرياضي والمعكوس المضاد ونفي المكممات
يحكم المنطق الرياضي كتابة شروط قواعد البيانات وتحسينات المترجمات والبراهين:
1. **الاقتضاء وعكسه ومعكوسه المضاد**: تكافئ العبارة \`P -> Q\` تماماً معكوسها المضاد **\`!Q -> !P\`**؛ فإذا صحت الأولى صحت الثانية حتماً، بعكس العكس \`Q -> P\` الذي قد يخطئ.
2. **تبسيط دي مورغان**: توزيع النفي يقلب علامة \`&&\` إلى \`||\` وبالعكس مع نفي كل طرف.
3. **نفي المكممات**: نفي تعميم ("لكل العناصر يتحقق الشرط") يكفي فيه مثال مضاد واحد ("يوجد عنصر واحد لا يحقق الشرط")، ونفي الوجود يعمّمه على الجميع بالنفي.`
    }
  },
  "sec-dm-log-code": {
    content: {
      en: `### Applying De Morgan's Equivalence in Real Conditionals
Readability climbs noticeably the moment you eliminate confusing wrapped outer negations:
- Before: \`if (!(user.isVerified && user.age >= 18))\` forces the brain to compute the inner AND before flipping it!
- After (De Morgan): \`if (!user.isVerified || user.age < 18)\` exposes each individual failure guard cleanly at a glance - *unverified OR underage -> reject!*

### Live JS Sandbox Drill
Enumerate all \`(true/false, true/false)\` inputs inside **Live JS Sandbox** verifying row-by-row parity between outer negations and De Morgan rewrites.`,
      ar: `### توظيف قوانين دي مورغان لتوضيح الشروط البرمجية
يتضاعف وضوح القراءة بمجرد فك النفي المغلف لتعبيرات مركبة:
- الصيغة المربكة: \`if (!(user.isVerified && user.age >= 18))\` تضطر القارئ لفهم النتيجة ثم عكسها.
- بعد دي مورغان: \`if (!user.isVerified || user.age < 18)\` توضح فوراً أسباب الرفض المنفصلة (غير موثق أو دون 18).

### تجربة المختبر
اختبر الحالات الأربع للمدخلين المنطقيين وتأكد من تطابق النتائج 100% داخل **Live JS Sandbox**.`
    }
  },
  "sec-dm-log-interactive": {
    content: {
      en: `### Guided Lab: Propositional Gates & Implication Truth Rows
Evaluate boolean formulas across every combination of \`P\` and \`Q\` directly in the **Truth Table Visualizer** below.

**Experiments to Run:**
1. Verify why \`P -> Q\` outputs \`FALSE\` strictly when \`P = true\` and \`Q = false\` (a broken promise!).
2. Confirm step-by-step row equivalence between \`!(P && Q)\` and \`!P || !Q\` across all 4 combinations.
3. Inspect \`XOR\` vs Equivalence (\`<->\`) truth rows cleanly.`,
      ar: `### المختبر التفاعلي: جداول الصواب وبوابات المنطق
جرّب تركيبات المدخلين \`P\` و \`Q\` مباشرة داخل **محاكي جداول الصواب** بالأسفل.

**تجارب مقترحة:**
1. تأكد أن عبارة الاقتضاء \`P -> Q\` تكون خاطئة حصراً في حالة الوعد المكسور (\`P = true, Q = false\`).
2. طابق جميع الصفوف الأربعة بين \`!(P && Q)\` و\`!P || !Q\` لتحقيق قانون دي مورغان.
3. قارن جدول بوابة \`XOR\` بجدول التكافؤ المزدوج \`<->\`.`
    }
  },
  "sec-dm-log-pitfalls": {
    content: {
      en: `### Avoiding Classic Logical Reasoning & Negation Mistakes
Guard proofs, API validations, and SQL clauses against three frequent reasoning traps:
- **Confusing Implication with Converse**: Knowing *"If user is Admin -> can edit docs"* NEVER implies *"If user can edit docs -> user is Admin"* (normal authors edit docs too!). Only Contrapositive (*"If cannot edit docs -> NOT Admin"*) stays logically guaranteed!
- **Vacuous Truth**: \`False -> Anything\` is always \`True\` mathematically ("Every unicorn in this empty room is blue" passes cleanly because 0 unicorns fail it!).
- **Botched Existential Negation**: Opposite of \`Exists x P(x)\` is \`For all x !P(x)\`, NEVER \`Exists x !P(x)\`!`,
      ar: `### مغالطات شائعة في الاستدلال المنطقي ونفي العبارات
احذر ثلاث مغالطات تقع بكثرة في البراهين الرياضية وكتابة الشروط:
- **الخلط بين الاقتضاء وعكسه**: صحة "إن كان المستخدم مديراً فيسمح له بالتعديل" لا تعني أبداً "إن سُمح له بالتعديل فهو مدير"! الصحيح حتماً هو المعكوس المضاد فقط ("إن لم يُسمح له بالتعديل فليس مديراً").
- **الصدق الخالي (Vacuous Truth)**: أي عبارة \`False -> Anything\` تعد صائبة منطقياً، تماماً كقولك "كل العناصر في مصفوفة فارغة موجبة".
- **الخطأ في نفي الوجود**: نفي "يوجد طالب راسب" هو "كل الطلاب ناجحون"، وليس "يوجد طالب غير راسب"!`
    }
  },
  "sec-dm-propositional-logic-summary": {
    content: {
      en: `### Propositional Logic & Boolean Algebra Mastery Checklist
- **Truth Tables & Equivalences**: Translate complex rules into \`∧\`, \`∨\`, \`->\`, and verify \`(P -> Q) === (!P || Q) === (!Q -> !P)\`.
- **Clean Negations**: Push NOT signs cleanly over compound AND/OR predicates and flip quantifiers (\`∀ <-> ∃\`) accurately.
- **Inference Rules**: Spot valid deduction (*Modus Ponens*, *Modus Tollens*) while rejecting converse/inverse fallacies.

### Interactive Logic Visualizer Audit
Open the **Boolean Truth Table Visualizer** below and confirm \`P -> Q\`, \`!P || Q\`, and \`!Q -> !P\` match across every single input row.`,
      ar: `### خلاصة المنطق والجبر البوليني والمكممات
- **جداول الصواب والتكافؤ**: حوّل العبارات المركبة لعوامل منطقية بسيطة وتحقق من تطابق الاقتضاء مع معكوسه المضاد.
- **النفي الدقيق**: طبّق دي مورغان وتبديل المكممات الكلية والجزئية بانتظام.
- **الاستدلال السليم**: ميّز الحجج الصحيحة (*Modus Ponens / Tollens*) عن مغالطات العكس.

### تمرين المحاكي
افتح **محاكي جداول الصواب** بالأسفل وطابق صفوف \`P -> Q\` و\`!P || Q\` و\`!Q -> !P\`.`
    }
  },
  "sec-dm-set-code": {
    content: {
      en: `### Enumerating Power Sets Deterministically With Bitmasks
Inspect how a simple \`int\` integer models an entire mathematical subset cleanly:
- Each binary bit \`0..n-1\` acts as an inclusion boolean for element \`k\`. Running \`mask\` sequentially from \`0\` through \`(1 << n) - 1\` enumerates all \`2^n\` Power Set members systematically!
- Checking membership via \`(mask >> j) & 1\` executes in constant bit arithmetic without recursive vector copying when \`n <= 20\`.

### Sandbox Task
Translate the bitmask generator directly into **Live JS Sandbox** to list every subset of \`['A', 'B', 'C']\` cleanly and count \`8\` total subsets!`,
      ar: `### توليد مجموعة القوى P(A) عبر الأقنعة الثنائية (Bitmasks)
شاهد كيف يختصر عدد صحيح واحد حالة أخذ أو ترك كل عنصر من المجموعة:
- كل بت من \`0\` إلى \`n-1\` يمثّل وجود أو غياب العنصر المقابل؛ وبتكرار العداد \`mask\` من \`0\` إلى \`2^n - 1\` تتولد كل المجموعات الجزئية الـ \`2^n\` بترتيب منتظم تماماً.
- فحص وجود العنصر عبر \`(mask >> j) & 1\` سريع جداً لحدود \`n <= 20\` ويغني عن العودية عند إمكان التطبيق.

### تمرين المختبر
اكتب مولّد المجموعات للمدخل \`['A', 'B', 'C']\` في **Live JS Sandbox** وتأكد من طباعة 8 مجموعات.`
    }
  },
  "sec-dm-set-pitfalls": {
    content: {
      en: `### Classic Proof Fallacies & Induction Pitfalls
Spot fatal gaps that invalidate naive mathematical and algorithmic proofs:
- **Omitting the Base Case**: Checking solely inductive implication \`P(k) -> P(k+1)\` proves nothing on its own (\`n = n + 1\` satisfies \`k+1 = k+2\` cleanly yet is strictly false everywhere!). Always prove \`P(base)\` concretely first!
- **Watch Step-1 Transitions**: Classic fake proof *"All horses are identical color"* breaks specifically passing \`k = 1 -> k = 2\`, because two size-1 subsets don't share an overlapping horse!
- **Relation Taxonomy Confusion**: Order \`<=\` is anti-symmetric (**Partial Order**, basis for DAGs), NOT symmetric (**Equivalence Relation** partitions)!`,
      ar: `### أخطاء شائعة تُبطل البراهين الرياضية وتصنيف العلاقات
احذر هذه الثغرات التي تنقض صحة البرهان الرياضي كلياً:
- **نسيان حالة الأساس في الاستقراء**: إثبات انتقال \`P(k) -> P(k+1)\` وحده بلا فحص حالة البداية \`P(base)\` لا يثبت شيئاً؛ فالعبارة الكاذبة \`n = n + 1\` تحقق خطوة الانتقال دون أي حقيقة!
- **ثغرة الانتقال عند الأعداد الصغيرة**: تأكد أن الفكرة المنطقية في الخطوة الاستقرائية تصمد عند \`n = 1 -> 2\` دون افتراض تقاطع غير موجود.
- **الخلط بين علاقات التكافؤ والترتيب**: التساوي \`=\` تماثلي (علاقة تكافؤ تقسم المجموعات)، بينما الترتيب \`<=\` ضد-تماثلي يبني الترتيب الجزئي والرسوم الخالية من الدورات.`
    }
  },
  "sec-dm-sets-relations-proofs-summary": {
    content: {
      en: `### Sets, Equivalence Relations, Bijections & Induction Checklist
- **Set Algebra & Cardinality**: Compute union, intersection, difference, Cartesian product \`|A x B| = |A|*|B|\`, and power set \`|P(A)| = 2^|A|\`.
- **Relations vs Mappings**: Partition classes via Equivalence Relations (reflexive, symmetric, transitive) and invert cleanly solely on **Bijections** (both injective + surjective).
- **Rigorous Induction**: Always state & prove explicit **Base Case** + explicit **Inductive Hypothesis** + clean **Step Transition**.

### Proof Drill
Prove mathematically via induction that geometric power-of-two sums obey \`1 + 2 + 4 + ... + 2^n = 2^{n+1} - 1\` cleanly for every integer \`n >= 0\`.`,
      ar: `### خلاصة المجموعات والعلاقات والتقابل والاستقراء الرياضي
- **عمليات المجموعات والأحجام**: الجداء الديكارتي يضرب الأحجام، ومجموعة القوى حجمها \`2^N\`.
- **العلاقات والدوال**: علاقات التكافؤ تقسّم العناصر لفئات منفصلة، ولا تقبل الدالة العكس إلا إذا كانت تقابلية (متباينة وغامرة معاً).
- **انضباط الاستقراء**: أثبت حالة الأساس أولاً ثم افترض صحة \`k\` لإثبات \`k + 1\`.

### تحدي الاستقراء
أثبت بالاستقراء أن \`1 + 2 + ... + 2^n = 2^(n+1) - 1\` لكل \`n >= 0\`.`
    }
  },
  "sec-sess-dm-proof-techniques-recap": {
    content: {
      en: `### Synthesis & Check: Direct, Contrapositive, Contradiction & Induction
Ensure you can choose and verify the right proof technique confidently before tackling the Session Quiz:
1. **Direct Proof**: Assume premises hold cleanly and derive destination definitions sequentially.
2. **Contrapositive (\`!Q -> !P\`)**: When proving \`n^2 even -> n even\` directly looks clunky, proving \`n odd -> n^2 odd\` proves the original theorem cleanly!
3. **Contradiction**: Assume negation of claim holds (\`sqrt(2) = a/b\`) cleanly until a crisp arithmetic impossibility collapses the assumption!
4. **Induction / Loop Invariants**: Verify initialization (\`base\`) and inductive step preservation (\`k -> k+1\`) cleanly.`,
      ar: `### مراجعة وتثبيت: طرق البرهان الأربعة
تأكد من قدرتك على اختيار أسلوب البرهان الأنسب قبل خوض اختبار الجلسة:
1. **البرهان المباشر**: الانطلاق من الفرضيات خطوة بخطوة حتى النتيجة المطلوبة.
2. **البرهان بالمعكوس المضاد**: لإثبات "إن كان \`n^2\` زوجياً فإن \`n\` زوجي"، أسهل إثبات أن "لو \`n\` فردي فمربعه فردي"!
3. **البرهان بالتناقض**: افتراض عكس المطلوب (\`sqrt(2)\` نسبي بأبسط كسر) والوصول لتناقض صريح ينسفه.
4. **الاستقراء وثابت الحلقة**: إثبات صحة خطوة البداية ثم بقاء الخاصية مع كل زيادة.`
    }
  },
  "sec-dm-cnt-code": {
    content: {
      en: `### Fast Overflow-Safe Modular \`nCr\` Computation
Examine how large combinatorial counts fit cleanly modulo \`10^9 + 7\` without touching multi-hundred-digit BigInts:
- **Precomputed Factorial Tables**: Store \`fact[i] = (fact[i-1] * i) % MOD\` once in \`O(N)\` up to \`10^6\`.
- **Fermat's Inverse Division Rule**: Since modulo arithmetic forbids direct division (\`(A / B) % M != (A % M) / (B % M)\`!), convert denominator factorials cleanly via Modular Inverse (\`invFact[k] = pow(fact[k], MOD - 2, MOD)\`), answering every \`C(n, k) % MOD\` in **\`O(1)\`**!

### Live JS Sandbox Drill
Build a compact Pascal DP table for small \`nCr\` queries inside **Live JS Sandbox** to compare exact integer matches cleanly.`,
      ar: `### حساب التوافيق المعيارية \`nCr mod P\` في زمن ثابت
افهم لماذا نستبدل القسمة بالمعكوس الضربي عند العمل بباقي قسمة عدد أولي (\`10^9 + 7\`):
- **جدولة المضروب مسبقاً**: حساب \`fact[i] % MOD\` مرة واحدة في \`O(N)\`.
- **القسمة الموديلارية بفيـرما**: لا يمكن قسمة بواقي القسمة مباشرة؛ لذا نحسب المعكوس \`pow(fact[k], MOD - 2, MOD)\`، وبذلك تصبح كل عملية \`C(n, k) % MOD\` ضرباً في 3 أعداد فقط بزمن **\`O(1)\`**!

### تجربة في المختبر
قارن بناء جدول مثلث باسكال في **Live JS Sandbox** لأحجام \`n <= 30\`.`
    }
  },
  "sec-dm-cnt-pitfalls": {
    content: {
      en: `### Combinatorial Arithmetic Traps & Double-Counting Errors
Prevent silent numerical disasters in counting and contest algorithms:
- **Factorial Overflow Beyond \`20!\`**: Even 64-bit \`unsigned long long\` overflows immediately computing \`21!\`! Compute small exact binomials via multiplicative loop dividing \`gcd\` / iterative denominator \`ans = ans * (n - i + 1) / i\`, Pascal's DP, or modular inverses under primes.
- **Forgetting Inclusion-Exclusion Overlaps**: Counting elements divisible by \`2\` OR \`3\` adds \`|A| + |B|\` and **double-counts multiples of \`6\`** unless you subtract \`|A cap B|\`!
- **Distinguishing Permutation vs Combination**: Does picking ABC equal BAC (\`nCr\`) or count separately (\`nPr\`)? Check problem wording first!`,
      ar: `### أخطاء شائعة في العد والمضروب والتضمين والإقصاء
تفادَ ثلاثة أخطاء متكررة في مسائل التوافيق والاحتمالات:
- **فيضان المضروب بعد \`20!\`**: يتجاوز \`21!\` سعة متغير 64 بت حتى لو كان الناتج النهائي لـ \`C(25, 2)\` صغيراً جداً (\`300\`)! احسبه تدريجياً بقسمة البسط والمقام في كل خطوة أو بمثلث باسكال أو المعكوس المعياري.
- **نسيان طرح التقاطع**: جمع مضاعفات \`2\` مع مضاعفات \`3\` يحسب مضاعفات \`6\` مرتين ما لم تطرح \`|A ∩ B|\`.
- **الخلط بين الترتيب وعدمه**: تأكد هل يهم الترتيب (تباديل \`nPr\`) أم الاختيار كمجموعة غير مرتبة (توافيق \`nCr\`).`
    }
  },
  "sec-dm-counting-recurrences-summary": {
    content: {
      en: `### Counting Rules, Combinatorics & Recurrences Checklist
- **Fundamental Rules**: Sum Rule for mutually exclusive branches; Product Rule for sequential multi-stage choices; Pigeonhole Principle (\`ceil(objects / boxes)\`) guaranteeing collision lower bounds.
- **Ordered vs Unordered Selection**: Use \`P(n, r)\` when roles/positions differ; divide out \`r!\` (\`C(n, r)\`) when picking unordered teams.
- **Divide-and-Conquer Recurrences**: Balance leaf work vs branch fanout via \`T(n) = aT(n/b) + f(n)\` (Master Theorem).

### Applied Check
Compute exact team selections choosing \`5\` engineers out of \`12\` (\`C(12, 5) = 792\`) and explain why Merge Sort's recurrence \`T(n) = 2T(n/2) + n\` yields \`log2(n)\` tree levels each costing \`O(n)\`.`,
      ar: `### ملخص التوافيق والتباديل والعلاقات التكرارية
- **مبادئ العد**: الجمع للحالات المنفصلة، والضرب للمراحل المتتابعة، وبرج الحمام لإثبات وجود تكرار أو تصادم حتمي.
- **التباديل والتوافيق**: \`nPr\` للترتيب المهم والمناصب، و\`nCr\` للفرق والمجموعات غير المرتبة.
- **تحليل العلاقات التكرارية**: قارن عمل الجذر بعدد الأوراق في شجرة الاستدعاء عبر نظرية ماستر.

### تمرين تطبيقي
احسب عدد فرق الـ 5 مهندسين الممكنة من 12 (\`792\`) ووضّح مستويات شجرة \`T(n) = 2T(n/2) + n\`.`
    }
  },
  "sec-sess-dm-recurrences-master-recap": {
    content: {
      en: `### Synthesis & Check: Linear Recurrences & Master Theorem Intuition
Review these three mathematical checkpoints before entering the Session Assessment:
1. **Recursion Tree Energy Distribution**: In \`T(n) = aT(n/b) + O(n^d)\`, check who dominates - work shrinks cleanly down (\`Root wins\`), stays equal per level (\`log n\` multiplier!), or explodes across exponentially multiplying leaves (\`Leaves win\`).
2. **Classic Calibration Benchmarks**: Binary Search (\`a=1, b=2, d=0 -> O(log n)\`), Merge Sort (\`a=2, b=2, d=1 -> O(n log n)\`), Karatsuba / Strassen optimizations cutting factor \`a\`.
3. **Exponential Linear Recurrences**: Naive \`T(n) = T(n-1) + T(n-2)\` branches into \`O(phi^n)\` exponential work unless cached with Memoization or accelerated cleanly via \`2x2\` Matrix Exponentiation down to \`O(log n)\`.`,
      ar: `### مراجعة وتثبيت: العلاقات التكرارية وحدس نظرية Master
تأكد من استيعاب القواعد الثلاث الآتية قبل اختبار الجلسة:
1. **توزيع العمل في شجرة الاستدعاء**: هل يتناقص العمل نزولاً (تسيطر القمة)، أم يتساوى في كل مستوى (يُضرب في \`log n\`)، أم يهيمن اتساع الأوراق؟
2. **معايير محفوظة للمقارنة**: البحث الثنائي (\`O(log n)\`)، وMerge Sort (\`O(n log n)\`)، وتأثير تقليل عدد التفريعات \`a\` في خوارزميات فرق تسد.
3. **الانتقال المتسارع**: المتتاليات الخطية مثل فيبوناتشي تنخفض من الأسي إلى الخطي بالبرمجة الديناميكية وإلى اللوغاريتمي برفع المصفوفات للأس الثنائي.`
    }
  },
  "sec-ll-code": {
    content: {
      en: `### Mastering Safe Node Rewiring & Pointer Preservation
Follow every pointer assignment in singly linked lists with surgical precision so chains never fracture:
- **Order-Critical Reversal**: When reversing \`curr -> next\`, ALWAYS save \`savedNext = curr.next\` upfront BEFORE setting \`curr.next = prev\`; reversing the order strands the remainder of the linked list cleanly in unreachable memory!
- **Head-Insertion Constant Time**: Pointing \`newNode.next = head; head = newNode;\` operates strictly in **\`O(1)\`** without shifting elements regardless of list length!

### Visualizer Drill
Open the **Linked List Pointer Lab** below to execute head/tail insertions, interior node splicing, and step-by-step link changes live.`,
      ar: `### إتقان توجيه المؤشرات وإعادة الربط الآمن في القوائم
تتبع ترتيب تحديث الروابط بدقة شديدة كي لا تضيع بقية القائمة في الذاكرة:
- **الحفظ قبل القطع عند العكس**: احفظ \`next = curr.next\` أولاً قبل قلب الاتجاه نحو \`prev\`؛ وإلا انقطع الخيط إلى بقية العقد!
- **الإدراج عند الرأس في \`O(1)\`**: ربط العقدة الجديدة بالرأس القديم وتحديث \`head\` لا يزيح أي عنصر مهما طال حجم القائمة.

### نشاط المختبر
جرّب الإدراج والحذف وتتبع المؤشرات خطوة بخطوة داخل **مختبر القوائم المترابطة** بالأسفل.`
    }
  },
  "sec-ll-interactive": {
    content: {
      en: `### Guided Lab: Non-Contiguous Linked Nodes & Pointer Rewiring
Step directly through pointer allocations and node updates inside the **Linked List Visualizer** below:

**Experiments to Run:**
1. Insert a new node at **\`head\`** cleanly and confirm **0 shifts** happen anywhere across existing heap nodes (\`O(1)\`).
2. Step sequentially along pointers to locate an interior value, feeling why arrays maintain \`O(1)\` random indexing while linked lists pay \`O(N)\` traversal hops!
3. Remove a middle node and verify \`prev.next = target.next\` smoothly bridges past the deleted target.`,
      ar: `### المختبر التفاعلي: العقد المتناثرة وتوجيه المؤشرات
شغّل **محاكي القوائم المترابطة** بالأسفل لاختبار العمليات على العقد الحية:

**تجارب مقترحة:**
1. أضف عقدة عند البداية (\`head\`) وتأكد أن كلفة التعديل تبقى ثابتة \`O(1)\` دون إزاحة باقي العقد.
2. تتبّع المرور المتتالي للوصول لعقدة داخلية لتلاحظ سبب تكلفة \`O(N)\` في البحث الفهرسي.
3. احذف عقدة وسطى ولاحظ ربط \`prev.next = target.next\` بسلاسة.`
    }
  },
  "sec-ll-pitfalls": {
    content: {
      en: `### Critical Linked-List Bugs: Null Dereference & Memory Leaks
Guard every pointer walk against the three classic list crashes:
- **Checking \`fast\` Without \`fast->next\`**: In Floyd's 2-step pointer loop, you MUST check \`while (fast != nullptr && fast->next != nullptr)\` before touching \`fast->next->next\`! Odd-length or 1-node lists crash immediately on null dereference otherwise!
- **Head Edge Cases**: Deleting the very first node or inserting into an empty \`head == nullptr\` list fails cleanly unless handled directly or simplified with a **Dummy Sentinel Head Node**.
- **Orphaned Node Leaks**: In C/C++, always \`delete\` unlinked nodes after rewiring \`prev->next = del->next\`.`,
      ar: `### أخطاء خطيرة في القوائم المترابطة: المؤشر الفارغ والتسريب
احمِ الشيفرة من هذه الأخطاء الثلاثة المتكررة في القوائم:
- **قراءة \`fast->next->next\` بدون فحص مزدوج**: شرط \`while (fast != null && fast.next != null)\` إجباري قبل القفز خطوتين، وإلا تنهار الدالة في القوائم الفردية أو الفارغة!
- **حالات الحافة عند الرأس**: حذف العقدة الأولى أو الإضافة لقائمة فارغة يسبب أخطاءً ما لم تعالجه أو تستخدم عقدة وهمية (\`Dummy Head\`).
- **التسريب في C/C++**: احفظ مؤشراً للعقدة المفكوكة وحررها بـ \`delete\` بعد تعديل رابط السابق.`
    }
  },
  "sec-ll-summary": {
    content: {
      en: `### Linked Lists Mastery Takeaways
- **When Linked Lists Win**: Paired with a HashMap (\`unordered_map<Key, Node*>\`), Doubly Linked Lists deliver exact **\`O(1)\` middle eviction & head move** powering real-world **LRU Caches**!
- **When Arrays Dominate**: For indexed access or sequential loops, contiguous arrays crush linked lists thanks to CPU cache-line spatial locality and zero pointer-byte overhead.
- **Sentinel Simplicity**: Add a dummy head node whenever deleting or merging multiple edge cases cleanly.

### Hands-On Lab Task
Implement Floyd's Tortoise & Hare \`hasCycle(head)\` in **Live JS Sandbox**, then rehearse middle deletions directly inside the **Linked List Visualizer** below.`,
      ar: `### ملخص القوائم المترابطة
- **أين تتفوق القائمة؟** عندما تملك مؤشراً مباشراً للعقدة (مثل الجمع بين Hash Map وقائمة مزدوجة لبناء **LRU Cache** بإزالة ونقل في \`O(1)\`).
- **متى تفوز المصفوفة؟** في أغلب الاستخدامات اليومية لقوة التوافق مع كاش المعالج وانخفاض استهلاك الذاكرة.
- **الحارس الوهمي Dummy**: يختصر معالجة حالات الحافة عند أول القائمة أو دمج القوائم المرتبة.

### تمرين المختبر
طبّق كشف الدورات السريع/البطيء في **Live JS Sandbox** وتمرن على الحذف في **محاكي القوائم** بالأسفل.`
    }
  },
  "sec-sq-code": {
    content: {
      en: `### Tracing Stack Brackets & Monotonic LIFO Optimization
Understand how **LIFO Stack ordering** models nested lifetimes and unlocks **\`O(N)\` Next-Greater-Element scans**:
- **Delimiter Balancing**: Every opening \`(\`, \`[\`, \`{\` pushes onto the stack cleanly; every closing symbol MUST match \`stack.top()\` and pop immediately - rejecting mismatched intersections like \`"([)]"\`!
- **Amortized \`O(N)\` Monotonic Stack**: Even with an inner \`while\` loop popping smaller items before pushing \`arr[i]\`, **each array element pushes at most ONCE and pops at most ONCE across the whole scan**, bounding total operations tightly below \`2N\`!

### Lab Exploration
Experiment interactively across BOTH the **Stack** and **Queue** visualizers below cleanly!`,
      ar: `### تتبع مطابقة الأقواس والمكدس الرتيب في \`O(N)\`
لاحظ كيف يلتقط مكدس **LIFO** التداخلات الهرمية ويحل مسائل المصفوفات في مسح خطي واحد:
- **فحص الأقواس**: يدخل كل قوس مفتوح إلى قمة المكدس، وعند القوس المغلق يجب أن يطابق القمة تماماً وإلا يُرفض الترتيب المتقاطع \`"([)]"\`.
- **المكدس الرتيب في \`O(N)\`**: رغم وجود حلقة \`while\` داخلية، يدخل كل عنصر ويخرج مرة واحدة على الأكثر طوال الخوارزمية؛ لذا إجمالي العمل أقل من \`2N\`.

### تجربة المحاكي
اختبر عمليات الإدخال والسحب عملياً في محاكيي **Stack** و **Queue** بالأسفل.`
    }
  },
  "sec-sq-interactive": {
    content: {
      en: `### Guided Lab: LIFO Push, Pop, Peek & Boundary Checks
Practice **Last-In, First-Out (LIFO)** stack discipline directly using the interactive **Stack Visualizer** below:

**Experiments to Run:**
1. Push 4 sequential integers and confirm **\`Peek\`** inspects solely top index \`n - 1\` without modifying stack size (\`O(1)\`).
2. Pop elements down to empty state and attempt one more Pop to observe clean **Stack Underflow protection**.
3. Push items cleanly up to full capacity limit witnessing **Stack Overflow boundary guards** firsthand.`,
      ar: `### المختبر التفاعلي: عمليات المكدس \`LIFO\` وفحص الحدود
جرّب انضباط **آخر من يدخل أول من يخرج** في **محاكي المكدس** بالأسفل:

**تجارب مقترحة:**
1. ادفع أربعة عناصر وتأكد من أن \`Peek\` يقرأ القمة فقط دون سحبها في \`O(1)\`.
2. اسحب العناصر كلها ثم جرب السحب من مكدس فارغ لمشاهدة حماية **Underflow**.
3. املأ السعة القصوى لمراقبة تنبيه امتلاء المكدس **Overflow**.`
    }
  },
  "sec-sq-queue-interactive": {
    content: {
      en: `### Guided Lab: FIFO Queue Enqueue, Dequeue & Arrival Fairness
Inspect **First-In, First-Out (FIFO)** request arrival queues using the interactive **Queue Visualizer** below:

**Experiments to Run:**
1. Enqueue three sequential tasks and verify the earliest-arrived job sits locked at **\`front\`** until explicitly dequeued (\`O(1)\` ring wrap!).
2. Enqueue-Dequeue cyclically observing how circular pointer arithmetic reuses freed front slots cleanly without shifting trailing entries.
3. Contrast FIFO Queue waves powering Breadth-First Search (BFS) against LIFO Stacks powering DFS!`,
      ar: `### المختبر التفاعلي: طابور الانتظار \`FIFO\` والعدالة الزمنية
شاهد دخول المهام من الخلف وخروجها بالترتيب الصارم من المقدمة داخل **محاكي الطابور** بالأسفل:

**تجارب مقترحة:**
1. أضف ثلاث مهام وتأكد أن أقدم عنصر يظل في المقدمة حتى يُخدم ويسحب أولاً.
2. كرر الإدخال والسحب لملاحظة إعادة تدوير الفهارس في الطابور الدائري دون إزاحة العناصر.
3. قارن استخدام الطابور في مسح المستويات **BFS** باستخدام المكدس في التعمق **DFS**.`
    }
  },
  "sec-sq-pitfalls": {
    content: {
      en: `### Critical Stack & Queue Traps: Empty Access & O(N^2) Array Shift
Avoid the three bugs that repeatedly break interview queue/stack implementations:
- **Dereferencing Empty Containers**: Calling C++ \`.top()\`, \`.front()\`, or \`.pop()\` when empty causes **Undefined Behavior / Crash** (unlike Python raising clean exceptions). Always guard with \`if (!st.empty())\` upfront!
- **Fake Queue via \`array.shift()\`**: Removing index \`0\` on plain contiguous arrays slides all remaining \`N - 1\` items left every step - silently inflating \`N\` queue pops into quadratic **\`O(N^2)\`** stalls! Use a modulo **Circular Ring Buffer** or doubly-linked deque!
- **Stack Size Overflows**: In fixed-size embedded stacks, validate \`top < capacity - 1\` cleanly prior to writes.`,
      ar: `### أخطاء شائعة في المكدس والطابور: السحب الفارغ وبطء الإزاحة
احذر ثلاثة أخطاء تدمّر كفاءة وسلامة الطوابير والمكدسات:
- **القراءة من حاوية فارغة**: استدعاء \`.top()\` أو \`.front()\` في C++ على حاوية فارغة سلوك غير معرف يسبب انهياراً؛ افحص \`!empty()\` دائماً أولاً!
- **بطء \`array.shift()\` القاتل**: استخدام مصفوفة عادية كطابور وسحب أول عنصر بـ \`shift()\` يزيح بقية المصفوفة في كل سحب ويرفع الكلفة خفية إلى **\`O(N^2)\`**! استخدم مؤشر حلقة دائرية \`(rear + 1) % cap\` أو بنية رتل حقيقية.
- **نسيان التحقق من امتلاء الطابور الدائري**: افصل بين حالة الفراغ والامتلاء بعداد حجم أو خانة حارس.`
    }
  },
  "sec-stacks-queues-foundations-summary": {
    content: {
      en: `### Stacks (LIFO), Queues (FIFO) & Deques Mastery Checklist
- **LIFO Stacks**: Match nested brackets, compute undo history, evaluate postfix expressions, and drive iterative DFS / monotonic Next-Greater scans in \`O(N)\`.
- **FIFO Circular Queues**: Serve fair arrival buffers and level-order BFS waves with modulo wrap arithmetic avoiding \`O(N^2)\` front shifting.
- **Deques**: Achieve constant \`O(1)\` insertion and deletion on both ends cleanly (essential for \`O(N)\` Sliding Window Max/Min!).

### Applied Check
Implement and verify the Balanced Brackets validator inside **Live JS Sandbox** cleanly rejecting \`"([)]"\`, \`"(("\`, and \`"]"\`, while accepting \`"{[()]}"\`.`,
      ar: `### خلاصة المكدس والطابور و\`Deque\`
- **المكدس LIFO**: يوازن الأقواس، ويدير سجل التراجع Undo، ويحل مسألة العنصر الأكبر التالي بـ \`O(N)\`.
- **الطابور الدائري FIFO**: يخدم طلبات الوصول بالترتيب ويشغّل خوارزمية BFS بكلفة \`O(1)\` لكل عملية.
- **الطابور ثنائي الطرف (Deque)**: يدعم الإدخال والحذف من البداية والنهاية في \`O(1)\` (أساس نافذة الأقصى/الأدنى المنزلقة).

### تمرين تطبيقي
اختبر فاحص الأقواس في **Live JS Sandbox** وتحقق من رفض الحالات \`"([)]"\` و\`"(("\` و\`"]"\`.`
    }
  },
  "sec-hash-code": {
    content: {
      en: `### Collapsing Two-Sum From \`O(N^2)\` Down to Single-Pass \`O(N)\`
Walk through why hash tables revolutionize algorithm lookups:
- **Instead of an Inner Search Loop**: Checking \`target - num\` via nested loops takes \`O(N)\` per element -> \`O(N^2)\` total. Storing each visited element cleanly in \`seen[num] = idx\` probes existence of \`complement = target - num\` in **\`O(1)\` expected time**!
- **Check-Before-Insert Ordering**: Notice testing \`seen.has(target - x)\` *prior* to storing \`seen.set(x, i)\` cleanly handles duplicate answers (e.g., \`[3, 3]\` targeting \`6\`) without ever pairing an element with itself!

### Interactive Lab Task
Launch the **Hash Table Visualizer** below to inject keys landing inside identical buckets comparing collision chains cleanly against probing offsets.`,
      ar: `### تقليص مسألة Two-Sum من \`O(N^2)\` إلى مرور خطي \`O(N)\`
تأمل الفكرة الذهبية التي تمنحها جداول التجزئة في البحث اللحظي:
- **الاستغناء عن الحلقة الداخلية**: بدل البحث الخطي عن العدد المكمل في كل دورة، نحفظ القيم السابقة في خريطة تجزئة ونختبر وجود \`target - x\` في **\`O(1)\` وسطياً**.
- **الترتيب الصحيح يمنع أخطاء التكرار**: الفحص في الخريطة *قبل* إدراج العنصر الحالي \`i\` يحل حالة \`[3, 3]\` للهدف \`6\` بأمان دون أن يطابق العنصر نفسه.

### نشاط المختبر
أدخل مفاتيح متصادمة في **محاكي جدول التجزئة** بالأسفل وشاهد السلاسل المنفصلة والفحص الخطي عملياً.`
    }
  },
  "sec-hash-interactive": {
    content: {
      en: `### Guided Lab: Buckets, Modular Hashing & Collision Strategies
Insert integers directly into the **Hash Table Visualizer** below to witness bucket arithmetic and collision resolution mechanics live:

**Experiments to Run:**
1. Pick two keys yielding the identical \`(hash % capacity)\` remainder and observe how **Separate Chaining** appends a bucket chain vs **Linear Probing** scanning forward to the next free slot.
2. Insert sequentially until Load Factor (\`n / capacity\`) approaches \`> 0.75\`, noticing probing clusters lengthen cleanly!
3. Compare lookup probe path length under low vs crowded load factors.`,
      ar: `### المختبر التفاعلي: الخانات ومعامل التحميل وحل التصادمات
أدرج مفاتيح متعددة داخل **محاكي جداول التجزئة** بالأسفل لاستكشاف آليات التصادم وإعادة التجزئة:

**تجارب مقترحة:**
1. أدخل مفتاحين يقعان بنفس الخانة لمشاهدة الفارق بين **السلاسل المنفصلة (Chaining)** و**الفحص الخطي (Linear Probing)**.
2. تابع ارتفاع **معامل التحميل (Load Factor)** فوق \`0.75\` وشاهد تجمع العناصر في عناقيد متتالية.
3. قارن عدد خطوات البحث بين جدول فارغ نسبياً وآخر مزدحم.`
    }
  },
  "sec-hash-summary": {
    content: {
      en: `### Hash Tables Mastery Summary
- **Speed Tradeoff**: Sacrifice sorted key order and extra empty bucket RAM (~Load Factor \`<= 0.75\`) to achieve expected **\`O(1)\`** exact-key lookup, insert, and delete.
- **Anti-Collision Integrity**: Use uniform salted hash functions on immutable keys; never mutate object key fields after hashing!
- **HashMap vs Balanced BST**: Reach for \`unordered_map\`/\`Map\` on exact frequency/dedup checks; pick \`std::map\`/\`TreeMap\` (\`O(log N)\`) when sorted traversal or \`lower_bound\` range searches are needed.

### Applied Sandbox Exercise
Solve **First Non-Repeating Character** cleanly in strictly \`O(N)\` two-pass frequency counting using JS \`Map\` inside **Live JS Sandbox**!`,
      ar: `### خلاصة جداول التجزئة (Hash Tables)
- **الموازنة الجوهرية**: نتنازل عن الترتيب ونحجز سعة إضافية لضبط معامل التحميل تحت \`0.75\` مقابل سرعة بحث وحذف مثالية \`O(1)\`.
- **سلامة المفاتيح**: لا تغير حقول كائن مستخدم كمفتاح بعد إيداعه، واستخدم أملاح تجزئة عشوائية في المسابقات لمنع هجمات التصادم المتعمدة.
- **متى نختار الشجرة المتوازنة؟** إذا احتجنا الترتيب التصاعدي أو البحث عن أقرب قيمة \`lower_bound\`.

### تمرين تطبيقي
أوجد أول حرف فريد غير مكرر في نص خلال \`O(N)\` باستخدام \`Map\` داخل **Live JS Sandbox**.`
    }
  }
};
