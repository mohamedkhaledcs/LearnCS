export const SECTION_ENRICHMENTS_PART2: Record<string, { content: { en: string; ar: string } }> = {
  "sec-tree-code": {
    content: {
      en: `### Tracing Recursive BST Search & Classic Tree Traversals
Inspect how node position invariants shrink search ranges down by subtrees:
- **Halving Decision**: At every node, comparing \`target < node.val\` discards the entire right subtree cleanly; equality terminates immediately; reaching \`null\` proves absence!
- **Three Traversal Purposes**: **In-order** (\`L -> Root -> R\`) outputs sorted BST keys; **Pre-order** (\`Root -> L -> R\`) serializes/clones tree shape cleanly; **Post-order** (\`L -> R -> Root\`) deletes child allocations safely bottom-up before freeing parents.

### Interactive BST Lab Experiment
Launch the **BST Visualizer** below and contrast inserting balanced \`[50, 30, 70]\` against strictly sorted \`[10, 20, 30, 40, 50]\`!`,
      ar: `### تتبع البحث العودي واستعراضات الشجرة الثلاثة
لاحظ كيف يختزل شرط شجرة البحث الثنائية نصف الباقي تقريباً عند كل عقدة:
- **التفرع الموجّه**: مقارنة الهدف بقيمة العقدة تهمل فرعاً كاملاً في خطوة واحدة حتى الإيجاد أو الوصول إلى \`null\`.
- **وظائف الاستعراض الثلاثة**: الاستعراض الوسطي (**In-order**) يطبع القيم مرتبة، والقبلي (**Pre-order**) ينسخ هيكل الشجرة، والبعدي (**Post-order**) يحرر الأبناء قبل الآباء بأمان.

### نشاط المختبر
قارن في **محاكي BST** بالأسفل إدراج أرقام متوازنة مقابل إدراج أرقام مرتبة تصاعدياً لمشاهدة الانحراف.`
    }
  },
  "sec-tree-interactive": {
    content: {
      en: `### Guided Lab: Binary Search Tree Invariant & Skew Degradation
Insert and query keys dynamically inside the **Tree BST Visualizer** below to confirm \`left < node < right\` visually:

**Experiments to Run:**
1. Insert a balanced order \`50, 30, 70, 20, 40, 60, 80\` and count lookup depth (\`~log2(N)\`).
2. Reset and insert ascending numbers \`10, 20, 30, 40, 50\`: watch your BST flatten into a degenerate **\`O(N)\` linear right-leaning chain**, motivating self-balancing AVL / Red-Black rotations!
3. Run an **In-Order Traversal** verification checking ascending sorted order.`,
      ar: `### المختبر التفاعلي: شجرة البحث الثنائية وخطر الانحراف
أدرج قيماً وابحث عنها داخل **محاكي شجرة البحث الثنائية** بالأسفل لمراقبة شرط التوازن عملياً:

**تجارب مقترحة:**
1. أدخل تسلسلاً متوازناً (\`50, 30, 70, 20, 40, 60, 80\`) ولاحظ قصر مسار البحث اللوغاريتمي.
2. امسح الشجرة وأدخل قيماً مرتبة \`10, 20, 30, 40, 50\` لتشهد تحول الشجرة إلى سلسلة خطية \`O(N)\` تبرر الحاجة لدورانات AVL وRed-Black!
3. تأكد من إخراج القيم مرتبة تصاعدياً عبر الاستعراض الوسطي \`In-order\`.`
    }
  },
  "sec-tree-pitfalls": {
    content: {
      en: `### Common Tree Mistakes: BST vs Heap Confusion & Skew Traps
Avoid three tree bugs that frequently strike interview solutions:
- **Confusing BST with Binary Heap**: A Min-Heap enforces ONLY \`parent <= children\` vertically - sibling left vs right order is unconstrained! In-order traversal of a Min-Heap is NOT sorted, and finding an arbitrary non-minimum key takes full \`O(N)\`.
- **Broken Range Validation**: Checking only \`node.left.val < node.val < node.right.val\` misses invalid deep subtrees (e.g., \`root=10, right=15, right.left=4\` fails!). Pass \`[minBound, maxBound]\` bounds recursively down!
- **Forgetting Null Child Checks**: Guard \`if (!node) return;\` before reading \`.left\` / \`.right\`.`,
      ar: `### أخطاء شائعة في الأشجار: الخلط بين BST والكومة
احذر ثلاث مغالطات متكررة في مسائل الأشجار:
- **الخلط بين BST والكومة (Heap)**: في \`Min-Heap\` العلاقة الرأسية هي الأب \`<=\` أبناءه فقط، دون ترتيب بين اليسار واليمين! لذا لا تصلح الكومة للاستعراض المرتب أو البحث العشوائي في \`O(log N)\`.
- **فحص صحة الشجرة موضعياً فقط**: التحقق من الأبناء المباشرين قد يغفل عقدة عميقة يمين الجذر قيمتها أصغر من الجذر! مرّر حدود \`(min, max)\` عودياً في الفحص.
- **نسيان حارس العقدة الفارغة**: افحص \`if (!node) return\` قبل لمس \`.left\` أو \`.right\`.`
    }
  },
  "sec-tree-summary": {
    content: {
      en: `### Trees, Heaps & Tries Mastery Summary
- **Balanced BSTs (\`std::map\` / AVL / Red-Black)**: Guarantee \`O(log N)\` search, insert, delete, ordered iteration, and range predecessor/successor lookups even on adversarial sorted inputs.
- **Heaps (\`priority_queue\`)**: Flat array storage supporting \`O(1)\` min/max peek and \`O(log N)\` pop/push - ideal for Dijkstra, Prim, and streaming Top-K.
- **Tries (Prefix Trees)**: Fast \`O(|word|)\` autocomplete and dictionary prefix checks independent of total word count.

### Applied Deletion Trace
Trace removing a BST node having **two children** cleanly: swap its key with its **In-order Successor** (minimum node of its right subtree) before deleting that leaf/single-child successor node!`,
      ar: `### خلاصة الأشجار والكومات وشجرة البواديء Trie
- **الأشجار المتوازنة (AVL / Red-Black)**: تحافظ على ارتفاع لوغاريتمي \`O(log N)\` فتضمن سرعة البحث والترتيب واستعلامات النطاق مهما كان ترتيب الإدخال.
- **الكومات الثنائية (Heaps)**: مصفوفة مسطحة لاستخراج الأصغر/الأكبر في \`O(log N)\` وتُشغّل خوارزميات ديكسترا والجدولة.
- **أشجار البواديء (Trie)**: للبحث النصي والإكمال التلقائي بزمن طول الكلمة \`O(L)\`.

### تمرين حذف عقدة في BST
تتبّع حذف عقدة لها ابنان عبر استبدالها بأصغر قيمة في شجرتها الفرعية اليمنى (In-order Successor).`
    }
  },
  "sec-graph-code": {
    content: {
      en: `### Choosing Adjacency Lists Cleanly & Directed vs Undirected Edges
Examine the structural decision driving almost every scalable graph algorithm:
- **Adjacency List Space Economy**: Storing \`vector<vector<pair<int,int>>> adj(V)\` consumes strictly \`O(V + E)\` memory, effortlessly scaling to \`V = 100,000\` sparse road/social graphs where an \`O(V^2)\` adjacency matrix allocates 40+ GB and crashes!
- **Symmetric Undirected Addition**: Directed graphs append \`adj[u].push_back({v, w})\` once; undirected edges push *both* \`u -> v\` and \`v -> u\`.

### Visualizer Drill
Open the **Graph Visualizer** below to compare breadth-first frontier waves vs depth-first exploration step by step.`,
      ar: `### بناء قوائم المجاورة والفرق بين الموجه وغير الموجه
افهم لماذا تسود قوائم الجوار في التطبيقات الخوارزمية الكبيرة:
- **كفاءة الذاكرة \`O(V + E)\`**: حفظ قائمة جيران لكل عقدة فقط يتسع لمئات الآلاف من العقد بسهولة، بعكس مصفوفة المجاورة \`O(V^2)\` التي تستهلك عشرات الغيغابايت في الرسوم المتناثرة!
- **الحواف الموجهة مقابل غير الموجهة**: في الرسم غير الموجه نضيف الجار في قائمة كلتا العقدتين، بينما في الموجه نضيفه في اتجاه الحافة فقط.

### تمرين المحاكي
قارن موجات المسح العرضي **BFS** بمسارات التعمق **DFS** في **محاكي الرسوم البيانية** بالأسفل.`
    }
  },
  "sec-graph-interactive": {
    content: {
      en: `### Guided Lab: BFS Shortest Hop Layers vs DFS Depth Backtracking
Inspect how data-structure selection transforms graph traversal order inside the **Graph Traversal Visualizer** below:

**Experiments to Run:**
1. Trigger **BFS (FIFO Queue)** from root node \`0\` and notice nodes settle strictly in ascending hop-distance waves - proving unweighted shortest-path optimality!
2. Switch to **DFS (Stack / Recursion)** on the exact same topology and watch it dive down single paths before backtracking from dead ends.
3. Compare Discovery/Visited sequences cleanly between both algorithms!`,
      ar: `### المختبر التفاعلي: مقارنة البحث العرضي \`BFS\` والعمقي \`DFS\`
شاهد كيف يغيّر استبدال الطابور بالمكدس سلوك استكشاف نفس الرسم البياني داخل **محاكي الرسوم** بالأسفل:

**تجارب مقترحة:**
1. شغّل **BFS (بطابور FIFO)** من العقدة الجذرية وراقب توسع الدوائر طبقة بعد طبقة؛ مما يضمن أقصر مسار بعدد الخطوات.
2. شغّل **DFS (عودياً بمكدس)** لتلاحظ الغوص العميق في مسار واحد قبل التراجع من النهايات المسدودة.
3. قارن ترتيب زيارة العقد بين الطريقتين.`
    }
  },
  "sec-graph-pitfalls": {
    content: {
      en: `### Critical Graph Hazards: Missing Visited Guards & False Cycles
Avoid the two most frequent runtime crashes in graph traversals:
- **Infinite Cycles Without \`visited[]\`**: Graphs allow cycles (\`0 -> 1 -> 2 -> 0\`); forgetting to mark \`visited[u] = true\` **at queue push time** (for BFS!) causes infinite bouncing AND redundant queue explosion even on simple cyclic grids!
- **Undirected Parent Misinterpretation**: Checking every adjacent neighbor \`v\` inside an undirected DFS triggers a false cycle alarm straight back onto immediate \`parent\` (\`u -> v -> u\`) unless you track \`if (v == parent) continue;\`!
- **Disjoint Components**: Always wrap BFS/DFS in a loop \`for (int u = 0; u < n; u++) if (!vis[u])\` cleanly across disconnected components.`,
      ar: `### أخطاء شائعة في الرسوم البيانية: الحلقات اللانهائية والدورات الكاذبة
تجنب أكثر الأخطاء تكراراً عند اجتياز الرسوم البيانية:
- **إهمال التسجيل المبكر لـ \`visited\`**: في BFS سجّل \`visited[v] = true\` فور إدراج الجار في الطابور لا عند خروجه، وإلا قد تدخل نفس العقدة عشرات المرات وتنفجر الذاكرة!
- **خديعة الأب المباشر في الدورات**: في رسم غير موجه كل حافة تذهب وتعود؛ تجاهل الأب المباشر \`v == parent\` عند فحص الدورات حتى لا تحسب الحافة الواحدة دورة.
- **المكونات المنفصلة**: مرّ على كل العقد بحلقة خارجية لعدم نسيان المكونات المعزولة.`
    }
  },
  "sec-graph-summary": {
    content: {
      en: `### Graph Representations & Traversal Checklist
- **Pick Adjacency Lists by Default**: \`O(V + E)\` space suits virtually all practical networks, social graphs, and route maps; use Adjacency Matrix strictly for dense small graphs (\`V <= 500\`) needing \`O(1)\` edge checks.
- **Mark Visited Upon Enqueue**: In BFS, always mark \`visited[next] = true\` right when pushing into the queue to guarantee every edge visits once cleanly.
- **Directed vs Undirected Modeling**: Track recursion-stack \`onStack\` state (\`3-color DFS\`) for directed DAG cycles vs \`parent\` tracking for undirected graphs.

### Density Check
Verify in a simple undirected graph with \`V = 10\` vertices that max edges equal \`V*(V-1)/2 = 45\` and degree sums strictly match \`2 * E\`.`,
      ar: `### خلاصة تمثيل الرسوم البيانية واجتيازها
- **قائمة الجوار أولاً**: كلفة \`O(V + E)\` هي المعيار للرسوم الكبيرة، بينما المصفوفة للمسائل الصغيرة الكثيفة فقط.
- **الوسم لحظة الإدراج**: تمنع تكرار إدراج العقد نفسها في طابور BFS.
- **الموجه مقابل غير الموجه**: الدورات الموجهة تحتاج ثلاث حالات (غير مزار، في المكدس، مكتمل)، بينما غير الموجهة تكفيها مقارنة الأب المباشر.

### تدريب تطبيقي
احسب أقصى عدد حواف لرسم بسيط من \`10\` عقد (\`45\`) وتأكد أن مجموع درجات العقد يساوي ضعف عدد الحواف.`
    }
  },
  "sec-comp-code": {
    content: {
      en: `### Reading Loop Bounds Beyond Blind Multiplication
Look closely at why two nested loops behave completely differently depending on variable step progression:
- **Triangular Shrinking Inner Bounds**: \`for (i=0..n) for (j=i..n)\` visits \`n(n+1)/2\` cells - cutting work by half is a constant factor (\`0.5\`) that **still leaves asymptotic \`O(n^2)\`**! Never assume \`j = i\` rescues \`N = 10^5\` inputs.
- **Multiplicative Halving/Doubling**: Advancing via \`i *= 2\` or \`n /= 2\` reaches termination in **\`O(log n)\` (~20 steps for a million!)**, running virtually instantaneously!

### Live Sandbox Exercise
Benchmark total operation counters directly inside **Live JS Sandbox** comparing linear, triangular quadratic, and logarithmic loop patterns at \`n = 1,024\`.`,
      ar: `### قراءة حدود الحلقات بدقة: المثلثية مقابل اللوغاريتمية
تأمّل الفارق الجوهري في حساب عدد العمليات وراء شكل الحلقة:
- **الحلقات المثلثية**: بدء الحلقة الداخلية من \`i\` ينصف التكرارات (\`n(n+1)/2\`) لكنه يظل **تربيعياً \`O(n^2)\`** بعد حذف الثابت \`0.5\` ولا يتحمل \`n = 10^5\`.
- **التقسيم والمضاعفة اللوغاريتمية**: تغير المتغير بالضرب أو القسمة (\`n /= 2\`) ينهي مليون خطوة في **\`~20\` لفة فقط \`O(log n)\`**!

### تجربة المختبر
احسب عدّاد العمليات الفعلي لثلاث حلقات مختلفة عند \`n = 1024\` داخل **Live JS Sandbox**.`
    }
  },
  "sec-comp-pitfalls": {
    content: {
      en: `### Hidden Complexity Killers Inside Loops & Copies
Spot subtle code lines that secretly multiply time complexity by \`N\`:
- **Front Removals in Contiguous Arrays**: Calling \`vec.erase(vec.begin())\` or JS \`arr.shift()\` inside an \`O(N)\` scan turns total time silently into **\`O(N^2)\`** because every trailing element shifts left!
- **Calling \`.sort()\` or Linear Search Inside Loops**: Scanning an unsorted array (\`O(N)\`) inside an outer loop adds hidden \`N\` multiplier; pull pre-sorting or HashMap sets outside loops cleanly!
- **Pass-by-Value Container Copies**: Passing C++ \`vector<int>\` or large strings without \`const &\` copies \`N\` items on every call, turning linear recursion into \`O(N^2)\` CPU & RAM!`,
      ar: `### قاتلات الأداء الخفية داخل الحلقات واستدعاءات الدوال
احذر أسطر الشيفرة البريئة التي تضاعف التعقيد خفية إلى \`O(N^2)\`:
- **الحذف من البداية أو الوسط**: استدعاء \`erase(begin())\` أو \`array.shift()\` داخل حلقة يزيح باقي العناصر في كل مرة فيضرب الزمن في \`N\`.
- **البحث أو الفرز المتكرر بالداخل**: انقل بناء المجموعات والفرز لخارج الحلقة الرئيسية لتستفيد منها في \`O(1)\` أو \`O(log N)\`.
- **التمرير بالقيمة للحاويات**: نسْخ \`vector\` أو نص طويل دون مرجع \`const &\` داخل حلقة أو دالة عودية يستهلك وقتاً ومساحة تربيعيين.`
    }
  },
  "sec-complexity-foundations-summary": {
    content: {
      en: `### Big-O Time & Space Complexity Mastery Checklist
- **Dominance Hierarchy**: Order confidently: \`O(1) < O(log N) < O(sqrt(N)) < O(N) < O(N log N) < O(N^2) < O(2^N) < O(N!)\`.
- **Budget Before Coding**: Estimate ~\`10^8\` elementary CPU ops/sec; check if constraint \`N\` fits cleanly under your planned algorithm before writing a single line!
- **Auxiliary Space Accounting**: Count recursive call-stack frames alongside explicit arrays and hash tables.

### Constraint Calibration Drill
With \`N = 100,000\` array elements and \`Q = 100,000\` point lookups under 1 second, justify strictly why nested \`O(N * Q)\` fails vs pre-sorting + binary search (\`O((N + Q) log N)\`) or hashing (\`O(N + Q)\`).`,
      ar: `### خلاصة تعقيد الوقت والمساحة Big-O
- **هرم مراتب النمو**: رتب بثقة من الثابت \`O(1)\` فاللوغاريتمي فالخطي فـ \`O(N log N)\` ثم التربيعي فالأسي.
- **الميزانية قبل البرمجة**: قدّر طاقة التنفيذ (~10^8 عملية/ثانية) وقابلها مع أقصى \`N\` في السؤال قبل كتابة الشيفرة.
- **المساحة المساعدة**: احسب عمق مكدس العودية مع الذاكرة المخصصة للمصفوفات.

### تدريب تحليل القيود
برّر لمسألة بـ \`10^5\` عنصر و\`10^5\` استعلام في مهلة ثانية اختيار الفرز والبحث الثنائي أو التجزئة بدلاً من الحلقات المتداخلة.`
    }
  },
  "sec-sess-cmp-amortized-master-recap": {
    content: {
      en: `### Synthesis & Check: Amortized Analysis & Dynamic Array Growth
Before entering the Session Check, verify mastery over these four core ideas:
1. **Worst-Case vs Amortized O(1)**: Doubling array capacity (\`1 -> 2 -> 4 -> ... -> N\`) triggers occasional \`O(N)\` copy spikes, YET total copies summed geometrically (\`N + N/2 + N/4... < 2N\`) average **strictly \`O(1)\` per append**!
2. **Additive vs Fixed-Size Shrink/Grow**: Growing by constant \`+10\` slots forces \`O(N^2)\` total copies across \`N\` appends - exponential doubling (\`* 2\`) is mandatory for amortized \`O(1)\`!
3. **Thrashing Boundary Hazard**: Avoid shrinking capacity immediately on tiny pop edges right after doubling; shrink only near \`25%\` utilization!
4. **Master Formula Readiness**: Balance recursion subproblem fanout vs level merge work cleanly.`,
      ar: `### مراجعة وتثبيت: التحليل الاستهلاكي ونمو المصفوفات الديناميكي
راجع الأفكار المحورية الأربع قبل التقييم السريع للجلسة:
1. **المتوسط الاستهلاكي O(1)**: مضاعفة السعة (\`1, 2, 4, ..., N\`) تنسخ مجموع \`< 2N\` عنصر إجمالاً عبر متسلسلة هندسية، فينقسم العمل على \`N\` إضافة ليصبح متوسط الإضافة \`O(1)\`.
2. **خطر الزيادة الثابتة (\`+10\`)**: توسيع المصفوفة بمقدار ثابت يرفع مجموع النسخ إلى \`O(N^2)\`!
3. **حماية التذبذب**: لا تقلص حجم المصفوفة عند الهبوط تحت النصف مباشرة؛ قلصه عند الربع (\`25%\`) لمنع إعادة الحجز المتكررة.
4. **استقرار التكلفة**: يوضح التحليل الاستهلاكي لماذا تظل عمليات \`push_back\` والمكدس الرتيب سريعةً رغم الارتفاعات الموضعية النادرة.`
    }
  },
  "sec-ls-code": {
    content: {
      en: `### Auditing Early Exit & Variants in Linear Search
Notice how tiny tweaks adapt Linear Search cleanly to distinct API requirements:
- **First Occurrence (Early Return)**: Returning \`i\` immediately on \`arr[i] === target\` finds the leftmost index and minimizes average runtime on hit inputs (\`~N/2\`).
- **Last Occurrence / Collect All Matches**: To capture *last index* cleanly, either scan backward from \`n - 1\` down to \`0\` (stopping immediately on first hit!) or track \`lastIdx\` cleanly without breaking early.

### Live Sandbox Exercise
Extend \`linearSearch\` in **Live JS Sandbox** to implement \`findAllIndices(arr, target)\` and \`lastIndexOf(arr, target)\`, checking empty and missing arrays cleanly!`,
      ar: `### تدقيق الخروج المبكر ومتغيرات البحث الخطي
لاحظ كيف تكيّف الدالة البسيطة لتلبية حاجات متنوعة بدقة:
- **أول ظهور بالخروج المبكر**: إرجاع \`i\` فور تطابق \`arr[i] == target\` يعيد أول موقع ويوفر فحص ما تبقى من المصفوفة.
- **آخر ظهور أو جميع المواقع**: للبحث عن آخر ظهور، امسح من النهاية \`n - 1\` نحو الصفر لتخرج فور أول مطابقة تقابلك، أو اجمع الفهارس في مصفوفة عند طلب جميع التكرارات.

### تمرين المختبر
طوّر \`findAllIndices\` و\`lastIndexOf\` واختبرهما على مصفوفات فارغة ومكررة داخل **Live JS Sandbox**.`
    }
  },
  "sec-ls-pitfalls": {
    content: {
      en: `### Linear Search Pitfalls: Premature Return & Off-by-One Access
Spot both classic bugs hiding inside elementary sequential loops:
- **Returning \`-1\` Inside Loop \`else\` Branch**: Checking \`if (arr[i] === t) return i; else return -1;\` exits the function on **\`i = 0\` immediately** whenever the target isn't at index zero! Place \`return -1;\` strictly **outside and AFTER** the loop terminates!
- **Off-by-One Bound (\`i <= arr.length\`)**: Touching \`i == arr.length\` reads out-of-bounds garbage (\`undefined\` in JS, Undefined Behavior / Crash in C++). Always pair 0-based start \`i = 0\` strictly with \`i < arr.length\`.
- **Null/Empty Input Safety**: Ensure \`arr.length === 0\` cleanly falls directly through to \`return -1\` without indexing errors.`,
      ar: `### أخطاء شائعة في البحث الخطي: الإرجاع المبتور وحدود الفهرسة
تفادَ أشهر خطأين يقع فيهما المبرمجون في الحلقات الخطية:
- **إرجاع \`-1\` داخل فرع \`else\`**: كتابة \`else return -1;\` داخل الحلقة يوقف الدالة عند أول عنصر لا يطابق! لا تجزم بالغياب إلا **بعد** انتهاء كامل الحلقة عبر وضع \`return -1;\` خارجها.
- **التجاوز بمقدار واحد (\`i <= n\`)**: الوصول للفهرس \`n\` يقرأ خارج المصفوفة؛ اربط البداية من \`0\` بالشرط الصارم \`i < n\`.
- **سلامة المصفوفة الفارغة**: تأكد أن طول \`0\` يتخطى الحلقة ويعيد \`-1\` بأمان.`
    }
  },
  "sec-linear-search-foundations-summary": {
    content: {
      en: `### Linear Search Foundations Mastery Checklist
- **Mechanics**: Scan sequentially from \`0\` to \`n - 1\`, exit early on hit (\`O(1)\` best), return \`-1\` strictly after exhausting all candidates (\`O(N)\` worst, \`O(1)\` auxiliary space).
- **Unsorted Sweet Spot**: When sorting costs \`O(N log N)\` and only 1 or few queries execute, direct \`O(N)\` Linear Scan beats pre-sorting + Binary Search decisively!
- **Cache Reality**: For tiny contiguous arrays (\`N <= 32\`), hardware prefetching often makes Linear Scan beat pointer-jumping Binary Search.

### Tradeoff Comparison Drill
Calculate max comparisons needed on \`1,000\` unsorted IDs using Linear Scan vs Merge Sort + Binary Search across **\`1\` lookup** vs **\`10,000\` lookups**!`,
      ar: `### خلاصة أساسيات البحث الخطي
- **الآلية**: مرور منظم من \`0\` حتى \`n - 1\` بخروج مبكر عند الإيجاد، وإرجاع \`-1\` بعد إتمام الحلقة في مساحة إضافية \`O(1)\`.
- **أفضلية البيانات غير المرتبة**: في استعلام وحيد أو استعلامين على بيانات غير مرتبة، يهزم البحث الخطي \`O(N)\` تكلفة الفرز المسبق \`O(N log N)\`.
- **قوة الكاش في المصفوفات الصغيرة**: تحت ~32 عنصراً يتفوق المسح الخطي بتوقع التفرع والوصول المتجاور.

### تمرين مقارنة التكلفة
احسب فارق العمليات لـ \`1000\` عنصر غير مرتب بين استعلام واحد فقط مقابل \`10,000\` استعلام.`
    }
  },
  "sec-bs-code": {
    content: {
      en: `### Writing Overflow-Free, Infinite-Loop-Free Binary Search
Memorize three defensive engineering details embedded in standard templates:
- **No-Overflow Midpoint**: Never compute \`(left + right) / 2\` in fixed-width 32-bit integers where huge arrays summing \`> 2^31 - 1\` wrap negative! Write \`left + Math.floor((right - left) / 2)\`.
- **Half-Open vs Closed Boundaries**: In closed \`while (lo <= hi)\` templates, strictly update \`lo = mid + 1\` and \`hi = mid - 1\` (excluding \`mid\` completely!) so search width strictly shrinks and infinite 2-element stalls cannot happen!
- **First vs Last Duplicate (\`lower_bound\`)**: On match \`arr[mid] >= target\`, save candidate and keep nudging \`hi = mid - 1\` leftward to lock the leftmost index cleanly.

### Visualizer Check
Open the **Binary Search Visualizer** below and load a custom sorted array containing duplicates to trace probes directly!`,
      ar: `### كتابة البحث الثنائي خالياً من الفيضان والحلقات اللانهائية
ثبّت ثلاث قواعد هندسية في كل قالب بحث ثنائي تكتبه:
- **منتصف آمن من الفيضان**: استبدل \`(left + right) / 2\` بالصيغة \`left + Math.floor((right - left) / 2)\` لمنع التفاف الجمع في الأعداد الصحيحة 32 بت.
- **منع الحلقة الأبدية**: عند تحديث \`lo = mid + 1\` و\`hi = mid - 1\` في النطاق المغلق، يتقلص المدى حتماً كل لفة ولا يعلق عند عنصرين.
- **التقاط أول تكرار (\`lower_bound\`)**: عند تساوي \`arr[mid] >= target\` نسجل المرشح ونستمر يساراً بـ \`hi = mid - 1\` لالتقاط أول فهرس مطابق.

### نشاط المختبر
أدخل مصفوفة مرتبة تحتوي قيماً مكررة في **محاكي البحث الثنائي** بالأسفل وتتبّع حركة المؤشرات.`
    }
  },
  "sec-bs-interactive": {
    content: {
      en: `### Guided Lab: Custom Sorted Probing & Logarithmic Collapse
Load custom sorted sequences inside the **Binary Search Visualizer** below to verify every \`lo\`, \`mid\`, and \`hi\` step interactively:

**Experiments to Run:**
1. Enter custom sorted values like \`3, 9, 14, 21, 35, 48, 72\` and trace finding existing value \`35\` step-by-step.
2. Search an absent target \`50\` cleanly until \`lo > hi\` triggers exact termination without infinite hanging!
3. Count actual comparisons executed and confirm they never exceed \`floor(log2(N)) + 1\`.`,
      ar: `### المختبر التفاعلي: تجربة المصفوفات المخصصة وتقلّص المجال
أدخل مصفوفتك المرتبة داخل **محاكي البحث الثنائي** بالأسفل لمتابعة كل خطوة فحص:

**تجارب مقترحة:**
1. أدخل قيماً مثل \`3, 9, 14, 21, 35, 48, 72\` وابحث عن القيمة الموجودة \`35\` خطوة بخطوة.
2. ابحث عن هدف غائب مثل \`50\` وراقب التوقف النظيف فور تحقق \`lo > hi\`.
3. احسب عدد المقارنات الفعلية وقارنه بالحد اللوغاريتمي الأقصى \`log2(N) + 1\`.`
    }
  },
  "sec-binary-search-foundations-summary": {
    content: {
      en: `### Binary Search Foundations Mastery Checklist
- **Precondition**: Confirm strict sorted/monotonic ordering before halving; unsorted inputs produce silent garbage unless indexed or sorted first!
- **Duplicate Variants**: Distinguish exact match vs \`lower_bound\` (first \`>= x\`) vs \`upper_bound\` (first \`> x\`), where \`count(x) = upper_bound - lower_bound\` cleanly in \`O(log N)\`!
- **Zero-Bug Boundaries**: Always guard midpoint calculation against overflow and verify updates exclude \`mid\` cleanly in \`lo <= hi\` loops.

### Hands-On Duplicate Range Challenge
In **Live JS Sandbox**, load \`[4, 4, 4, 9, 12, 18]\` and implement both \`firstOccurrence(arr, 4)\` (\`0\`) and \`lastOccurrence(arr, 4)\` (\`2\`) cleanly in strictly \`O(log N)\` time!`,
      ar: `### خلاصة أساسيات البحث الثنائي (وحدة مشتركة)
- **الشرط المسبق**: الترتيب أو الرتابة ضرورة حتمية؛ تطبيق البحث الثنائي على بيانات غير مرتبة يعطي نتائج خاطئة صامتة.
- **متغيرات التكرار**: التفريق بين \`lower_bound\` (أول عنصر \`>= x\`) و\`upper_bound\` (أول عنصر \`> x\`) يمنحنا عدّ التكرارات بدقة في \`O(log N)\`.
- **سلامة الحدود**: احسب المنتصف بالفرق الآمن وتأكد من تقلص المدى في كل تكرار.

### التحدي البرمجي
على \`[4, 4, 4, 9, 12, 18]\` في **Live JS Sandbox** استخرج أول ظهور \`0\` وآخر ظهور \`2\` للرقم \`4\` في \`O(log N)\`.`
    }
  },
  "sec-unit-binary-search-on-answer-viz": {
    content: {
      en: `### Guided Lab: Binary Search Over Monotonic Answer Spaces
Use the **Binary Search Visualizer** below as a mental anchor while shifting from searching physical indices onto **searching solution values**:

**Experiments to Run:**
1. Imagine sorted indices representing candidate capacities \`1..Max\` mapping to predicate \`canShip(cap)\` (\`FALSE, FALSE, ..., TRUE, TRUE\`).
2. Step probes and notice each successful midpoint pulls the search window **leftward** (\`hi = mid - 1\`) recording \`best = mid\` to lock the exact smallest feasible capacity!
3. Observe why logarithmic collapse compresses \`1..1,000,000,000\` down into <= 30 predicate evaluations.`,
      ar: `### المختبر التفاعلي: تطبيق البحث الثنائي على فضاء الإجابة الرتيب
استخدم **محاكي البحث الثنائي** بالأسفل لتثبيت الفارق بين البحث في فهارس مصفوفة والبحث عن قيمة مثالية في نطاق عددي:

**تجارب مقترحة:**
1. تخيل الفهارس المرتبة تمثل قيماً مرشحة تتبع دالة تحقق تبدأ بـ \`FALSE\` ثم تتحول لـ \`TRUE\` وتستمر.
2. عند نجاح \`mid\` نحفظها كمرشح ونحرّك \`hi = mid - 1\` يساراً بحثاً عن أصغر قيمة صالحة ممكنة.
3. تأمل كيف يختزل التناصف نطاق المليار إلى ~30 اختباراً فقط لدالة الفحص \`check\`.`
    }
  },
  "sec-bsoa-code": {
    content: {
      en: `### Engineering Safe Integer & Continuous Parametric Search Loops
Compare the critical implementation guards powering contest and optimization templates:
- **Greedy Verification Inside \`check(mid)\`**: In min-max partition problems (\`Ship Packages in D Days\`), greedily pack as many contiguous items as fit within capacity \`mid\` in \`O(N)\` and return \`usedDays <= D\`.
- **Preventing Floating-Point Eps Hangs**: Over real-valued searches (\`[0, 10^9]\` down to \`10^{-9}\`), NEVER rely on \`while (hi - lo > eps)\` which can stall endlessly when \`hi ~ 10^{12}\` exceeds IEEE mantissa granularity; always iterate a crisp fixed **\`80\` to \`100\` loop steps**!

### Live JS Sandbox Task
Implement \`integerSqrt(x)\` cleanly for huge inputs like \`x = 2,147,395,599\` avoiding \`mid * mid\` 32-bit overflow!`,
      ar: `### صياغة قوالب البحث على الإجابة للأعداد الصحيحة والعشرية بأمان
راجع ركيزتين تحميان قوالبك من أخطاء TLE وWA الخفية:
- **تقييم \`check(mid)\` الجشع في \`O(N)\`**: اجمع كل ما يتسع له الحد \`mid\` بالتتابع حتى يتطلب فاصلاً جديداً، وقارن العدد الناتج بالحد الأقصى المسموح \`<= D\`.
- **ضمان التوقف في الأعداد الحقيقية**: في البحث العشري، استبدل \`while (hi - lo > 1e-9)\` بحلقة ثابتة من **80 إلى 100 تكرار** لضمان الدقة وتفادي التجمد اللانهائي عند الأرقام الضخمة.

### تجربة المختبر
اكتب \`integerSqrt(x)\` بدون دوال جاهزة داخل **Live JS Sandbox** محترزاً من فيضان \`mid * mid\`.`
    }
  },
  "sec-bsoa-pitfalls": {
    content: {
      en: `### Parametric Binary Search Bugs: Bad Bounds & False Monotonicity
Guard every Binary Search on Answer submission against three deadly failure modes:
- **Too-Narrow Lower Bound \`lo\`**: Splitting weights across trucks MUST start at \`lo = max(weight)\`, NOT \`0\` or \`1\` - any package exceeding \`mid\` makes partitioning impossible, yet buggy \`check\` loops return \`true\` on \`lo = 0\` if written sloppily!
- **Too-Small Upper Bound \`hi\`**: Always set \`hi = sum(weights)\` (or true max answer in 64-bit \`long long\`), NEVER \`1e9\` blindly when answers reach \`10^{14}\`!
- **Non-Monotonic Predicate Trap**: Test tiny cases manually to guarantee truth never flips \`T -> F -> T\`; otherwise halving discards the valid answer!`,
      ar: `### أخطاء شائعة في البحث على الإجابة: الحدود والرتابة
تحقق دائماً من ثلاث نقاط حرجة قبل تسليم أي حل مبني على البحث الثنائي على الإجابة:
- **نقطة البداية الضيقة \`lo\`**: في تقسيم المهام أو الشحنات، أصغر سعة منطقية هي **أكبر عنصر مفرد** وليس الصفر؛ وإلا قد تمر شحنة مفردة لا تسعها الشاحنة!
- **سقف \`hi\` قاصر عن الإجابة**: احسب أسوأ حالة حقيقية (مثل مجموع كل الأوزان في \`long long\`) بدل تخمين ثابت مثل \`10^9\`.
- **افتراض الرتابة دون إثبات**: تأكد أن القيم الأكبر (في التصغير) أو الأصغر (في التعظيم) تحافظ على الصلاحية بلا تذبذب \`T -> F -> T\`.`
    }
  },
  "sec-binary-search-on-answer-summary": {
    content: {
      en: `### Binary Search on Answer Mastery Summary
- **Diagnostic Signal**: Phrases like **"Minimize the Maximum load"**, **"Maximize the Minimum distance"**, or **"Kth smallest element in implicit table"** almost always invite Parametric Binary Search!
- **Cost Budget Rule**: Complexity equals \`O(cost(check) * log(AnswerRange))\`; pre-sort arrays once upfront *before* binary search so each \`check(mid)\` runs strictly linearly!
- **Overflow Defense**: Keep \`lo\`, \`hi\`, \`mid\`, and \`check\` accumulators in 64-bit integers.

### Hands-On Challenge
Test \`integerSqrt(2147395599) === 46339\` cleanly inside **Live JS Sandbox** verifying overflow safety via \`BigInt\` or division \`mid <= x / mid\`.`,
      ar: `### خلاصة البحث الثنائي على الإجابة والفضاءات الرتيبة
- **علامات التعرف**: عبارات مثل **"قلّل الحد الأقصى"** أو **"عظّم المسافة الدنيا"** أو **"العنصر رقم K"** تشير غالباً لهذا الأسلوب.
- **ميزانية التعقيد**: \`O(cost(check) * log(Range))\`; أخرج أي فرز لمرة واحدة قبل حلقة البحث لكي تبقى دالة التحقق خطية وسريعة.
- **الأمان العددي**: استخدم \`mid <= x / mid\` أو \`long long\` لمنع تجاوز الضرب.

### تمرين المختبر
تحقق من \`integerSqrt(2147395599)\` في **Live JS Sandbox** دون فيض \`mid * mid\`.`
    }
  },
  "sec-sort-code": {
    content: {
      en: `### Analyzing Merge Sort Combine & Stability Mechanics
Look closely at why Merge Sort serves as a reliability benchmark in libraries (e.g., Python/Java **TimSort** builds heavily on Merge Sort ideas):
- **Guaranteed \`O(N log N)\` Worst Case**: Unlike unrandomized Quicksort degrading to \`O(N^2)\` on sorted inputs, dividing halves symmetrically keeps tree depth fixed at \`ceil(log2(N))\` cleanly!
- **Sorting Stability Guarantee**: Picking \`left[i] <= right[j]\` (the \`<=\` tie-breaker!) leaves equal keys strictly in original relative order - vital for multi-column SQL/Excel sorting ("sort by name, then keep sorted by score").

### Visualizer Experiment
Launch the **Sorting Benchmark Visualizer** below and feed reverse arrays vs nearly-sorted arrays comparing comparison and swap counters!`,
      ar: `### تحليل خطوة الدمج في Merge Sort وثبات الترتيب
تأمّل سببين يجعلان أفكار Merge Sort ركيزة خوارزميات الفرز الإنتاجية مثل \`TimSort\`:
- **ضمان \`O(N log N)\` في أسوأ الحالات**: التقسيم المنصف الصارم يحفظ عمق الشجرة ثابتاً ولا ينهار لـ \`O(N^2)\` أمام مدخلات مرتبة أو معكوسة.
- **ثبات الترتيب (Stability)**: عند التساوي نختار من النصف الأيسر أولاً (\`left[i] <= right[j]\`) فيحفظ الترتيب الأصلي للعناصر المتماثلة عند الفرز متعدد الأعمدة.

### تجربة المحاكي
شغّل **محاكي الفرز التفاعلي** بالأسفل بمصفوفات معكوسة وشبه مرتبة لمراقبة فرق المقارنات والتبديلات.`
    }
  },
  "sec-sort-interactive": {
    content: {
      en: `### Guided Lab: Benchmarking Sorts on Adversarial Custom Arrays
Use the **Sorting Visualizer** below to witness how initial input ordering shifts comparison vs swap behaviors:

**Experiments to Run:**
1. Load a strictly reverse-sorted array (\`90, 70, 50, 30, 10\`) and benchmark swap explosions in Bubble Sort vs minimal moves in Selection Sort.
2. Now enter an **already-sorted array** (\`10, 20, 30, 40, 50\`) and watch optimized early-exit Bubble Sort finish cleanly in \`O(N)\`!
3. Trigger random sequences watching the sorted boundary expand step-by-step.`,
      ar: `### المختبر التفاعلي: مقارنة خوارزميات الفرز على حالات خاصة
استخدم **محاكي الفرز** بالأسفل لاختبار استجابة كل خوارزمية لترتيب البيانات المدخلة:

**تجارب مقترحة:**
1. أدخل مصفوفة معكوسة تماماً (\`90, 70, 50, 30, 10\`) وقارن ضخامة تبديلات Bubble Sort بعدد تبديلات Selection Sort المنخفض.
2. أدخل مصفوفة مرتبة أصلاً (\`10, 20, 30, 40, 50\`) لتشاهد توقف Bubble Sort المحسّن بعد مسح واحد فقط \`O(N)\`!
3. جرّب أرقاماً عشوائية وتتبع نمو القسم المرتب تدريجياً.`
    }
  },
  "sec-sort-pitfalls": {
    content: {
      en: `### Critical Sorting Pitfalls: Pivot Decay, Bad Comparators & JS Lexicographical Sort
Prevent three real-world sorting failures in C++, JS, and contests:
- **Strict Weak Ordering Violation**: Writing comparator \`<= \` instead of strictly \`<\` (\`return a <= b\` when ties occur!) crashes C++ \`std::sort\` with segmentation faults! Comparators MUST obey irreflexivity (\`cmp(x, x) === false\`).
- **JS Default Lexicographical Trap**: Writing \`[10, 2, 1].sort()\` in JS converts numbers to strings and sorts them as **\`[1, 10, 2]\`**! Always pass \`(a, b) => a - b\`.
- **Quicksort Worst-Case Input**: Picking deterministic first/last element as pivot hits \`O(N^2)\` on sorted arrays -> randomize pivot or switch to Introsort!`,
      ar: `### أخطاء شائعة في الفرز: المقارن المعطوب، فرز JS النصي، وتدهور المحور
احذر ثلاثة فخاخ خطيرة عند استخدام دوال الفرز المخصصة والجاهزة:
- **كسر الترتيب الصارم في C++**: إرجاع \`true\` عند التساوي (\`a <= b\`) يسبب انهيار \`std::sort\` بالذاكرة! المقارن الصحيح يرجع \`false\` عند التساوي (\`a < b\`).
- **فخ JavaScript الشهير**: كتابة \`[10, 2, 1].sort()\` بدون دالة مقارنة ترتب الأرقام أبجدياً كنصوص ليصبح الناتج \`[1, 10, 2]\`! اكتب دوماً \`.sort((a, b) => a - b)\`.
- **محور Quicksort الثابت**: اختيار أول عنصر كمحور دائماً يهوي إلى \`O(N^2)\` على المصفوفات المرتبة؛ استخدم محوراً عشوائياً دائماً.`
    }
  },
  "sec-greedy-code": {
    content: {
      en: `### Dissecting the Earliest-Finish Greedy Activity Selection
Observe why sorting cleanly upfront turns complex scheduling overlaps into one linear scan:
- **Sorting Criterion Matters Everything**: Sorting intervals ascending by **\`endTime\`** guarantees the selected item frees the timeline *as early as mathematically possible*, maximizing space for remaining future intervals!
- **Tight Linear Pass**: After the \`O(N log N)\` sort, track strictly \`lastFinish\`: any meeting with \`start >= lastFinish\` fits non-overlapping cleanly!

### Live JS Sandbox Verification
Write both a quick brute-force bitmask checker (\`2^N\` up to N=12) and the greedy sort inside **Live JS Sandbox** to prove 100% agreement across 500 random interval test suites!`,
      ar: `### تشريح جدولة الأنشطة الجشعة بأبكر وقت انتهاء
تأمّل لماذا ينقلب هذا القرار البسيط إلى حل أمثل في \`O(N log N)\`:
- **معيار الفرز الحاسم**: ترتيب الفترات تصاعدياً حسب **\`endTime\` (نهاية النشاط)** يفرّغ الجدول في أقرب وقت ممكن لإتاحة أقصى مساحة متبقية للأنشطة القادمة!
- **مسح خطي نظيف**: نحتفظ فقط بآخر وقت انتهاء مقبول، ونقبل كل نشاط تالٍ يبدأ عند \`start >= lastFinish\`.

### تمرين التحقق
اكتب فاحص مقارنة عشوائي بين الحل الجشع وحل \`2^N\` الشامل في **Live JS Sandbox** لتتأكد من تطابق النتائج.`
    }
  },
  "sec-greedy-pitfalls": {
    content: {
      en: `### Greedy Traps: Intuitive Rules That Break Immediately
Never deploy a Greedy heuristic in production or contests until testing 3 adversarial counterexamples:
- **Earliest Start / Shortest Duration Illusion**: One tiny overlapping middle bridge interval \`[4, 7]\` breaks \`shortest-first\` against \`[1, 5], [6, 10]\` cleanly (\`1\` vs \`2\` jobs!), while one giant morning opener \`[1, 100]\` breaks \`earliest-start\`! Always sort intervals by earliest \`END\`!
- **0/1 vs Fractional Knapsack Trap**: Picking highest value/weight ratio solves Fractional items optimally, YET fails **indivisible 0/1 Knapsack** (\`Cap=50\`: \`wt=30,val=180\` beats \`wt=20+20\`?) -> indivisible subset weights demand Dynamic Programming!`,
      ar: `### فخاخ الحدس الجشع: قواعد تبدو ذكية لكنها تنكسر بأمثلة بسيطة
لا تعتمد قاعدة جشعة قبل محاولة كسرها بأمثلة مضادة صغيرة:
- **أبكر بداية أو أقصر مدة في الجدولة**: فترة طويلة تبدأ باكراً \`[1, 100]\` أو فترة قصيرة تتقاطع مع فترتين \`[4, 7]\` وسط \`[1, 5]\` و\`[6, 10]\` تُسقط القاعدتين فوراً! المعيار الصائب هو **أبكر انتهاء**.
- **حقيبة 0/1 غير القابلة للتجزئة**: تقسيم العناصر بالوزن (Fractional) ينجح بالترتيب الجشع لأعلى قيمة/كيلو، أما العناصر الكاملة غير القابلة للكسر فتتطلب البرمجة الديناميكية.`
    }
  },
  "sec-greedy-foundations-summary": {
    content: {
      en: `### Greedy Strategy, Intervals & Proofs Mastery Summary
- **Two Mandatory Properties**: Confirm **Greedy Choice Property** (local optimum leads toward a global optimum via exchange argument!) AND **Optimal Substructure** before trusting greedy code.
- **Classic Proven Greedies**: Earliest-Finish Interval Scheduling, Fractional Knapsack, Huffman Prefix Coding, Dijkstra (non-negative edges), and Kruskal/Prim MSTs.
- **When to Upgrade to DP**: Once current greedy choice shuts down future complementary pairings (coins \`[1, 3, 4]\` making \`6\`), pivot immediately to Dynamic Programming!

### Counterexample Drill
Construct a clean 3-interval counterexample showing strictly why earliest-START fails against earliest-FINISH selection (\`[0, 10]\` vs \`[1, 3], [4, 6]\`).`,
      ar: `### خلاصة الاستراتيجية الجشعة والفترات والبراهين
- **شرطا الصحة**: وجود خاصية الاختيار الجشع (إثبات عدم خسارة الحل الأمثل بالتبديل) والبنية الفرعية المثلى.
- **خوارزميات جشعة مضمونة**: جدولة الفترات، الحقيبة الكسرية، شجرة هوفمان، ديكسترا (بأوزان غير سالبة)، وKruskal/Prim.
- **متى نتحول إلى DP؟** عند إغلاق الاختيار الحالي الباب على تركيبات مستقبلية أفضل مثل فئات العملات \`[1, 3, 4]\` للمبلغ \`6\`.

### تمرين المثال المضاد
كوّن بنفسك مثالاً من 3 فترات يكشف فشل البداية الأبكر أمام النهاية الأبكر.`
    }
  },
  "sec-sess-grd-huffman-recap": {
    content: {
      en: `### Synthesis & Check: Greedy Exchange Arguments & Huffman Coding
Before taking the Session Check, validate your intuition on these core mechanics:
1. **Exchange Argument Structure**: Take any hypothetical optimal schedule \`OPT\` differing from greedy \`G\`; swap OPT's earlier conflicting choice cleanly with G's item and prove total score never drops!
2. **Huffman Prefix Optimality**: Always repeatedly pop the **two lowest-frequency subtrees** from a Min-Heap (\`O(N log N)\`); placing frequent letters near root yields minimum weighted path bits!
3. **Prefix-Free Guarantee**: Every source character sits solely at **leaves** of the binary tree, ensuring zero code is a prefix of another so decoding streams linearly without separator punctuation!`,
      ar: `### مراجعة وتثبيت: حجج التبديل وترميز هوفمان الأمثل
تحقق من استيعاب هذه الركائز الثلاث قبل التقييم السريع للجلسة:
1. **برهان التبديل (Exchange Argument)**: خذ أي حل أمثل افتراضي واثبت إمكان استبدال خطوته الأولى بخطوة الجشع دون نقصان الجودة الكلية.
2. **بناء شجرة هوفمان بكومة صغرى**: سحب أقل عنصرين تكراراً باستمرار ودمجهما يبقي الرموز الشائعة بأقصر بتات قرب الجذر.
3. **خاصية خلو البواديء (Prefix-Free)**: لأن كل الرموز تقع على أوراق الشجرة فقط، لا يطابق رمزٌ بداية رمز آخر فيُفك الضغط بمسح خطي بلا فواصل.`
    }
  },
  "sec-dp-code": {
    content: {
      en: `### Understanding 1D Rolling Knapsack Transition Order
Pay razor-sharp attention to loop iteration direction when compressing 2D \`dp[i][w]\` cleanly into 1D \`dp[w]\`:
- **0/1 Knapsack (\`for w = W down to weight[i]\`)**: Iterating **backward right-to-left** guarantees \`dp[w - wt]\` reads values purely from the *previous* item row \`i - 1\`, enforcing "each item taken **AT MOST ONCE**"!
- **Unbounded Knapsack (\`for w = weight[i] up to W\`)**: Iterating **forward left-to-right** allows \`dp[w - wt]\` to include the current item *already updated earlier on this same row*, supporting unlimited item reuse!

### Live Visualizer Experiment
Open the **0/1 Knapsack DP Table Simulator** below to watch \`max(skip, take)\` cell decisions light up live!`,
      ar: `### فهم سر اتجاه الحلقة في تحسين مساحة الحقيبة إلى مصفوفة واحدة
انتبه لدقة اتجاه حلقة الوزن \`w\` عند اختزال مصفوفة الثنائية إلى أحادية:
- **حقيبة 0/1 (اتجاه عكسي للخلف \`W down to wt\`)**: القراءة من الخلف تضمن أن \`dp[w - wt]\` لا يزال يحمل قيمة الصف السابق فقط، أي يُستخدم العنصر **مرة واحدة على الأكثر**!
- **الحقيبة غير المحدودة (اتجاه أمامي \`wt up to W\`)**: تسمح بإعادة استخدام العنصر نفسه عدة مرات لأن القيمة الأصغر قد تحدّثت لتوها في الصف الحالي.

### تجربة المحاكي
شغّل **محاكي جدول DP** بالأسفل وراقب اختيار الخلايا بين أخذ العنصر وتركه.`
    }
  },
  "sec-dp-interactive": {
    content: {
      en: `### Guided Lab: Cell-by-Cell 0/1 Knapsack Bottom-Up DP Trace
Inspect how optimal substructure fills every table entry systematically inside the **DP Table Visualizer** below:

**Experiments to Run:**
1. Step sequentially across item rows and examine how cell \`dp[i][w]\` compares inheriting directly above (\`skip\`) vs \`value[i] + dp[i-1][w - weight[i]]\` (\`take\`) whenever capacity permits!
2. Notice cells where \`weight[i] > w\` automatically copy the row directly above cleanly.
3. Confirm the final bottom-right cell matches exact optimal bounded subset profit.`,
      ar: `### المختبر التفاعلي: بناء جدول 0/1 Knapsack خلية بخلية
تتبّع امتلاء خلايا الجدول وتطور الحل الأمثل داخل **محاكي البرمجة الديناميكية** بالأسفل:

**تجارب مقترحة:**
1. راقب عند كل خلية المقارنة بين تجاهل العنصر (أخذ القيمة من الخلية الأعلى مباشرة) وبين ضمّه (\`val + dp[i-1][w - wt]\`).
2. لاحظ تلقائية نسخ الخلية الأعلى كلما تجاوز وزن العنصر السعة \`w\` المتاحة حالياً.
3. تأكد أن الخلية السفلى اليمنى تحتوي على الربح الأقصى الممكن.`
    }
  },
  "sec-dp-pitfalls": {
    content: {
      en: `### Critical DP Initialization Mistakes & State Bugs
Catch the subtle off-by-base errors that ruin clean transition formulas:
- **Zero vs Unreachable Infinity Sentinels**: For minimum-coins or exact-sum maximization (\`make exactly S\`), unreachable starting cells MUST hold **\`+INF\`** (\`1e9\` in minimization) or **\`-INF\`** (\`-1e9\` in maximization) - initializing to \`0\` tricks transitions into treating impossible states as free reachable paths!
- **Adding Untracked \`+1\` to \`INT_MAX\`**: Using \`INT_MAX\` causes silent signed 32-bit overflow (\`INT_MAX + 1 -> -2,147,483,648\`!) cleanly picking broken paths - always define \`const INF = 1e9\`!
- **Missing Base Case Order**: Verify \`dp[0] = 0\` BEFORE entering nested transitions.`,
      ar: `### أخطاء خطيرة في تهيئة جداول البرمجة الديناميكية
تفادَ ثلاثة أخطاء تهيئة تفسد معادلات الانتقال السليمة:
- **تهيئة المستحيل بالصفر بدل ما لا نهاية**: في مسائل التصغير أو بلوغ مجموع دقيق، الصفر يُوهم الدالة بأن الحالة المستحيلة قابلة للوصول! ضع قيماً حارسة (\`1e9\` للتصغير أو \`-1e9\` للتعظيم).
- **تجاوز \`INT_MAX\` عند الجمع**: استخدام أقصى حد 32 بت يسبب فيضاً سالباً بمجرد إضافة \`+ 1\`؛ استخدم ثابتاً مريحاً مثل \`1e9\`.
- **تحديد نقطة الأساس أولاً**: ثبت \`dp[0]\` وأساس الحافة قبل بدء الحلقات.`
    }
  },
  "sec-dp-foundations-summary": {
    content: {
      en: `### Dynamic Programming Foundations Mastery Summary
- **Two Trigger Signals**: **Overlapping Subproblems** + **Optimal Substructure** turn brute exponential trees into polynomial table fills.
- **Top-Down vs Bottom-Up**: Memoization caches only actually visited recursive states cleanly; Tabulation loops systematically bottom-up freeing stack frames and enabling 1D rolling-array memory cuts (\`O(N*W) -> O(W)\`).
- **State Formulation Recipe**: Define clearly (1) What does \`dp[state]\` mean in plain words? (2) Transition choices? (3) Exact base values? (4) Final answer location?

### Live Sandbox Drill
Solve Minimum Coins for \`coins = [1, 3, 4]\` targeting \`amount = 6\` inside **Live JS Sandbox** confirming greedy \`4+1+1 = 3\` loses cleanly to optimal DP \`3+3 = 2\`!`,
      ar: `### خلاصة البرمجة الديناميكية (DP)
- **شروط التطبيق**: تكرار المشكلات الفرعية + البنية الفرعية المثلى يحولان التعقيد الأسي إلى جدول متعدد الحدود.
- **الطريقة العلوية مقابل السفلية**: الحفظ المذكر (\`Memoization\`) يتبع المسارات المطلوبة فقط؛ والجدولة (\`Tabulation\`) تلغي عمق المكدس وتتيح ضغط الذاكرة لصف واحد.
- **خطة الحل المنضبطة**: صِف معنى \`dp[state]\` بالكلمات، اكتب الانتقال، ثبّت الأساس، وحدد موضع الإجابة النهائية.

### تمرين الصرف في Live JS Sandbox
حل مسألة العملات \`[1, 3, 4]\` للمبلغ \`6\` وأثبت تفوق \`3 + 3 = 2\` على الخيار الجشع \`4 + 1 + 1 = 3\`.`
    }
  },
  "sec-gt-code": {
    content: {
      en: `### Tracing Priority-Queue Dijkstra & Stale Heap Pruning
Inspect the essential implementation rule making Sparse Dijkstra exact and \`O(E log V)\`:
- **Skipping Stale Queue Pop Entries**: Because C++/JS heaps lack fast decrease-key, pushing multiple improving distances for node \`u\` leaves older worse pairs queued behind. Checking \`if (d > dist[u]) continue;\` right upon \`.pop()\` drops outdated items in \`O(1)\`, keeping total runtime tightly \`O((V + E) log V)\`!
- **64-Bit \`dist[]\` Ceiling**: Weighted paths spanning \`10^5\` hops of \`10^9\` easily hit \`10^{14}\` - initialize \`dist[]\` strictly with \`long long INF = 4e18\`, never 32-bit \`INT_MAX\`!

### Interactive Graph Comparison
Open the **BFS vs DFS Visualizer** below to compare unweighted wave expansions vs depth explorations directly.`,
      ar: `### تتبع خوارزمية ديكسترا وتنقية القيم المتأخرة في الكومة
ركّز على الشرط الذهبي الذي يحفظ سرعة ديكسترا في \`O(E log V)\`:
- **تجاهل الإدخالات القديمة (\`if (d > dist[u]) continue\`)**: لأن طابور الأولوية لا يدعم تعديل القيم مباشرة، ندفع مسافة أحدث ونترك القديمة، وعند سحبها نتجاهلها فوراً إذا كانت أكبر من المسجل في \`dist[u]\`!
- **أعداد 64-بت للمسافات**: استخدام \`long long\` بقيمة أولية \`4e18\` يمنع فيضان \`INT_MAX\` عند تراكم أوزان المسارات الطويلة.

### نشاط المحاكي
افتح **محاكي BFS و DFS** بالأسفل لمراقبة موجات الاكتشاف في الرسوم البيانية.`
    }
  },
  "sec-gt-interactive": {
    content: {
      en: `### Guided Lab: BFS Shortest Unweighted Hops vs DFS Discovery
Switch cleanly between Queue BFS and Stack/Recursive DFS on identical graph nodes inside the **Graph Traversal Visualizer** below:

**Experiments to Run:**
1. Trigger **BFS** from root and trace frontier hops expanding uniformly outward level 1, then level 2, then level 3 - finding minimum edge count effortlessly.
2. Switch cleanly to **DFS** and observe deep vertical branch commitment until leaf dead-end forces unwinding backtracking.
3. Inspect how cycle handling skips re-visiting already-marked vertices!`,
      ar: `### المختبر التفاعلي: مقارنة \`BFS\` و \`DFS\` في الرسوم البيانية
تنقّل بين الاستعراض العرضي والعمقي داخل **محاكي الرسوم البيانية** بالأسفل:

**تجارب مقترحة:**
1. شغّل **BFS** وراقب اتساع الدوائر حسب عدد الخطوات (طبقة أولى فثانية فثالثة) لاقتناص أقصر مسار غير موزون.
2. شغّل **DFS** لمشاهدة الغوص الكامل في كل فرع حتى آخره ثم التراجع نحو تفرع جديد.
3. تأكد من تجاهل العقد الموسومة سابقاً عند وجود دورات.`
    }
  },
  "sec-gt-pitfalls": {
    content: {
      en: `### Shortest Path & Weighted Graph Traps
Avoid the three classic bugs failing graph problems even after correct BFS/Dijkstra setup:
- **Running Dijkstra With Negative Edge Weights**: Dijkstra assumes once a minimum vertex pops from the heap, its distance is permanently final; even one negative edge down another branch invalidates popped answers! Use **Bellman-Ford (\`O(VE)\`)** instead!
- **Missing Unreachable Guard Check**: Always check \`dist[target] === INF\` before returning or subtracting paths cleanly.
- **32-Bit Distance Addition Overflow**: Summing \`10^5 * 10^9\` breaks \`int\`; allocate \`dist\` cleanly in 64-bit integers with \`4e18\` infinity!`,
      ar: `### أخطاء شائعة في أقصر مسار والأوزان السالبة
تجنب ثلاثة أخطاء تفسد مسائل أقصر مسار في المقابلات والمسابقات:
- **استخدام ديكسترا مع حواف سالبة**: تفترض ديكسترا ثبات المسافة فور سحب العقدة من الكومة، وأي حافة سالبة لاحقة تكسر هذا الشرط! استعمل **Bellman-Ford** عند وجود أوزان سالبة.
- **نسيان فحص تعذّر الوصول**: تحقق دوماً من بقاء \`dist[dest] == INF\` لطباعة \`-1\` عند الانقطاع.
- **تجاوز سعة المسافات 32-بت**: اجمع المسافات دائماً في نوع 64 بت مع ما لا نهاية آمنة \`4e18\`.`
    }
  },
  "sec-graph-traversal-bfs-dfs-summary": {
    content: {
      en: `### Shortest Paths, BFS, DFS & MST Algorithm Selection Matrix
- **BFS (\`O(V + E)\`)**: Unweighted graphs & 0-1 edge weights (via **0-1 BFS Deque**!), shortest hop paths, bipartiteness check.
- **DFS (\`O(V + E)\`)**: Connected components, cycle detection, topological DAG sort, SCCs, and backtracking tree recursion.
- **Weighted Shortest Paths**: Non-negative weights -> **Dijkstra** (\`O(E log V)\`); negative edges/cycles -> **Bellman-Ford** (\`O(V E)\`); all-pairs small dense \`V <= 400\` -> **Floyd-Warshall** (\`O(V^3)\`).
- **Minimum Spanning Tree**: Kruskal sorting edges with DSU (\`O(E log E)\`) vs Prim priority queue.

### Interactive Observation Exercise
Run BFS and DFS from root \`0\` inside the visualizer below and write down the exact visit sequence and distance hop table cleanly.`,
      ar: `### خلاصة عبور الرسوم وأقصر مسار وشجرة الامتداد الصغرى
- **BFS (\`O(V + E)\`)**: لأقصر مسار في الرسوم غير الموزونة (أو أوزان 0/1 بطابور Deque) وفحص التلوين الثنائي.
- **DFS**: لاستخراج المكونات المتصلة واكتشاف الدورات والترتيب الطوبولوجي لـ DAG.
- **الأوزان**: ديكسترا للموجبة (\`O(E log V)\`)، بيلمان-فورد للسالبة، وفلويد-وارشال لجميع الأزواج في \`V <= 400\`.
- **شجرة الامتداد الصغرى (MST)**: كروسكال بترتيب الحواف مع DSU أو خوارزمية بريم.

### تمرين المحاكي
شغّل BFS و DFS من العقدة \`0\` وقارن تسلسل الزيارات والأبعاد.`
    }
  },
  "sec-cp-code": {
    content: {
      en: `### Understanding Defensive Fast I/O & Overflow-Safe Modulo Math
Examine both contest essentials bundled cleanly inside every reusable template header:
- **Stream Decoupling**: \`ios::sync_with_stdio(false); cin.tie(nullptr);\` removes C stdio synchronization mutex checks and prevents \`cin\` from flushing \`cout\` on every input read - accelerating 200,000 reads cleanly ~10x!
- **Positive Modulo Normalization**: In C/C++/JS/Java, \`-3 % 5\` returns negative **\`-3\`** rather than **\`+2\`**! Wrapping subtraction cleanly as \`((a - b) % MOD + MOD) % MOD\` guarantees positive modulo invariants everywhere!

### Live Sandbox Exercise
Benchmark \`10^5\` vs \`10^7\` loop iteration throughput inside **Live JS Sandbox** and verify negative-modulo normalization cleanly.`,
      ar: `### فهم قالب البداية السريع وحساب باقي القسمة السالب
افحص ركيزتين لا غنى عنهما في أي قالب مسابقات برمجي:
- **إلغاء التزامن البطيء**: تعليمات \`sync_with_stdio(false)\` و\`cin.tie(nullptr)\` تحرر قراءة \`cin\` من انتظار تفريغ \`cout\` فتضاعف سرعة الإدخال عشرات المرات.
- **تصحيح باقي القسمة السالب**: في C++ وجافاسكربت ناتج \`-3 % 5\` يخرج سالباً (\`-3\`) وليس موجباً (\`2\`)! الصيغة \`((a - b) % MOD + MOD) % MOD\` تحفظ بقاء الناتج في المجال الموجب دائماً.

### تجربة المختبر
قِس زمن تنفيذ \`10^5\` مقابل \`10^7\` عملية وتأكد من باقي القسمة السالب في **Live JS Sandbox**.`
    }
  },
  "sec-cp-pitfalls": {
    content: {
      en: `### Contest Traps: Stream Mixing & Intermediate Multiplication Overflow
Avoid two insidious C++ mistakes that silently steal Accepted verdicts:
- **Never Mix \`cin/cout\` With \`scanf/printf\`**: Once \`sync_with_stdio(false)\` separates C++ and C I/O buffers, mixing both causes scrambled input reading and disordered outputs cleanly! Stick strictly to one family + use \`'\\n'\` (NOT \`endl\`).
- **Intermediate 32-Bit Multiplication Overflow**: Writing \`long long p = a * b;\` when \`a, b\` are \`int\` computes \`a * b\` inside 32-bit registers FIRST (overflowing at \`> 2.14e9\`) before assigning into \`long long\`! Always write \`(1LL * a * b) % MOD\`.
- **Global Bounds**: Declare large reusable DP/graph arrays globally or size vectors accurately upfront avoiding stack segfaults.`,
      ar: `### أخطاء المسابقات القاتلة: خلط الإدخال وفيضان الضرب الوسيط
تجنب خطأين متكررين يسقطان حلولاً سليمة منطقياً في المسابقات:
- **منع خلط \`cin\` و \`scanf\`**: بعد فك التزامن بين تيارات C وC++ يعمل كل منهما بمخزن منفصل؛ فالمزج بينهما يبعثر ترتيب القراءة والطباعة! والتزم بـ \`'\n'\` بدلاً من \`endl\`.
- **فيضان الضرب الوسيط**: كتابة \`long long ans = a * b\` عندما يكون الطرفان \`int\` تُجري الضرب بـ 32 بت فتفيض النتيجة قبل تخزينها! ضع \`1LL *\` في البداية لحسم الضرب بـ 64 بت فوراً.`
    }
  },
  "sec-cp-introduction-summary": {
    content: {
      en: `### Contest Rules, Fast I/O & Constraint Analysis Summary
- **Reverse-Engineer Big-O From Constraint N**: Estimate budget (~10^8 simple ops/sec): \`N <= 20 -> O(2^N)\`; \`N <= 5,000 -> O(N^2)\`; \`N <= 200,000 -> O(N log N)\`; \`N >= 10^9 -> O(log N) / O(1)\`.
- **Prevent TLE Silently**: Enable Fast I/O, avoid \`endl\` flushes, pass vectors cleanly via \`const &\`.
- **Prevent Silent WA**: Promote multiplications cleanly to 64-bit \`long long\` and handle empty vector \`size() - 1\` unsigned underflow safely!

### Constraint Selection Drill
For strictly 1-second judges, select optimal acceptable worst-case complexities cleanly across \`N = 15\`, \`N = 2,000\`, and \`N = 500,000\`!`,
      ar: `### خلاصة قواعد المسابقات وتحليل القيود
- **استنتاج التعقيد من سقف \`N\`**: بحدود ~10^8 عملية بالثانية: \`N <= 20\` يقبل أسي \`2^N\`، و\`N <= 5000\` يقبل تربيعي \`N^2\`، و\`N <= 2e5\` يلزمه \`N log N\`، وفوق المليار \`O(log N)\`.
- **حماية الأداء**: فعّل الإدخال السريع ومرّر المصفوفات بالمرجع واستبدل \`endl\` بـ \`'\n'\`.
- **حماية الدقة**: احذر الضرب بـ 32 بت والطرح من \`.size()\` الفارغة.

### تمرين تحليل القيود
حدّد أنسب تعقيد مقبول لمهلة ثانية واحدة عند \`N = 15\` و \`2,000\` و \`500,000\`.`
    }
  },
  "sec-tp-code": {
    content: {
      en: `### Mastering Sliding Window Loop Order & Shrink Invariants
Pay close attention to exact statement sequencing in variable-size Sliding Windows:
- **Expand Right -> Fix Left -> Record Answer**: First advance \`r\` incorporating \`arr[r]\` into window state; next run \`while (!valid())\` removing \`arr[l]\` while incrementing \`l++\`; strictly **AFTER** validity restores, evaluate \`best = max(best, r - l + 1)\`!
- **Why Total Time Is Still Strictly \`O(N)\`**: Neither \`l\` nor \`r\` ever walks backward; each advances at most \`N\` times across the entire run, yielding \`2N\` steps max!

### Interactive Lab Task
Launch the **Two Pointers Visualizer** below to step through opposite-end pointer contraction interactively!`,
      ar: `### ترتيب الخطوات الذهبي في النافذة المنزلقة (Sliding Window)
اتبع التسلسل المنضبط داخل كل خطوة للطرف الأيمن \`r\`:
1. **وسّع اليمين**: أضف عنصر \`arr[r]\` لحالة النافذة.
2. **قلّص اليسار عند المخالفة**: حرّك \`l++\` داخل حلقة \`while\` طالما انكسر الشرط (مثلاً \`sum > K\`).
3. **احسب الإجابة بعد الإصلاح**: تحديث \`best = max(best, r - l + 1)\` يقع فقط بعد عودة النافذة لحالة صالحة! ولأن كلا المؤشرين يتقدمان للأمام فقط، يظل الزمن الكلي \`O(N)\`.

### نشاط المختبر
جرّب تلاقي المؤشرين عملياً داخل **محاكي Two Pointers** بالأسفل.`
    }
  },
  "sec-tp-interactive": {
    content: {
      en: `### Guided Lab: Opposite-End Two Pointers Convergence
Step through sorted opposite-end convergence interactively inside the **Two Pointers Visualizer** below:

**Experiments to Run:**
1. Pick an achievable pair target sum and trace how \`arr[left] + arr[right] > target\` monotonically shifts \`right--\` cleanly while \`sum < target\` steps \`left++\` - eliminating nested pairs!
2. Select an impossible target value and watch safe loop termination trigger cleanly the exact moment \`left >= right\`!
3. Count pointer updates vs \`N\` elements proving exact linear speed.`,
      ar: `### المختبر التفاعلي: تقنية المؤشرين المتقابلين في \`O(N)\`
تتبّع تقارب المؤشرين من طرفي المصفوفة المرتبة داخل **محاكي المؤشرين** بالأسفل:

**تجارب مقترحة:**
1. اختر هدف مجموع متاحاً وشاهد كيف يقلّل \`right--\` المجموع عندما يكون أكبر من المطلوب، بينما يرفعه \`left++\` عندما يكون أصغر.
2. اختر هدفاً مستحيلاً لمراقبة التوقف النظيف عند تلاقي المؤشرين (\`left >= right\`).
3. قارن مجموع خطوات \`left\` و\`right\` بطول المصفوفة لإثبات الكلفة الخطية.`
    }
  },
  "sec-tp-pitfalls": {
    content: {
      en: `### When Sliding Windows Silently Fail: Negative Numbers
Understand why variable Sliding Windows carry an explicit mathematical assumption:
- **Monotonicity Prerequisite**: Moving right edge \`r\` forward MUST push window metric monotonically toward one direction (\`sum\` increases on non-negative elements!), ensuring advancing \`l\` can shrink it back down cleanly!
- **Negative Value Collapse**: Once negative integers enter the array, shrinking \`l\` across \`-10\` actually **INCREASES** remaining window sum while expanding \`r\` past \`-10\` decreases it - causing valid optimal windows to get skipped completely!
- **Exact Alternative**: On arrays containing negatives, switch directly to **Prefix Sums + HashMap** (exact sum) or **Monotonic Prefix Deque** (sum >= K shortest window).`,
      ar: `### متى تفشل النافذة المنزلقة صمتاً؟ فخ الأعداد السالبة
تعتمد النافذة المنزلقة المرنة على شرط رياضي صارم هو **الرتابة**:
- **شرط الرتابة**: توسيع الطرف الأيمن يزيد المجموع وتقليص الطرف الأيسر يُنقِصه عند غياب الأعداد السالبة، مما يجعل التعديل حتمياً.
- **انهيار الشرط مع الأرقام السالبة**: وجود قيمة مثل \`-10\` يجعل زيادة اليسار ترفع المجموع بدل خفضه فتفوت الخوارزمية نوافذ صالحة دون أن تدري!
- **الحل البديل المضمون**: استخدم **Prefix Sum + HashMap** عند البحث عن مجموع محدد مع أعداد سالبة.`
    }
  },
  "sec-two-pointers-foundations-summary": {
    content: {
      en: `### Two Pointers & Sliding Window Mastery Checklist
- **Opposite-End Convergence**: Sorted pair searches, container-with-most-water, and palindrome checks collapse \`O(N^2)\` pairs cleanly into \`O(N)\` with zero extra RAM!
- **Same-Direction Variable Windows**: Track frequency counts or monotonic non-negative sums efficiently across expanding/contracting intervals.
- **Negative Element Guard**: Always verify array elements are strictly non-negative before deploying variable-window sum shortcuts!

### Coding Challenge
In **Live JS Sandbox**, solve **Minimum Size Subarray Sum >= target** across positive arrays (\`[2,3,1,2,4,3], target = 7 -> min length 2\`) cleanly returning \`0\` when total array sum falls short.`,
      ar: `### خلاصة تقنية المؤشرين والنافذة المنزلقة
- **المؤشران المتقابلان**: مثاليان للمصفوفات المرتبة في البحث عن أزواج ومساحات أو فحص التناظر في زمن \`O(N)\` ومساحة \`O(1)\`.
- **النافذة المنزلقة المتزامنة**: تعالج تكرارات النصوص وأطول/أقصر مجال فرعي بكفاءة خطية.
- **تحقق عدم السلبية**: إذا ظهرت أعداد سالبة، تحوّل فوراً إلى المجاميع التراكمية وخرائط التجزئة.

### تحدي المختبر
اكتب دالة أقصر مصفوفة فرعية مجموعها \`>= target\` للأعداد الموجبة داخل **Live JS Sandbox** وتأكد من إرجاع \`0\` عند تعذر الوصول.`
    }
  },
  "sec-cpnt-code": {
    content: {
      en: `### Tracing Logarithmic Binary Exponentiation Modulo Prime
Understand why squaring bases bit-by-bit computes astronomical powers instantly:
- **Decomposing Binary Exponent Bits**: Any exponent \`b\` decomposes into powers of 2 (\`b = 13 = 8 + 4 + 1 = 1101_2\`). Whenever current least-significant bit \`(b & 1)\` is set, multiply \`res = (res * base) % mod\`; always square \`base = (base * base) % mod\` and shift \`b >>= 1\` cleanly!
- **Modular Protection Everywhere**: Apply \`% mod\` *immediately inside every multiplication step* using 64-bit \`long long\` (\`1LL\`) so values stay \`< mod^2\` without wrapping!

### Live JS Sandbox Drill
Compute \`(2n ** 1000000n) % 1000000007n\` cleanly using JS \`BigInt\` inside **Live JS Sandbox** verifying speed vs naive multiplication!`,
      ar: `### تتبع الرفع للأس الثنائي مع باقي القسمة المعياري
افهم لماذا يحسب التربيع المتكرر قوى مليونية في أجزاء من المللي ثانية:
- **تفكيك الأس ثنائياً**: يُقرأ الأس بتاً فبتاً؛ إذا كان البت الأدنى (\`b & 1\`) مساوياً لواحد نضرب النتيجة في الأساس الحالي مع أخذ \`% mod\`، وفي كل خطوة نربّع الأساس نفسه ونزيح \`b >>= 1\`.
- **الضبط المعياري المستمر**: خذ \`% mod\` بعد كل عملية ضرب مباشرة في متغير 64 بت لتجنب فيضان الأعداد.

### تمرين في Live JS Sandbox
احسب \`2^1000000 mod (10^9 + 7)\` باستخدام دالة الأس الثنائي و\`BigInt\` وقارن زمن التشغيل.`
    }
  },
  "sec-cpnt-pitfalls": {
    content: {
      en: `### Number Theory Overflow & Edge Case Pitfalls
Protect modular arithmetic, GCD/LCM, and Prime Sieve implementations from silent failures:
- **Sieve \`int j = i * i\` Crash**: At \`N = 10^6\`, once prime \`i = 46,349\`, \`i * i = 2.148 * 10^9\` **overflows signed 32-bit \`int\` negatively**, triggering instant segfaults indexing \`isPrime[j]\`! Use \`long long\` or guard outer loop bounds explicitly!
- **\`1\` Is NOT Prime**: Always set \`isPrime[0] = isPrime[1] = false\` explicitly upfront; many contest hacks pass \`n = 1\`!
- **Overflow-Safe LCM Formula**: Always divide BEFORE multiplying: compute \`(a / gcd(a, b)) * b\` instead of \`(a * b) / gcd(a, b)\`!`,
      ar: `### أخطاء شائعة في نظرية الأعداد: فيضان الغربال و\`LCM\` وحالة الواحد
احمِ حسابات الأعداد الأولية والمضاعفات من ثلاث ثغرات متكررة:
- **فيضان \`i * i\` في الغربال**: عند \`i = 46,349\` يتجاوز مربعها سعة 32 بت فيقفز لسالب \`isPrime[-...]\` وينهار البرنامج! استخدم \`long long\` أو افحص \`i <= n / i\`.
- **العدد \`1\` ليس أولياً**: هيّئ \`isPrime[0] = isPrime[1] = false\` دائماً في البداية.
- **حساب المضاعف المشترك الأصغر بأمان**: اقسم أولاً \`(a / gcd(a, b)) * b\` قبل الضرب لمنع الفيضان غير الضروري.`
    }
  },
  "sec-cp-number-theory-summary": {
    content: {
      en: `### Number Theory & Modular Combinatorics Checklist
- **GCD & Overflow-Safe LCM**: Run Euclidean \`gcd(a, b)\` in \`O(log min(a, b))\` and compute \`(a / gcd) * b\` cleanly.
- **Fast Sieve Precomputation**: Generate primes up to \`10^7\` in near-linear \`O(N log log N)\` time; record Lowest Prime Factor (\`spf[]\`) for fast \`O(log N)\` prime factorizations!
- **Modular Division**: Under prime \`M = 10^9 + 7\`, replace \`/ a\` strictly with \`* modPow(a, M - 2, M)\` using Fermat's Little Theorem!

### Applied Calculation Drill
Evaluate \`nCr(10, 3) mod 1,000,000,007\` cleanly via factorials and modular inverses confirming output \`120\` inside **Live JS Sandbox**.`,
      ar: `### خلاصة نظرية الأعداد والحساب المعياري للمسابقات
- **القاسم والمضاعف**: خوارزمية إقليدس في \`O(log N)\` وحساب \`LCM\` بالقسمة قبل الضرب.
- **غربال إراتوستينس وأصغر عامل أولي**: يستخرج الأوليات حتى \`10^7\`، وحفظ \`spf[]\` يحلّل أي عدد لعوامله الأولية في \`O(log N)\`.
- **القسمة الموديلارية**: تحت مقسوم أولي \`P\`، استبدل القسمة بالضرب في المعكوس \`a^(P-2) mod P\`.

### تمرين تطبيقي
احسب \`C(10, 3) mod 1000000007\` بالمعكوس الضربي في **Live JS Sandbox** وتأكد من الناتج \`120\`.`
    }
  },
  "sec-sess-cnt-binpow-combinatorics-recap": {
    content: {
      en: `### Synthesis & Check: Binary Exponentiation & Modular \`nCr\`
Verify clarity across these four essentials prior to tackling the Session Check below:
1. **Binary Exponentiation**: Computing \`a^b mod M\` executes in \`O(log b)\` time (~30 multiplications even for \`b = 10^9\`!).
2. **Precomputed Modular Combinations**: Storing \`fact[i]\` (\`O(N)\`) plus \`invFact[i]\` (computing ONE inverse \`invFact[N] = modPow(fact[N], MOD-2)\` then multiplying backward \`invFact[i-1] = invFact[i] * i % MOD\`) builds the whole table in linear \`O(N)\`!
3. **Never Wrap Modulo Negative**: Always apply \`((val % MOD) + MOD) % MOD\` on subtractions or negative inputs cleanly.
4. **Coprime Inverse Prerequisite**: Fermat inverse requires \`MOD\` to be prime with \`gcd(a, MOD) == 1\`; otherwise use Extended Euclidean Algorithm!`,
      ar: `### مراجعة وتثبيت: الأس الثنائي وحساب التوافيق المعياري
تأكد من إتقان النقاط الأربع الآتية قبل اختبار الجلسة:
1. **سرعة الأس الثنائي**: يحسب قوى المليارات خلال ~30 عملية ضرب بتفكيك الأس ثنائياً.
2. **جدولة المعكوس الخطية \`O(N)\`**: يكفي حساب \`invFact[N]\` مرة واحدة ثم الرجوع للخلف بـ \`invFact[i-1] = invFact[i] * i % MOD\`!
3. **معالجة الطرح المعياري**: أضف \`+ MOD\` قبل \`% MOD\` دائماً كي لا تخرج بواقي سالبة.
4. **شرط فيرما**: يتطلب كون المقسوم عليه أولياً ولا يقسم العدد؛ وإلا استعمل خوارزمية إقليدس الموسعة.`
    }
  },
  "sec-cprq-code": {
    content: {
      en: `### Inspecting Path Compression & Union-by-Size DSU Optimization
Observe how two clean 2-line refinements compress disjoint tree heights permanently down toward constant time:
- **Path Compression (\`parent[x] = find(parent[x])\`)**: Flattens every visited node directly onto the root representative during lookups, making subsequent calls hit the root in 1 single hop!
- **Union by Size / Rank**: Always attaches the smaller tree's root beneath the larger tree's root (\`if (sz[ra] < sz[rb]) swap(ra, rb)\`), keeping max tree height tightly bounded and guaranteeing near-constant **\`O(alpha(N))\`** amortized connectivity checks!

### Live JS Sandbox Drill
Combine this DSU template directly with sorted graph edges inside **Live JS Sandbox** to implement Kruskal's Minimum Spanning Tree!`,
      ar: `### تتبع ضغط المسار والاتحاد بالحجم في بنية \`DSU\`
شاهد كيف يصنع هذان السطران أسرع هيكل لتتبع المكونات المتصلة:
- **ضغط المسار (Path Compression)**: أثناء البحث عن الجذر بـ \`find(x)\` يعيد إسناد \`parent[x] = find(parent[x])\` ليربط كل عقدة مرّ بها بالجذر مباشرة فيتسطح المسار في كل الاستعلامات التالية!
- **الاتحاد بالحجم (Union by Size)**: إلحاق الشجرة الأصغر تحت الأكبر يمنع تكوّن سلاسل عميقة، مما يثبّت متوسط التعقيد عند شبه الثابت **\`O(alpha(N))\`**.

### تجربة المختبر
أضف قالب \`DSU\` مع فرز الحواف في **Live JS Sandbox** لبناء خوارزمية كروسكال لشجرة الامتداد الصغرى.`
    }
  },
  "sec-sess-crq-dsu-lca-kmp-recap": {
    content: {
      en: `### Synthesis & Check: Segment Trees, DSU, Binary Lifting LCA & KMP
Confirm command across these four competitive range/tree/string structures before starting the Session Quiz:
1. **Segment Trees + Lazy Propagation**: Dynamic \`O(log N)\` range updates and range queries (\`push()\` lazy tags cleanly down to children *before* descending!).
2. **DSU Union-Find**: Near-\`O(1)\` \`find/unite\` powering Kruskal MSTs and dynamic connectivity components.
3. **Binary Lifting LCA**: Precompute \`2^k\` ancestors (\`up[u][k]\`) in \`O(V log V)\`; lift deeper vertex cleanly before climbing together in \`O(log V)\` per tree query!
4. **KMP Prefix Function (\`pi[]\`)**: Matches substring patterns in strict \`O(N + M)\` linear time using longest proper prefix-suffix fallback jumps without backing up string index \`i\`!`,
      ar: `### مراجعة وتثبيت: هياكل النطاق المتقدمة DSU وLCA وKMP
راجع النقاط الأربع التالية قبل خوض اختبار الجلسة:
1. **شجرة القطع والتحديث المؤجل (Lazy)**: تعدّل وتستعلم مجالات في \`O(log N)\` مع دفع علامات التأجيل للأبناء قبل النزول.
2. **المجموعات المنفصلة DSU**: اتصال ودمج في زمن شبه ثابت لشجرة الامتداد الصغرى وكشف دورات الحواف غير الموجهة.
3. **القفز الثنائي LCA**: تخزين الجد على مسافة \`2^k\` لتسوية عمق العقدتين والصعود نحو الجد المشترك في \`O(log N)\`.
4. **خوارزمية KMP للنصوص**: مصفوفة الفشل \`pi[]\` تطابق الأنماط في زمن خطي \`O(N + M)\` دون تراجع في النص الرئيسي.`
    }
  },
  "sec-db-code": {
    content: {
      en: `### Auditing Relational DDL Constraints & Junction Tables
Examine why pushing data-integrity invariants directly inside SQL DDL outperforms application-only checks:
- **Composite Primary Keys on M:N Junctions**: Defining \`PRIMARY KEY (student_id, course_id)\` inside \`enrollments\` guarantees at the storage-engine level that no race condition can insert duplicate enrollments!
- **Referential Guards (\`ON DELETE RESTRICT\` vs \`CASCADE\`)**: Prevent orphan foreign pointers or accidental wipeouts cleanly, while \`CHECK (xp >= 0)\` locks domain invariants unconditionally across all DB clients!

### SQL Playground Drill
Run live queries joining \`students\`, \`enrollments\`, and \`courses\` directly inside the interactive SQL engine!`,
      ar: `### فحص قيود الجداول العلائقية وجدول الوساطة \`M:N\`
تأمّل لماذا تحمي قيود محرك قاعدة البيانات (\`DDL Constraints\`) سلامة النظام أفضل من التحقق في الشيفرة الخلفية وحدها:
- **منع التكرار بالـ PK المركب**: جعل \`(student_id, course_id)\` مفتاحاً أساسياً مركباً يمنع أي تسجيل مكرر حتى لو وصل طلبان في الميكروثانية نفسها!
- **سلامة المراجع والـ CHECK**: تمنع قواعد \`ON DELETE RESTRICT\` حذف سجل أساسي مرتبط، بينما يحظر \`CHECK (xp >= 0)\` القيم السالبة من أي مصدر.

### تجربة المختبر
جرّب تنفيذ استعلامات ربط بين الجداول مباشرة في ملعب SQL بالصفحة.`
    }
  },
  "sec-db-pitfalls": {
    content: {
      en: `### Schema Anti-Patterns: CSV Columns & Unspecified Deletes
Reject two brittle relational mistakes immediately during ER/DDL code reviews:
- **Comma-Separated ID Lists (\`"1,4,9"\`)**: Packing multiple IDs into one VARCHAR string violates **First Normal Form (1NF)** atomicity, disables Foreign Key integrity completely, prevents B-Tree index usage (forcing full table scans with \`LIKE '%4%'\` matching \`14\` falsely!), and complicates writes! Extract a normalized child/junction table cleanly!
- **Implicit Missing \`ON DELETE\` Policies**: Always choose intentionally between \`RESTRICT\` (guarding invoices/orders cleanly), \`CASCADE\` (auto-cleaning owned sub-items), or \`SET NULL\` (retaining history cleanly).`,
      ar: `### أنماط خاطئة في تصميم الجداول يجب رفضها فوراً
انتبه لعيبين خطيرين في قواعد البيانات العلائقية:
- **تخزين قائمة معرفات كنص مثل \`"1,4,9"\`**: يكسر الشكل النظامي الأول (1NF)، ويعطل المفاتيح الأجنبية، ويمنع استخدام فهارس B-Tree (ويُوقع استعلام \`LIKE '%4%'\` في خطأ مطابقة \`14\` و\`40\`!)؛ الحل الصحيح دائماً إنشاء جدول ربط أو جدول فرعي.
- **إغفال سياسة الحذف \`ON DELETE\`**: حدد بوعي متى تمنع الحذف (\`RESTRICT\` لحفظ الفواتير) أو تتبعه (\`CASCADE\`) أو تفرغ المرجع (\`SET NULL\`).`
    }
  },
  "sec-db-relational-foundations-summary": {
    content: {
      en: `### Relational Model, Keys & ER Modeling Mastery Summary
- **Identity & Atomicity**: Every row receives a unique NOT NULL Primary Key; every cell holds one single atomic value cleanly.
- **Expressing Relationships**: Encode **1:1** via unique FK constraints, **1:N** via FK placed squarely on the Many-side table, and **M:N** exclusively through a clean Junction Table holding two FKs + composite/surrogate PK.
- **Referential Integrity**: Let the database enforce parent existence and \`CHECK\` constraints atomically rather than trusting client apps alone.

### Hands-On Schema Sketch
Design exact relational tables, PKs, FKs, and \`ON DELETE\` rules connecting \`Instructors\`, \`Courses\` (\`1:N\`), and \`Tags\` (\`M:N\` via \`course_tags\`).`,
      ar: `### خلاصة النموذج العلائقي والمفاتيح وتصميم ER
- **الهوية والذرية**: كل صف يملك مفتاحاً أساسياً فريداً، وكل خلية تحمل قيمة واحدة غير مجزأة.
- **تمثيل العلاقات**: \`1:1\` بمفتاح أجنبي فريد، \`1:N\` بوضع المفتاح الأجنبي في جدول الطرف المتعدد، و\`M:N\` بجدول وسيط حصراً يجمع المفتاحين.
- **النزاهة المرجعية**: قيود المفاتيح والشروط داخل القاعدة تمنع اليتامى والقيم الفاسدة عند التزامن.

### تمرين تصميم مخطط
ارسم جداول ومفاتيح العلاقة بين \`Instructors\` و\`Courses\` (1:N) و\`Tags\` (M:N عبر جدول وسيط).`
    }
  },
  "sec-sess-db-rel-schema-mapping-recap": {
    content: {
      en: `### Synthesis & Check: ER Mapping & Junction Table Rules
Before tackling the Session Knowledge Check, confirm every schema conversion rule cleanly:
1. **Entities -> Tables; Attributes -> Columns**: Strong entities translate directly; multi-valued attributes split cleanly into child \`1:N\` tables.
2. **Where Foreign Keys Live**: In \`1:N\` ("1 Department has many Employees"), the FK ALWAYS sits on the **N-side** (\`employees.department_id\`). Putting \`employee_id\` inside \`departments\` breaks 1NF!
3. **M:N Junction Extra Payload**: Junction tables (\`enrollments\`) naturally hold relationship metadata too (e.g., \`enrolled_at\`, \`grade\`, \`role\`) cleanly!
4. **Weak Entities**: Include owner PK inside composite primary key with cascading lifecycle alignment.`,
      ar: `### مراجعة وتثبيت: تحويل مخططات ER إلى جداول وجداول الوساطة
تأكد من قواعد التحويل الأربع الآتية قبل اختبار الجلسة:
1. **الكيانات لجداول والصفات لأعمدة**: والصفات متعددة القيم تُفصل في جدول فرعي \`1:N\`.
2. **موضع المفتاح الأجنبي**: في علاقة \`1:N\` يوضع المفتاح الأجنبي دائماً في جدول الطرف المتعدد (\`employees.department_id\`).
3. **بيانات العلاقة في جدول الوساطة**: جدول \`enrollments\` في \`M:N\` يستوعب أيضاً تاريخ التسجيل والدرجة والدور!
4. **الكيان الضعيف**: يضم مفتاح الأب ضمن مفتاحه الأساسي المركب.`
    }
  },
  "sec-sql-code": {
    content: {
      en: `### Executing SQL Evaluation Order & Aggregation Clauses Cleanly
Watch SQL's logical execution order inside interactive aggregate queries (\`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT\`):
- **Why \`WHERE\` Rejects Aliases & Aggregates**: Because \`WHERE\` filters raw ungrouped rows *before* \`GROUP BY\` executes, filtering on \`COUNT(*) > 2\` MUST reside in \`HAVING\`, whereas pre-filtering individual rows belongs cleanly in \`WHERE\` for maximum index speed!
- **Select Column Discipline**: Every non-aggregated column inside \`SELECT\` must appear inside \`GROUP BY\`.

### SQL Playground Drill
Click **Execute SQL** above cleanly on \`students\` and \`enrollments\`, experimenting with \`WHERE xp >= 1000\`, \`GROUP BY\`, and \`ORDER BY xp DESC LIMIT 2\`!`,
      ar: `### تتبع ترتيب تنفيذ SQL المنطقي واستعلامات التجميع
انتبه إلى ترتيب معالجة الاستعلام في المحرك (\`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT\`):
- **سبب وجود \`WHERE\` و\`HAVING\`**: تقوم \`WHERE\` بتصفية الصفوف الفردية باكراً (مما يستغل الفهارس!) *قبل* التجميع، بينما تفحص \`HAVING\` المجموعات الناتجة مثل \`COUNT(*) > 2\` *بعد* التجميع!
- **قاعدة أعمدة التجميع**: كل عمود غير مجموع بدالة في \`SELECT\` يجب إدراجه في \`GROUP BY\`.

### تجربة حية في محرر SQL
اضغط **Execute SQL** وجرّب \`WHERE xp >= 1000\` والتجميع والترتيب \`LIMIT 2\` على البيانات التجريبية.`
    }
  },
  "sec-sql-interactive": {
    content: {
      en: `### Guided Lab: Live SQL Filtering, Grouping & Sort Workbench
Experiment directly inside the **SQL Query Visualizer** and in-browser SQL engine below to observe row-by-row query transformations:

**Experiments to Run:**
1. Test \`WHERE xp >= 1000\` alongside \`IS NULL / IS NOT NULL\` conditions noting which exact rows survive row filtering.
2. Add \`GROUP BY track\` with \`COUNT(*)\` and \`AVG(xp)\`, then filter groups cleanly via \`HAVING COUNT(*) >= 2\`.
3. Apply \`ORDER BY xp DESC LIMIT 3\` and watch paginated slice extraction.`,
      ar: `### المختبر التفاعلي: تجربة التصفية والربط والترتيب في SQL
اختبر أوامر SQL مباشرة وشاهد تحولات الصفوف خطوة بخطوة داخل **محاكي استعلامات SQL** بالأسفل:

**تجارب مقترحة:**
1. صفِّ البيانات بشرط \`WHERE xp >= 1000\` وتحقق من الصفوف الباقية ومعالجة القيم الفارغة.
2. أضف \`GROUP BY track\` مع دوال \`COUNT(*)\` و\`HAVING\` لملاحظة تقلص الصفوف إلى مجموعات.
3. طبّق \`ORDER BY xp DESC LIMIT 3\` لاستعراض الترتيب وأخذ أعلى 3 نتائج.`
    }
  },
  "sec-sql-pitfalls": {
    content: {
      en: `### SQL Filtering Traps: Three-Valued \`NULL\` Logic & \`SELECT *\` Bloat
Guard every SQL endpoint against these widespread correctness and throughput bugs:
- **Never Compare With \`= NULL\` or \`!= NULL\`**: SQL uses Three-Valued Logic (\`TRUE\`, \`FALSE\`, \`UNKNOWN\`). Comparing anything with \`NULL\` via \`=\` or \`!=\` yields \`UNKNOWN\` - silently matching **zero rows**! Always use \`IS NULL\`, \`IS NOT NULL\`, or \`COALESCE()\`.
- **Unbounded \`SELECT *\` Payloads**: Fetching 25 unused text blobs blocks Covering Index optimizations and swells network serialization -> list exact needed columns cleanly and cap queries with indexed \`LIMIT/OFFSET\` or keyset cursor pagination.`,
      ar: `### أخطاء SQL الشائعة: منطق \`NULL\` الثلاثي وتضخم \`SELECT *\`
احمِ استعلاماتك من هذين الخطأين المتكررين في التطوير الخلفي:
- **الكارثة الصامتة \`= NULL\` أو \`!= NULL\`**: القيم المجهولة في SQL تعطي نتيجة \`UNKNOWN\` مع \`=\` أو \`!=\` فتختفي الصفوف تماماً من الاستعلام! استعمل حصراً \`IS NULL\` و\`IS NOT NULL\` أو \`COALESCE()\`.
- **إرسال \`SELECT *\` دون تحديد**: يسحب أعمدة نصية ثقيلة بلا حاجة ويمنع استغلال الفهارس المغطية (\`Covering Indexes\`)؛ حدّد الأعمدة المطلوبة فقط وأضف \`LIMIT\` للصفحات.`
    }
  },
  "sec-sql-fundamentals-summary": {
    content: {
      en: `### SQL Querying, Filtering & Grouping Mastery Checklist
- **Three-Valued NULL Discipline**: Remember \`NULL\` breaks equal/not-equal checks and gets excluded automatically from \`COUNT(col)\` (unlike \`COUNT(*)\`).
- **Clear Filter Split**: Put per-row conditions inside \`WHERE\` first so indexes prune work early; keep post-aggregation predicates (\`AVG(xp) > 1200\`) strictly inside \`HAVING\`.
- **Explicit Projections & Limits**: Select strictly required columns with stable deterministic \`ORDER BY ..., id\`.

### Live Playground Challenge
Query the seeded \`students\` table ordering descending by \`xp DESC\` cleanly showing strictly \`name, track, xp\` for active learners scoring above \`1100\` XP!`,
      ar: `### خلاصة أساسيات SQL والتصفية والتجميع
- **الانضباط مع \`NULL\`**: استخدم \`IS NULL\` وتذكر أن \`COUNT(col)\` يتجاهل القيم الفارغة بخلاف \`COUNT(*)\`.
- **الفصل بين \`WHERE\` و\`HAVING\`**: تصفية الصفوف قبل التجميع تعظم الاستفادة من الفهارس، وتصفية المجموعات تأتي بعدها.
- **الدقة والترتيب الحتمي**: حدّد الأعمدة المطلوبة وأضف معيار ترتيب ثابتاً عند استخدام \`LIMIT\`.

### التحدي التطبيقي
في محرر SQL بالأسفل، اكتب استعلاماً يعرض \`name, track, xp\` للطلاب فوق \`1100\` مرتبين تنازلياً.`
    }
  },
  "sec-join-code": {
    content: {
      en: `### Avoiding Join Fan-Out Multiplication With Pre-Aggregated CTEs
Study why wrapping sub-aggregations cleanly inside Common Table Expressions (**CTEs**) before joining saves analytics reports from silent corruption:
- **Multiplying Fan-Out Bug**: Suppose User 1 holds **3 Enrollments** and **2 Payments**. Joining \`users JOIN enrollments JOIN payments\` flatly creates \`3 * 2 = 6\` cartesian pairs per user - doubling payment \`SUM()\` three times cleanly without throwing any error!
- **Pre-Aggregate First Pattern**: Group enrollments per user inside CTE #1 and group payments per user inside CTE #2, then \`LEFT JOIN\` both exact 1-row summaries onto \`users\` cleanly!

### Interactive SQL Visualizer Check
Test \`LEFT JOIN\` unmatched \`NULL\` preservation visually inside the **SQL Query Lab** below!`,
      ar: `### تجنب تضاعف القيم في الربط المتعدد باستخدام \`CTEs\`
افهم لماذا يصحح التجميع المسبق داخل تعبيرات \`WITH\` (CTE) أخطاءً محاسبية فادحة في التقارير:
- **فخ تضاعف الصفوف (Fan-Out)**: لو امتلك الطالب 3 اشتراكات ودفع فاتورتين، فإن ربط الجداول الثلاثة مسطحاً ينتج \`3 × 2 = 6\` صفوف، فيُجمع كل مبلغ 3 مرات بالخطأ في \`SUM()\` دون أي رسالة خطأ!
- **النمط السليم**: جمّع الاشتراكات لكل طالب في CTE أول، والفواتير لكل طالب في CTE ثانٍ، ثم اربط الملخصين النهائيين (صف لكل طالب) بجدول المستخدمين!

### نشاط المختبر
جرّب ربط الجداول غير المتطابقة وملاحظة قيم \`NULL\` في **مختبر SQL** بالأسفل.`
    }
  },
  "sec-join-interactive": {
    content: {
      en: `### Guided Lab: Comparing \`INNER JOIN\` vs \`LEFT JOIN\` Null Preservation
Experiment interactively with multi-table matching rules inside the **SQL Query Visualizer** below:

**Experiments to Run:**
1. Inspect an **\`INNER JOIN\`** between \`courses\` and \`enrollments\`: notice brand-new courses holding zero enrollments disappear completely from results!
2. Switch cleanly to **\`LEFT JOIN\`**: observe courses with 0 learners stay intact (\`enrollment\` columns fill cleanly with \`NULL\`).
3. Trace why \`COUNT(e.id)\` outputs \`0\` on empty courses while \`COUNT(*)\` prints \`1\`!`,
      ar: `### المختبر التفاعلي: مقارنة \`INNER JOIN\` و \`LEFT JOIN\` وحفظ \`NULL\`
اختبر سلوك الربط المختلف بين الجداول داخل **محاكي استعلامات SQL** بالأسفل:

**تجارب مقترحة:**
1. نفّذ **\`INNER JOIN\`** بين المقررات والتسجيلات ولاحظ اختفاء المقررات الجديدة التي لم يسجل بها طلاب بعد!
2. بدّل إلى **\`LEFT JOIN\`** لمشاهدة بقاء جميع المقررات مع تعبئة أعمدة التسجيل الغائبة بـ \`NULL\`.
3. راقب فرق احتساب المجموع عبر \`COUNT(e.id)\` (يعطي \`0\`) مقابل \`COUNT(*)\` (يعطي \`1\`) للصفات الفارغة.`
    }
  },
  "sec-join-pitfalls": {
    content: {
      en: `### Critical SQL Join Bugs: Left-to-Inner Conversion & Missing \`NOT IN\` Nulls
Guard analytics and API reports against three subtle join errors:
- **Accidentally Killing a \`LEFT JOIN\` Inside \`WHERE\`**: Putting \`WHERE r.status = 'Active'\` on the optional right table immediately discards all \`NULL\` unmatched rows (\`NULL = 'Active'\` isn't true!), silently converting your \`LEFT JOIN\` back into an \`INNER JOIN\`! Move right-table conditions cleanly into the **\`ON\`** clause!
- **Cartesian Cross Explosions**: Omitting/botching an \`ON\` predicate multiplies \`N * M\` rows silently.
- **\`NOT IN\` + \`NULL\` Trap**: If a subquery inside \`NOT IN (SELECT ...)\` returns even *one single NULL*, the whole expression yields UNKNOWN and returns **zero rows**! Favor \`NOT EXISTS\`!`,
      ar: `### فخاخ الربط والـ \`NOT IN\` في SQL
احذر هذه الأخطاء الدقيقة التي تعطل دقة التقارير دون إنذار:
- **تخريب \`LEFT JOIN\` بوضع شرط الجدول الأيمن في \`WHERE\`**: كتابة \`WHERE r.status = 'Active'\` تطرد الصفوف التي لا تملك مطابقاً (\`NULL\`) فتحول الربط صامتاً إلى \`INNER JOIN\`! ضع شروط الفلترة الاختيارية للجدول الأيمن داخل شرط \`ON\`.
- **الضرب الديكارتي**: نسيان شرط الربط \`ON\` ينتج \`N × M\` صفاً ويرهق الخادم.
- **فخ \`NOT IN\` مع \`NULL\`**: وجود قيمة \`NULL\` واحدة في نتيجة الاستعلام الفرعي يُفشل كامل \`NOT IN\` فلا يرجع أي صف! استخدم \`NOT EXISTS\` دائماً كخيار آمن.`
    }
  },
  "sec-sql-joins-aggregations-summary": {
    content: {
      en: `### SQL Joins, Subqueries & Set Operations Mastery Checklist
- **Preserve Unmatched Left Entities**: Use \`LEFT JOIN\` when listing items even if zero children exist, placing optional match rules inside \`ON\` and counting strictly \`COUNT(child.id)\` rather than \`COUNT(*)\`.
- **Safe Anti-Joins & Deduplication**: Prefer \`NOT EXISTS\` over nullable \`NOT IN\`, and favor faster \`UNION ALL\` whenever disjoint query streams need zero expensive sort-dedup.
- **Window Analytics (\`OVER (...)\`)**: Compute rankings, running totals, and moving averages cleanly without collapsing individual rows.

### Verification Drill
Explain clearly why \`COUNT(e.id)\` gives \`0\` for empty courses in a \`LEFT JOIN\` while \`COUNT(*)\` mistakenly yields \`1\`.`,
      ar: `### خلاصة ربط الجداول والاستعلامات الفرعية والدوال التحليلية
- **حفظ العناصر بلا مطابق**: استعمل \`LEFT JOIN\`، وضع قيود التطابق في \`ON\`، واعدد باستخدام \`COUNT(child.id)\` لتحصل على \`0\` بدلاً من \`1\`.
- **تجنب المخاطر الخفية**: فضّل \`NOT EXISTS\` على \`NOT IN\`، و\`UNION ALL\` السريع على \`UNION\` متى غابت التكرارات.
- **دوال النافذة (\`OVER\`)**: تحسب الترتيب والمجاميع المتراكمة دون دمج الصفوف وفقدان التفاصيل.

### تمرين التحقق
وضح سبب إعطاء \`COUNT(e.id)\` صفراً للدورات الفارغة مقابل إعطاء \`COUNT(*)\` للرقم \`1\`.`
    }
  },
  "sec-unit-db-normalization-foundations-viz": {
    content: {
      en: `### Guided Lab: Inspecting Normalized Tables & Foreign-Key Integrity
Explore normalized multi-table structures directly inside the **SQL Query Visualizer** below before refactoring unnormalized schemas:

**Experiments to Run:**
1. Inspect how splitting \`students\`, \`courses\`, and \`enrollments\` eliminates duplicate course titles across thousands of student enrollment rows cleanly!
2. Run a \`JOIN\` reconstructing clean flat reports dynamically out of 3NF/BCNF normalized source tables without risking update anomalies.
3. Observe how primary/foreign key uniqueness enforces 1:N and M:N constraints reliably.`,
      ar: `### المختبر التفاعلي: فحص الجداول المطبّعة واستعادة التقارير عبر الربط
تفاعل مع الجداول المقسمة بـ 3NF داخل **محاكي SQL** بالأسفل لتشاهد التكامل العلائقي عملياً:

**تجارب مقترحة:**
1. لاحظ كيف يمنع فصل \`courses\` و\`students\` عن جدول التسجيل \`enrollments\` تكرار أسماء الدورات وعناوينها عبر آلاف الصفوف.
2. نفّذ استعلام \`JOIN\` لإعادة بناء التقرير الموحد لحظياً بدقة وبلا شذوذ تعديل.
3. راقب ارتباط المفاتيح الأساسية والأجنبية في علاقات \`1:N\` و\`M:N\`.`
    }
  },
  "sec-norm-code": {
    content: {
      en: `### Eliminating Update, Insert & Delete Anomalies via 3NF Splitting
Trace how extracting transitive non-key dependencies protects real operational tables:
- **Before (2NF with Update Anomaly)**: Storing \`(emp_id, dept_id, dept_name, dept_budget)\` in one \`employees\` table repeats \`dept_name\` on 5,000 rows! Renaming the department modifies 5,000 rows (risking split spellings!), and firing the last employee deletes the entire department budget (**Delete Anomaly**)!
- **After (Clean 3NF Split)**: Storing \`departments(id, name, budget)\` separately means renaming a department edits **1 single atomic row** cleanly while FK links keep everything consistent!

### Live Playground Verification
Inspect normalized relational joins across our seeded schema inside the SQL playground.`,
      ar: `### إزالة شذوذ التحديث والحذف عبر تقسيم الجداول إلى \`3NF\`
تتبّع أثر فصل الاعتمادية المتعدية عن جدول الموظفين:
- **قبل التطبيع (شذوذ ثلاثي)**: حفظ اسم وميزانية القسم مكرراً في صف كل موظف يضطرك لتعديل 5,000 صف عند تغيير اسم القسم، كما أن استقالة آخر موظف تحذف بيانات القسم كله (شذوذ حذف)!
- **بعد التطبيع للثالث (3NF)**: فصل جدول \`departments\` يحفظ سطراً وحيداً للقسم ويتيح تعديل اسمه في صف واحد دون أي تعارض أو فقدان بيانات.

### تجربة عملية
اختبر استعلامات الربط الآمنة بين الجداول المطبعة في المحرر التجريبي.`
    }
  },
  "sec-norm-pitfalls": {
    content: {
      en: `### Normalization Traps: Rewriting History vs Over-Splitting Tiny Fields
Balance pure academic normalization with sharp production engineering judgment:
- **Missing Historical Snapshots (Fatal Financial Bug!)**: Invoices and subscription receipts MUST store immutable columns like \`price_at_purchase\` directly inside \`order_items\`! If receipts purely FK-joined \`products.current_price\`, raising product pricing next month would **retroactively corrupt every historical customer receipt cleanly!**
- **Over-Normalizing Atomic Attributes**: Don't split tiny stable objects like shipping postal codes across 5 redundant lookup tables unless analytic queries require cross-entity independence!
- Keep OLTP writes 3NF/BCNF; denormalize intentionally *only* for measured read bottlenecks or immutable logs.`,
      ar: `### موازنات التصميم الواقعي: حفظ اللقطات التاريخية وتجنب التفتيت المفرط
اجمع بين انضباط التطبيع والواقعية الإنتاجية عبر قاعدتين ذهبيتين:
- **حماية فواتير الماضي (Historical Snapshot)**: يجب أن يحفظ جدول بنود الطلب السعر لحظة الشراء (\`price_at_purchase\`) مباشرة! الاعتماد بالربط فقط على \`products.current_price\` سيغيّر قيم فواتير السنة الماضية بمجرد رفع الأسعار مستقبلاً!
- **عدم الإفراط في تفتيت الكائنات الصغيرة**: تجنب فصل كل حقل عنوان بسيط في 5 جداول متفرقة ما لم تتطلب التقارير أو تشارك المراجع ذلك.`
    }
  },
  "sec-norm-summary": {
    content: {
      en: `### Normalization vs Controlled Denormalization Summary
- **Golden Normal Forms Rule**: Remember **"The Key (\`1NF\`), the Whole Key (\`2NF\` - no partial composite-key dependencies), and Nothing But the Key (\`3NF\` - no non-key -> non-key transitive chains)"!**
- **Default to 3NF/BCNF on Write Workloads (OLTP)**: Guarantees clean data consistency with zero sync bugs or duplicate writes.
- **Controlled Denormalization**: Use indexed Materialized Views, Redis cache snapshots, or historical invoice columns strictly where proven bottlenecks or audit immutability require them.

### Schema Refactor Exercise
Decompose \`OrderSheet(order_id, customer_email, customer_city, item_id, item_name, qty)\` into clean normalized 3NF tables with exact PK/FK annotations.`,
      ar: `### خلاصة التسوية مقابل فك التسوية المدروس
- **القاعدة الذهبية للأشكال الثلاثة**: الذرية (**1NF**)، الاعتماد على كامل المفتاح المركب (**2NF**)، ثم الاعتماد على المفتاح الأساسي فقط بلا سلاسل غير مفتاحية (**3NF**).
- **الأصل لجداول العمليات**: التزم بـ 3NF/BCNF لحماية الكتابة من التعارض والشذوذ.
- **فك التسوية الواعي**: يُلجأ إليه فقط في لقطات الأسعار التاريخية أو تقارير القراءة المجمعة مسبقاً (\`Materialized Views\`).

### تمرين تطبيع
فكّك الجدول \`OrderSheet(order_id, customer_email, customer_city, item_id, item_name, qty)\` إلى جداول 3NF نظيفة.`
    }
  },
  "sec-unit-db-indexing-foundations-viz": {
    content: {
      en: `### Guided Lab: Comparing Indexed Searches vs Sequential Scans
Use the **SQL Query Visualizer** below to explore query filtering cost patterns across structured tables:

**Experiments to Run:**
1. Contrast filtering by primary key / indexed equality (\`WHERE id = 3\`) against full sequential row scans across unindexed text criteria.
2. Observe how ordering (\`ORDER BY\`) and composite prefix filtering leverage B+Tree physical ordering cleanly without re-sorting millions of rows on disk!
3. Connect \`EXPLAIN ANALYZE\` index selectivity concepts to interactive query output rows.`,
      ar: `### المختبر التفاعلي: مقارنة البحث المفهرس بالمسح التسلسلي الشامل
استخدم **محاكي SQL** بالأسفل لتجربة أثر شروط البحث والترتيب على كفاءة الوصول للبيانات:

**تجارب مقترحة:**
1. قارن البحث المباشر على عمود مفهرس (\`WHERE id = 3\`) مع فحص صفوف نصية غير مفهرسة تتطلب مسحاً متسلسلاً كاملاً.
2. راقب دور \`ORDER BY\` على الأعمدة المفهرسة في شجرة B+Tree لتفادي إعادة الفرز الثقيلة في الذاكرة.
3. اربط انتقائية الفلتر (Selectivity) بمفهوم \`EXPLAIN ANALYZE\`.`
    }
  },
  "sec-index-code": {
    content: {
      en: `### Making \`WHERE\` Predicates **SARGable** (Search ARGument-able)
Look closely at why one small syntax tweak shifts query latency from **4,000 ms (Seq Scan) down to 2 ms (Index Range Scan)**:
- **Broken Non-SARGable Filter**: Writing \`WHERE YEAR(created_at) = 2026\` or \`WHERE price * 1.1 > 100\` forces Postgres to run that function across **every single table row** because values aren't pre-indexed as \`YEAR(...)\`!
- **Clean SARGable Rewrite**: Keep indexed column **naked on the left**: \`WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'\` (and \`price > 100 / 1.1\`), letting B+Tree jump straight to the exact range bounds cleanly!

### Interactive Lab Task
Test range boundaries and selective equality queries inside the SQL playground.`,
      ar: `### كتابة شروط استعلام صديقة للفهرس (\`SARGable\`)
تأمّل لماذا ينقل تغيير صيغة صغيرة الاستعلام من **مسح شامل بطيء (4 ثوانٍ) إلى بحث فهرس خاطف (2 مللي ثانية)**:
- **الصيغة المعطِّلة للفهرس**: تغليف العمود بدالة مثل \`WHERE YEAR(created_at) = 2026\` أو ضربه في معادلة يجبر القاعدة على حساب الدالة لكل صف في الجدول ومتابعة المسح الشامل!
- **إعادة الصياغة السليمة**: اترك العمود المفهرس مجرداً في الطرف الأيسر عبر مقارنة نطاق صريحة \`created_at >= '2026-01-01' AND created_at < '2027-01-01'\` فتقفز شجرة B+Tree للبداية فوراً!`
    }
  },
  "sec-index-pitfalls": {
    content: {
      en: `### Indexing Pitfalls: Write Amplification & Broken Prefix Searches
Resist the naive impulse to index every column indiscriminately; evaluate three real-world traps:
- **Write Amplification Cost**: Every extra B-Tree index forces EVERY \`INSERT\`, \`UPDATE\`, and \`DELETE\` to update multiple tree pages, lock buffers, and write larger WAL logs! Over-indexed write-heavy log tables crawl cleanly down.
- **Composite Index Leftmost Prefix Order**: An index on \`(tenant_id, created_at)\` speeds queries on \`tenant_id\` alone OR \`(tenant_id AND created_at)\`, yet CANNOT accelerate \`WHERE created_at = ...\` alone! Put equality filters ahead of range filters!
- **Leading Wildcards (\`LIKE '%gmail'\`)**: Break sorted B-Tree prefix scans; switch cleanly to PostgreSQL GIN \`pg_trgm\` trigram or Full-Text Search indexes!`,
      ar: `### أخطاء شائعة في الفهارس: إبطاء الكتابة وكسر البادئة
وازن دائماً بين تسريع القراءة وتكلفة صيانة الفهارس عند التعديل:
- **تضخم الكتابة (Write Amplification)**: كل فهرس إضافي يلزم القاعدة بتحديث شجرته مع كل \`INSERT\` و\`UPDATE\` و\`DELETE\` ويستهلك ذاكرة RAM إضافية!
- **قاعدة البادئة اليسرى في الفهرس المركب**: فهرس \`(tenant_id, created_at)\` يخدم البحث بـ \`tenant_id\` وحده أو معاً، لكنه يعجز عن تسريع البحث بـ \`created_at\` منفرداً! قدّم أعمدة المساواة على أعمدة النطاق.
- **البادئة المجهولة \`LIKE '%text'\`**: تعطل B-Tree المعتمدة على بداية النص وتستدعي فهارس \`pg_trgm\` أو البحث النصي الكامل.`
    }
  },
  "sec-db-indexing-foundations-summary": {
    content: {
      en: `### B-Tree Indexes & Query Optimization Mastery Checklist
- **Why B+Trees Dominate**: Shallow multi-way disk pages (~3-4 disk block hops cover **100M+ rows**!) and ordered leaf doubly-linked pointers serve both \`=\` exact matches AND \`BETWEEN / ORDER BY\` ranges fast.
- **Verify Plans empirically**: Always inspect \`EXPLAIN ANALYZE\` checking real \`actual rows\` vs planner estimates rather than guessing index usage blindly.
- **Keep Conditions Naked & SARGable**: Normalize email case upfront or add expression indexes cleanly rather than wrapping query filters blindly.

### Optimization Challenge
Given slow query \`SELECT * FROM logs WHERE LOWER(username) = 'ahmed'\`, propose two production fixes (expression index \`ON (LOWER(username))\` vs storing normalized lowercase \`username\` cleanly).`,
      ar: `### خلاصة الفهارس وتحسين استعلامات SQL
- **قوة B+Tree**: عمق ضئيل (3-4 مستويات تكفي لمئات الملايين من الصفوف!) مع أوراق مترابطة تسرّع المساواة والنطاق والفرز معاً.
- **القياس قبل التخمين**: اعتمد \`EXPLAIN ANALYZE\` لفحص مسار التنفيذ الفعلي ووقت الإدخال والإخراج.
- **حماية الفهارس**: اترك الأعمدة مجردة في \`WHERE\` واستخدم الفهارس التعبيرية عند الضرورة.

### تمرين التحسين
اقترح حلين عمليين لتسريع \`WHERE LOWER(username) = 'ahmed'\` (فهرس تعبيري مقابل تخزين موحد الحالة).`
    }
  },
  "sec-acid-code": {
    content: {
      en: `### Auditing Atomic Ledger Transfers Under Concurrency
Examine why naive application-level \`SELECT balance -> check >= amount -> UPDATE\` breaks catastrophically under concurrent double-spend clicks:
- **Lost-Update / Race Condition Risk**: Two parallel HTTP transfer calls both read \`balance = 100\` before either saves, letting a user withdraw \`$160\` out of \`$100\`!
- **Atomic Safe Pattern**: Wrap debit, credit, and audit ledger insertion inside a single \`BEGIN ... COMMIT\` transaction using **\`SELECT ... FOR UPDATE\` row locking** OR **atomic conditional \`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1\`** (checking affected row count === 1)!

### Isolation Verification Task
Contrast how **Read Committed**, **Repeatable Read**, and **Serializable** isolate parallel transaction interleavings cleanly!`,
      ar: `### تدقيق معاملات التحويل المالي الذرية تحت التزامن
تأمّل لماذا ينهار الكود البسيط "اقرأ الرصيد ثم تحقق ثم اطرح" عندما يضغط المستخدم زر التحويل مرتين في الثانية نفسها:
- **خطر السحب المزدوج (Race Condition)**: قد يقرأ الخيطان الرصيد \`100\` معاً قبل التحديث فيسمحان بسحب مبلغين مجموعهما \`160\`!
- **الحل الذري المضمون**: إما قفل الصف صراحة داخل المعاملة بـ \`SELECT ... FOR UPDATE\`، أو تنفيذ التحديث الشرطي الذري \`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1\` والتأكد من تعديل صف واحد مع إثبات قيد السجل داخل \`BEGIN ... COMMIT\`.`
    }
  },
  "sec-db-acid-transactions-summary": {
    content: {
      en: `### ACID Guarantees, Isolation Levels & MVCC Checklist
- **Atomicity & Durability**: Write-Ahead Logging (**WAL**) guarantees all-or-nothing rollback on crashes AND durable persistence once \`COMMIT\` ACKs!
- **Isolation Tradeoffs**: **Read Committed** guards Dirty Reads; **Repeatable Read** snapshots prevent Non-Repeatable Reads (and Phantoms cleanly in Postgres MVCC!); **Serializable (SSI)** closes Write Skew edge races!
- **MVCC Speed Magic**: Readers inspect consistent prior row snapshots rather than acquiring locks blocking concurrent writers.

### Concurrency Mastery Drill
Contrast **Dirty Read**, **Non-Repeatable Read**, **Phantom Read**, and **Write Skew**, specifying which exact lock/isolation mechanism stops each anomaly cleanly!`,
      ar: `### خلاصة معاملات ACID ومستويات العزل وMVCC
- **الذرية والديمومة**: يضمن السجل المسبق للكتابة (**WAL**) تنفيذ كل خطوات المعاملة أو التراجع عنها جميعاً وبقاء البيانات المؤكدة رغم الأعطال.
- **مستويات العزل**: يمنع \`Read Committed\` القراءات غير المؤكدة؛ و\`Repeatable Read\` يحمي استقرار القراءة واللقطة؛ و\`Serializable\` يغلق انحراف الكتابة (\`Write Skew\`).
- **ميزة MVCC**: القراء لا ينتظرون الكاتبين والعكس بفضل الاحتفاظ بنسخ لقطات زمنية نظيفة.

### تمرين التزامن
قارن القراءة المتسخة وغير المتكررة والشبح وانحراف الكتابة، وحدد مستوى العزل المناسب لكل منها.`
    }
  },
  "sec-sess-acd-mvcc-locking-recap": {
    content: {
      en: `### Synthesis & Check: MVCC Snapshots, Row Locks & DB Deadlocks
Verify confidence across these four database concurrency internals prior to the Session Check:
1. **Snapshot Isolation (MVCC)**: Transactions see consistent row versions stamped strictly before transaction snapshot start, eliminating reader-writer lock contention cleanly.
2. **Tuple Bloat & Vacuum**: Because updates append fresh row versions rather than overwriting in-place, background **Autovacuum** reclaims dead old versions safely once no active transaction still references them.
3. **Lock-Order Deadlocks**: Always lock rows in deterministic ascending primary-key order (\`min(idA, idB)\` first!) so competing transactions never form wait-for cycles!
4. **Keep Transactions Tiny**: Never fire slow external HTTP webhooks *while holding active SQL row locks* - commit first or commit to an Outbox row!`,
      ar: `### مراجعة وتثبيت: لقطات MVCC وأقفال الصفوف والجمود
راجع هذه القواعد الأربع الأساسية قبل بدء اختبار الجلسة:
1. **عزل اللقطات MVCC**: يرى القارئ نسخة مستقرة وقت بدء معاملته دون تعطيل عمليات الكتابة الجارية.
2. **تنظيف النسخ الميتة (Autovacuum)**: لأن التعديل ينشئ نسخة صف جديدة، ينظف الخادم النسخ القديمة بمجرد انتهاء آخر معاملة تراها.
3. **كسر جمود القاعدة**: قفْل الصفوف بترتيب تصاعدي ثابت للمفتاح الأساسي (\`id\`) يمنع دورات الانتظار المميتة.
4. **قِصر المعاملات**: إياك أن تجري اتصال شبكة HTTP خارجياً وأنت ممسك بأقفال قاعدة البيانات.`
    }
  },
  "sec-unit-os-processes-threads-viz": {
    content: {
      en: `### Guided Lab: Process Context Switches & Thread Interleavings
Use the **OS Scheduler Visualizer** below to witness how OS dispatchers multiplex CPU cores across competing execution contexts:

**Experiments to Run:**
1. Watch preemptive time-slicing alternate between distinct runnable jobs in Gantt timelines - demonstrating why unsynchronized access across shared memory breaks mid-step!
2. Contrast heavy process switches (requiring separate Virtual Page Table + TLB flushes) with lightweight intra-process Thread sharing common heap allocations.
3. Observe Ready vs Running vs Blocked waiting states directly.`,
      ar: `### المختبر التفاعلي: تبديل السياق وتداخل العمليات والخيوط
شغّل **محاكي مجدول نظام التشغيل** بالأسفل لتشاهد آلية مشاركة أنوية المعالج عملياً:

**تجارب مقترحة:**
1. راقب مقاطعة المهام وتبديل السياق الاستباقي على مخطط جانت لتدرك خطورة التعديل المشترك دون أقفال حماية.
2. قارن كلفة تبديل عملية كاملة (بجدول صفحات منفصل) مع خيط خفيف يتشارك مساحة الكومة داخل نفس العملية.
3. تتبّع انتقال المهام بين حالات الجاهز والتنفيذ والانتظار.`
    }
  },
  "sec-proc-code": {
    content: {
      en: `### Auditing Deadlock-Free Scoped Mutexes (\`std::scoped_lock\`)
Examine two life-saving C++ concurrency safeguards unified inside \`std::scoped_lock(m1, m2)\`:
- **Simultaneous Deadlock-Free Ordering**: Classic \`m1.lock(); m2.lock();\` deadlocks immediately against another thread calling \`m2.lock(); m1.lock();\`. \`std::scoped_lock\` uses a standardized deadlock-avoidance lock algorithm acquiring *both* locks safely regardless of pass order!
- **Exception & Early-Return RAII Cleanup**: Just like smart pointers guard RAM, scoped lock wrappers release mutexes cleanly on scope exit - making forgotten \`.unlock()\` permanent hangs strictly impossible!

### Concurrency Drill
Trace what happens if you revert from \`scoped_lock\` back to unordered naked mutex calls on parallel transfers.`,
      ar: `### تدقيق الأقفال المحمية من الجمود عبر \`std::scoped_lock\`
تأمّل فائدتين مزدوجتين يمنحهما استخدام أقفال النطاق الحديثة في C++:
- **حل تضارب ترتيب القفلين**: حجز \`(m1, m2)\` معاً داخل \`std::scoped_lock(m1, m2)\` يمنع دورة الانتظار المميتة AB-BA أياً كان ترتيب تمرير الأقفال!
- **التحرير الحتمي عند الخروج (RAII)**: يتحرر القفل تلقائياً فور انتهاء الكتلة سواء بالوصول لنهايتها أو عند \`return\` مبكر أو استثناء، فلا تُترك الأقفال مغلقة للأبد أبداً!`
    }
  }
};
