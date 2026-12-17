import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 1. unit-computer-basics-foundations | sess-cb-io-boot-hierarchy (S3Q-001 .. S3Q-010)
  {
    id: "S3Q-001", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Memory Hierarchy", subtopic: "Latency Ratios", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Approximately how fast is an L1 CPU SRAM cache access compared to main DRAM?", ar: "كم يبلغ تقريباً فرق سرعة الوصول لذاكرة الكاش L1 مقارنة بالذاكرة الرئيسية DRAM؟" },
    correct: { en: "Roughly 50x to 100x faster (~1-2 ns vs ~100 ns)", ar: "أسرع بنحو 50 إلى 100 مرة (~1-2 ns مقابل ~100 ns)" },
    distractors: [
      { en: "Roughly 10x slower because L1 sits across the external PCIe expansion motherboard slots", ar: "أبطأ بعشر مرات تقريباً لأن L1 تقع عبر منافذ اللوحة الأم الخارجية" },
      { en: "Identical speed since both hardware arrays run inside volatile NVMe flash chips", ar: "نفس السرعة تماماً لأن الشريحتين تعملان داخل وحدات تخزين NVMe" },
      { en: "Strictly 1,000,000x slower until the UEFI bootloader flushes register buffers cleanly", ar: "أبطأ بمليون مرة حتى يفرّغ محمل الإقلاع UEFI السجلات بالكامل" }
    ],
    explanation: { en: "On-die L1 SRAM answers in ~1-2 ns while off-chip DRAM latency averages ~60-100 ns.", ar: "تجيب ذاكرة L1 خلال 1-2 نانو ثانية بينما تحتاج DRAM الخارجية لنحو 60-100 نانو ثانية." }
  },
  {
    id: "S3Q-002", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Hardware Boot", subtopic: "Bootloader Role", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "What is the primary duty of the Bootloader stage right after UEFI finishes hardware POST?", ar: "ما الوظيفة الأساسية لمحمل الإقلاع (Bootloader) بعد أن ينتهي UEFI من فحص POST؟" },
    correct: { en: "Load the OS kernel image into DRAM and transfer execution", ar: "تحميل صورة نواة النظام إلى DRAM ونقل التنفيذ إليها" },
    distractors: [
      { en: "Compile user React bundles into optimized ARM binary machine instructions locally", ar: "ترجمة ملفات React البرمجية إلى تعليمات آلة محلية قبل بدء النظام" },
      { en: "Manage TCP congestion window sizes across active client HTTPS web browser sockets", ar: "إدارة حجم نافذة الازدحام لبروتوكول TCP في اتصالات المتصفح" },
      { en: "Convert NVMe solid-state sectors permanently into volatile SRAM cache lines", ar: "تحويل قطاعات قرص NVMe الدائمة إلى ذاكرة SRAM متطايرة بشكل نهائي" }
    ],
    explanation: { en: "Firmware initializes controllers and launches the Bootloader, which locates and boots the OS kernel from disk into memory.", ar: "تهيئ UEFI العتاد ثم تشغل محمل الإقلاع لقراءة النواة من القرص وتشغيلها في الذاكرة." }
  },
  {
    id: "S3Q-003", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Hardware Interrupts", subtopic: "IRQ vs Polling", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "How does a Hardware Interrupt (IRQ) improve CPU efficiency compared to spin-polling for slow disk input?", ar: "كيف تحسن مقاطعة العتاد IRQ كفاءة المعالج مقارنة بالانتظار المتكرر (Polling) للقرص؟" },
    correct: { en: "It lets the CPU run other work until signaled", ar: "تتيح للمعالج تنفيذ أعمال أخرى حتى تصل إشارة الجاهزية" },
    distractors: [
      { en: "It bypasses OS virtual memory isolation and directly overwrites user heap pointers", ar: "تتجاوز عزل الذاكرة الافتراضية وتعدل مؤشرات كومة المستخدم مباشرة" },
      { en: "It doubles physical motherboard DRAM stick clock frequencies temporarily during reads", ar: "تضاعف تردد ذاكرة DRAM الفيزيائية مؤقتاً أثناء كل قراءة من القرص" },
      { en: "It turns volatile processor register values permanently into solid-state files", ar: "تحول قيم مسجلات المعالج المتطايرة تلقائياً إلى ملفات مخزنة على القرص" }
    ],
    explanation: { en: "IRQs notify the processor asynchronously only when data is ready, freeing millions of CPU cycles for active threads.", ar: "تنبه المقاطعات المعالج عند جاهزية البيانات فقط، ما يحرّر ملايين الدورات لمهام أخرى." }
  },
  {
    id: "S3Q-004", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Boot Sequence", subtopic: "PID 1 Init", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What triggers right after the OS kernel mounts the root filesystem at boot completion?", ar: "ماذا يحدث فور نجاح نواة نظام التشغيل في تركيب نظام الملفات الجذري عند الإقلاع؟" },
    correct: { en: "Launch user-space PID 1 init / systemd", ar: "تشغيل أول عملية مستخدم PID 1 (init / systemd)" },
    distractors: [
      { en: "Power off hardware memory controllers until BIOS POST finishes a second loop", ar: "إيقاف متحكمات الذاكرة حتى ينهي BIOS دورة فحص ثانية كاملة" },
      { en: "Erase every page table mapping inside L1 cache SRAM unconditionally", ar: "مسح جميع جداول الصفحات في ذاكرة L1 SRAM دون استثناء" },
      { en: "Translate high-level TypeScript interfaces back into voltage motherboard schematics", ar: "تحويل واجهات TypeScript مجدداً إلى مخططات كهربائية للوحة الأم" }
    ],
    explanation: { en: "Once kernel subsystems initialize, it starts the first user-space ancestor process PID 1 to spawn services and shells.", ar: "بعد تهيئة النواة تطلق أول عملية مستخدم بـ PID 1 لإدارة باقي الخدمات." }
  },
  {
    id: "S3Q-005", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Memory Hierarchy", subtopic: "Interrupt Table", difficulty: "hard", type: "scenario", slotIndex: 0,
    question: { en: "Which kernel structure guides the CPU straight to the matching device handler when an NVMe hardware IRQ line fires?", ar: "أي بنية في النواة ترشد المعالج فوراً لدالة المعالجة الصحيحة عند ورود إشارة IRQ من NVMe؟" },
    correct: { en: "The Interrupt Vector Table (IVT / IDT)", ar: "جدول متجهات المقاطعات (IVT / IDT)" },
    distractors: [
      { en: "An uncached client browser localStorage JSON cache object inside HTML pages", ar: "كائن JSON في التخزين المحلي لمتصفح العميل داخل صفحات الويب" },
      { en: "A greedy binary heap storing user Git commit hashes sorted alphabetically", ar: "كومة ثنائية تخزن بصمات التزامات Git مرتبة أبجدياً" },
      { en: "A relational SQL junction table normalized to third normal form BCNF", ar: "جدول ربط علائقي SQL مطبع إلى الصيغة الطبيعية بويس كود" }
    ],
    explanation: { en: "The Interrupt Descriptor/Vector Table maps each hardware IRQ index directly to its privileged kernel ISR entry address.", ar: "يربط جدول متجهات المقاطعات رقم كل مقاطعة بعنوان روتين النواة المسؤول عن معالجتها." }
  },
  {
    id: "S3Q-006", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "System Performance", subtopic: "Chunk Buffering", difficulty: "medium", type: "scenario", slotIndex: 1,
    question: { en: "Why does buffering 64 KB disk blocks outperform issuing 65,536 separate 1-byte file read system calls?", ar: "لماذا يتفوق تخزين 64 KB في كتلة واحدة على تنفيذ 65,536 نداء قراءة لبايت واحد في المرة؟" },
    correct: { en: "It amortizes fixed syscall trap and seek overhead", ar: "يوزع تكلفة مصيدة النظام والتبديل على دفعة كبيرة" },
    distractors: [
      { en: "Because reading 1-byte slices physically melts CPU floating-point execution units", ar: "لأن قراءة بايت واحد كل مرة تتلف وحدات الأعداد العائمة بالمعالج" },
      { en: "Because kernel syscalls convert small reads automatically into external HTTP traffic", ar: "لأن نداءات النواة تحوّل القراءات الصغيرة تلقائياً لطلبات شبكة" },
      { en: "Because contiguous buffers turn volatile DRAM modules into persistent flash", ar: "لأن المخازن المتصلة تحول ذاكرة DRAM المتطايرة إلى قرص دائم" }
    ],
    explanation: { en: "Each syscall incurs user/kernel mode switch cost; reading 64 KB in one call pays that fixed trap overhead only once.", ar: "كل نداء نظام يكلف انتقالاً إلى وضع النواة؛ لذا القراءة بدفعة واحدة توفر آلاف الانتقالات المكلفة." }
  },
  {
    id: "S3Q-007", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Hardware Storage", subtopic: "SSD vs RAM", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Even though modern NVMe SSDs are much faster than HDDs, why does the OS still stage active code in DRAM?", ar: "رغم سرعة أقراص NVMe SSD الفائقة مقارنة بـ HDD، لماذا تظل النواة تُحمّل البرامج النشطة في DRAM؟" },
    correct: { en: "DRAM is ~500x lower latency than flash SSDs", ar: "زمن استجابة DRAM أسرع بنحو 500 مرة من فلاش SSD" },
    distractors: [
      { en: "Because NVMe solid-state chips fail whenever they lose electrical motherboard heat", ar: "لأن شرائح NVMe تتعطل تماماً إذا انخفضت حرارة اللوحة الأم" },
      { en: "Because CPU registers can strictly store lowercase ASCII vowels exclusively", ar: "لأن مسجلات المعالج تخزن حروف العلة فقط في نص ASCII" },
      { en: "Because operating systems disallow file systems from storing executable instructions", ar: "لأن أنظمة التشغيل تمنع حفظ أي ملفات تنفيذية على الأقراص نهائياً" }
    ],
    explanation: { en: "DRAM responds in ~100 ns and sustains byte-addressable CPU loads, whereas NVMe flash operates in tens of microseconds per block.", ar: "تستجيب DRAM بالنانوثانية وتقبل العنونة المباشرة للبايت، بينما يستغرق فلاش NVMe عشرات الميكروثواني." }
  },
  {
    id: "S3Q-008", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Boot Diagnostics", subtopic: "POST Check", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What is the role of POST (Power-On Self-Test) when electrical power first hits the motherboard?", ar: "ما دور فحص POST عند وصول التيار الكهربائي لأول مرة للوحة الأم؟" },
    correct: { en: "Verify CPU, RAM, and buses work before booting", ar: "التأكد من سلامة المعالج والذاكرة والعتاد قبل بدء الإقلاع" },
    distractors: [
      { en: "Run end-to-end Playwright browser automation tests against database containers", ar: "تشغيل اختبارات المتصفح التلقائية ضد حاويات قواعد البيانات" },
      { en: "Encrypt every REST JSON response using user OAuth session bearer cookies", ar: "تشفير استجابات REST JSON باستخدام كوكيز مصادقة OAuth" },
      { en: "Sort desktop user shortcut icons inside L2 SRAM instruction caches", ar: "ترتيب اختصارات سطح المكتب داخل ذاكرة الكاش L2 SRAM" }
    ],
    explanation: { en: "POST hardware self-checks detect broken RAM modules or disconnected GPUs prior to invoking bootloaders.", ar: "يفحص POST سلامة العتاد الأساسي كالرام والمعالج قبل تسليم التحكم لمحمل الإقلاع." }
  },
  {
    id: "S3Q-009", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "Interrupt Lifecycle", subtopic: "Context Save", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "Why must the CPU save current register state onto the stack right as a hardware interrupt triggers?", ar: "لماذا يحفظ المعالج حالة السجلات الحالية عند وقوع مقاطعة عتاد؟" },
    correct: { en: "So interrupted user work resumes identically afterward", ar: "كي يستكمل البرنامج المتوقف عمله لاحقاً من نفس الحالة تماماً" },
    distractors: [
      { en: "So the motherboard drops all BIOS firmware settings permanently on shutdown", ar: "كي تمسح اللوحة الأم جميع إعدادات BIOS الثابتة عند الإغلاق" },
      { en: "So user applications skip checking file ownership rules cleanly afterwards", ar: "كي تتخطى البرامج فحص ملكية الملفات في نظام الملفات لاحقاً" },
      { en: "So slow spinning disks gain direct ring-3 permission to render CSS pages", ar: "كي تحصل الأقراص على صلاحية مباشرة لرسم صفحات الواجهة" }
    ],
    explanation: { en: "Saving PC and CPU registers lets the kernel ISR execute on registers cleanly and later restore user execution seamlessly.", ar: "حفظ السجلات وعدّاد البرنامج يسمح لروتين النواة بالعمل ثم استعادة البرنامج الأصلي دون تلف بياناته." }
  },
  {
    id: "S3Q-010", unitId: "unit-computer-basics-foundations", sessionId: "sess-cb-io-boot-hierarchy",
    domain: "Pre-Programming", topic: "CPU Registers", subtopic: "Cache Locality", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why do contiguous array loops run faster than scattered linked-list pointer hops on real processors?", ar: "لماذا تعمل الحلقات على مصفوفات متجاورة أسرع كثيراً من القفز بين عقد القوائم المترابطة؟" },
    correct: { en: "Sequential addresses pull whole blocks into L1 cache", ar: "العناوين المتجاورة تجلب كتلة كاملة دفعة واحدة إلى كاش L1" },
    distractors: [
      { en: "Linked lists forbid operating systems from switching CPU privilege rings safely", ar: "تمنع القوائم المترابطة نظام التشغيل من التبديل بين الأوضاع بأمان" },
      { en: "Contiguous arrays compile cleanly without touching any system DRAM stick chips", ar: "المصفوفات المتجاورة تُخزن بدون لمس ذاكرة DRAM الرئيسية مطلقاً" },
      { en: "Linked lists store every next pointer strictly inside remote cloud DNS caches", ar: "تخزن القوائم المترابطة مؤشراتها التالية في خوادم DNS البعيدة" }
    ],
    explanation: { en: "A single cache-line pull (64 bytes) fetches multiple neighboring array entries together, maximizing spatial locality.", ar: "جلب سطر كاش واحد يحضر عدة عناصر متجاورة معاً فيقل انتظار الذاكرة الرئيسية." }
  },

  // 2. unit-binary-arithmetic-encoding | sess-bin-half-full-adder-alu (S3Q-011 .. S3Q-020)
  {
    id: "S3Q-011", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Digital Adders", subtopic: "Half Adder", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "What prevents chaining raw Half Adders directly alone to add arbitrary 64-bit binary integers?", ar: "ما الذي يمنع استخدام الجامع النصفي (Half Adder) وحده في جمع أعداد من 64 بت؟" },
    correct: { en: "Half Adders lack a Carry-In bit input", ar: "يفتقر الجامع النصفي إلى مدخل للحمل القادم Carry-In" },
    distractors: [
      { en: "Half Adders operate only over signed floating-point exponential bits in RAM", ar: "يعمل الجامع النصفي على أعداد النقطة العائمة الموقعة فقط" },
      { en: "Half Adders emit HTTP 404 responses whenever both inputs equal binary zero", ar: "يصدر الجامع النصفي خطأ 404 إذا ساوى كلا المدخلين صفراً" },
      { en: "Half Adders force hardware CPUs to reset their BIOS clock counter continuously", ar: "يجبر الجامع النصفي المعالج على إعادة تصفير عداد الساعة باستمرار" }
    ],
    explanation: { en: "Bit columns 1..63 need to accept a Carry-In bit coming from the previous lower column, requiring a Full Adder.", ar: "تحتاج الخانات من 1 إلى 63 لاستقبال بت الحمل من الخانة السابقة، وهو ما يوفره الجامع الكامل فقط." }
  },
  {
    id: "S3Q-012", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "ALU Arithmetic", subtopic: "Full Adder Output", difficulty: "easy", type: "code-trace", slotIndex: 3,
    question: { en: "Given Full Adder inputs A = 1, B = 1, and Cin = 1, what are the exact (Sum, Cout) outputs?", ar: "في الجامع الكامل عند إدخال A = 1 و B = 1 و Cin = 1، ما قيمتا المجموع والحمل الخارج؟" },
    correct: { en: "Sum = 1 and Cout = 1", ar: "المجموع = 1 والحمل الخارج = 1" },
    distractors: [
      { en: "Sum = 0 and Cout = 0 because two bits cancel out", ar: "المجموع = 0 والحمل = 0 لأن القيم تتعادل معاً" },
      { en: "Sum = 0 and Cout = 1 ignoring the third Cin input", ar: "المجموع = 0 والحمل = 1 مع تجاهل مدخل Cin الثالث" },
      { en: "Sum = 1 and Cout = 0 without carrying to bit next", ar: "المجموع = 1 والحمل = 0 بدون ترحيل للخانة التالية" }
    ],
    explanation: { en: "1 + 1 + 1 equals 3 in decimal, which is binary 11 (Carry-out 1, Sum bit 1).", ar: "جمع ثلاث وحدات يساوي 3 بالعشري أي 11 بالثنائي: المجموع 1 والحمل الخارج 1." }
  },
  {
    id: "S3Q-013", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Two's Complement", subtopic: "Signed Overflow", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "When adding two signed Two's Complement integers, which exact case CAN NEVER produce overflow?", ar: "عند جمع عددين صحيحين موقعين بنظام Two's Complement، أي حالة لا تسبب تجاوزاً (Overflow) أبداً؟" },
    correct: { en: "Adding one positive integer with one negative integer", ar: "جمع عدد موجب مع عدد سالب" },
    distractors: [
      { en: "Adding two very large positive signed numbers together in 8 bits", ar: "جمع عددين موجبين كبيرين معاً في تمثيل 8 بت" },
      { en: "Adding two strongly negative signed integers in a 32-bit word", ar: "جمع عددين سالبين كبيرين في سجل بحجم 32 بت" },
      { en: "Doubling INT_MAX recursively inside an unguarded binary shift", ar: "مضاعفة أكبر قيمة موجبة INT_MAX باستخدام إزاحة ثنائية" }
    ],
    explanation: { en: "A positive plus negative result always lies strictly between both inputs, staying guaranteed within representable bounds.", ar: "ناتج جمع موجب مع سالب يقع دائماً بينهما، فلا يخرج عن حدود النطاق الممكن تمثيله." }
  },
  {
    id: "S3Q-014", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Overflow Detection", subtopic: "Carry Flags", difficulty: "hard", type: "code-trace", slotIndex: 1,
    question: { en: "In 8-bit signed arithmetic (`-128..127`), adding `01100100 (+100)` + `00110010 (+50)` yields `10010110`. What happens to hardware CF and OF flags?", ar: "في جمع 8 بت موقع: `+100 + +50` ينتج `10010110`. ماذا يحدث لعلمي الحامل CF والتجاوز الموقع OF؟" },
    correct: { en: "CF = 0 (fits unsigned) while OF = 1 (signed wrap)", ar: "العلم CF = 0 (صالح كغير موقع) بينما OF = 1 (تجاوز موقع)" },
    distractors: [
      { en: "CF = 1 and OF = 0 indicating strictly unsigned carry overflow only", ar: "CF = 1 و OF = 0 مما يدل على تجاوز غير موقع فقط" },
      { en: "CF = 0 and OF = 0 because both signs match positively inside ALUs", ar: "CF = 0 و OF = 0 لأن الإشارة بقيت موجبة تماماً" },
      { en: "Both CF = 1 and OF = 1 terminating CPU instruction pipelines permanently", ar: "كلا العلمين يرتفع للواحد وتنقطع الأنابيب نهائياً" }
    ],
    explanation: { en: "Unsigned sum 150 fits within [0..255] so CF=0, but two positives flipped to MSB sign 1 (-106 signed) triggering OF=1.", ar: "القيمة 150 تقع ضمن نطاق غير الموقع [0..255] لذا CF=0، لكن انقلبت إشارة الموقع من موجب لسالب فارتفع OF=1." }
  },
  {
    id: "S3Q-015", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "ALU Hardware", subtopic: "Ripple Carry Speed", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Why do fast 64-bit CPUs upgrade simple Ripple-Carry adders into Carry-Lookahead hardware?", ar: "لماذا ترقي المعالجات السريعة دوائر الجمع التتابعي البسيطة إلى دوائر استباق الحمل (Carry-Lookahead)؟" },
    correct: { en: "To compute carries in parallel instead of waiting sequentially across bits", ar: "لحساب إشارات الحمل بالتوازي بدل الانتظار التسلسلي عبر 64 خانة" },
    distractors: [
      { en: "To store 64-bit signed numbers directly inside external disk NVMe pages", ar: "لتخزين الأعداد ذات 64 بت مباشرة داخل صفحات القرص الصلب" },
      { en: "To convert IEEE-754 floating exponents permanently into UTF-8 JSON chars", ar: "لتحويل أسس الأعداد العشرية تلقائياً إلى نصوص UTF-8" },
      { en: "To allow software exceptions to disable AND/OR Boolean gate electrons", ar: "للسماح لاستثناءات البرمجية بإطفاء بوابات AND وOR المنطقية" }
    ],
    explanation: { en: "Waiting for carry to ripple bit-by-bit through 64 Full Adders adds gate delay; Carry-Lookahead predicts carries in O(log N) gate levels.", ar: "انتظار انتقال الحمل خلية بعد خلية يبطئ الساعة، بينما تحسب دوائر استباق الحمل القيم بالتوازي." }
  },
  {
    id: "S3Q-016", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Hardware Subtraction", subtopic: "Two's Complement Negation", difficulty: "easy", type: "code-trace", slotIndex: 3,
    question: { en: "Using 4-bit Two's Complement, which bit pattern correctly represents `-3`?", ar: "في نظام المتمم الثنائي بـ 4 بت، ما التمثيل الثنائي الصحيح للرقم `-3`؟" },
    correct: { en: "1101", ar: "1101" },
    distractors: [
      { en: "1011 (using raw sign-magnitude negation without adding 1)", ar: "1011 (باستخدام الإشارة والمقدار مباشرة دون إضافة 1)" },
      { en: "1100 (using inverted one's complement without the +1 increment)", ar: "1100 (باستخدام المتمم الأحادي فقط دون جمع 1)" },
      { en: "0011 (identical positive binary magnitude with cleared MSB flag)", ar: "0011 (مطابق للتمثيل الموجب بتصفير بت الإشارة)" }
    ],
    explanation: { en: "+3 is 0011. Invert bits -> 1100, add 1 -> 1101 (-8 + 4 + 1 = -3).", ar: "العدد 3 هو 0011، نعكس البتات ليصبح 1100 ثم نجمع 1 فينتج 1101." }
  },
  {
    id: "S3Q-017", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Logic Synthesis", subtopic: "Universal Gates", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Why can an entire ALU chip technically be manufactured solely using repetitions of NAND gates?", ar: "لماذا يمكن تقنياً بناء وحدة ALU كاملة باستخدام تكرار بوابة NAND المنطقية وحدها؟" },
    correct: { en: "NAND is functionally complete to build NOT, AND, OR, XOR", ar: "لأن بوابة NAND شاملة وظيفياً وتبني NOT وAND وOR وXOR" },
    distractors: [
      { en: "Because NAND gates maintain TCP checksums cleanly across wireless router hops", ar: "لأن بوابات NAND تحسب مجاميع فحص الشبكة تلقائياً في الموجهات" },
      { en: "Because NAND outputs strictly analog continuous floating currents instead of 0/1", ar: "لأن بوابات NAND تخرج تيارات تماثلية مستمرة وليس قيماً رقمية" },
      { en: "Because silicon wafers reject OR transistors unless connected to UEFI boot code", ar: "لأن شرائح السيليكون ترفض العمل بغير اتصال مباشر مع BIOS" }
    ],
    explanation: { en: "Connecting both NAND inputs builds NOT; inverting NAND gives AND; De Morgan turns inverted inputs into OR - synthesizing every digital circuit.", ar: "ربط مدخلي NAND يصنع NOT، وبتركيبها نستنتج AND وOR وXOR، مما يبسّط التصنيع السيليكوني." }
  },
  {
    id: "S3Q-018", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Hardware Bitwise", subtopic: "XOR Identity", difficulty: "medium", type: "code-trace", slotIndex: 1,
    question: { en: "In `Cin_MSB ^ Cout_MSB` hardware signed overflow checks, what does `0 ^ 1` output?", ar: "في فحص تجاوز الإشارة بالمعالج عبر `Cin_MSB ^ Cout_MSB`، ما ناتج العملية `0 ^ 1`؟" },
    correct: { en: "1 (signals signed overflow occurred)", ar: "1 (إشارة لوقوع تجاوز موقع OF = 1)" },
    distractors: [
      { en: "0 (indicating clean arithmetic fit without any bit mismatch)", ar: "0 (تدل على سلامة النتيجة وعدم وجود تجاوز)" },
      { en: "-1 (wrapping unsigned ALU status registers into negative mode)", ar: "-1 (تلتف بمسجلات المعالج نحو الحالة السالبة)" },
      { en: "Undefined NaN signaling floating division by integer zero", ar: "قيمة غير معرفة NaN تشير للقسمة على الصفر" }
    ],
    explanation: { en: "XOR outputs 1 whenever carry into the MSB differs from carry out of the MSB - the exact signature of Two's Complement signed overflow.", ar: "تخرج بوابة XOR القيمة 1 كلما اختلف الحمل الداخل لبت الإشارة عن الحمل الخارج منه." }
  },
  {
    id: "S3Q-019", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Bitwise Operations", subtopic: "Bit Flags", difficulty: "easy", type: "code-output", slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: `READ = 1 << 0   # 1\nWRITE = 1 << 1  # 2\nEXEC = 1 << 2   # 4\nperms = READ | EXEC\nprint(bool(perms & WRITE), perms)`,
    question: { en: "What does the bitmask permissions check above print cleanly?", ar: "ما المخرجات الدقيقة لكود فحص أقنعة الصلاحيات البتية أعلاه؟" },
    correct: { en: "False 5", ar: "False 5" },
    distractors: [
      { en: "True 7 with WRITE implicitly flipped inside EXEC", ar: "True 7 مع تفعيل WRITE ضمناً داخل EXEC" },
      { en: "True 3 after clearing bit zero automatically", ar: "True 3 بعد تصفير البت الصفري تلقائياً" },
      { en: "False 2 dropping EXEC bit via bitwise AND", ar: "False 2 مع إسقاط بت EXEC بالمعامل AND" }
    ],
    explanation: { en: "READ (1) | EXEC (4) sets bits 0 and 2 -> 5 (`101_2`). Testing `perms & WRITE (2)` evaluates 0 -> False.", ar: "`READ | EXEC` يساوي `5` بالثنائي `101`، وفحص التقاطع مع `WRITE (2)` يعطي صفراً أي `False`." }
  },
  {
    id: "S3Q-020", unitId: "unit-binary-arithmetic-encoding", sessionId: "sess-bin-half-full-adder-alu",
    domain: "Pre-Programming", topic: "Binary Arithmetic", subtopic: "Bit Shifts", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "What is the arithmetic effect of shifting an unsigned binary integer left by 3 bits (`x << 3`) without overflow?", ar: "ما الأثر الرياضي لإزاحة عدد صحيح غير موقع لليسار بمقدار 3 بتات (`x << 3`) دون تجاوز السعة؟" },
    correct: { en: "Multiplies x cleanly by 8 (2^3)", ar: "يضرب قيمة x في 8 (أي 2 أس 3)" },
    distractors: [
      { en: "Divides x mathematically by 3 with truncated remainders", ar: "يقسم قيمة x رياضياً على 3 مع بتر الباقي العشري" },
      { en: "Adds constant literal decimal 3 onto low nibbles", ar: "يضيف الرقم العشري 3 إلى الخانات السفلى للعدد" },
      { en: "Inverts all 32 sign bits simultaneously like bitwise NOT", ar: "يعكس جميع البتات الـ 32 مثل عملية النفي البتي NOT" }
    ],
    explanation: { en: "Each left shift multiplies an integer by base 2; shifting 3 bits multiplies by 2^3 = 8 in a single CPU cycle.", ar: "كل إزاحة لليسار تضرب في 2؛ لذا الإزاحة 3 مرات تضرب في 8 خلال دورة معالج واحدة." }
  },

  // 3. unit-internet-web-basics | sess-iwb-tls-cookies-cors (S3Q-021 .. S3Q-030)
  {
    id: "S3Q-021", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "HTTPS & TLS", subtopic: "Encrypted Visibility", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "When you visit `https://bank.example/transfer?amt=100` over public café Wi-Fi, what remains visible to the café router?", ar: "عند فتح الرابط `https://bank.example/transfer?amt=100` عبر واي فاي عام، ما الذي يظل مرئياً لموجه الشبكة؟" },
    correct: { en: "Destination IP/hostname (SNI), not path or query params", ar: "عنوان IP واسم النطاق فقط، وليس المسار أو المعاملات" },
    distractors: [
      { en: "Full HTTP query parameters alongside cleartext JSON authentication bodies", ar: "كامل معاملات الرابط وجسم طلب JSON بدون أي تشفير" },
      { en: "Session cookies marked HttpOnly transmitted inside unencrypted HTML headings", ar: "كوكيز الجلسة HttpOnly داخل ترويسات HTML غير مشفرة" },
      { en: "Zero bits whatsoever including destination IP headers cleanly", ar: "لا يرى الموجه حتى عنوان IP الوجهة لتوجيه الحزمة" }
    ],
    explanation: { en: "IP packets need destination IP to route, and TLS ClientHello exposes SNI hostname unless ECH is used; full HTTP paths, headers, and query strings remain encrypted.", ar: "تحتاج الحزمة لعنوان IP للتوجيه واسم النطاق عند بدء المصافحة، بينما تُشفّر المسارات والبيانات." }
  },
  {
    id: "S3Q-022", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "Browser Caching", subtopic: "Cache-Control Semantics", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "What is the actual difference between `Cache-Control: no-cache` and `Cache-Control: no-store`?", ar: "ما الفرق الفعلي بين الترويستين `Cache-Control: no-cache` و`Cache-Control: no-store`؟" },
    correct: { en: "no-cache allows storage with revalidation; no-store forbids storing", ar: "تسمح no-cache بالتخزين مع إعادة الفحص؛ بينما no-store تمنع الحفظ نهائياً" },
    distractors: [
      { en: "no-store redirects browsers directly onto HTTP 304 cached assets permanently", ar: "تحوّل no-store المتصفح تلقائياً للرد برمز 304 المخزن" },
      { en: "no-cache wipes TLS certificates whereas no-store only flushes DNS lookup caches", ar: "تمسح no-cache الشهادات الأمنية بينما تفرغ no-store ذاكرة DNS فقط" },
      { en: "Both directives perform identical byte caching over immutable CDN JS assets", ar: "كلا الترويستين متطابقتان تماماً في تخزين ملفات CDN الثابتة" }
    ],
    explanation: { en: "`no-cache` caches locally yet mandates ETag/Last-Modified validation before reuse; `no-store` forbids saving confidential responses to disk/RAM caches.", ar: "`no-cache` تخزن نسخة لكن تشترط التحقق من الخادم قبل عرضها، أما `no-store` فتمنع أي حفظ للبيانات الحساسة." }
  },
  {
    id: "S3Q-023", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "Web Cookies", subtopic: "XSS Protection", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Why do security engineers mark session cookies with the `HttpOnly` flag?", ar: "لماذا يضيف المهندسون خاصية `HttpOnly` على كوكيز تسجيل الدخول؟" },
    correct: { en: "To block client JS scripts from reading session tokens", ar: "لمنع شيفرات JavaScript من قراءة رمز الجلسة" },
    distractors: [
      { en: "To restrict the browser strictly to cleartext port 80 HTTP without TLS encryption", ar: "لإجبار المتصفح على استخدام HTTP العادي على المنفذ 80 بلا تشفير" },
      { en: "To double maximum JSON payload size permitted inside multipart file uploads", ar: "لمضاعفة الحجم المسموح لرفع الملفات والصور في الطلبات" },
      { en: "To bypass server authentication checks cleanly across third-party cross-site POSTs", ar: "لتجاوز فحوصات التحقق من الهوية في الطلبات الخارجية" }
    ],
    explanation: { en: "Even if an XSS bug runs unauthorized JS on the page, `document.cookie` cannot inspect or steal `HttpOnly` cookies.", ar: "حتى مع وجود ثغرة XSS في الصفحة تعجز الشيفرة الخبيثة عن سحب الكوكي عبر `document.cookie`." }
  },
  {
    id: "S3Q-024", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "Web Caching", subtopic: "ETag Conditional", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "A client sends `If-None-Match: \"v42\"` matching the server's current resource version. Which HTTP status minimizes transfer size?", ar: "أرسل المتصفح `If-None-Match: \"v42\"` مطابقاً لنسخة الخادم الحالية. ما رمز الحالة الذي يوفر نقل الجسم كاملاً؟" },
    correct: { en: "304 Not Modified", ar: "304 Not Modified" },
    distractors: [
      { en: "500 Internal Server Crash requiring clean TCP reset", ar: "500 Internal Server Crash مع قطع الاتصال" },
      { en: "404 Resource Deleted permanently across all edge CDNs", ar: "404 Resource Deleted مع حذف النسخة من الشبكة" },
      { en: "201 Created re-downloading a brand-new full duplicate JSON copy", ar: "201 Created مع إعادة تنزيل نسخة كاملة جديدة" }
    ],
    explanation: { en: "304 confirms freshness with zero response body, letting the browser safely reuse its already-stored resource.", ar: "يؤكد الرمز 304 عدم تغير المورد بدون إرسال الجسم مما يوفر وقت الشبكة والبيانات." }
  },
  {
    id: "S3Q-025", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "Web Security", subtopic: "SameSite Cookies", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Which attack is mitigated by setting `SameSite=Lax` or `SameSite=Strict` on authentication cookies?", ar: "أي هجوم تقلصه إضافة `SameSite=Lax` أو `Strict` على كوكيز المصادقة؟" },
    correct: { en: "Cross-Site Request Forgery (CSRF)", ar: "هجمات تزوير الطلبات عبر المواقع (CSRF)" },
    distractors: [
      { en: "CPU L1 cache Spectre timing leaks across hyperthreaded BIOS execution", ar: "تسريبات توقيت الكاش داخل شرائح المعالج" },
      { en: "Physical SSD Flash cell degradation over millions of database writes", ar: "تلف خلايا الذاكرة في أقراص SSD بعد سنوات من الكتابة" },
      { en: "Integer wraparound inside offline recursive C++ factorial loops", ar: "تجاوز سعة الأعداد الصحيحة في حلقات الحساب المحلية" }
    ],
    explanation: { en: "SameSite prevents browsers from silently attaching auth cookies on unauthorized cross-origin state-changing requests submitted from evil third-party sites.", ar: "يمنع SameSite إرسال الكوكي تلقائياً من مواقع خارجية أخرى لتنفيذ أوامر باسم المستخدم." }
  },
  {
    id: "S3Q-026", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "TLS Defense", subtopic: "HSTS Header", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "What security risk does `Strict-Transport-Security (HSTS)` close after a user's first secure visit?", ar: "ما الخطر الذي تغلقه ترويسة `Strict-Transport-Security (HSTS)` بعد أول زيارة آمنة للموقع؟" },
    correct: { en: "SSL-stripping downgrade attacks back to cleartext HTTP", ar: "هجمات خفض التشفير وإعادة توجيه الضحية نحو HTTP غير الآمن" },
    distractors: [
      { en: "Slow O(N^2) nested sorting inside React frontend client component renderers", ar: "بطء خوارزميات الفرز داخل مكونات واجهة React" },
      { en: "SQL Cartesian cross-joins across unindexed relational foreign keys", ar: "أخطاء الضرب الديكارتي في استعلامات قواعد البيانات العلائقية" },
      { en: "Memory leaks created by forgetting to free dynamic heap pointers in C", ar: "تسريبات الذاكرة الناتجة عن نسيان تحرير المؤشرات في لغة C" }
    ],
    explanation: { en: "HSTS instructs the browser locally never to attempt plain `http://` connections to that host, upgrading to HTTPS automatically before a packet leaves.", ar: "تجبر HSTS المتصفح مسبقاً على استخدام HTTPS فقط لهذا النطاق فلا يتمكن المهاجم من خفض مستوى الاتصال." }
  },
  {
    id: "S3Q-027", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "Static Assets", subtopic: "Immutable Cache", difficulty: "medium", type: "scenario", slotIndex: 2,
    question: { en: "Why is `Cache-Control: public, max-age=31536000, immutable` safe ONLY for content-hashed asset URLs like `app.8f1c9a.js`?", ar: "لماذا يصلح `max-age=31536000, immutable` لمدة عام فقط للملفات المعنونة ببصمة المحتوى مثل `app.8f1c9a.js`؟" },
    correct: { en: "Any code update alters the filename hash so clients fetch fresh builds immediately", ar: "أي تحديث برمجي يغيّر اسم الملف فتطلبه المتصفحات فوراً كملف جديد" },
    distractors: [
      { en: "Because browser storage clears all hashed JavaScript bundles automatically every midnight", ar: "لأن المتصفحات تمسح كافة ملفات JavaScript المرقمة عند منتصف الليل تلقائياً" },
      { en: "Because unhashed index.html files convert CSS assets cleanly into UDP broadcasts", ar: "لأن ملفات index.html تحول التنسيقات إلى بث شبكة UDP" },
      { en: "Because HTTP immutable disables HTTPS certificate verification cleanly across CDNs", ar: "لأن immutable يلغي التحقق من شهادات الأمان عبر خوادم CDN" }
    ],
    explanation: { en: "Content hashing changes the URL on every code release, letting immutable caches last a full year safely without serving stale bugs.", ar: "تغير بصمة الملف يغيّر الرابط نفسه عند كل إصدار؛ فيستفيد المتصفح من الكاش لسنة كاملة دون تقديم نسخة قديمة." }
  },
  {
    id: "S3Q-028", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "Browser Architecture", subtopic: "Transport Security", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What guarantees does the `Secure` attribute enforce when attached to a `Set-Cookie` header?", ar: "ما الضمان الذي تفرضه إضافة السمة `Secure` عند إرسال ترويسة `Set-Cookie`؟" },
    correct: { en: "Cookie sends only over encrypted HTTPS channels", ar: "يُرسل الكوكي عبر اتصالات HTTPS المشفرة فقط" },
    distractors: [
      { en: "Cookie persists indefinitely inside SSD UEFI storage even across resets", ar: "يبقى الكوكي مخزناً للأبد في القرص حتى بعد فورمات النظام" },
      { en: "Cookie stays readable cleanly inside offline client JavaScript variables", ar: "يظل الكوكي مقروءاً بحرية لمتغيرات JavaScript المحلية" },
      { en: "Cookie forces DNS queries to route strictly over TCP instead of UDP", ar: "يجبر استعلامات DNS على المرور عبر TCP بدلاً من UDP" }
    ],
    explanation: { en: "`Secure` tells browsers never to attach the cookie over unencrypted plain HTTP requests.", ar: "تمنع سمة `Secure` المتصفح من إرفاق الكوكي مع أي طلب HTTP غير مشفر." }
  },
  {
    id: "S3Q-029", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "HTTP State", subtopic: "Stateless Protocol", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Because base HTTP is stateless, how do web platforms maintain logged-in user identity across clicks?", ar: "بما أن HTTP بطبيعته عديم الحالة (Stateless)، كيف تحفظ المنصات هوية المستخدم عبر الصفحات؟" },
    correct: { en: "Clients re-send signed tokens or cookies per request", ar: "يعيد العميل إرسال رمز جلسة أو كوكي موقعاً مع كل طلب" },
    distractors: [
      { en: "Routers store browser React state inside L2 switch CAM tables continuously", ar: "تحفظ الموجهات حالة المتصفح داخل جداول التبديل باستمرار" },
      { en: "HTTPS opens a permanent multi-year RAM variable tied to motherboard MACs", ar: "يفتح HTTPS متغيراً دائماً في الذاكرة مرتبطاً بعنوان MAC فقط" },
      { en: "DNS root servers execute PHP backend loops tracking active clicks", ar: "تشغل خوادم DNS الجذرية حلقات تتبع للنقرات النشطة" }
    ],
    explanation: { en: "Every HTTP request travels independently, so browsers send session cookies or Authorization bearer tokens on every call.", ar: "كل طلب مستقل بذاته؛ لذلك يرفق المتصفح بطاقة الهوية (كوكي أو توكن) مع كل طلب للخادم." }
  },
  {
    id: "S3Q-030", unitId: "unit-internet-web-basics", sessionId: "sess-iwb-tls-cookies-cors",
    domain: "Pre-Programming", topic: "HTTPS Foundations", subtopic: "Certificate Trust", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Beyond encrypting traffic, what second vital protection does an HTTPS X.509 certificate guarantee your browser?", ar: "إضافة إلى تشفير البيانات، ما الحماية الأساسية الثانية التي تضمنها شهادة X.509 في HTTPS لمتصفحك؟" },
    correct: { en: "Server authenticity proving you connect to the real domain owner", ar: "موثوقية الهوية وإثبات أنك تتحدث فعلاً مع الخادم الحقيقي للنطاق" },
    distractors: [
      { en: "Guaranteed 0 ms latency regardless of global submarine fiber distances", ar: "ضمان زمن استجابة 0 مللي ثانية بغض النظر عن المسافة الجغرافية" },
      { en: "Automatic optimization of quadratic nested JavaScript frontend loops", ar: "تحسين تلقائي للحلقات البرمجية البطيئة في واجهة الموقع" },
      { en: "Permission for client browser pages to run raw Linux kernel disk syscalls", ar: "سماح صفحات الويب بتنفيذ نداءات القرص في نواة النظام مباشرة" }
    ],
    explanation: { en: "Trusted Certificate Authorities cryptographically sign domain certificates so impostors cannot spoof your bank safely.", ar: "تُثبت الشهادات الموقعة من هيئات موثوقة أن الموقع هو الجهة الحقيقية وليس خادماً منتحلاً في المنتصف." }
  },

  // 4. unit-programming-concepts-foundations | sess-prg-linkers-runtimes-debug (S3Q-031 .. S3Q-040)
  {
    id: "S3Q-031", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Toolchains", subtopic: "Linker Error vs Syntax", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "A C++ build passes compilation smoothly on `main.o` yet fails with `undefined reference to initEngine()`. Which tool threw that error?", ar: "نجحت ترجمة `main.o` ثم فشل البناء برسالة `undefined reference to initEngine()`. أي أداة أصدرت الخطأ؟" },
    correct: { en: "The Linker resolving missing compiled function bodies", ar: "أداة الرابط (Linker) لعدم العثور على جسم الدالة المترجم" },
    distractors: [
      { en: "The preprocessor stripping whitespace comments cleanly before tokenization", ar: "مرحلة ما قبل المعالج أثناء إزالة التعليقات والمسافات" },
      { en: "The browser DNS cache resolving external HTTP API hostnames slowly", ar: "ذاكرة DNS في المتصفح أثناء جلب أسماء الخوادم الخارجية" },
      { en: "CPU Branch Prediction flushing speculative floating-point pipelines", ar: "وحدة التنبؤ بالتفرع عند تفريغ أنابيب الأعداد العائمة" }
    ],
    explanation: { en: "The compiler saw the declaration in a header; the Linker checks across object files and libraries to bind actual compiled code.", ar: "اعتمد المترجم على التصريح في الترويسة، ثم اكتشف الرابط غياب التنفيذ الفعلي عند دمج الملفات." }
  },
  {
    id: "S3Q-032", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Runtime Environments", subtopic: "JIT Compilation", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "How does a modern JIT compiler inside JVM, .NET CLR, or JS V8 boost performance beyond naive line-by-line interpretation?", ar: "كيف يرفع مترجم JIT داخل JVM و.NET وV8 السرعة فوق التفسير البسيط سطراً بسطر؟" },
    correct: { en: "Compiles hot executed bytecode into native CPU code", ar: "يترجم المقاطع المتكررة الساخنة إلى تعليمات معالج أصلية" },
    distractors: [
      { en: "Turns all RAM memory allocations cleanly into RAID 5 solid-state arrays", ar: "يحول كل تخصيصات الذاكرة تلقائياً إلى مصفوفة أقراص RAID 5" },
      { en: "Replaces UTF-8 source files globally with unvalidated dynamic raw binaries", ar: "يستبدل الملفات النصية فوراً بملفات ثنائية بلا أي فحص للأمان" },
      { en: "Routes nested recursive functions over local LAN HTTP webhook endpoints", ar: "يوجه استدعاءات الدوال عبر طلبات HTTP داخل الشبكة المحلية" }
    ],
    explanation: { en: "JIT runtimes profile execution at runtime and emit optimized machine code for frequently called functions/loops.", ar: "يراقب JIT الأجزاء الأكثر تشغيلاً ويترجمها أثناء العمل إلى لغة آلة مخصصة وسريعة جداً." }
  },
  {
    id: "S3Q-033", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Debugging", subtopic: "Reading Stack Traces", difficulty: "easy", type: "code-trace", slotIndex: 0,
    codeLanguage: "text",
    codeSnippet: `TypeError: Cannot read properties of undefined (reading 'price')\n  at applyDiscount (cart.ts:18)\n  at checkoutOrder (order.ts:44)\n  at handler (api.ts:9)`,
    question: { en: "Where in the call stack should an engineer examine the exact crashing property access first?", ar: "من أين يجب أن يبدأ المطور القراءة في مكدس الخطأ المرفق للوصول لموقع الانهيار المباشر؟" },
    correct: { en: "cart.ts line 18 inside applyDiscount", ar: "الملف cart.ts السطر 18 داخل دالة applyDiscount" },
    distractors: [
      { en: "api.ts line 9 because HTTP route endpoints crash before functions invoke", ar: "الملف api.ts السطر 9 لأن المسار ينهار قبل استدعاء الدوال الفرعية" },
      { en: "CPU L1 cache registers outside all TypeScript source maps permanently", ar: "سجلات الكاش L1 خارج ملفات TypeScript بشكل كامل" },
      { en: "Only the final closing curly brace of order.ts silently", ar: "فقط عند القوس الختامي لدالة order.ts بصمت" }
    ],
    explanation: { en: "Top-most stack frames show the immediate failure instruction (`cart.ts:18`), while frames below trace which callers supplied bad inputs.", ar: "أعلى إطار يحدد سطر الانهيار المباشر (`cart.ts:18`)، والإطارات التالية تكشف الدوال المستدعية." }
  },
  {
    id: "S3Q-034", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Build Pipeline", subtopic: "Object Files", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "What is stored inside intermediate `.o` / `.obj` object files generated during native C/C++ builds?", ar: "ماذا تحتوي ملفات الكائنات الوسيطة `.o` أو `.obj` الناتجة أثناء بناء برامج C/C++؟" },
    correct: { en: "Machine code with unresolved cross-file symbols", ar: "شيفرة آلة مترجمة تحتوي رموزاً منتظرة للربط عبر الملفات" },
    distractors: [
      { en: "CSS Flexbox layout grids rendered straight inside client browsers", ar: "شبكات تنسيق CSS الجاهزة للعرض داخل المتصفح" },
      { en: "Database SQLite transaction write-ahead logs backed onto SSD disks", ar: "سجلات معاملات قواعد البيانات المحفوظة على القرص" },
      { en: "TLS root authority signatures for remote HTTP reverse proxies", ar: "توقيعات شهادات الثقة لخوادم العبور العكسية" }
    ],
    explanation: { en: "Object files translate one unit into native opcodes plus symbol tables awaiting the Linker to stitch final addresses.", ar: "تجمع ملفات الكائنات تعليمات الآلة للملف الواحد مع جدول رموز يربطه الرابط لاحقاً." }
  },
  {
    id: "S3Q-035", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Debugging Practice", subtopic: "Scientific Method", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "What makes debugger breakpoints and watchpoints superior to random blind edits when fixing a tricky logic bug?", ar: "ما الذي يجعل نقاط التوقف Breakpoints ومراقبة المتغيرات أفضل من التعديلات العشوائية عند إصلاح خطأ منطقي؟" },
    correct: { en: "They expose exact runtime state to verify one hypothesis at a time", ar: "تكشف القيم الفعلية وقت التنفيذ لاختبار فرضية واضحة خطوة بخطوة" },
    distractors: [
      { en: "They permanently remove all memory garbage collection overhead in production APIs", ar: "تزيل تماماً عبء جامع القمامة من بيئات الإنتاج نهائياً" },
      { en: "They skip running compilation stages even after renaming C++ class names", ar: "تتخطى مرحلة المترجم كلياً حتى لو تغيرت أسماء الفئات" },
      { en: "They transform quadratic nested loops automatically into O(log N) trees", ar: "تحوّل الحلقات التربيعية تلقائياً إلى أشجار لوغاريتمية" }
    ],
    explanation: { en: "Pausing execution to inspect real runtime values avoids cascading guesswork fixes that break working paths.", ar: "التوقف وفحص المتغيرات الحقيقية يكشف موضع الخلل الفعلي بدل التخمين وإفساد أجزاء سليمة." }
  },
  {
    id: "S3Q-036", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Memory Management", subtopic: "Garbage Collection", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "What automated task does a Managed VM Garbage Collector (GC) handle in C#, Java, or JavaScript?", ar: "ما المهمة التي يتولاها جامع القمامة (GC) تلقائياً في بيئات التشغيل المدارة مثل C# وJava وJS؟" },
    correct: { en: "Reclaims unreachable heap objects safely without manual `free()` calls", ar: "تحرير كائنات الكومة غير القابلة للوصول تلقائياً دون استدعاء `free()` يدوياً" },
    distractors: [
      { en: "Deletes unused Git branches every time source compilation starts cleanly", ar: "حذف فروع Git المهملة تلقائياً عند كل عملية بناء للمشروع" },
      { en: "Indexes PostgreSQL relational foreign keys automatically during SQL joins", ar: "فهرسة المفاتيح الأجنبية في قواعد البيانات أثناء عمليات الربط" },
      { en: "Strips HTTPS certificates cleanly from user Chrome browser profiles", ar: "إزالة شهادات التشفير تلقائياً من ملفات متصفح المستخدم" }
    ],
    explanation: { en: "GCs trace live root pointers and reclaim orphaned heap allocations automatically, trading small pause/CPU overhead for safety against use-after-free bugs.", ar: "يتتبع جامع القمامة المراجع الحية ويحرر الكائنات المهملة تلقائياً لحماية البرامج من تسريبات وأخطاء المؤشرات." }
  },
  {
    id: "S3Q-037", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Error Classification", subtopic: "Static vs Runtime", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "When a script compiles cleanly and runs to completion yet returns `$12` instead of `$120` tax due to `price * 0.01`, which bug occurred?", ar: "عندما يعمل البرنامج دون أي توقف لكنه يطبع `12` بدل `120` بسبب ضرب السعر في `0.01`، ما تصنيف هذا الخطأ؟" },
    correct: { en: "A Logic Error", ar: "خطأ منطقي (Logic Error)" },
    distractors: [
      { en: "A Linker Undefined Reference blocking build binaries from outputting files", ar: "خطأ رابط يمنع إنتاج الملف التنفيذي أصلاً" },
      { en: "A Hardware POST Failure cutting electrical voltage on startup checks", ar: "عطل فحص العتاد POST أثناء تشغيل اللوحة الأم" },
      { en: "A Missing Semicolon Syntax Error inside preprocessing steps", ar: "خطأ نحوي في فاصلة منقوطة مفقودة أثناء التحليل اللفظي" }
    ],
    explanation: { en: "Valid syntax and valid execution produced mathematically wrong output because of an incorrect formula - a Logic Error.", ar: "البناء سليم والتنفيذ لم ينهر، لكن المعادلة خاطئة؛ وهذا هو تعريف الخطأ المنطقي." }
  },
  {
    id: "S3Q-038", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Debugging Techniques", subtopic: "Minimal Repro", difficulty: "medium", type: "scenario", slotIndex: 1,
    question: { en: "Why is creating a Minimal Reproducible Example (e.g., shrinking a 500-item failing test down to 2 elements) critical when debugging?", ar: "لماذا يعد تقليص المدخل الفاشل من 500 عنصر إلى أبسط مثال من عنصرين خطوة ذهبية أثناء التنقيح؟" },
    correct: { en: "Strips unrelated noise so the failing line stands out clearly", ar: "يزيل الضجيج غير المرتبط ليبرز السبب الجذري بوضوح فوري" },
    distractors: [
      { en: "Allows compilers to deploy unencrypted server containers into production cleanly", ar: "يسمح للمترجم بنشر حاويات غير مشفرة تلقائياً إلى الإنتاج" },
      { en: "Forces CPU registers to merge stack frames inside remote cloud proxies", ar: "يجبر السجلات على دمج إطارات المكدس داخل الخوادم السحابية" },
      { en: "Eliminates the need for automated unit or integration tests permanently", ar: "يلغي الحاجة لكتابة أي اختبارات وحدة وتكامل بعد ذلك" }
    ],
    explanation: { en: "Minimal repro cases remove irrelevant iterations so you can single-step through the exact faulty branch in seconds.", ar: "المثال الأصغر يلغي مئات اللفات الزائدة فتصل للحظة الخطأ الدقيقة في ثوانٍ." }
  },
  {
    id: "S3Q-039", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Libraries", subtopic: "Static vs Dynamic Linking", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "What tradeoff occurs when dynamically linking a shared OS library (`.so`/`.dll`) rather than static linking inside your binary?", ar: "ما الموازنة عند استخدام الربط الديناميكي لمكتبة مشتركة (`.dll`/`.so`) بدلاً من الربط الثابت داخل البرنامج؟" },
    correct: { en: "Smaller executables and shared RAM, needing compatible host libs", ar: "ملف تنفيذي أصغر ومشاركة للذاكرة، مع الاعتماد على توفر النسخة بالنظام" },
    distractors: [
      { en: "Zero execution speed possible until web browsers convert binaries cleanly", ar: "يتوقف التنفيذ تماماً حتى يحوّل المتصفح الملف التنفيذي" },
      { en: "Complete elimination of user permissions, capabilities, and kernel syscalls", ar: "إلغاء صلاحيات المستخدم ونداءات النواة بالكامل" },
      { en: "Disabling IEEE-754 floating rounding errors automatically across hardware ALUs", ar: "تعطيل أخطاء تقريب الأعداد العشرية العائمة تلقائياً" }
    ],
    explanation: { en: "Dynamic linking saves disk/RAM by sharing one OS library copy and patching security fixes centrally, at the cost of runtime library version dependency.", ar: "يقلص الربط الديناميكي حجم الملف ويسمح بتحديث المكتبة أمنياً مركزياً لكنه يشترط وجود نسخة متوافقة على الجهاز." }
  },
  {
    id: "S3Q-040", unitId: "unit-programming-concepts-foundations", sessionId: "sess-prg-linkers-runtimes-debug",
    domain: "Pre-Programming", topic: "Toolchain Pipeline", subtopic: "Build Errors", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "At which stage does missing a closing parenthesis `)` prevent an executable binary from being built?", ar: "في أي مرحلة يمنع نسيان قوس مغلق `)` بناء الملف التنفيذي للبرنامج؟" },
    correct: { en: "Compiler / Parser syntax analysis stage", ar: "مرحلة التحليل النحوي في المترجم (Compiler / Parser)" },
    distractors: [
      { en: "Post-launch Linux cgroup v2 memory quota enforcement", ar: "تطبيق حصص الذاكرة عبر cgroups بعد التشغيل الإنتاجي" },
      { en: "DNS lookup resolution over encrypted browser HTTPS calls", ar: "استعلام DNS أثناء اتصالات المتصفح المشفرة" },
      { en: "Disk RAID 5 parity reconstruction after single drive loss", ar: "إعادة بناء بت التكافؤ في مصفوفة RAID 5" }
    ],
    explanation: { en: "The compiler's parser halts immediately with a Syntax Error before emitting any object code or reaching the linker.", ar: "يتوقف المترجم فوراً عند مرحلة التحليل النحوي قبل توليد أي ملفات كائنات أو الوصول للرابط." }
  },

  // 5. unit-variables-foundations | sess-var-precision-float-const (S3Q-041 .. S3Q-050)
  {
    id: "S3Q-041", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Floating Point", subtopic: "Binary Fractions", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Why does `0.1 + 0.2 === 0.3` evaluate false in IEEE-754 double arithmetic across C++, JS, and Python?", ar: "لماذا يعطي التعبير `0.1 + 0.2 == 0.3` نتيجة خطأ في حساب IEEE-754 عبر معظم لغات البرمجة؟" },
    correct: { en: "1/10 repeats endlessly in binary and must round slightly", ar: "الكسر 1/10 دوري لانهائي بالثنائي فيقرب إلى أقرب 53 بت" },
    distractors: [
      { en: "Hardware CPUs randomly alter decimal outputs after running more than 3 threads", ar: "تغير المعالجات قيم الكسور عشوائياً بعد تشغيل أكثر من 3 خيوط" },
      { en: "All programming compilers treat `===` on floats strictly as string equality", ar: "تعامل المترجمات المساواة الثلاثية على الأرقام دائماً كمقارنة نصوص" },
      { en: "64-bit registers forbid additions unless operands convert into booleans first", ar: "ترفض مسجلات 64 بت الجمع ما لم تحول القيم إلى منطقية أولاً" }
    ],
    explanation: { en: "Just like 1/3 repeats in decimal (0.333...), 0.1 repeats infinitely in base-2 (`0.000110011..._2`), creating ~1e-17 rounding error.", ar: "تماماً كتكرار 1/3 في العشري، يتكرر 0.1 إلى ما لا نهاية في الثنائي فيظهر فرق تقريب طفيف عند الجمع." }
  },
  {
    id: "S3Q-042", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Numeric Hygiene", subtopic: "Currency Representation", difficulty: "easy", type: "scenario", slotIndex: 1,
    question: { en: "Which storage approach guarantees zero floating-point rounding drift in a banking & checkout ledger?", ar: "أي طريقة تخزين تضمن انعدام انحراف التقريب تماماً في دفاتر المحاسبة والبنوك؟" },
    correct: { en: "Store integer minor units (cents) or decimal types", ar: "تخزين القيم بالوحدات الصحيحة الصغرى (سنت/قرش) أو نوع decimal" },
    distractors: [
      { en: "Round 32-bit binary floats upward toward nearest powers of two at runtime", ar: "تقريب قيم float الثنائية لأقرب قوة للعدد 2 أثناء التشغيل" },
      { en: "Encode financial balances cleanly as ASCII URL query strings sorted weekly", ar: "ترميز الأرصدة المالية كنصوص عناوين ويب تفرز أسبوعياً" },
      { en: "Cast every account transaction dynamically through XOR parity hashes cleanly", ar: "تحويل كل معاملة مالية ديناميكياً عبر دوال التجزئة والـ XOR" }
    ],
    explanation: { en: "Integer cents (`1999`) or exact base-10 Decimal types eliminate base-2 fraction representation error altogether.", ar: "الوحدات الصحيحة (مثل القروش) أو الأنواع العشرية الدقيقة `decimal` تحفظ المبالغ دون أي تقريب ثنائي." }
  },
  {
    id: "S3Q-043", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Floating Comparison", subtopic: "Epsilon Tolerance", difficulty: "medium", type: "code-output", slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: `a = 0.1 + 0.2\nb = 0.3\nprint(abs(a - b) < 1e-9, a == b)`,
    question: { en: "What output does comparing floating totals with and without an epsilon tolerance produce?", ar: "ما الناتج المطبوع عند مقارنة الأعداد العائمة بهامش خطأ epsilon وبدونه؟" },
    correct: { en: "True False", ar: "True False" },
    distractors: [
      { en: "False False because subtraction overflows registers", ar: "False False بسبب تجاوز سعة الطرح في المسجل" },
      { en: "True True because Python promotes floats to cents", ar: "True True لأن بايثون تحول القيم تلقائياً لسنتات" },
      { en: "False True after rounding binary carries upward", ar: "False True بعد تقريب الحمل الثنائي للأعلى" }
    ],
    explanation: { en: "|0.30000000000000004 - 0.3| ~ 5.5e-17, strictly less than 1e-9 (True), while exact `==` returns False.", ar: "الفرق بينهما أصغر بكثير من `1e-9` لذا أول مقارنة صائبة، بينما المساواة التامة تعطي خطأً." }
  },
  {
    id: "S3Q-044", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Type Conversion", subtopic: "Narrowing Casts", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Why must a developer audit **narrowing** conversions (like `int64 -> int32` or `double -> int`) carefully?", ar: "لماذا تجب مراجعة التحويلات المضيّقة (مثل `int64 -> int32` أو `double -> int`) بحذر شديد؟" },
    correct: { en: "They can silently truncate fractions or lose high bits", ar: "قد تبتر الكسور أو تفقد البتات العليا بصمت دون إنذار" },
    distractors: [
      { en: "They double RAM allocation permanently inside kernel page caches", ar: "تضاعف استهلاك ذاكرة الرام بشكل دائم داخل صفحات النواة" },
      { en: "They upgrade insecure HTTP requests straight onto encrypted HTTPS links", ar: "ترقّي طلبات الشبكة العادية تلقائياً إلى قنوات مشفرة" },
      { en: "They freeze multi-core CPUs inside endless spinlock deadlocks", ar: "تجمّد أنوية المعالج في توقف مميت للأبد" }
    ],
    explanation: { en: "Casting a wider type into fewer bits drops fractional values or wraps large numbers silently if out of range.", ar: "إدخال قيمة أكبر في حاوية أصغر يبتر الفاصلة أو يقص الأرقام الكبيرة بصمت." }
  },
  {
    id: "S3Q-045", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Immutability", subtopic: "Const by Default", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "How does favoring `const` / `final` / `readonly` variables by default make large programs safer?", ar: "كيف تجعل كتابة المتغيرات باستخدام `const` أو `readonly` افتراضياً البرامج الكبيرة أكثر أماناً؟" },
    correct: { en: "Prevents accidental reassignments to values meant to stay fixed", ar: "تمنع إعادة التعيين العرضية لقيم يفترض بقاؤها ثابتة" },
    distractors: [
      { en: "Deletes garbage collector cycles automatically across all worker threads", ar: "تلغي دورات جامع القمامة تماماً في جميع الخيوط" },
      { en: "Compiles code into BIOS ROM before opening network UDP sockets", ar: "تحوّل الشيفرة إلى ذاكرة BIOS قبل فتح مقابس الشبكة" },
      { en: "Allows mutable array fields to expand safely beyond 64-bit pointer spaces", ar: "تسمح بتوسيع المصفوفات لأكثر من مساحة عناوين 64 بت" }
    ],
    explanation: { en: "Communicating immutability clearly narrows where state can change and catches accidental overwrites at compile time.", ar: "الإعلان عن الثبات يقلل نقاط التغيير الممكنة ويكشف أي محاولة تعديل خطأ أثناء الترجمة." }
  },
  {
    id: "S3Q-046", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "IEEE-754 Bounds", subtopic: "MAX_SAFE_INTEGER", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "Why does JavaScript's 64-bit float `Number` lose +1 integer precision beyond `2^53 - 1` (`9,007,199,254,740,991`)?", ar: "لماذا يفقد نوع `Number` في JavaScript دقة الزيادة بواحد بعد `2^53 - 1` (نحو 9 كوادريليون)؟" },
    correct: { en: "IEEE-754 double reserves 53 bits for the significand", ar: "يخصص معيار IEEE-754 double بالضبط 53 بت لقيمة الدلالة" },
    distractors: [
      { en: "Because browser V8 engines allocate the upper 32 bits purely to DOM cookies", ar: "لأن محرك V8 يحجز الـ 32 بت العليا لكوكيز المتصفح فقط" },
      { en: "Because JSON network payloads truncate numbers above six decimal digits safely", ar: "لأن صيغة JSON تقتطع أي رقم يتجاوز ست خانات تلقائياً" },
      { en: "Because CPUs physically convert integers larger than 50 bits directly into strings", ar: "لأن المعالجات تحوّل أي رقم أكبر من 50 بت إلى نص تلقائياً" }
    ],
    explanation: { en: "An IEEE-754 64-bit double splits into 1 sign bit, 11 exponent bits, and 52 explicit + 1 implicit significand bits (53 total).", ar: "يوزع 64 بت على بت إشارة و11 بت للأس و53 بت لدلالة الرقم؛ لذا تتقارب الفجوات فوق `2^53` وتحتاج `BigInt` أو `int64`." }
  },
  {
    id: "S3Q-047", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Operators", subtopic: "Implicit Coercion", difficulty: "medium", type: "code-output", slotIndex: 2,
    codeLanguage: "javascript",
    codeSnippet: `const qty = "3";\nconsole.log(qty + 2, Number(qty) + 2);`,
    question: { en: "What two outputs are logged by implicit string `+` vs explicit `Number()` conversion?", ar: "ما المخرجات الناتجة من الجمع الضمني مع النص مقابل التحويل الصريح بـ `Number()`؟" },
    correct: { en: "\"32\" 5", ar: "\"32\" 5" },
    distractors: [
      { en: "5 5 because + enforces numeric coercion automatically", ar: "5 5 لأن المعامل + يجبر التحويل لرقم دوماً" },
      { en: "\"32\" \"32\" treating Number() results strictly as strings", ar: "\"32\" \"32\" مع إبقاء نتيجة Number كنص" },
      { en: "NaN 5 throwing conversion errors on mixed operators", ar: "NaN 5 مع خطأ تحويل عند الخلط" }
    ],
    explanation: { en: "With one string operand, `+` performs string concatenation (`\"3\" + 2 = \"32\"`); parsing explicitly with `Number(\"3\")` gives `5`.", ar: "وجود نص مع `+` يدمجهما ليصبح `\"32\"`، بينما التحويل الصريح يعطي الجمع الصحيح `5`." }
  },
  {
    id: "S3Q-048", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Widening Casts", subtopic: "Safe Promotion", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Why is assigning an `int32` value into an `int64` variable considered a lossless **widening** conversion?", ar: "لماذا يعد نقل قيمة من `int32` إلى متغير `int64` تحويلاً موسّعاً آمناً لا يفقد أي بيانات؟" },
    correct: { en: "All 2^32 integers fit strictly inside int64's range", ar: "جميع قيم 32 بت الموقعة تقع بالكامل ضمن نطاق 64 بت" },
    distractors: [
      { en: "Because int64 truncates negative signs cleanly before adding epsilon tolerances", ar: "لأن int64 تحذف الإشارة السالبة أولاً قبل مقارنة الكسور" },
      { en: "Because compiler linkers strip unsigned widths statically off OS executables", ar: "لأن الرابط يزيل عرض البتات غير الموقعة من الملف التنفيذي" },
      { en: "Because dynamic heap GC converts small ints straight into IEEE floats", ar: "لأن جامع القمامة يحول الأعداد الصغيرة مباشرة لأرقام عشرية" }
    ],
    explanation: { en: "Sign-extending a 32-bit signed number into 64 bits preserves every bit exact and prevents any truncation.", ar: "تمديد الإشارة من 32 إلى 64 بت يحافظ على القيمة حرفياً دون بتر أو التفاف." }
  },
  {
    id: "S3Q-049", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "Arithmetic Division", subtopic: "Integer vs Float", difficulty: "medium", type: "code-trace", slotIndex: 0,
    codeLanguage: "cpp",
    codeSnippet: `int total = 9, count = 4;\ndouble wrongAvg = total / count;\ndouble rightAvg = static_cast<double>(total) / count;`,
    question: { en: "What values do `wrongAvg` and `rightAvg` receive in C++ / C# / Java?", ar: "ما القيمتان المخزنتان في `wrongAvg` و`rightAvg` في لغات مثل C++ وC# وJava؟" },
    correct: { en: "wrongAvg = 2.0 and rightAvg = 2.25", ar: "wrongAvg = 2.0 و rightAvg = 2.25" },
    distractors: [
      { en: "Both equal 2.25 because the target left-hand variable holds type double", ar: "كلاهما 2.25 لأن المتغير المستقبل على اليسار من نوع double" },
      { en: "wrongAvg = 3.0 rounding up while rightAvg = 2.0 truncates downward", ar: "wrongAvg = 3.0 بالتقريب للأعلى وrightAvg = 2.0 بالبتر" },
      { en: "Both raise divide-by-zero runtime exceptions unless modulo % runs first", ar: "كلاهما يطلق خطأ قسمة على الصفر ما لم تُحسب عملية الباقي أولاً" }
    ],
    explanation: { en: "`total / count` divides two `int`s FIRST yielding integer `2`, before promoting to `2.0`. Casting one operand to `double` triggers floating division `2.25`.", ar: "قسمة `int / int` تُنفذ كقسمة صحيحة (تساوي `2`) قبل تخزينها في `double`، أما تحويل أحد الطرفين إلى `double` قبل القسمة فيعطي `2.25`." }
  },
  {
    id: "S3Q-050", unitId: "unit-variables-foundations", sessionId: "sess-var-precision-float-const",
    domain: "Programming Fundamentals", topic: "IEEE Special Values", subtopic: "NaN Propagation", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "Under IEEE-754 rules, what surprising property holds true for `NaN` (`x === NaN`)?", ar: "وفق قواعد IEEE-754، ما الخاصية غير المتوقعة للقيمة الخاصة `NaN` عند مقارنتها بـ `x == NaN`؟" },
    correct: { en: "NaN is never equal even to itself (use `isNaN()`)", ar: "القيمة NaN لا تساوي حتى نفسها (افحصها عبر `isNaN()`)" },
    distractors: [
      { en: "NaN rounds smoothly upward toward MAX_SAFE_INTEGER inside array indices", ar: "تُقرّب NaN تلقائياً إلى أكبر عدد صحيح آمن في المصفوفات" },
      { en: "NaN converts cleanly into integer zero inside every relational SQL column", ar: "تتحول NaN تلقائياً إلى صفر صحيح داخل كل جداول SQL" },
      { en: "NaN terminates compiled C++ linkers cleanly at build startup", ar: "توقف NaN عملية الربط في المترجم فوراً عند البناء" }
    ],
    explanation: { en: "By IEEE-754 standard, any equality comparison against NaN returns False (`NaN === NaN` is False); dedicated `Number.isNaN()` / `std::isnan()` must be used.", ar: "تنص القاعدة المعيارية أن `NaN == NaN` يعطي `False` دوماً؛ لذا يجب استخدام دوال الفحص المخصصة مثل `isNaN()`." }
  },

  // 6. unit-conditions-foundations | sess-cond-truth-tables-state (S3Q-051 .. S3Q-060)
  {
    id: "S3Q-051", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "De Morgan's Laws", subtopic: "Negating AND", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "According to De Morgan's Law, how does `!(hasTicket && isNotExpired)` simplify cleanly?", ar: "حسب قانون دي مورغان، ما التبسيط الصحيح للعبارة `!(hasTicket && isNotExpired)`؟" },
    correct: { en: "!hasTicket || !isNotExpired", ar: "!hasTicket || !isNotExpired" },
    distractors: [
      { en: "!hasTicket && !isNotExpired forcing both failures together", ar: "!hasTicket && !isNotExpired باشتراط تحقق الفشلين معاً" },
      { en: "hasTicket || isNotExpired removing boolean negations entirely", ar: "hasTicket || isNotExpired بإلغاء كل إشارات النفي تماماً" },
      { en: "!(hasTicket) && isNotExpired keeping second half unnegated", ar: "!(hasTicket) && isNotExpired مع ترك الطرف الثاني دون نفي" }
    ],
    explanation: { en: "NOT distributes across AND by negating each operand and flipping `&&` to `||`.", ar: "توزيع النفي على عامل الوصل `&&` ينفي الطرفين ويقلب الوصل إلى `||`." }
  },
  {
    id: "S3Q-052", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Control Flow", subtopic: "Guard Clauses", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "How do Early Return Guard Clauses improve complex validation functions?", ar: "كيف تحسّن عبارات الحماية المبكرة (Early Return Guards) دوال التحقق المعقدة؟" },
    correct: { en: "Exit invalid cases upfront to keep main logic flat", ar: "تُخرج الحالات المرفوضة فوراً ليظل المسار الأساسي مسطحاً وواضحاً" },
    distractors: [
      { en: "Add 4 extra nested if-blocks wrapping every happy return line", ar: "تضيف 4 طبقات متداخلة من الشروط حول كل سطر عادي" },
      { en: "Skip running type coercion checks across all TypeScript parameters", ar: "تتجاوز فحوصات الأنواع لمتغيرات TypeScript تماماً" },
      { en: "Force function stacks to allocate objects inside shared RAM caches", ar: "تجبر الدوال على حفظ البيانات داخل الكاش المشترك للمعالج" }
    ],
    explanation: { en: "Returning early on invalid parameters flattens indentation pyramids and focuses reader attention cleanly on the primary path.", ar: "الخروج المبكر عند فشل الشروط المبدئية يزيل التداخل العميق ويجعل المسار السليم مباشراً للقراءة." }
  },
  {
    id: "S3Q-053", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Refactoring Conditionals", subtopic: "Lookup Dispatch", difficulty: "medium", type: "scenario", slotIndex: 0,
    question: { en: "You see 14 `else if (countryCode === 'XX') return fee;` branches in a billing utility. What clean refactor replaces them?", ar: "لديك 14 فرعاً متتالياً من `else if (code === 'XX') return fee;`. ما البديل الأنظف؟" },
    correct: { en: "A declarative dictionary/map lookup table (`FEES[code] ?? default`)", ar: "جدول قاموس وصفي (`FEES[code] ?? default`) في زمن O(1)" },
    distractors: [
      { en: "Rewriting all 14 branches inside a deeply nested recursive factorial loop", ar: "نقل الفروع الـ 14 داخل دالة عودية لحساب المضروب" },
      { en: "Converting billing fees into variable-length IEEE-754 floating NaNs", ar: "تحويل قيم الرسوم إلى قيم NaN غير معرفة داخل المعالج" },
      { en: "Storing billing rates statically across BIOS ACPI flash interrupts", ar: "حفظ تعرفات الرسوم داخل مقاطعات BIOS الثابتة في اللوحة الأم" }
    ],
    explanation: { en: "Mapping constant keys to constant outputs via a lookup object eliminates repetitive boilerplate and runs in O(1).", ar: "استبدال عشرات الشروط المتشابهة بقاموس بيانات يجعل الكود أقصر، أسهل صيانة، وأسرع وصولاً." }
  },
  {
    id: "S3Q-054", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Short-Circuiting", subtopic: "Safe Null Guards", difficulty: "medium", type: "code-trace", slotIndex: 1,
    codeLanguage: "typescript",
    codeSnippet: `if (user !== null && user.roles.includes("admin")) {\n  allowAccess();\n}`,
    question: { en: "Why does `user !== null && user.roles.includes('admin')` NOT crash when `user` is `null`?", ar: "لماذا لا ينهار الشرط `user !== null && user.roles.includes('admin')` عندما يكون `user` فارغاً `null`؟" },
    correct: { en: "Short-circuit AND skips evaluating the right expression once left is false", ar: "التقييم المختصر لـ AND يتخطى الطرف الأيمن فوراً لأن الطرف الأيسر خطأ" },
    distractors: [
      { en: "Because TypeScript converts `null.roles` safely into an integer array automatically", ar: "لأن TypeScript تحوّل `null.roles` تلقائياً إلى مصفوفة صحيحة فارغة" },
      { en: "Because JavaScript evaluates right-hand expressions first during conditional branches", ar: "لأن JavaScript تفحص الطرف الأيمن دائماً قبل الطرف الأيسر في الشروط" },
      { en: "Because OS virtual memory maps null pointers straight onto valid user cache lines", ar: "لأن الذاكرة الافتراضية تربط مؤشر null تلقائياً بكائن المستخدم الصالح" }
    ],
    explanation: { en: "Once the left side of `&&` evaluates `false`, the entire AND outcome is fixed to `false`, so JS/C++/Python stop before touching `user.roles`.", ar: "عندما يفشل الطرف الأيسر في `&&` يصبح الناتج النهائي `false` حتماً؛ فيتوقف التقييم ولا يلمس `user.roles`." }
  },
  {
    id: "S3Q-055", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Range Partitioning", subtopic: "Ordered Thresholds", difficulty: "medium", type: "debugging", slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: `def tier(pts: int) -> str:\n    if pts >= 100: return "Bronze"\n    elif pts >= 1000: return "Gold"\n    return "Starter"`,
    question: { en: "What logic bug hides in `tier(1500)` above?", ar: "ما الخطأ المنطقي الكامن في دالة `tier(1500)` أعلاه؟" },
    correct: { en: "Strictest range (>= 1000) sits after looser >= 100 and is unreachable", ar: "الشرط الأعلى (>= 1000) موضوع بعد الشرط الأوسع (>= 100) ولن يصل إليه التنفيذ أبداً" },
    distractors: [
      { en: "Missing else block causes Python syntax errors on compile time", ar: "غياب كلمة else يسبب فشلاً نحوياً فورياً عند التشغيل" },
      { en: "Integer >= comparison converts 1500 into IEEE negative infinity", ar: "المقارنة الأكبر أو يساوي تقلب الرقم 1500 إلى ما لا نهاية سالب" },
      { en: "String literal 'Gold' triggers linker undefined reference crashes", ar: "النص 'Gold' يسبب خطأ رابط برمجي عند الإرجاع" }
    ],
    explanation: { en: "1500 satisfies `>= 100` first, wrongly returning `\"Bronze\"`. Always place tightest upper thresholds (`>= 1000`) at the top.", ar: "1500 يحقق الشرط الأول `>= 100` فيخرج بـ `Bronze`؛ لذا ابدأ بالحد الأعلى أولاً." }
  },
  {
    id: "S3Q-056", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Switch Exhaustiveness", subtopic: "Enum Verification", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "What safety advantage comes from ending `switch` statements with an exhaustive `default` (or `never`) check?", ar: "ما الفائدة الوقائية من إنهاء جمل `switch` بحالة `default` صريحة أو فحص شمولي؟" },
    correct: { en: "Surfaces newly added enum variants instead of silent skips", ar: "تكشف فوراً أي قيمة جديدة تضاف للنوع بدلاً من تخطيها بصمت" },
    distractors: [
      { en: "Deletes obsolete C++ compiler object binaries from RAM disks", ar: "تحذف ملفات الكائنات القديمة تلقائياً من الذاكرة" },
      { en: "Upgrades switch lookups into network-distributed HTTP caching queries", ar: "تحوّل البحث الشرطي تلقائياً إلى استعلامات كاش شبكية" },
      { en: "Disables short-circuit checks inside sibling loop counters permanently", ar: "تعطل التقييم المختصر داخل الحلقات المجاورة للأبد" }
    ],
    explanation: { en: "Adding a 4th PaymentStatus enum value later triggers a compile-time `never` check or throws clearly instead of silently falling out.", ar: "عند إضافة حالة جديدة لاحقاً ينبهك المترجم أو المعالج الصريح بدل مرور الحالة بصمت بلا معالجة." }
  },
  {
    id: "S3Q-057", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Boolean Cleanliness", subtopic: "Returning Predicates", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Compare `if (age >= 18) return true; else return false;` vs `return age >= 18;`. Which engineering habit is preferred?", ar: "قارن بين كتابة `if (age >= 18) return true; else return false;` وبين `return age >= 18;`. أيهما أفضل؟" },
    correct: { en: "`return age >= 18;` directly - cleaner with zero redundant branching", ar: "`return age >= 18;` مباشرة لأنها أنظف وتختصر تفرعاً زائداً" },
    distractors: [
      { en: "Keep explicit `if/else` returns strictly because CPUs forbid returning comparison bools", ar: "إبقاء `if/else` دائماً لأن المعالجات تمنع إرجاع نتيجة المقارنة مباشرة" },
      { en: "Always double-wrap comparisons using bitwise strings like `Boolean('true')`", ar: "تغليف المقارنات دائماً بنصوص منطقية قبل الإرجاع" },
      { en: "Convert age thresholds into negative float modulo remainders first", ar: "تحويل العمر أولاً إلى باقي قسمة عشرية سالبة" }
    ],
    explanation: { en: "Boolean relational expressions already evaluate to `true` or `false`; wrapping them in `if/else return true/false` adds pointless clutter.", ar: "عبارات المقارنة تعطي قيمة منطقية بطبيعتها؛ فإرجاعها مباشرة أوضح وأقل تكراراً." }
  },
  {
    id: "S3Q-058", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "De Morgan's Laws", subtopic: "Negating OR", difficulty: "medium", type: "code-output", slotIndex: 1,
    codeLanguage: "python",
    codeSnippet: `p, q = False, True\nprint(not (p or q), (not p) and (not q), (not p) or (not q))`,
    question: { en: "What three booleans verify De Morgan's Law cleanly when `p = False` and `q = True`?", ar: "ما القيم المنطقية الثلاث المطبوعة لتحقيق قانون دي مورغان عندما `p = False` و`q = True`؟" },
    correct: { en: "False False True", ar: "False False True" },
    distractors: [
      { en: "True True False showing both laws identical", ar: "True True False بتطابق العبارات كلها" },
      { en: "False True False flipping operator precedence", ar: "False True False بسبب اختلاف أولوية العوامل" },
      { en: "True False True failing De Morgan identity", ar: "True False True وفشل التكافؤ المنطقي" }
    ],
    explanation: { en: "p or q is True -> not True is False. `(not p) and (not q)` = `True and False` = False (matching!). `(not p) or (not q)` = True.", ar: "أول تعبيرين متطابقان (`False`) تطبيقاً لقانون `not(p or q) == (not p) and (not q)` بينما الثالث يساوي `True`." }
  },
  {
    id: "S3Q-059", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Boolean Traps", subtopic: "Chained Inequalities", difficulty: "hard", type: "debugging", slotIndex: 2,
    codeLanguage: "cpp",
    codeSnippet: `int x = 100;\nif (1 <= x <= 10) {\n    cout << "In range";\n} else {\n    cout << "Out";\n}`,
    question: { en: "Why does C++ / JS print `" + "In range" + "` cleanly for `x = 100` in `if (1 <= x <= 10)`?!", ar: "لماذا تطبع لغة مثل C++ أو JavaScript عبارة `In range` رغم أن `x = 100` في الشرط `if (1 <= x <= 10)`؟" },
    correct: { en: "(1 <= 100) becomes true (1), and (1 <= 10) is true!", ar: "تُحسب (1 <= 100) فتصبح 1، ثم (1 <= 10) تعطي صحيح!" },
    distractors: [
      { en: "Because C++ promotes variable x = 100 dynamically inside modulo 10 buckets", ar: "لأن C++ تختزل قيمة x بباقي القسمة على 10 تلقائياً" },
      { en: "Because <= associates right-to-left skipping 100 silently during compilation", ar: "لأن المعامل يتجمع من اليمين لليسار متجاهلاً قيمة 100" },
      { en: "Because integer constants force short-circuit jumps across else branches", ar: "لأن الثوابت الرقمية تقفز فوق فرع else تلقائياً" }
    ],
    explanation: { en: "Unlike Python/math, C++/JS evaluate `1 <= x <= 10` left-to-right as `(1 <= 100) <= 10` -> `1 <= 10` -> true! Always write `1 <= x && x <= 10`.", ar: "على عكس الرياضيات وبايثون، تحسب C++ الترتيب من اليسار: ناتج `1 <= 100` هو `1` (true)، ثم تقارن `1 <= 10` فتصبح صائبة! اكتب دوماً `1 <= x && x <= 10`." }
  },
  {
    id: "S3Q-060", unitId: "unit-conditions-foundations", sessionId: "sess-cond-truth-tables-state",
    domain: "Programming Fundamentals", topic: "Partition Proofs", subtopic: "Mutual Exclusivity", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What characterizes a **Mutually Exclusive, Collectively Exhaustive** partition of conditional branches?", ar: "ما الذي يميز التقسيم المتنافي والشامل كلياً لفروع الشروط؟" },
    correct: { en: "Every input hits exactly one branch with zero gaps", ar: "كل إدخال ممكن يقع في فرع واحد فقط بلا أي ثغرات أو تداخل" },
    distractors: [
      { en: "All incoming inputs trigger two or more branches via fallthrough", ar: "كل إدخال يشغل فرعين فأكثر عبر التساقط بين الحالات" },
      { en: "Boundary values like zero cleanly skip all listed cases silently", ar: "القيم الحدية كالصفر تتخطى جميع الفروع بصمت" },
      { en: "Variables automatically mutate into floats between if evaluations", ar: "تتحول المتغيرات تلقائياً لأرقام عشرية أثناء فحص الشروط" }
    ],
    explanation: { en: "Zero gaps (collective exhaustion) plus zero overlap (mutual exclusivity) ensures deterministic handling across every edge input.", ar: "انعدام الفجوات وانعدام التداخل يضمنان معالجة حتمية واضحة لكل مدخل محتمل." }
  },

  // 7. unit-loops-foundations | sess-loop-complexity-sliding (S3Q-061 .. S3Q-070)
  {
    id: "S3Q-061", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Analysis", subtopic: "Triangular Nested Bounds", difficulty: "medium", type: "complexity", slotIndex: 0,
    codeLanguage: "cpp",
    codeSnippet: `for (int i = 0; i < n; i++) {\n  for (int j = i + 1; j < n; j++) {\n    work++;\n  }\n}`,
    question: { en: "How many times does `work++` run as a function of `n`?", ar: "كم مرة يتنفذ السطر `work++` بدلالة `n`؟" },
    correct: { en: "n * (n - 1) / 2 times, which is O(n^2)", ar: "n * (n - 1) / 2 مرة، أي بتعقيد O(n^2)" },
    distractors: [
      { en: "Strictly n * log2(n) times because j skips prior entries", ar: "بالضبط n * log2(n) مرة لأن j تتخطى العناصر السابقة" },
      { en: "Strict O(n) linear operations because j stops at index n", ar: "خطي O(n) فقط لأن العداد j يتوقف عند الحد n" },
      { en: "Exponential 2^n subsets computed cleanly per outer pass", ar: "أسي 2^n في كل دورة خارجية من الحلقة" }
    ],
    explanation: { en: "Summing (n-1) + (n-2) + ... + 1 equals n(n-1)/2, whose dominant quadratic term is still O(n^2).", ar: "مجموع المتسلسلة الحسابية من n-1 حتى 1 يساوي `n(n-1)/2` وهو تعقيد تربيعي يتطلب الحذر عند `n` الكبيرة." }
  },
  {
    id: "S3Q-062", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Optimization", subtopic: "Running Accumulator", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "How did storing `min_so_far` reduce best-time-to-buy-stock from O(N^2) down to a single O(N) pass?", ar: "كيف خفّض الاحتفاظ بمتغير `min_so_far` مسألة أفضل وقت للشراء والبيع من O(N^2) إلى O(N)؟" },
    correct: { en: "Replaced the inner historical scan with one O(1) prefix minimum", ar: "استبدل حلقة البحث الداخلية في الأيام السابقة بقيمة صغرى متراكمة في O(1)" },
    distractors: [
      { en: "Sorted the prices backwards inside kernel GPU floating registers", ar: "رتّب الأسعار تنازلياً داخل سجلات معالج الرسوميات" },
      { en: "Stored prices inside encrypted browser HttpOnly cookie tables", ar: "خزّن الأسعار داخل كوكيز متصفح مشفرة قبل الحساب" },
      { en: "Halved the input length randomly using ternary approximations", ar: "اختصر طول المصفوفة عشوائياً باستخدام البحث الثلاثي" }
    ],
    explanation: { en: "Each day `j` only cares about the smallest prior buy price, which updates incrementally in O(1) rather than rescanning `0..j-1` repeatedly.", ar: "في كل يوم يهمنا أصغر سعر سبق فقط، وتحديثه خطوة بخطوة يغني عن تكرار المسح السابق كاملاً." }
  },
  {
    id: "S3Q-063", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Hidden Complexity", subtopic: "In-Loop Costs", difficulty: "hard", type: "complexity", slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: `out = ""\nfor ch in large_chars:   # N = 150,000 chars\n    out += ch            # immutable strings reallocate copy on +=`,
    question: { en: "Why can naive immutable string concatenation `out += ch` inside an N-step loop degrade toward O(N^2) work in strict runtimes?", ar: "لماذا قد يبطئ تجميع النصوص غير المتغيرة بـ `+=` داخل حلقة من N لفة ليقترب من تعقيد O(N^2)؟" },
    correct: { en: "Allocating and copying growing prefixes sums up to 1+2+...+N bytes", ar: "إعادة تخصيص ونسخ السلسلة المتزايدة يجمع كلفة 1+2+...+N بايت" },
    distractors: [
      { en: "Because Unicode strings lock Linux kernel disk schedulers at every step", ar: "لأن النصوص تقفل مجدول الأقراص في نواة لينكس مع كل حرف" },
      { en: "Because loops over characters automatically execute binary sort internally", ar: "لأن الحلقات على المحارف تنفذ خوارزمية فرز داخلياً" },
      { en: "Because `+=` disables register caching across all hardware ALUs", ar: "لأن المعامل `+=` يعطل ذاكرة الكاش داخل المعالج تماماً" }
    ],
    explanation: { en: "In immutable-string engines without builder optimizations, copying 1+2+...+N chars costs O(N^2); appending to a list/buffer + `''.join()` stays strictly O(N).", ar: "نسخ السلسلة الطويلة في كل خطوة يكلف مساحة تراكمية تربيعية؛ الحل القياسي استخدام مخزن تجميع مثل `''.join()` أو `StringBuilder`." }
  },
  {
    id: "S3Q-064", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Bounds", subtopic: "Logarithmic Stepping", difficulty: "easy", type: "code-trace", slotIndex: 3,
    codeLanguage: "python",
    codeSnippet: `k = 1\ncount = 0\nwhile k < 100:\n    k *= 2\n    count += 1\nprint(count)`,
    question: { en: "What exact integer value does `print(count)` output?", ar: "ما الرقم الصحيح الدقيق الذي يطبعه هذا الكود؟" },
    correct: { en: "7 (reaching k = 128)", ar: "7 (يصل المتغير k إلى 128)" },
    distractors: [
      { en: "50 halving 100 by subtractions", ar: "50 بطرح 2 كل مرة من 100" },
      { en: "6 stopping right at k = 64", ar: "6 بالتوقف عند k = 64" },
      { en: "100 advancing k by one per beat", ar: "100 بزيادة k بمقدار 1 كل لفة" }
    ],
    explanation: { en: "k doubles: 1 -> 2 -> 4 -> 8 -> 16 -> 32 -> 64 -> 128 (now 128 < 100 is False) in 7 steps.", ar: "يتضاعف k سبع مرات ليبلغ 128 وحينها يصبح شرط `k < 100` خاطئاً وتتوقف الحلقة." }
  },
  {
    id: "S3Q-065", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Iteration Traps", subtopic: "Container Mutation", difficulty: "hard", type: "debugging", slotIndex: 0,
    question: { en: "What commonly breaks when removing elements from a dynamic array WHILE iterating forward using `for (let i = 0; i < arr.length; i++)`?", ar: "ما الخطأ الشائع عند حذف عناصر من مصفوفة أثناء السير عليها للأمام بفهرس `i++`؟" },
    correct: { en: "Shifted elements skip past `i` unchecked when elements move left", ar: "انزياح العناصر اللاحقة لليسار يجعل الفهرس i يقفز فوق العنصر التالي دون فحصه" },
    distractors: [
      { en: "RAM garbage collection permanently formats motherboard EFI bootloader sectors", ar: "يمسح جامع القمامة قطاعات محمل الإقلاع على القرص الصلب" },
      { en: "For loops turn array values automatically into signed floating NaNs", ar: "تتحول القيم داخل الحلقة تلقائياً إلى NaN عشرية" },
      { en: "Compilers reject `arr.length` syntax strictly inside browser codebases", ar: "يرفض المترجم استخدام خاصية الطول داخل المتصفحات" }
    ],
    explanation: { en: "Removing `arr[i]` slides `arr[i+1]` into slot `i`; incrementing `i++` next skips inspecting the slid element cleanly unless iterating backward or building a filtered copy.", ar: "عند حذف العنصر في الموضع `i` يتقدم التالي لموضعه فتقفز زيادة `i++` فوقه دون فحص! الحل بناء مصفوفة مصفاة أو السير للخلف." }
  },
  {
    id: "S3Q-066", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Performance", subtopic: "Early Exit", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "When checking if an array contains at least one invalid record, how does `break` / `return` affect best-case work?", ar: "عند التحقق مما إذا كانت مصفوفة تحتوي عنصراً غير صالح على الأقل، كيف يؤثر `break` أو `return` على الحالة المثلى؟" },
    correct: { en: "Stops scanning immediately upon first hit, saving useless trailing steps", ar: "يوقف المسح فوراً عند أول تطابق ويوفر فحص بقية العناصر دون داعٍ" },
    distractors: [
      { en: "Forces CPU loops to restart back from index zero twice for safety checks", ar: "يجبر الحلقة على إعادة البدء من الصفر مرتين للتحقق الأمني" },
      { en: "Converts quadratic O(N^2) sorts into exponential O(2^N) backtracking trees", ar: "يحوّل خوارزميات الفرز التربيعية إلى أشجار عودية أسية" },
      { en: "Locks dynamic heap buffers cleanly inside HTTP cookie storage slots", ar: "يثبّت مخازن الذاكرة داخل كوكيز متصفح الويب" }
    ],
    explanation: { en: "Early return upon witnessing the answer avoids wasted iterations once the boolean question is already settled.", ar: "ما دام الهدف إثبات وجود حالة واحدة، فمتابعة الحلقة بعد إيجادها مجرد عمل ضائع." }
  },
  {
    id: "S3Q-067", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Invariants", subtopic: "Invariant Verification", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "How does thinking in **Loop Invariants** help prevent subtle off-by-one bugs?", ar: "كيف يساعد تحديد **ثابت التكرار (Loop Invariant)** في منع أخطاء الحدود `±1` الخفية؟" },
    correct: { en: "States what stays true before and after every pass cleanly", ar: "يحدّد القاعدة التي تظل صائبة قبل كل دورة وبعدها بوضوح تام" },
    distractors: [
      { en: "Automatically bypasses OS kernel thread preemption switches permanently", ar: "يعطل تبديل سياق الخيوط في نواة نظام التشغيل تماماً" },
      { en: "Replaces every `for` loop unconditionally with remote SQL joins", ar: "يستبدل كل الحلقات البرمجية باستعلامات SQL عن بعد" },
      { en: "Rounds binary floats into 8-bit integer unsigned byte values", ar: "يقرّب الكسور العائمة إلى أعداد صحيحة غير موقعة بـ 8 بت" }
    ],
    explanation: { en: "Checking Initialization, Maintenance, and Termination against a crisp invariant guarantees boundaries are right at loop exit.", ar: "التحقق من ثبات القاعدة عند البداية وأثناء كل لفة وعند التوقف يضمن ضبط الفهارس ±1 بدقة." }
  },
  {
    id: "S3Q-068", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Asymptotic Feasibility", subtopic: "Constraint Budget", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "With input size N = 200,000, why must your loop avoid quadratic O(N^2) nesting under a 1-second server deadline?", ar: "إذا كان حجم المدخلات `N = 200,000` ومهلة الخادم ثانية واحدة، لماذا يجب تجنب حلقتين متداخلتين `O(N^2)`؟" },
    correct: { en: "N^2 (~4 * 10^10 ops) far exceeds ~10^8 ops/sec capacity", ar: "لأن N^2 (أربعين مليار خطوة) تفوق بكثير ميزانية ~10^8 خطوة بالثانية" },
    distractors: [
      { en: "Because compilers refuse compiling loops spanning beyond 100 array lines", ar: "لأن المترجم يرفض تجميع الحلقات التي تتجاوز 100 سطر مصفوفة" },
      { en: "Because O(N^2) loops drop network DNS TTL packets cleanly to zero", ar: "لأن الحلقات التربيعية تصفر مؤقتات DNS للشبكة تلقائياً" },
      { en: "Because DRAM modules hold strictly 10,000 bytes maximum across systems", ar: "لأن شرائح DRAM لا تتسع عموماً لأكثر من 10,000 بايت" }
    ],
    explanation: { en: "40 billion simple operations take minutes even on fast compiled C++, whereas an O(N) or O(N log N) refactor finishes in milliseconds.", ar: "أربعون مليار عملية تستغرق دقائق حتى في C++ المترجمة، بينما ينهي الحل الخطي `O(N)` العمل في أجزاء من الثانية." }
  },
  {
    id: "S3Q-069", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Control", subtopic: "Continue Statement", difficulty: "easy", type: "code-trace", slotIndex: 0,
    codeLanguage: "python",
    codeSnippet: `s = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    s += i\nprint(s)`,
    question: { en: "What sum is printed after filtering even iterations via `continue`?", ar: "ما المجموع الذي يُطبع بعد تخطي الأرقام الزوجية بأمر `continue`؟" },
    correct: { en: "9 (sum of 1 + 3 + 5)", ar: "9 (مجموع الأعداد الفردية 1 + 3 + 5)" },
    distractors: [
      { en: "15 adding all numbers because continue passes below", ar: "15 بجمع كل الأرقام لأن continue تمر للأسفل" },
      { en: "1 stopping permanently the moment i reaches number 2", ar: "1 بالتوقف التام بمجرد وصول العداد للرقم 2" },
      { en: "6 summing only even numbers before loop break", ar: "6 بجمع الأعداد الزوجية فقط قبل التوقف" }
    ],
    explanation: { en: "`continue` skips `s += i` for `i=2` and `i=4`, jumping cleanly to next iteration so odd `1+3+5 = 9` remain.", ar: "تقفز `continue` فوق السطر التالي عند الأعداد الزوجية فقط وتستمر الحلقة لتجمع `1 + 3 + 5 = 9`." }
  },
  {
    id: "S3Q-070", unitId: "unit-loops-foundations", sessionId: "sess-loop-complexity-sliding",
    domain: "Programming Fundamentals", topic: "Loop Design", subtopic: "Choosing Loop Kind", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "When is a `while` loop cleaner than a counter `for` loop?", ar: "متى يكون استخدام حلقة `while` أنظف وأوضح من حلقة عداد `for` تقليدية؟" },
    correct: { en: "When termination depends on dynamic condition rather than count", ar: "عندما يعتمد التوقف على شرط متغير أثناء العمل لا على عدد لفات معروف" },
    distractors: [
      { en: "Strictly whenever the loop runs faster than L1 CPU cache fetches", ar: "حصراً عندما يتفوق تنفيذ الحلقة على سرعة ذاكرة الكاش L1" },
      { en: "Whenever programmers want unlimited stack allocation overflows cleanly", ar: "عند الرغبة في تجاوز مكدس الاستدعاءات دون حدود" },
      { en: "Only when encrypting TLS X.509 RSA root browser keys cleanly", ar: "فقط عند تشفير شهادات المتصفح وجذور الأمان" }
    ],
    explanation: { en: "Use `for` for fixed/collection traversal counts and `while` for event/sentinel convergence like binary search (`lo <= hi`) or streaming.", ar: "تصلح `for` لعدد معروف أو عنصر فعنصر، بينما تتألق `while` عند تقليص مجال أو انتظار شرط توقف ديناميكي." }
  }
];

export const SESSION3_DEPTH10_PART1 = buildScopedQuestions(SPECS);
