export const SECTION_ENRICHMENTS_PART3: Record<string, { content: { en: string; ar: string } }> = {
  "sec-proc-pitfalls": {
    content: {
      en: `### Critical Concurrency Bugs: Lost Updates & Lock-Order Deadlocks
Spot the silent hardware race and deadlock hazards hiding inside multithreaded code:
- **\`counter++\` Is NOT Atomic**: Even one line compiles cleanly into three separate CPU instructions: \`LOAD\` from RAM -> \`ADD 1\` in register -> \`STORE\` back! Two threads interleaved between \`LOAD\` and \`STORE\` overwrite one increment permanently! Wrap increments inside \`std::atomic<int>\` or a \`mutex\`.
- **Inconsistent Lock Ordering (Deadlock)**: Acquiring \`(mutexA, mutexB)\` in Thread 1 while Thread 2 grabs \`(mutexB, mutexA)\` stalls production under high concurrency! Enforce deterministic ascending lock order or \`std::scoped_lock\`.
- **Check-Then-Act Without Lock**: Checking \`if (!map.has(k))\` outside locks lets duplicate initialization overwrite entries cleanly.`,
      ar: `### أخطاء التزامن الخطيرة: التحديث المفقود وعكس ترتيب الأقفال
تعرّف على فخين يوقعان البرامج المتزامنة في أعطال متقطعة عسيرة الفهم:
- **وهم ذرية \`counter++\`**: العبارة الواحدة تتحول في المعالج لثلاث خطوات (قراءة -> جمع -> كتابة). تداخل خيطين يقرأ كلاهما نفس القيمة يضيع إحدى الزيادات! استعمل \`std::atomic\` أو \`Mutex\`.
- **تقاطع ترتيب الأقفال (Deadlock)**: أخذ \`(A, B)\` في خيط و\`(B, A)\` في آخر يصنع دائرة انتظار أبدية عند التحميل العالي؛ وحد الترتيب أو استخدم \`scoped_lock\`.
- **الفحص ثم الكتابة خارج القفل**: اختبارات الوجود والتهيئة المشتركة يجب أن تقع كلها داخل نفس القفل.`
    }
  },
  "sec-os-processes-threads-summary": {
    content: {
      en: `### Processes, Threads, Sync & Deadlocks Mastery Checklist
- **Isolation vs Sharing**: Separate processes carry private virtual address tables and crash containment (\`fork()/wait()\` cleanly preventing zombies); intra-process threads share fast Heap/Globals with private Stacks/Registers requiring synchronization.
- **Sync Primitives**: Use Mutexes + RAII lock guards for ownership, Semaphores for signaling/permits, and \`while (!cond)\` Condition Variables defending spurious wakeups.
- **Deadlock Defense**: Eliminate Coffman's 4 conditions cleanly (usually Circular Wait via ordered locks).

### Coffman Deadlock Drill
Trace all 4 Coffman prerequisites (\`Mutual Exclusion\`, \`Hold and Wait\`, \`No Preemption\`, \`Circular Wait\`) on a dual-account transfer and fix Circular Wait cleanly in code!`,
      ar: `### خلاصة العمليات والخيوط والتزامن والجمود
- **العزل مقابل المشاركة**: تمنح العملية فضاء عناوين مستقلاً وحماية من انهيار الجيران، بينما تتشارك الخيوط الكومة وتنخفض تكلفة تبديلها مع حاجتها الماسة للتزامن.
- **أدوات الحماية**: الأقفال المحمية بـ RAII للملكية، السيمافور للعد والإشارات، وحلقة \`while\` مع متغيرات الحالة ضد الاستيقاظ الكاذب.
- **منع الجمود**: يكفي كسر أحد شروط كوفمان الأربعة، وغالباً شرط الانتظار الدائري.

### تمرين كوفمان
طبّق الشروط الأربعة على التحويل بين حسابين بنكيين ثم اكسرها بترتيب الأقفال تصاعدياً.`
    }
  },
  "sec-os-sched-fund-pitfalls": {
    content: {
      en: `### Common CPU Scheduling Misconceptions & Quantized Costs
Avoid two misunderstandings that lead to sluggish desktop OSs or thrashing cloud hosts:
- **Assuming Cooperative (Non-Preemptive) Multitasking Suffices**: Relying politely on programs yielding CPU control willingly freezes mouse, keyboard, and network threads completely the instant one application enters \`while (true) {}\` or blocks cleanly! Modern kernels mandate timer-driven **preemption**.
- **Ignoring Context-Switch Cost**: Shrinking Round Robin time slices down to 50 microseconds looks maximally responsive on paper yet wastes massive CPU time saving/restoring FPU/Vector registers, flushing pipeline states, and incurring cold L1/L2 cache misses on every swap!`,
      ar: `### مغالطات شائعة في جدولة المعالج وكلفة تبديل السياق
تجنب افتراضين خاطئين يُربكان تصميم أنظمة الجدولة:
- **وهم الجدولة التعاونية (غير الاستباقية)**: الاعتماد على تنازل البرامج طوعاً عن المعالج يعني تجمد النظام والشاشة بأكملها فور دخول أي برنامج في حلقة لا نهائية! لا غنى للأنظمة الحديثة عن المقاطعات الزمنية الاستباقية.
- **إغفال تكلفة تبديل السياق**: تصغير الشريحة الزمنية إلى عشرات الميكروثواني يزيد التبديل لدرجة يضيع معها معظم زمن المعالج في حفظ السجلات وبرودة ذاكرة الكاش L1/L2.`
    }
  },
  "sec-os-sched-crit-example": {
    content: {
      en: `### Worked Gantt Timeline Calculation With Non-Zero Arrival Times
Follow every subtraction cleanly so non-zero arrival times and mid-run preemptions never skew your metrics:
- Suppose \`P1\` arrives at **\`t = 2\`** needing \`Burst = 6 ms\`. Scheduler starts \`P1\` first at \`t = 4\`, pauses at \`t = 6\`, resumes at \`t = 10\`, and completes at \`t = 14\`.
- **Response Time** = \`FirstRun - Arrival\` = \`4 - 2 = 2 ms\` (strictly first CPU touch!).
- **Turnaround Time** = \`Completion - Arrival\` = \`14 - 2 = 12 ms\` (wall-clock total stay in system).
- **Waiting Time** = \`Turnaround - TotalBurst\` = \`12 - 6 = 6 ms\` (automatically capturing BOTH initial wait \`[2..4]\` + preempted pause \`[6..10]\` cleanly!).`,
      ar: `### حساب أزمنة الجدولة بدقة عندما يختلف وقت الوصول عن الصفر
تتبّع المعادلات بدقة لتجنب أخطاء المبتدئين في التوقيت غير الصفري والتوقف المؤقت:
- افترض وصول \`P1\` عند **\`t = 2\`** بزمن تشغيل \`6\`: بدأت عند \`t = 4\`, توقفت عند \`6\`, عادت عند \`10\`, وانتهت عند \`14\`.
- **زمن الاستجابة** = أول تشغيل - الوصول = \`4 - 2 = 2\` (يقيس سرعة التفاعل الأول).
- **زمن الاكتمال** = النهاية - الوصول = \`14 - 2 = 12\`.
- **زمن الانتظار** = الاكتمال - إجمالي مدة العمل = \`12 - 6 = 6\`؛ وهي تجمع تلقائياً انتظار البداية [2..4] وفترة التوقف الوسطية [6..10]!`
    }
  },
  "sec-os-sched-fcfs-viz": {
    content: {
      en: `### Guided Lab: Watching the FCFS Convoy Effect Unfold Live
Launch the **OS Scheduler Visualizer** below and queue asymmetric workloads to witness FCFS unfairness firsthand:

**Experiments to Run:**
1. Enqueue one long CPU-bound task (\`Burst = 12\`) at \`t = 0\` immediately followed by three tiny interactive jobs (\`Burst = 1\`).
2. Switch mode cleanly to **FCFS** and step execution: notice tiny jobs stall hopelessly at high Average Waiting Time despite needing 1 millisecond!
3. Switch the exact same queue to **SRTF / RR** observing dramatic latency drop!`,
      ar: `### المختبر التفاعلي: معاينة أثر القافلة (Convoy Effect) في \`FCFS\`
استخدم **محاكي جدولة نظام التشغيل** بالأسفل لتجربة التفاوت بين المهام الطويلة والقصيرة:

**تجارب مقترحة:**
1. أدرج مهمة طويلة (\`Burst = 12\`) أولاً تليها ثلاث مهام تفاعلية قصيرة (\`Burst = 1\`).
2. شغّل **FCFS** وشاهد ارتفاع متوسط الانتظار بشكل حاد بسبب انحباس المهام السريعة خلف المهمة الضخمة.
3. بدّل نفس المدخلات إلى **SRTF** أو **Round Robin** لملاحظة انخفاض زمن الاستجابة فوراً.`
    }
  },
  "sec-os-sched-sjf-code": {
    content: {
      en: `### Tracing Non-Preemptive SJF Sorting & Ready-Pool Selection
Notice why sorting globally by burst time alone once at \`t = 0\` fails whenever jobs trickle in dynamically at varied \`arrival\` moments:
- **Ready Queue Filtering**: At current clock \`time\`, filter strictly jobs satisfying \`job.arrival <= time\` (\`ready\` pool), pick minimum \`burst\` cleanly, advance \`time += job.burst\`, and accumulate \`wait = finish - job.arrival - job.burst\`.
- **Idle Gap Check**: If zero jobs have arrived by current \`time\`, advance the clock cleanly straight to the earliest future \`arrival\` instead of looping forever!

### Trace Challenge
Trace how switching to preemptive **SRTF** interrupts a long running job mid-execution if a tiny \`1ms\` job arrives later cleanly.`,
      ar: `### تتبّع محاكاة \`SJF\` غير الاستباقي والتعامل مع أوقات الوصول
انتبه إلى خطأ شائع في برمجة محاكي SJF عند اختلاف أوقات الوصول:
- **الاختيار من المهام الجاهزة فقط**: عند الزمن الحالي \`t\` نختار أقصر مهمة وصلت فعلاً (\`arrival <= t\`)، وليس أقصر مهمة في القائمة كلها!
- **معالجة الفجوات الزمنية**: إذا لم تصل أي مهمة بحلول \`t\` نقفز بساعة المحاكاة لأقرب وقت وصول قادم بدل الدخول في حلقة فارغة.
- قارن حساب \`wait = finish - arrival - burst\` بالنتائج النظرية في المخطط.`
    }
  },
  "sec-os-sched-prio-pitfalls": {
    content: {
      en: `### Critical Real-Time Priority Traps: Starvation & Priority Inversion
Explore why naive static priority numbers caused real spacecraft failures (**Mars Pathfinder** watchdog crash!):
- **Starvation**: Low-priority background tasks stay blocked indefinitely under steady streams of medium/high jobs unless **Aging** slowly promotes waiting thread priority over time!
- **Priority Inversion Disaster**: Low-priority thread \`L\` locks shared telemetry Mutex -> medium-priority thread \`M\` preempts \`L\` endlessly -> High-priority urgent bus task \`H\` stalls waiting on \`L\`'s lock, triggering crash! Cure cleanly with **Priority Inheritance Protocol** (temporarily elevating \`L\` cleanly to \`H\`'s level until lock release!).`,
      ar: `### فخاخ الأولويات في الأنظمة الحقيقية: الحرمان وانقلاب الأولويات
افهم الخطأين اللذين يعطلان الجدولة القائمة على الأولوية الثابتة (كما حدث في مركبة المريخ Mars Pathfinder!):
- **المجاعة (Starvation)**: تظل المهام منخفضة الأولوية منتظرة للأبد ما لم نرفع أولويتها تدريجياً مع طول الانتظار (**التعتيق / Aging**).
- **انقلاب الأولويات (Priority Inversion)**: يأخذ خيط منخفض \`L\` قفلاً، فيقاطعه خيط متوسط \`M\`، فيتعطل خيط حرج \`H\` بانتظار قفل \`L\`! الحل هو **وراثة الأولوية**: يرفع النظام أولوية \`L\` مؤقتاً إلى مستوى \`H\` حتى يفرج عن القفل بسرعة.`
    }
  },
  "sec-os-sched-rr-interactive": {
    content: {
      en: `### Guided Lab: Tuning Time Quantum \`q\` Inside Round Robin
Benchmark latency vs switching waste interactively using the **OS Scheduler Visualizer** below:

**Experiments to Run:**
1. Enter mixed short (\`2\`) and heavy (\`10\`) burst processes and test tiny slice **\`q = 1\`**: count rapidly exploding **Context Switch bars**!
2. Shift cleanly to balanced **\`q = 4\`**: notice rapid interactive response stays sharp while switches shrink drastically.
3. Push **\`q = 12\`**: watch Round Robin silently collapse back into basic **FCFS** behavior!`,
      ar: `### المختبر التفاعلي: ضبط الشريحة الزمنية \`q\` في Round Robin
اختبر أثر حجم الشريحة الزمنية عملياً داخل **محاكي جدولة نظام التشغيل** بالأسفل:

**تجارب مقترحة:**
1. اختبر شريحة دقيقة جداً **\`q = 1\`** وراقب انفجار عدد تبديلات السياق على حساب وقت العمل المفيد.
2. جرّب شريحة متوازنة **\`q = 4\`** لتحافظ على سرعة الاستجابة مع تقليل هدر التبديل.
3. ارفعها إلى **\`q = 12\`** لتشهد تحول الخوارزمية عملياً إلى مجرد طابور **FCFS**!`
    }
  },
  "sec-os-sched-mlq-summary": {
    content: {
      en: `### Why Modern Kernels Combine MLFQ Heuristics & Fair Virtual Runtimes
Understand how real kernels solve SJF's impossible premise without asking developers to declare runtimes ahead of time:
- **MLFQ Empirical Learning**: Every new job starts optimistically at top interactive priority (\`Q_0\`). If it yields frequently for I/O or keyboard events, it remains snappy; if it burns entire CPU quanta repeatedly, MLFQ demotes it down to long-slice batch queues, with periodic **priority boosts** preventing starvation!
- **Linux EEVDF / CFS Evolution**: Tracks exact elapsed virtual execution time (\`vruntime\`), scheduling lagging interactive tasks fairly with deterministic bounded latency cleanly.`,
      ar: `### لماذا تجمع النوى الحديثة أفكار \`MLFQ\` و\`CFS / EEVDF\`؟
لأن النظام لا يعرف مدة كل برنامج مسبقاً، يتعلم سلوكه تلقائياً:
- **التصنيف التجريبي في MLFQ**: تبدأ كل عملية بأعلى أولوية؛ فإذا تنازلت سريعاً للانتظار على القرص والشبكة احتفظت بسرعة استجابة تفاعلية، وإذا استهلكت كامل الشرائح هبطت لطوابير الخلفية الطويلة مع رفع دوري (\`Priority Boost\`) يمنع حرمانها!
- **مجدول لينكس العادل**: يراقب الوقت الافتراضي المستهلك لكل خيط ليمنح المهام التفاعلية القصيرة أولوية استجابة فورية بعدالة عالية.`
    }
  },
  "sec-os-sched-matrix-pitfalls": {
    content: {
      en: `### Exam & Systems Checklist Before Computing Any Scheduling Gantt Chart
Verify these three steps systematically so arithmetic discrepancies never creep in:
1. **Check Arrival Times Strictly at Every Step**: Never launch a short \`1 ms\` task at \`t = 0\` if its \`Arrival Time = 4\`! Draw an explicit vertical availability boundary at every arrival timestamp!
2. **Double-Check Preemptive Resumptions**: In **SRTF** or **RR**, every new arrival can potentially interrupt a running task - compare remaining burst time cleanly on every arrival tick!
3. **Verify Formulas End-to-End**: \`Turnaround = Finish - Arrival\`, and \`Waiting = Turnaround - TotalOriginalBurst\` checks out identically across both contiguous and fragmented runs!`,
      ar: `### قائمة الفحص الذهبية قبل حل أي مخطط جدولة
تحقق من هذه الخطوات الثلاث لتجنب أخطاء الحساب الشائعة في الامتحانات والمحاكاة:
1. **افحص وقت الوصول عند كل لحظة**: لا تبدأ مهمة قصيرة عند الصفر ما لم تكن قد وصلت فعلاً قبل \`t = 0\`.
2. **راقب لحظات المقاطعة في الاستباقية**: في خوارزميتي \`SRTF\` و\`RR\` قارن المتبقي فور وصول مهمة جديدة عند كل نقطة زمنية.
3. **تحقق بالمعادلة الشاملة**: \`الاكتمال = النهاية - الوصول\`، و\`الانتظار = الاكتمال - مدة العمل الأصلية\` تشمل تلقائياً كل فترات التوقف والانتظار.`
    }
  },
  "sec-vm-code": {
    content: {
      en: `### Understanding Virtual Address Paging Math & POSIX Octal Permissions
Inspect how OS kernels translate addresses cleanly and enforce strict file boundaries:
- **4 KB Page Division Arithmetic**: Given \`4096\`-byte (\`2^{12}\`) frames, integer division \`vaddr / 4096\` (right-shift \`vaddr >> 12\`) extracts Page Number indexing the Page Table, while \`vaddr % 4096\` (bitwise \`vaddr & 0xFFF\`) extracts byte offset directly untouched by translation!
- **POSIX Permission Octals (\`chmod\`)**: Three 3-bit octal groups (**User / Group / Others**) summing \`Read(4) + Write(2) + Exec(1)\`: \`chmod 640\` = User RW (\`6\`), Group R (\`4\`), Others None (\`0\`).

### Lab Activity
Run the **Memory & Heap Visualizer** below anchoring Stack/Heap virtual layouts visually!`,
      ar: `### فهم حساب صفحات الذاكرة وترجمة أذونات الملفات \`chmod\`
تتبّع عمليتين أساسيتين في إدارة الذاكرة وحماية نظام الملفات:
- **تقسيم الصفحة بحجم 4 KB**: يمثل \`vaddr >> 12\` رقم الصفحة الافتراضية للبحث في جدول الصفحات، بينما يظل الباقي \`vaddr & 0xFFF\` إزاحة داخل الإطار الفيزيائي بلا تغيير!
- **فهم أرقام \`chmod\` الثلاثية**: الخانات تمثل المالك والمجموعة والبقية بجمع \`قراءة(4) + كتابة(2) + تنفيذ(1)\`: فـ \`640\` تعني المالك يقرأ ويكتب (\`6\`)، المجموعة تقرأ (\`4\`)، وغيرهما ممنوع (\`0\`).

### نشاط المختبر
جرّب فصل Stack عن Heap في **محاكي الذاكرة** بالأسفل.`
    }
  },
  "sec-vm-interactive": {
    content: {
      en: `### Guided Lab: Virtual Stack Frames vs Dynamic Heap Pointers
Experiment interactively with memory separation inside the **Memory & Heap Visualizer** below:

**Experiments to Run:**
1. Click **Allocate Heap** to observe dynamic allocations receiving distinct virtual heap addresses tracked by a Stack reference pointer.
2. Mutate values via **\`*ptr\` dereference** watching modifications reflect cleanly inside the single shared memory location without copying arrays.
3. Execute **Free Heap** early and inspect how leaving stale virtual pointers exposes dangerous **Dangling Pointer / Use-After-Free** bugs caught only cleanly with modern protections or RAII!`,
      ar: `### المختبر التفاعلي: الذاكرة الافتراضية بين Stack وHeap والمؤشرات
جرّب إدارة الكتل والعناوين مباشرة في **محاكي الذاكرة** بالأسفل:

**تجارب مقترحة:**
1. اضغط **حجز Heap** لملاحظة تخصيص عنوان افتراضي مستقل وتخزينه داخل مؤشر على الـ \`Stack\`.
2. عدّل القيمة عبر \`*ptr\` لتشاهد التعديل المباشر في العنوان الأصلي دون استنساخ.
3. حرّر الكتلة وراقب ظهور تحذير **المؤشر المعلق (Dangling Pointer)** لتدرك خطورة قراءة عناوين محررة.`
    }
  },
  "sec-vm-pitfalls": {
    content: {
      en: `### Virtual Memory & File Security Hazards: Thrashing, TLB Misses & \`chmod 777\`
Eliminate three catastrophic performance and security blunders:
- **Random Stride Thrashing TLB Caches**: Jumping randomly across gigabytes of disjoint pointers overflows the hardware **TLB** (\`~64-1500\` page entries!), forcing costly multi-level RAM Page Table walks on nearly every memory read! Keep hot working arrays compact!
- **Physical Swap Thrashing**: Overcommitting physical RAM forces the kernel into continuous disk paging where CPU utilization drops \`< 2%\` waiting on SSD swaps!
- **Never Ship \`chmod 777\`**: World-writable scripts/keys let any compromised account tamper or steal secrets - use \`600\` for private keys and \`750\`/\`640\` for executables/configs!`,
      ar: `### أخطاء الذاكرة الافتراضية والأمان: إغراق TLB وتبديل القرص و\`chmod 777\`
احمِ الخوادم من ثلاثة مدمرات للأداء والأمان:
- **تشتيت الذاكرة يدمر كاش TLB**: القفز العشوائي عبر غيغابايتات متباعدة يطرد مدخلات الترجمة من \`TLB\` السريعة ويجبر المعالج على مشي جداول الصفحات في RAM مع كل قراءة!
- **ظاهرة التزاحم (Thrashing)**: امتلاء الذاكرة الفيزيائية يشغل النظام بنسخ الصفحات للقرص ذهاباً وإياباً حتى ينهار الأداء تماماً!
- **حظر تصريح \`777\`**: التهاون بمنح حق الكتابة والتنفيذ للجميع يسهل اختراق الخادم؛ اجعل المفاتيح السرية \`600\` والملفات التنفيذية \`750\`.`
    }
  },
  "sec-os-virtual-memory-summary": {
    content: {
      en: `### Virtual Memory, Paging & File Systems Mastery Summary
- **Address Isolation**: MMU + Page Tables + hardware TLB translate virtual process pointers cleanly into isolated physical DRAM frames, raising Page Faults smoothly for demand-loaded or swapped pages.
- **LRU vs Belady's Anomaly**: Giving a process *more* physical frames can paradoxically cause *more* page faults under naive FIFO (Belady's Anomaly); stack-based policies like LRU/Clock are anomaly-free!
- **Unix File Hygiene**: Separate file metadata/blocks (**Inodes**) from filename bindings (**Directory entries**) and enforce strict least-privilege \`chmod\` permissions.

### Address Translation Drill
With 4 KB (\`4096 B\`) pages, divide virtual byte \`10,000\` cleanly into exact \`Page Number = 2\` (\`2 * 4096 = 8192\`) and \`Offset = 1808\`, then decode \`chmod 640\`!`,
      ar: `### خلاصة الذاكرة الافتراضية والصفحات ونظام الملفات
- **العزل والترجمة**: تتعاون وحدة MMU وجدول الصفحات وTLB لتحويل العناوين الافتراضية إلى إطارات فيزيائية مع جلب الصفحات عند الطلب (\`Demand Paging\`).
- **LRU مقابل شذوذ بيلادي**: في FIFO قد تؤدي زيادة الإطارات أحياناً إلى زيادة الأخطاء؛ بينما تنجو سياسات مثل LRU وClock من هذا الشذوذ.
- **أذونات الملفات وInode**: تفصل يونكس بيانات الملف الفعلية في عقدة \`Inode\` عن أسماء الروابط في المجلدات.

### تمرين الحساب السريع
لصفحات \`4096\` بايت، قسّم العنوان \`10,000\` إلى رقم الصفحة (\`2\`) والإزاحة (\`1808\`)، وفسّر صلاحيات \`chmod 640\`.`
    }
  },
  "sec-net-code": {
    content: {
      en: `### Inspecting Live Ports, Routing Tables & CIDR Subnet Boundaries
Connect high-level TCP/IP layers directly to hands-on terminal inspection commands every backend & SRE engineer uses daily:
- **Checking Bound Ports (\`ss -tulpn\`)**: Immediately verifies whether your backend bound strictly \`127.0.0.1:5432\` (safe internal DB loopback) vs exposed \`0.0.0.0:5432\` (accidentally accessible worldwide!).
- **CIDR Mask Math**: In \`192.168.1.0/24\`, 24 network bits stay fixed leaving \`8\` host bits -> \`2^8 - 2 = 254\` usable hosts (reserving \`.0\` Network ID and \`.255\` Broadcast!).

### Interactive Visualizer Exercise
Open the **Network Packet Visualizer** below to step visually through MAC framing, IP routing headers, and TCP ports!`,
      ar: `### فحص المنافذ والجداول الشبكية وحساب الشبكات الفرعية \`CIDR\`
اربط طبقات الشبكة بأدوات التشخيص اليومية لمهندسي الباك إند والبنية التحتية:
- **كشف المنافذ المفتوحة (\`ss -tulpn\`)**: يوضح فوراً هل تستمع قاعدة البيانات على \`127.0.0.1\` المحلي الآمن أم على \`0.0.0.0\` المكشوف لكل الشبكات بالخطأ!
- **حساب سعة الشبكة الفرعية**: القناع \`/24\` يثبت 24 بتاً للشبكة ويترك 8 بتات للأجهزة؛ أي \`2^8 - 2 = 254\` جهازاً فعلياً بعد حجز عنوان الشبكة الأول وعنوان البث الأخير.

### نشاط المختبر
تتبّع تغليف الحزم عبر الطبقات في **محاكي حزم الشبكة** بالأسفل.`
    }
  },
  "sec-net-interactive": {
    content: {
      en: `### Guided Lab: Packet Encapsulation Across OSI/TCP-IP Layers
Trace how sender application bytes wrap header-by-header down the protocol stack inside the **Network Packet Visualizer** below:

**Experiments to Run:**
1. Trigger a full web call and inspect sequential **DNS Query -> TCP 3-Way Handshake (\`SYN, SYN-ACK, ACK\`) -> HTTP Payload** steps cleanly!
2. Contrast round-trip handshake setup latency against raw application byte transmission time.
3. Observe L4 TCP Port + L3 IP + L2 Ethernet frame headers stacking at transmission and peeling cleanly at reception!`,
      ar: `### المختبر التفاعلي: تغليف الحزم عبر طبقات الشبكة ومصافحة TCP
تابع كيف تضاف رؤوس الطبقات وتُنزع خلال رحلة الحزمة داخل **محاكي الشبكة** بالأسفل:

**تجارب مقترحة:**
1. أطلق اتصالاً وشاهد تسلسل **استعلام DNS -> مصافحة TCP الثلاثية -> إرسال HTTP**.
2. قارن تأخير التأسيس الأولي بزمن نقل البيانات الفعلية بعد فتح القناة.
3. راقب تغلف بيانات الطبقة 7 بترويسات TCP وIP ثم Ethernet قبل الخروج من الجهاز.`
    }
  },
  "sec-net-pitfalls": {
    content: {
      en: `### Networking Socket Traps: TCP Byte Stream vs Discrete Messages
Avoid two classic misconceptions responsible for production parsing crashes and security exposures:
- **TCP Has NO Built-In Message Boundaries**: Writing one \`send(10_000 bytes)\` call can easily trigger three separate \`recv(3000)\`, \`recv(5000)\`, \`recv(2000)\` deliveries on the receiver - OR combine two consecutive JSON sends into one buffer! Always frame streams with explicit **4-byte length prefixes** or newline/delimiter guards (\`\n\`)!
- **Never Expose Databases on \`0.0.0.0\`**: Leaving Redis (\`6379\`) or PostgreSQL (\`5432\`) bound publicly rather than internal VPC private subnets exposes production clusters directly to automated internet bots.`,
      ar: `### أخطاء شبكية قاتلة: سيل بايتات TCP وفضح المنافذ الداخلية
تجنب خطأين يسببان تقطع البيانات في المقابس واختراق القواعد:
- **TCP تيار بايتات متصل بلا حدود رسائل**: إرسال 10 كيلوبايت بـ \`send()\` واحدة قد يصل متفرقاً على عدة \`recv()\` أو تلتصق رسالتان متتاليتان معاً! يجب دوماً إضافة بادئة طول للرسالة أو محرف فاصل واضح مثل \`\\n\`.
- **تعريض قواعد البيانات للشبكة العامة**: إبقاء منفذ \`5432\` أو Redis مكشوفاً على \`0.0.0.0\` دون جدار حماية داخلي يعرض الخادم لهجمات الاستيلاء الفورية.`
    }
  },
  "sec-networking-protocols-summary": {
    content: {
      en: `### OSI/TCP-IP Stack, Routing & Transport Checklist
- **Clear Layer Separation**: Layer 2 Switches route local LAN frames via Ethernet MACs (\`ARP\` resolves IP->MAC); Layer 3 Routers forward IP packets across subnets descending TTL until target delivery; Layer 4 TCP/UDP multiplexes multiple app ports cleanly per IP!
- **Subnet Arithmetic**: Number of hosts cleanly equals \`2^(32 - prefix) - 2\`.
- **TCP vs UDP Tradeoff**: Pick **TCP** for strict reliability, congestion-controlled ordered bytes (web APIs, DBs, auth); pick **UDP** (\`QUIC\`/RTP) when real-time latency overrides retransmitting stale video/gaming frames!

### Applied Drill
Compute exact usable hosts inside a \`/26\` subnet (\`64 - 2 = 62\`) and categorize HTTP, DNS, SSH, and Live Audio cleanly across TCP vs UDP.`,
      ar: `### خلاصة طبقات الشبكة والعنونة وبروتوكولات النقل
- **توزع المهام بين الطبقات**: الطبقة 2 توجه محلياً عبر MAC وARP؛ الطبقة 3 تعبر الشبكات بـ IP مع إنقاص TTL؛ الطبقة 4 توصل البيانات للتطبيقات عبر المنافذ.
- **حساب الشبكة الفرعية**: عدد الأجهزة المتاحة \`2^(32 - prefix) - 2\`.
- **TCP مقابل UDP**: الأول للموثوقية والترتيب التام، والثاني للسرعة والزمن الحقيقي (البث، الألعاب، واستعلامات DNS السريعة).

### تمرين تطبيقي
احسب الأجهزة المتاحة في شبكة \`/26\` (\`62\` جهازاً) وصنّف HTTP وDNS وSSH والبث الحي بين TCP وUDP.`
    }
  },
  "sec-http-code": {
    content: {
      en: `### Writing Resilient Authenticated API Calls & JWT Inspection
Adopt three essential defensive habits on every client-to-REST API call:
- **Never Ignore \`!res.ok\` Responses**: Unlike Python \`requests\` or axios throwers, JS native \`fetch()\` ONLY rejects on network offline failures - returning \`401/404/500\` normally into \`res\`! Always inspect \`if (!res.ok)\` explicitly!
- **Parse Payloads Safely Without Assuming JSON**: Upstream reverse proxies sometimes return HTML 502 error pages instead of JSON - guard JSON parsing cleanly!
- **JWT Structure Reality**: A JWT header & payload (\`aaa.bbb.ccc\`) are plain **Base64Url-encoded**, NOT encrypted secrets - readable by anyone unless encrypted cleanly via JWE, while cryptographic authenticity holds strictly after server HMAC/RSA signature check!`,
      ar: `### كتابة استدعاءات REST موثوقة وفهم ترميز JWT
احرص على ثلاث ممارسات دفاعية عند التعامل مع واجهات برمجة التطبيقات:
- **فحص \`!res.ok\` صراحة**: دالة \`fetch()\` في JavaScript لا تطلق خطأ عند رموز \`401\` أو \`500\`! يجب فحص \`res.ok\` ومعالجة الحالة بوضوح دون تجميد الواجهة.
- **حماية تحليل JSON**: خوادم الوسيط قد ترجع صفحة خطأ HTML عند تعطل الخلفية (\`502\`) فينهار \`.json()\` ما لم يُحط بمعالجة آمنة.
- **الشفافية في \`JWT\`**: مقطعا الرأس والحمولة في JWT مشفران بـ Base64Url فقط ويمكن لأي شخص قراءتهما؛ الأمان يكمن في **التحقق من التوقيع السري بالخادم** وليس في إخفاء البيانات داخل التوكن.`
    }
  },
  "sec-http-interactive": {
    content: {
      en: `### Guided Lab: Observing HTTP/DNS Resolution & TLS Hops Live
Run the interactive **Network Packet Visualizer** below to witness how every HTTP endpoint call coordinates lower transport layers:

**Experiments to Run:**
1. Follow a fresh request from **DNS Hostname Resolution** -> **TCP Socket Setup** -> **Encrypted TLS + HTTP \`GET\` / \`POST\`** response!
2. Compare cold initial latency (paying full DNS + TCP + TLS RTTs) against reused **HTTP Keep-Alive / HTTP/2** multiplexed streams!
3. Observe response status semantics flowing cleanly back across layers to the caller UI.`,
      ar: `### المختبر التفاعلي: تتبّع طلبات \`DNS\` و \`HTTP\` و\`TLS\` خطوة بخطوة
شغّل **محاكي حزم الشبكة** بالأسفل لتشاهد التنسيق الفعلي خلف استدعاءات الويب:

**تجارب مقترحة:**
1. تتبع رحلة الطلب من **استعلام DNS** ثم تأسيس **مقبس TCP** ثم تشفير **TLS** وإرسال **HTTP GET/POST**.
2. قارن تأخير أول اتصال بارد بتسريع القنوات المعاد استخدامها في \`Keep-Alive\` و\`HTTP/2\`.
3. راقب عودة رمز الاستجابة والحمولة إلى واجهة المستخدم.`
    }
  },
  "sec-http-pitfalls": {
    content: {
      en: `### Critical Web Auth & Secrets Pitfalls
Eliminate three catastrophic security vulnerabilities before shipping any web app:
- **Decoding JWTs Without Signature Verification**: Libraries often expose \`jwt.decode()\` (pure Base64 read) alongside \`jwt.verify()\`! Calling \`decode()\` on backend endpoints lets anyone craft forged JSON \`{"role":"SuperAdmin"}\` tokens cleanly and hijack admin access in seconds!
- **Exposing Secrets in Client Bundles**: Environment keys prefixed \`NEXT_PUBLIC_*\` or Vite client variables bake straight into browser JS downloaded publicly - NEVER store Stripe secret keys, DB URLs, or JWT secrets client-side!
- **Leaking SQL/Stack Traces in HTTP \`500\` Bodies**: Return generic request correlation IDs cleanly while keeping detailed stack logs purely server-side.`,
      ar: `### أخطاء أمنية كارثية في تطبيقات الويب وتوثيق JWT
أغلق هذه الثغرات الثلاث فوراً قبل إطلاق أي مشروع:
- **فك \`JWT\` دون التحقق من التوقيع**: استخدام دوال مثل \`jwt.decode()\` التي تقرأ الـ Base64 فقط دون \`jwt.verify()\` يتيح للمهاجم تزوير صلاحية \`SuperAdmin\` في ثوانٍ!
- **حفظ الأسرار في شيفرة الواجهة**: أي متغير يصل لحزمة المتصفح (مثل \`NEXT_PUBLIC_*\`) مكشوف لأي زائر؛ أبقِ مفاتيح الدفع والتشفير وقواعد البيانات في الخادم فقط.
- **تسريب أخطاء SQL في ردود 500**: لا ترسل تفاصيل الجداول أو مسارات الملفات في رسائل الخطأ للمتصفح، بل أعد رمز تتبع عام للخادم.`
    }
  },
  "sec-se-fund-disc-pitfalls": {
    content: {
      en: `### Project Scaling Illusions & **Brooks' Law** Reality
Avoid intuitive yet destructive management shortcuts when software milestones slip behind:
- **Brooks' Law (\`"Adding manpower to a late software project makes it later"\`)**: Injecting 5 new developers two weeks before release pulls existing senior experts off critical fixes to explain undocumented corners, while human coordination overhead scales quadratically as \`N * (N - 1) / 2\` communication channels!
- **Quality Illusion (\`LOC\` / Commit Count Trap)**: Judging productivity by raw lines of code written rewards verbose copy-pasting over clean modular deletions - judge by working tested increments & incident stability cleanly!`,
      ar: `### أوهام سرعة الهندسة وقانون بروكس (\`Brooks' Law\`)
تجنب قرارات الإدارة المتسرعة التي تبدو منطقية لكنها تؤخر التسليم المتعثر أكثر:
- **قانون بروكس**: ضم مبرمجين جدد لمشروع متأخر يبطئه أولاً؛ لأن المهندسين الأساسيين يضطرون لترك الإنجاز وتدريب الجدد، كما يتضخم تعقيد قنوات التواصل بمعدل \`N(N - 1)/2\`!
- **وهم مقياس الأسطر الكودية**: تقييم المبرمج بعدد الأسطر أو الالتزامات يشجع التكرار والترهل؛ فالكود الأنظف كثيراً ما يُقاس بما استطاع حذفه وتبسيطه مع اجتياز الاختبارات.`
    }
  },
  "sec-se-fund-viz": {
    content: {
      en: `### Guided Lab: Observing Polymorphic Module Decoupling Live
Open the interactive **OOP Dispatch Visualizer** below to connect high-level architecture cleanly to executable code structures:

**Experiments to Run:**
1. Watch how calling modules hold strictly a clean Interface Port rather than hardcoding vendor driver details directly.
2. Swap concrete adapter drivers freely at runtime noticing how core caller execution remains **100% invariant** - proving why modular boundaries localize change blasts safely!`,
      ar: `### المختبر التفاعلي: فك الاقتران عبر حدود الواجهات متعددة الأشكال
شغّل **محاكي التوجيه المتعدد** بالأسفل لربط نظرية المعيارية بسلوك الكود الحي:

**تجارب مقترحة:**
1. لاحظ اعتماد الطبقة الداعية على عقد الواجهة العام بدلاً من الربط المباشر بملفات التنفيذ.
2. بدّل المحولات المشتقة وشاهد بقاء الشيفرة الداعية ثابتةً بالكامل دون الحاجة لإعادة كتابتها، ما يثبت قدرة الواجهات النظيفة على احتواء التغيير.`
    }
  },
  "sec-unit-se-design-principles-viz": {
    content: {
      en: `### Guided Lab: Testing SOLID Polymorphism & Swappable Contracts
Use the interactive **OOP Dispatch Visualizer** below to step through runtime polymorphism cleanly separating Interface vs Concrete Strategies:

**Experiments to Run:**
1. Inspect concrete subclass instances dispatching dynamically behind a unified abstract contract (honoring **Open/Closed** and **Liskov Substitution**!).
2. Notice how new behavior variants plug cleanly in as new subclasses without modifying caller switch statements or conditional bloat.
3. Connect \`vtable\` lookup mechanics directly to Dependency Inversion clean ports.`,
      ar: `### المختبر التفاعلي: اختبار مبادئ SOLID والتوجيه المتعدد
استخدم **محاكي OOP** بالأسفل لتتبع تعدد الأشكال وتطبيق عقود التصميم النظيف:

**تجارب مقترحة:**
1. اختبر توجيه الاستدعاءات عبر واجهة الأساس نحو تنفيذات متباينة (تحقيقاً لمبدئي الانفتاح للتوسع واستبدال ليسكوف).
2. لاحظ كيف تنضم فئات جديدة للتعامل مع ميزات إضافية دون تعديل شيفرة المستدعي.
3. اربط جدول التوجيه الديناميكي بعكس الاعتمادية DIP لفصل القواعد عن البنية التحتية.`
    }
  },
  "sec-solid-code": {
    content: {
      en: `### Eliminating Rigid Conditionals With the Strategy Map Pattern
Look closely at why dispatching via a clean \`Map<StrategyKey, Handler>\` fulfills **Single Responsibility** AND **Open/Closed Principles** together:
- **Open for Extension, Closed for Modification**: Adding a new \`VIP_WEEKEND\` discount rule requires defining one focused small handler + registering it cleanly in the map - zero risky edits touching live tested checkout loops!
- **Independent Unit Testability**: Every isolated strategy handler takes clean inputs and tests cleanly in isolation without spinning up sprawling 10-branch switch fixtures!

### Live JS Sandbox Drill
Implement a 3-tier \`PricingStrategy\` map inside **Live JS Sandbox** supporting Standard, Promo, and Student tiers cleanly without \`if/else\` ladders!`,
      ar: `### استبدال التفرعات الجامدة بنمط الاستراتيجية (\`Strategy Pattern\`)
انظر كيف يجمع هذا التصميم مبادئ المسؤولية المفردة والانفتاح/الانغلاق في وقت واحد:
- **إضافة دون كسر القديم**: لإضافة خصم موسمي جديد نضيف دالة صغيرة في الخريطة دون تعديل أو مخاطرة بكود المحاسبة المختبر مسبقاً!
- **سهولة الاختبار المعزول**: كل استراتيجية صغيرة مستقلة تختبر وحدها دون تهيئة 10 شروط متداخلة.

### تجربة في Live JS Sandbox
طبّق خريطة تسعير لثلاث فئات خصم بدون استخدام سلاسل \`if/else\`.`
    }
  },
  "sec-solid-pitfalls": {
    content: {
      en: `### Design Balance: Escaping Both God Classes & Over-Engineering
Avoid swinging to either extreme - tangled monolith controllers OR absurd pattern bureaucracy:
- **God-Class Bloat**: Never stuff HTTP parsing, SQL transactions, tax rules, PDF rendering, and SMTP retries inside one 700-line controller! Split clear responsibilities cleanly so UI/API stays thin and testable.
- **Premature Abstract-Factory Over-Engineering**: Applying 6 design patterns, 4 indirection interfaces, and abstract strategy registries around a simple 10-line one-off script violates **KISS** & **YAGNI** (\`You Aren't Gonna Need It\`)! Reach for patterns *when concrete variation pressure genuinely arrives*!`,
      ar: `### التوازن الهندسي: بين الفئة العملاقة والتعقيد المفرط
تجنب الانزلاق نحو أي من الطرفين المتطرفين في تصميم الشيفرة:
- **الفئة العملاقة (God Class)**: تجميع تحليل HTTP ومعاملات SQL وحساب الضرائب وإرسال البريد في ملف واحد من 700 سطر يجعل الاختبار مستحيلاً والتعديل خطراً؛ افصل كل مسؤولية بوضوح.
- **الإفراط في الأنماط (Over-Engineering)**: بناء 5 مصانع مجردة وعشرات الواجهات حول مهمة بسيطة من 15 سطراً يكسر مبدأ **KISS** و**YAGNI**؛ طبّق الأنماط عندما يظهر تنوع حقيقي يتطلب المرونة.`
    }
  },
  "sec-sess-sed-creational-structural-recap": {
    content: {
      en: `### Synthesis & Check: Creational & Structural Design Patterns
Review core applicability of Creational & Structural patterns cleanly before starting the Session Assessment:
1. **Factory & Builder**: Centralize complex invariant validation or multi-step optional configuration cleanly instead of messy 9-argument positional constructors!
2. **Adapter**: Translate mismatched third-party SDK signatures cleanly onto your own stable domain Port interface without polluting app code.
3. **Decorator**: Stack orthogonal cross-cutting behavior cleanly (Caching + Retry + Telemetry) around interfaces at runtime without subclass proliferation.
4. **Facade**: Hide noisy 5-service orchestration steps behind one cohesive high-level workflow endpoint cleanly.`,
      ar: `### مراجعة وتثبيت: الأنماط الإنشائية والهيكلية
تأكد من التمييز الدقيق بين أدوار الأنماط قبل بدء اختبار الجلسة:
1. **Factory و Builder**: لتنظيم إنشاء الكائنات المعقدة أو ذات الخيارات الكثيرة دون مُنشئات بمئات المعاملات المربكة.
2. **Adapter**: لمواءمة واجهة مكتبة خارجية متنافرة مع عقد التطبيق الداخلي دون تلويث النطاق.
3. **Decorator**: لتغليف خدمة بإضافات متراكبة كالتخزين المؤقت والسجلات وإعادة المحاولة دون تضخم الفئات.
4. **Facade**: لتبسيط التعامل مع أنظمة فرعية متشابكة خلف واجهة واحدة ميسّرة.`
    }
  },
  "sec-se-design-principles-summary": {
    content: {
      en: `### SOLID, Design Patterns & Clean Architecture Summary
- **SOLID Condensed**: Single cohesive reason to change (**SRP**), extend cleanly without editing core switches (**OCP**), respect subtype promises (**LSP**), keep interfaces small and focused (**ISP**), and invert dependencies cleanly onto abstractions (**DIP**).
- **Coupling & Cohesion**: Maximize logical cohesion inside each boundary while minimizing cross-module knowledge.
- **Pragmatic Restraint**: Pair patterns strictly with real extension points rather than blind textbook checklists.

### Refactoring Drill
Merge two duplicated subscription price calculators inside **Live JS Sandbox** into one parameterized Strategy-driven pure helper cleanly!`,
      ar: `### خلاصة مبادئ \`SOLID\` وأنماط التصميم والمعمارية النظيفة
- **جوهر SOLID**: سبب تغير واحد للفئة (**SRP**)، التوسع بإضافات جديدة (**OCP**)، صدق استبدال الأبناء (**LSP**)، واجهات أدوار صغيرة (**ISP**)، والاعتماد على التجريد لا المحسوس (**DIP**).
- **التماسك والاقتران**: ارفع ترابط المهام داخل الوحدة وقلّل اعتمادها على تفاصيل جيرانها.
- **الاعتدال الواقعي**: استخدم النمط لخدمة البساطة لا للاستعراض.

### تحدي إعادة الهيكلة
اجمع دالتين متكررتين لتسعير الاشتراكات في **Live JS Sandbox** إلى دالة موحدة مرنة.`
    }
  },
  "sec-sess-sed-behavioral-clean-recap": {
    content: {
      en: `### Synthesis & Check: Behavioral Patterns & Clean Restraint
Confirm mastery across Behavioral coordination & over-engineering avoidance prior to the Session Check:
1. **Strategy vs State**: **Strategy** swaps interchangeable execution algorithms (\`DiscountPolicy\`) explicitly chosen by callers; **State** automatically drives lifecycle transitions (\`Pending -> Paid -> Shipped\`) inside the context cleanly!
2. **Observer (Pub/Sub)**: Decouples core mutations (\`OrderPlaced\`) cleanly from multiple downstream listeners (receipts, analytics, badges) while preventing memory leaks by unsubscribing cleanly.
3. **Command**: Encapsulates operations as first-class objects unlocking Undo/Redo queues, retries, and clean async background scheduling.
4. **KISS / YAGNI**: Start clear and direct; introduce patterns cleanly *upon Rule of Three* concrete divergence!`,
      ar: `### مراجعة وتثبيت: الأنماط السلوكية وتجنب التعقيد المفرط
تأكد من إتقان الفروقات الآتية قبل اختبار الجلسة:
1. **Strategy مقابل State**: الاستراتيجية تبدّل خوارزمية التنفيذ باختيار خارجي صريح، بينما تدير الحالة (\`State\`) انتقال الكائن داخلياً عبر مراحل دورة حياته.
2. **Observer**: يفصل الحدث الأساسي عن التوابع المستجيبة (بريد، إشعارات، تحليلات) مع ضرورة فك الاشتراك عند انتهاء العمر.
3. **Command**: تغليف الأوامر ككائنات لإتاحة التراجع Undo/Redo وجدولة الطوابير.
4. **KISS / YAGNI**: ابدأ بوضوح وبساطة ولا تعقد البنية قبل الحاجة المثبتة.`
    }
  },
  "sec-arch-cycle-viz": {
    content: {
      en: `### Guided Lab: Stepping Hardware Instruction Clocks Live
Operate the **CPU Cycle Visualizer** below to inspect how internal hardware stages fire every tick cleanly:

**Experiments to Run:**
1. Step single clock beats watching Program Counter (**PC**) fetch sequentially into Instruction Register (**IR**).
2. Watch Control Unit signals trigger **ALU arithmetic** vs external RAM bus transfers cleanly.
3. Observe why overlapping subsequent fetches ahead of slow execute stages (Instruction Pipelining) elevates throughput dramatically!`,
      ar: `### المختبر التفاعلي: مراقبة نبضات المعالج وحركة المسجلات
استخدم **محاكي دورة المعالج** بالأسفل لتتبّع مكونات الهاردوير لحظة بلحظة:

**تجارب مقترحة:**
1. تقدّم نبضة بنبضة وشاهد تحديث عداد البرنامج (**PC**) وسجل التعليمات (**IR**).
2. راقب إشارات وحدة التحكم بين وحدة الحساب **ALU** وناقل الذاكرة الرئيسية.
3. تأمل فكرة تداخل الجلب وفك التشفير والتنفيذ (**Pipelining**) لتعظيم الإنتاجية في كل دورة ساعة.`
    }
  },
  "sec-arch-cache-code": {
    content: {
      en: `### Benchmarking Row-Major vs Column-Major Spatial Locality
Inspect why two identical \`2048 x 2048\` loops doing the *exact same \`4.19M\` additions* can differ by **\`8x\` to \`15x\` in real CPU clock time**:
- **Row-Major Sequential Scan (\`grid[r][c]\` inner \`c++\`)**: Each loaded 64-byte L1 cache line brings **16 contiguous 4-byte ints**, serving 15 straight cache hits at ~1 ns each! Plus hardware stream prefetchers stay ahead automatically!
- **Column-Major Strided Scan (\`grid[r][c]\` inner \`r++\`)**: Jumps forward \`2048 * 4 = 8,192 bytes\` per step cleanly **missing L1/L2 caches AND overflowing TLB**, fetching fresh 64B cache blocks solely to read 4 bytes before eviction!`,
      ar: `### مقارنة سرعة المسح السطري (\`Row-Major\`) مقابل العمودي (\`Column-Major\`)
تأمّل لماذا تختلف حلقتان تنفذان **العدد نفسه تماماً من عمليات الجمع** بفارق قد يتجاوز **10 أضعاف** في الزمن الحقيقي:
- **المسح السطري المتتالي (\`grid[r][c]\` مع تغير \`c\`)**: جلب سطر كاش واحد (64 بايت) يُحضر **16 عنصراً متلاصقاً** دفعة واحدة؛ فـ 15 قراءة تالية تكون إصابات كاش فورية (~1 ns)!
- **المسح العمودي القافز**: القفز بمقدار صف كامل (\`8192\` بايت) في كل خطوة يسبب إخفاق كاش متكرراً ويهدر جلب 64 بايت لأخذ 4 بايتات فقط!`
    }
  },
  "sec-arch-pipe-pitfalls": {
    content: {
      en: `### Exposing CPU Megahertz Myths & Pipeline Hazard Realities
Look past superficial clock-speed marketing specs toward what truly dictates processor performance:
- **The GHz Myth (IPC > Raw Clock)**: A 3.5 GHz modern core executing 4-5 **IPC (Instructions Per Clock)** cleanly via superscalar out-of-order execution, deep L1/L2/L3 caches, SIMD vectors, and accurate branch prediction obliterates old high-GHz chips stalling 80% of cycles!
- **Data & Control Hazards**: Data dependencies (\`x = a + b; y = x * 2\`) stall unless bypassed via hardware **Forwarding paths**, while unpredictable random \`if\` branches flush 15+ pipeline slots upon misprediction!`,
      ar: `### تفنيد خرافات التردد (GHz) وفهم مخاطر الأنابيب (Pipeline Hazards)
لا تنخدع بأرقام التردد التسويقية وحدها في تقييم سرعة المعالجات:
- **معدل التعليمات في الدورة (IPC)**: معالج بـ 3.5 GHz ينفذ 5 تعليمات متوازية في النبضة بفضل الكاش القوي والتنفيذ خارج الترتيب ووحدات المتجهات SIMD أسرع بمراحل من معالج أقدم بتردد أعلى ينتظر الذاكرة معظم وقته!
- **مخاطر البيانات والتفرع**: اعتماد أمر على نتيجة الأمر السابق مباشرة يعطل الأنبوب ما لم يمرر عبر مسار التوجيه المبكر (Forwarding)، والتفرع العشوائي غير المتوقع يفرّغ 15 مرحلة معالجة عند خطأ التنبؤ!`
    }
  },
  "sec-oop-abs-code": {
    content: {
      en: `### Tracing the Template Method Pattern in Abstract Base Classes
Inspect why \`ReportExporter\` locks public method \`exportReport()\` cleanly while forcing subclasses to override ONLY varying hooks:
- **Invariant Workflow Skeleton**: Base class owns security tenant checks, header timestamping, logging, and error handling strictly in one place - subclasses CANNOT skip security or formatting order accidentally!
- **Safe Extension Hooks**: Protected abstract methods (\`formatRows()\`, \`mimeType()\`) delegate *only* the varying format step (\`CSV\` vs \`JSON\` vs \`PDF\`) down to specialized subclasses cleanly without duplicating orchestration boilerplate!`,
      ar: `### تتبع نمط المنهج القالب (\`Template Method\`) في الفئات المجردة
لاحظ كيف تضبط الفئة المجردة \`ReportExporter\` تسلسل العمل الآمن دون تكراره في الفئات الابنة:
- **حماية الهيكل العام**: تتولى الفئة الأساس الخطوات المشتركة الحرجة (فحص صلاحية المستأجر، الترويسة الزمنية، السجل) داخل دالة القالب، فلا يستطيع أي صنف مشتق تخطيها سهواً!
- **تفويض التفاصيل المتغيرة فقط**: تحصر الدوال المجردة التخصيص في الجزء المتباين حصراً مثل تنسيق البيانات (\`CSV\` مقابل \`JSON\`) مما يمنع تكرار شيفرة التنسيق.`
    }
  },
  "sec-oop-abs-viz": {
    content: {
      en: `### Guided Lab: Tracing Abstract Method Dispatch via Vtables
Launch the **OOP Dispatch Visualizer** below to witness how abstract base pointers resolve dynamically to subclass overrides cleanly:

**Experiments to Run:**
1. Hold a reference typed strictly as the abstract base contract (\`AbstractHandler\` / \`Shape\`) and bind concrete subclass instances dynamically.
2. Invoke virtual/abstract methods and trace runtime \`vptr -> vtable\` pointer indirection reaching the exact concrete class method without conditional type-checks!`,
      ar: `### المختبر التفاعلي: تتبع توجيه الدوال المجردة عبر \`VTable\`
استخدم **محاكي التوجيه المتعدد** بالأسفل لمراقبة سلوك الفئات المجردة وقت التشغيل:

**تجارب مقترحة:**
1. احتفظ بمرجع من نوع الفئة المجردة وأسند إليه كائنات مشتقة مختلفة.
2. نفّذ استدعاء الدالة المجردة وتتبّع قفزة \`vptr -> vtable\` التي توصل التنفيذ مباشرة للنسخة المناسبة من الصنف المشتق دون جمل \`if\` أو \`switch\`.`
    }
  },
  "sec-oop-iface-pitfalls": {
    content: {
      en: `### Avoiding Fat Interfaces & \`NotImplementedError\` Hacks
Recognize an unmistakable warning sign of broken abstraction boundaries inside PR reviews:
- **The Dummy Exception Code Smell**: Whenever implementing class \`X\` leaves two methods throwing \`new NotImplementedError()\` or \`UnsupportedOperationException()\` because "X only reads files, it can't delete!", your Interface violates the **Interface Segregation Principle (ISP)**!
- **Clean Split Remedy**: Break monolithic \`IRepository\` / \`IWorker\` down into composable small role interfaces (\`IReader\`, \`IWriter\`, \`IDeleter\`) - classes implement strictly what they truly support!`,
      ar: `### تحذير الواجهات المتضخمة وفخ \`NotImplementedError()\`
اكتشف علامة إنذار واضحة أثناء مراجعة الشيفرة تدل على كسر مبدأ فصل الواجهات (ISP):
- **رائحة الدوال الفارغة المرمية بالاستثناءات**: إذا اضطر صنف \`ReadOnlyCache\` لتنفيذ دالة \`deleteAll()\` ثم ترك داخلها \`throw new NotImplementedError()\` لأنه للقراءة فقط، فالعيب في الواجهة الضخمة نفسها!
- **الإصلاح النظيف**: قسّم الواجهة الشاملة إلى واجهات أدوار صغيرة مركزة (\`IReadable\` و\`IWritable\`) كي ينفذ كل صنف العقود التي يلتزم بها حقيقةً.`
    }
  },
  "sec-hp-array-viz": {
    content: {
      en: `### Guided Lab: Heap Complete Level Ordering vs Sorted BST Order
Compare spatial invariants interactively inside the **Tree & Heap Visualizer** below:

**Experiments to Run:**
1. Insert unsorted elements and inspect strict **BST ordering** (\`left < parent < right\` allowing \`O(log N)\` arbitrary lookup and sorted in-order print).
2. Contrast directly against **Min-Heap ordering** (\`parent <= left\` AND \`parent <= right\` at every subtree cleanly allowing flat zero-pointer array storage where parent index is \`floor((i - 1)/2)\` and children sit at \`2i + 1\`, \`2i + 2\`!).`,
      ar: `### المختبر التفاعلي: مقارنة نظام الكومة (\`Heap\`) بشجرة البحث (\`BST\`)
استكشف الفارق الهيكلي بين الشجرتين داخل **محاكي الأشجار** بالأسفل:

**تجارب مقترحة:**
1. راقب شرط شجرة البحث الثنائية (\`يسار < جذر < يمين\`) الذي يمكّن البحث السريع عن أي عنصر والطباعة المرتبة.
2. قارن ذلك بشرط الكومة المستوى-تام (\`أب <= ابنين\`) الذي يضمن الأصغر دائماً عند الفهرس \`0\` في مصفوفة مسطحة (\`الأب = (i-1)/2\`) دون حجز مؤشرات عقد متفرقة!`
    }
  },
  "sec-hp-build-pitfalls": {
    content: {
      en: `### Common Priority Queue & Binary Heap Bugs in Contests & Interviews
Protect heap solutions from three tricky assumptions:
- **Index \`0\` Only Guarantee**: Never iterate \`heap.array\` expecting fully sorted elements! Strictly root \`[0]\` holds the global min/max; arbitrary elements \`heap[1]\` vs \`heap[2]\` carry zero mutual ordering! Extract sorted order cleanly via \`N\` repeated pops (\`O(N log N)\`)!
- **Max-Heap vs Min-Heap Flip**: Remember C++ \`priority_queue<int>\` defaults **Max-Heap**, whereas Python \`heapq\` defaults **Min-Heap**! Invert signs or custom comparators carefully!
- **Pop-Before-Empty Check**: Always verify \`!pq.empty()\` prior to reading top!`,
      ar: `### أخطاء شائعة في طوابير الأولوية والكومات الثنائية
انتبه إلى ثلاث مفارقات تربك المبرمجين في المقابلات والمسابقات:
- **الجذر فقط مضمون الترتيب**: مصفوفة الكومة ليست مرتبة كلياً! العنصر الأصغر (أو الأكبر) يقع حصراً في \`[0]\`، أما بقية العناصر فهي مرتبة جزئياً فقط بين الآباء والأبناء.
- **عكس الافتراضي بين اللغات**: في C++ يأتي \`priority_queue\` كـ **Max-Heap** افتراضياً، بينما في بايثون \`heapq\` كـ **Min-Heap**؛ استخدم الإشارة السالبة أو المقارن الدقيق!
- **تحقق عدم الفراغ**: لا تقرأ القمة قبل التأكد من وجود عناصر.`
    }
  },
  "sec-hp-topk-code": {
    content: {
      en: `### Dissecting the \`Trie\` Prefix Tree Node Structure & Operations
Understand why Prefix Tries crush HashMaps cleanly whenever prefix autocomplete or wildcard matching enters requirements:
- **Shared Prefix Branches**: Inserting \`"cat"\`, \`"car"\`, and \`"cart"\` shares the single \`c -> a\` spine - consuming memory solely per unique prefix edge rather than storing whole strings repeatedly!
- **\`O(L)\` Guaranteed Lookup**: Navigating character-by-character finishes \`search()\` and \`startsWith()\` strictly proportional to word length \`L\` regardless of storing 10 million dictionary entries!
- **Crucial \`is_end\` Flag**: Distinguishes complete saved word \`"car"\` cleanly from mere prefix path to \`"cart"\`!`,
      ar: `### تشريح بنية شجرة البواديء \`Trie\` وعمليات البحث بالبادئة
افهم لماذا تتفوق شجرة \`Trie\` على خرائط التجزئة في ميزات الإكمال التلقائي والقواميس:
- **مشاركة الجذوع المشتركة**: الكلمات \`"cat"\` و\`"car"\` و\`"cart"\` تشترك في عقد المسار \`c -> a -> r\` فتختصر التكرار وتسمح بمسح كافة الاقتراحات المبدوءة بـ \`"car"\` مباشرة!
- **زمن البحث \`O(L)\`**: يعتمد زمن الإدراج وفحص البادئة على طول الكلمة \`L\` فقط حتى لو ضم القاموس ملايين الكلمات!
- **علم نهاية الكلمة \`is_end\`**: ضروري للتمييز بين كلمة كاملة مسجلة (\`car\`) ومجرد مسار وسطي لكلمة أطول (\`cart\`).`
    }
  },
  "sec-os-intro-pitfalls": {
    content: {
      en: `### Clarifying OS Architecture Boundaries: Shell vs Kernel & Boot Loader
Clear up two enduring misconceptions about how operating systems operate beneath everyday tools:
- **The Terminal Shell Is NOT the Kernel**: Tools like \`bash\`, \`zsh\`, Windows Explorer GUI, and PowerShell are ordinary **Ring-3 User-Mode programs**! Whenever you run \`ls\`, \`mkdir\`, or \`cat\`, the shell asks the **Kernel** via trap system calls (\`getdents\`, \`mkdir\`, \`read\`) to touch disk hardware safely on your behalf.
- **Bootloader vs Kernel**: UEFI/GRUB exist purely temporarily at boot to validate hardware and load Kernel pages into DRAM; once running, the kernel owns interrupts cleanly!`,
      ar: `### تصحيح مفاهيم مغلوطة: الصدفة (Shell) مقابل النواة (Kernel)
تخلص من خلطين شائعين حول بنية أنظمة التشغيل:
- **الطرفية (Terminal Shell) ليست هي النواة!**: تطبيقات \`bash\` و\`zsh\` وPowerShell وحتى واجهة سطح المكتب برامج عادية تعمل في وضع المستخدم (Ring 3). عند كتابة أمر قراءة مجلد أو إنشاء ملف، يرسل الشِلّ نداء نظام (\`syscall\`) لتتولى النواة الوصول للقرص بأمان بالنيابة عنه.
- **محمل الإقلاع مؤقت**: دور UEFI وGRUB ينتهي فور تحميل النواة إلى الذاكرة، ثم تتولى النواة وحدها إدارة المعالج والمقاطعات.`
    }
  },
  "sec-os-modes-viz": {
    content: {
      en: `### Guided Lab: Tracing Mode Switches & Trap Syscall Dispatch
Open the **CPU Cycle Visualizer** below to visualize processor register behavior right across privilege boundaries:

**Experiments to Run:**
1. Follow regular User-Mode instructions updating registers safely inside isolated virtual memory limits.
2. Conceptualize a hardware **System Call Trap (\`SYSCALL\` / Interrupt)**: notice how the CPU switches privilege rings, saves current User PC/registers onto stack frames, jumps into OS Interrupt Vector handlers in Kernel mode, and safely executes \`sysret\` back afterward!`,
      ar: `### المختبر التفاعلي: انتقال أوضاع الحماية ونداءات النظام \`SYSCALL\`
شغّل **محاكي المعالج** بالأسفل لتتبع مسار التنفيذ أثناء عبور حاجز الصلاحيات بين المستخدم والنواة:

**تجارب مقترحة:**
1. راقب تنفيذ التعليمات الحسابية العادية داخل وضع المستخدم المقيّد بالعناوين الافتراضية.
2. تخيل لحظة إطلاق مصيدة \`SYSCALL\`: يحفظ المعالج عداد البرنامج وسجلات المستخدم بأمان، ويرفع حلقة الامتياز إلى وضع النواة لتنفيذ الخدمة عبر جدول المقاطعات، ثم يعود لوضع المستخدم دون كشف صلاحيات النواة.`
    }
  },
  "sec-os-kernel-summary": {
    content: {
      en: `### Operating System Kernel Architecture Tradeoffs Summary
- **Monolithic Kernel (\`Linux\`)**: Drivers, filesystem, networking, and scheduler all run in shared kernel space -> fastest zero-copy IPC & syscall speed; modular **LKMs** mitigate rebuild pain, though faulty third-party drivers can kernel panic!
- **Microkernel (\`seL4\`, \`QNX\`)**: Keeps strictly minimal IPC, threads, and memory inside privileged kernel; puts drivers in isolated User-Space servers -> tiniest **Trusted Computing Base (TCB)** and superior crash isolation at cost of IPC message switches.
- **Hybrid (\`Windows NT\`, \`macOS XNU\`)**: Blends microkernel modularity boundaries cleanly with fast kernel-resident subsystems for core graphics/I/O performance!`,
      ar: `### خلاصة المقارنة بين معماريات أنظمة التشغيل
- **النواة المتكاملة (Monolithic مثل Linux)**: تضع إدارة الذاكرة والشبكة وبرامج التشغيل معاً في وضع النواة؛ مما يمنح أعلى سرعة تخاطب وأداء، مع دعم الوحدات المحملة ديناميكياً (LKM)، لكن تعطل سائق معطوب قد يسقط النظام.
- **النواة المجهرية (Microkernel مثل QNX/seL4)**: تحصر أساسيات التوقيت والذاكرة والرسائل داخل النواة وتضع السائقين في وضع المستخدم؛ أمان وعزل فائق مقابل تكلفة رسائل IPC.
- **النواة الهجينة (Hybrid مثل Windows/macOS)**: حل وسط يدمج البنية المعيارية مع بقاء المكونات الحرجة للسرعة داخل النواة.`
    }
  },
  "sec-os-sync-race-pitfalls": {
    content: {
      en: `### Why Software-Only Sync (Peterson's Algorithm) Breaks on Modern Multi-Core Hardware
Understand why textbook two-flag software locks fail mysteriously on real multicore Intel/ARM servers:
- **CPU Store Buffers & Out-of-Order Execution**: Compilers and CPU cores freely reorder non-dependent memory writes/reads globally for speed (\`flag[0] = true; r1 = turn;\` might reorder reading \`turn\` *before* draining \`flag[0]\` cleanly from private Core 0 Store Buffer to L3 shared cache!).
- **Mandatory Hardware Atomics & Fences**: Real kernels and mutex libraries build on explicit hardware instructions (**Compare-And-Swap CAS**, **Load-Linked/Store-Conditional**, and **Memory Barriers**) enforcing cache-coherent visibility across cores!`,
      ar: `### لماذا تفشل أقفال الأعلام البرمجية (\`Peterson's Algorithm\`) على المعالجات الحديثة؟
تفسر هذه الحقيقة العتادية سبب الاعتماد الحصري على تعليمات التزامن الذرية بالهاردوير:
- **إعادة الترتيب ومخازن الكتابة (Store Buffers)**: المترجم وأنوية المعالج تعيد ترتيب أوامر القراءة والكتابة المستقلة ظاهرياً وتحتجز التحديثات في مخزن مؤقت للنواة قبل بثها لبقية الأنوية! فيرى خيطان القيمة القديمة معاً ويدخل كلاهما القسم الحرج!
- **الحل العتادي الحتمي**: تعتمد كل الأقفال الحقيقية على تعليمات ذرية مثل **Compare-And-Swap (CAS)** وحواجز الذاكرة (**Memory Fences**) لفرض التزامن المرئي عبر كل الأنوية.`
    }
  },
  "sec-os-sync-cond-code": {
    content: {
      en: `### Why Condition Variables Always Mandate a \`while\` Loop Guard
Examine the exact concurrency safety line inside every Bounded Buffer / Producer-Consumer Monitor:
- **Always write \`while (q.empty()) cv.wait(lock);\`, NEVER \`if (q.empty())\`!** Two subtle real-OS behaviors punish using \`if\`:
  1. **Mesa-Style Race After Wakeup**: When Producer calls \`notify_one()\`, a third hungry consumer thread might sprint in and steal the queued item *between* wakeup signal and Thread 2 re-acquiring the mutex! Re-checking \`while\` safely puts Thread 2 back to sleep instead of calling \`.front()\` on empty \`q\`!
  2. **Spurious OS Wakeups**: POSIX/Windows OS kernels are legally permitted to wake blocked condition-variable threads spuriously without any notify!`,
      ar: `### لماذا يشترط نمط المراقب حلقة \`while\` مع متغير الحالة (\`Condition Variable\`)؟
احفظ هذه القاعدة الذهبية عند كتابة طابور منتج/مستهلك (\`Producer-Consumer\`):
- **اكتب دائماً \`while (q.empty()) cv.wait(lock);\` وليس \`if\` أبداً!** هناك سببان حاسمان في أنظمة التشغيل الواقعية:
  1. **استباق خيط منافس عند الاستيقاظ (Mesa Semantics)**: ما بين لحظة إطلاق الإشارة واستعادة الخيط النائم للقفل، قد يدخل خيط مستهلك ثالث ويسحب العنصر الوحيد! حلقة \`while\` تعيد الفحص وتعيده للنوم بأمان.
  2. **الاستيقاظ العفوي (Spurious Wakeups)**: قد توقظ النواة خيطاً منتظراً بلا إشعار صريح أحياناً؛ لذا إعادة فحص الشرط بالـ \`while\` إلزامية.`
    }
  },
  "sec-os-sync-viz": {
    content: {
      en: `### Guided Lab: Observing Preemptive Thread Scheduling & Blocking
Run the interactive **OS Scheduler Visualizer** below to witness how OS schedulers interleave runnable vs blocked contexts arbitrarily:

**Experiments to Run:**
1. Watch preemptive context switches fire mid-execution between runnable threads cleanly, grasping why shared unguarded memory mutates races whenever two instructions aren't atomic!
2. Inspect Blocked/Waiting transitions representing threads sleeping cleanly inside a \`mutex\` or \`semaphore\` queue instead of wasting 100% CPU busy-spinning!`,
      ar: `### المختبر التفاعلي: مراقبة مقاطعة الخيوط وحالات الانتظار والتزامن
استخدم **محاكي جدولة نظام التشغيل** بالأسفل لمعاينة عشوائية تبديل الخيوط وأثر التزامن:

**تجارب مقترحة:**
1. راقب إمكانية انقطاع الخيط في أي لحظة أثناء تنفيذ قسم حرج لتتضح ضرورة حماية المعاملات غير الذرية بالأقفال.
2. قارن وضع التشغيل النشط بوضع الحجب (\`Blocked / Waiting\`) الذي يريح المعالج أثناء انتظار القفل أو السيمافور بدل الحرق المستمر في \`Spinlock\`.`
    }
  },
  "sec-os-dl-rag-example": {
    content: {
      en: `### Tracing an AB-BA Mutex Circular Wait Deadlock Interleaving
Walk millisecond by millisecond through how two valid-looking transfers lock each other permanently when execution slices swap at the worst microsecond:
1. \`t = 1ms\`: Thread 1 starts \`transfer(AccountA, AccountB)\` -> acquires **Lock A**.
2. \`t = 2ms\`: OS scheduler preempts Thread 1! Thread 2 runs \`transfer(AccountB, AccountA)\` -> acquires **Lock B**.
3. \`t = 3ms\`: Thread 2 requests **Lock A** (held by Thread 1) -> **Blocks waiting cleanly!**
4. \`t = 4ms\`: Thread 1 resumes and requests **Lock B** (held by Thread 2) -> **Blocks waiting cleanly!**
Every Coffman edge \`T1 -> B -> T2 -> A -> T1\` completes a cycle in the Resource Allocation Graph forever!`,
      ar: `### تتبع اختناق التوقف المميت المتقابل (\`AB-BA Mutex Deadlock\`) خطوة بخطوة
تأمل كيف تتعطل عمليتا تحويل سليمتان ظاهرياً عند تقاطع التبديل الزمني للمعالج:
1. \`t = 1ms\`: يبدأ الخيط الأول تحويل \`A -> B\` ويحجز **قفل الحساب A**.
2. \`t = 2ms\`: يقاطعه المجدول! فيبدأ الخيط الثاني تحويل \`B -> A\` ويحجز **قفل الحساب B**.
3. \`t = 3ms\`: يطلب الخيط الثاني **قفل A** المملوك للأول فيُحجب منتظراً.
4. \`t = 4ms\`: يستأنف الأول ويطلب **قفل B** المملوك للثاني فيُحجب هو الآخر!
هكذا تنغلق دورة الانتظار الدائري في مخطط الموارد للأبد ما لم نرتّب الأقفال!`
    }
  },
  "sec-os-dl-order-code": {
    content: {
      en: `### Breaking Circular Wait Deterministically With Lock Ordering
Observe two clean equivalent C++ fixes neutralizing AB-BA transfer deadlocks guaranteed mathematically (\`0\` wait-for cycles possible!):
- **Ordered ID Locking**: Always compare account IDs upfront (\`min(from.id, to.id)\`) and lock strictly lowest-ID first - whether transferring \`A -> B\` or \`B -> A\`, BOTH threads compete smoothly for Lock \`A\` first! Wait-for cycle graphs become strictly ordered DAGs!
- **C++17 \`std::scoped_lock\`**: Passes \`(from.mtx, to.mtx)\` straight into standard library try-and-back-off deadlock-avoidance locking + RAII automatic release cleanly in 1 readable line!`,
      ar: `### كسر الانتظار الدائري رياضياً بترتيب الأقفال أو \`std::scoped_lock\`
لاحظ الأسلوبين النظيفين لمنع التوقف المميت نهائياً في التحويلات المتوازية:
- **الترتيب العالمي الثابت (\`Global Ordering\`)**: قفل الحساب ذي المعرف الأصغر أولاً دائماً (\`min(idA, idB)\`)؛ فلو تحرك الخيطان \`A -> B\` و\`B -> A\` معاً، ينتظر كلاهما القفل \`A\` أولاً وتستحيل أي دورة انتظار!
- **استخدام \`std::scoped_lock(from.mtx, to.mtx)\`**: تتولى المكتبة القياسية في C++17 تجنب التعارض ذرياً مع ضمان تحرير القفلين تلقائياً في نهاية النطاق.`
    }
  },
  "sec-os-dl-viz": {
    content: {
      en: `### Guided Lab: Inspecting Blocked Queues & Lock Contention Flows
Launch the **OS Scheduler Visualizer** below to explore process queue state transitions under waiting contention:

**Experiments to Run:**
1. Watch tasks transition between **Runnable/Ready Queue**, **Executing Core**, and **Waiting/Blocked Queue** cleanly when waiting on held resources.
2. Observe why deadlock recovery mechanisms (like OS watchdogs or Postgres deadlock victim abort) must intervene once blocked cycles stall progress indefinitely!`,
      ar: `### المختبر التفاعلي: فحص طوابير الانتظار وحالات الحجب
استخدم **محاكي جدولة نظام التشغيل** بالأسفل لاستكشاف انتقال العمليات عند تنافس الموارد:

**تجارب مقترحة:**
1. تتبّع انتقال المهمة من قائمة **الجاهز (Ready)** إلى **المعالج** ثم دخولها قائمة **الانتظار (Blocked)** عند طلب قفل محتجز.
2. أدرك لماذا يلجأ نظام التشغيل أو محرك قاعدة البيانات لاكتشاف الدورة وإجهاض أحد الأطراف إذا انغلقت حلقة الانتظار المميت.`
    }
  },
  "sec-os-mm-viz": {
    content: {
      en: `### Guided Lab: Base/Limit Memory Relocation & Contiguous Fragmentation
Interact directly with dynamic memory allocations inside the **Memory & Heap Visualizer** below:

**Experiments to Run:**
1. Allocate multiple blocks sequentially checking distinct physical/virtual addresses separated nicely inside bounds.
2. Deallocate interior middle blocks to create discontiguous **free holes** demonstrating **External Fragmentation** (where total free RAM exists yet large contiguous requests fail!).
3. Trace Base/Limit hardware checking ensuring out-of-bounds reads abort cleanly via kernel trap!`,
      ar: `### المختبر التفاعلي: حدود القاعدة والحجم (\`Base/Limit\`) والتجزؤ الخارجي
تفاعل مع حجز الكتل وتحريرها داخل **محاكي الذاكرة** بالأسفل:

**تجارب مقترحة:**
1. احجز عدة كتل متتالية وشاهد تعيين عناوينها المستقلة ضمن الحدود المسموحة.
2. حرّر كتلاً وسطية لتكوين **فجوات مبعثرة** تشرح مفهوم **التجزؤ الخارجي**، حيث تكفي المساحة الإجمالية لكن تنقطع الكتلة المتصلة المطلوبة!
3. اربط ذلك بفحص مسجلي \`Base\` و\`Limit\` في العتاد لمنع تعدي أي عملية على مساحة جيرانها.`
    }
  },
  "sec-os-mm-fit-example": {
    content: {
      en: `### Worked Memory Allocation Trace: Holes \`[100, 500, 200, 300, 600]\` KB
Step cleanly through allocating incoming process sizes **\`212, 417, 112, 426\`** KB contrasting placement heuristics:
- **Under First Fit** (first big-enough hole wins): \`212 -> 500\` (leaves \`288\`), \`417 -> 600\` (leaves \`183\`), \`112 -> 288\` (leaves \`176\`), leaving holes \`[100, 176, 200, 300, 183]\` -> **\`426\` FAILS!**
- **Under Best Fit** (tightest-fitting hole wins): \`212 -> 300\` (leaves \`88\`), \`417 -> 500\` (leaves \`83\`), \`112 -> 200\` (leaves \`88\`), cleanly saving the giant \`600 KB\` block so **\`426 -> 600\` SUCCEEDS!** Notice Best Fit's downside too: tiny leftover slivers (\`88\`, \`83\`) can litter memory unless coalesced!`,
      ar: `### مثال محلول لتسكين الذاكرة المتصلة: فراغات \`[100, 500, 200, 300, 600]\`
تتبّع تسكين الأحجام المتتالية **\`212, 417, 112, 426\`** كيلوبايت بالمقارنة بين الاستراتيجيتين:
- **في أول ملاءمة (First Fit)**: تدخل \`212\` في خانة \`500\`، ثم \`417\` في خانة \`600\`، ثم \`112\` في الباقي \`288\`. عند طلب **\`426\`** تفشل التخصيصات رغم بقاء 959 KB مبعثرة!
- **في أفضل ملاءمة (Best Fit)**: تذهب \`212\` لأضيق خانة تناسبها (\`300\`)، و\`417\` لخانة \`500\`، و\`112\` لخانة \`200\`؛ فتبقى الخانة الكبرى \`600\` كاملة فتتسع لـ **\`426\` بنجاح** (مع ملاحظة كثرة الشظايا الصغيرة المتركمة إذا لم تُدمج).`
    }
  },
  "sec-os-mm-seg-pitfalls": {
    content: {
      en: `### Why Variable Segmentation Alone Failed Without Fixed-Frame Paging
Understand the structural bottleneck driving hardware engineers cleanly toward **Paging** (and Paged Segmentation in x86):
- **External Fragmentation Persists**: Although logical segments cleanly separate Code, Stack, and Heap with matching permissions (Read+Exec vs Read+Write), each segment STILL requires one giant variable-sized contiguous run in physical DRAM! Over time, variable allocations leave unusable swiss-cheese gaps!
- **Paging Solves Fragmentation Completely**: Chops RAM universally into uniform **4 KB Page Frames** so ANY free frame anywhere in DRAM satisfies any process page without external compaction pauses!`,
      ar: `### لماذا اضطرت أنظمة التشغيل لتجاوز التقطيع المجرد إلى نظام الصفحات (\`Paging\`)؟
تأمل الثغرة التي بقيت رغم جمال فكرة التقطيع المنطقي (Segmentation):
- **استمرار التجزؤ الخارجي**: رغم نجاح التقطيع في عزل الكود والمكدس والكومة بصلاحيات واضحة، ظل كل مقطع يشترط كتلة متصلة من الذاكرة الفيزيائية متغيرة الحجم؛ ومع تحميل وإغلاق البرامج تتقطع الرام لفجوات متفرقة غير قابلة للاستغلال دون ترحيل مكلف!
- **انتصار نظام الصفحات (Paging)**: تقسيم كل الذاكرة لإطارات متساوية (4 KB) يلغي التجزؤ الخارجي تماماً ويتيح استخدام أي إطار فارغ لأي صفحة دون شروط تجاور.`
    }
  },
  "sec-os-fs-link-example": {
    content: {
      en: `### Tracing Inode Link Counts, Hard Links & Symbolic Links
Verify file deletion lifecycle rules across POSIX filesystems (\`Dir -> Name -> Inode\`):
- Suppose \`/dir/A\` and \`/dir/B\` are two **Hard Links** pointing identically to **Inode \`#402\`** (\`link_count = 2\`), while \`/dir/C\` is a **Symbolic Link** (\`#915\`) storing plain path text \`"/dir/A"\`.
- Running \`rm /dir/A\` ONLY detaches filename \`'A'\` and decrements \`#402\`'s \`link_count\` from \`2\` -> \`1\`: **\`rm /dir/C\` breaks symlink \`C\` into a dangling path**, YET **data inside \`#402\` survives safely via \`/dir/B\`!** Disk blocks deallocate STRICTLY when BOTH \`link_count == 0\` AND zero open file descriptors remain!`,
      ar: `### تتبع عداد الروابط والفرق بين الرابط الصلب والرمزي في \`Inode\`
تتبّع القاعدة الدقيقة لحذف الملفات واسترجاع الكتل في أنظمة يونكس ولينكس:
- افترض أن \`A\` و\`B\` **رابطان صلبان (Hard Links)** يشيران معاً إلى العقدة \`Inode #402\` (\`links = 2\`)، بينما \`C\` **رابط رمزي (Symlink)** يحفظ النص \`"/dir/A"\` فقط.
- تنفيذ \`rm A\` ينقص عداد العقدة إلى \`1\` فقط؛ فينكسر الرابط الرمزي \`C\`، بينما **تبقى البيانات سليمة بالكامل من خلال \`B\`**! ولا تتحرر مساحة القرص فعلياً إلا بتحقق شرطين معاً: وصول \`links == 0\` **وإغلاق** كل برنامج فاتح للملف!`
    }
  },
  "sec-os-fs-inode-calc": {
    content: {
      en: `### Step-by-Step Unix Inode Block Addressing Capacity Derivation
Follow how tiny fixed-size Inodes address tiny 4 KB files cleanly without waste AND still scale up to massive multi-terabyte databases:
- Assume **\`4 KB\` block size** (\`4,096 B\`) and **\`4-byte\` block pointer width**: each full block holds \`4096 / 4 = 1,024\` child addresses!
- **12 Direct Pointers**: Point straight to 12 data blocks (\`12 * 4 KB = 48 KB\` in **zero extra hops**!).
- **Single Indirect**: Points to 1 pointer block holding \`1,024\` data blocks = \`4 MB\`.
- **Double Indirect**: Points to \`1,024\` indirect blocks = \`1,024 * 1,024 * 4 KB = 4 GB\`.
- **Triple Indirect**: Scales seamlessly cleanly to **\`1024^3 * 4 KB = 4 TB\`**!`,
      ar: `### حساب السعة القصوى لملفات \`Inode\` (كتل 4 KB ومؤشر 4 B)
تتبّع كيف تجمع عقدة \`Inode\` الصغيرة بين السرعة الفائقة للملفات الصغيرة والتوسع لتيرابايتات:
- بكتلة حجمها **\`4 KB\`** وعنوان حجمه **\`4 B\`**، تتسع كتلة الفهرسة الواحدة إلى \`4096 / 4 = 1,024\` مؤشر:
1. **12 مؤشراً مباشراً**: تقرأ \`48 KB\` مباشرة دون قراءات وسطية.
2. **غير مباشر أحادي**: يشير لـ \`1,024\` كتلة بيانات = **\`4 MB\`**.
3. **غير مباشر ثنائي**: يشير لـ \`1,024 × 1,024\` كتلة = **\`4 GB\`**.
4. **غير مباشر ثلاثي**: يتسع حتى **\`4 TB\`** من نفس البنية الصغيرة!`
    }
  },
  "sec-os-fs-summary": {
    content: {
      en: `### OS File Systems & Crash Recovery Mastery Summary
- **VFS Abstraction Layer**: Lets identical \`open/read/write\` syscalls manage local \`ext4\` NVMe partitions, USB FAT32 drives, and network \`NFS\` shares uniformly!
- **Fast Index & Space Tracking**: Unix Inodes / Extents support quick random block lookups while compact Allocation Bitmaps accelerate free-block searches cleanly.
- **Durability Boundaries (\`fsync\` + Journaling)**: Writes linger fast in RAM **Page Cache** unless flushed explicitly via \`fsync()\` (critical for SQL databases!); **WAL Journaling** records intents before updating metadata so sudden blackouts replay cleanly in seconds without \`fsck\` corruption scans!`,
      ar: `### خلاصة نظم الملفات والحفظ والاستعادة من الأعطال
- **طبقة الـ VFS الموحدة**: تخفي اختلافات الأقراص والأنظمة (\`ext4, NTFS, FAT, NFS\`) خلف واجهة نداءات موحدة.
- **سرعة الفهرسة والتتبع**: تجمع عقد \`Inode\` والمديات المتصلة (\`Extents\`) مع خرائط البتات للكتل الحرة.
- **ضمان الديمومة**: استدعاء \`fsync()\` يفرض الدفع من ذاكرة النواة نحو القرص الفعلي؛ وسجل الصحافة (**Journaling WAL**) يحفظ اتساق المجلدات عند انقطاع الكهرباء المفاجئ لتعود في ثوانٍ.`
    }
  },
  "sec-os-io-dma-viz": {
    content: {
      en: `### Guided Lab: Hardware Interrupts & Bus Arbitration Overhead
Use the interactive **CPU Cycle Visualizer** below to anchor OS I/O device handshakes visually inside processor cycles:

**Experiments to Run:**
1. Watch register-to-register execution advance smoothly at single-cycle CPU speeds.
2. Contrast DMA transfers offloading huge memory-bus byte streams in background while CPU execution steps other threads concurrently until an explicit IRQ completion trap signals!`,
      ar: `### المختبر التفاعلي: دورة المعالج وتفاعل الناقل والمقاطعات
شغّل **محاكي دورة المعالج** بالأسفل لتصوّر تكلفة انتظار النواقل ونظام المقاطعات:

**تجارب مقترحة:**
1. راقب تقدم المسجلات في العمليات الحسابية الخالصة بالسرعة القصوى للمعالج.
2. تأمل ميزة النقل المباشر **DMA**: تتولى دوائر النقل نسخ آلاف البايتات للذاكرة بالخلفية فيما يستمر المعالج بتشغيل برامج أخرى حتى تصله إشارة IRQ عند الاكتمال.`
    }
  },
  "sec-os-io-pitfalls": {
    content: {
      en: `### Separating Non-Blocking I/O From True Asynchronous I/O
Clarify an architectural distinction that frequently trips up senior backend interviews:
- **Non-Blocking I/O (\`O_NONBLOCK\` + \`read()\`)**: If no socket bytes sit ready yet, kernel returns immediately with \`EAGAIN / EWOULDBLOCK\` rather than suspending the thread. However, once \`epoll\` signals readiness, your thread STILL calls \`read()\` synchronously and waits while bytes copy from kernel buffers into user RAM!
- **True Asynchronous I/O (Linux \`io_uring\` / Windows IOCP)**: You submit request + user destination buffer upfront; the kernel DMA engine performs BOTH readiness waiting AND full RAM buffer copying asynchronously before raising completion ring events!`,
      ar: `### الفرق الهندسي الدقيق بين \`Non-Blocking I/O\` و \`Asynchronous I/O\`
ميّز بوضوح بين هذين المصطلحين في أنظمة الشبكات عالية التزامن:
- **الإدخال/الإخراج غير الحاجز (\`Non-Blocking\`)**: عند عدم جاهزية البيانات يرجع النداء فوراً برمز \`EAGAIN\` بدلاً من تجميد الخيط؛ ومع ذلك حين تعلن \`epoll\` الجاهزية، تظل عملية النسخ نفسها بانتظار إكمال استدعاء \`read()\`.
- **غير المتزامن الحقيقي (\`Async I/O\` مثل \`io_uring\`)**: تطلب العملية وتمرر عنوان مخزنك مقدماً، فتتكفل النواة بالانتظار وبنسخ كامل البايتات إلى ذاكرة المستخدم قبل إشعارك بالإنجاز النهائي!`
    }
  },
  "sec-os-sec-pitfalls": {
    content: {
      en: `### OS Security Pitfalls: Directory \`r\` vs \`x\` & User Pointer Forgery
Watch two subtle OS-level pitfalls frequently missed even by experienced sysadmins and kernel coders:
- **Directory Execute (\`x\`) vs Read (\`r\`) Permission Semantics**: On directories, **\`r\` (Read)** allows solely *listing filenames* inside \`ls\`, whereas **\`x\` (Traverse)** grants permission to \`cd\` into the directory and access known file paths cleanly! A directory with \`chmod 711\` hides directory listing yet permits users knowing exact secrets paths (\`cat /srv/secret_xyz\`) unless files themselves deny access!
- **Kernel Pointer Spoofing Guard**: Never blindly trust user-passed buffer pointers in syscalls (\`read(fd, ptr, n)\`) without verifying \`ptr\` points inside valid Ring-3 memory rather than spoofing kernel memory!`,
      ar: `### فخاخ أمان نظام التشغيل: أذونات المجلدات (\`r\` و \`x\`) وتزوير مؤشرات النواة
تجنب خلطين دقيقين في أذونات يونكس وحماية واجهة النواة:
- **فرق \`r\` عن \`x\` على المجلدات**: الإذن \`r\` يمنحك سرد أسماء الملفات فقط؛ بينما \`x\` (الاجتياز) هو ما يتيح دخول المجلد وفتح ملف معروف اسمه! لذا منح \`x\` بدون \`r\` لا يمنع الوصول لمن يعرف الاسم الدقيق ما لم تحمِ الملفات نفسها!
- **تزوير عناوين المستخدم للكتابة في النواة**: يجب على كل نداء نظام أن يتحقق من وقوع عنوان المؤشر الممرر ضمن فضاء المستخدم Ring-3 وليس عنواناً حساساً داخل النواة.`
    }
  },
  "sec-os-sec-viz": {
    content: {
      en: `### Guided Lab: Hardware Privilege Rings Behind Syscall Access Checks
Use the interactive **CPU Cycle Visualizer** below to anchor Access Matrix & Seccomp checks directly inside processor mode switches:

**Experiments to Run:**
1. Inspect regular unprivileged Ring-3 code execution unable to access device control hardware directly.
2. Connect Kernel Mode trap transitions directly to OS Capability, ACL, and Seccomp verification gates running cleanly inside Ring 0 before every file or socket call succeeds!`,
      ar: `### المختبر التفاعلي: انتقالات الحلقات وحواجز التحقق في النواة
استخدم **محاكي دورة المعالج** بالأسفل لتصوّر العلاقة بين الأوضاع وحماية الصلاحيات:

**تجارب مقترحة:**
1. راقب عمل التطبيق في وضع المستخدم المقيّد بعيداً عن العتاد المباشر.
2. اربط كل طلب ملف أو مقبس بانتقال وضع النواة، حيث تفحص النواة مصفوفة الوصول ACL أو القدرات قبل تنفيذ أي قراءة أو كتابة.`
    }
  },
  "sec-net-l2-viz": {
    content: {
      en: `### Guided Lab: Tracing Ethernet Frames Wrapping IP & TCP Layers
Open the interactive **Network Packet Visualizer** below to inspect how Layer-2 switches route frames locally:

**Experiments to Run:**
1. Trigger a packet send and inspect the outermost **Layer 2 Ethernet header** carrying Source/Destination 48-bit MAC addresses plus trailing FCS CRC-32 checksum.
2. Watch how Link-layer L2 MACs swap cleanly at every intermediate router hop while outermost L3 Client/Server IP addresses remain unchanged!`,
      ar: `### المختبر التفاعلي: تتبع إطارات Ethernet وتغليف الشبكة
استخدم **محاكي حزم الشبكة** بالأسفل لمراقبة عمل الطبقة الثانية (Data Link):

**تجارب مقترحة:**
1. أرسل حزمة وافحص تغليف **إطار Ethernet** الخارجي الحامل لعناوين MAC وبصمة التحقق من الأخطاء CRC.
2. شاهد كيف يتبدل عنوان MAC عند كل موجه محلي على الطريق، بينما يبقى عنوانا IP الأصليان للعميل والخادم ثابتين!`
    }
  },
  "sec-net-switch-pitfalls": {
    content: {
      en: `### Layer-2 Engineering Nuances: Why Ethernet Caps MTU at \`1500\` Bytes & STP Defense
Clarify why switches forbid huge unfragmented megabyte frames across local networks and require loop protection:
- **Why \`MTU = 1500\` Bytes Instead of 10 MB**: A giant 10 MB frame monopolizes shared links delaying interactive voice/gaming packets badly, AND corrupting a single radio/wire bit ruins the whole checksum, wasting massive retransmissions instead of losing one tiny 1500B chunk!
- **Broadcast Storms Without Spanning Tree (STP)**: Redundant switch loops repeat Layer-2 \`FF:FF:FF:FF:FF:FF\` broadcasts infinitely in microseconds crashing networks cleanly unless **STP** blocks redundant links!`,
      ar: `### أسرار الطبقة الثانية: لماذا قُيّد حد الإطار عند \`1500\` بايت وبروتوكول STP؟
افهم التوازن الهندسي في تصميم الشبكات المحلية:
- **سر حد الـ 1500 بايت (MTU)**: الإطار العملاق يحجز السلك ويؤخر حزم الصوت والألعاب التفاعلية، كما أن تلف بت واحد بالتشويش يهدر إعادة إرسال ميغابايتات كاملة بدل 1500 بايت!
- **عواصف البث بدون STP**: ربط المبدلات في دائرة مغلقة للتكرار الاحتياطي يدور ببثوث Layer 2 إلى الأبد في ثوانٍ ويشل الشبكة ما لم يُعطل بروتوكول Spanning Tree أحد المسارات الدائرية منطقياً.`
    }
  },
  "sec-net-l2-summary": {
    content: {
      en: `### Data-Link Switching, ARP & VLAN Mastery Summary
- **Switches Over Hubs**: Dedicated per-port collision isolation + self-learning MAC CAM tables unlock clean full-duplex LAN throughput.
- **ARP Address Bridging**: Resolves local subnet IPs cleanly into hardware MAC addresses via targeted broadcasts (\`Who has gateway .1? Tell .25!\`), caching results briefly in local ARP tables.
- **Integrity & Segmentation**: **CRC-32** drops electrically corrupted frames silently upfront, and **IEEE 802.1Q VLAN tags** logically isolate guest Wi-Fi, IoT, and DB subnets cleanly over shared switch trunks!`,
      ar: `### خلاصة الطبقة الثانية والمبدلات و\`ARP\` و\`VLAN\`
- **المبدل (Switch) مقابل الموزع (Hub)**: يحفظ المبدل جدول MAC لتوجيه كل إطار لمنفذه المقصود بدلاً من بثه للجميع، مما يلغي التصادمات.
- **جسر ARP**: يترجم عنوان IP المحلي (أو عنوان البوابة الافتراضية) إلى عنوان MAC عبر طلب بث محلي.
- **السلامة والعزل**: يسقط فحص **CRC-32** الإطارات التالفة، وتقسم أوسمة **VLAN** الشبكة الفيزيائية الواحدة لشبكات افتراضية معزولة.`
    }
  },
  "sec-net-cidr-example": {
    content: {
      en: `### Worked CIDR Subnet Check: \`.70\` vs \`.130\` Inside \`/26\` Networks
Compute fast block boundaries in your head cleanly without wasting calculator steps:
- Prefix **\`/26\`** leaves \`32 - 26 = 6\` host bits -> exact block increment size equals **\`2^6 = 64\` addresses per subnet!**
- Align clean \`/26\` blocks: \`.0..63\`, **\`.64..127\`**, **\`.128..191\`**, \`.192..255\`.
- Inspect targets: \`192.168.10.70\` sits inside **\`.64..127\`** (Usable \`.65..126\`), whereas \`192.168.10.130\` belongs to **\`.128..191\`**! Because subnet prefixes differ, packets MUST bounce cleanly up to the **Default Gateway Router** rather than ARPing directly!`,
      ar: `### مثال CIDR محلول: هل \`.70\` و \`.130\` في شبكة واحدة تحت قناع \`/26\`؟
تعلّم حساب كتل الشبكة الفرعية ذهنياً في ثوانٍ:
- القناع **\`/26\`** يترك \`32 - 26 = 6\` بتات للمضيفين -> حجم كل كتلة هو **\`2^6 = 64\` عنواناً**!
- فتكون الحدود هي: \`0..63\`، ثم **\`64..127\`**، ثم **\`128..191\`**، ثم \`192..255\`.
- يقع \`.70\` في كتلة **\`64..127\`** بينما \`.130\` في الكتلة التالية **\`128..191\`**! وبما أنهما شبكتان فرعيتان مختلفتان فلا يمكن التخاطب بـ ARP مباشرة بل عبر **الموجه (Default Gateway)**.`
    }
  },
  "sec-net-nat-pitfalls": {
    content: {
      en: `### Critical IP Addressing Traps: RFC 1918 Bounds & IPv6 \`::\` Compression
Guard networking configurations and firewall rules against two subtle mistakes:
- **Double \`::\` Syntax Invalidity in IPv6**: Abbreviating multiple disjoint zero blocks (\`2001:db8::1::4a\`) makes expansion mathematically ambiguous! Rule: you may use \`::\` **AT MOST ONCE** per IPv6 address cleanly replacing the longest zero run!
- **False Private IP Assumption (\`172.32.x.x\`)**: Private RFC 1918 Class-B space covers strictly **\`172.16.0.0/12\` (\`172.16.0.0 .. 172.31.255.255\`)**! Addresses starting \`172.32.x.x\` are public globally-routable IPs - whitelisting \`172.*\` lazily leaks production admin panels cleanly to strangers!`,
      ar: `### فخاخ عنونة IP: ضغط أصفار IPv6 وحدود \`RFC 1918\` الخاصة
احمِ قواعد جدران الحماية وإعدادات الشبكة من خطأين دقيقين:
- **حظر تكرار \`::\` في IPv6**: كتابة الاختصار مرتين (\`2001:db8::1::4a\`) باطلة لأن الجهاز يعجز عن معرفة عدد كتل الأصفار في كل موضع! يُسمح بـ \`::\` **مرة واحدة فقط** لأطول سلسلة أصفار.
- **الحد الدقيق لنطاق \`172.16.0.0/12\` الخاص**: يمتد النطاق الخاص من \`172.16.0.0\` حتى **\`172.31.255.255\`** فقط! أما \`172.32.x.x\` وما فوقها فعناوين إنترنت عامة؛ التسرع بالسماح لـ \`172.*\` يكشف الخدمات الداخلية للعامة!`
    }
  },
  "sec-net-route-viz": {
    content: {
      en: `### Guided Lab: Multi-Hop IP Routing, TTL & NAT Transitions
Use the interactive **Network Packet Visualizer** below to witness how Layer-3 routing carries packets cleanly across intermediate autonomous gateways:

**Experiments to Run:**
1. Trace packet hops across multiple routers observing **Source/Dest L3 IP addresses staying constant end-to-end** (except across NAT gateways) while Layer-2 MAC headers rewrite cleanly every single hop!
2. Inspect IP **TTL (Time-To-Live)** decrementing cleanly at every router hop - triggering \`ICMP Time Exceeded\` (\`traceroute\`) upon hitting zero to prevent endless routing loops!`,
      ar: `### المختبر التفاعلي: التوجيه متعدد القفزات وتناقص \`TTL\` عبر الموجهات
استخدم **محاكي الشبكة** بالأسفل لمراقبة عبور الحزم عبر الموجهات المتعاقبة:

**تجارب مقترحة:**
1. شاهد بقاء عناوين IP الأصلية للوجهة والمصدر ثابتة طوال المسار (باستثناء ترجمة NAT) مع تبدّل عناوين MAC في كل قفزة بين موجه وآخر.
2. راقب تناقص قيمة **\`TTL\`** بمقدار 1 في كل موجه؛ وعند وصولها للصفر تسقط الحزمة لمنع الدورات الأبدية وتُبنى عليها أداة \`traceroute\`.`
    }
  },
  "sec-net-udp-pitfalls": {
    content: {
      en: `### Mastering TCP Byte-Stream Framing: Never Trust Single \`recv()\` Sizing
Solve the classic networking bug that passes all local loopback dev tests cleanly yet corrupts JSON payloads randomly over public 4G/Wi-Fi hops:
- **Why Local Works Yet Production Breaks**: Over tiny localhost tests, small 800-byte sends rarely fragment, hiding missing framing! Over real WAN routers, TCP freely splits one \`send(2000B)\` across two \`recv()\` slices (\`1200B + 800B\`) OR coalesces three quick small sends into one buffered chunk!
- **Canonical Production Solutions**: Either prepend fixed binary payload byte length (\`4-byte uint32 length prefix\`), append explicit record delimiters (\`\\n\` / NDJSON), or use standard self-delimited HTTP/gRPC frames!`,
      ar: `### الفخ الأشهر في برمجة TCP: غياب حدود الرسائل في سيل البايتات
افهم لماذا تنجح اختبارات الشبكة محلياً ثم تتكسر رسائل JSON عشوائياً عبر الإنترنت الحقيقي:
- **TCP تيار بايتات لا حزم منفصلة**: استدعاء \`send(2000)\` قد يستلمه الطرف الآخر على دفعتين (\`1200\` ثم \`800\`)، كما قد يندمج إرسالان صغيران في \`recv()\` واحدة!
- **الحلول الهندسية المعيارية**: إما وضع **بادئة طول ثابتة** (4 بايت تحدد حجم الرسالة القادمة)، أو وضع **محرف فاصل صريح** مثل \`\\n\`، أو استخدام بروتوكولات مؤطّرة كـ HTTP وWebSockets.`
    }
  },
  "sec-net-tcp-hs-viz": {
    content: {
      en: `### Guided Lab: Tracing TCP Handshakes, Sequence ACKs & FIN Teardown
Follow every TCP state bit live using the **Network Packet Visualizer** below:

**Experiments to Run:**
1. Trigger a fresh socket session inspecting **\`SYN -> SYN-ACK -> ACK\`** random initial sequence numbers establishing ordered duplex reliability before application bytes flow.
2. Observe sequence counters advancing cleanly by payload bytes transferred and watch packet drops retransmit.
3. Trace clean 4-way teardown (\`FIN/ACK\`) understanding why sockets sit briefly in **\`TIME_WAIT\`** guarding stray delayed packets cleanly!`,
      ar: `### المختبر التفاعلي: تتبّع مصافحة TCP وأرقام التسلسل والإغلاق
شغّل **محاكي حزم الشبكة** بالأسفل لمتابعة دورة حياة اتصال TCP الموثوق:

**تجارب مقترحة:**
1. راقب خطوات **\`SYN -> SYN-ACK -> ACK\`** وتزامن أرقام التسلسل المبدئية لتأسيس قناة موثوقة قبل أي بيانات تطبيقية.
2. تتبع تقدم أرقام التسلسل بحسب حجم البيانات المرسلة وآلية إعادة الإرسال عند فقد حزمة.
3. شاهد الإغلاق المنظم وافهم سبب بقاء المقبس لحظات في حالة **\`TIME_WAIT\`** لحماية الاتصال الجديد من أي حزمة متأخرة.`
    }
  },
  "sec-net-cong-summary": {
    content: {
      en: `### Transport Layer (TCP & UDP) Mastery Checklist
- **Unique Socket Demultiplexing**: OS kernels route concurrent connections cleanly by 5-tuple (\`proto, srcIP, srcPort, dstIP, dstPort\`).
- **TCP Fairness & Reliability**: **Flow Control (\`rwnd\`)** protects overwhelmed receivers from overflowing buffers, while **Congestion Control (\`cwnd\`, Slow Start, AIMD)** limits sending speed \`min(rwnd, cwnd)\` to stop intermediate internet routers collapsing under packet loss!
- **Selecting UDP Cleanly**: Reach for tiny 8-byte UDP (or modern QUIC over UDP!) when dropped real-time voice/gaming frames beat waiting 200ms retransmissions.`,
      ar: `### خلاصة طبقة النقل (\`TCP\` و \`UDP\`)
- **فصل الاتصالات بالخماسية**: تميّز النواة آلاف الاتصالات المتزامنة عبر (البروتوكول، IP المصدر، منفذ المصدر، IP الوجهة، منفذ الوجهة).
- **التحكم بالتدفق والازدحام**: نافذة المستقبل \`rwnd\` تحمي ذاكرة العميل، ونافذة الازدحام \`cwnd\` تحمي الشبكة بالبدء البطئ والتراجع التفاعلي عند فقدان الحزم وفق \`min(rwnd, cwnd)\`.
- **متى نختار UDP؟** في البث المباشر والألعاب وDNS وQUIC حيث السرعة الفورية أولى من إعادة إرسال حزمة فائتة.`
    }
  },
  "sec-net-sock-code": {
    content: {
      en: `### Dissecting the POSIX Server Socket Lifecycle Pattern
Walk through every line in the Python TCP echo server cleanly:
1. **\`SO_REUSEADDR\`**: Avoids annoying *"Address already in use"* boot lockouts when restarting crashed/updated servers holding old \`TIME_WAIT\` bindings!
2. **\`bind()\` & \`listen(backlog)\`**: Anchors server port (\`127.0.0.1:9000\`) and queues incoming SYN connections up to \`backlog\` depth while main threads serve clients.
3. **Separate \`client_sock\` From \`accept()\`**: Notice \`accept()\` spawns a *brand-new dedicated client socket descriptor* for each incoming caller cleanly so the listening socket keeps welcoming new clients continuously; wrapping inside \`while data := client.recv(4096)\` stops properly once clean \`b""\` EOF arrives!`,
      ar: `### تشريح دورة حياة خادم مقابس TCP (\`socket -> bind -> listen -> accept\`)
افهم وظيفة كل خطوة رئيسية في الخادم القياسي أعلاه:
1. **\`SO_REUSEADDR\`**: يسمح بإعادة تشغيل الخادم فوراً على نفس المنفذ دون تعطل بسبب حالة \`TIME_WAIT\` للاتصالات المنتهية.
2. **\`bind\` و\`listen\`**: يربطان المنفذ بالواجهة ويجهزان طابور استقبال طلبات الاتصال الواردة (\`backlog\`).
3. **توليد مقبس خاص لكل عميل**: تعيد \`accept()\` واصف مقبس جديداً مستقلاً لكل متصل كي يظل المقبس الأساسي متفرغاً لاستقبال الآخرين؛ وعند وصول \`recv()\` فارغة (\`b""\`) نعلم أن العميل أغلق الاتصال رسمياً.`
    }
  },
  "sec-net-sec-viz": {
    content: {
      en: `### Guided Lab: Filtering Traffic Layers & Encrypted Tunnels Live
Open the interactive **Network Packet Visualizer** below to compare inspection depth at firewalls, NAT gateways, and TLS endpoints:

**Experiments to Run:**
1. Inspect L3/L4 header tuples verifying IP subnet allowlists and Port rules (e.g., permitting \`443\` HTTPS while rejecting public port \`5432\` DB scans).
2. Observe why encrypted TLS application streams travel securely across intermediate untrusted Wi-Fi routers and ISP hops cleanly!`,
      ar: `### المختبر التفاعلي: فحص قواعد التصفية والأنفاق المشفرة
شغّل **محاكي الشبكة** بالأسفل لتتبع فحص الترويسات والأمان عبر الطبقات:

**تجارب مقترحة:**
1. تفحّص ترويسات الطبقة الثالثة والرابعة لترى كيف يقبل جدار الحماية المنفذ \`443\` ويرفض استهداف منافذ القواعد الداخلية.
2. لاحظ بقاء حمولات HTTP مشفرة داخل قناة TLS أثناء مرورها عبر موجهات عامة غير موثوقة.`
    }
  },
  "sec-se-sdlc-gate-example": {
    content: {
      en: `### Applying All 5 **TELOS** Pillars to Catch Non-Technical Blockers Early
Watch why purely technical coding feasibility misses fatal project killers before coding begins:
- Evaluating an automated AI Exam Camera Monitor: **Technical** (\`Off-the-shelf cloud face ML SDKs work smoothly\`), **Economic** (\`$5k fits budget\`), and **Schedule** (\`6 weeks passes!\`) ALL look green!
- Yet auditing **Legal** (**biometric consent / GDPR student privacy restrictions**) and **Operational** (**poor dorm webcam lighting + rural bandwidth**) exposes non-negotiable launch vetoes immediately - saving weeks of wasted coding!`,
      ar: `### تطبيق أركان جدوى \`TELOS\` الخمسة لكشف العوائق غير التقنية مبكراً
تأمّل لماذا لا يكفي القول "نستطيع برمجة هذا تقنياً":
- في مشروع مراقبة الامتحانات بالكاميرا، تبدو **الجدوى التقنية والمالية والزمنية** ممتازة لتوفر واجهات ذكاء اصطناعي جاهزة في حدود الميزانية.
- لكن فحص **الجدوى القانونية** (قيود الخصوصية وتخزين البصمة البيومترية للطلاب) و**التشغيلية** (ضعف الإضاءة وكاميرات الأجهزة العادية) يكشف موانع إيقاف حاسمة قبل كتابة سطر واحد!`
    }
  },
  "sec-se-waterfall-pitfalls": {
    content: {
      en: `### Verification vs Validation Trap: Building the Wrong Product Perfectly
Master Boehm's golden distinction separating code correctness from business impact:
- **Verification ("Are we building the product RIGHT?")**: Code compiles cleanly, passes 100% unit tests, and obeys every written IEEE SRS specification clause zero-defect!
- **Validation ("Are we building the RIGHT product?")**: Real paying users actually adopt the workflow seamlessly and solve their pain! Without early wireframes, user shadowing, and frequent vertical Staging demos, Waterfall teams frequently nail 100% Verification and fail **0% Validation** six months too late!`,
      ar: `### فخ الفرق بين \`Verification\` و \`Validation\`
اتقن التفريق الشهير بين صحة التنفيذ وقيمة المنتج الفعلية:
- **التحقق (Verification)**: "هل نبني المنتج *بصورة صحيحة*؟" - هنا الكود يطابق الوثيقة 100% وينجح في كل اختبارات الوحدة دون عيوب برمجية.
- **المصادقة (Validation)**: "هل نبني المنتج *الصحيح* أصلاً؟" - هل يحل مشكلة العميل ويسهّل عمله؟ غياب النماذج الأولية والمراجعات الدورية قد يخرج منتجاً مثالياً تقنياً يرفضه المستخدمون يوم الإطلاق!`
    }
  },
  "sec-se-sdlc-summary": {
    content: {
      en: `### Selecting the Ideal SDLC Methodology for Every Context
Match delivery structure rationally to system risk and requirements clarity rather than following dogma:
- **Waterfall / V-Model**: Fits life-critical firmware, aerospace, medical devices, and hardware protocols with frozen rigorous safety gates and contractual upfront requirements.
- **Iterative / Hybrid Incremental**: Balances compliant financial/enterprise regulatory cores cleanly alongside evolving UI experiences.
- **Spiral Model**: Front-loads R&D risk prototypes cleanly before investing heavily when technical unknowns dominate.
- **Agile Vertical Slices**: Wins dynamic SaaS/product startups learning user behavior continuously sprint-by-sprint.`,
      ar: `### خلاصة اختيار منهجية دورة حياة البرمجيات (\`SDLC\`)
اختر النهج بناءً على وضوح المتطلبات ومستوى المخاطر:
- **الشلال ونموذج V**: للأنظمة الطبية والفضائية والعسكرية ثابتة المواصفات وعالية الخطورة حيث الاختبار المسبق حتمي.
- **التزايدي والهجين**: للأنظمة البنكية والمؤسسية التي تجمع متطلبات امتثال ثابتة مع واجهات متطورة.
- **النموذج الحلزوني (Spiral)**: عندما تهيمن المخاطر البحثية والتقنية المجهولة وتحتاج لنماذج استكشاف متكررة.
- **الرشاقة (Agile)**: لمنتجات السوق المتغيرة الساعية لتعلم مستمر من المستخدمين عبر شرائح تسليم متقاربة.`
    }
  },
  "sec-se-req-rewrite-example": {
    content: {
      en: `### Rewriting Vague Qualitative Adjectives Into Objective SLAs
Examine how eliminating subjective adjectives turns un-testable conflict triggers into sharp engineering contracts:
- **Broken Subjective Spec**: *"Search must be lightning fast, super intuitive, and maximally secure"* invites endless arguments during UAT sign-off because testers, PMs, and devs define "fast" and "secure" differently!
- **Quantified Testable Contract**: Specify concrete percentiles (\`p95 <= 200ms at 500 QPS\`), concrete page limits (\`<= 20 items\`), measurable accessibility (\`100% full keyboard tab navigation\`), and concrete security checks (\`parameterized queries defeating SQLi checks\`). Now QA executes pass/fail load tests objectively!`,
      ar: `### تحويل العبارات الفضفاضة إلى عقود قبول قابلة للقياس
لاحظ الفارق الجوهري بين أمنيات غائمة ومواصفات اختبارية محكمة:
- **صياغة ضبابية فاشلة**: *"يجب أن يكون البحث سريعاً جداً وسهلاً وآمناً للغاية"* تخلق خلافاً مضموناً يوم التسليم لاختلاف معنى "سريع" و"آمن" بين المطور والعميل!
- **عقد احترافي قابل للاختبار**: حدّد زمن الاستجابة بمئين واضح (\`p95 <= 200ms تحت 500 طلب\`)، وعدد النتائج، ودعم التنقل بلوحة المفاتيح، وفحص الاستعلامات المعلمة؛ فتتحول تلقائياً لاختبار آلي قاطع.`
    }
  },
  "sec-se-req-viz": {
    content: {
      en: `### Guided Lab: Modeling Actors, Flows & TELOS Feasibility Gates
Open the **System Analysis Visualizer** below to align stakeholder requirements cleanly with structured data pipelines and risk checks:

**Experiments to Run:**
1. Walk through External Entities -> Processes -> Data Stores checking that every requirement captures real inputs, validation guards, and clear outputs cleanly.
2. Adjust **TELOS** dimensions interactively to witness how dropping Legal or Schedule feasibility below 50% enforces disciplined **NO-GO gates** before coding starts!`,
      ar: `### المختبر التفاعلي: نمذجة المتطلبات وفحص جدوى \`TELOS\`
استخدم **محاكي تحليل النظم** بالأسفل لربط احتياجات الفاعلين بتدفق البيانات وحواجز الجدوى:

**تجارب مقترحة:**
1. تتبع الكيانات الخارجية والعمليات ومخازن البيانات للتأكد من وضوح المدخلات والمخرجات لكل متطلب.
2. حرّك مؤشرات جدوى **TELOS** الخمسة لمشاهدة إطلاق تحذير الرفض أو التعديل عند انخفاض المحور القانوني أو الزمني تحت 50%.`
    }
  },
  "sec-sa-elicit-case": {
    content: {
      en: `### Root-Cause Diagnosis: Never Automate Broken Symptom Guessing
Analyze why jumping blindly straight from stakeholder complaints into UI features fails in real enterprise consulting:
- **Surface Symptom**: Reception reports *"clinic phones stay completely jammed 3 hours every morning!"* -> Naive software teams immediately pitch building an expensive automated IVR callbot!
- **Field Observation Root Cause**: Watching staff silently for 30 minutes shows receptionists spend 4 full minutes per caller copying student IDs across disconnected Excel tabs! **SSO lookup + atomic slot reservation locks** drops call duration cleanly from 4 minutes down to **20 seconds**, eliminating queues permanently!`,
      ar: `### التشخيص الميداني: عالج الجذر الحقيقي لا العرض الظاهر
تأمّل لماذا تفشل مشاريع أتمتة صُممت بناءً على الشكوى السطحية دون ملاحظة الواقع:
- **الشكوى الظاهرة**: *"خطوط الهاتف مشغولة 3 ساعات يومياً"* -> يتسرع البعض باقتراح إضافة بدالة آلية معقدة!
- **السبب الجذري بالملاحظة الميدانية**: تبين بالمشاهدة أن الموظفة تضيع 4 دقائق في مطابقة أرقام الطلاب يدوياً بين جدولي Excel منفصلين! الربط المباشر مع نظام الطلاب وقفل الموعد ذرياً يختصر المكالمة إلى 20 ثانية ويحل الازدحام من جذوره!`
    }
  },
  "sec-sa-viz": {
    content: {
      en: `### Guided Lab: Structuring Balanced DFDs & Feasibility Thresholds Live
Use the **System Analysis & DFD Visualizer** below to inspect structured Level-0 flows and feasibility checks:

**Experiments to Run:**
1. Step across all 4 DFD steps verifying **Data Conservation** (every process produces output strictly traceable from valid inputs - catching "Miracle" and "Black Hole" process omissions early!).
2. Tune Technical, Economic, Legal, Operational, and Schedule weights interactively to evaluate realistic Go/No-Go trade-offs!`,
      ar: `### المختبر التفاعلي: فحص توازن مخططات \`DFD\` وعتبات الجدوى
شغّل **محاكي تحليل النظم ومخططات التدفق** بالأسفل للتدقيق في سلامة مسارات البيانات:

**تجارب مقترحة:**
1. تابع الخطوات الأربع لمخطط التدفق وتأكد من حفظ البيانات (كل مخرج يجب أن تسبقه مدخلات مبررة، بلا ثقوب سوداء ولا معجزات!).
2. اختبر أوزان أبعاد **TELOS** لاكتشاف متى يلزم إيقاف المشروع أو تعديل نطاقه قبل التمويل الكامل.`
    }
  }
};
