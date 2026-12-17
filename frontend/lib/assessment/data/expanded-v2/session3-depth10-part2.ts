import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 8. unit-linear-search-foundations | sess-ls-simd-hybrid-tradeoffs (S3Q-071 .. S3Q-080)
  {
    id: "S3Q-071", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Linear Search Tradeoffs", subtopic: "Small Arrays", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Why can linear scan outperform binary search on a small contiguous array of 16 integers?", ar: "لماذا قد يتفوق البحث الخطي على البحث الثنائي في مصفوفة متجاورة صغيرة من 16 عدداً؟" },
    correct: { en: "Cache line locality and predictable branches beat midpoint hops", ar: "محلية الكاش وتوقع التفرع السهل يتفوقان على القفز العشوائي في المنتصف" },
    distractors: [
      { en: "Because binary search asymptotically runs in exponential O(2^N) complexity", ar: "لأن البحث الثنائي يعمل نظرياً بتعقيد أسي O(2^N) دوماً" },
      { en: "Because contiguous arrays skip compiling inside motherboard BIOS ROM slots", ar: "لأن المصفوفات المتجاورة لا تحتاج ترجمة داخل ذاكرة النظام" },
      { en: "Because CPU registers hold only linked-list addresses cleanly under 16 bytes", ar: "لأن مسجلات المعالج لا تقبل إلا مؤشرات القوائم المترابطة تحت 16 بايت" }
    ],
    explanation: { en: "16 ints fit inside a single 64-byte cache line with sequential prefetching and simple loop branches, avoiding midpoint mispredictions.", ar: "16 رقماً تشغل سطر كاش واحداً وتُقرأ بانتظام؛ فيتفادى المعالج إخفاقات التنبؤ وقفزات الذاكرة العشوائية." }
  },
  {
    id: "S3Q-072", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Search Economics", subtopic: "Amortizing Sort Cost", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "Given an unsorted array of N = 500,000 logs queried ONCE for a correlation ID, which method does the least work?", ar: "لديك مصفوفة سجلات غير مرتبة بحجم 500,000 وستبحث فيها **مرة واحدة فقط** عن معرف. ما الأسرع؟" },
    correct: { en: "Direct O(N) linear scan without pre-sorting", ar: "مسح خطي مباشر O(N) دون فرز مسبق" },
    distractors: [
      { en: "Merge Sort O(N log N) first followed strictly by Binary Search", ar: "الفرز بـ Merge Sort أولاً في O(N log N) ثم البحث الثنائي" },
      { en: "Insertion Sort O(N^2) first so lowest indices populate quickly", ar: "الفرز بالإدراج O(N^2) لضمان ظهور القيم في المقدمة" },
      { en: "Building two Red-Black trees across SSD swap sectors beforehand", ar: "بناء شجرتي Red-Black على قرص التخزين مسبقاً" }
    ],
    explanation: { en: "Sorting costs O(N log N) work (~9.5M ops) just to save one O(N) (~0.5M ops) single lookup.", ar: "تكلفة الفرز `O(N log N)` أضعاف تكلفة مسح واحد `O(N)`؛ الفرز يربح فقط عند تكرار عشرات الاستعلامات." }
  },
  {
    id: "S3Q-073", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Self-Organizing Search", subtopic: "Transpose vs MTF", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "Under skewed workloads where a few keys are queried repeatedly, what advantage does **Transpose** have over **Move-to-Front**?", ar: "في البيانات التي تُطلب فيها مفاتيح قليلة بكثافة، ما ميزة طريقة **Transpose** مقارنة بـ **Move-to-Front**؟" },
    correct: { en: "Promotes keys gradually 1 step so rare fluke hits stay near back", ar: "تُصعد المفاتيح خطوة بخطوة فلا تسيطر طلبات نادرة عابرة على المقدمة" },
    distractors: [
      { en: "Guarantees O(1) deterministic worst-case speed even on missing keys cleanly", ar: "تضمن زمناً ثابتاً O(1) حتى في أسوأ الحالات للعناصر غير الموجودة" },
      { en: "Forces sorted key order forever across every parallel array element", ar: "تحافظ على الترتيب التصاعدي الكامل لجميع العناصر باستمرار" },
      { en: "Eliminates array storage RAM completely via UEFI BIOS swap tricks", ar: "تلغي الحاجة لحجز أي ذاكرة للمصفوفة اعتماداً على BIOS" }
    ],
    explanation: { en: "Moving a found entry only one slot forward requires repeated requests to reach index 0, resisting temporary outliers.", ar: "نقل العنصر خانة واحدة للأمام مع كل طلب يرفع فقط العناصر المتكررة فعلاً نحو البداية." }
  },
  {
    id: "S3Q-074", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Complexity Bounds", subtopic: "Best/Average/Worst", difficulty: "easy", type: "complexity", slotIndex: 1,
    question: { en: "What is the Worst-Case time complexity of searching for an absent value inside an unsorted array of N items?", ar: "ما التعقيد الزمني لأسوأ حالة عند البحث عن قيمة غير موجودة داخل مصفوفة غير مرتبة من N عنصر؟" },
    correct: { en: "O(N) scanning every element cleanly", ar: "O(N) لفحص جميع العناصر حتى النهاية" },
    distractors: [
      { en: "O(log N) halving intervals automatically from index mid", ar: "O(log N) بتنصيف المجال تلقائياً عند المنتصف" },
      { en: "O(1) instant direct hardware indexing without inspecting items", ar: "O(1) بالوصول المباشر دون فحص القيم" },
      { en: "O(N log N) sorting array rows lazily mid-loop", ar: "O(N log N) لفرز الصفوف كسولاً أثناء الحلقة" }
    ],
    explanation: { en: "In an unsorted collection, proving absence requires checking all N positions once.", ar: "بما أن البيانات غير مرتبة، لا يمكن تأكيد الغياب إلا بعد فحص العناصر الـ N كلها." }
  },
  {
    id: "S3Q-075", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Space Overhead", subtopic: "In-Place Search", difficulty: "easy", type: "complexity", slotIndex: 2,
    question: { en: "How much auxiliary memory does standard iterative Linear Search consume?", ar: "ما مقدار الذاكرة المساعدة التي يستهلكها البحث الخطي التكراري القياسي؟" },
    correct: { en: "O(1) constant auxiliary space", ar: "O(1) مساحة ثابتة مساعدة" },
    distractors: [
      { en: "O(N) duplicating array buffers per iteration", ar: "O(N) لنسخ المصفوفة في كل تكرار" },
      { en: "O(N^2) allocating matrix index lookup rows", ar: "O(N^2) لحجز مصفوفة فهرسة ثنائية" },
      { en: "O(log N) call frames recursively across heaps", ar: "O(log N) لإطارات العودية في المكدس" }
    ],
    explanation: { en: "Iterative linear search uses just an integer index variable (`i`), running in strict O(1) extra space.", ar: "لا يحتاج البحث الخطي سوى متغير فهرس واحد `i` أي مساحة إضافية ثابتة `O(1)`." }
  },
  {
    id: "S3Q-076", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Linked List Search", subtopic: "Sequential Only", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Even if values inside a standard Singly Linked List are strictly sorted, why can't Binary Search beat O(N) on it?", ar: "حتى لو كانت قيم القائمة المترابطة (Linked List) مرتبة تماماً، لماذا يعجز البحث الثنائي عن تسريعها تحت O(N)؟" },
    correct: { en: "Midpoint jumping requires O(1) random indexing, missing in linked nodes", ar: "القفز إلى المنتصف يحتاج وصولاً فهرسياً في O(1)، والقائمة تفتقر إليه" },
    distractors: [
      { en: "Linked lists forbid negative integer comparisons cleanly across languages", ar: "تمنع القوائم المترابطة مقارنة الأرقام السالبة عبر اللغات" },
      { en: "Singly nodes allocate elements strictly inside immutable CSS HTTP headers", ar: "تخزن عقد القوائم المترابطة بياناتها في ترويسات HTTP الثابتة" },
      { en: "CPU caches freeze pointer loops whenever `next` links align sequentially", ar: "تتوقف الذاكرة المخبئية عندما تترتب الروابط تصاعدياً" }
    ],
    explanation: { en: "Finding index n/2 inside a singly linked list still costs O(n) hops sequentially, defeating O(log n) midpoint jumps.", ar: "الوصول إلى منتصف القائمة يتطلب تتبع المؤشرات خطوة خطوة بكلفة `O(N)` مما يبطل فائدة تنصيف المجال." }
  },
  {
    id: "S3Q-077", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Sentinel Technique", subtopic: "Guard Simplification", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "What branch comparison does classic **Sentinel Linear Search** eliminate inside the inner loop?", ar: "أي فحص شرطي متكرر تزيله تقنية **الحارس (Sentinel Search)** من داخل حلقة الفحص؟" },
    correct: { en: "Eliminates bounds check `i < n` on every iteration", ar: "تزيل فحص الحدود المتكرر `i < n` في كل خطوة داخل الحلقة" },
    distractors: [
      { en: "Eliminates checking whether `arr[i] == target` ever holds cleanly", ar: "تزيل فحص المساواة `arr[i] == target` نهائياً من الدالة" },
      { en: "Removes operating system kernel file descriptor limits unconditionally", ar: "تلغي حدود واصفات الملفات في نواة النظام بالكامل" },
      { en: "Skips sorting array keys prior to Merge Sort merges cleanly", ar: "تتجاوز شرط الفرز قبل مرحلة الدمج في Merge Sort" }
    ],
    explanation: { en: "Temporarily placing `target` at slot `n` guarantees the loop terminates solely on value match (`while arr[i] != target`), cutting checks by half per beat!", ar: "وضع القيمة المطلوبة كحارس في الخانة الإضافية يضمن التوقف حتماً، فيختصر فحص `i < n` داخل كل تكرار." }
  },
  {
    id: "S3Q-078", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Move-to-Front", subtopic: "Array Tracing", difficulty: "medium", type: "code-trace", slotIndex: 1,
    question: { en: "In `items = [12, 40, 8, 99, 51]`, after one **Transpose** lookup finds `99`, what state does `items` hold?", ar: "في المصفوفة `[12, 40, 8, 99, 51]`، بعد استعلام واحد عن `99` بطريقة **Transpose**، كيف يصبح الترتيب؟" },
    correct: { en: "[12, 40, 99, 8, 51]", ar: "[12, 40, 99, 8, 51]" },
    distractors: [
      { en: "[99, 12, 40, 8, 51] jumping straight to front", ar: "[99, 12, 40, 8, 51] بالقفز لأول فهرس مباشرة" },
      { en: "[8, 12, 40, 51, 99] sorting ascending completely", ar: "[8, 12, 40, 51, 99] بترتيب المصفوفة تصاعدياً بالكامل" },
      { en: "[12, 40, 8, 51, 99] pushing found item to tail", ar: "[12, 40, 8, 51, 99] بدفع العنصر لنهاية المصفوفة" }
    ],
    explanation: { en: "Transpose swaps found element `99` (index 3) strictly one step left with `8` (index 2).", ar: "تبدّل Transpose العنصر المكتشف `99` مع جاره السابق `8` خطوة واحدة فقط للأمام." }
  },
  {
    id: "S3Q-079", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Hybrid Algorithms", subtopic: "Query Count Cutoff", difficulty: "medium", type: "scenario", slotIndex: 2,
    question: { en: "When Q = 50,000 searches hit an array of N = 100,000 numbers, why is paying O(N log N) sort upfront overwhelmingly faster?", ar: "عند الحاجة لتنفيذ Q = 50,000 بحث على مصفوفة بحجم N = 100,000، لماذا يصبح دفع تكلفة الفرز المسبق O(N log N) أسرع بمراحل؟" },
    correct: { en: "Sorting once plus Q binary queries beats Q linear O(N) scans vastly", ar: "الفرز مرة واحدة ثم 50 ألف بحث ثنائي أسرع بأضعاف من 50 ألف مسح خطي" },
    distractors: [
      { en: "Because unsorted arrays cannot be accessed cleanly from L1 CPU SRAM caches", ar: "لأن المصفوفات غير المرتبة تمتنع عن التحميل في كاش المعالج L1" },
      { en: "Because Q binary searches automatically shrink N dynamically toward constant 1", ar: "لأن البحث الثنائي يمسح عناصر المصفوفة تلقائياً حتى يبقى عنصر واحد" },
      { en: "Because sorting eliminates garbage collection RAM sweeps across Node APIs", ar: "لأن الفرز يلغي دورات جامع القمامة في خوادم الويب نهائياً" }
    ],
    explanation: { en: "50,000 linear scans cost 5 * 10^9 ops (~60 sec); 1 sort + 50,000 binary lookups take ~2.5 * 10^6 ops (~0.02 sec)!", ar: "50 ألف مسح خطي يكلف مليارات العمليات، بينما فرز واحد + 50 ألف بحث ثنائي ينفذ في أجزاء من الثانية." }
  },
  {
    id: "S3Q-080", unitId: "unit-linear-search-foundations", sessionId: "sess-ls-simd-hybrid-tradeoffs",
    domain: "Algorithms", topic: "Linear Scan Bugs", subtopic: "Return Placement", difficulty: "easy", type: "debugging", slotIndex: 3,
    codeLanguage: "python",
    codeSnippet: `def find_idx(arr, t):\n    for i in range(len(arr)):\n        if arr[i] == t: return i\n        else: return -1`,
    question: { en: "What fatal flaw destroys `find_idx([4, 9, 2], 9)` above?", ar: "ما الخطأ القاتل في الدالة `find_idx([4, 9, 2], 9)` أعلاه؟" },
    correct: { en: "`else: return -1` exits after checking ONLY index 0", ar: "`else: return -1` تخرج من الدالة بعد فحص الفهرس 0 فقط" },
    distractors: [
      { en: "Python `range` iterates backwards starting cleanly at array tail N-1", ar: "تبدأ دالة `range` بالعكس من آخر عنصر نحو البداية دائماً" },
      { en: "Equality `==` mutates `arr[0]` permanently into integer -1", ar: "تغير علامة `==` قيمة أول عنصر في المصفوفة إلى -1" },
      { en: "Loops must hold `try/catch` TLS traps before indexing array numbers", ar: "تتطلب الحلقات كتل معالجة أخطاء TLS قبل قراءة الأرقام" }
    ],
    explanation: { en: "`return -1` must execute ONLY AFTER the entire loop finishes without returning a match; putting it inside `else` checks solely `arr[0]`!", ar: "إرجاع `-1` مكانه بعد انتهاء كامل الحلقة وليس بفرع `else` لأول عنصر؛ وإلا يتوقف البحث بعد عنصر واحد!" }
  },

  // 9. unit-binary-search-on-answer | sess-boa-prefix-kth-precision (S3Q-081 .. S3Q-090)
  {
    id: "S3Q-081", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Continuous Binary Search", subtopic: "Iteration Loops", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "Why can `while (hi - lo > 1e-12)` loop infinitely for `hi = 1e12` in continuous floating binary search?", ar: "لماذا قد تدور حلقة `while (hi - lo > 1e-12)` إلى ما لا نهاية عندما تصل `hi` إلى `1e12` في البحث العشري؟" },
    correct: { en: "Double 53-bit significand precision cannot represent steps smaller than ~1e-4 at 10^12", ar: "دقة 53 بت للـ double لا تستطيع التمييز بين أعداد متقاربة بأصغر من ~1e-4 عند مقياس 10^12" },
    distractors: [
      { en: "Because hardware ALUs reject subtraction whenever floating bounds exceed signed int16", ar: "لأن وحدة ALU تمنع الطرح متى تجاوزت الحدود العشرية مجال int16" },
      { en: "Because C++ compilers disable division operations inside while conditions cleanly", ar: "لأن مترجمات C++ تمنع القسمة داخل شروط حلقات while" },
      { en: "Because halving intervals converts IEEE floats automatically into boolean zeros", ar: "لأن تنصيف المجال يحول الأعداد العائمة تلقائياً إلى أصفار منطقية" }
    ],
    explanation: { en: "At magnitude 10^12 (~2^40), 13 leftover mantissa bits resolve only 2^-13 (~1.2e-4), causing `mid == lo` endlessly. Running 80-100 fixed iterations solves this cleanly.", ar: "عند قيمة 10^12 تكون أصغر فجوة يمثلها الـ `double` أكبر بكثير من `1e-12`؛ لذا حلقة ثابتة من 80 لفة أضمن وأدق." }
  },
  {
    id: "S3Q-082", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Kth-Smallest Search", subtopic: "Existence Proof", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "When binary searching `x` for smallest value with `count_le(x) >= K` in an N x N multiplication table, why MUST `x` actually exist in the table?", ar: "عند البحث الثنائي عن أصغر `x` يحقق `count_le(x) >= K` في جدول ضرب N x N، لماذا يجب حتماً أن توجد القيمة `x` داخل الجدول؟" },
    correct: { en: "Minimality means `count_le(x) > count_le(x-1)`, forcing at least one cell == x", ar: "لأن أصغر x يعني زيادة العداد عند x مقارنة بـ x-1، مما يثبت وجود خلية تساوي x فعلياً" },
    distractors: [
      { en: "Because prime tables guarantee every composite integer appears along column 0", ar: "لأن كل عدد صحيح دون استثناء يظهر دائماً في العمود الأول لجدول الضرب" },
      { en: "Because midpoints always land cleanly on odd diagonal square numbers first", ar: "لأن نقاط المنتصف تقع دوماً على مربعات القطر الفردية في الجدول" },
      { en: "Because floating eps rounding forces `count_le(x)` back downward automatically", ar: "لأن تقريب الأعداد العائمة يعيد ضبط العداد للأسفل تلقائياً" }
    ],
    explanation: { en: "If no table cell equaled `x`, then every cell `<= x` was already `<= x - 1`, contradicting `x` being minimal with count `>= K`!", ar: "لو لم يوجد `x` داخل الجدول لكانت جميع العناصر `<= x` هي نفسها `<= x - 1`؛ وهذا يناقض أن `x` أصغر قيمة تحقق الشرط!" }
  },
  {
    id: "S3Q-083", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Counting Predicates", subtopic: "Matrix Row Sum", difficulty: "medium", type: "code-trace", slotIndex: 2,
    codeLanguage: "python",
    codeSnippet: `def count_le(n: int, x: int) -> int:\n    return sum(min(n, x // i) for i in range(1, n + 1))\nprint(count_le(4, 6))`,
    question: { en: "In a 4x4 multiplication table, how many entries are `<= 6` (`count_le(4, 6)`)?", ar: "في جدول ضرب 4x4، كم خلية قيمتها أقل من أو تساوي 6 حسب `count_le(4, 6)`؟" },
    correct: { en: "10 entries", ar: "10 خلايا" },
    distractors: [
      { en: "6 entries along only row 1 and col 1", ar: "6 خلايا على امتداد الصف والعمود الأول فقط" },
      { en: "16 entries filling the whole 4x4 grid", ar: "16 خلية تغطي الجدول بالكامل" },
      { en: "4 entries matching strictly equal divisors", ar: "4 خلايا تطابق القواسم المتساوية فقط" }
    ],
    explanation: { en: "Row 1: min(4,6)=4. Row 2: min(4,3)=3. Row 3: min(4,2)=2. Row 4: min(4,1)=1. Total = 4+3+2+1 = 10!", ar: "الصف الأول 4، الثاني 3، الثالث 2، الرابع 1، والمجموع `4 + 3 + 2 + 1 = 10`." }
  },
  {
    id: "S3Q-084", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Parametric Bounds", subtopic: "64-Bit Overflow", difficulty: "medium", type: "debugging", slotIndex: 3,
    codeLanguage: "cpp",
    codeSnippet: `int lo = 0, hi = 2'000'000'000;\nint mid = (lo + hi) / 2;`,
    question: { en: "What hidden C++ bug explodes inside `(lo + hi) / 2` once `lo` advances near `1,500,000,000`?", ar: "ما الخطأ الخفي في سطر `(lo + hi) / 2` في C++ بمجرد أن يتقدم `lo` ليقارب `1,500,000,000`؟" },
    correct: { en: "Signed 32-bit `int` overflow turns `lo + hi` negative (~-7.9e8)", ar: "تجاوز سعة int الموقع 32 بت يقلب `lo + hi` لعدد سالب وفهرس خاطئ" },
    distractors: [
      { en: "Integer division promotes operands dynamically toward 64-bit NaNs", ar: "القسمة الصحيحة تحول المعاملات إلى NaN عشرية" },
      { en: "Compilers reject literals containing single-quote digit separators", ar: "المترجم يرفض الفواصل الفردية داخل ثوابت الأرقام" },
      { en: "Binary search becomes O(N^2) because `hi` exceeds 64K elements", ar: "يتحول البحث إلى O(N^2) لأن `hi` تجاوزت 64 ألفاً" }
    ],
    explanation: { en: "1.5B + 2.0B = 3.5B > INT_MAX (2.147B). Use `lo + (hi - lo) / 2` or 64-bit `long long` cleanly.", ar: "المجموع `3.5 * 10^9` يتعدى حد `INT_MAX` فيلتف للسالب! استخدم `long long` مع `lo + (hi - lo) / 2`." }
  },
  {
    id: "S3Q-085", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Continuous Reduction", subtopic: "Iteration Math", difficulty: "medium", type: "complexity", slotIndex: 0,
    question: { en: "Starting with width `[0, 10^9]`, after running 60 continuous binary-search halvings, how narrow is the final interval `hi - lo`?", ar: "عند البدء بمدى `[0, 10^9]` وتشغيل 60 لفة تنصيف عشري، ما دقة اتساع المجال المتبقي `hi - lo`؟" },
    correct: { en: "Roughly 10^-9 (sub-nanometer precision)", ar: "نحو 10^-9 (أدق من جزء من مليار)" },
    distractors: [
      { en: "Roughly 10^5 still spanning hundreds of thousands of values", ar: "نحو 10^5 أي ما زال يضم مئات الآلاف من القيم" },
      { en: "Strictly 1.0 locking further search solely to whole integer slots", ar: "بالضبط 1.0 مما يحصر النتيجة في الأعداد الصحيحة" },
      { en: "Around 16.6M because 60 splits divide merely linearly by 60", ar: "قرابة 16.6 مليون لأن القسمة خطية على 60 فقط" }
    ],
    explanation: { en: "2^60 ~ 1.15 * 10^18; dividing 10^9 by 1.15 * 10^18 yields ~8.6 * 10^-10, well below 10^-9 precision!", ar: "بما أن `2^60 > 10^18` فإن قسمة `10^9` على `2^60` تعطي هامش خطأ أقل من `10^-9`." }
  },
  {
    id: "S3Q-086", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Monotonicity Check", subtopic: "Core Invariant", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "What strict condition must predicate `check(x)` satisfy before Binary Search on Answer can solve an optimization task?", ar: "ما الشرط الصارم الذي يجب أن تحققه دالة الفحص `check(x)` قبل تطبيق البحث الثنائي على الإجابة؟" },
    correct: { en: "Monotonic truth step (all False then all True, or reverse)", ar: "رتابة الانتقال (كل القيم False تليها كل القيم True أو العكس)" },
    distractors: [
      { en: "check(x) must randomly return alternating True/False patterns cleanly", ar: "أن تتناوب الدالة بين True وFalse بشكل متقطع على خط الأعداد" },
      { en: "Every element inside input arrays must already be identical zero", ar: "أن تتساوى كل عناصر المصفوفة المدخلة مع الصفر تماماً" },
      { en: "check(x) must execute strictly inside O(N^2) nested database locks", ar: "أن تعمل الدالة حصراً داخل حلقات O(N^2) على قاعدة البيانات" }
    ],
    explanation: { en: "Non-monotonic alternating predicates (TFTFT) invalidate halving because discarding half might accidentally throw away the optimum!", ar: "إذا لم تكن الدالة رتيبة (تقلب بين صواب وخطأ عدة مرات) قد نحذف النصف الذي يحوي الإجابة الصحيحة." }
  },
  {
    id: "S3Q-087", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Minimax vs Maximin", subtopic: "Branch Update Direction", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "When maximizing the minimum gap `D` (`TTTTFFFF`, last True), what do you update inside `if (check(mid))`?", ar: "عند تعظيم الحد الأدنى للمسافة `D` (حيث `TTTTFFFF` ونبحث عن آخر True)، كيف تحدث المجال عندما ينجح `check(mid)`؟" },
    correct: { en: "Record `ans = mid` and search higher: `lo = mid + 1`", ar: "احفظ `ans = mid` وابحث عن قيمة أكبر عبر `lo = mid + 1`" },
    distractors: [
      { en: "Move lower via `hi = mid - 1` immediately discarding larger feasible gaps", ar: "حرّك للأسفل بـ `hi = mid - 1` رافضاً القيم الأكبر الممكنة" },
      { en: "Return immediately on first hit without probing larger `mid` candidates", ar: "أرجع أول قيمة mid تصادفك دون اختبار قيم أكبر منها" },
      { en: "Invert lo and hi pointers swapping minimization bounds directly", ar: "اقلب مؤشري lo وhi معاً لعكس اتجاه المصفوفة" }
    ],
    explanation: { en: "Since `mid` works and we want the largest possible valid D, save `ans = mid` and step right (`lo = mid + 1`).", ar: "بما أن `mid` صالحة ونريد تعظيم النتيجة، نحتفظ بها ونوسع البحث يميناً نحو الأرقام الأكبر." }
  },
  {
    id: "S3Q-088", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Ternary Search", subtopic: "Unimodal Curves", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Unlike monotonic Binary Search, what shape function does **Ternary Search** find the extremum (min/max) on?", ar: "على عكس البحث الثنائي الرتيب، على أي شكل دوال يبحث **البحث الثلاثي (Ternary Search)** عن القيمة القصوى أو الصغرى؟" },
    correct: { en: "Unimodal functions (strictly decreasing then increasing, or vice versa)", ar: "الدوال أحادية القمة أو القاع (تتناقص ثم تتزايد، أو العكس)" },
    distractors: [
      { en: "Chaotic multi-peak sine waves holding dozens of local minima", ar: "الموجات متعددة القمم التي تحوي عشرات القيم المحلية المتكررة" },
      { en: "Unsorted random integer lists with zero smooth continuity", ar: "المصفوفات العشوائية غير المرتبة عديمة النمط" },
      { en: "Flat constant-value functions returning zero across every domain x", ar: "الدوال الثابتة التي تعطي صفراً عند جميع المدخلات" }
    ],
    explanation: { en: "Comparing `f(m1)` and `f(m2)` safely discards one outer third strictly when the function has a single valley or single peak.", ar: "مقارنة `f(m1)` مع `f(m2)` تحذف ثلثاً خارجياً بأمان فقط عندما تملك الدالة قاعاً أو قمة وحيدة." }
  },
  {
    id: "S3Q-089", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Initial Bounds", subtopic: "Array Split Range", difficulty: "easy", type: "scenario", slotIndex: 0,
    question: { en: "When splitting array `nums` into `K` contiguous subarrays to minimize the largest subarray sum, what must initial `lo` equal?", ar: "عند تقسيم مصفوفة `nums` إلى `K` أجزاء لتقليل أكبر مجموع فرعي، كم يجب أن تساوي البداية `lo` مبدئياً؟" },
    correct: { en: "max(nums), since no part can split a single element", ar: "أكبر عنصر `max(nums)` لأن أي جزء يضم عنصراً كاملاً على الأقل" },
    distractors: [
      { en: "0 allowing check(0) to pretend empty subarrays hold positive items", ar: "صفر لتسمح لـ check(0) بتجاهل العناصر الموجبة" },
      { en: "sum(nums) setting lo equal to hi cleanly from iteration zero", ar: "مجموع المصفوفة كلها متساوياً مع الحد الأعلى hi" },
      { en: "min(nums) which ignores heavier entries in single-item groups", ar: "أصغر عنصر فقط متجاهلاً العناصر الكبيرة في المجموعة" }
    ],
    explanation: { en: "Every element must belong to some subarray, so max subarray sum is at least `max(nums)` (when K = N) and at most `sum(nums)` (when K = 1).", ar: "لا بد أن ينتمي أكبر عنصر لمجموعة ما؛ لذا أقل سقف منطقي هو `max(nums)` وأعلى سقف هو `sum(nums)`." }
  },
  {
    id: "S3Q-090", unitId: "unit-binary-search-on-answer", sessionId: "sess-boa-prefix-kth-precision",
    domain: "Algorithms", topic: "Runtime Estimation", subtopic: "Check Cost", difficulty: "medium", type: "complexity", slotIndex: 1,
    question: { en: "Which complexity represents searching answer space `[1, 10^14]` when `check(mid)` takes `O(N log N)` for `N = 10^5`?", ar: "ما التقدير الدقيق للبحث على مدى `[1, 10^14]` إذا كانت دالة `check(mid)` تستغرق `O(N log N)` لـ `N = 10^5`؟" },
    correct: { en: "O(N * log N * log(MaxAns)) (~8 * 10^7 ops, tight near 1s!)", ar: "O(N * log N * log(MaxAns)) أي نحو 80 مليون عملية قريبة من حد 1 ثانية" },
    distractors: [
      { en: "Pure O(log(MaxAns)) completing cleanly inside 47 CPU cycles total", ar: "O(log(MaxAns)) فقط أي 47 عملية معالج إجمالاً" },
      { en: "Exponential O(2^N) overflowing memory before sorting integers", ar: "أسي O(2^N) يستهلك الذاكرة قبل الفرز" },
      { en: "Cubic O(N^3) needing hours for 100 elements", ar: "تكعيبي O(N^3) يتطلب ساعات لـ 100 عنصر" }
    ],
    explanation: { en: "47 outer iterations * (N log N ~ 1.7M) ~ 80M ops: pre-sorting outside binary search drops `check(mid)` down to `O(N)`, cutting runtime 17x cleanly!", ar: "سحب الفرز ليكون مرة واحدة قبل البحث يحوّل `check(mid)` إلى `O(N)` ويسرّع البرنامج بنحو 17 ضعفاً." }
  },

  // 10. unit-cp-introduction | sess-cpi-stress-testing-stl (S3Q-091 .. S3Q-100)
  {
    id: "S3Q-091", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Debugging Hygiene", subtopic: "Stress Testing", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "What two components do contestants pair inside a randomized local stress-test script to catch WA edge bugs?", ar: "ما المكونان اللذان يقرنهما المتسابق في اختبار الضغط العشوائي محلياً لاكتشاف حالات الخطأ WA؟" },
    correct: { en: "Simple brute-force oracle + fast candidate over tiny random cases", ar: "حل بسيط بطيء مضمون + الحل السريع على آلاف الحالات العشوائية الصغيرة" },
    distractors: [
      { en: "External remote REST API databases caching DNS HTTP headers", ar: "خوادم قواعد بيانات عن بعد مع ترويسات DNS المؤقتة" },
      { en: "Manual BIOS firmware checks inspecting RAID storage checksums", ar: "فحوصات BIOS اليدوية لبتات التكافؤ في الأقراص" },
      { en: "CSS visual layout snapshots tested across WebGL frame buffers", ar: "لقطات تنسيق CSS المختبرة داخل مخازن الرسوميات" }
    ],
    explanation: { en: "Even an O(2^N) brute-force oracle solves N <= 8 instantaneously and immediately spots greedy flaws or off-by-one bugs against fast solutions.", ar: "الحل البسيط المضمون يعطي الإجابة القطعية في جزء من الثانية للمدخلات الصغيرة فيفضح أخطاء الحل السريع فوراً." }
  },
  {
    id: "S3Q-092", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "C++ Unsigned Trap", subtopic: "Size Underflow", difficulty: "medium", type: "debugging", slotIndex: 3,
    codeLanguage: "cpp",
    codeSnippet: `vector<int> a; // empty\nfor (int i = 0; i < a.size() - 1; i++) {\n    cout << a[i];\n}`,
    question: { en: "What occurs at runtime on empty `vector<int> a` in the loop guard `i < a.size() - 1`?", ar: "ماذا يحدث وقت التشغيل عندما يكون المتجه `a` فارغاً في شرط `i < a.size() - 1`؟" },
    correct: { en: "Unsigned wrap turns `0 - 1` into `SIZE_MAX`, causing out-of-bounds crash", ar: "التفاف الطرح غير الموقع يحول `0 - 1` إلى رقم ضخم فينهار البرنامج" },
    distractors: [
      { en: "The loop skips cleanly with zero iterations matching `i < -1` safely", ar: "تتخطى الحلقة بأمان لأن قيمة الطرح تساوي `-1`" },
      { en: "C++ automatically appends a sentinel zero into vector `a` dynamically", ar: "تضيف C++ عنصراً حارساً صفرياً داخل المتجه تلقائياً" },
      { en: "Compilation halts cleanly emitting a syntax error at `- 1`", ar: "يتوقف المترجم فوراً عند البناء برسالة خطأ نحوي" }
    ],
    explanation: { en: "Since `a.size()` is unsigned `size_t`, `0ULL - 1` underflows to ~1.84e19, making `i < 1.84e19` true and crashing on `a[0]`. Always cast `(int)a.size()`!", ar: "لأن `.size()` من نوع غير موقع، فإن `0 - 1` يلتف لأكبر قيمة موجبة فتقرأ الحلقة `a[0]` من متجه فارغ وتنهار؛ حوّلها إلى `(int)a.size()` دائماً." }
  },
  {
    id: "S3Q-093", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Output Performance", subtopic: "Endl Flush TLE", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Why does replacing `endl` with `'\\n'` rescue printing 200,000 answers from TLE?", ar: "لماذا ينقذ استبدال `endl` بالمحرف `'\\n'` برنامجاً يطبع 200,000 سطر من انتهاء المهلة TLE؟" },
    correct: { en: "Avoids 200,000 costly OS output-buffer flushes", ar: "يتجنب 200,000 عملية تفريغ قسري مكلفة لمخزن الإخراج بالنظام" },
    distractors: [
      { en: "Automatically pre-sorts printed answers ascending inside heap vectors", ar: "يفرز الأرقام المطبوعة تصاعدياً تلقائياً قبل إخراجها" },
      { en: "Switches integer printing seamlessly onto floating-point registers", ar: "ينقل الطباعة الصحيحة إلى مسجلات الأعداد العائمة" },
      { en: "Enables zero-copy HTTP TLS certificate compression on output ports", ar: "يفعّل ضغط شهادات TLS مباشرة على منفذ الطباعة" }
    ],
    explanation: { en: "`endl` appends newline AND flushes stdout via an OS write syscall per line; `'\\n'` batches thousands of lines efficiently.", ar: "يستدعي `endl` النظام لتفريغ المخزن عند كل سطر، بينما يجمع `'\\n'` المخرجات في دفعات سريعة." }
  },
  {
    id: "S3Q-094", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Float Formatting", subtopic: "Fixed Precision", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "Why must geometry or probability CP solutions print `cout << fixed << setprecision(10)` rather than `setprecision(10)` alone?", ar: "لماذا يجب كتابة `cout << fixed << setprecision(10)` في مسائل الهندسة والاحتمالات بدلاً من `setprecision(10)` وحدها؟" },
    correct: { en: "Prevents unwanted `1.23e+08` scientific notation and ensures 10 decimal digits", ar: "يمنع الطباعة بالصيغة العلمية ويثبّت 10 خانات عشرية بعد الفاصلة" },
    distractors: [
      { en: "Forces float output to round cleanly upward toward integer multiples of 10", ar: "يجبر الطباعة العشرية على التقريب لأقرب مضاعف للرقم 10" },
      { en: "Converts floating IEEE registers natively into 64-bit unsigned hex bits", ar: "يحول المسجلات العشرية إلى ترميز ست عشري بدون فاصلة" },
      { en: "Disables signed overflow checks across C++ arrays automatically", ar: "يعطل فحص تجاوز السعة عبر مصفوفات C++ تلقائياً" }
    ],
    explanation: { en: "Without `fixed`, `setprecision(10)` formats total significant digits and drops into scientific `e+` notation on values >= 10^10.", ar: "بدون `fixed` يضبط الأمر إجمالي الأرقام المعنوية وليس الخانات بعد الفاصلة، وقد يطبع `1e+07` التي ترفضها بعض المنصات." }
  },
  {
    id: "S3Q-095", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Reproducible Randomness", subtopic: "mt19937 Seed", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Why do C++ contestants prefer `mt19937 rng(42)` over legacy C `rand()` when stress testing?", ar: "لماذا يفضّل المتسابقون في C++ المولد `mt19937 rng(42)` على الدالة القديمة `rand()` في اختبارات الضغط؟" },
    correct: { en: "Full 32/64-bit range and deterministic seeded replay on failure", ar: "مدى كامل 32/64 بت وإمكانية إعادة إنتاج نفس الحالة الفاشلة ببذرة ثابتة" },
    distractors: [
      { en: "Because `rand()` allocates multi-gigabyte Red-Black trees per random roll", ar: "لأن دالة `rand()` تبني شجرة Red-Black في الذاكرة مع كل استدعاء" },
      { en: "Because `mt19937` translates Python bytecode natively into browser CSS styles", ar: "لأن `mt19937` يترجم بايثون مباشرة إلى أنماط متصفح" },
      { en: "Because `rand()` causes compile-time syntax errors under GCC C++17 builds", ar: "لأن `rand()` تمنع الترجمة نحوياً في معيار C++17 الحديث" }
    ],
    explanation: { en: "Windows `RAND_MAX` can be tiny (32,767), missing 10^9 corner arrays, whereas `mt19937` yields high-quality uniform numbers across full 32-bit ints.", ar: "دالة `rand()` في بعض الأنظمة لا تتجاوز `32767`، بينما يولد `mt19937` نطاقاً كاملاً موحداً وقابلاً للتكرار عبر بذرة ثابتة." }
  },
  {
    id: "S3Q-096", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Fast I/O Safety", subtopic: "Untie Warning", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Once `ios::sync_with_stdio(false); cin.tie(nullptr);` is active, which bug causes scrambled I/O?", ar: "بعد تفعيل `ios::sync_with_stdio(false); cin.tie(nullptr);`، ما الخطأ الذي يبعثر القراءة والكتابة؟" },
    correct: { en: "Mixing `cin`/`cout` with C `scanf`/`printf` on same runs", ar: "الخلط بين `cin`/`cout` ودوال C مثل `scanf`/`printf` في نفس التشغيل" },
    distractors: [
      { en: "Reading signed 64-bit `long long` numbers above 10^9 bounds", ar: "قراءة أعداد صحيحة `long long` تتجاوز المليار" },
      { en: "Using standard C++ vector push_back allocations inside loops", ar: "استخدام إضافة العناصر في `std::vector` داخل الحلقات" },
      { en: "Printing `'\\n'` instead of `endl` across integer outputs", ar: "طباعة المحرف `'\\n'` بدلاً من `endl`" }
    ],
    explanation: { en: "Desynchronizing C and C++ streams separates their buffers, causing out-of-order reads/writes if `scanf`/`cin` mix.", ar: "فصل تزامن تدفقات C وC++ يمنح كل منهما مخزناً مستقلاً؛ فالخلط بينهما يخلخل ترتيب القراءة والطباعة." }
  },
  {
    id: "S3Q-097", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "STL Bounds", subtopic: "Map Access Pitfall", difficulty: "hard", type: "debugging", slotIndex: 0,
    codeLanguage: "cpp",
    codeSnippet: `map<int, int> mp;\nif (mp[999] > 0) cout << "exists";`,
    question: { en: "What unintended side effect does checking existence via `if (mp[key] > 0)` in C++ `std::map` cause?", ar: "ما الأثر الجانبي غير المقصود لفحص وجود مفتاح في `std::map` عبر `if (mp[key] > 0)`؟" },
    correct: { en: "Inserts `(key, 0)` into map, bloating memory and iteration counts", ar: "يدرج المفتاح بقيمة 0 تلقائياً في الخريطة مما يضخّم حجمها وعدد عناصرها" },
    distractors: [
      { en: "Triggers instant segmentation fault crash whenever key 999 misses", ar: "يسبب انهيار الذاكرة فوراً عند غياب المفتاح 999" },
      { en: "Sorts values descending rather than keeping sorted unique keys", ar: "يرتب القيم تنازلياً بدلاً من المفاتيح التصاعدية" },
      { en: "Deletes adjacent keys from map memory buckets cleanly", ar: "يحذف المفاتيح المجاورة من الخريطة تلقائياً" }
    ],
    explanation: { en: "`mp[k]` default-constructs a 0 entry if absent! Always probe membership cleanly via `mp.count(k)` or `mp.find(k) != mp.end()`.", ar: "المعامل `[k]` ينشئ عنصراً جديداً بقيمة صفرية عند غيابه؛ استخدم `mp.count(k)` أو `mp.find(k)` للفحص الآمن." }
  },
  {
    id: "S3Q-098", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "STL Memory", subtopic: "Array Passing", difficulty: "medium", type: "debugging", slotIndex: 1,
    codeLanguage: "cpp",
    codeSnippet: `int dfs(int u, vector<vector<int>> adj) { /* ... */ }`,
    question: { en: "Why does calling recursive `dfs` above quickly score **TLE & MLE** when V = 100,000?", ar: "لماذا يحصل استدعاء دالة `dfs` أعلاه بسرعة على أحكام TLE وMLE عند `V = 100,000`؟" },
    correct: { en: "Missing `&` copies the entire graph vector on every single call", ar: "غياب علامة المرجع `&` ينسخ كامل الرسم البياني في الذاكرة مع كل استدعاء عودي" },
    distractors: [
      { en: "Because int return types forbid passing nested 2D vectors inside C++", ar: "لأن نوع الإرجاع int يمنع تمرير المتجهات الثنائية في C++" },
      { en: "Because parameter `u` overflows signed 8-bit registers past vertex 127", ar: "لأن المعامل `u` يتجاوز حد 8 بت بعد العقدة رقم 127" },
      { en: "Because vector destructors force hard-drive journaling syncs per return", ar: "لأن مدمّرات المتجه تجبر القرص الصلب على كتابة سجل Journaling" }
    ],
    explanation: { en: "Passing containers by value (`vector<vector<int>> adj`) deep-copies O(V+E) bytes per recursive node! Always pass `const auto&`.", ar: "التمرير بالقيمة دون `&` ينسخ الرسم البياني كله في كل خطوة عودية؛ مرّر دائماً بالمرجع `const &`." }
  },
  {
    id: "S3Q-099", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Hash Hacking", subtopic: "Custom Hash", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "Why can standard C++ `unordered_map<long long, int>` surprisingly hit TLE on deterministic adversarial contest hacks?", ar: "لماذا قد يسقط `std::unordered_map` في TLE مفاجئ أمام مدخلات هجومية مصممة في المسابقات؟" },
    correct: { en: "Predictable power-of-two identity hashes collide O(N) into one bucket", ar: "تجزئة الأعداد الافتراضية ثابتة ويمكن إجبار آلاف المفاتيح على التصادم في خانة واحدة O(N)" },
    distractors: [
      { en: "Because hash maps require sorting inputs every insert with O(N^2) loops", ar: "لأن خرائط التجزئة تعيد الفرز التربيعي بعد كل إدراج" },
      { en: "Because unordered_map reads disk files over OS kernel syscalls", ar: "لأنها تقرأ من القرص الصلب عبر نداءات النظام في كل بحث" },
      { en: "Because hash buckets reject storing integer values larger than 10^5", ar: "لأن خانات التجزئة ترفض تخزين الأرقام الأكبر من مائة ألف" }
    ],
    explanation: { en: "GCC libstdc++ uses fixed prime bucket steps with identity integer hashing, letting hackers force O(N^2) chain collisions unless randomized `splitmix64` custom hashes or `map` are used.", ar: "دالة التجزئة الافتراضية قابلة للتنبؤ في هجمات Anti-Hash؛ لذا يضيف المتسابقون ملحاً عشوائياً (`splitmix64`) أو يعتمدون `gp_hash_table`." }
  },
  {
    id: "S3Q-100", unitId: "unit-cp-introduction", sessionId: "sess-cpi-stress-testing-stl",
    domain: "Competitive Programming", topic: "Constraint Reading", subtopic: "Max Subarray Bounds", difficulty: "easy", type: "scenario", slotIndex: 3,
    question: { en: "A problem gives `N <= 100,000` elements up to `10^9` each and asks for total array sum. What minimum variable type avoids WA overflow?", ar: "تعطي المسألة مصفوفة بطول `N <= 100,000` وقيم حتى `10^9` وتطلب المجموع الكلي. ما أقل نوع متغير يمنع تجاوز السعة؟" },
    correct: { en: "64-bit integer (`long long` / `int64`)", ar: "عدد صحيح 64 بت (`long long` / `int64`)" },
    distractors: [
      { en: "32-bit signed `int` peaking cleanly near 2 * 10^9", ar: "نوع `int` الموقع بـ 32 بت ذو سقف 2 مليار تقريباً" },
      { en: "16-bit unsigned integer holding up to 65,535 bytes", ar: "نوع صحيح غير موقع 16 بت يسع حتى 65,535 فقط" },
      { en: "32-bit single-precision `float` holding 24 mantissa bits", ar: "عدد عشري عائم `float` 32 بت بدقة 24 بت دلالة" }
    ],
    explanation: { en: "Max sum reaches `10^5 * 10^9 = 10^14`, blowing far past 32-bit int (`2.14e9`) and precision of 32-bit float; 64-bit signed holds up to `9.22e18` cleanly.", ar: "المجموع الأقصى `10^14` يتجاوز سقف 32 بت (`2 * 10^9`)، كما يفقد `float` الأعداد الدقيقة؛ وحده `int64` يتسع له بسهولة." }
  },

  // 11. unit-se-fundamentals | sess-se-fund-tradeoffs-adr (S3Q-101 .. S3Q-110)
  {
    id: "S3Q-101", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Engineering Discipline", subtopic: "Chesterton's Fence", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Before removing a seemingly redundant validation rule from a legacy billing module, what does Chesterton's Fence dictate?", ar: "قبل إزالة قاعدة تحقق تبدو مكررة من وحدة فواتير قديمة، بماذا يلزمك مبدأ سياج تشيسترتون (Chesterton's Fence)؟" },
    correct: { en: "Trace why the guard was placed first before deleting or refactoring it", ar: "تتبّع السبب الذي وُضعت لأجله أصلاً قبل حذفها أو إعادة كتابتها" },
    distractors: [
      { en: "Delete all unfamiliar checks swiftly to lower PR cyclomatic complexity scores", ar: "احذف كل القيود غير المألوفة فوراً لتقليل تعقيد الدالة في المراجعة" },
      { en: "Bypass git blame logs and rename functions blindly across unrelated services", ar: "تجاهل سجل git وأعد تسمية الدوال عشوائياً عبر الخدمات" },
      { en: "Skip running staging regression suites to avoid exposing dead legacy behavior", ar: "تخطَّ اختبارات الانحدار لتفادي اكتشاف سلوك موروث مهمل" }
    ],
    explanation: { en: "Mysterious safeguards often prevent subtle external partner failures; auditing history ensures removing the check doesn't revive an old outage.", ar: "القيود الغريبة غالباً ما تحمي من أخطاء حقيقية في الإنتاج؛ فهم تاريخها عبر Git يمنع إرجاع أعطال منسية." }
  },
  {
    id: "S3Q-102", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Design Quality", subtopic: "Velocity Crossover", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why does Martin Fowler's Design Stamina Hypothesis show clean modular design wins speed cleanly after the initial month?", ar: "لماذا تثبت فرضية التحمل التصميمي تفوّق التصميم النظيف على البرمجة السريعة العشوائية بعد الأسابيع الأولى؟" },
    correct: { en: "Uncoupled clean modules let changes ship smoothly instead of bogging in regressions", ar: "الوحدات المفصولة تتيح إضافة الميزات بثبات دون الغرق في إصلاح أعطال متشابكة" },
    distractors: [
      { en: "Because compilers stop evaluating unit test assertions cleanly past week four", ar: "لأن المترجمات تتوقف عن فحص تأكيدات الاختبارات بعد الأسبوع الرابع" },
      { en: "Because databases automatically convert normalized tables into flat spreadsheets", ar: "لأن قواعد البيانات تحوّل الجداول المطبعة إلى ملفات نصية تلقائياً" },
      { en: "Because agile teams drop continuous integration entirely after the MVP launch", ar: "لأن فرق Agile تتخلى عن خطوط البناء والاختبار فور الإطلاق الأولي" }
    ],
    explanation: { en: "Dirty shortcuts borrow fast initial days while creating tangled coupling that slashes long-term feature delivery below crawling speed.", ar: "التصميم المتشابك يعطي تسارعاً مؤقتاً ثم يشل التطوير بتضاعف الأعطال الجانبية، بينما يحافظ التصميم النظيف على سرعة ثابتة." }
  },
  {
    id: "S3Q-103", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Dependency Hygiene", subtopic: "Tradeoff Analysis", difficulty: "medium", type: "scenario", slotIndex: 2,
    question: { en: "An engineer wants to import a heavy 40-transitive-dependency npm library solely to format dates like `YYYY-MM-DD`. What is the engineering concern?", ar: "يرغب مطور في استيراد مكتبة ضخمة تجر 40 اعتمادية فرعية لمجرد تنسيق تاريخ `YYYY-MM-DD`. ما القلق الهندسي هنا؟" },
    correct: { en: "Adds supply-chain CVE surface, bloat, and future upgrade tax for 5 lines of stdlib code", ar: "تضخم الحزمة وسطح ثغرات سلسلة التوريد وكلفة الترقيات مقابل 5 أسطر قياسية" },
    distractors: [
      { en: "Date strings cause floating IEEE-754 underflow exceptions in HTTP routers", ar: "نصوص التواريخ تسبب أخطاء تقريب IEEE-754 في الموجهات" },
      { en: "npm packages delete browser SameSite HttpOnly cookie safeguards automatically", ar: "حزم npm تمسح إعدادات أمان كوكيز المتصفح تلقائياً" },
      { en: "CPU caches forbid calling external open-source packages inside strict TypeScript", ar: "ذاكرة المعالج تمنع استدعاء حزم مفتوحة المصدر في TypeScript" }
    ],
    explanation: { en: "Small focused built-in utilities beat hauling dozens of external transitive packages with security patch and breaking-upgrade burdens.", ar: "كتابة دالة قياسية قصيرة أرخص وأأمن بكثير من جر عشرات الاعتماديات وثغراتها الأمنية لمهمة بسيطة." }
  },
  {
    id: "S3Q-104", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Technical Debt", subtopic: "Prudent vs Reckless", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "When is taking on intentional Technical Debt acceptable in a mature engineering organization?", ar: "متى يُعد تقبّل الدين التقني بشكل واعٍ ومقصود قراراً هندسياً مقبولاً؟" },
    correct: { en: "Behind clean interfaces with logged ticket and scheduled payoff", ar: "خلف واجهات نظيفة مع توثيق التذكرة وجدولة السداد بوضوح" },
    distractors: [
      { en: "Whenever developers copy-paste unverified payment functions silently", ar: "كلما نسخ المطورون شيفرات الدفع بسرعة وصمت دون اختبارات" },
      { en: "By permanently deleting CI regression suites before holiday launches", ar: "عبر حذف اختبارات التكامل نهائياً لتسريع إطلاق المواسم" },
      { en: "When bypassing code reviews completely becomes default squad culture", ar: "عندما يصبح تخطي مراجعة الشيفرة عادة دائمة للفريق" }
    ],
    explanation: { en: "Prudent deliberate debt ships crucial market validations quickly while isolating sloppy internals behind safe contracts for scheduled cleanup.", ar: "الدين التقني المدروس يحقق سرعة السوق المؤقتة مع حصر الخطر خلف حدود معمارية وتحديد موعد لتنظيفه." }
  },
  {
    id: "S3Q-105", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Code Commenting", subtopic: "Why vs What", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Which kind of inline comment adds the highest lasting value for future engineers reading code?", ar: "أي نوع من التعليقات البرمجية يقدم أعلى قيمة دائمة للمهندسين الذين يقرؤون الشيفرة مستقبلاً؟" },
    correct: { en: "Documenting non-obvious business constraints or subtle WHY reasons", ar: "توثيق السبب الخفي (WHY) أو القيد الخارجي غير الظاهر في أسطر الكود" },
    distractors: [
      { en: "Repeating obvious syntax like `i++ // increment i by one step`", ar: "تكرار الواضح حرفياً مثل كتابة تعليق يشرح أن `i++` تزيد العداد بواحد" },
      { en: "Leaving huge blocks of commented-out dead helper code silently", ar: "ترك مئات الأسطر المعطلة بالتعليقات داخل الملفات احتياطاً" },
      { en: "Pasting weekly team meeting attendee lists directly atop every class", ar: "لصق قائمة حضور الاجتماع الأسبوعي في رأس كل فئة" }
    ],
    explanation: { en: "Code already shows *how/what* it does; good comments preserve historical invariants, partner quirks, and *why* alternatives were rejected.", ar: "الشيفرة تشرح *ماذا* تفعل بنفسها؛ أما التعليق القوي فيحفظ *لماذا* فُرض هذا القيد وما الخطر الذي يمنعه." }
  },
  {
    id: "S3Q-106", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Architecture Over Time", subtopic: "Time Dimension", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "In Google's definition, how does Software Engineering fundamentally differ from short-lived Programming?", ar: "حسب تعريف هندسة البرمجيات الحديثة، ما البعد الأساسي الذي يميزها عن مجرد البرمجة الآنية؟" },
    correct: { en: "Engineering integrates team scale, time, and cost of changes", ar: "الهندسة تدير الشيفرة عبر الزمن، وتوسع الفرق، وكلفة التعديلات المستمرة" },
    distractors: [
      { en: "Engineering forbids programming loops or dynamic arrays strictly", ar: "الهندسة تمنع استخدام الحلقات أو المصفوفات الديناميكية تماماً" },
      { en: "Programming only runs inside unmanaged web browsers using CSS", ar: "البرمجة لا تعمل إلا داخل المتصفحات دون خوادم خلفية" },
      { en: "Engineering replaces automated testing cleanly with zero documentation", ar: "الهندسة تستبدل الاختبارات والتوثيق بكتابة أوامر غير مراجعة" }
    ],
    explanation: { en: "Writing a solo 1-week homework script is programming; sustaining multi-team multi-year production software safely is engineering.", ar: "البرمجة تحل مسألة اليوم لشخص واحد، والهندسة تبني نظاماً يتطور لسنوات بأيدي فرق متعاقبة." }
  },
  {
    id: "S3Q-107", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Abstraction Timing", subtopic: "Premature DRY", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "Why does Sandi Metz say 'duplication is far cheaper than the wrong abstraction'?", ar: "لماذا ترى قاعدة الهندسة أن 'تكرار بسيط أرخص بكثير من التجريد الخاطئ المبكر'؟" },
    correct: { en: "Merging unrelated code spawns boolean flag tangles hard to untangle later", ar: "دمج حالات مختلفة مبكراً يولد تشابك أعلام ومعاملات معقدة يصعب فكها لاحقاً" },
    distractors: [
      { en: "Because copy-pasting database credentials across HTML files compresses sizes", ar: "لأن نسخ مفاتيح قواعد البيانات في الواجهات يضغط حجم الملفات" },
      { en: "Because modern compilers automatically deduplicate SQL schemas cleanly at link time", ar: "لأن المترجمات تدمج جداول SQL المتكررة تلقائياً أثناء الربط" },
      { en: "Because duplicated helper methods execute twice as fast in O(1) L2 cache lines", ar: "لأن الدوال المكررة تعمل بضعف السرعة دوماً في ذاكرة L2" }
    ],
    explanation: { en: "When two features share accidental temporary similarity and diverge later, a premature forced wrapper becomes full of fragile `if (isInvoice)` flags.", ar: "دمج جزأين متشابهين ظاهرياً قبل نضوج اختلافهما يحول الدالة المشتركة لكومة أعلام شرطية هشة؛ الانتظار حتى تتضح القواسم أصح." }
  },
  {
    id: "S3Q-108", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Cohesion vs Coupling", subtopic: "Module Metrics", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Which combination defines resilient modular architecture when decomposing large systems?", ar: "أي مزيج يصف المعمارية المتينة والقابلة للصيانة عند تقسيم الأنظمة الكبيرة؟" },
    correct: { en: "High Cohesion inside modules + Loose Coupling between them", ar: "تماسك عالٍ داخل كل وحدة + اقتران ضعيف مرن بين الوحدات" },
    distractors: [
      { en: "Low Cohesion inside giant god classes + Tight Coupling everywhere", ar: "تماسك منخفض داخل فئة عملاقة واقتران وثيق متشابك في كل مكان" },
      { en: "Zero modular interfaces mixing SQL inside React button styles", ar: "إزالة الفواصل ودمج استعلامات SQL مباشرة في تنسيق الأزرار" },
      { en: "Random function dispersion forcing cross-repo PR merges per edit", ar: "توزيع الدوال عشوائياً لإجبار كل تعديل على دمج عدة مستودعات معاً" }
    ],
    explanation: { en: "Grouping tightly related responsibilities together (High Cohesion) behind small stable contracts (Loose Coupling) localizes change impact.", ar: "جمع المهام المترابطة في وحدة واحدة متماسكة مع تواصل عبر عقود صغيرة يحصر أثر أي تغيير في مكانه." }
  },
  {
    id: "S3Q-109", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Information Hiding", subtopic: "Deep Modules", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "According to John Ousterhout, what characterizes a **Deep Module** in system design?", ar: "حسب مبدأ إخفاء المعلومات لـ John Ousterhout، ما الذي يميز **الوحدة العميقة (Deep Module)**؟" },
    correct: { en: "A simple, narrow public interface hiding substantial internal functionality", ar: "واجهة بسيطة مختصرة تُخفي خلفها قوة وظيفية وتعقيداً داخلياً كبيراً" },
    distractors: [
      { en: "A shallow class exposing dozens of getters for every single field", ar: "فئة سطحية تكشف عشرات دوال القراءة والتعديل لكل حقل داخلي" },
      { en: "Inheritance chains extending seven parent abstract classes vertically", ar: "سلاسل وراثة تمتد عمودياً لسبع طبقات من الفئات المجردة" },
      { en: "Duplicating SQL network retry logic inside every UI modal form", ar: "تكرار منطق إعادة محاولة الشبكة داخل كل نافذة حوار في الواجهة" }
    ],
    explanation: { en: "Like Unix `open()/read()/write()` hiding filesystem block caching, a small clean interface with rich internal handling reduces cognitive load.", ar: "مثل واجهات نظام الملفات البسيطة التي تخفي تعقيد الأقراص والكاش، الواجهة البسيطة والوظيفة العميقة تقللان الحمل الذهني." }
  },
  {
    id: "S3Q-110", unitId: "unit-se-fundamentals", sessionId: "sess-se-fund-tradeoffs-adr",
    domain: "Software Engineering", topic: "Architectural Decisions", subtopic: "No Silver Bullet", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "Why does clean engineering stress explicit trade-off analysis over chasing 'best practice' hype blindly?", ar: "لماذا تركز الهندسة الرزينة على تحليل الموازنات (Trade-offs) بدلاً من تقليد الصيحات التقنية العمياء؟" },
    correct: { en: "Every architectural choice swaps one cost (complexity, speed, memory) for another", ar: "لأن كل خيار هندسي له ثمن (تعقيد أو سرعة أو ذاكرة) ولا يوجد حل مثالي مطلق" },
    distractors: [
      { en: "Because PostgreSQL transactions forbid horizontal scaling unconditionally", ar: "لأن معاملات PostgreSQL تمنع التوسع الأفقي تحت أي ظرف" },
      { en: "Because microservices always finish development faster for 2-person teams", ar: "لأن الخدمات المصغرة تُنهي البرمجة أسرع دائماً لفريق من شخصين" },
      { en: "Because unit tests eliminate all network security threats automatically", ar: "لأن اختبارات الوحدة تلغي جميع تهديدات الشبكة تلقائياً" }
    ],
    explanation: { en: "Everything in engineering trades off latency, consistency, complexity, or cost; mature engineers pick choices matching actual constraints.", ar: "النجاح الهندسي يعني اختيار التنازلات المناسبة لحجم فريقك وميزانيتك وليس نسخ معمارية شركات كبرى بلا مبرر." }
  },

  // 12. unit-oop-abstraction-interfaces | sess-oop-dip-composition-ports (S3Q-111 .. S3Q-120)
  {
    id: "S3Q-111", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "OOP Design", subtopic: "Composition over Inheritance", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Why does 'Favor Composition over Inheritance' prevent class explosion when modeling independent feature combinations?", ar: "لماذا يمنع مبدأ 'تفضيل التركيب على الوراثة' تضخم الفئات عند دمج ميزات مستقلة؟" },
    correct: { en: "Behaviors mix orthogonally via injected interfaces instead of N*M subclasses", ar: "تُركّب السلوكيات المستقلة بالحقن دون الحاجة لإنشاء N*M فئة فرعية لكل توليفة" },
    distractors: [
      { en: "Because composition removes polymorphism dynamically by deleting vtable lookups", ar: "لأن التركيب يحذف تعدد الأشكال وجدول vtable تماماً عند التشغيل" },
      { en: "Because inheritance prohibits overriding constructor defaults inside child classes", ar: "لأن الوراثة تمنع تعديل المُنشئات داخل الفئات الفرعية" },
      { en: "Because TypeScript interfaces allocate zero DRAM memory bytes permanently", ar: "لأن واجهات TypeScript تلغي استهلاك الذاكرة تماماً في وقت التشغيل" }
    ],
    explanation: { en: "Combining 4 transports * 3 formatters via subclasses takes 12 classes; composing 2 clean strategy fields needs only 4 + 3 classes.", ar: "بدل كتابة فئة منفصلة لكل تقاطع بين النقل والتنسيق، يحقن الكائن استراتيجية نقل مع استراتيجية تنسيق بمرونة." }
  },
  {
    id: "S3Q-112", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Dependency Inversion", subtopic: "Ports and Adapters", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "When applying Ports & Adapters cleanly, where should the `PaymentPort` interface definition live?", ar: "عند تطبيق نمط المنافذ والمحولات (Ports & Adapters)، أين ينبغي وضع تعريف واجهة `PaymentPort`؟" },
    correct: { en: "Defined in core domain layer; vendor adapters implement it", ar: "داخل طبقة النطاق الأساسية (Domain) فتنفذه محولات المزودين الخارجيين" },
    distractors: [
      { en: "Coupled strictly inside third-party payment SDK vendor HTTP packages", ar: "مقيّدة داخل حزمة SDK الخارجية لبوابة الدفع نفسها" },
      { en: "Hardcoded cleanly inside browser DOM button stylesheet selectors", ar: "مكتوبة صراحةً داخل ملفات تنسيق أزرار الواجهة الأمامية" },
      { en: "Duplicated separately across SQL database row foreign key constraints", ar: "مكررة منفردةً ضمن قيود المفاتيح الأجنبية بقاعدة البيانات" }
    ],
    explanation: { en: "Owning the Port interface inside the core domain forces external vendor SDKs to conform to domain needs, reversing coupling.", ar: "امتلاك النطاق للواجهة يجبر المحولات الخارجية على التكيف مع احتياجات عملك دون تلويث المنطق." }
  },
  {
    id: "S3Q-113", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Interface Design", subtopic: "Test Doubles", difficulty: "easy", type: "scenario", slotIndex: 0,
    question: { en: "How does injecting `EmailSenderPort` via constructor speed up unit testing `UserSignupService`?", ar: "كيف يسرّع حقن واجهة `EmailSenderPort` عبر المُنشئ اختبارات الوحدة لخدمة تسجيل المستخدم؟" },
    correct: { en: "Tests pass a fast in-memory fake skipping real SMTP networks", ar: "تمرّر الاختبارات بديلاً سريعاً في الذاكرة يتجنب إرسال رسائل SMTP حقيقية" },
    distractors: [
      { en: "Constructors disable all input validation checks across staging environments", ar: "تعطل المُنشئات كل فحوصات صحة الإدخال في بيئة الاختبار" },
      { en: "Unit tests execute HTTP calls strictly onto live customer inboxes automatically", ar: "ترسل الاختبارات رسائل حقيقية إلى صناديق بريد العملاء تلقائياً" },
      { en: "Interface fields skip TypeScript/compiler symbol resolution completely", ar: "تتخطى حقول الواجهات مرحلة الربط والتحقق البرمجي" }
    ],
    explanation: { en: "Passing an `InMemoryEmailFake` records sent verification emails deterministically in microseconds with zero network flakiness.", ar: "تمرير بديل ذاكري يسجل الرسائل لحظياً في الذاكرة بموثوقية تامة ودون تذبذب الشبكة." }
  },
  {
    id: "S3Q-114", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Leaky Abstractions", subtopic: "Contract Hygiene", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "Why does returning a raw `PostgresUniqueConstraintError` directly out of `IUserRepository.save()` create a Leaky Abstraction?", ar: "لماذا يعد خروج خطأ `PostgresUniqueConstraintError` مباشرة من واجهة `IUserRepository.save()` تسرباً في التجريد؟" },
    correct: { en: "Forces higher domain callers to depend on Postgres-specific internals", ar: "يُجبر طبقات التطبيق العليا على معرفة تفاصيل محرك PostgreSQL المحدد" },
    distractors: [
      { en: "Because databases prevent interfaces from declaring asynchronous promises", ar: "لأن قواعد البيانات تمنع الواجهات من استخدام دوال غير متزامنة" },
      { en: "Because throwing domain errors wipes user browser local storage caches", ar: "لأن رمي الأخطاء يمسح التخزين المحلي لمتصفح المستخدم تلقائياً" },
      { en: "Because interfaces forbid catch blocks inside static class helpers", ar: "لأن الواجهات تمنع جمل الالتقاط catch داخل المساعدات البرمجية" }
    ],
    explanation: { en: "Swapping Postgres to SQLite or MongoDB later breaks callers catching Postgres error codes unless the adapter translates exceptions into domain errors like `DuplicateEmailError`.", ar: "لو بدّلت قاعدة البيانات لاحقاً ستنهار المستدعيات المعتمدة على رموز Postgres؛ لذا يحول المحول الخطأ إلى خطأ مجال عام مثل `DuplicateEmailError`." }
  },
  {
    id: "S3Q-115", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Interface Segregation", subtopic: "NotImplementedError Smell", difficulty: "medium", type: "debugging", slotIndex: 2,
    question: { en: "A `ReadOnlyReportStore` implementing `IDataStore` throws `NotImplementedError` inside `.deleteAll()`. Which principle did `IDataStore` violate?", ar: "تنفذ فئة `ReadOnlyReportStore` واجهة `IDataStore` فتضطر لرمي `NotImplementedError` داخل `.deleteAll()`. أي مبدأ انتهكته الواجهة؟" },
    correct: { en: "Interface Segregation Principle (ISP) - interface is too fat", ar: "مبدأ فصل الواجهات (ISP) لأن الواجهة أضخم من دور الفئة" },
    distractors: [
      { en: "Binary Two's Complement arithmetic overflow safeguards inside ALUs", ar: "حماية تجاوز السعة الثنائية في وحدة الحساب والمنطق" },
      { en: "Least-Privilege Linux seccomp-BPF container kernel namespaces", ar: "عزل قدرات النواة وتصفية نداءات النظام في الحاويات" },
      { en: "Earned Value Management planned schedule baseline calculations", ar: "حسابات مؤشر الأداء الزمني في إدارة القيمة المكتسبة" }
    ],
    explanation: { en: "ISP says never force classes to implement unused methods; split `IReadableStore` and `IWritableStore` cleanly.", ar: "لا تجبر فئة على توقيع دوال لا تدعمها؛ قسّم الواجهة الضخمة لواجهة قراءة وأخرى للكتابة." }
  },
  {
    id: "S3Q-116", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Runtime Dispatch", subtopic: "Polymorphism Benefits", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What lets `OrderProcessor` invoke `this.payments.charge()` uniformly across Stripe, PayPal, and Cash adapters cleanly?", ar: "ما الذي يمكّن `OrderProcessor` من استدعاء `this.payments.charge()` بسلاسة موحدة عبر محولات Stripe وPayPal؟" },
    correct: { en: "Polymorphism through a shared interface contract", ar: "تعدد الأشكال عبر واجهة برمجية مشتركة متفق عليها" },
    distractors: [
      { en: "Manually writing nested `if (env === 'stripe') ...` across every file", ar: "كتابة سلاسل شروط متداخلة في كل دالة لفحص اسم البوابة" },
      { en: "Copying Stripe source bundles statically into browser cookies", ar: "نسخ ملفات بوابة الدفع يدوياً داخل كوكيز متصفح الزائر" },
      { en: "Deleting abstract methods before building C++/TypeScript binaries", ar: "حذف الدوال المجردة قبل مرحلة بناء المشروع" }
    ],
    explanation: { en: "All concrete adapters satisfy the `PaymentPort` signature, letting callers treat every payment mechanism identically.", ar: "التزام كل المحولات بنفس العقد يتيح للنظام استبدال البوابات وتبديلها دون تعديل كود الطلبات." }
  },
  {
    id: "S3Q-117", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Decorator Pattern", subtopic: "Runtime Wrapping", difficulty: "hard", type: "scenario", slotIndex: 0,
    question: { en: "Without editing `StripeAdapter` or `OrderProcessor`, how can you add logging and retries cleanly around `PaymentPort`?", ar: "كيف تضيف التسجيل وإعادة المحاولة تلقائياً حول `PaymentPort` دون تعديل `StripeAdapter` أو `OrderProcessor`؟" },
    correct: { en: "Wrap it inside a `RetryingPaymentDecorator` implementing `PaymentPort`", ar: "تغليفها بمزخرف `RetryingPaymentDecorator` ينفذ نفس واجهة `PaymentPort`" },
    distractors: [
      { en: "Copy-paste retry loops inside all twenty payment callers across domain layers", ar: "نسخ حلقات إعادة المحاولة داخل عشرين دالة مستدعية في النطاق" },
      { en: "Mutate vendor node_modules compiled JS code directly on production pods", ar: "تعديل ملفات node_modules يدوياً داخل حاويات الإنتاج" },
      { en: "Disable TLS encryption checks globally across outbound network sockets", ar: "تعطيل فحوصات شهادات TLS عبر كل مقابس الشبكة" }
    ],
    explanation: { en: "The Decorator composes the inner `PaymentPort`, adds cross-cutting retries/telemetry cleanly, and exposes the identical interface contract.", ar: "نمط المزخرف يغلف المنفذ الأصلي ويضيف السجلات وإعادة المحاولة بشفافية تامة تحت نفس العقد." }
  },
  {
    id: "S3Q-118", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Liskov Substitution", subtopic: "Behavioral Contract", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "Under the **Liskov Substitution Principle (LSP)**, why must a subclass NEVER strengthen preconditions or weaken postconditions of its base interface?", ar: "وفق مبدأ استبدال ليسكوف (LSP)، لماذا يُحظر على الفئة الفرعية تشديد الشروط المسبقة أو إضعاف وعود النتائج؟" },
    correct: { en: "Callers expecting the base contract break silently when the child overrides it", ar: "لأن المستدعي يثق بعقد الأساس وسينهار إذا خالفه الابن بمتطلبات أقسى أو نتائج أضعف" },
    distractors: [
      { en: "Because compilers crash whenever base classes contain zero concrete fields", ar: "لأن المترجمات تنهار عندما تخلو الفئة الأساسية من الحقول المحسوسة" },
      { en: "Because stronger checks disable garbage collection across managed runtimes", ar: "لأن الفحوصات الأقوى تعطل جامع القمامة في بيئات التشغيل المدارة" },
      { en: "Because subclass overrides transform base arrays into binary strings", ar: "لأن إعادة التعريف تحوّل المصفوفات الأساسية إلى نصوص ثنائية" }
    ],
    explanation: { en: "Any subtype substituted where a base contract is expected must honor at least all guarantees promised by the base contract.", ar: "قابلية الاستبدال الحقيقية تعني أن يقبل أي كائن مشتق نفس المدخلات المتوقعة ويفي بنفس المخرجات الموعودة." }
  },
  {
    id: "S3Q-119", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Abstract Classes vs Interfaces", subtopic: "Shared Invariants", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "When is an **Abstract Base Class** a cleaner fit than a pure stateless Interface?", ar: "متى تكون **الفئة المجردة (Abstract Class)** أنسب من الواجهة البرمجية البحتة (Interface)؟" },
    correct: { en: "When related types share invariant state and partial workflow steps cleanly", ar: "عندما تشترك فئات مترابطة في حالة داخلية وخطوات هيكلية مشتركة مع خطوات متغيرة" },
    distractors: [
      { en: "Whenever unrelated classes across modules need multiple independent role tags", ar: "عندما تحتاج فئات متباعدة كلياً لاكتساب عدة أدوار مستقلة معاً" },
      { en: "When avoiding any inheritance hierarchy across orthogonal traits cleanly", ar: "عند الرغبة في منع أي وراثة لدمج سمات متعددة مستقلة" },
      { en: "Strictly when storing JSON key-values inside static DNS route registries", ar: "فقط عند حفظ أزواج JSON داخل سجلات التوجيه الشبكي" }
    ],
    explanation: { en: "Abstract classes shine for Template Method shared fields/protected steps, while Interfaces enable flexible cross-hierarchy role capabilities.", ar: "تصلح الفئة المجردة لمشاركة بنية وخوارزمية قالب مشتركة، بينما تمنح الواجهات أدواراً مرنة متعددة." }
  },
  {
    id: "S3Q-120", unitId: "unit-oop-abstraction-interfaces", sessionId: "sess-oop-dip-composition-ports",
    domain: "Object-Oriented Programming", topic: "Coupling Reduction", subtopic: "Dependency Direction", difficulty: "medium", type: "code-trace", slotIndex: 3,
    codeLanguage: "typescript",
    codeSnippet: `class ReportExporter {
  constructor(private readonly out: { write(txt: string): void }) {}
  export(rows: string[]) { this.out.write(rows.join("\\n")); }
}`,
    question: { en: "Which architectural benefit does typing `out` structurally to `{ write(txt: string): void }` give `ReportExporter`?", ar: "ما الميزة المعمارية التي يكتسبها `ReportExporter` من اشتراط عقد `{ write(txt: string): void }` فقط في المُنشئ؟" },
    correct: { en: "Exports to Console, File, S3, or Test Array seamlessly", ar: "يعمل مع الطرفية أو الملفات أو S3 أو مصفوفة اختبار دون تعديل الكود" },
    distractors: [
      { en: "Restricts exporter calls strictly onto blocking terminal prints only", ar: "يقصر عمل المصدر على الطباعة الحصرية في شاشة الطرفية فقط" },
      { en: "Forces rows array to sort descending before joining line breaks", ar: "يجبر المصفوفة على الفرز التنازلي قبل دمج الأسطر" },
      { en: "Prevents garbage collection from reclaiming `out` after export calls", ar: "يمنع جامع القمامة من تحرير الكائن بعد انتهاء التصدير" }
    ],
    explanation: { en: "Depending purely on a minimal 1-method output contract decouples business formatting completely from storage destination.", ar: "الاعتماد على عقد ضيق بدالة واحدة يفصل التقرير كلياً عن وجهة التخزين الفعلية." }
  },

  // 13. unit-os-io-management | sess-os-io-nvme-zerocopy-epoll (S3Q-121 .. S3Q-130)
  {
    id: "S3Q-121", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "Zero-Copy I/O", subtopic: "sendfile Syscall", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "In a static CDN file server, why is Linux `sendfile()` significantly faster than calling `read()` followed by `write()`?", ar: "في خادم توزيع الملفات الثابتة، لماذا تتفوق دالة `sendfile()` في لينكس على استدعاء `read()` ثم `write()`؟" },
    correct: { en: "Eliminates copying file bytes through user-space buffers cleanly", ar: "تلغي نسخ بايتات الملف إلى ذاكرة المستخدم ثم إعادتها للنواة" },
    distractors: [
      { en: "Rewrites TCP congestion windows automatically into lockless 64-bit heaps", ar: "تحوّل نوافذ الازدحام في TCP تلقائياً إلى أكوام ثنائية" },
      { en: "Skips file permission checks inside kernel directory inodes unconditionally", ar: "تتخطى فحوصات صلاحيات الملفات في عقد النواة تماماً" },
      { en: "Compresses MP4 videos in user-space RAM caches prior to BIOS startup", ar: "تضغط ملفات الفيديو في رام المستخدم قبل بدء تشغيل اللوحة الأم" }
    ],
    explanation: { en: "`sendfile()` instructs kernel DMA to push bytes directly from Page Cache to the NIC socket descriptor, halving context switches and sparing the CPU.", ar: "توجه `sendfile()` بيانات الكاش مباشرة من النواة لكرت الشبكة عبر DMA دون تحميلها لمساحة المستخدم." }
  },
  {
    id: "S3Q-122", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "Storage Buses", subtopic: "NVMe vs SATA", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why does modern NVMe over PCIe scale orders of magnitude better than legacy SATA AHCI on multi-core servers?", ar: "لماذا يتفوق معيار NVMe على معيار SATA AHCI القديم بفارق هائل في الخوادم متعددة الأنوية؟" },
    correct: { en: "Supports up to 64K parallel lock-free queues vs 1 SATA queue of 32", ar: "يدعم عشرات الآلاف من الطوابير المتوازية لكل نواة مقابل طابور وحيد لـ SATA" },
    distractors: [
      { en: "Because SATA SSDs run spinning mechanical platters alongside C-LOOK seek heads", ar: "لأن أقراص SATA SSD تدور بأقراص مغناطيسية ورؤوس بحث ميكانيكية" },
      { en: "Because NVMe drives disable OS Page Caching cleanly on mount init", ar: "لأن أقراص NVMe تلغي تخزين الصفحات المؤقت في النواة عند التثبيت" },
      { en: "Because NVMe packets bypass motherboard DRAM strictly into L1 caches", ar: "لأن بيانات NVMe تتخطى الذاكرة الرئيسية لتستقر في كاش L1" }
    ],
    explanation: { en: "SATA's single 32-command queue serializes multi-core I/O behind locks, while NVMe gives every CPU core private submission/completion queues.", ar: "الانتظار في طابور SATA الوحيد يخنق الأنوية المتعددة، بينما تتيح NVMe طوابير مستقلة بلا أقفال لكل نواة." }
  },
  {
    id: "S3Q-123", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "Async Kernel I/O", subtopic: "io_uring", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "How does Linux `io_uring` slash syscall context-switch overhead under massive concurrent disk/socket traffic?", ar: "كيف يخفض نظام `io_uring` في لينكس عبء نداءات النظام بشكل جذري عند الضغط العالي على الأقراص والشبكة؟" },
    correct: { en: "User and kernel share ring buffers to submit batches without trap per request", ar: "يتشارك المستخدم والنواة حلقات ذاكرة لإيداع عشرات الطلبات دون مصيدة لكل طلب" },
    distractors: [
      { en: "Routes all kernel reads straight over client Chrome localStorage browser cookies", ar: "يمرر جميع قراءات النواة عبر كوكيز التخزين المحلي في المتصفح" },
      { en: "Forces applications into Ring-0 kernel privilege permanently at boot time", ar: "يمنح كافة التطبيقات صلاحيات وضع النواة Ring 0 بشكل دائم" },
      { en: "Replaces RAID 5 redundancy cleanly with unbuffered floating registers", ar: "يستبدل حماية RAID 5 بمسجلات عشرية غير مخزنة مؤقتاً" }
    ],
    explanation: { en: "Shared memory Submission and Completion ring queues allow batching hundreds of async I/O ops in one syscall or even polling mode zero-syscalls!", ar: "الحلقات المشتركة في الذاكرة تتيح دفع حزمة كبيرة من العمليات واستلام نتائجها بأقل عدد من تبديلات الوضع." }
  },
  {
    id: "S3Q-124", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "Storage Reliability", subtopic: "RAID Tradeoffs", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What fatal risk makes **RAID 0** unsuitable for critical user databases even though its speed is fastest?", ar: "ما الخطر القاتل الذي يجعل **RAID 0** غير صالح لقواعد بيانات المستخدمين الحساسة رغم سرعته الفائقة؟" },
    correct: { en: "Zero fault tolerance: losing any single drive loses all data", ar: "انعدام التحمل للأعطال: تعطل قرص واحد فقط يضيع كامل البيانات" },
    distractors: [
      { en: "RAID 0 wastes 75% raw capacity exclusively storing XOR parities", ar: "يهدر RAID 0 ثلاثة أرباع السعة في تخزين بتات التكافؤ" },
      { en: "RAID 0 slows read speeds intentionally to preserve BIOS flash cells", ar: "يبطئ القراءة عمداً للحفاظ على خلايا BIOS من التلف" },
      { en: "RAID 0 operates solely across read-only optical discs cleanly", ar: "يعمل RAID 0 فقط على أقراص بصرية للقراءة فقط" }
    ],
    explanation: { en: "Striping stripes across N drives multiplies both throughput and total failure probability by N with zero redundancy.", ar: "تقسيم الشرائح يضرب السرعة في N لكنه يضاعف خطر الضياع؛ فتوقف قرص واحد يدمر بقية الشرائح." }
  },
  {
    id: "S3Q-125", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "RAID Math", subtopic: "RAID 5 Parity", difficulty: "medium", type: "code-trace", slotIndex: 0,
    question: { en: "In a 4-disk RAID 5 stripe `(D1 = 1010, D2 = 0101, D3 = 1100)`, what 4-bit Parity `P = D1 ^ D2 ^ D3` is stored?", ar: "في شريحة RAID 5 من 4 أقراص `(D1 = 1010, D2 = 0101, D3 = 1100)`، ما بتات التكافؤ `P = D1 ^ D2 ^ D3`؟" },
    correct: { en: "0011", ar: "0011" },
    distractors: [
      { en: "1111 using bitwise OR sum across stripes", ar: "1111 باستخدام بوابة OR عبر الشرائح" },
      { en: "0000 using bitwise AND zero intersection", ar: "0000 باستخدام بوابة AND بين البتات" },
      { en: "1010 repeating purely D1 as mirror copy", ar: "1010 بنسخ القرص الأول كمرآة متطابقة" }
    ],
    explanation: { en: "1010 ^ 0101 = 1111; 1111 ^ 1100 = 0011! Any dead disk is rebuilt by XORing the surviving three values.", ar: "`1010 ^ 0101 = 1111` ثم `1111 ^ 1100 = 0011`؛ وعند تلف أي قرص نستعيده بـ XOR الثلاثة الباقين." }
  },
  {
    id: "S3Q-126", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "Backup vs Redundancy", subtopic: "RAID Myth", difficulty: "easy", type: "scenario", slotIndex: 1,
    question: { en: "If an admin runs `DROP TABLE users;` accidentally on a healthy RAID 1 mirrored DB server, does RAID 1 recover the table?", ar: "إذا نفّذ مسؤول أمر `DROP TABLE users;` بالخطأ على خادم يملك مصفوفة RAID 1 سليمة، هل يعيد RAID الجدول؟" },
    correct: { en: "No: RAID mirrors destructive deletes onto every disk simultaneously", ar: "لا؛ لأن RAID ينسخ الحذف فوراً إلى كل الأقراص المتطابقة؛ لذا النسخ الاحتياطي ضروري" },
    distractors: [
      { en: "Yes: RAID 1 caches every historical SQL statement cleanly for 30 days", ar: "نعم؛ يحفظ RAID 1 سجل جميع أوامر SQL لثلاثين يوماً" },
      { en: "Yes: Parity XOR blocks automatically undo logical DELETE queries", ar: "نعم؛ تعيد بتات التكافؤ بناء الجداول المحذوفة منطقياً" },
      { en: "Yes: DMA controllers block DELETE calls unless UID 0 permits", ar: "نعم؛ يمنع متحكم DMA أوامر الحذف ما لم يأذن الجذر" }
    ],
    explanation: { en: "RAID provides hardware-fault high availability, NEVER point-in-time backup recovery against logical errors, bugs, or ransomware.", ar: "يحمي RAID من عطل القرص المادي فقط وينسخ الحذف البرمجي فوراً؛ لذا لا بد من نسخ احتياطية معزولة زمنياً." }
  },
  {
    id: "S3Q-127", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "RAID 1 vs RAID 5", subtopic: "Rebuild Risk", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "Why do storage architects warn against classic **RAID 5** on giant multi-terabyte spinning hard drives?", ar: "لماذا يحذّر مهندسو التخزين من استخدام **RAID 5** التقليدي على أقراص متعددة التيرابايت الضخمة؟" },
    correct: { en: "Rebuilding terabytes stresses remaining disks, risking fatal 2nd-disk failure", ar: "إعادة بناء التيرابايت تستغرق وقتاً وتجهد الباقي مما يرفع خطر تعطل قرص ثانٍ قاتل" },
    distractors: [
      { en: "Because RAID 5 stores zero parity blocks, turning it into unbuffered RAID 0", ar: "لأن RAID 5 لا يحفظ أي بت تكافؤ ويشبه RAID 0 تماماً" },
      { en: "Because RAID 5 limits total filesystem capacity below 4 megabytes cleanly", ar: "لأن RAID 5 يقيّد سعة نظام الملفات لأقل من 4 ميغابايت" },
      { en: "Because Linux kernels prohibit RAID 5 over PCIe SATA storage buses", ar: "لأن نواة لينكس تمنع تشغيل RAID 5 على موصلات التخزين" }
    ],
    explanation: { en: "RAID 5 tolerates only ONE drive loss; scanning 16 TB during a 2-day rebuild commonly hits a URE or 2nd drive death, wiping the array.", ar: "يتحمل RAID 5 تعطل قرص واحد فقط، وضغط قراءة كل القطاعات لإعادة البناء قد يُسقط قرصاً ثانياً قبل الاكتمال." }
  },
  {
    id: "S3Q-128", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "I/O Throughput", subtopic: "Page Cache Reuse", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Why does `sendfile()` serve hot files like `bundle.js` directly out of DRAM rather than hitting the SSD every HTTP request?", ar: "كيف تخدم `sendfile()` الملفات المطلوبة بكثرة مثل `bundle.js` من الذاكرة DRAM مباشرة دون لمس SSD كل مرة؟" },
    correct: { en: "Kernel OS Page Cache retains recently read file pages in RAM", ar: "يحتفظ مخزن الصفحات في النواة (Page Cache) بنسخة الملف المقروء حديثاً في الرام" },
    distractors: [
      { en: "Because browser clients push disk files upstream over QUIC tunnels", ar: "لأن المتصفحات تعيد رفع ملفات القرص عبر قنوات QUIC" },
      { en: "Because NVMe drives run compiled HTTP handlers directly inside flash silicon", ar: "لأن أقراص NVMe تشغّل خوادم HTTP داخل شرائح الفلاش نفسها" },
      { en: "Because TCP disables sockets whenever files stay under 1 megabyte", ar: "لأن TCP يغلق المقابس عندما يقل الملف عن ميغابايت واحد" }
    ],
    explanation: { en: "First read caches blocks inside the kernel Page Cache; subsequent `sendfile()` calls DMA directly from RAM Page Cache to NIC.", ar: "القراءة الأولى تجلب الكتل لذاكرة النواة (Page Cache)، ثم تدفع الطلبات اللاحقة البيانات من الرام مباشرة لكرت الشبكة." }
  },
  {
    id: "S3Q-129", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "I/O Usable Capacity", subtopic: "RAID Calculations", difficulty: "medium", type: "code-trace", slotIndex: 0,
    question: { en: "Given **5 identical 4 TB drives** arranged in **RAID 5**, how much usable fault-tolerant storage capacity do you get?", ar: "لديك **5 أقراص متماثلة سعة كل منها 4 تيرابايت** في مصفوفة **RAID 5**. ما السعة الفعلية الصافية المتاحة؟" },
    correct: { en: "16 TB ((N - 1) * 4 TB)", ar: "16 تيرابايت ((5 - 1) × 4 TB)" },
    distractors: [
      { en: "20 TB keeping full raw striped disk space without any parity", ar: "20 تيرابايت باستخدام السعة الكاملة بدون أي تكافؤ" },
      { en: "8 TB leaving merely two drives active while three stay mirrors", ar: "8 تيرابايت بتشغيل قرصين فقط وثلاثة كنسخ احتياطية" },
      { en: "4 TB mirroring identical blocks onto all five disk platters", ar: "4 تيرابايت بنسخ نفس المحتوى على الأقراص الخمسة" }
    ],
    explanation: { en: "RAID 5 sacrifices 1 drive's worth of space overall for distributed parity: (5 - 1) * 4 TB = 16 TB usable.", ar: "تُخصم سعة قرص واحد كبتات تكافؤ موزعة على الجميع، فيتبقى `4 × 4 = 16` تيرابايت صالحة للاستخدام." }
  },
  {
    id: "S3Q-130", unitId: "unit-os-io-management", sessionId: "sess-os-io-nvme-zerocopy-epoll",
    domain: "Operating Systems", topic: "OS Kernel Bypass", subtopic: "Traditional Read/Write Cost", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "How many user/kernel context switches occur inside one naive `read(fileFd)` + `write(socketFd)` cycle cleanly?", ar: "كم عدد انتقالات السياق بين وضع المستخدم ووضع النواة في دورة واحدة لـ `read()` ثم `write()`؟" },
    correct: { en: "4 context switches (enter/exit read + enter/exit write)", ar: "4 انتقالات وضع (دخول وخروج لـ read + دخول وخروج لـ write)" },
    distractors: [
      { en: "1 single trap remaining locked permanently inside Ring-0 kernel space", ar: "انتقال وحيد يبقى محصوراً داخل مساحة النواة للأبد" },
      { en: "Zero context switches because user apps execute DMA bus commands directly", ar: "صفر انتقال لأن برامج المستخدم تدير ناقل DMA مباشرة" },
      { en: "16 switches splitting each byte individually over separate IRQ loops", ar: "16 انتقالاً لتقسيم كل بايت على حلقة مقاطعة مستقلة" }
    ],
    explanation: { en: "User -> Kernel -> User for `read()`, followed by User -> Kernel -> User for `write()`: 4 context switches plus 2 CPU copies eliminated by `sendfile()`.", ar: "كل من `read()` و`write()` يكلف دخولاً وخروجاً بين المستخدم والنواة (4 انتقالات) ونسختين للمعالج، وتختصرها `sendfile()` للنصف." }
  }
];

export const SESSION3_DEPTH10_PART2 = buildScopedQuestions(SPECS);
